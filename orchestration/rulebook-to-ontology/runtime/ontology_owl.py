#!/usr/bin/env python3
"""An ontology-form rulebook as real OWL 2, and back.

A rulebook in the ONTOLOGY form (``orchestration/ontology_form.py``: Jessica
Talisman's South Park model, and any rulebook written into it) holds an ontology as
rows: classes and individuals in ``Things``, properties in ``Properties``, the
axioms between properties in ``PropertyAxioms``, facts in ``Statements``. This
module writes those rows as the OWL an ontologist expects to open, and reads such a
file back:

* ``to_owl(rulebook)``        : the rows as OWL 2 in Turtle, TBox and ABox
* ``from_owl(turtle, base)``  : a Turtle file laid over a base ontology rulebook

It is NOT ``rulebook-to-owl``. That tool encodes a rulebook's own tables as classes
and its formulas as SHACL rules, for any rulebook. This one writes the DOMAIN:
``isParentOf`` is an ``owl:ObjectProperty`` with an ``owl:inverseOf``, Stan is a
``owl:NamedIndividual``, and a standard reasoner (HermiT) can be asked what follows.

What is written, row by row:

==========================================  =============================================
In the rulebook                             In the file
==========================================  =============================================
``__meta__`` model_iri, model_title (else   ``<iri> a owl:Ontology`` with its label,
  title), source_*, model_license            comment, ``dcterms:title``, ``dcterms:
                                            description``, ``dcterms:license`` (only
                                            when declared), ``dcterms:source``
``Things``, Kind class                      ``owl:Class`` (also ``owl:NamedIndividual``
                                            when a fact is about it: punning)
``Things``, Kind individual                 ``owl:NamedIndividual``; its portrait's page
                                            is ``rdfs:seeAlso``
``Properties``, PropertyKind object         ``owl:ObjectProperty``; IsSymmetric and
                                            IsTransitive add ``owl:SymmetricProperty``
                                            and ``owl:TransitiveProperty``
``Properties``, PropertyKind datatype       ``owl:DatatypeProperty``, ``rdfs:range`` its
                                            Datatype
``Properties``, PropertyKind type           ``rdf:type`` itself; not declared
DomainClass, RangeClass                     ``rdfs:domain``, ``rdfs:range``
``PropertyAxioms`` inverse                  ``owl:inverseOf`` when both properties name
                                            each other; a one-way row, which says only
                                            "P of A to B gives Q of B to A", is
                                            ``P rdfs:subPropertyOf [ owl:inverseOf Q ]``
``PropertyAxioms`` subproperty              ``rdfs:subPropertyOf``
``PropertyAxioms`` chain                    ``owl:propertyChainAxiom ( First Second )``
``PropertyAxioms`` chain with Through C     ``owl:propertyChainAxiom ( First CSelf Second )``
                                            and ``C owl:equivalentClass [ owl:onProperty
                                            CSelf ; owl:hasSelf true ]``: the chain holds
                                            only through a member of C (rolification;
                                            OWL 2 DL, outside OWL 2 RL)
``PropertyAxioms`` chain with From C       ``owl:propertyChainAxiom ( CSelf First Second )``,
                                            or ``( CSelf First )`` for a chain of one link
                                            (Second blank, only with a From): the chain
                                            holds only from a member of C (the same
                                            rolification; with a Through T as well,
                                            ``( CSelf First TSelf Second )``)
``PropertyAxioms`` disjoint                 ``owl:propertyDisjointWith``
``Things.DisjointWith`` of a class          ``owl:disjointWith`` (ids separated by ', '; the Disjoint rule's switch)
``VocabularyLinks``, Relation ``is``        the term is written with that outside IRI
``VocabularyLinks``, any other Relation     that predicate to the outside term, which is
                                            declared with its OWL type
``Statements`` in effect                    one triple each
==========================================  =============================================

Every other term is written in the ontology's own namespace (``__meta__``
``model_namespace``, prefix ``model_prefix``). ``Vocabularies`` and
``VocabularyLinks`` are optional: a rulebook without them has no outside links.

``to_owl(rulebook, switched=True)`` writes only the axioms of the rules that are
switched on (``Rules.IsEnabled``, through ``FiringKinds``) and only the properties
that are in the ontology (``Properties.IsOutOfOntology`` not true: a property that
is out goes with its facts, every axiom that names it and its links, see
``without_properties_out``): the ontology a reasoner is compared with for one state
of the switches. The other declarations, labels, vocabulary links and facts are
always written.

Which facts are in effect is the rulebook's own computed ``Statements.IsInEffect``.
Nothing here computes a rule; a rulebook that has not been built is refused.

Differences an ontologist should know about (they are the model's, not this file's):
the model never concludes a link from a thing to itself, and a property with one
current value (``HasOneCurrentValue``) is the page's policy, not
``owl:FunctionalProperty``: only the value in effect is written.

``from_owl`` reads exactly what ``to_owl`` writes. It brings the base ontology's
things, properties, axioms and facts in line with the file through
``ontology_form``'s own ``extract`` and ``inject`` (the file's rows are put in the
ontology's tables, read as concept tables, and laid over the base, so a fact is
switched on or off against the base and the page's own tables are kept), then sets
the vocabulary links. What the model cannot hold (class expressions, restrictions,
cardinality, a subclass link between two of the ontology's own classes, a chain that
is not two links, ``owl:sameAs``, functional properties...) is listed in plain words
in ``report["refused"]``, one line per axiom, and by default the file is then
refused whole (``OwlRefused``), so nobody believes an import said more than it did;
``partial=True`` imports the rest. An annotation the model has no place for is
listed in ``report["ignored"]`` and does not stop the import. Nothing is dropped
without a line.

    python3 orchestration/ontology_owl.py export <ontology.json> <out.ttl> [--switched]
    python3 orchestration/ontology_owl.py import <in.ttl> <base-ontology.json> <out-ontology.json> [--partial]

The tools ``oss-ontology-rulebook-to-owl`` and ``oss-owl-to-ontology-rulebook`` in
``effortless-tools/`` call the same two functions.
"""

from __future__ import annotations

import json
import logging
import re
import sys
from pathlib import Path
from urllib.parse import quote, unquote

sys.path.insert(0, str(Path(__file__).resolve().parent))
import ontology_form as of  # noqa: E402  the one mapping of the ontology form

OntologyFormError = of.OntologyFormError


class OwlRefused(OntologyFormError):
    """The file says something the ontology model cannot hold. ``report`` lists it.

    ``written_from_tables`` says the file is the ontology this tool wrote from a rulebook of tables (a domain model),
    which says more than the ontology form holds: the first line then says so, because a reader who changed one fact
    in such a file otherwise takes the refusal for the change (2026-12-07)."""

    def __init__(self, report: dict, written_from_tables: bool = False):
        self.report = report
        self.written_from_tables = written_from_tables
        lines = report["refused"]
        things = f"{len(lines)} thing{'s' if len(lines) != 1 else ''} this ontology's model cannot hold, so nothing was imported:"
        first = (f"This file is the ontology of a rulebook of tables, not this ontology's own export (rulebook-to-ontology "
                 f"wrote it from that rulebook, and its notes are about that rulebook's rows and fields). It says {things}"
                 if written_from_tables else f"The file says {things}")
        super().__init__(first + "\n" + "\n".join(f"  - {line}" for line in lines))


STANDARD_PREFIXES = (
    ("owl", "http://www.w3.org/2002/07/owl#"),
    ("rdf", "http://www.w3.org/1999/02/22-rdf-syntax-ns#"),
    ("rdfs", "http://www.w3.org/2000/01/rdf-schema#"),
    ("xsd", "http://www.w3.org/2001/XMLSchema#"),
    ("dcterms", "http://purl.org/dc/terms/"),
)
NS = dict(STANDARD_PREFIXES)
IS = "is"
CLASS_LINKS = ("rdfs:subClassOf", "owl:equivalentClass")
PROPERTY_LINKS = ("rdfs:subPropertyOf", "owl:equivalentProperty")
INDIVIDUAL_LINKS = ("owl:sameAs",)
# The links that say a term IS the outside term (the same class, property or individual), by which exact_source
# writes the outside model back under its own IRIs.
IDENTITY_RELATIONS = (IS, "owl:equivalentClass", "owl:equivalentProperty", "owl:sameAs")
# The axiom kinds (FiringKinds) a Properties yes/no field or a domain or range answers to.
FLAG_KINDS = {"IsSymmetric": "symmetric", "IsTransitive": "transitive"}
DOMAIN_KIND, RANGE_KIND = "domain", "range"
def disjoint_ids(cell) -> list:
    """Things.DisjointWith: class ids separated by ', ' (a blank cell says none)."""
    if cell is None or (isinstance(cell, str) and not cell.strip()):
        return []
    if not isinstance(cell, str):
        raise OntologyFormError(f"Things.DisjointWith is {cell!r}: class ids separated by ', '")
    return [part.strip() for part in cell.split(",") if part.strip()]


DISJOINT_KIND = "disjoint"     # Things.DisjointWith: owl:disjointWith between two of the ontology's own classes (the Disjoint rule)
SUBCLASS_KIND = "subclass"     # Things.SubClassOf: rdfs:subClassOf between two of the ontology's own classes

# The lexical form each datatype allows (XML Schema part 2). A literal outside it would make
# the file inconsistent for any reasoner, so it is refused here, by name.
_NUMBER = r"[+-]?(\d+(\.\d*)?|\.\d+)"
XSD_LEXICAL = {
    "xsd:string": None,
    "xsd:integer": r"[+-]?\d+",
    "xsd:decimal": _NUMBER,
    "xsd:double": rf"({_NUMBER}([eE][+-]?\d+)?|[+-]?INF|NaN)",
    "xsd:float": rf"({_NUMBER}([eE][+-]?\d+)?|[+-]?INF|NaN)",
    "xsd:boolean": r"(true|false|1|0)",
    "xsd:date": r"-?\d{4,}-\d{2}-\d{2}(Z|[+-]\d{2}:\d{2})?",
    "xsd:dateTime": r"-?\d{4,}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})?",
}
# OWL 2's datatype map has xsd:dateTime and not xsd:date (OWL 2 Structural Specification, 4), so a rulebook date
# is written as the xsd:dateTime of its first instant, and the property says the rulebook's own datatype
# (erb:datatype) so the reader gives the date back.
OWL_DATATYPE = {"xsd:date": "xsd:dateTime"}
ERB_NS = "https://effortlessapi.com/ns/erb#"
PROV_NS = "http://www.w3.org/ns/prov#"
# Where a term came from: prov:wasDerivedFrom an IRI minted in the ontology's own namespace for the rulebook row that
# said it (``<ns>rulebook/ERBTables/Parenthoods``), each typed prov:Entity. A reader of the ontology skips them.
PROVENANCE_PATH = "rulebook/"
# The header's note on what is outside OWL 2 RL (a defined class with an existential or a minimum cardinality).
OUTSIDE_RL = "Outside OWL 2 RL (inside OWL 2 DL): "
# A chain that holds only through a member of a class (PropertyAxioms.Through): its middle link is the class's own
# property of being itself (rolification: ``C owl:equivalentClass [ owl:onProperty CSelf ; owl:hasSelf true ]``), named
# by this suffix on the class's id. ``rolled_chains`` reads it back.
THROUGH, SELF_SUFFIX = "Through", "Self"
# A chain that holds only from a member of a class (PropertyAxioms.From): its FIRST link is the class's own property of
# being itself, the same property a chain through the class has (``( CSelf First Second )``; with a Through T too,
# ``( CSelf First TSelf Second )``). With a From a chain may be one link (Second blank): ``( CSelf First )``.
FROM = "From"
DEFINED_WORDS = " is defined: a member is exactly something that "     # how a defined class's comment says it
# The tool's own annotations, each declared (with a label, for ROBOT report) when the file uses it.
ERB_TERMS = {
    "datatype": ("rulebook datatype", "The rulebook's own datatype of a property whose values OWL 2 holds as another "
                                      "(a date is the xsd:dateTime of its first instant)."),
    "closedWorldCharacteristic": ("characteristic checked in the closed world",
                                  "A characteristic the rulebook declares (irreflexive, asymmetric) of a property that is "
                                  "not simple (transitive, the head of a property chain, or with such a sub-property). OWL 2 "
                                  "DL does not allow the axiom on it, so it is checked over the data in hand by a SHACL "
                                  "shape of the .shapes.ttl file."),
    "translation": ("how the formula is read", "How a derived field's formula is read: dl (a defined class, an OWL axiom), "
                                               "shacl (a SHACL Core check), sparql-only (a SHACL-SPARQL rule) or untranslated "
                                               "(its rdfs:comment says why)."),
    "formula": ("rulebook formula", "The rulebook's formula of a derived field."),
    "valueFormula": ("derived value", "What an individual's value of this property is: a formula over its own values, the values "
                                      "at the other ends of its links and the world's clock (NOW()), in the ontology's own names. "
                                      "Computed by the rulebook's engines, never by an OWL reasoner, which cannot compute it."),
    "fieldType": ("rulebook field type", "The rulebook's type of a derived field: calculated, lookup or aggregation."),
    "defines": ("defines the class", "The defined class a computed yes/no field concludes membership of."),
    "translationSummary": ("formulas, by how they are read", "How many derived fields are read each way."),
    "untranslatedField": ("derived field not read", "A derived field of a table whose rows are this property's facts: "
                                                    "no row is an individual, so nothing holds its value."),
}
PROVENANCE_LABEL = {"ERBTables": "the ERBTables row {key}", "ERBFields": "the ERBFields row {key}",
                    "table": "the rulebook table {key}", "field": "the rulebook field {key}"}

PREFIX_NAME = re.compile(r"^[A-Za-z][A-Za-z0-9_-]*$")
LOCAL_NAME = re.compile(r"^[A-Za-z_][A-Za-z0-9_-]*$")
IRI_FORBIDDEN = re.compile(r"[\s<>\"{}|\\^`]")
IRI_SAFE = "-._~!$&'()*+,;=:@"


# --------------------------------------------------------------------------- reading the rows

def _rows(doc: dict, name: str) -> list:
    return [of._stored_row(doc[name], r) for r in doc[name]["data"]]


def _sorted(rows: list, key: str) -> list:
    return sorted(rows, key=lambda r: (r["SortOrder"] if type(r.get("SortOrder")) is int else 10 ** 9, str(r[key])))


def _check_iri(iri: str, where: str) -> str:
    if not isinstance(iri, str) or not iri or IRI_FORBIDDEN.search(iri):
        raise OntologyFormError(f"{where}: {iri!r} cannot be written as an IRI")
    return iri


class _Ontology:
    """An ontology-form rulebook's rows, checked, with each term's IRI."""

    def __init__(self, doc: dict, what: str, namespace: str | None = None, stated: bool = False):
        native = of._native(doc, what)
        self.what = what
        self.doc = doc
        self.type_pid = native["type"]
        meta = {}
        if of.is_table(doc.get(of.META_TABLE)):
            for row in doc[of.META_TABLE]["data"]:
                if isinstance(row.get("StringValue"), str):
                    meta[row.get("MetaKey")] = row["StringValue"]
        self.meta = meta
        if not meta.get("model_namespace") and namespace:
            meta["model_namespace"] = namespace
        if not meta.get("model_namespace"):
            raise OntologyFormError(
                f"{what} has no __meta__ row model_namespace: the IRI every term of the ontology "
                f"starts with (and model_iri, model_prefix beside it)")
        self.namespace = _check_iri(meta["model_namespace"], "__meta__ model_namespace")
        self.iri = _check_iri(meta.get("model_iri") or self.namespace.rstrip("#/"), "__meta__ model_iri")
        self.prefix = meta.get("model_prefix") or ""
        if self.prefix and not PREFIX_NAME.match(self.prefix):
            raise OntologyFormError(f"__meta__ model_prefix {self.prefix!r} cannot be a prefix: letters, digits, _ and -")

        self.things = _sorted(_rows(doc, "Things"), "ThingId")
        self.thing = {t["ThingId"]: t for t in self.things}
        for t in self.things:
            if t["Kind"] not in ("class", "individual"):
                raise OntologyFormError(f"Thing {t['ThingId']} is of kind {t['Kind']!r}; a thing is a class or an individual")
        self.properties = _sorted(_rows(doc, "Properties"), "PropertyId")
        self.property = {p["PropertyId"]: p for p in self.properties}
        self.axioms = _rows(doc, "PropertyAxioms")
        self.portrait_page = {}
        if of.is_table(doc.get("Portraits")):
            self.portrait_page = {r.get("PortraitId"): r.get("Page") for r in doc["Portraits"]["data"]}

        # The outside vocabularies, when the rulebook has the tables.
        self.has_links = of.is_table(doc.get("Vocabularies")) and of.is_table(doc.get("VocabularyLinks"))
        self.vocabularies = _sorted(_rows(doc, "Vocabularies"), "VocabularyId") if self.has_links else []
        self.vocabulary = {}
        for v in self.vocabularies:
            vid = v["VocabularyId"]
            if not isinstance(vid, str) or not PREFIX_NAME.match(vid):
                raise OntologyFormError(f"Vocabularies: {vid!r} is the prefix its terms are written with: letters, digits, _ and -")
            if vid in self.vocabulary:
                raise OntologyFormError(f"Vocabularies has two rows {vid}")
            _check_iri(v.get("Namespace"), f"Vocabularies {vid}, Namespace")
            self.vocabulary[vid] = v
        self.links = _sorted(_rows(doc, "VocabularyLinks"), "VocabularyLinkId") if self.has_links else []

        self.prefixes = []          # (prefix, namespace), the model's first
        taken = {}
        for prefix, namespace in [(self.prefix, self.namespace),
                                  *((v["VocabularyId"], v["Namespace"]) for v in self.vocabularies),
                                  *STANDARD_PREFIXES]:
            if taken.get(prefix, namespace) != namespace:
                raise OntologyFormError(
                    f"The prefix {prefix or '(none)'} would name two namespaces, {taken[prefix]} and {namespace}: "
                    f"rename the vocabulary, or the ontology's model_prefix")
            if prefix not in taken:
                taken[prefix] = namespace
                self.prefixes.append((prefix, namespace))

        # Each term's IRI: the outside term it IS, or its id in the ontology's own namespace.
        self.thing_iri = {t["ThingId"]: self.namespace + quote(str(t["ThingId"]), safe=IRI_SAFE) for t in self.things}
        self.property_iri = {p["PropertyId"]: self.namespace + quote(str(p["PropertyId"]), safe=IRI_SAFE)
                             for p in self.properties if p["PropertyId"] != self.type_pid}
        self.thing_links, self.property_links = {}, {}      # id -> [(relation curie, outside iri)]
        self.outside_label = {}     # outside iri -> its rdfs:label (VocabularyLinks OutsideLabel, optional)
        identity = set()
        for link in self.links:
            lid = link["VocabularyLinkId"]
            thing, prop = link.get("Thing"), link.get("Property")
            if of._blank(thing) == of._blank(prop):
                raise OntologyFormError(f"VocabularyLinks {lid}: a link is about one thing or one property")
            if link.get("Vocabulary") not in self.vocabulary:
                raise OntologyFormError(f"VocabularyLinks {lid} names the vocabulary {link.get('Vocabulary')!r}, which Vocabularies does not have")
            if of._blank(link.get("LocalName")):
                raise OntologyFormError(f"VocabularyLinks {lid} has no LocalName: the outside term's name")
            outside = _check_iri(self.vocabulary[link["Vocabulary"]]["Namespace"] + str(link["LocalName"]), f"VocabularyLinks {lid}")
            relation = link.get("Relation")
            if not of._blank(thing):
                if thing not in self.thing:
                    raise OntologyFormError(f"VocabularyLinks {lid} is about {thing!r}, which is not in Things")
                allowed = (IS, *CLASS_LINKS) if self.thing[thing]["Kind"] == "class" else (IS, *INDIVIDUAL_LINKS)
                iris, links, term = self.thing_iri, self.thing_links, thing
            else:
                if prop not in self.property or prop == self.type_pid:
                    raise OntologyFormError(
                        f"VocabularyLinks {lid} is about {prop!r}, which is not a property that can be linked "
                        f"(the property of kind 'type' is rdf:type itself)")
                allowed = (IS, *PROPERTY_LINKS)
                iris, links, term = self.property_iri, self.property_links, prop
            if relation not in allowed:
                raise OntologyFormError(
                    f"VocabularyLinks {lid}: the Relation {relation!r} is not one this can write for "
                    f"{'a class' if allowed == (IS, *CLASS_LINKS) else 'an individual' if allowed == (IS, *INDIVIDUAL_LINKS) else 'a property'}; "
                    f"use {', '.join(allowed)}")
            if relation == IS:
                if (links is self.thing_links, term) in identity:
                    raise OntologyFormError(f"VocabularyLinks {lid}: {term} already IS another outside term; a term has one IRI")
                identity.add((links is self.thing_links, term))
                iris[term] = outside
            else:
                links.setdefault(term, []).append((relation, outside))
                said_label = link.get("OutsideLabel")
                if not of._blank(said_label):
                    if self.outside_label.get(outside, said_label) != said_label:
                        raise OntologyFormError(f"VocabularyLinks {lid}: <{outside}> is given two labels, "
                                                f"{self.outside_label[outside]!r} and {said_label!r}")
                    self.outside_label[outside] = said_label
        seen = {}
        for kind, iris in (("thing", self.thing_iri), ("property", self.property_iri)):
            for term, iri in iris.items():
                if iri in seen:
                    raise OntologyFormError(f"{term} and {seen[iri]} would both be written {iri}")
                seen[iri] = term
        self.term_of_iri = {**{iri: ("thing", tid) for tid, iri in self.thing_iri.items()},
                            **{iri: ("property", pid) for pid, iri in self.property_iri.items()}}

        # The facts in effect, as the rulebook computed them; or, for an ontology the mapping has just written
        # from a rulebook and nothing has built (``stated``), the facts it states: nothing switches one off.
        statements = doc["Statements"]["data"]
        if stated:
            if any("IsInEffect" in s for s in statements):
                raise OntologyFormError(f"{what} carries computed IsInEffect values: its facts in effect are those")
            statements = [{**s, "IsInEffect": s["IsStated"] is True} for s in statements]
        if any("IsInEffect" not in s for s in statements):
            raise OntologyFormError(
                f"{what}: Statements rows carry no IsInEffect value: build the ontology rulebook first "
                f"(its computed values say which facts are in effect)")
        self.facts = sorted((s for s in statements if s["IsInEffect"]),
                            key=lambda s: (s["SortOrder"] if type(s.get("SortOrder")) is int else 10 ** 9, s["StatementId"]))

    def datatype(self, pid: str) -> str:
        datatype = self.property[pid].get("Datatype")
        if datatype not in XSD_LEXICAL:
            raise OntologyFormError(
                f"Property {pid} holds values of the datatype {datatype!r}; this writes "
                f"{', '.join(XSD_LEXICAL)}")
        return datatype


# A stored timestamp a rulebook may hold (docs/ERB-BUILD-PARAMETERS.md, erbDateTimeText): ISO 8601 or the Postgres
# text form, with or without its offset, or a day alone. Each is written as the same instant in xsd:dateTime's own
# spelling; a day alone is that day's first instant, with no zone (XML Schema's "local" time), as the rulebook said none.
_STORED_TIMESTAMP = re.compile(
    r"(?P<day>-?\d{4,}-\d{2}-\d{2})(?:[T ](?P<time>\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)"
    r"(?P<zone>Z|[+-]\d{2}(?::?\d{2})?)?)?")


def _xsd_timestamp(text: str) -> str | None:
    found = _STORED_TIMESTAMP.fullmatch(text)
    if not found:
        return None
    clock = found.group("time") or "00:00:00"
    if len(clock) == 5:
        clock += ":00"
    zone = found.group("zone") or ""
    if zone not in ("", "Z"):
        zone = zone[:3] + ":" + (zone[3:].lstrip(":") or "00")
    return f"{found.group('day')}T{clock}{zone}"


def _lexical(datatype: str, text, where: str) -> str:
    if not isinstance(text, str):
        raise OntologyFormError(f"{where}: its value is {text!r}, not text")
    if datatype == "xsd:dateTime":
        text = _xsd_timestamp(text) or text
    pattern = XSD_LEXICAL[datatype]
    if pattern is not None and not re.fullmatch(pattern, text):
        raise OntologyFormError(f"{where}: {text!r} is not a valid {datatype}")
    return text


# --------------------------------------------------------------------------- simple properties

# A property's characteristics that conclude nothing (a fact that breaks one is a contradiction): PropertyAxioms rows
# of these kinds, with no First or Second (ontology_form.CHARACTERISTIC_AXIOMS).
CHARACTERISTIC_OWL = {"irreflexive": "owl:IrreflexiveProperty", "asymmetric": "owl:AsymmetricProperty"}


def not_simple(properties: list, axioms: list, on=lambda kind: True) -> set:
    """The properties that are not SIMPLE under OWL 2 DL's global restrictions (OWL 2 Structural Specification 11.1):
    a property is composite when it is transitive or the head of a property chain, and not simple when it or any of
    its sub-properties (through rdfs:subPropertyOf, owl:inverseOf and symmetry, as property expressions with their
    inverses) is composite. OWL 2 DL allows irreflexive, asymmetric, functional, disjoint and cardinality axioms only
    on simple properties. ``on(kind)`` says whether an axiom of that kind is written (``to_owl``'s switches)."""
    up, composite = {}, set()

    def edge(sub, sup):
        up.setdefault(sub, set()).add(sup)

    for p in properties:
        pid = p["PropertyId"]
        if p.get("IsTransitive") is True and on("transitive"):
            composite |= {(pid, False), (pid, True)}
        if p.get("IsSymmetric") is True and on("symmetric"):
            edge((pid, False), (pid, True))
            edge((pid, True), (pid, False))
    for a in axioms:
        kind, pid, first = a["Kind"], a["Property"], a["First"]
        if kind not in ("chain", "subproperty", "inverse") or not on(kind):
            continue
        if kind == "chain":
            composite |= {(pid, False), (pid, True)}     # the inverse of a chain is the chain of the inverses
        elif kind == "subproperty":
            edge((pid, False), (first, False))
            edge((pid, True), (first, True))
        else:       # P inverse of Q: P is a sub-property of the inverse of Q (a mutual pair says it both ways)
            edge((pid, False), (first, True))
            edge((pid, True), (first, False))
    reached, queue = set(composite), list(composite)
    while queue:
        for sup in up.get(queue.pop(), ()):
            if sup not in reached:
                reached.add(sup)
                queue.append(sup)
    return {pid for pid, _ in reached}


def characteristics(o: "_Ontology", on=lambda kind: True) -> tuple:
    """({property: [the OWL types its characteristics are written as]}, {property: [the characteristics checked by a
    SHACL shape instead]}): a characteristic of a simple property is an OWL axiom; of one that is not simple, OWL 2
    DL forbids the axiom, so the rulebook's declaration is checked over the data in hand (``shapes.py``)."""
    complex_ = not_simple(o.properties, o.axioms, on)
    written, checked = {}, {}
    for a in o.axioms:
        if a["Kind"] in CHARACTERISTIC_OWL and on(a["Kind"]):
            if a["Property"] in complex_:
                checked.setdefault(a["Property"], []).append(a["Kind"])
            else:
                written.setdefault(a["Property"], []).append(CHARACTERISTIC_OWL[a["Kind"]])
    order = list(CHARACTERISTIC_OWL)
    return ({pid: sorted(v, key=lambda t: order.index(next(k for k, owl in CHARACTERISTIC_OWL.items() if owl == t)))
             for pid, v in written.items()},
            {pid: sorted(v, key=order.index) for pid, v in checked.items()})


# --------------------------------------------------------------------------- to_owl

def _string(text) -> str:
    out = str(text).replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n").replace("\r", "\\r").replace("\t", "\\t")
    return f'"{out}"'


def defined_by_rows(rulebook: dict) -> tuple:
    """(the rulebook with a class for each definition, the further axioms that say the definitions, what was left out).

    An ontology-form rulebook may DEFINE classes as rows (its ClassDefinitions table: the columns of an
    owl:equivalentClass, and two OWL cannot say). Each definition OWL can say is written as the equivalence it is; a
    number taken from a setting (MinCountFrom) is pinned at the setting's value, because OWL has no settings: a change
    to it is a new ontology. A definition that counts over the facts in hand (MaxCount with IsClosedWorld: "a school
    nobody attends") is left out, and so is one that compares two individuals' values (CompareValue, CompareOp,
    CompareToValue: OWL 2 has no way to compare a value of one individual with a value of another), one that says the
    classes a member is not of over the facts in hand (NotIn with IsClosedWorld, a closed-world complement: OWL
    concludes no absence), and one that reads a class left out: absence concludes nothing in an open world. So is one
    whose HasValue names, as the value of a link, an individual the ontology does not have (it left, or has not joined):
    nobody can be one. A union
    (UnionOf) is owl:unionOf, "every value is of the class" (AllValuesFrom) is owl:allValuesFrom, and NotIn without
    IsClosedWorld is owl:complementOf: each is written. Where a definition counts (a least number above one), the individuals are declared distinct
    (owl:AllDifferent): OWL does not assume two names are two things, and the rulebook's own count does.

    ``from_owl`` reads them back as the rows they were (``_definitions_of_the_file``, ``_lay_definitions``)."""
    import reasoning
    definitions, settings = reasoning.given_by(rulebook)
    if not definitions:
        return rulebook, [], []
    things = _rows(rulebook, "Things")
    have = {t["ThingId"]: t for t in things}
    properties = {r["PropertyId"]: r for r in _rows(rulebook, "Properties")}
    pinned_from = {r.get("ClassDefinitionId"): r.get("MinCountFrom") for r in rulebook[reasoning.DEFINITIONS]["data"]}
    left_out, written, extra, added, counts = {}, [], [], [], False
    for said in definitions:
        name = said["Class"]
        if said.get("MaxCount") is not None:
            left_out[name] = f"{name}: at most {said['MaxCount']} of the facts in hand, a closed-world count OWL cannot conclude"
        elif said.get("CompareOp"):
            left_out[name] = (f"{name}: its {said.get('CompareValue')} {said['CompareOp']} the {said.get('CompareToValue')} of what it "
                              f"{said.get('OnProperty')}, a comparison of two individuals' values OWL cannot say")
        elif reasoning._list(said.get(reasoning.COMPLEMENT)) and reasoning._yes(said.get("IsClosedWorld")):
            left_out[name] = (f"{name}: of none of {', '.join(reasoning._list(said[reasoning.COMPLEMENT]))} over the facts in hand, a closed-world "
                              "complement OWL cannot conclude (an open world never concludes that a membership does not hold)")
        else:
            derived = [p for p in (said.get("OnProperty"),) if p in properties and not of._blank(properties[p].get("ValueFormula"))]
            on = said.get("OnProperty")
            if derived:
                left_out[name] = (f"{name}: it reads {derived[0]}, a derived value (erb:valueFormula) that the rulebook's engines "
                                  "compute and an OWL reasoner cannot, so a reasoner would conclude no member")
            elif said.get("HasValue") is not None and on in properties and properties[on].get("PropertyKind") == "object" \
                    and (said["HasValue"] not in have or have[said["HasValue"]]["Kind"] != "individual"):
                # (it has left the world, or has not joined: the row stands, nobody is a member, and the file has no individual to name)
                left_out[name] = (f"{name}: it has {on} to {said['HasValue']}, which is no individual of the ontology (it has left, or "
                                  "is not there yet): nobody can be one, and the file has no such individual to name")
    for said in definitions:        # (a definition that reads a class left out goes with it)
        name = said["Class"]
        reads = [c for c in reasoning._list(said.get("IntersectionOf")) + reasoning._list(said.get(reasoning.COMPLEMENT)) + reasoning._list(said.get(reasoning.UNION))
                 + [said.get("SomeValuesFrom"), said.get("OnClass"), said.get(reasoning.ONLY)] if c]
        gone = [c for c in reads if c in left_out]
        if name not in left_out and gone:
            left_out[name] = f"{name}: it reads {gone[0]}, which is left out"
    for said in definitions:
        name = said["Class"]
        if name in left_out:
            continue
        if name in have and have[name]["Kind"] != "class":
            raise OntologyFormError(f"{reasoning.DEFINITIONS} {name}: {name} is an individual of the ontology, and a definition defines a class")
        if name not in have:
            added.append({"ThingId": name, "Label": said.get("Label") or name, "Kind": "class"})
        on = said.get("OnProperty")
        spec = {"where": f"{reasoning.DEFINITIONS} {name}", "class": name, "intersection": reasoning._list(said.get("IntersectionOf")),
                "union": reasoning._list(said.get(reasoning.UNION)), "not": reasoning._list(said.get(reasoning.COMPLEMENT)),
                "on": on, "inverse": reasoning._yes(said.get("OnInverse"))}
        if on is not None:
            if on not in properties:
                raise OntologyFormError(f"{spec['where']} names the property {on!r}, which is not in Properties")
            if said.get("HasValue") is not None:
                if properties[on].get("PropertyKind") == "object":
                    spec["individual"] = said["HasValue"]
                else:
                    spec["value"] = ("literal", str(said["HasValue"]), properties[on].get("Datatype") or "xsd:string")
            elif said.get("SomeValuesFrom"):
                spec["some"] = said["SomeValuesFrom"]
            elif said.get(reasoning.ONLY):
                spec["only"] = said[reasoning.ONLY]
            else:
                number = settings[said["MinCountFrom"]] if said.get("MinCountFrom") else said.get("MinCount")
                if number is None:
                    raise OntologyFormError(f"{spec['where']} names the property {on} and says nothing of it: a value, a class of its values, or a least number")
                spec["min"], spec["on_class"] = int(number), said.get("OnClass")
                if said.get("MinCountFrom"):
                    spec["pinned"] = pinned_from.get(name)
                counts = counts or int(number) > 1
        written.append(name)
        extra.append(("#defined", spec, None))
    individuals = [t["ThingId"] for t in things if t["Kind"] == "individual"]
    if counts and len(individuals) > 1:
        extra.append(("#alldifferent", individuals, reasoning.DEFINITIONS))
    doc = {**rulebook, "Things": {**rulebook["Things"], "data": things + added}}
    return doc, extra, [left_out[name] for name in sorted(left_out)]


def closed_by_rows(rulebook: dict, more: list = ()) -> list:
    """The further axioms that say the rulebook's closures (``Things.ClosedProperties``: the facts stated of this
    individual for the property are all it has): one ``#closed`` for each individual and property, written by ``to_owl``
    as the individual typed "the property only to these", the values it states (owl:allValuesFrom of an owl:oneOf; of
    owl:Nothing when it states none). It is what lets a reasoner conclude "only" (a vegetarian pizza has only
    vegetarian toppings) in an open world. The individuals are declared distinct with it (owl:AllDifferent, unless
    ``more`` already does): "only to these" says nothing about how many there are while two names may be one thing,
    and the rulebook's own rows are distinct. Written with the definitions, and left out with them."""
    import reasoning
    closed = reasoning.closed_by(rulebook)
    if not closed:
        return []
    kinds = {r["PropertyId"]: r.get("PropertyKind") for r in _rows(rulebook, "Properties")}
    out = []
    for individual in sorted(closed):
        for pid in sorted(set(closed[individual])):
            if kinds.get(pid) != "object":
                raise OntologyFormError(f"Things {individual}: {reasoning.CLOSED} names {pid!r}, which is no property that links two things")
            out.append(("#closed", (individual, pid), None))
    individuals = [t["ThingId"] for t in _rows(rulebook, "Things") if t["Kind"] == "individual"]
    if len(individuals) > 1 and not any(e[0] == "#alldifferent" and e[2] == reasoning.DEFINITIONS for e in more):
        out.append(("#alldifferent", individuals, reasoning.DEFINITIONS))
    return out


def without_properties_out(rulebook: dict) -> dict:
    """The rulebook without the properties and the classes that are switched out of its ontology
    (``Properties.IsOutOfOntology``; ``Things.IsOutOfOntology`` on a class row): each such property, the facts stated
    with it, every axiom that names it and its links to other vocabularies; each such class, the facts that something
    is one, the subclass links and the domains and ranges that name it. A property that is out holds no fact and no
    rule concludes one (``Firings.Applies``), and nobody is of a class that is out, stated or concluded, and nothing
    follows from being one (the tables' ``<Class>ClassIsIn``), so the ontology a reasoner is asked to hold the rules
    against is the ontology without them: their axioms left in, an ancestor link nobody states was concluded by the
    reasoner and by nothing here. The rulebook handed in is not changed."""
    properties, things = rulebook.get("Properties"), rulebook.get("Things")
    out = {p["PropertyId"] for p in properties["data"] if p.get("IsOutOfOntology") is True} if of.is_table(properties) else set()
    gone = {t["ThingId"] for t in things["data"] if t.get("Kind") == "class" and t.get("IsOutOfOntology") is True} if of.is_table(things) else set()
    if not out and not gone:
        return rulebook
    kept = dict(rulebook)

    def keep(table: str, names) -> None:
        if of.is_table(kept.get(table)):
            kept[table] = {**kept[table], "data": [r for r in kept[table]["data"] if not names(r) & out]}

    keep("Properties", lambda r: {r["PropertyId"]})
    keep("PropertyAxioms", lambda r: {r.get("Property"), r.get("First"), r.get("Second")})
    keep("Statements", lambda r: {r.get("Property")})
    keep("VocabularyLinks", lambda r: {r.get("Property")})
    if gone:
        typing = {p["PropertyId"] for p in properties["data"] if p.get("PropertyKind") == "type"} if of.is_table(properties) else set()
        kept["Things"] = {**things, "data": [{**t, "SubClassOf": None} if t.get("SubClassOf") in gone else t
                                             for t in things["data"] if t["ThingId"] not in gone]}
        if of.is_table(kept.get("Statements")):
            kept["Statements"] = {**kept["Statements"], "data": [r for r in kept["Statements"]["data"]
                                                                 if not (r.get("Property") in typing and r.get("ObjectThing") in gone)]}
        if of.is_table(kept.get("Properties")):
            kept["Properties"] = {**kept["Properties"], "data": [{**p, **{c: None for c in ("DomainClass", "RangeClass") if p.get(c) in gone}}
                                                                 for p in kept["Properties"]["data"]]}
        if of.is_table(kept.get("VocabularyLinks")):
            kept["VocabularyLinks"] = {**kept["VocabularyLinks"], "data": [r for r in kept["VocabularyLinks"]["data"] if r.get("Thing") not in gone]}
        if of.is_table(kept.get("PropertyAxioms")):       # a chain through or from a class that is out: nobody is of it, so it concludes nothing
            kept["PropertyAxioms"] = {**kept["PropertyAxioms"], "data": [r for r in kept["PropertyAxioms"]["data"]
                                                                         if r.get(THROUGH) not in gone and r.get(FROM) not in gone]}
    return kept


def to_owl(rulebook: dict, switched: bool = False, namespace: str | None = None, stated: bool = False,
           extra: list | None = None, functional: bool = False, definitions: bool | None = None) -> str:
    """An ontology-form rulebook as OWL 2 in Turtle. With ``switched``, only the axioms of
    the rules that are switched on, and only the properties and the classes that are in the ontology
    (``without_properties_out``). ``namespace`` is the IRI every term starts with when the
    rulebook's __meta__ names none; ``stated`` writes the stated facts of an ontology nothing has built.
    ``extra`` is further triples the ontology form has no table for (domain_ontology.build gives them): each
    (subject, predicate, object) in Turtle terms, ``{Name}`` standing for a class or property of this ontology,
    an object ("literal", text, datatype) for a literal, and the object of prov:wasDerivedFrom a rulebook row
    ("provenance", ERBTables | ERBFields | table | field, its key), written as an IRI minted for that row.
    The ontology's owl:versionIRI and owl:versionInfo are the hash of the rest (``graph_version``).
    ``functional`` writes a property with one current value and no record kind as owl:FunctionalProperty: true for
    a rulebook read through its cells (one cell, one value), false for an ontology-form rulebook of its own (a
    town's), whose one current value is the page's policy over its record of facts and which its engines do not
    reason over as an axiom. ``definitions`` writes the classes the rulebook defines as rows (``defined_by_rows``:
    its ClassDefinitions); unsaid, they are written unless only the switched rules are (``switched`` is what a reasoner
    is asked to hold the RULES against, and a definition is no rule with a switch)."""
    if definitions is None:
        definitions = not switched
    if switched:
        rulebook = without_properties_out(rulebook)
    if definitions:
        rulebook, more, _ = defined_by_rows(rulebook)
        extra = list(extra or []) + more + closed_by_rows(rulebook, more)
    o = _Ontology(rulebook, "The rulebook", namespace=namespace, stated=stated)
    by_length = sorted(o.prefixes, key=lambda p: -len(p[1]))

    def term(iri: str) -> str:
        for prefix, namespace in by_length:
            if iri.startswith(namespace) and LOCAL_NAME.match(iri[len(namespace):]):
                return f"{prefix}:{iri[len(namespace):]}"
        return f"<{iri}>"

    thing = lambda tid: term(o.thing_iri[tid])          # noqa: E731
    prop = lambda pid: term(o.property_iri[pid])        # noqa: E731

    # Which axioms are written: all of them, or those of the rules that are switched on.
    rule_of, enabled = {}, {}
    if switched:
        for name in ("FiringKinds", "Rules"):
            if not of.is_table(rulebook.get(name)):
                raise OntologyFormError(f"The rulebook has no {name} table: there is no telling which rules are switched on")
        rule_of = {k["FiringKindId"]: k["Rule"] for k in rulebook["FiringKinds"]["data"]}
        enabled = {r["RuleId"]: r["IsEnabled"] for r in rulebook["Rules"]["data"]}

    def on(kind: str) -> bool:
        if not switched:
            return True
        if kind in CHARACTERISTIC_OWL and kind not in rule_of:
            return False        # no rule of the model checks it, so no switch turns it on
        if kind not in rule_of or rule_of[kind] not in enabled:
            raise OntologyFormError(f"The rulebook has no rule for {kind} (FiringKinds, Rules): there is no telling whether it is switched on")
        return enabled[rule_of[kind]] is True

    def kind_of(pid: str, where: str) -> str:
        if pid not in o.property or pid == o.type_pid:
            raise OntologyFormError(f"{where} names {pid!r}, which is not a property that can be in an axiom")
        return o.property[pid]["PropertyKind"]

    # ---- the axioms between properties
    # (a chain may go through a class the rulebook only defines, by a row OWL cannot say: one that reads the clock)
    defined_only = {r.get("ClassDefinitionId"): r for r in (rulebook.get("ClassDefinitions") or {}).get("data", [])
                    if of.is_table(rulebook.get("ClassDefinitions")) and r.get("ClassDefinitionId") not in o.thing}
    inverse_rows = [a for a in o.axioms if a["Kind"] == "inverse"]
    mutual = {(a["Property"], a["First"]) for a in inverse_rows}
    axioms = {p["PropertyId"]: {"inverse": [], "oneway": [], "broader": [], "chains": [], "disjoint": []} for p in o.properties}
    for a in o.axioms:
        aid, kind, pid, first, second = a["PropertyAxiomId"], a["Kind"], a["Property"], a["First"], a.get("Second")
        kinds = [kind_of(named, f"Axiom {aid}") for named in (pid, first, second) if named is not None]
        if kind in ("inverse", "chain") and set(kinds) != {"object"}:
            raise OntologyFormError(f"Axiom {aid}: an inverse or a chain is between properties that link two things")
        if kind in CHARACTERISTIC_OWL:
            if set(kinds) != {"object"} or first is not None or second is not None:
                raise OntologyFormError(f"Axiom {aid}: {kind} is said of one property that links two things, and names no other")
            continue
        if len(set(kinds)) != 1:
            raise OntologyFormError(f"Axiom {aid} names a property that links things and one that holds values")
        if kind in ("inverse", "subproperty", "disjoint") and second is not None:
            raise OntologyFormError(f"Axiom {aid} ({kind}) names a third property")
        through, start = a.get(THROUGH), a.get(FROM)
        if kind == "chain" and second is None and of._blank(start):
            raise OntologyFormError(f"Axiom {aid}: a chain has two links, or one link from a class (From)")
        if kind == "chain" and second is None and not of._blank(through):
            raise OntologyFormError(f"Axiom {aid}: a chain of one link goes through {through!r}, and has nothing between two links to go through")
        for column, value, words in ((THROUGH, through, "goes through"), (FROM, start, "is from")):
            if not of._blank(value):
                if kind != "chain":
                    raise OntologyFormError(f"Axiom {aid} ({kind}) says {column} {value!r}: only a chain {words} a class")
                if (value not in o.thing or o.thing[value]["Kind"] != "class") and value not in defined_only:
                    raise OntologyFormError(f"Axiom {aid} {words} {value!r}, which is not a class of the ontology")
        if not on(kind):
            continue
        if kind == "inverse":
            axioms[pid]["inverse" if (first, pid) in mutual else "oneway"].append(first)
        elif kind == "subproperty":
            axioms[pid]["broader"].append(first)
        elif kind == "chain":
            axioms[pid]["chains"].append((first, second, None if of._blank(through) else through, None if of._blank(start) else start))
        elif kind == "disjoint":
            axioms[pid]["disjoint"].append(first)
        else:
            raise OntologyFormError(f"Axiom {aid} is of kind {kind!r}; this writes inverse, subproperty, chain and disjoint")

    owl_characteristics, checked_characteristics = characteristics(o, on)

    # ---- the facts, by subject
    said, types, about = {}, {}, set()      # subject -> {predicate: [objects]}, subject -> [classes]
    blank_facts = 0
    for s in o.facts:
        sid, subject, pid, obj, value = s["StatementId"], s["Subject"], s["Property"], s.get("ObjectThing"), s.get("ObjectValue")
        if subject not in o.thing:
            raise OntologyFormError(f"Fact {sid} is about {subject!r}, which is not in Things")
        if pid not in o.property:
            raise OntologyFormError(f"Fact {sid} uses {pid!r}, which is not in Properties")
        kind = o.property[pid]["PropertyKind"]
        if kind == "type":
            if obj not in o.thing or o.thing[obj]["Kind"] != "class":
                raise OntologyFormError(f"Fact {sid} says {subject} is a {obj!r}, which is not a class")
            types.setdefault(subject, []).append(thing(obj))
        elif kind == "object":
            if obj is None and of._blank(value):
                blank_facts += 1        # an empty link says nothing
                continue
            if obj is None:
                raise OntologyFormError(
                    f"Fact {sid}: {pid} links two things, and its value {value!r} names no thing of the rulebook")
            if obj not in o.thing:
                raise OntologyFormError(f"Fact {sid} links to {obj!r}, which is not in Things")
            said.setdefault(subject, {}).setdefault(prop(pid), []).append(thing(obj))
            about.add(obj)
        elif kind == "datatype":
            if obj is not None:
                raise OntologyFormError(f"Fact {sid}: {pid} holds a value, and the fact names the thing {obj!r}")
            if value is None:
                blank_facts += 1        # a blank cell says nothing
                continue
            datatype = OWL_DATATYPE.get(o.datatype(pid), o.datatype(pid))
            said.setdefault(subject, {}).setdefault(prop(pid), []).append(
                f"{_string(_lexical(datatype, value, f'Fact {sid}'))}^^{datatype}")
        else:
            raise OntologyFormError(f"Property {pid} is of kind {kind!r}; a property links things, holds values or states the class")
        about.add(subject)

    def block(subject: str, pairs: list) -> str:
        lines = [f"    {predicate} {', '.join(objects)}" for predicate, objects in pairs if objects]
        return f"{subject} {lines[0].strip()}" + "".join(f" ;\n{line}" for line in lines[1:]) + " .\n"

    def links(found: list, relations: tuple) -> list:
        return [(relation, [term(iri) for r, iri in found if r == relation]) for relation in relations]

    out = [f"# {o.meta.get('model_title') or o.meta.get('title') or rulebook.get('Name') or 'An ontology'}\n"
           f"# Generated from the rulebook by rulebook-to-ontology.\n"
           f"# Change the rulebook, not this file."
           + ("\n# Only the axioms of the rules that are switched on are written, and only the properties that are in the ontology, and the classes."
              if switched else "") + "\n"]
    out.append("".join(f"@prefix {prefix}: <{namespace}> .\n" for prefix, namespace in o.prefixes))

    # ---- the ontology itself
    source_keys = ["source_app", "source_article"] + sorted(k for k in o.meta if k.startswith("model_source_"))
    sources = [f"<{_check_iri(o.meta[k], f'__meta__ {k}')}>" for k in source_keys if o.meta.get(k)]
    comment = ("Generated from a rulebook in the ontology form by the Effortless tool rulebook-to-ontology: "
               "every class, property, axiom and fact here is a row of that rulebook.")
    if o.meta.get("model_comment"):
        comment = o.meta["model_comment"]       # the ontology's own comment, as an ontology read back said it
    elif o.meta.get("source_app"):
        comment += (f" The rulebook is a rebuild of {o.meta['source_app']}"
                    + (f", the work of {o.meta['source_author']}" if o.meta.get('source_author') else "")
                    + ": this file was written from the rebuild and is not the author's own.")
    label = o.meta.get("model_title") or o.meta.get("title") or (rulebook.get("Name") if isinstance(rulebook.get("Name"), str) else None)
    # An ontology read from a file whose header had no rdfs:label says so (``model_title`` present and empty): it is
    # not given the rulebook's name as one. The same of its comment (``model_comment``).
    if "model_title" in o.meta and not o.meta["model_title"]:
        label = None
    no_comment = "model_comment" in o.meta and not o.meta["model_comment"]
    # The title, description and license an ontologist's tools look for (ROBOT report): the title and the comment as
    # dcterms, and the license only when the rulebook declares one (__meta__ model_license, an IRI): never assumed.
    # An ontology read from a file says which of the two its header had (__meta__ model_dcterms), so it comes back as it was.
    license_ = [f"<{_check_iri(o.meta['model_license'], '__meta__ model_license')}>"] if o.meta.get("model_license") else []
    dcterms = {"title", "description"} if "model_dcterms" not in o.meta else set(
        part.strip() for part in o.meta["model_dcterms"].split(",") if part.strip())
    if dcterms - {"title", "description"}:
        raise OntologyFormError(f"__meta__ model_dcterms names {', '.join(sorted(dcterms - {'title', 'description'}))}; "
                                f"it lists which of title and description the header has")
    label_for_title = label if "title" in dcterms else None
    header = [("a", ["owl:Ontology"]), ("rdfs:label", [_string(label)] if label else []),
              ("rdfs:comment", [] if no_comment else [_string(comment)]),
              ("dcterms:title", [_string(label_for_title)] if label_for_title else []),
              ("dcterms:description", [_string(comment)] if "description" in dcterms and not no_comment else []),
              ("dcterms:license", license_), ("dcterms:source", sources)]
    header_at = len(out)
    outside_rl = []         # the axioms outside OWL 2 RL, named in the header
    out.append(block(f"<{o.iri}>", header))
    out.append("".join(f"dcterms:{name} a owl:AnnotationProperty .\n" for name, used in
                       (("title", label_for_title), ("description", "description" in dcterms and not no_comment), ("license", license_),
                        ("source", sources)) if used))

    def _with_own_subclass(pairs: list, t: dict) -> list:
        """A class's broader class of this ontology (Things.SubClassOf), beside its links to other vocabularies."""
        broader = t.get("SubClassOf")
        if t["Kind"] != "class" or of._blank(broader) or not on(SUBCLASS_KIND):
            return pairs
        if broader not in o.thing or o.thing[broader]["Kind"] != "class":
            raise OntologyFormError(f"Class {t['ThingId']} is a kind of {broader!r}, which is not a class of the ontology")
        return [(rel, objects + [thing(broader)]) if rel == "rdfs:subClassOf" else (rel, objects) for rel, objects in pairs] \
            if any(rel == "rdfs:subClassOf" for rel, _ in pairs) else pairs + [("rdfs:subClassOf", [thing(broader)])]

    def _disjoint_of(t: dict) -> list:
        """The classes this class is disjoint with (Things.DisjointWith: ids separated by ', '), as owl:disjointWith."""
        said_ids = disjoint_ids(t.get("DisjointWith"))
        if t["Kind"] != "class" or not said_ids or not on(DISJOINT_KIND):
            return []
        for other in said_ids:
            if other not in o.thing or o.thing[other]["Kind"] != "class":
                raise OntologyFormError(f"Class {t['ThingId']} is disjoint with {other!r}, which is not a class of the ontology")
            if other == t["ThingId"]:
                raise OntologyFormError(f"Class {t['ThingId']} is disjoint with itself")
        return [("owl:disjointWith", [thing(other) for other in said_ids])]

    # __meta__ declares_individuals false: the ontology was read from a file that names its individuals without
    # declaring them (OWL 2 does not require it), and is written back the same way.
    declares = o.meta.get("declares_individuals", "true")
    if declares not in ("true", "false"):
        raise OntologyFormError(f"__meta__ declares_individuals is {declares!r}: true or false")

    def thing_block(t: dict) -> str:
        tid = t["ThingId"]
        is_class = t["Kind"] == "class"
        kinds = ["owl:Class"] if is_class else (["owl:NamedIndividual"] if declares == "true" else [])
        if is_class and tid in about:
            kinds.append("owl:NamedIndividual")
        page = None if is_class or of._blank(t.get("Portrait")) else o.portrait_page.get(t["Portrait"])
        pairs = [
            ("a", kinds + types.get(tid, [])),
            ("rdfs:label", [_string(t["Label"])] if not of._blank(t.get("Label")) else []),
            ("rdfs:seeAlso", [f"<{_check_iri(page, f'The portrait page of {tid}')}>"] if not of._blank(page) else []),
            *_with_own_subclass(links(o.thing_links.get(tid, []), CLASS_LINKS if is_class else INDIVIDUAL_LINKS), t),
            *_disjoint_of(t),
            *said.get(tid, {}).items()]
        # An undeclared individual nothing is said of is named only where it is linked to.
        return block(thing(tid), pairs) if any(objects for _, objects in pairs) else ""

    out.append("# Classes\n\n" + "\n".join(thing_block(t) for t in o.things if t["Kind"] == "class"))

    # ---- the properties
    outside = {}        # iri -> its OWL type, by what links to it
    for tid, found in o.thing_links.items():
        for _, iri in found:
            outside[iri] = "owl:Class" if o.thing[tid]["Kind"] == "class" else "owl:NamedIndividual"
    blocks, erb_notes, uses_erb = [], {}, False
    rolled = {}         # a class a chain goes through or is from -> the IRI of its own property of being itself

    def selves(c: str) -> str:
        """The middle link of a chain through the class c, or the first of a chain from it: c's property of being itself
        (rolification), one for each class however many chains name it."""
        if c not in rolled:
            iri = o.namespace + c + SELF_SUFFIX
            if iri in o.term_of_iri:
                raise OntologyFormError(f"A chain goes through or is from {c}, whose own property would be <{iri}>: that is already "
                                        f"the IRI of {o.term_of_iri[iri][1]}")
            rolled[c] = iri
        return term(rolled[c])

    def chain_list(first, second, through, start) -> str:
        members = ([selves(start)] if start else []) + [prop(first)] + ([selves(through)] if through else []) \
            + ([prop(second)] if second else [])
        return f"( {' '.join(members)} )"
    for p in o.properties:
        pid, kind = p["PropertyId"], p["PropertyKind"]
        if pid == o.type_pid:
            continue
        mine = axioms[pid]
        if kind == "object":
            # A link's Datatype, when it has one, is its key's (a rulebook's links are keys held as text): the
            # property's range is the class it links to, so the datatype says nothing here.
            kinds = ["owl:ObjectProperty"] + (["owl:FunctionalProperty"] if functional and p.get("HasOneCurrentValue") is True and of._blank(p.get("RecordKind")) else []) \
                + [owl for flag, owl in (("IsSymmetric", "owl:SymmetricProperty"),
                                                                    ("IsTransitive", "owl:TransitiveProperty"))
                                              if p.get(flag) is True and on(FLAG_KINDS[flag])]
            kinds += owl_characteristics.get(pid, [])
            if pid in checked_characteristics:
                uses_erb = True
                erb_notes[pid] = [("erb:closedWorldCharacteristic", [_string(k) for k in checked_characteristics[pid]])]
            value_range = [thing(p["RangeClass"])] if not of._blank(p.get("RangeClass")) and on(RANGE_KIND) else []
            owl_type = "owl:ObjectProperty"
        elif kind == "datatype":
            for flag in FLAG_KINDS:
                if p.get(flag) is True:
                    raise OntologyFormError(f"Property {pid} holds values and is marked {flag}; only a link between two things can be")
            if not of._blank(p.get("RangeClass")):
                raise OntologyFormError(f"Property {pid} holds values and has the range class {p['RangeClass']!r}; its range is its datatype")
            kinds, owl_type = ["owl:DatatypeProperty"], "owl:DatatypeProperty"
            if functional and p.get("HasOneCurrentValue") is True and of._blank(p.get("RecordKind")):
                kinds.append("owl:FunctionalProperty")      # one cell per row; a record kind's one value is policy
            value_range = [OWL_DATATYPE.get(o.datatype(pid), o.datatype(pid))]
            if o.datatype(pid) in OWL_DATATYPE:
                uses_erb = True
                erb_notes[pid] = [("erb:datatype", [_string(o.datatype(pid))])]
            if not of._blank(p.get("ValueFormula")):
                # A derived value: its formula is carried as it is (an annotation), never as an axiom. An OWL reasoner
                # cannot compute it, so nothing a reasoner is asked about holds a value of it.
                uses_erb = True
                erb_notes.setdefault(pid, []).append(("erb:valueFormula", [_string(str(p["ValueFormula"]))]))
        else:
            raise OntologyFormError(f"Property {pid} is of kind {kind!r}; a property links things, holds values or states the class")
        for named in (p.get("DomainClass"), p.get("RangeClass")):
            if not of._blank(named) and (named not in o.thing or o.thing[named]["Kind"] != "class"):
                raise OntologyFormError(f"Property {pid} has the domain or range {named!r}, which is not a class")
        for _, iri in o.property_links.get(pid, []):
            if outside.get(iri, owl_type) != owl_type:
                raise OntologyFormError(f"<{iri}> is linked from a property that links things and from one that holds values")
            outside[iri] = owl_type
        own_links = dict(links(o.property_links.get(pid, []), PROPERTY_LINKS))
        blocks.append(block(prop(pid), [
            ("a", kinds),
            *erb_notes.get(pid, []),
            ("rdfs:label", [_string(p["Label"])] if not of._blank(p.get("Label")) else []),
            ("rdfs:domain", [thing(p["DomainClass"])] if not of._blank(p.get("DomainClass")) and on(DOMAIN_KIND) else []),
            ("rdfs:range", value_range),
            ("owl:inverseOf", [prop(q) for q in mine["inverse"]]),
            ("rdfs:subPropertyOf", [prop(q) for q in mine["broader"]] + [f"[ owl:inverseOf {prop(q)} ]" for q in mine["oneway"]]
             + own_links["rdfs:subPropertyOf"]),
            ("owl:equivalentProperty", own_links["owl:equivalentProperty"]),
            ("owl:propertyChainAxiom", [chain_list(*chain) for chain in mine["chains"]]),
            ("owl:propertyDisjointWith", [prop(q) for q in mine["disjoint"]])]))
    for c, iri in sorted(rolled.items()):
        heads = sorted(pid for pid, mine in axioms.items() if any(t == c for _, _, t, _ in mine["chains"]))
        starts = sorted(pid for pid, mine in axioms.items() if any(s == c for _, _, _, s in mine["chains"]))
        if c not in o.thing:
            # A class the rulebook defines by a row OWL cannot say (it reads a derived value, or the clock): declared, so the chain can name
            # it; who is one is the rulebook's to conclude, never a reasoner's.
            own = o.namespace + c
            if own in o.term_of_iri:
                raise OntologyFormError(f"A chain goes through {c}, whose IRI <{own}> is already the IRI of {o.term_of_iri[own][1]}")
            blocks.append(block(term(own), [("a", ["owl:Class"]), ("rdfs:label", [_string(defined_only[c].get("Label") or c)])]))
        roles = ([f"the middle link of the chain of {', '.join(heads)}, which therefore holds only through a {c}"] if heads else []) \
            + ([f"the first link of the chain of {', '.join(starts)}, which therefore holds only from a {c}"] if starts else [])
        blocks.append(block(term(iri), [
            ("a", ["owl:ObjectProperty"]),
            ("rdfs:label", [_string(f"is this {(o.thing[c] if c in o.thing else defined_only[c]).get('Label') or c} itself")]),
            ("rdfs:comment", [_string(f"Links a {c} to itself and nothing else: {'; and '.join(roles)}.")])]))
        blocks.append(f"{thing(c) if c in o.thing else term(o.namespace + c)} owl:equivalentClass "
                      f"[ a owl:Restriction ; owl:onProperty {term(iri)} ; owl:hasSelf true ] .\n")
        if heads:
            outside_rl.append(f"the chain{'s' if len(heads) > 1 else ''} of {', '.join(heads)} through {c} (owl:hasSelf)")
        if starts:
            outside_rl.append(f"the chain{'s' if len(starts) > 1 else ''} of {', '.join(starts)} from {c} (owl:hasSelf)")
    out.append("# Properties\n\n" + "\n".join(blocks))
    if extra:
        known_prefixes = {prefix for prefix, _ in o.prefixes} | {"erb", "prov"}

        def resolve(text, where: str) -> str:
            if isinstance(text, tuple):
                _, value, datatype, *language = text      # (an optional fourth: the language tag of a label or comment)
                if language and language[0]:
                    return _string(value) + "@" + language[0]
                return _string(value) + (f"^^{datatype}" if datatype else "")
            if not isinstance(text, str) or not text:
                raise OntologyFormError(f"{where}: {text!r} is no term")
            if text.startswith("{") and text.endswith("}"):
                name = text[1:-1]
                if name in o.thing:
                    return thing(name)
                if name in o.property:
                    return prop(name)
                raise OntologyFormError(f"{where} names {name!r}, which is no class, individual or property of the ontology")
            if text.startswith("<") and text.endswith(">"):
                return f"<{_check_iri(text[1:-1], where)}>"
            if ":" in text and text.split(":", 1)[0] in known_prefixes:
                return text
            raise OntologyFormError(f"{where}: {text!r} is neither {{Name}}, <iri> nor a known prefix:name")

        complex_ = not_simple(o.properties, o.axioms, on)

        def defined(spec: dict) -> str:
            """A defined class: owl:equivalentClass of its classes and its restriction, and its definition in words."""
            where = spec["where"]
            parts, words = [thing(c) for c in spec["intersection"]], [f"is a {c}" for c in spec["intersection"]]
            if spec.get("union"):
                parts.append(f"[ a owl:Class ; owl:unionOf ( {' '.join(thing(c) for c in spec['union'])} ) ]")
                words.append("is " + " or ".join(f"a {c}" for c in spec["union"]))
                outside_rl.append(f"the definition of {thing(spec['class'])} (a union, owl:unionOf, in an equivalence)")
            for c in spec.get("not") or []:
                parts.append(f"[ a owl:Class ; owl:complementOf {thing(c)} ]")
                words.append(f"is not a {c}")
                outside_rl.append(f"the definition of {thing(spec['class'])} (a complement, owl:complementOf)")
            pid = spec["on"]
            if pid is not None:
                on_term = f"[ owl:inverseOf {prop(pid)} ]" if spec["inverse"] else prop(pid)
                said = ["a owl:Restriction", f"owl:onProperty {on_term}"]
                if "value" in spec:
                    _, text, datatype = spec["value"]
                    owl_datatype = OWL_DATATYPE.get(datatype, datatype)
                    said.append(f"owl:hasValue {_string(_lexical(owl_datatype, text, where))}^^{owl_datatype}")
                    words.append(f"has {pid} {_string(text)}")
                elif "individual" in spec:
                    said.append(f"owl:hasValue {thing(spec['individual'])}")
                    words.append(f"is what {spec['individual']} has {pid} to" if spec["inverse"] else f"has {pid} {spec['individual']}")
                elif "some" in spec:
                    said.append(f"owl:someValuesFrom {thing(spec['some'])}")
                    words.append(f"is what some {spec['some']} has {pid} to" if spec["inverse"] else f"has {pid} to some {spec['some']}")
                    outside_rl.append(f"the definition of {thing(spec['class'])} (an existential, owl:someValuesFrom, in an equivalence)")
                elif "only" in spec:
                    said.append(f"owl:allValuesFrom {thing(spec['only'])}")
                    words.append(f"has {pid} only to a {spec['only']}")
                    outside_rl.append(f"the definition of {thing(spec['class'])} (a universal, owl:allValuesFrom, in an equivalence)")
                else:
                    if pid in complex_:
                        raise OntologyFormError(
                            f"{where}: a minimum count of {pid}, and OWL 2 DL allows a cardinality only on a simple property: "
                            f"{pid} is not simple (transitive, the head of a property chain, or with such a sub-property)")
                    number = f'"{spec["min"]}"^^xsd:nonNegativeInteger'
                    if spec.get("on_class"):
                        said += [f"owl:minQualifiedCardinality {number}", f"owl:onClass {thing(spec['on_class'])}"]
                    many = f"at least {spec['min']} {spec['on_class'] or 'things'}"
                    if not spec.get("on_class"):
                        said.append(f"owl:minCardinality {number}")
                    words.append(f"is what {many} have {pid} to" if spec["inverse"] else f"has {pid} to {many}")
                    outside_rl.append(f"the definition of {thing(spec['class'])} (a minimum cardinality)")
                parts.append("[ " + " ; ".join(said) + " ]")
            expression = parts[0] if len(parts) == 1 else f"[ a owl:Class ; owl:intersectionOf ( {' '.join(parts)} ) ]"
            comment = (f"{spec['class']}{DEFINED_WORDS}" + ", and that ".join(words)
                       + ". Membership is concluded, never stated.")
            if spec.get("pinned") and spec.get("more_than") is not None:
                comment += (f" At least {spec['min']} is more than {spec['more_than']}, the value of {spec['pinned']}, "
                            f"pinned when the ontology was built: a change to that setting is a new ontology.")
            elif spec.get("pinned"):
                comment += (f" The number {spec['min']} is pinned to the value of {spec['pinned']} when the ontology was "
                            f"built: a change to that setting is a new ontology.")
            return (f"{thing(spec['class'])} owl:equivalentClass {expression} .\n"
                    f"{thing(spec['class'])} rdfs:comment {_string(comment)} .\n")

        lines, notes, entities = [], [], {}
        for number, (subject, predicate, obj) in enumerate(extra, 1):
            where = f"Further axiom {number} ({subject} {predicate} ...)"
            if subject == "#defined":
                lines.append(defined(predicate))
                continue
            if subject == "#closed":
                # A closure: the individual has the property only to the values it states (the facts in effect).
                individual, pid = predicate
                values = sorted({thing(s["ObjectThing"]) for s in o.facts
                                 if s["Subject"] == individual and s["Property"] == pid and s.get("ObjectThing") is not None})
                among = f"[ a owl:Class ; owl:oneOf ( {' '.join(values)} ) ]" if values else "owl:Nothing"
                lines.append(f"{thing(individual)} a [ a owl:Restriction ; owl:onProperty {prop(pid)} ; owl:allValuesFrom {among} ] .\n")
                note = "the closures (an individual typed by a universal over the values it states, owl:allValuesFrom of owl:oneOf)"
                if note not in outside_rl:
                    outside_rl.append(note)
                continue
            if subject == "#ontology":
                header.append((resolve(predicate, where), [resolve(obj, where)]))
                uses_erb = uses_erb or str(predicate).startswith("erb:")
                continue
            if any(isinstance(t, str) and t.startswith("erb:") for t in (predicate, obj)):
                uses_erb = True
            if subject == "#turtle":
                lines.append(predicate.strip() + "\n")       # Turtle kept as it is (blank nodes)
                continue
            if subject == "#alldifferent":
                members = sorted({resolve(f"{{{tid}}}", where) for tid in predicate})
                lines.append(f"[] a owl:AllDifferent ;\n    owl:distinctMembers ( {' '.join(members)} ) .\n")
                continue
            if predicate == "prov:wasDerivedFrom":
                if obj is None:
                    continue
                if not (isinstance(obj, tuple) and len(obj) == 3 and obj[0] == "provenance" and obj[1] in PROVENANCE_LABEL):
                    raise OntologyFormError(f"{where}: {obj!r} names no rulebook row")
                _, kind, key = obj
                iri = _check_iri(o.namespace + PROVENANCE_PATH + kind + "/" + quote(str(key), safe=IRI_SAFE), where)
                if iri in o.term_of_iri:
                    raise OntologyFormError(f"{where}: the provenance IRI {iri} is also the IRI of {o.term_of_iri[iri][1]}")
                entities[iri] = PROVENANCE_LABEL[kind].format(key=key)
                notes.append(f"{resolve(subject, where)} prov:wasDerivedFrom <{iri}> .\n")
            else:
                lines.append(f"{resolve(subject, where)} {resolve(predicate, where)} {resolve(obj, where)} .\n")
        if lines:
            out.append("# Said by the rulebook beyond the ontology form (class axioms, ERBOntologyAxioms)\n\n" + "".join(lines))
        if notes:
            out[1] += f"@prefix prov: <{PROV_NS}> .\n"
            out.append("# Where each term of this ontology came from in the rulebook: the row that said it\n\n"
                       "prov:wasDerivedFrom a owl:AnnotationProperty .\n"
                       "prov:Entity a owl:Class .\n\n" + "".join(notes) + "\n"
                       + "".join(f"<{iri}> a prov:Entity ;\n    rdfs:label {_string(words)} .\n"
                                 for iri, words in sorted(entities.items())))
    if outside_rl:
        header.append(("rdfs:comment", [_string(OUTSIDE_RL + "; ".join(outside_rl) + ".")]))
    out[header_at] = block(f"<{o.iri}>", header)
    if uses_erb:
        out[1] += f"@prefix erb: <{ERB_NS}> .\n"
        notes_used = "\n".join(out)
        out.append("# What the rulebook says that OWL has no word for\n\n" + "".join(
            f"erb:{name} a owl:AnnotationProperty ;\n    rdfs:label {_string(label)} ;\n    rdfs:comment {_string(comment)} .\n"
            for name, (label, comment) in ERB_TERMS.items() if re.search(rf"erb:{name}\b(?! a owl:Annotation)", notes_used)))

    own = set(o.term_of_iri)
    declared = sorted((iri for iri in outside if iri not in own), key=lambda iri: (outside[iri], iri))
    if declared:
        out.append("# Terms of other vocabularies that the links above name\n\n"
                   + "".join(f"{term(iri)} a {outside[iri]}"
                             + (f" ;\n    rdfs:label {_string(o.outside_label[iri])}" if iri in o.outside_label else "") + " .\n"
                             for iri in declared))

    individuals = [t for t in o.things if t["Kind"] == "individual"]
    if individuals:
        out.append("# Individuals, and the facts stated about each\n\n" + "\n".join(thing_block(t) for t in individuals))
    if blank_facts:
        out.append(f"# {blank_facts} fact{'s' if blank_facts != 1 else ''} in effect hold{'' if blank_facts != 1 else 's'} "
                   f"no value (a blank cell) and say{'' if blank_facts != 1 else 's'} nothing here.\n")
    # The version: the hash of everything above, so the same ontology always has the same version and any change to
    # it (a term, an axiom, a fact) is a new one.
    version = graph_version("\n".join(out))
    out[header_at] = block(f"<{o.iri}>", header + [("owl:versionIRI", [f"<{_check_iri(f'{o.iri}/version/{version}', '__meta__ model_iri')}>"]),
                                                    ("owl:versionInfo", [_string(version)])])
    return "\n".join(out)


def exact_source(rulebook: dict, vocabulary: str, namespace: str | None = None, stated: bool = False) -> str:
    """The published model a rulebook's terms are linked to, written back under that model's own IRIs, and nothing
    else: the terms linked to ``vocabulary`` by an identity link (VocabularyLinks Relation is, owl:equivalentClass,
    owl:equivalentProperty or owl:sameAs), their declarations and labels, the domains and ranges among them, and the
    facts (classes and property values) among them alone. A rulebook that links its terms to a model can so write
    that model back exactly. No version, no provenance, no comment of the tool's. A term's label is its own (Relation
    is) or the link's OutsideLabel; the ontology header is the vocabulary's namespace without its last # or /."""
    o = _Ontology(rulebook, "The rulebook", namespace=namespace, stated=stated)
    if vocabulary not in o.vocabulary:
        raise OntologyFormError(f"exact-source: the rulebook has no vocabulary {vocabulary!r} (Vocabularies)")
    base = o.vocabulary[vocabulary]["Namespace"]
    mapped, label = {}, {}          # ("thing" | "property", id) -> outside iri; outside iri -> its label
    for link in o.links:
        if link.get("Vocabulary") != vocabulary or link.get("Relation") not in IDENTITY_RELATIONS:
            continue
        key = ("thing", link["Thing"]) if not of._blank(link.get("Thing")) else ("property", link["Property"])
        iri = base + str(link["LocalName"])
        if key in mapped and mapped[key] != iri:
            raise OntologyFormError(f"exact-source: {key[1]} is linked to two terms of {vocabulary}, <{mapped[key]}> and "
                                    f"<{iri}>: the source's term would not be one")
        mapped[key] = iri
        if link["Relation"] == IS:
            row = o.thing[key[1]] if key[0] == "thing" else o.property[key[1]]
            if not of._blank(row.get("Label")):
                label[iri] = row["Label"]
        elif not of._blank(link.get("OutsideLabel")):
            label[iri] = link["OutsideLabel"]
    if not mapped:
        raise OntologyFormError(f"exact-source: no term is linked to {vocabulary} as the same term (VocabularyLinks "
                                f"Relation {', '.join(IDENTITY_RELATIONS)}), so there is no source to write")
    prefixes = [(vocabulary, base), *STANDARD_PREFIXES[:4]]

    def term(iri: str) -> str:
        if iri.startswith(base) and LOCAL_NAME.match(iri[len(base):]):
            return f"{vocabulary}:{iri[len(base):]}"
        for prefix, ns in STANDARD_PREFIXES[:4]:
            if iri.startswith(ns):
                return f"{prefix}:{iri[len(ns):]}"
        return f"<{iri}>"

    def of_thing(tid):
        return mapped.get(("thing", tid))

    def block(subject: str, pairs: list) -> str:
        lines = [f"    {p} {', '.join(objects)}" for p, objects in pairs if objects]
        return f"{subject} {lines[0].strip()}" + "".join(f" ;\n{line}" for line in lines[1:]) + " .\n"

    # What the source leaves out when it is published (Vocabularies OmitsOntologyHeader, OmitsLabels,
    # OmitsIndividualDeclarations; a blank or missing column is FALSE): written back the way it was published.
    source = o.vocabulary[vocabulary]
    omits = {name: source.get(name) is True for name in ("OmitsOntologyHeader", "OmitsLabels", "OmitsIndividualDeclarations")}
    for name in omits:
        if source.get(name) not in (None, "", True, False):
            raise OntologyFormError(f"Vocabularies {vocabulary} {name} is {source.get(name)!r}: a yes/no")

    def labelled(iri):
        return [("rdfs:label", [_string(label[iri])] if iri in label and not omits["OmitsLabels"] else [])]

    out = ["".join(f"@prefix {p}: <{ns}> .\n" for p, ns in prefixes)]
    if not omits["OmitsOntologyHeader"]:
        out.append(f"<{base.rstrip('#/')}> a owl:Ontology .\n")
    classes = [t for t in o.things if t["Kind"] == "class" and of_thing(t["ThingId"])]
    out += [block(term(of_thing(t["ThingId"])), [("a", ["owl:Class"]), *labelled(of_thing(t["ThingId"]))]) for t in classes]
    for p in o.properties:
        iri = mapped.get(("property", p["PropertyId"]))
        if iri is None:
            continue
        kind = p["PropertyKind"]
        domain = of_thing(p.get("DomainClass")) if not of._blank(p.get("DomainClass")) else None
        if kind == "object":
            rng = [term(of_thing(p["RangeClass"]))] if not of._blank(p.get("RangeClass")) and of_thing(p["RangeClass"]) else []
        else:
            rng = [OWL_DATATYPE.get(o.datatype(p["PropertyId"]), o.datatype(p["PropertyId"]))]
        out.append(block(term(iri), [("a", ["owl:ObjectProperty" if kind == "object" else "owl:DatatypeProperty"]),
                                     *labelled(iri), ("rdfs:domain", [term(domain)] if domain else []), ("rdfs:range", rng)]))
    said = {}
    for s in o.facts:
        subject, pid = of_thing(s["Subject"]), s["Property"]
        if subject is None:
            continue
        if pid == o.type_pid:
            cls = of_thing(s.get("ObjectThing"))
            if cls:
                said.setdefault(subject, {}).setdefault("a", []).append(term(cls))
            continue
        piri = mapped.get(("property", pid))
        if piri is None:
            continue
        if o.property[pid]["PropertyKind"] == "object":
            obj = of_thing(s.get("ObjectThing"))
            if obj:
                said.setdefault(subject, {}).setdefault(term(piri), []).append(term(obj))
        elif s.get("ObjectValue") is not None:
            datatype = OWL_DATATYPE.get(o.datatype(pid), o.datatype(pid))
            said.setdefault(subject, {}).setdefault(term(piri), []).append(
                f"{_string(_lexical(datatype, s['ObjectValue'], s['StatementId']))}^^{datatype}")
    for t in o.things:
        iri = of_thing(t["ThingId"])
        if t["Kind"] != "individual" or iri is None:
            continue
        facts = said.get(iri, {})
        pairs = [("a", ([] if omits["OmitsIndividualDeclarations"] else ["owl:NamedIndividual"]) + facts.pop("a", [])),
                 *labelled(iri), *facts.items()]
        if any(objects for _, objects in pairs):      # one said nothing of is named only where it is linked to
            out.append(block(term(iri), pairs))
    return "\n".join(out)


VERSION_PREDICATES = (NS["owl"] + "versionIRI", NS["owl"] + "versionInfo")


def rolled_chains(g) -> dict:
    """The chains that hold only through a member of a class, or only from one, as ``to_owl`` writes them
    (``( First CSelf Second )`` through C, ``( CSelf First Second )`` from C, ``( FSelf First TSelf Second )`` both,
    ``( CSelf First )`` a chain of one link from C; with ``C owl:equivalentClass [ owl:onProperty CSelf ; owl:hasSelf
    true ]``), TAKEN OUT of the graph: each such chain is put back as its links that are no class's own property, and
    the class's equivalence and its own property go, so the rest of a reader reads the chain's links as it always has.
    ``{the chain's head: {"through": the class or None, "from": the class or None}}``, as nodes of the graph. A property
    of being oneself that anything else names is left in the graph with everything about it, where the reader says
    what it is."""
    from rdflib import BNode, Literal
    from rdflib.collection import Collection
    from rdflib.namespace import OWL, RDF
    selves = {}
    for c, r in list(g.subject_objects(OWL.equivalentClass)):
        if not isinstance(r, BNode) or set(g.predicates(r, None)) - {RDF.type, OWL.onProperty, OWL.hasSelf}:
            continue
        flag, own = g.value(r, OWL.hasSelf), g.value(r, OWL.onProperty)
        if own is not None and isinstance(flag, Literal) and flag.toPython() is True and own not in selves:
            selves[own] = (c, r)
    out = {}
    for head, listed in sorted(g.subject_objects(OWL.propertyChainAxiom), key=str):
        try:
            members = list(Collection(g, listed))
        except Exception:
            continue
        # Where the classes' own properties stand: ( F Q T R ), ( Q T R ), ( F Q R ) and ( F Q ) are the shapes to_owl writes.
        shape = tuple(m in selves for m in members)
        start = through = None
        if shape == (False, True, False):
            through = members[1]
        elif shape == (True, False, False) or shape == (True, False):
            start = members[0]
        elif shape == (True, False, True, False):
            start, through = members[0], members[2]
        if (start is None and through is None) or head in out:
            continue
        walk = listed
        while walk is not None and walk != RDF.nil:
            following = g.value(walk, RDF.rest)
            g.remove((walk, None, None))
            walk = following
        g.remove((head, OWL.propertyChainAxiom, listed))
        links = BNode()
        Collection(g, links, [m for m in members if m not in selves])
        g.add((head, OWL.propertyChainAxiom, links))
        out[head] = {"through": selves[through][0] if through is not None else None,
                     "from": selves[start][0] if start is not None else None}
    used = {c for found in out.values() for c in found.values() if c is not None}
    for own, (c, r) in selves.items():
        if c not in used:
            continue
        g.remove((c, OWL.equivalentClass, r))
        g.remove((r, None, None))
        if any(True for _ in g.triples((None, own, None))) or any(True for _ in g.triples((None, None, own))):
            g.add((c, OWL.equivalentClass, r))     # (named elsewhere too: left as it was, for the reader to say)
            for t in [(r, RDF.type, OWL.Restriction), (r, OWL.onProperty, own), (r, OWL.hasSelf, Literal(True))]:
                g.add(t)
            continue
        g.remove((own, None, None))
    return out


def own_version(graph) -> set:
    """The tool's own version of an ontology it wrote: an owl:versionIRI ``<ontology>/version/<hash>`` and the
    owl:versionInfo that is that same hash (``to_owl`` writes both, ``graph_version``). Any other owl:versionInfo or
    owl:versionIRI is the ontology's own statement about itself, not the tool's note: a published ontology says its own
    versions (the Pizza ontology three), and they are kept when it is read into a rulebook."""
    import re
    from rdflib import Literal, OWL
    out = set()
    for s, iri in graph.subject_objects(OWL.versionIRI):
        found = re.fullmatch(re.escape(str(s)) + r"/version/([0-9a-f]{16})", str(iri))
        info = Literal(found.group(1)) if found else None
        if info is not None and (s, OWL.versionInfo, info) in graph:
            out.update({(s, OWL.versionIRI, iri), (s, OWL.versionInfo, info)})
    return out


def notes_of_the_tool(graph) -> set:
    """The triples of a graph that are this tool's own notes about the ontology, not the ontology: the version
    (owl:versionIRI, owl:versionInfo), and the provenance (prov:wasDerivedFrom, the prov:Entity each names, and the
    declarations of the two), and the declaration of each of the tool's own erb: annotations (that it is an
    annotation property, its label and its comment: ``ERB_TERMS``). A reader of an ontology leaves them out, as it
    leaves out the erb: notes. Until 2026-12-07 the label of each erb: annotation was not among them, and an import
    listed it as something the ontology's model cannot hold: an ontology form's own export that declared
    erb:closedWorldCharacteristic was refused by its own import."""
    from rdflib import OWL, RDF, RDFS, URIRef
    derived, entity = URIRef(PROV_NS + "wasDerivedFrom"), URIRef(PROV_NS + "Entity")
    entities = set(graph.subjects(RDF.type, entity))
    read = set(graph.subjects(URIRef(ERB_NS + "translation"), None))      # derived terms: their comment is the reading
    own_annotations = {URIRef(ERB_NS + name) for name in ERB_TERMS}
    out = own_version(graph)
    for t in graph:
        s, p, x = t
        if p == derived or s in entities or s in (derived, entity):
            out.add(t)
        elif s in own_annotations and (p in (RDFS.label, RDFS.comment) or (p == RDF.type and x == OWL.AnnotationProperty)):
            out.add(t)      # the tool declaring one of its own annotations
        elif p == RDFS.comment and (s in read or str(x).startswith(OUTSIDE_RL)
                                    or ((s, OWL.equivalentClass, None) in graph and DEFINED_WORDS in str(x))):
            out.add(t)      # the tool's words: how a formula is read, a definition, what is outside OWL 2 RL
    return out


# The notes only the ontology of a rulebook of tables carries: how each derived field's formula is read (formulas.py)
# and the rulebook row each term came from (domain_ontology.py). An ontology-form rulebook's own export has neither.
NOTES_OF_TABLES = ("translationSummary", "translation", "formula", "fieldType", "defines", "untranslatedField")


def written_from_tables(graph) -> bool:
    """Whether a graph is the ontology this tool wrote from a rulebook of tables (a domain model), told by the notes
    only such a file carries. It may say what the ontology form cannot hold (a functional property, a defined class,
    distinct individuals): an import that refuses it says first what the file is."""
    from rdflib import URIRef
    marks = [URIRef(PROV_NS + "wasDerivedFrom")] + [URIRef(ERB_NS + name) for name in NOTES_OF_TABLES]
    return any(True for mark in marks for _ in graph.triples((None, mark, None)))


def graph_version(turtle: str) -> str:
    """The first 16 hex digits of the SHA-256 of the canonical N-Triples of a Turtle document, its version triples
    (owl:versionIRI, owl:versionInfo) left out: blank nodes are given canonical names (rdflib.compare) and the lines
    are sorted, so the same graph gives the same version however it is spelled."""
    import hashlib
    from rdflib.compare import to_canonical_graph
    graph = _parse(turtle)
    rest = _rdflib().Graph()
    for t in graph:
        if str(t[1]) not in VERSION_PREDICATES:
            rest.add(t)
    lines = sorted(line for line in to_canonical_graph(rest).serialize(format="nt").splitlines() if line.strip())
    return hashlib.sha256("\n".join(lines).encode("utf-8")).hexdigest()[:16]


# --------------------------------------------------------------------------- from_owl

def _rdflib():
    try:
        import rdflib
    except ImportError:
        raise OntologyFormError("Reading an OWL file needs the Python package rdflib, which is not installed: "
                                "pip install rdflib")
    return rdflib


def _parse(turtle_text: str):
    rdflib = _rdflib()
    # A literal is kept as the file writes it ("05" stays "05"): rdflib would otherwise rewrite it.
    # A value that does not fit its datatype is refused below, by name; rdflib's own remark about
    # it on the way in is not the place.
    before, chatter = rdflib.NORMALIZE_LITERALS, logging.getLogger("rdflib.term")
    level = chatter.level
    rdflib.NORMALIZE_LITERALS = False
    chatter.setLevel(logging.ERROR)
    try:
        graph = rdflib.Graph()
        try:
            graph.parse(data=turtle_text, format="turtle")
        except Exception as error:       # rdflib raises its own parser errors, and plain ones
            raise OntologyFormError(f"The file is not Turtle that can be read: {error}")
    finally:
        rdflib.NORMALIZE_LITERALS = before
        chatter.setLevel(level)
    return graph


def from_owl(turtle_text: str, base: dict, partial: bool = False) -> tuple:
    """A Turtle file laid over a base ontology rulebook: ``(ontology_document, report)``.

    The document is the base with its things, properties, axioms, vocabulary links and stated
    facts brought in line with the file. A changed table carries stored rows only (its computed
    values, and the candidate rows, are the next build's and the generator's). ``report`` has
    ``refused`` (what the model cannot hold), ``ignored`` (annotations it has no place for) and
    ``changes`` (per table, the keys added, removed and changed; of Statements, the stated facts).
    The file is the whole ontology: a thing, a property or a fact it does not name is removed or
    switched off, as ``changes`` then says. With anything refused the file
    is refused whole (``OwlRefused``) unless ``partial`` is true.
    """
    _rdflib()
    from rdflib import BNode, Literal, URIRef
    from rdflib.collection import Collection
    from rdflib.namespace import OWL, RDF, RDFS, XSD

    g = _parse(turtle_text)
    o = _Ontology(base, "The base ontology")
    rolled = rolled_chains(g)                             # (taken out of the graph too: a chain through or from a class is read as its links)
    # A chain through or from a class the base only defines (a ClassDefinitions row with no Things row: it reads the clock): the file declares
    # the class so the chain can name it, and that declaration is no new class of the base.
    defined_only = {r.get("ClassDefinitionId") for r in (base.get("ClassDefinitions") or {}).get("data", [])} - {t["ThingId"] for t in o.things} \
        if of.is_table(base.get("ClassDefinitions")) else set()
    rolled_ids = {}         # (the chain's head, From | Through) -> the id of a class the base only defines
    # (the tool's own notes are not something said of the class: the tables' OWL says where it came from, prov:wasDerivedFrom, as of every term)
    notes = notes_of_the_tool(g)
    for head, found in rolled.items():
        for column, c in ((THROUGH, found["through"]), (FROM, found["from"])):
            local_id = str(c)[len(o.namespace):] if c is not None and str(c).startswith(o.namespace) else None
            if local_id in defined_only:
                rolled_ids[(head, column)] = local_id
                said = (set(g.triples((c, None, None))) | set(g.triples((None, None, c))) | set(g.triples((None, c, None)))) - notes
                if all(t[0] == c and (t[1] in (RDF.type, RDFS.label)) for t in said):
                    for t in said:
                        g.remove(t)
    defined = _definitions_of_the_file(g, base, o)        # taken out of the graph: the rest is read as it always was
    closures, closure_refusals = _closures_of_the_file(g, base, o)     # (taken out of the graph too)
    refused, ignored, consumed = [], [], set()
    built_in = tuple(NS[prefix] for prefix in ("owl", "rdf", "rdfs", "xsd"))      # the language's own terms
    file_namespaces = sorted(((prefix, str(namespace)) for prefix, namespace in g.namespaces()), key=lambda p: -len(p[1]))
    vocab_namespaces = sorted(((v["VocabularyId"], v["Namespace"]) for v in o.vocabularies), key=lambda p: -len(p[1]))

    def take(*triples):
        consumed.update(triples)

    def refuse(line, *triples):
        refused.append(line)
        consumed.update(triples)

    def ignore(line, *triples):
        ignored.append(line)
        consumed.update(triples)

    for line in closure_refusals:
        refuse(line)
    # The version and the provenance are the writer's notes about the file, not the ontology: taken, without a line.
    tool_notes = notes_of_the_tool(g)
    take(*tool_notes)

    # ---- which IRIs are the ontology's own terms, and which are outside terms it only links to
    link_predicates = {RDFS.subClassOf, OWL.equivalentClass, RDFS.subPropertyOf, OWL.equivalentProperty, OWL.sameAs}
    declaring = {OWL.Class, OWL.ObjectProperty, OWL.DatatypeProperty}
    annotation_properties = {RDFS.comment, RDFS.seeAlso, RDFS.isDefinedBy, OWL.versionInfo, OWL.deprecated,
                             *g.subjects(RDF.type, OWL.AnnotationProperty)} - {URIRef(PROV_NS + "wasDerivedFrom")}
    ontologies = set(g.subjects(RDF.type, OWL.Ontology))
    # A property used only on the file's own header annotates the file, declared or not.
    annotation_properties |= {p for p in set(g.predicates()) if not str(p).startswith(built_in)
                              and all(s in ontologies for s in g.subjects(p, None))}
    candidates = set()
    for s, p, x in g:
        if (s, p, x) in tool_notes:
            continue
        # What an annotation points at (a page, a source) is not a term; nor is anything on the file's header.
        nodes = () if s in ontologies else (s,) if p in annotation_properties or p == RDFS.label else (s, p, x)
        for node in nodes:
            if isinstance(node, URIRef) and not str(node).startswith(built_in) and node not in ontologies \
                    and node not in annotation_properties:
                candidates.add(node)

    def is_own(node) -> bool:
        iri = str(node)
        if iri.startswith(o.namespace) or iri in o.term_of_iri:
            return True
        if any(True for _ in g.triples((None, node, None))):
            return True
        for _, p, x in g.triples((node, None, None)):
            # Its declaration and its label (the link's OutsideLabel) are all an outside term may carry.
            if not ((p == RDF.type and (x in declaring or x == OWL.NamedIndividual)) or p == RDFS.label):
                return True
        linked = False
        for s, p, _ in g.triples((None, None, node)):
            if p in annotation_properties or p == RDFS.label or s in ontologies:
                continue
            if p in link_predicates and isinstance(s, URIRef):
                linked = True
            else:
                return True
        return not linked           # declared and never linked to: a term of the ontology's own

    own = {node for node in candidates if is_own(node)}
    outside_only = candidates - own

    def show(node) -> str:
        if isinstance(node, URIRef):
            found = terms.get(node)
            if found:
                return found[1]
            return g.namespace_manager.normalizeUri(node)
        if isinstance(node, Literal):
            return (_string(str(node)) + (f"@{node.language}" if node.language else "")
                    + (f"^^{g.namespace_manager.normalizeUri(node.datatype)}" if node.datatype is not None else ""))
        return "a nameless node"

    def split(node, namespaces):
        iri = str(node)
        for prefix, namespace in namespaces:
            if iri.startswith(namespace) and len(iri) > len(namespace):
                return prefix, namespace, iri[len(namespace):]
        return None

    def refuse_term(node, line):
        triples = [t for t in g if node in t]
        refuse(f"{line} ({len(triples)} statement{'s' if len(triples) != 1 else ''} of the file name{'' if len(triples) != 1 else 's'} it)", *triples)

    def written(node) -> str:
        return g.namespace_manager.normalizeUri(node)

    # ---- each own term: its kind and its id
    terms = {}                  # node -> ("thing" | "property", id)
    kinds = {}                  # node -> class | individual | object | datatype
    new_identity = {}           # node -> (vocabulary id, local name), for a term that IS an outside term
    used_ids = {}
    for node in sorted(own, key=str):
        declared = set(g.objects(node, RDF.type))
        is_predicate = any(True for _ in g.triples((None, node, None)))
        property_kinds = [k for k, owl in (("object", OWL.ObjectProperty), ("datatype", OWL.DatatypeProperty)) if owl in declared]
        if len(property_kinds) == 2 or (property_kinds and OWL.Class in declared):
            refuse_term(node, f"{written(node)} is declared as two kinds of term at once; a term is a class, an "
                              f"individual, a property that links things or one that holds values")
            continue
        if is_predicate and not property_kinds:
            refuse_term(node, f"{written(node)} is used as a property, and the file does not say whether it links two "
                              f"things (owl:ObjectProperty) or holds values (owl:DatatypeProperty)")
            continue
        used_as_class = any(True for p in (RDF.type, RDFS.domain, RDFS.range) for _ in g.triples((None, p, node)))
        kind = property_kinds[0] if property_kinds else "class" if OWL.Class in declared or used_as_class else "individual"
        what = "property" if property_kinds else "thing"
        known = o.term_of_iri.get(str(node))
        if known:
            tid = known[1]
        elif str(node).startswith(o.namespace):
            tid = unquote(str(node)[len(o.namespace):])
        else:
            found = split(node, vocab_namespaces)
            if found is None:
                refuse_term(node, f"{written(node)} is used as one of the ontology's own terms, and its namespace is "
                                  f"neither the ontology's ({o.namespace}) nor a vocabulary's the rulebook has (Vocabularies)")
                continue
            tid = unquote(found[2])
            new_identity[node] = (found[0], found[2])
        if not tid:
            refuse_term(node, f"{written(node)} has no name after its namespace")
            continue
        was = o.thing[tid]["Kind"] if tid in o.thing else o.property[tid]["PropertyKind"] if tid in o.property else None
        if was is not None and was != kind:
            refuse_term(node, f"{tid} is {_a(kind)} in the file and {_a(was)} in the rulebook; remove it from the rulebook "
                              f"first if the file is right")
            continue
        twin = used_ids.get(("thing", tid)) or used_ids.get(("property", tid))
        if twin is not None:
            refuse_term(node, f"{written(node)} and {written(twin)} would both be named {tid}")
            continue
        if kind != "individual" and not of.NAME_PATTERN.match(tid):
            refuse_term(node, f"{tid!r} cannot name a {'class' if kind == 'class' else 'property'} here: letters, digits "
                              f"and _ only, starting with a letter")
            continue
        used_ids[(what, tid)] = node
        terms[node] = (what, tid)
        kinds[node] = kind

    def own_thing(node, kind=None):
        found = terms.get(node)
        return found[1] if found and found[0] == "thing" and (kind is None or kinds[node] == kind) else None

    def own_property(node, kind=None):
        found = terms.get(node)
        return found[1] if found and found[0] == "property" and (kind is None or kinds[node] == kind) else None

    # ---- the ontology's own header: about the file, not about the world
    expected_header = set()
    try:
        expected_header = {t for t in _parse(to_owl(base)) if t[0] == URIRef(o.iri)}
    except OntologyFormError:
        pass
    for node in ontologies:
        for t in g.triples((node, None, None)):
            if t in consumed:
                continue
            if t[1] == OWL.imports:
                refuse(f"The file imports {show(t[2])}; an import is not followed, so what that ontology says is not here", t)
            elif t in expected_header or (t[1] == RDF.type and t[2] == OWL.Ontology):
                take(t)
            else:
                ignore(f"The file's own header says {show(t[1])} {show(t[2])}; the rulebook keeps its own title and sources", t)
    for node in g.subjects(RDF.type, OWL.AnnotationProperty):
        take((node, RDF.type, OWL.AnnotationProperty))
    take((URIRef(PROV_NS + "Entity"), RDF.type, OWL.Class))

    # ---- declarations, labels and annotations of each term
    labels, flags = {}, {}
    said_characteristics = []       # (kind, property): irreflexive or asymmetric, as an axiom or as the rulebook's check
    closed_world = URIRef(ERB_NS + "closedWorldCharacteristic")
    value_formula = URIRef(ERB_NS + "valueFormula")
    keeps_formulas = "ValueFormula" in {f["name"] for f in of.stored_fields(base["Properties"])}
    formulas = {}                   # property -> its derived value's formula (erb:valueFormula)
    characteristic = {OWL.FunctionalProperty: "functional (at most one value)", OWL.InverseFunctionalProperty: "inverse functional",
                      OWL.ReflexiveProperty: "reflexive", OWL.IrreflexiveProperty: "irreflexive", OWL.AsymmetricProperty: "asymmetric"}
    type_facts = []
    for node, (what, tid) in sorted(terms.items(), key=lambda kv: str(kv[0])):
        kind = kinds[node]
        for t in g.triples((node, RDF.type, None)):
            x = t[2]
            if x in declaring or x == OWL.NamedIndividual:
                take(t)
            elif x in (OWL.SymmetricProperty, OWL.TransitiveProperty):
                if kind == "object":
                    flags.setdefault(tid, set()).add("IsSymmetric" if x == OWL.SymmetricProperty else "IsTransitive")
                    take(t)
                else:
                    refuse(f"{tid} is declared {show(x)}; only a property that links two things can be", t)
            elif x in (OWL.IrreflexiveProperty, OWL.AsymmetricProperty) and kind == "object":
                said_characteristics.append(("irreflexive" if x == OWL.IrreflexiveProperty else "asymmetric", tid))
                take(t)
            elif x in characteristic:
                refuse(f"{tid} is declared {characteristic[x]}; the model has no such rule"
                       + (" (a property with one current value is the page's policy, not owl:FunctionalProperty)"
                          if x == OWL.FunctionalProperty else ""), t)
            elif what == "thing" and own_thing(x, "class"):
                type_facts.append((tid, own_thing(x, "class"), t))
            elif x == OWL.Thing:
                ignore(f"{tid} a owl:Thing says nothing: every individual is one", t)
            elif isinstance(x, BNode):
                pass        # a class expression: named with the other nameless structures below
            elif what == "property":
                refuse(f"{tid} is declared a {show(x)}: not something the model holds for a property", t)
            else:
                refuse(f"{tid} is a {show(x)}; {show(x)} is not a class of this ontology", t)
        found = list(g.triples((node, RDFS.label, None)))
        plain = [t for t in found if isinstance(t[2], Literal) and t[2].language is None and t[2].datatype in (None, XSD.string)]
        for t in found:
            if t not in plain:
                ignore(f"The label {show(t[2])} of {tid} has a language or a datatype; a label here is plain text", t)
        if plain:
            plain.sort(key=lambda t: str(t[2]))
            current = o.thing.get(tid, {}).get("Label") if what == "thing" else o.property.get(tid, {}).get("Label")
            chosen = next((t for t in plain if str(t[2]) == current), plain[0])
            labels[(what, tid)] = str(chosen[2])
            take(chosen)
            for t in plain:
                if t != chosen:
                    ignore(f"{tid} has a second label, {show(t[2])}; a term has one", t)
        for t in g.triples((node, RDFS.seeAlso, None)):
            page = o.portrait_page.get(o.thing.get(tid, {}).get("Portrait")) if what == "thing" else None
            if page is not None and str(t[2]) == page:
                take(t)
            else:
                ignore(f"{tid} rdfs:seeAlso {show(t[2])}: the rulebook links a thing to a page through its portrait, "
                       f"and has no portrait with that page", t)
        for t in g.triples((node, closed_world, None)):
            if kind == "object" and str(t[2]) in CHARACTERISTIC_OWL:
                said_characteristics.append((str(t[2]), tid))
                take(t)
            else:
                refuse(f"{tid} erb:closedWorldCharacteristic {show(t[2])}: a property that links two things is irreflexive or asymmetric", t)
        for t in g.triples((node, value_formula, None)):
            if kind != "datatype" or not isinstance(t[2], Literal):
                refuse(f"{tid} erb:valueFormula {show(t[2])}: a derived value is a property that holds values, and its formula is text", t)
            elif not keeps_formulas:
                refuse(f"{tid} is a derived value ({t[2]}), and the base's Properties has no ValueFormula field to hold its formula", t)
            elif tid in formulas:
                refuse(f"{tid} has a second formula, {show(t[2])}; a derived value has one", t)
            else:
                formulas[tid] = str(t[2])
                take(t)
        for predicate in annotation_properties - {RDFS.seeAlso, closed_world, value_formula}:
            for t in g.triples((node, predicate, None)):
                ignore(f"{tid} {show(predicate)} {show(t[2])}: an annotation the model has no field for", t)
    keeps_outside_label = o.has_links and "OutsideLabel" in {f["name"] for f in of.stored_fields(base["VocabularyLinks"])}
    outside_labels = {}
    for node in outside_only:
        for t in g.triples((node, RDF.type, None)):
            take(t)             # the declaration of a term that is only linked to
        for t in g.triples((node, RDFS.label, None)):
            if keeps_outside_label:
                outside_labels[node] = str(t[2])
                take(t)
            else:
                ignore(f"{show(node)} rdfs:label {show(t[2])}: the base's VocabularyLinks has no OutsideLabel to hold it", t)

    # ---- the outside vocabularies and the links to them
    new_vocabularies = {}       # id -> namespace

    def vocabulary_of(node, triple):
        found = split(node, vocab_namespaces)
        if found:
            return found[0], found[2]
        for prefix, namespace in file_namespaces:
            iri = str(node)
            if prefix and iri.startswith(namespace) and len(iri) > len(namespace) and PREFIX_NAME.match(prefix):
                if o.vocabulary.get(prefix, {}).get("Namespace", namespace) != namespace or \
                        new_vocabularies.get(prefix, namespace) != namespace or prefix == o.prefix \
                        or NS.get(prefix, namespace) != namespace:
                    refuse(f"{show(node)}: its prefix {prefix} already names another namespace in the rulebook", triple)
                    return None
                new_vocabularies[prefix] = namespace
                return prefix, iri[len(namespace):]
        refuse(f"{show(triple[0])} is linked to {show(node)}, and no prefix of the file names that term's vocabulary", triple)
        return None

    link_rows = {}              # VocabularyLinkId -> the link's values

    def add_link(term_kind, tid, relation, vocabulary, local, node=None):
        lid = f"{tid}~{vocabulary}:{local}"
        link_rows[lid] = {"VocabularyLinkId": lid, "Thing": tid if term_kind == "thing" else None,
                          "Property": tid if term_kind == "property" else None, "Relation": relation,
                          "Vocabulary": vocabulary, "LocalName": local}
        if keeps_outside_label:
            link_rows[lid]["OutsideLabel"] = outside_labels.get(node)

    for node, (what, tid) in terms.items():
        if not str(node).startswith(o.namespace):
            if node in new_identity:
                add_link(what, tid, IS, *new_identity[node])
            else:
                found = split(node, vocab_namespaces)
                if found is None:
                    raise OntologyFormError(f"{tid} is written {node} in the rulebook, in no vocabulary it lists")
                add_link(what, tid, IS, found[0], found[2])

    relation_of = {RDFS.subClassOf: "rdfs:subClassOf", OWL.equivalentClass: "owl:equivalentClass",
                   RDFS.subPropertyOf: "rdfs:subPropertyOf", OWL.equivalentProperty: "owl:equivalentProperty",
                   OWL.sameAs: "owl:sameAs"}

    # ---- the axioms
    domains, ranges, datatypes = {}, {}, {}
    broader_class = {}
    has_subclass = "SubClassOf" in {f["name"] for f in of.stored_fields(base["Things"])}
    has_disjoint = "DisjointWith" in {f["name"] for f in of.stored_fields(base["Things"])}
    disjoint_classes = {}       # Things.DisjointWith: a class -> the classes the file says it is disjoint with
    axiom_rows = {}

    def axiom(kind, pid, first, second=None, suffix=""):
        aid = f"{kind}:{pid}{suffix}"
        axiom_rows[aid] = {"PropertyAxiomId": aid, "Kind": kind, "Property": pid, "First": first, "Second": second}

    for node, (what, tid) in sorted(terms.items(), key=lambda kv: str(kv[0])):
        kind = kinds[node]
        if what == "thing":
            if kind == "individual":
                for t in g.triples((node, OWL.sameAs, None)):
                    if t[2] in outside_only and o.has_links:
                        found = vocabulary_of(t[2], t)
                        if found:
                            add_link("thing", tid, "owl:sameAs", *found, node=t[2])
                            take(t)
            if kind != "class":
                continue
            for predicate in (RDFS.subClassOf, OWL.equivalentClass):
                for t in g.triples((node, predicate, None)):
                    x = t[2]
                    if x in outside_only:
                        if not o.has_links:
                            refuse(f"{tid} {relation_of[predicate]} {show(x)}: the rulebook has no VocabularyLinks table to hold a link to another vocabulary", t)
                            continue
                        found = vocabulary_of(x, t)
                        if found:
                            add_link("thing", tid, relation_of[predicate], *found, node=x)
                            take(t)
                    elif own_thing(x, "class") and predicate == RDFS.subClassOf and tid not in broader_class and has_subclass:
                        broader_class[tid] = own_thing(x, "class")     # Things.SubClassOf: the subclass rule reads it
                        take(t)
                    elif own_thing(x, "class"):
                        refuse(f"{tid} {relation_of[predicate]} {own_thing(x, 'class')}: " + (
                            "the model holds one broader class of each class (Things.SubClassOf) and no equivalence between "
                            "two of its own" if has_subclass else
                            "the model has no rule between two of the ontology's own classes (no subclass reasoning: the "
                            "base's Things has no SubClassOf)"), t)
            if has_disjoint:
                for t in g.triples((node, OWL.disjointWith, None)):
                    other = own_thing(t[2], "class")
                    if other is None:
                        continue            # a class outside this ontology: left for the refusal below, by name
                    if other == tid:
                        refuse(f"{tid} owl:disjointWith itself: a class disjoint with itself has no member", t)
                        continue
                    disjoint_classes.setdefault(tid, set()).add(other)      # Things.DisjointWith: the Disjoint rule reads it
                    take(t)
            continue
        for t in g.triples((node, RDFS.domain, None)):
            x = t[2]
            if own_thing(x, "class") is None:
                if not isinstance(x, BNode):
                    refuse(f"{tid} has the domain {show(x)}, which is not a class of this ontology", t)
            elif tid in domains:
                refuse(f"{tid} has a second domain, {own_thing(x, 'class')}; a property here has one", t)
            else:
                domains[tid] = own_thing(x, "class")
                take(t)
        for t in g.triples((node, RDFS.range, None)):
            x = t[2]
            if kind == "datatype":
                curie = f"xsd:{str(x)[len(NS['xsd']):]}" if isinstance(x, URIRef) and str(x).startswith(NS["xsd"]) else None
                if curie not in XSD_LEXICAL:
                    if not isinstance(x, BNode):
                        refuse(f"{tid} holds values of {show(x)}; the model holds {', '.join(XSD_LEXICAL)}", t)
                elif tid in datatypes:
                    refuse(f"{tid} has a second datatype, {curie}; a property here has one", t)
                else:
                    datatypes[tid] = curie
                    take(t)
            elif own_thing(x, "class") is None:
                if not isinstance(x, BNode):
                    refuse(f"{tid} has the range {show(x)}, which is not a class of this ontology", t)
            elif tid in ranges:
                refuse(f"{tid} has a second range, {own_thing(x, 'class')}; a property here has one", t)
            else:
                ranges[tid] = own_thing(x, "class")
                take(t)
        for t in g.triples((node, OWL.inverseOf, None)):
            other = own_property(t[2], "object")
            if kind != "object" or other is None:
                refuse(f"{tid} owl:inverseOf {show(t[2])}: an inverse is between two properties of this ontology that link things", t)
            else:
                # owl:inverseOf holds both ways; the model's inverse rule is one row each way.
                for a, b in ((tid, other), (other, tid)):
                    if f"inverse:{a}" in axiom_rows and axiom_rows[f"inverse:{a}"]["First"] != b:
                        refuse(f"{a} has a second inverse, {b}; a property here has one", t)
                        break
                else:
                    axiom("inverse", tid, other)
                    axiom("inverse", other, tid)
                    take(t)
        for t in g.triples((node, RDFS.subPropertyOf, None)):
            x = t[2]
            if x in outside_only:
                if not o.has_links:
                    refuse(f"{tid} rdfs:subPropertyOf {show(x)}: the rulebook has no VocabularyLinks table to hold a link to another vocabulary", t)
                    continue
                found = vocabulary_of(x, t)
                if found:
                    add_link("property", tid, "rdfs:subPropertyOf", *found, node=x)
                    take(t)
            elif own_property(x):
                if kinds[x] != kind:
                    refuse(f"{tid} rdfs:subPropertyOf {own_property(x)}: one links things and the other holds values", t)
                elif own_property(x) == tid:
                    refuse(f"{tid} rdfs:subPropertyOf itself says nothing", t)
                else:
                    axiom("subproperty", tid, own_property(x), suffix=f"~{own_property(x)}")
                    take(t)
            elif isinstance(x, BNode):
                # P rdfs:subPropertyOf [ owl:inverseOf Q ]: the model's one-way inverse row.
                inner = list(g.triples((x, None, None)))
                other = own_property(inner[0][2], "object") if len(inner) == 1 and inner[0][1] == OWL.inverseOf else None
                if kind != "object" or other is None:
                    continue
                if f"inverse:{tid}" in axiom_rows and axiom_rows[f"inverse:{tid}"]["First"] != other:
                    refuse(f"{tid} has a second inverse, {other}; a property here has one", t, *inner)
                else:
                    axiom("inverse", tid, other)
                    take(t, *inner)
        for t in g.triples((node, OWL.equivalentProperty, None)):
            x = t[2]
            if x in outside_only and o.has_links:
                found = vocabulary_of(x, t)
                if found:
                    add_link("property", tid, "owl:equivalentProperty", *found, node=x)
                    take(t)
            elif own_property(x):
                refuse(f"{tid} owl:equivalentProperty {own_property(x)}: the model has no rule that makes two of the "
                       f"ontology's own properties the same (state each as a subproperty of the other)", t)
        for t in g.triples((node, OWL.propertyChainAxiom, None)):
            cells = []
            try:
                members = list(Collection(g, t[2]))
            except Exception:
                members = None
            walk = t[2]
            while members is not None and walk != RDF.nil:
                cells.extend(g.triples((walk, None, None)))
                walk = g.value(walk, RDF.rest)
                if walk is None:
                    members = None
            links = [own_property(m, "object") for m in members] if members is not None else []
            one_link = node in rolled and rolled[node]["from"] is not None and rolled[node]["through"] is None
            if kind != "object" or members is None or len(links) not in ((1, 2) if one_link else (2,)) or None in links:
                refuse(f"{tid} has a property chain of {len(members or [])} link{'s' if len(members or []) != 1 else ''}"
                       f"{'' if members is None or None not in links else ' that names something other than a property of this ontology'}; "
                       f"a chain here is two properties that link things, or one from a class", t, *cells)
            elif f"chain:{tid}" in axiom_rows:
                refuse(f"{tid} has a second property chain; a property here has one", t, *cells)
            else:
                axiom("chain", tid, links[0], links[1] if len(links) == 2 else None)
                take(t, *cells)
                for column, key, words in ((THROUGH, "through", "goes through"), (FROM, "from", "is from")):
                    if (node, column) in rolled_ids:
                        axiom_rows[f"chain:{tid}"][column] = rolled_ids[(node, column)]
                    elif node in rolled and rolled[node][key] is not None:
                        c = rolled[node][key]
                        found = terms.get(c)
                        if found is None or found[0] != "thing" or kinds.get(c) != "class":
                            refuse(f"{tid}'s property chain {words} {show(c)}, which is not a class of this ontology")
                        else:
                            axiom_rows[f"chain:{tid}"][column] = found[1]
        for t in g.triples((node, OWL.propertyDisjointWith, None)):
            other = own_property(t[2])
            if other is None or kinds[t[2]] != kind:
                refuse(f"{tid} owl:propertyDisjointWith {show(t[2])}: a disjoint pair is two properties of this ontology of one kind", t)
            elif f"disjoint:{other}~{tid}" in axiom_rows or other == tid:
                ignore(f"{tid} owl:propertyDisjointWith {other} says again what {other} owl:propertyDisjointWith {tid} says; "
                       f"one row holds it", t)
            else:
                axiom("disjoint", tid, other, suffix=f"~{other}")
                take(t)

    for kind, pid in said_characteristics:
        axiom(kind, pid, None)

    # ---- the facts
    facts = {}                  # statement id -> (subject, property, object thing, value)
    for subject, klass, t in type_facts:
        facts[of.statement_id(subject, o.type_pid, klass, None)] = (subject, o.type_pid, klass, None)
        take(t)
    for node, (what, pid) in sorted(terms.items(), key=lambda kv: str(kv[0])):
        if what != "property":
            continue
        kind = kinds[node]
        for t in sorted(g.triples((None, node, None)), key=lambda t: (str(t[0]), str(t[2]))):
            s, _, x = t
            subject = own_thing(s)
            if subject is None:
                refuse(f"{show(s)} {pid} {show(x)}: {show(s)} is not a thing of this ontology", t)
            elif kind == "object":
                obj = own_thing(x)
                if obj is None:
                    refuse(f"{subject} {pid} {show(x)}: {pid} links two things, and {show(x)} is not a thing of this ontology", t)
                else:
                    facts[of.statement_id(subject, pid, obj, None)] = (subject, pid, obj, None)
                    take(t)
            else:
                datatype = datatypes.get(pid) or (o.property.get(pid, {}).get("Datatype") if pid in o.property else None)
                if not isinstance(x, Literal) or x.language is not None:
                    refuse(f"{subject} {pid} {show(x)}: {pid} holds a value, a plain literal of its datatype", t)
                elif datatype not in XSD_LEXICAL:
                    refuse(f"{subject} {pid} {show(x)}: the file gives {pid} no datatype (rdfs:range), so the value cannot be read", t)
                elif f"xsd:{str(x.datatype or XSD.string)[len(NS['xsd']):]}" != datatype:
                    refuse(f"{subject} {pid} {show(x)}: {pid} holds {datatype} values", t)
                elif XSD_LEXICAL[datatype] is not None and not re.fullmatch(XSD_LEXICAL[datatype], str(x)):
                    refuse(f"{subject} {pid} {show(x)}: not a valid {datatype}", t)
                else:
                    facts[of.statement_id(subject, pid, None, str(x))] = (subject, pid, None, str(x))
                    take(t)
    dropped = set()             # properties the file leaves unusable
    for pid in sorted({pid for what, pid in terms.values() if what == "property"}):
        if kinds[used_ids[("property", pid)]] == "datatype" and pid not in datatypes:
            if pid in o.property and o.property[pid].get("Datatype") in XSD_LEXICAL:
                datatypes[pid] = o.property[pid]["Datatype"]        # the file does not say; the rulebook's stays
            else:
                refused.append(f"{pid} holds values, and the file gives it no datatype (rdfs:range xsd:...)")
                dropped.add(pid)

    # A property with one current value holds one fact per thing: the page's policy, kept.
    single = {}
    for sid, (subject, pid, obj, value) in sorted(facts.items()):
        if pid in o.property and o.property[pid].get("HasOneCurrentValue") is True and pid != o.type_pid:
            single.setdefault((subject, pid), []).append(sid)
    for (subject, pid), sids in single.items():
        if len(sids) > 1:
            refused.append(f"{subject} has {len(sids)} values of {pid} in the file; {pid} keeps one current value per thing here")
            for sid in sids:
                del facts[sid]

    # ---- whatever is left says something the model has no place for
    structures = {OWL.Restriction: "a restriction (a class defined by what its members' properties are)",
                  OWL.AllDisjointClasses: "a set of disjoint classes", OWL.AllDifferent: "a statement that individuals differ",
                  OWL.AllDisjointProperties: "a set of disjoint properties", OWL.NegativePropertyAssertion: "a negative fact",
                  OWL.Axiom: "an annotation on an axiom", OWL.Class: "a class expression"}
    reading = {OWL.sameAs: "two names for one thing (the model keeps every thing apart)", OWL.differentFrom: "two things said to differ",
               OWL.disjointWith: "two disjoint classes", OWL.unionOf: "a union of classes", OWL.intersectionOf: "an intersection of classes",
               OWL.complementOf: "a complement of a class", OWL.oneOf: "a class given by listing its members",
               OWL.hasKey: "a key", OWL.disjointUnionOf: "a disjoint union"}
    left = sorted((t for t in g if t not in consumed), key=lambda t: (str(t[0]), str(t[1]), str(t[2])))
    nameless = {}
    for t in left:
        s, p, x = t
        if isinstance(s, BNode):
            nameless.setdefault(s, []).append(t)
    referenced = {x for _, _, x in left if isinstance(x, BNode)}
    for t in left:
        s, p, x = t
        if isinstance(s, BNode):
            continue
        if isinstance(x, BNode):
            inner = _closure(nameless, x)
            what = next((structures[k] for _, pp, k in inner if pp == RDF.type and k in structures), None) \
                or next((reading[pp] for _, pp, _ in inner if pp in reading), "a nameless structure")
            refuse(f"{show(s)} {show(p)} {what}: the model has no place for it", t, *inner)
        elif p in reading:
            refuse(f"{show(s)} {show(p)} {show(x)}: {reading[p]}; the model has no such rule", t)
        elif p in annotation_properties:
            ignore(f"{show(s)} {show(p)} {show(x)}: an annotation the model has no field for", t)
        else:
            refuse(f"{show(s)} {show(p)} {show(x)}: not something this ontology's model holds", t)
    for root in sorted((b for b in nameless if b not in referenced), key=str):
        inner = [t for t in _closure(nameless, root) if t not in consumed]
        if inner:
            what = next((structures[k] for _, pp, k in inner if pp == RDF.type and k in structures), "a nameless structure")
            refuse(f"The file holds {what}: the model has no place for it", *inner)
    still = [t for t in g if t not in consumed]
    if still:
        raise AssertionError(f"from_owl left {len(still)} statements of the file without a line; first: {still[0]}")

    report = {"refused": refused, "ignored": ignored, "changes": {}}
    if refused and not partial:
        raise OwlRefused(report, written_from_tables=written_from_tables(g))

    # ---- the file's rows in the ontology's tables (T), read as concept tables, laid over the base
    document = json.loads(of._dumps(base))
    things_t, props_t = document["Things"], document["Properties"]
    next_sort = max([t["SortOrder"] for t in o.things if type(t.get("SortOrder")) is int] + [0])
    thing_rows = []
    file_things = {tid: kinds[node] for node, (what, tid) in terms.items() if what == "thing"}
    for tid in [*(t["ThingId"] for t in o.things if t["ThingId"] in file_things),
                *sorted(t for t in file_things if t not in o.thing)]:
        row = dict(o.thing[tid]) if tid in o.thing else {f["name"]: None for f in of.stored_fields(things_t)}
        if tid not in o.thing:
            next_sort += 1
            row.update({"ThingId": tid, "Label": tid, "SortOrder": next_sort})
        row["Kind"] = file_things[tid]
        if ("thing", tid) in labels:
            row["Label"] = labels[("thing", tid)]
        if "SubClassOf" in {f["name"] for f in of.stored_fields(things_t)}:
            row["SubClassOf"] = broader_class.get(tid)       # the file is the whole ontology: no link, no broader class
        elif tid in broader_class:
            raise OntologyFormError(f"{tid} is a kind of {broader_class[tid]}, and the base ontology's Things has no SubClassOf field")
        if "DisjointWith" in {f["name"] for f in of.stored_fields(things_t)}:
            said_before = [c for c in disjoint_ids(row.get("DisjointWith")) if c in disjoint_classes.get(tid, ())]
            now = said_before + sorted(disjoint_classes.get(tid, set()) - set(said_before))
            row["DisjointWith"] = ", ".join(now) or None     # the file is the whole ontology: what it does not say is gone
        thing_rows.append(row)
    next_sort = max([p["SortOrder"] for p in o.properties if type(p.get("SortOrder")) is int] + [0])
    property_rows = [dict(o.property[o.type_pid])]
    file_properties = {pid: kinds[node] for node, (what, pid) in terms.items() if what == "property" and pid not in dropped}
    for pid in [*(p["PropertyId"] for p in o.properties if p["PropertyId"] in file_properties),
                *sorted(p for p in file_properties if p not in o.property)]:
        old = o.property.get(pid, {})
        row = dict(old) if old else {f["name"]: None for f in of.stored_fields(props_t)}
        if not old:
            next_sort += 1
            row.update({"PropertyId": pid, "HasOneCurrentValue": False, "SortOrder": next_sort})
        kind = file_properties[pid]
        row.update({
            "PropertyKind": kind,
            "Datatype": of._keep_blank(datatypes.get(pid) if kind == "datatype" else None, old.get("Datatype")),
            "DomainClass": domains.get(pid), "RangeClass": ranges.get(pid),
            **{flag: flag in flags.get(pid, ()) for flag in FLAG_KINDS if flag in row}})
        if keeps_formulas:
            row["ValueFormula"] = formulas.get(pid)       # the file is the whole ontology: no formula, no derived value
        if ("property", pid) in labels:
            row["Label"] = labels[("property", pid)]
        property_rows.append(row)
    for row in property_rows:
        for field in ("DomainClass", "RangeClass"):
            if row.get(field) is not None and row[field] not in file_things:
                row[field] = None       # its class was refused with the rest of what named it
    base_axioms = [a["PropertyAxiomId"] for a in o.axioms]
    kept_axioms = {aid: a for aid, a in axiom_rows.items()
                   if all(named is None or named in file_properties for named in (a["Property"], a["First"], a["Second"]))}
    axiom_data = [kept_axioms[aid] for aid in [*(a for a in base_axioms if a in kept_axioms),
                                               *sorted(a for a in kept_axioms if a not in base_axioms)]]
    base_statements = {s["StatementId"]: s for s in base["Statements"]["data"]}
    position = max([s["SortOrder"] for s in base_statements.values() if type(s.get("SortOrder")) is int] + [0])
    statement_rows = []
    for sid, (subject, pid, obj, value) in sorted(facts.items()):
        if subject not in file_things or (obj is not None and obj not in file_things) or \
                (pid != o.type_pid and pid not in file_properties):
            continue
        old = base_statements.get(sid)
        if old is not None:
            statement_rows.append({**old, "IsInEffect": True})
        else:
            position += 1
            statement_rows.append({"StatementId": sid, "Graph": document["Graphs"]["data"][0]["GraphId"], "Subject": subject,
                                   "Property": pid, "ObjectThing": obj, "ObjectValue": value, "IsStated": True,
                                   "SortOrder": position, "IsInEffect": True})
    document["Things"] = {**things_t, "data": thing_rows}
    document["Properties"] = {**props_t, "data": property_rows}
    document["PropertyAxioms"] = {**document["PropertyAxioms"], "data": axiom_data}
    document["Statements"] = {**document["Statements"], "data": statement_rows}
    result = of.inject(of.extract(document), base=base)

    # ---- the vocabularies and the links, which are not concepts: set here
    if o.has_links:
        vocabularies_t, links_t = base["Vocabularies"], base["VocabularyLinks"]
        vocabulary_rows = [dict(v) for v in _rows(base, "Vocabularies")]
        position = max([v["SortOrder"] for v in vocabulary_rows if type(v.get("SortOrder")) is int] + [0])
        for vid, namespace in sorted(new_vocabularies.items()):
            if any(link["Vocabulary"] == vid for link in link_rows.values()):
                position += 1
                row = {f["name"]: None for f in of.stored_fields(vocabularies_t)}
                row.update({"VocabularyId": vid, "Label": vid, "Namespace": namespace, "SortOrder": position})
                vocabulary_rows.append(row)
        alive_things = {t["ThingId"] for t in result["Things"]["data"]}
        alive_properties = {p["PropertyId"] for p in result["Properties"]["data"]}
        wanted = {lid: link for lid, link in link_rows.items()
                  if (link["Thing"] is None or link["Thing"] in alive_things)
                  and (link["Property"] is None or link["Property"] in alive_properties)}
        old_links = {link["VocabularyLinkId"]: link for link in _rows(base, "VocabularyLinks")}
        position = max([link["SortOrder"] for link in old_links.values() if type(link.get("SortOrder")) is int] + [0])
        link_data = []
        for lid in [*(lid for lid in old_links if lid in wanted), *sorted(lid for lid in wanted if lid not in old_links)]:
            row = dict(old_links[lid]) if lid in old_links else {f["name"]: None for f in of.stored_fields(links_t)}
            row.update(wanted[lid])
            if lid not in old_links:
                position += 1
                row["SortOrder"] = position
            link_data.append(row)
        for name, table, rows in (("Vocabularies", vocabularies_t, vocabulary_rows), ("VocabularyLinks", links_t, link_data)):
            result[name] = table if rows == _rows(base, name) else {**table, "data": rows}

    if closures is not None:
        # The closures the file names are the closures: an individual it names none for has none.
        import reasoning
        laid = [{**t, reasoning.CLOSED: ", ".join(sorted(closures.get(t["ThingId"], ()))) or None} if t.get("Kind") == "individual" else t
                for t in result["Things"]["data"]]
        if laid != result["Things"]["data"]:
            result["Things"] = {**result["Things"], "data": laid}
    for name in ("Things", "Properties", "PropertyAxioms", "Statements", "Vocabularies", "VocabularyLinks"):
        if of.is_table(base.get(name)) and result[name] is not base[name]:
            key = base[name]["schema"][0]["name"]
            before = {r[key]: of._stored_row(base[name], r) for r in base[name]["data"]}
            after = {r[key]: of._stored_row(result[name], r) for r in result[name]["data"]}
            # Of Statements, the facts: a candidate nobody stated comes and goes with its things.
            counts = (lambda row: row.get("IsStated") is True) if name == "Statements" else (lambda row: True)
            change = {"added": sorted(k for k in after if k not in before and counts(after[k])),
                      "removed": sorted(k for k in before if k not in after and counts(before[k])),
                      "changed": sorted(k for k in after if k in before and after[k] != before[k])}
            if any(change.values()):
                report["changes"][name] = change
    if defined is not None:
        _lay_definitions(result, base, defined, report)
    return result, report


def _definitions_of_the_file(g, base: dict, o: "_Ontology"):
    """The classes a file DEFINES in the shape a ClassDefinitions row holds, TAKEN OUT of the graph (the equivalence,
    the class's own declaration and label, the writer's comment about it, and the individuals declared distinct, which
    the writer adds because a definition counts them): ``{class: (the definition's columns, its label)}``. None when the
    base holds no definitions as rows, or the file names none: such a file says nothing about them (to remove every
    definition, remove the rows). A definition of another shape is left in the graph, where the reader refuses it by
    name."""
    import ontology_to_rulebook as reader
    import reasoning
    from rdflib import BNode, URIRef
    from rdflib.namespace import OWL, RDF, RDFS
    if not of.is_table(base.get(reasoning.DEFINITIONS)):
        return None
    # The individuals declared distinct: the writer says it because a definition counts them, and a rulebook that holds
    # definitions counts by name anyway. It is what the rulebook already assumes, so it is taken, with or without a
    # definition beside it.
    for node in list(g.subjects(RDF.type, OWL.AllDifferent)):
        walk = g.value(node, OWL.distinctMembers)
        while walk is not None and walk != RDF.nil:
            following = g.value(walk, RDF.rest)
            g.remove((walk, None, None))
            walk = following
        g.remove((node, None, None))
    subjects = sorted((c for c in set(g.subjects(OWL.equivalentClass, None))
                       if isinstance(c, URIRef) and str(c).startswith(o.namespace) and isinstance(g.value(c, OWL.equivalentClass), BNode)), key=str)
    if not subjects:
        return None
    stated_classes = {URIRef(o.thing_iri[t["ThingId"]]): t["ThingId"] for t in o.things if t["Kind"] == "class"}
    classes = dict(stated_classes)
    for c in list(subjects) + [c for c in g.subjects(RDF.type, OWL.Class) if isinstance(c, URIRef) and str(c).startswith(o.namespace)]:
        classes.setdefault(c, unquote(str(c)[len(o.namespace):]))
    individuals = {URIRef(o.thing_iri[t["ThingId"]]): t["ThingId"] for t in o.things if t["Kind"] == "individual"}
    properties = {URIRef(iri): pid for pid, iri in o.property_iri.items()}       # (the property that states a class has no IRI of its own: it is rdf:type)
    ids = {**individuals, **classes, **properties}
    found = {}
    for c in subjects:
        got = reader._definition(g, c, ids, list(classes), list(properties))
        if got is None:
            continue
        said, cells = got
        label = g.value(c, RDFS.label)
        found[classes[c]] = ({k: v for k, v in said.items() if v is not None}, None if label is None else str(label))
        for t in cells:
            g.remove(t)
        for x in list(g.objects(c, RDFS.comment)):
            if DEFINED_WORDS in str(x):
                g.remove((c, RDFS.comment, x))
        if c not in stated_classes:         # a class that is only defined is a row of the definitions, never a stated class
            g.remove((c, RDF.type, OWL.Class))
            g.remove((c, RDFS.label, None))
    return found or None


def _closures_of_the_file(g, base: dict, o: "_Ontology") -> tuple:
    """The closures a file states, TAKEN OUT of the graph: an individual typed "this property only to these" (a
    restriction with owl:allValuesFrom of an owl:oneOf, or of owl:Nothing), where "these" are exactly the values the
    file states of it for that property. ``({individual: [properties]}, what is refused)``; None in place of the
    closures when the file states none and declares no individuals distinct with definitions beside them: such a file
    says nothing about closures (the base's stand). A typing of that shape whose values are not the stated ones is
    refused by name: the rulebook holds a closure as "the facts stated are all there are", never as a list of its own."""
    import reasoning
    from rdflib import BNode, URIRef
    from rdflib.collection import Collection
    from rdflib.namespace import OWL, RDF
    properties = {URIRef(iri): pid for pid, iri in o.property_iri.items() if o.property[pid].get("PropertyKind") == "object"}
    local = lambda node: unquote(str(node)[len(o.namespace):])     # noqa: E731
    found, refusals, any_found = {}, [], False
    for x, node in sorted(g.subject_objects(RDF.type), key=str):
        if not isinstance(x, URIRef) or not isinstance(node, BNode) or (node, RDF.type, OWL.Restriction) not in g:
            continue
        said = {p: v for _, p, v in g.triples((node, None, None)) if p != RDF.type}
        if set(said) != {OWL.onProperty, OWL.allValuesFrom} or said[OWL.onProperty] not in properties or not str(x).startswith(o.namespace):
            continue
        among, cells = said[OWL.allValuesFrom], [(x, RDF.type, node), *g.triples((node, None, None))]
        if among == OWL.Nothing:
            values = set()
        elif isinstance(among, BNode) and {p for _, p, _ in g.triples((among, None, None))} == {RDF.type, OWL.oneOf}:
            head = g.value(among, OWL.oneOf)
            values = set(Collection(g, head))
            cells += list(g.triples((among, None, None)))
            walk = head
            while walk is not None and walk != RDF.nil:
                cells += list(g.triples((walk, None, None)))
                walk = g.value(walk, RDF.rest)
        else:
            continue
        any_found = True
        pid, stated = properties[said[OWL.onProperty]], set(g.objects(x, said[OWL.onProperty]))
        for t in cells:
            g.remove(t)
        if values != stated:
            names = lambda nodes: ", ".join(sorted(local(n) if str(n).startswith(o.namespace) else str(n) for n in nodes)) or "nothing"   # noqa: E731
            refusals.append(f"{local(x)} is said to have {pid} only to {names(values)}, and the file states {pid} of it to {names(stated)}: "
                            "a closure says the values stated are all there are, and these are not the values stated")
            continue
        found.setdefault(local(x), []).append(pid)
    if not any_found:
        return None, []
    column = reasoning.CLOSED
    if found and not any(f["name"] == column for f in base["Things"]["schema"]):
        refusals.append(f"The file states a closure (of {', '.join(sorted(found))}), and this rulebook's Things has no {column} column to hold it")
        return None, refusals
    return found, refusals


def _lay_definitions(result: dict, base: dict, found: dict, report: dict) -> None:
    """The definitions a file names, laid over the base's ClassDefinitions rows. A row OWL cannot say (a closed-world
    count, or one that reads it) is kept: the file never held it. Of the others the file is the whole: a row it does
    not name goes, one it names takes the file's columns and keeps what OWL has no word for (its meaning, its switch,
    where it is listed), and a class it defines that has no row gets one. A row that takes its number from a setting
    goes on doing so: the number in the file is the setting's new value."""
    import reasoning
    table = base[reasoning.DEFINITIONS]
    key = table["schema"][0]["name"]
    columns = ("IntersectionOf", "OnProperty", "OnInverse", "HasValue", "SomeValuesFrom", "MinCount", "OnClass",
               reasoning.UNION, reasoning.ONLY, reasoning.COMPLEMENT)
    names = {f["name"] for f in table["schema"]}
    lacking = sorted({c for said, _ in found.values() for c in said if c in columns and c not in names})
    if lacking:
        raise OntologyFormError(f"The file defines a class with {', '.join(lacking)}, and this rulebook's {reasoning.DEFINITIONS} has no such column to hold it")
    unsayable = {line.split(":", 1)[0] for line in defined_by_rows(base)[2]}
    found, rows, settings = dict(found), [], {}
    for row in table["data"]:
        name = row[key]
        if name in unsayable:
            rows.append(row)
            continue
        if name not in found:
            continue
        said, label = found.pop(name)
        new = dict(row)
        for column in columns:
            if column in names:
                new[column] = said.get(column)
        source = row.get("MinCountFrom")
        if source and said.get("MinCount") is not None:
            where, field = str(source).split(".", 1)
            new["MinCount"] = None
            if int(result.get(where, base[where])["data"][0][field]) != int(said["MinCount"]):
                settings[(where, field)] = int(said["MinCount"])
        elif source:
            new["MinCountFrom"] = None      # the file no longer counts: the row takes no number
        if label is not None and "Label" in names:
            new["Label"] = label
        rows.append(new)
    position = max([r["SortOrder"] for r in table["data"] if type(r.get("SortOrder")) is int] + [0])
    for name in sorted(found):
        said, label = found[name]
        position += 1
        row = {f["name"]: None for f in of.stored_fields(table)}
        row.update({key: name, **{c: said.get(c) for c in columns if c in names}})
        if "Label" in names:
            row["Label"] = label or name
        if "SortOrder" in names:
            row["SortOrder"] = position
        rows.append(row)
    before = {r[key]: of._stored_row(table, r) for r in table["data"]}
    after = {r[key]: of._stored_row(table, r) for r in rows}
    change = {"added": sorted(k for k in after if k not in before), "removed": sorted(k for k in before if k not in after),
              "changed": sorted(k for k in after if k in before and after[k] != before[k])}
    if any(change.values()):
        result[reasoning.DEFINITIONS] = {**table, "data": rows}
        report["changes"][reasoning.DEFINITIONS] = change
    for (where, field), number in settings.items():
        holder = result.get(where, base[where])
        result[where] = {**holder, "data": [{**holder["data"][0], field: number}]}
        report["changes"][where] = {"added": [], "removed": [], "changed": [holder["data"][0][holder["schema"][0]["name"]]]}


def _a(kind: str) -> str:
    return {"class": "a class", "individual": "an individual", "object": "a property that links things",
            "datatype": "a property that holds values", "type": "the property that states the class"}.get(kind, kind)


def _closure(nameless: dict, root) -> list:
    """Every statement reachable from a nameless node through nameless nodes."""
    out, queue, seen = [], [root], set()
    while queue:
        node = queue.pop()
        if node in seen:
            continue
        seen.add(node)
        for t in nameless.get(node, []):
            out.append(t)
            if t[2] in nameless:
                queue.append(t[2])
    return out


# --------------------------------------------------------------------------- command line

def main(argv: list) -> int:
    try:
        return _main(argv)
    except OwlRefused as error:
        print(str(error), file=sys.stderr)
        for line in error.report["ignored"]:
            print(f"  (ignored) {line}", file=sys.stderr)
        return 1
    except OntologyFormError as error:
        print(str(error), file=sys.stderr)
        return 1


def _main(argv: list) -> int:
    flags = {a for a in argv if a.startswith("--")}
    args = [a for a in argv if not a.startswith("--")]
    unknown = flags - {"--switched", "--partial", "--definitions", "--no-definitions"}
    if unknown:
        raise OntologyFormError(f"Unknown option {', '.join(sorted(unknown))}")
    if len(args) == 3 and args[0] == "export":
        # The classes the rulebook defines as rows are written as to_owl writes them unasked (not with --switched);
        # --no-definitions leaves them out, --definitions writes them whatever else is asked.
        definitions = False if "--no-definitions" in flags else True if "--definitions" in flags else None
        Path(args[2]).write_text(to_owl(of.read_rulebook(Path(args[1])), switched="--switched" in flags,
                                        definitions=definitions), encoding="utf-8")
        return 0
    if len(args) == 4 and args[0] == "import":
        document, report = from_owl(Path(args[1]).read_text(encoding="utf-8"), of.read_rulebook(Path(args[2])),
                                    partial="--partial" in flags)
        of.write_rulebook(document, Path(args[3]))
        for line in report["refused"]:
            print(f"refused: {line}", file=sys.stderr)
        for line in report["ignored"]:
            print(f"ignored: {line}", file=sys.stderr)
        sys.stdout.write(of._dumps(report["changes"]) + "\n")
        return 0
    print(__doc__.split("\n\n")[-2], file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
