#!/usr/bin/env python3
"""ontology-to-rulebook: an ontology in, a rulebook out; rulebook-to-ontology gives the ontology back.

The input is either one of rulebook-to-ontology's own forms, or any OWL / RDF / SHACL in Turtle:

* an ontology-form rulebook (``.json``): its concept form (``ontology_form.extract``), exactly;
* a concept-form rulebook (``.json``): itself;
* Turtle (``.ttl``): a domain model in the vocabulary ``domain_ontology`` reads, so that rulebook-to-ontology writes
  the same ontology back:

  - every individual is a row of ``Individuals`` (role individuals), its classes yes/no columns ``Is<Class>``
    (role type), its rdfs:label the ``Label`` column, its rdfs:seeAlso the ``SeeAlso`` column;
  - a datatype property with one value per individual is a column; one with several values is a records table;
  - an object property is a relationship table (``<property>Links``: Subject, Object); an inverse pair shares one
    table, a row stated as either property or both (``IsStated``, ``IsStatedAsInverse``);
  - symmetric, transitive, functional, subproperty, disjoint, chain, domain and range are the table's ERBTables row;
  - a term in another namespace keeps its IRI (``Vocabularies``, ``VocabularyLinks`` relation ``is``), and a link
    from one of this ontology's terms to an outside term is a ``VocabularyLinks`` row with that relation;
  - everything else (subclass and disjoint classes, restrictions, class expressions, SHACL shapes, owl:sameAs,
    annotations the model has no place for) is kept as it is, as ``ERBOntologyAxioms`` rows: a plain triple as
    Subject, Predicate, Object, and anything with a blank node as the Turtle of that axiom. Nothing is dropped.

With ``--reasoning`` the tables also get the fields that conclude what the axioms state (reasoning.py): each inverse,
symmetric, subproperty, chain, transitive, domain, range and subclass axiom becomes formulas of the rulebook, so its
own engines reach what a reasoner reaches. An ontology-form rulebook is then read as those tables, with its rule
switches set on them. ``--no-self-links``: no rule concludes that a thing is linked to itself.
``--property-switches``: a switch for each property too (a property switched off holds no fact and concludes none).

Usage: python3 ontology_to_rulebook.py <ontology.ttl | ontology.json> <out.json> [--reasoning] [--no-self-links]
           [--property-switches]
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ontology_form as of  # noqa: E402
import ontology_owl as oo  # noqa: E402
import rulebook_layout  # noqa: E402

OntologyFormError = of.OntologyFormError
ERB_NS = "https://effortlessapi.com/ns/erb#"
FROM_XSD = {"integer": "integer", "int": "integer", "long": "integer", "decimal": "decimal", "double": "number",
            "float": "float", "boolean": "boolean", "dateTime": "datetime", "dateTimeStamp": "datetime",
            "date": "date", "string": "string"}


def _field(name, datatype, typ="raw", description=None, **more):
    out = {"name": name, "datatype": datatype, "type": typ, "nullable": True}
    if description:
        out["Description"] = description
    out.update(more)
    return out


def from_turtle(turtle: str) -> dict:
    from rdflib import BNode, Graph, Literal, OWL, RDF, RDFS, URIRef
    from rdflib.collection import Collection

    g = Graph().parse(data=turtle, format="turtle")
    # The version and the provenance rulebook-to-ontology writes are its notes about the ontology: a new rulebook
    # gets its own when it is written again.
    consumed = set(oo.notes_of_the_tool(g))
    # A chain that holds only through a member of a class, or only from one (owl:hasSelf), read as its links and the
    # class (ChainThrough, ChainFrom), and taken out of the graph: the class's own property of being itself is no table.
    rolled = oo.rolled_chains(g)

    def take(*triples):
        consumed.update(triples)

    def plain_label(term):
        """The term's rdfs:label with no language tag, or None. A label with a tag is not the RdfsLabel column's
        (it holds a string): it is kept with its tag as an ERBOntologyAxioms row (Language), so it comes back as it was."""
        return next((l for l in g.objects(term, RDFS.label) if isinstance(l, Literal) and l.language is None), None)

    ontologies = list(g.subjects(RDF.type, OWL.Ontology))
    meta, onto_iri = [], None
    if ontologies:
        onto_iri = ontologies[0]
        DCT = "http://purl.org/dc/terms/"
        take((onto_iri, RDF.type, OWL.Ontology))
        # Only what rulebook-to-ontology writes from __meta__ is taken: the rest of the header (the ontology's own
        # owl:versionInfo, a second label or comment, a tagged one, owl:imports...) stays in the graph and is kept as an
        # ERBOntologyAxioms row, so it is written back. A header with no label or no comment says so (an empty value).
        title = plain_label(onto_iri)
        meta.append(("model_iri", str(onto_iri)))
        meta.append(("model_title", str(title) if title is not None else ""))
        if title is not None:
            take((onto_iri, RDFS.label, title))
        comment = next((c for c in sorted(g.objects(onto_iri, RDFS.comment), key=str)
                        if isinstance(c, Literal) and c.language is None and not str(c).startswith(oo.OUTSIDE_RL)), None)   # the RL note is the tool's, written again
        meta.append(("model_comment", str(comment) if comment is not None else ""))
        if comment is not None:
            take((onto_iri, RDFS.comment, comment))
        for n, source in enumerate(sorted((o for o in g.objects(onto_iri, URIRef(DCT + "source")) if isinstance(o, URIRef)), key=str), 1):
            meta.append((f"model_source_{n}", str(source)))
            take((onto_iri, URIRef(DCT + "source"), source))
        # dcterms:title and :description are written from the label and the comment: they are taken only when they say the same
        said_dcterms = []
        for name, value in (("title", title), ("description", comment)):
            theirs = [o for o in g.objects(onto_iri, URIRef(DCT + name))]
            if value is not None and theirs == [value]:
                said_dcterms.append(name)
                take((onto_iri, URIRef(DCT + name), value))
        meta.append(("model_dcterms", ", ".join(said_dcterms)))
        license_ = g.value(onto_iri, URIRef(DCT + "license"))
        if isinstance(license_, URIRef):
            meta.append(("model_license", str(license_)))
            take((onto_iri, URIRef(DCT + "license"), license_))
        for name in ("source", "title", "description", "license"):
            take((URIRef(DCT + name), RDF.type, OWL.AnnotationProperty))

    # The ontology's own namespace: the one most of its declared terms are in.
    declared = set(g.subjects(RDF.type, OWL.Class)) | set(g.subjects(RDF.type, OWL.ObjectProperty)) \
        | set(g.subjects(RDF.type, OWL.DatatypeProperty)) | set(g.subjects(RDF.type, OWL.NamedIndividual))
    declared = {t for t in declared if isinstance(t, URIRef) and not str(t).startswith((ERB_NS, oo.PROV_NS))}

    def split(iri: str):
        at = max(iri.rfind("#"), iri.rfind("/"))
        return iri[:at + 1], iri[at + 1:]

    counts = {}
    for t in declared:
        counts[split(str(t))[0]] = counts.get(split(str(t))[0], 0) + 1
    if not counts:
        # An ontology that declares nothing yet (a world started from scratch, 2026-12-31) is still an ontology: its
        # terms, once there are any, are in the namespace of its own IRI. A file with no header either has nothing to say.
        if onto_iri is None:
            raise OntologyFormError("The file has no ontology header and no class, property or individual: there is nothing to read")
        namespace = str(onto_iri).rstrip("#/") + "#"
    else:
        namespace = max(counts, key=lambda ns: (counts[ns], ns))
        if onto_iri is not None and str(onto_iri).rstrip("#/") + "#" in counts:
            namespace = str(onto_iri).rstrip("#/") + "#"
    meta.insert(0, ("model_namespace", namespace))
    prefixes = {str(ns): p for p, ns in g.namespaces()}
    if prefixes.get(namespace):
        meta.append(("model_prefix", prefixes[namespace]))

    # Every term's id in the rulebook: its local name, and its IRI kept when it is not in the namespace.
    ids, vocabularies, links = {}, {}, []

    def term_id(node, kind: str) -> str:
        if node in ids:
            return ids[node]
        ns, local = split(str(node))
        if not local or not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_.\-]*", local):
            raise OntologyFormError(f"<{node}> has no local name a rulebook can use as an id")
        if local in ids.values():
            raise OntologyFormError(f"Two terms are both named {local!r}: <{node}> and another")
        ids[node] = local
        if ns != namespace:
            vid = prefixes.get(ns) or f"ns{len(vocabularies) + 1}"
            vocabularies.setdefault(ns, vid)
            links.append({"Thing" if kind != "property" else "Property": local, "Relation": "is",
                          "Vocabulary": vocabularies[ns], "LocalName": local})
        return local

    # An outside term the file only links to (schema:Person, as what Person is a kind of) is not one of the
    # ontology's own: it is declared only so the link is OWL 2 DL, and nothing is said of it.
    link_predicates = {RDFS.subClassOf, OWL.equivalentClass, RDFS.subPropertyOf, OWL.equivalentProperty, OWL.sameAs}

    def outside(node) -> bool:
        if split(str(node))[0] == namespace:
            return False
        said = [p for p in g.predicates(node, None) if p not in (RDF.type, RDFS.label)]   # its label is the link's
        used = any(True for _ in g.triples((None, node, None))) or any(True for _ in g.subjects(RDF.type, node))
        linked = any(p in link_predicates for _, p in g.subject_predicates(node))
        return linked and not said and not used and not any(True for _ in g.subjects(RDFS.domain, node)) \
            and not any(True for _ in g.subjects(RDFS.range, node))

    classes = sorted({c for c in g.subjects(RDF.type, OWL.Class) if isinstance(c, URIRef) and not outside(c)
                      and (c, RDF.type, OWL.Class) not in consumed}, key=str)
    obj_props = sorted({p for p in g.subjects(RDF.type, OWL.ObjectProperty) if isinstance(p, URIRef) and not outside(p)}, key=str)
    data_props = sorted({p for p in g.subjects(RDF.type, OWL.DatatypeProperty) if isinstance(p, URIRef) and not outside(p)}, key=str)
    individuals = sorted({i for i in g.subjects(RDF.type, OWL.NamedIndividual) if isinstance(i, URIRef) and not outside(i)},
                         key=str)
    # A file that declares no individual (OWL 2 does not require the declaration; many hand-written models leave it
    # out) still names them: what is typed by one of its classes, and what its own properties are said of or link to.
    # They are rows like any other, and __meta__ declares_individuals false writes them back without a declaration.
    # A file that declares some is read by its declarations alone, as before.
    if not individuals:
        terms = set(classes) | set(obj_props) | set(data_props)
        named = {s for c in classes for s in g.subjects(RDF.type, c)}
        named |= {s for p in obj_props + data_props for s in g.subjects(p, None)}
        named |= {x for p in obj_props for x in g.objects(None, p)}
        individuals = sorted({i for i in named if isinstance(i, URIRef) and i not in terms and not outside(i)}, key=str)
        if individuals:
            meta.append(("declares_individuals", "false"))
    for c in classes:
        term_id(c, "class")
        take((c, RDF.type, OWL.Class))
    for i in individuals:
        term_id(i, "individual")
        take((i, RDF.type, OWL.NamedIndividual))
    for p in obj_props + data_props:
        term_id(p, "property")

    # ---- owl:AllDifferent: of every individual, __meta__ unique_names; of exactly the stated members of one class,
    # that class's type field's RowsAreDistinct. Any other is kept as it is.
    distinct_classes = set()
    for node in sorted(g.subjects(RDF.type, OWL.AllDifferent), key=str):
        members = g.value(node, OWL.distinctMembers)
        if not isinstance(node, BNode) or members is None or set(g.predicates(node, None)) != {RDF.type, OWL.distinctMembers}:
            continue
        cells, walk = [], members
        while walk is not None and walk != RDF.nil:
            cells.extend(g.triples((walk, None, None)))
            walk = g.value(walk, RDF.rest)
        listed = list(Collection(g, members)) if walk is not None else []
        if not listed or len(listed) != len(set(listed)):
            continue
        if set(listed) == set(individuals) and ("unique_names", "true") not in meta:
            meta.append(("unique_names", "true"))
        else:
            of_class = [c for c in classes if c not in distinct_classes
                        and {i for i in individuals if (i, RDF.type, c) in g} == set(listed)]
            if not of_class:
                continue
            distinct_classes.add(of_class[0])
        take((node, RDF.type, OWL.AllDifferent), (node, OWL.distinctMembers, members), *cells)

    # ---- Individuals: the one table of every individual, its classes as yes/no columns.
    schema = [_field("IndividualId", "string", description="The individual."),
              _field("Label", "string", description="Its rdfs:label.")]
    erb_fields = [("Individuals", "Label", "label", None, None)]
    rows = {i: {"IndividualId": ids[i], "Label": None} for i in individuals}
    for i in individuals:
        label = plain_label(i)
        if label is not None:
            rows[i]["Label"] = str(label)
            take((i, RDFS.label, label))
    def label_of(term) -> str:
        """The term's rdfs:label as the file says it; empty when it says none (so none is written back)."""
        label = plain_label(term)
        if label is None:
            return ""
        take((term, RDFS.label, label))
        return str(label)

    erb = lambda name: URIRef(ERB_NS + name)  # noqa: E731
    value_of = {c: v for v, c in g.subject_objects(erb("defines")) if v in data_props}

    def derived_column(p) -> dict:
        """The formula and field type of a derived property (erb:formula, erb:fieldType)."""
        return {"type": str(g.value(p, erb("fieldType")) or "calculated"), "formula": str(g.value(p, erb("formula")))}

    for c in classes:
        column = f"Is{ids[c][:1].upper()}{ids[c][1:]}"
        definition = _definition(g, c, ids, classes, obj_props + data_props) if c in value_of else None
        if definition is not None:
            # A defined class: a computed type field, its definition in the ERBFields columns, its formula the value
            # property's (erb:defines), which is no column of its own.
            v, (said, cells) = value_of[c], definition
            take(*cells)
            schema.append(_field(column, "boolean", description=f"Concluded to be a {ids[c]}: a defined class.",
                                 **derived_column(v)))
            take(*g.triples((v, RDF.type, OWL.DatatypeProperty)), *g.triples((v, RDFS.range, None)))
            domain = g.value(v, RDFS.domain)
            if domain is not None and domain in classes:
                take((v, RDFS.domain, domain))
            disjoint = sorted((o for o in g.objects(c, OWL.disjointWith) if o in classes), key=str)
            for o in disjoint:
                take((c, OWL.disjointWith, o))
            erb_fields.append(("Individuals", column, "type", ids[v], ids[c], {
                "RdfsLabel": label_of(c), "DisjointClasses": ", ".join(ids[o] for o in disjoint) or None,
                "DomainClass": ids[domain] if domain is not None and domain in classes else None,
                **said}))
            label_of(v)
            continue
        schema.append(_field(column, "boolean", description=f"Stated to be a {ids[c]} (rdf:type)."))
        disjoint = sorted((o for o in g.objects(c, OWL.disjointWith) if o in classes), key=str)
        for o in disjoint:
            take((c, OWL.disjointWith, o))
        erb_fields.append(("Individuals", column, "type", None, ids[c], {
            "RdfsLabel": label_of(c), "DisjointClasses": ", ".join(ids[o] for o in disjoint) or None,
            "RowsAreDistinct": True if c in distinct_classes else None}))
        for i in individuals:
            if (i, RDF.type, c) in g:
                rows[i][column] = True
                take((i, RDF.type, c))
    if any((i, RDFS.seeAlso, None) in g for i in individuals):
        schema.append(_field("SeeAlso", "string", description="A page about it (rdfs:seeAlso)."))
        erb_fields.append(("Individuals", "SeeAlso", "seeAlso", None, None))
        for i in individuals:
            for page in g.objects(i, RDFS.seeAlso):
                if rows[i].get("SeeAlso") is None and isinstance(page, URIRef):
                    rows[i]["SeeAlso"] = str(page)
                    take((i, RDFS.seeAlso, page))

    tables, erb_tables = {}, []


    def axioms_row(p) -> dict:
        row = {}
        kinds = set(g.objects(p, RDF.type))
        for flag, owl in (("IsSymmetric", OWL.SymmetricProperty), ("IsTransitive", OWL.TransitiveProperty),
                          ("IsFunctional", OWL.FunctionalProperty), ("IsIrreflexive", OWL.IrreflexiveProperty),
                          ("IsAsymmetric", OWL.AsymmetricProperty)):
            if owl in kinds:
                row[flag] = True
                take((p, RDF.type, owl))
        # Irreflexive or asymmetric of a property that is not simple: no OWL axiom (OWL 2 DL forbids it) but the
        # rulebook's declaration, checked by a SHACL shape, and noted on the property.
        for said in g.objects(p, URIRef(ERB_NS + "closedWorldCharacteristic")):
            flag = {"irreflexive": "IsIrreflexive", "asymmetric": "IsAsymmetric"}.get(str(said))
            if flag is None:
                raise OntologyFormError(f"<{p}> erb:closedWorldCharacteristic {said!r}: irreflexive or asymmetric")
            row[flag] = True
        for key, pred in (("SubPropertyOf", RDFS.subPropertyOf), ("DisjointWith", OWL.propertyDisjointWith)):
            named = [o for o in g.objects(p, pred) if o in ids and (o in obj_props or o in data_props)]
            if named:
                row[key] = ", ".join(ids[o] for o in sorted(named, key=str))
                for o in named:
                    take((p, pred, o))
        for key, pred in (("DomainClass", RDFS.domain), ("RangeClass", RDFS.range)):
            named = [o for o in g.objects(p, pred) if o in classes]
            if len(named) == 1:
                row[key] = ids[named[0]]
                take((p, pred, named[0]))
        for chain in g.objects(p, OWL.propertyChainAxiom):
            steps = list(Collection(g, chain))
            found = rolled.get(p, {})
            # (a chain of one link is one only from a class: ( CSelf Q ) in the file)
            if len(steps) in ((1, 2) if found.get("from") is not None and found.get("through") is None else (2,)) \
                    and all(s in ids for s in steps) and "ChainOf" not in row:
                row["ChainOf"] = ", ".join(ids[s] for s in steps)
                for column, key, words in (("ChainThrough", "through", "goes through"), ("ChainFrom", "from", "is from")):
                    if found.get(key) is not None:
                        if found[key] not in classes:
                            raise OntologyFormError(f"<{p}>'s property chain {words} <{found[key]}>, which is no class of the ontology")
                        row[column] = ids[found[key]]
                take((p, OWL.propertyChainAxiom, chain))
                node = chain
                while node != RDF.nil:
                    for t in list(g.triples((node, None, None))):
                        take(t)
                    node = g.value(node, RDF.rest)
        return row

    def value_column(pid: str) -> str:
        """The column of a value: its name, with "Value" after it where a column already has that name (Label; or the class
        OnHold's IsOnHold beside the value isOnHold)."""
        taken = {f["name"] for f in schema}
        column = f"{pid[:1].upper()}{pid[1:]}"
        while column in taken:
            column += "Value"
        return column

    # ---- Datatype properties: a column, or a records table when an individual has several values.
    for p in data_props:
        pid = ids[p]
        if p in value_of.values() and _definition(g, next(c for c, v in value_of.items() if v == p), ids, classes,
                                                    obj_props + data_props) is not None:
            continue        # a defined class's value: its type field, above
        take((p, RDF.type, OWL.DatatypeProperty))
        rng = g.value(p, RDFS.range)
        own = g.value(p, URIRef(ERB_NS + "datatype"))
        if own is not None:
            take((p, URIRef(ERB_NS + "datatype"), own))
            datatype = FROM_XSD.get(str(own).split(":")[-1], "string")
        else:
            datatype = FROM_XSD.get(split(str(rng))[1], "string") if rng is not None else "string"
        if rng is not None:
            take((p, RDFS.range, rng))
        facts = [(s, o) for s, o in g.subject_objects(p) if s in rows]
        several = len({s for s, _ in facts}) < len(facts)
        axioms = axioms_row(p)
        axioms["RdfsLabel"] = label_of(p)
        axioms.setdefault("IsFunctional", False)   # one cell would make it functional; the file did not say so
        derived_by = g.value(p, erb("valueFormula"))
        if derived_by is not None:
            # A derived value of the ontology (erb:valueFormula, Properties.ValueFormula of an ontology-form rulebook): a
            # column nothing states, its formula in the ontology's own names on its ERBFields row. With --reasoning,
            # reasoning.add makes the column compute it; the formula itself is never OWL.
            take((p, erb("valueFormula"), derived_by))
            if facts:
                raise OntologyFormError(f"<{p}> is a derived value (erb:valueFormula) and the file states {len(facts)} value(s) of it: "
                                        "a derived value is computed, never stated")
            column = value_column(pid)
            schema.append(_field(column, datatype, description=f"{pid}: a derived value ({derived_by})."))
            erb_fields.append(("Individuals", column, "property", pid, None, {**axioms, "ValueFormula": str(derived_by)}))
            continue
        if not several:
            column = value_column(pid)
            if (p, erb("formula"), None) in g:
                schema.append(_field(column, datatype, description=f"{pid}: derived.", **derived_column(p)))
            else:
                schema.append(_field(column, datatype, description=f"{pid}."))
            erb_fields.append(("Individuals", column, "property", pid, None, axioms))
            for s, o in facts:
                rows[s][column] = _value(o, datatype)
                take((s, p, o))
        else:
            name = f"{pid[:1].upper()}{pid[1:]}Values"
            tables[name] = {"Description": f"The values of {pid}, one row each.",
                            "schema": [_field(f"{name}Id", "string"), _field("Individual", "string", "relationship", RelatedTo="Individuals"),
                                       _field("Value", datatype)], "data": []}
            for n, (s, o) in enumerate(sorted(facts, key=str), 1):
                tables[name]["data"].append({f"{name}Id": f"{ids[s]}|{pid}|{n}", "Individual": ids[s], "Value": _value(o, datatype)})
                take((s, p, o))
            erb_tables.append({"TableName": name, "OntologyRole": "records", "OntologyLabel": pid, "SubjectField": "Individual",
                               "ValueField": "Value", **axioms})

    # ---- Object properties: a relationship table; an inverse pair shares one.
    # Of an inverse pair, the table is named for the one the file says more about (its axioms are the table's
    # row); what the file says of the other is kept as it is.
    said_of = lambda p: sum(1 for pred in g.predicates(p, None) if pred in (RDFS.subPropertyOf, OWL.propertyDisjointWith,
                                                                         OWL.propertyChainAxiom, RDFS.domain, RDFS.range))
    done = set()
    for p in sorted(obj_props, key=lambda p: (-said_of(p), str(p))):
        if p in done:
            continue
        inverse = next((q for q in g.objects(p, OWL.inverseOf) if q in obj_props), None)
        # The table is the transitive one's of the pair: the closure runs over the table's direct links, and for the other property
        # of the pair those exist only while the Inverse rule is on (a transitive ancestor whose inverse is named first by
        # name lost every ancestor but the parent when Inverse was switched off; found 2026-12-21).
        if inverse is not None and (inverse, RDF.type, OWL.TransitiveProperty) in g and (p, RDF.type, OWL.TransitiveProperty) not in g:
            p, inverse = inverse, p
        pid = ids[p]
        take((p, RDF.type, OWL.ObjectProperty))
        name = f"{pid[:1].upper()}{pid[1:]}Links"
        spec = {"TableName": name, "OntologyRole": "relationship", "OntologyLabel": pid, "SubjectField": "Subject",
                "ObjectField": "Object", "StatedField": "IsStated", **axioms_row(p)}
        spec["RdfsLabel"] = label_of(p)
        pairs = {}
        for s, o in g.subject_objects(p):
            if s in rows and o in rows:
                pairs.setdefault((s, o), {})["IsStated"] = True
                take((s, p, o))
        if inverse is not None:
            done.add(inverse)
            take((p, OWL.inverseOf, inverse), (inverse, OWL.inverseOf, p), (inverse, RDF.type, OWL.ObjectProperty))
            spec.update({"InverseLabel": ids[inverse], "InverseStatedField": "IsStatedAsInverse"})
            spec["InverseRdfsLabel"] = label_of(inverse)
            for s, o in g.subject_objects(inverse):
                if s in rows and o in rows:
                    pairs.setdefault((o, s), {})["IsStatedAsInverse"] = True
                    take((s, inverse, o))
        if not pairs and spec.get("ChainOf"):
            spec["OntologyRole"] = "property"
        cols = [_field(f"{name}Id", "string"), _field("Subject", "string", "relationship", RelatedTo="Individuals"),
                _field("Object", "string", "relationship", RelatedTo="Individuals"), _field("IsStated", "boolean")]
        if inverse is not None:
            cols.append(_field("IsStatedAsInverse", "boolean"))
        tables[name] = {"Description": f"{pid}: one row per pair it links.", "schema": cols,
                        "data": [{f"{name}Id": f"{ids[s]}|{pid}|{ids[o]}", "Subject": ids[s], "Object": ids[o],
                                  "IsStated": flags.get("IsStated", False),
                                  **({"IsStatedAsInverse": flags.get("IsStatedAsInverse", False)} if inverse is not None else {})}
                                 for (s, o), flags in sorted(pairs.items(), key=str)]}
        erb_tables.append(spec)
        done.add(p)

    # ---- Links from this ontology's terms to outside terms (in one order every time: a graph has none of its own).
    for s, pred, o in sorted(g, key=lambda t: (str(t[0]), str(t[1]), str(t[2]))):
        if (s, pred, o) in consumed or s not in ids or not isinstance(o, URIRef) or o in ids:
            continue
        if pred in link_predicates and outside(o):
            ns, local = split(str(o))
            vid = vocabularies.setdefault(ns, prefixes.get(ns) or f"ns{len(vocabularies) + 1}")
            outside_label = plain_label(o)
            links.append({"Thing" if s not in obj_props + data_props else "Property": ids[s],
                          "Relation": g.namespace_manager.normalizeUri(pred), "Vocabulary": vid, "LocalName": local,
                          "OutsideLabel": str(outside_label) if outside_label is not None else None})
            take((s, pred, o))
            for t in [*g.triples((o, RDF.type, None)), *([(o, RDFS.label, outside_label)] if outside_label is not None else [])]:
                take(t)

    # ---- Everything else, kept as it is.
    axioms = []

    def show(node) -> str:
        if isinstance(node, Literal):
            return node.n3(g.namespace_manager)
        if node in ids:
            return "{" + ids[node] + "}"
        return f"<{node}>"

    leftovers = [t for t in g if t not in consumed and not str(t[1]).startswith(ERB_NS)
                 and not (str(t[0]).startswith(ERB_NS))]
    plain = [t for t in leftovers if not isinstance(t[0], BNode) and not isinstance(t[2], BNode)]
    for n, (s, pred, o) in enumerate(sorted(plain, key=str), 1):
        row = {"ERBOntologyAxiomId": f"kept-{n}", "Subject": show(s), "Predicate": f"<{pred}>"}
        if isinstance(o, Literal):
            row.update({"Object": str(o), "ObjectIsLiteral": True, "Datatype": g.namespace_manager.normalizeUri(o.datatype) if o.datatype else None})
            if o.language:
                row["Language"] = o.language
        else:
            row["Object"] = show(o)
        axioms.append(row)
    blank = [t for t in leftovers if isinstance(t[0], BNode) or isinstance(t[2], BNode)]
    if blank:
        # As N-Triples (which is Turtle): full IRIs, so it needs no prefix the written ontology may not declare.
        sub = Graph()
        for t in blank:
            sub.add(t)
        body = "\n".join(sorted(line for line in sub.serialize(format="nt").splitlines() if line.strip()))
        axioms.append({"ERBOntologyAxiomId": "kept-turtle", "Turtle": body})

    rulebook = {"Name": str(g.value(onto_iri, RDFS.label)) if onto_iri is not None and g.value(onto_iri, RDFS.label) else "An ontology",
                "Description": "Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it."}
    rulebook["__meta__"] = {"schema": [_field("MetaKey", "string"), _field("ValueType", "string"), _field("StringValue", "string")],
                            "data": [{"MetaKey": k, "ValueType": "string", "StringValue": v} for k, v in meta]}
    rulebook["Individuals"] = {"Description": "Every individual of the ontology.", "schema": schema,
                               "data": [{f["name"]: rows[i].get(f["name"]) for f in schema} for i in individuals]}
    rulebook.update(tables)
    # (ERBTableId: the row's key, as the platform's Schema module keeps it; it is the table's name. Every table a
    # rulebook holds keys its rows by an ...Id field: a substrate takes no other for a key.)
    tcols = ["ERBTableId", "TableName", "OntologyRole", "OntologyLabel", "RdfsLabel", "SubjectField", "ObjectField", "ValueField",
             "StatedField", "InverseLabel", "InverseRdfsLabel", "InverseStatedField", "IsSymmetric", "IsTransitive",
             "IsFunctional", "IsIrreflexive", "IsAsymmetric", "SubPropertyOf", "DisjointWith", "ChainOf", "DomainClass",
             "RangeClass"]
    if any(spec.get("ChainThrough") for spec in erb_tables):
        tcols.insert(tcols.index("ChainOf") + 1, "ChainThrough")     # (only when a chain goes through a class: every other rulebook stays as it was)
    if any(spec.get("ChainFrom") for spec in erb_tables):
        tcols.insert(tcols.index("ChainOf") + 1, "ChainFrom")        # (only when a chain is from a class: every other rulebook stays as it was)
    rulebook["ERBTables"] = {"schema": [_field(c, _column_datatype(c)) for c in tcols],
                             "data": [{"ERBTableId": "Individuals", "TableName": "Individuals", "OntologyRole": "individuals"}]
                             + [{**{c: spec.get(c) for c in tcols}, "ERBTableId": spec.get("TableName")} for spec in erb_tables]}
    fcols = ["ERBFieldId", "ERBTable", "FieldName", "OntologyRole", "OntologyLabel", "TypeOf", "RdfsLabel", "DisjointClasses",
             "RowsAreDistinct", "IsFunctional",
             "IsSymmetric", "IsTransitive", "IsIrreflexive", "IsAsymmetric", "SubPropertyOf", "DisjointWith", "DomainClass",
             "RangeClass", "IntersectionOf", "OnProperty", "OnInverse", "HasValue", "SomeValuesFrom", "MinCount", "OnClass"]
    if any(len(entry) > 5 and entry[5].get("ValueFormula") for entry in erb_fields):
        fcols.append("ValueFormula")        # (only when the ontology has a derived value: every other rulebook stays as it was)
    frows = []
    for entry in erb_fields:
        table, column, role, label, type_of = entry[:5]
        extra = entry[5] if len(entry) > 5 else {}
        frows.append({"ERBFieldId": f"{table}.{column}", "ERBTable": table, "FieldName": column, "OntologyRole": role,
                      "OntologyLabel": label, "TypeOf": type_of, **{k: extra.get(k) for k in fcols[6:]}})
    rulebook["ERBFields"] = {"schema": [_field(c, _column_datatype(c)) for c in fcols],
                             "data": [{c: r.get(c) for c in fcols} for r in frows]}
    if axioms:
        acols = ["ERBOntologyAxiomId", "Subject", "Predicate", "Object", "ObjectIsLiteral", "Datatype", "Turtle"]
        if any(a.get("Language") for a in axioms):
            acols.insert(acols.index("Datatype") + 1, "Language")      # (only when a literal has a tag: every other rulebook stays as it was)
        rulebook["ERBOntologyAxioms"] = {"Description": "What the ontology says that the tables above do not hold, kept as it is.",
                                         "schema": [_field(c, "boolean" if c.startswith("Object") and c.endswith("Literal") else "string") for c in acols],
                                         "data": [{c: a.get(c) for c in acols} for a in axioms]}
    if vocabularies:
        rulebook["Vocabularies"] = {"schema": [_field("VocabularyId", "string"), _field("Label", "string"), _field("Namespace", "string")],
                                    "data": [{"VocabularyId": vid, "Label": vid, "Namespace": ns} for ns, vid in sorted(vocabularies.items(), key=lambda x: x[1])]}
        lcols = ["VocabularyLinkId", "Thing", "Property", "Relation", "Vocabulary", "LocalName", "OutsideLabel"]
        rulebook["VocabularyLinks"] = {"schema": [_field(c, "string") for c in lcols],
                                       "data": [{"VocabularyLinkId": f"{l.get('Thing') or l.get('Property')}~{l['Vocabulary']}:{l['LocalName']}~{l['Relation']}",
                                                 **{c: l.get(c) for c in lcols[1:]}} for l in links]}
    return rulebook


def _definition(g, c, ids, classes, properties):
    """A defined class's owl:equivalentClass, as the ERBFields definition columns ({columns}, [its triples]), when it
    has the shape a rulebook declares (domain_ontology; an ontology-form rulebook's ClassDefinitions): named classes
    it is all of (IntersectionOf), at most one union of named classes (UnionOf), complements of named classes (NotIn:
    OWL's complement, an open world's), and at most one restriction of one property with one of hasValue,
    someValuesFrom, allValuesFrom (AllValuesFrom) or a minimum count; None for any other, which is kept as it is."""
    from rdflib import BNode, Literal, OWL, RDF, URIRef
    from rdflib.collection import Collection
    found = list(g.objects(c, OWL.equivalentClass))
    if len(found) != 1 or not isinstance(found[0], BNode):
        return None
    node, cells, said = found[0], [(c, OWL.equivalentClass, found[0])], {}

    def own(n):
        return list(g.triples((n, None, None)))

    def list_cells(head):
        out, walk = [], head
        while walk is not None and walk != RDF.nil:
            out.extend(own(walk))
            walk = g.value(walk, RDF.rest)
        return out if walk is not None else None

    def shape(n):
        """What a nameless part is: ("restriction" | "union" | "complement", ...) or None."""
        predicates = {p for _, p, _ in own(n)}
        if (n, RDF.type, OWL.Restriction) in g:
            return ("restriction",)
        if predicates == {RDF.type, OWL.unionOf} and (n, RDF.type, OWL.Class) in g:
            head = g.value(n, OWL.unionOf)
            listed, more = list(Collection(g, head)), list_cells(head)
            if more is None or len(listed) < 2 or any(not isinstance(m, URIRef) or m not in classes for m in listed):
                return None
            return ("union", listed, own(n) + more)
        if predicates == {RDF.type, OWL.complementOf} and (n, RDF.type, OWL.Class) in g:
            other = g.value(n, OWL.complementOf)
            if not isinstance(other, URIRef) or other not in classes:
                return None
            return ("complement", other, own(n))
        return None

    top = shape(node)
    if top is not None:
        named, nameless = [], [(node, top)]
    elif {p for _, p, _ in own(node)} == {RDF.type, OWL.intersectionOf} and (node, RDF.type, OWL.Class) in g:
        head = g.value(node, OWL.intersectionOf)
        listed, more = list(Collection(g, head)), list_cells(head)
        if more is None:
            return None
        named = [m for m in listed if isinstance(m, URIRef)]
        nameless = [(m, shape(m)) for m in listed if isinstance(m, BNode)]
        if any(m not in classes for m in named) or any(kind is None for _, kind in nameless) or len(named) + len(nameless) < 2:
            return None
        cells += own(node) + more
    else:
        return None
    restrictions = [m for m, kind in nameless if kind[0] == "restriction"]
    unions = [kind for _, kind in nameless if kind[0] == "union"]
    complements = [kind for _, kind in nameless if kind[0] == "complement"]
    if len(restrictions) > 1 or len(unions) > 1:
        return None
    if complements and not (named or unions or restrictions):
        return None                 # (only what a member is not: no row says that)
    said["IntersectionOf"] = ", ".join(ids[m] for m in named) or None
    if unions:
        said["UnionOf"] = ", ".join(ids[m] for m in unions[0][1])
        cells += unions[0][2]
    if complements:
        said["NotIn"] = ", ".join(ids[kind[1]] for kind in complements)
        for kind in complements:
            cells += kind[2]
    restriction = restrictions[0] if restrictions else None
    if restriction is not None:
        triples = own(restriction)
        on = g.value(restriction, OWL.onProperty)
        inverse = None
        if isinstance(on, BNode):
            inner = own(on)
            if len(inner) != 1 or inner[0][1] != OWL.inverseOf:
                return None
            inverse, on = inner, inner[0][2]
        if on not in properties:
            return None
        rest = {p: x for _, p, x in triples if p not in (RDF.type, OWL.onProperty)}
        said.update({"OnProperty": ids[on], "OnInverse": True if inverse else None})
        if set(rest) == {OWL.hasValue}:
            value = rest[OWL.hasValue]
            said["HasValue"] = str(value) if isinstance(value, Literal) else ids.get(value)
        elif set(rest) == {OWL.someValuesFrom} and rest[OWL.someValuesFrom] in classes:
            said["SomeValuesFrom"] = ids[rest[OWL.someValuesFrom]]
        elif set(rest) == {OWL.allValuesFrom} and rest[OWL.allValuesFrom] in classes and not inverse:
            said["AllValuesFrom"] = ids[rest[OWL.allValuesFrom]]
        elif set(rest) == {OWL.minQualifiedCardinality, OWL.onClass} and rest[OWL.onClass] in classes:
            said.update({"MinCount": int(rest[OWL.minQualifiedCardinality]), "OnClass": ids[rest[OWL.onClass]]})
        elif set(rest) == {OWL.minCardinality}:
            said["MinCount"] = int(rest[OWL.minCardinality])
        else:
            return None
        if said.get("HasValue") is None and OWL.hasValue in rest:
            return None
        cells += triples + (inverse or [])
    return said, cells


def _column_datatype(column: str) -> str:
    """The datatype of an ERBTables or ERBFields column this writes."""
    if column.startswith("Is") or column in ("RowsAreDistinct", "OnInverse"):
        return "boolean"
    return "integer" if column == "MinCount" else "string"


def _value(literal, datatype):
    text = str(literal)
    if datatype == "integer":
        return int(text)
    if datatype in ("number", "decimal", "float"):
        return float(text)
    if datatype == "boolean":
        return text in ("true", "1")
    if datatype == "date" and text.endswith("T00:00:00"):
        return text[:10]
    return text


def to_rulebook(path: Path, reasoning: bool = False, self_links: bool = True, property_switches: bool = False) -> dict:
    """``reasoning``: the tables, with the fields that conclude what the axioms state (reasoning.add). An ontology-form
    rulebook is then read as those tables too (through its own OWL), never as its concept form, and the switches it
    holds as rows (which rules are on, which properties are part of the ontology) are set on the tables' one row."""
    text = path.read_text(encoding="utf-8")
    if reasoning:
        import reasoning as rules
        ontology = None
        if path.suffix == ".json":
            rulebook = json.loads(text)
            if of._form_marker(rulebook) is not None:
                raise OntologyFormError("A concept rulebook extracted from an ontology is laid over its base ontology: "
                                        "give the ontology it came from, and its tables are written with their reasoning")
            if all(of.is_table(rulebook.get(n)) for n in ("Things", "Properties", "Statements")):
                import rulebook_to_ontology as rto
                # (definitions=False: the definitions it holds as rows are handed to the tables as rows, below, never as OWL to be read again)
                ontology, text = rulebook, rto.forms(rulebook, path.stem, definitions=False, only={f"{path.stem}.ttl"})[f"{path.stem}.ttl"]
            else:      # a domain model already: its own tables
                return rules.add(rulebook, self_links=self_links, property_switches=property_switches)
        definitions, settings = rules.given_by(ontology) if ontology is not None else ([], {})
        model = rules.add(from_turtle(text), self_links=self_links, property_switches=property_switches,
                          definitions=definitions, settings=settings, clock=rules.clock_of(ontology) if ontology is not None else None,
                          closures=rules.closed_by(ontology) if ontology is not None else None)
        return rules.carry(ontology, model) if ontology is not None else model
    if path.suffix == ".json":
        rulebook = json.loads(text)
        if all(of.is_table(rulebook.get(n)) for n in ("Things", "Properties", "Statements")) and of._form_marker(rulebook) is None:
            statements = rulebook["Statements"]["data"]
            if statements and all("IsInEffect" not in r for r in statements):
                # An ontology nothing has built (rulebook-to-ontology's own output): its facts in effect are those
                # it states, as rulebook-to-ontology writes them.
                rulebook = {**rulebook, "Statements": {**rulebook["Statements"],
                            "data": [{**r, "IsInEffect": r.get("IsStated") is True} for r in statements]}}
            return of.extract(rulebook)
        return rulebook
    return from_turtle(text)


def main(argv: list) -> int:
    flags = [a for a in argv if a.startswith("--")]
    argv = [a for a in argv if not a.startswith("--")]
    if len(argv) != 2 or set(flags) - {"--reasoning", "--no-self-links", "--property-switches"}:
        raise SystemExit(__doc__)
    rulebook = to_rulebook(Path(argv[0]), reasoning="--reasoning" in flags, self_links="--no-self-links" not in flags,
                           property_switches="--property-switches" in flags)
    Path(argv[1]).write_text(rulebook_layout.format_document(rulebook), encoding="utf-8")
    print(f"wrote {argv[1]}")
    return 0


if __name__ == "__main__":
    import reasoning
    try:
        sys.exit(main(sys.argv[1:]))
    except (OntologyFormError, reasoning.ReasoningError) as error:
        # (what it refuses it says in plain words: a running app hands them to the person who asked, a formula that names no value included)
        print(f"ontology-to-rulebook: {error}", file=sys.stderr)
        sys.exit(1)
