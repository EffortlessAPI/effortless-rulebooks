#!/usr/bin/env python3
"""A domain model's ontology: what an ordinary rulebook MEANS, read through its ERBTables and ERBFields rows.

``ontology_form.inject`` writes any rulebook into the ontology model faithfully: every table a class, every row
an individual, every field a property named ``Table.Field``. That is exact and gives the rulebook back, but a
relationship kept as a table of its own (``Parenthoods``: Parent, Child) comes out as a class of relationship
records, not as the property an ontologist would write (``isParentOf``).

This module reads the same rulebook as a model of a domain. What each table and field is in the ontology is
inferred from the structure where the structure says it, and said by rows of the rulebook's own ``ERBTables``
and ``ERBFields`` (the platform's Schema module) where it does not; a said thing always wins over an inferred
one. The result is the ontology form (the South Park model: Things, Properties, PropertyAxioms, Statements),
which ``ontology_owl.to_owl`` writes as OWL, plus what that model has no table for yet (class axioms, the
ontology-only axioms of ``ERBOntologyAxioms`` and where each axiom came from), which is handed to ``to_owl``
as further triples.

``ERBTables`` columns (one row per table, matched on ``TableName``; every column is optional):

  OntologyRole       class (each row an individual of the table's class; the default)
                     individuals (each row an individual whose classes are said by its type fields)
                     relationship (each row one fact: SubjectField -> the property -> ObjectField)
                     records (each row one value of a property over time; only the rows in effect are facts)
                     property (the table only declares a property: its rows are derived, never stated)
                     none (machinery: left out; ERB* tables and __meta__ always are)
  OntologyLabel      the class's or the property's name, and so its IRI's local name
  SubjectField, ObjectField, ValueField    which fields a relationship or a record reads
  StatedField        a yes/no field: a row is a stated fact only when it is TRUE
  InverseLabel       the property read from the other end (owl:inverseOf)
  InverseStatedField a yes/no field: the row is (also) stated as that inverse property
  InEffectField      a records table's computed yes/no field saying which rows are in effect; the rulebook must
                     then carry its computed values. Without it, every row whose StatedField is TRUE is a fact.
  CurrentBy          a records table's stored field that orders a subject's records (a sequence, a date): of the
                     rows that are stated, only each subject's greatest is in effect, so a value that was replaced
                     is not stated. Read from stored values, so it needs no build.
  IsSymmetric, IsTransitive, IsFunctional, SubPropertyOf, DisjointWith, ChainOf ("first, second"),
  ChainThrough       the class a chain goes through: it holds only through a member of it (owl:hasSelf)
  ChainFrom          the class a chain is from: it holds only where it begins at a member of it (owl:hasSelf, the
                     chain's first link). With a ChainFrom, ChainOf may name one property: a chain of one link
  DomainClass, RangeClass                 the property's axioms
  IsIrreflexive, IsAsymmetric             yes/no: nothing has the link to itself; A to B is never also B to A.
                     owl:IrreflexiveProperty / owl:AsymmetricProperty when the property is SIMPLE under OWL 2 DL
                     (not transitive, not the head of a chain, no such sub-property: ontology_owl.not_simple
                     computes it); otherwise no OWL axiom (it would leave OWL 2 DL) but a SHACL shape with a SPARQL
                     constraint in the .shapes.ttl, and erb:closedWorldCharacteristic on the property. Either way a
                     PropertyAxioms row (irreflexive:P, asymmetric:P) of the ontology form.
  SubClassOf, DisjointClasses             a class's axioms (comma-separated class names)
  RdfsLabel, InverseRdfsLabel             the rdfs:label of the class or property (and of its inverse); empty: none
  RowsAreDistinct    yes/no, on a class or individuals table: its rows are distinct individuals (one owl:AllDifferent
                     with owl:distinctMembers, in the order of their IRIs). OWL does not assume that two names are two
                     things. A table of fewer than two rows says nothing. ``__meta__`` unique_names "true" says it of
                     every individual at once (one owl:AllDifferent of them all); the default is off.

``ERBFields`` columns (one row per field, matched on ``ERBTable`` and ``FieldName``):

  Include            when ERBFields has this column, a field is conceptual, and in the ontology at all, only when its
                     row says TRUE: a field with no row, or whose row says anything else, is left out like a field
                     of role none (no property, no note about its formula). A rulebook whose ERBFields has no such
                     column is read as before: every field is in. A relationship or records table's own subject,
                     object, value and stated fields are named by its ERBTables row and need no row here.
  OntologyRole       property (the default for a stated field), type (a yes/no field: TRUE states that the row is
                     of the class TypeOf), label (the individual's rdfs:label), seeAlso (a page about it: the
                     field's text, or for a link the ValueField of the row it names), closure (a yes/no field: TRUE
                     states that the facts stated of the row for the property OntologyLabel names are all it has;
                     in OWL the individual typed "the property only to these"), none
  OntologyLabel, TypeOf, SubClassOf (for a type field: the class TypeOf is a kind of), DisjointClasses (for a type
  field: classes that share no member with TypeOf, owl:disjointWith), RowsAreDistinct (for a type field: the rows it
  says are members are distinct individuals, owl:AllDifferent), ValueField, RdfsLabel (of the property, or of a type field's class; empty: none), InverseOf, IsSymmetric, IsTransitive, IsFunctional,
  IsIrreflexive, IsAsymmetric (as on ERBTables), SubPropertyOf, DisjointWith, DomainClass, RangeClass

  A calculated, lookup or aggregation field is derived: its property (OntologyLabel, else <Table>_<Field>) holds no
  stated value, and formulas.py gives it its reading (rulebook-to-owl's rule for its formula). DomainClass on its row
  says the property's domain (default: the table's class). OntologyRole none leaves it out. A derived TYPE field is a
  DEFINED class TypeOf (owl:equivalentClass; membership is concluded, never stated), defined by:
  IntersectionOf     classes it is the intersection of (comma-separated), with the restriction below if any
  OnProperty         the property of the restriction; OnInverse (yes/no): read it backwards (owl:inverseOf)
  HasValue           the value (a literal of the property's datatype, or an individual), or
  SomeValuesFrom     a class, or
  MinCount           a whole number (at least that many), or
  MinCountFrom       "Table.Field": that number, read from the one row of a settings table when the ontology is built
                     (a stored field: a rulebook file holds no computed value, so a calculated one is refused), or
  MoreThanFrom       "Table.Field": more than that number (as a person says it: more than 3), read the same way;
                     OWL counts "at least", so it is written as that number + 1
  OnClass            with a minimum count: of that class (owl:minQualifiedCardinality)
  OntologyLabel      the property holding the field's computed value (default <Table>_<Field>)

``ERBOntologyAxioms`` (optional): Subject, Predicate, Object (CURIEs with the ontology's prefixes or full IRIs),
ObjectIsLiteral, Datatype, Language (the tag of a literal, @pt; present only when some literal has one): axioms that belong to the ontology alone, written as they are; or Turtle: an axiom with
blank nodes (a restriction, a class expression, a SHACL shape), written as that Turtle.

Inferred from the structure:

* a stated field with one cell per row is functional (owl:FunctionalProperty, sh:maxCount 1): the row can hold one
  value; a records table's property likewise (one value in effect);
* a link's range is the class of the table it names;
* calculated, lookup and aggregation fields are derived, so they state nothing; each is read by formulas.py.
"""
from __future__ import annotations

import re

import ontology_form as of

OntologyFormError = of.OntologyFormError

CLOSED = "ClosedProperties"      # Things: the properties whose stated values are all the individual has (a closure)
ROLES_OF_TABLES = ("class", "individuals", "relationship", "records", "property", "none")
ROLES_OF_FIELDS = ("property", "type", "label", "seeAlso", "closure", "none")
TYPE_PROPERTY = "isA"


def has_declarations(rulebook: dict) -> bool:
    """A rulebook is read as a domain model when its ERBTables or ERBFields say what anything is in the ontology."""
    for name in ("ERBTables", "ERBFields"):
        table = rulebook.get(name)
        if of.is_table(table) and any(f.get("name") == "OntologyRole" for f in table["schema"]):
            return True
    return False


def _words(name: str) -> str:
    """isParentOf -> is parent of; GradeLevel -> grade level."""
    spaced = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", name).replace("_", " ")
    return spaced[:1] + spaced[1:].lower() if spaced else spaced


def _list(value) -> list:
    if value in (None, ""):
        return []
    if not isinstance(value, str):
        raise OntologyFormError(f"{value!r} is not a list of names")
    return [part.strip() for part in value.split(",") if part.strip()]


def _unique_names(rulebook: dict) -> bool:
    """__meta__ unique_names: "true" says every individual's name names a different thing (one owl:AllDifferent of them
    all); "false", or no row, says nothing (OWL's own reading: two names may name one thing)."""
    if not of.is_table(rulebook.get(of.META_TABLE)):
        return False
    for row in rulebook[of.META_TABLE]["data"]:
        if row.get("MetaKey") == "unique_names":
            value = row.get("StringValue")
            if value not in ("true", "false"):
                raise OntologyFormError(f"__meta__ unique_names is {value!r}: true or false")
            return value == "true"
    return False


DEFINITION_FILLERS = ("HasValue", "SomeValuesFrom", "MinCount", "MinCountFrom", "MoreThanFrom")


def _definition(rulebook, said, table, fname, cls, source, properties, thing_ids, target) -> dict:
    """A defined class's definition, from the type field's ERBFields columns, checked: each class and property it names
    exists, and it says one thing of its property. MinCountFrom and MoreThanFrom read the number from a stored field of
    the one row of a settings table, at build time (the definition is pinned to that value)."""
    where = _said_where(source)
    get = lambda k: said.field(table, fname, k)  # noqa: E731
    spec = {"class": cls, "where": where, "intersection": _list(get("IntersectionOf")), "on": get("OnProperty"),
            "inverse": get("OnInverse") is True}
    fillers = [k for k in DEFINITION_FILLERS if get(k) is not None]
    if spec["on"] is None:
        if fillers or get("OnClass") is not None or spec["inverse"]:
            raise OntologyFormError(f"{where}: {', '.join(fillers or ['OnClass'])} needs OnProperty")
        if len(spec["intersection"]) < 2:
            raise OntologyFormError(
                f"{where} is a computed type field, so {cls} is a defined class, and the row gives no definition: "
                f"IntersectionOf (two classes or more), or OnProperty with one of {', '.join(DEFINITION_FILLERS)}")
    else:
        pid = spec["on"]
        if pid not in properties or properties[pid]["PropertyKind"] not in ("object", "datatype"):
            raise OntologyFormError(f"{where}: OnProperty {pid!r} is no property of the ontology")
        if len(fillers) != 1:
            raise OntologyFormError(f"{where}: a definition says exactly one of {', '.join(DEFINITION_FILLERS)} of "
                                    f"{pid}; it says {', '.join(fillers) or 'none'}")
        kind = properties[pid]["PropertyKind"]
        if spec["inverse"] and kind != "object":
            raise OntologyFormError(f"{where}: OnInverse reads {pid} backwards, and {pid} holds values")
        filler = fillers[0]
        if filler == "HasValue":
            value = get("HasValue")
            if kind == "object":
                spec["individual"] = target(value, f"{where}: HasValue")
            else:
                spec["value"] = ("literal", str(value), properties[pid]["Datatype"])
        elif filler == "SomeValuesFrom":
            if kind != "object":
                raise OntologyFormError(f"{where}: SomeValuesFrom names a class, and {pid} holds values")
            spec["some"] = get("SomeValuesFrom")
        else:
            if kind != "object":
                raise OntologyFormError(f"{where}: a minimum count is of links, and {pid} holds values")
            spec["more_than"] = None
            if filler == "MinCount":
                number, spec["pinned"] = get("MinCount"), None
            else:
                number, spec["pinned"] = _setting(rulebook, get(filler), where, filler), get(filler)
                if filler == "MoreThanFrom":
                    if type(number) is not int or number < 0:
                        raise OntologyFormError(f"{where}: MoreThanFrom {get(filler)!r} is a whole number of 0 or "
                                                f"more; it is {number!r}")
                    spec["more_than"], number = number, number + 1
            if type(number) is not int or number < 1:
                raise OntologyFormError(f"{where}: a minimum count is a whole number of 1 or more; it is {number!r}")
            spec["min"] = number
            spec["on_class"] = get("OnClass")
        if get("OnClass") is not None and "min" not in spec:
            raise OntologyFormError(f"{where}: OnClass qualifies a minimum count (MinCount, MinCountFrom or MoreThanFrom)")
    for c in [*spec["intersection"], spec.get("some"), spec.get("on_class")]:
        if c is not None and thing_ids.get(c) != "class":
            raise OntologyFormError(f"{where} names the class {c!r}, which is no class of the ontology")
    return spec


def _setting(rulebook: dict, path, where: str, column: str):
    """The value of Table.Field, a stored field, in the one row of a settings table. A rulebook file holds no computed
    value (a build computes them), and one an editor's Save baked in may be stale: a calculated setting is refused."""
    table, _, field = str(path).partition(".")
    if not of.is_table(rulebook.get(table)):
        raise OntologyFormError(f"{where}: {column} {path!r} names no table {table!r}")
    schema = {f["name"]: f for f in rulebook[table]["schema"]}
    if field not in schema:
        raise OntologyFormError(f"{where}: {column} {path!r}: {table} has no field {field!r}")
    if (schema[field].get("type") or "raw") != "raw":
        raise OntologyFormError(f"{where}: {column} {path!r} is {schema[field]['type']}; a setting is a stored field, "
                                f"since a rulebook file holds no computed value (name the stored field it is computed "
                                f"from, with MoreThanFrom when the rule says \"more than\")")
    rows = rulebook[table]["data"]
    if len(rows) != 1:
        raise OntologyFormError(f"{where}: {column} {path!r} reads a setting, and {table} has {len(rows)} rows; "
                                f"a settings table has one row")
    if rows[0].get(field) is None:
        raise OntologyFormError(f"{where}: {column} {path!r}: the row holds no value of {field}")
    return rows[0][field]


def _yes(value) -> bool:
    return value is True


def _from(kind: str, key: str) -> tuple:
    """Where in the rulebook a term came from: a row of ERBTables or ERBFields that said it, or, where no such row
    did, the table or the field itself. ``ontology_owl.to_owl`` writes it as prov:wasDerivedFrom an IRI it mints for
    that row in the ontology's namespace (``<ns>rulebook/ERBFields/People.Age``)."""
    return ("provenance", kind, key)


def _said_where(source: tuple) -> str:
    """A source in words, for an error: ERBFields People.Age, the field People.Age."""
    _, kind, key = source
    return f"{kind} {key}" if kind.startswith("ERB") else f"the {kind} {key}"


class _Declarations:
    def __init__(self, rulebook: dict):
        self.tables, self.fields = {}, {}
        if of.is_table(rulebook.get("ERBTables")):
            for row in rulebook["ERBTables"]["data"]:
                name = row.get("TableName") or row.get("ERBTableId")
                self.tables[name] = row
        if of.is_table(rulebook.get("ERBFields")):
            for row in rulebook["ERBFields"]["data"]:
                self.fields[(row.get("ERBTable"), row.get("FieldName"))] = row
        # ERBFields.Include: with the column, a field is conceptual (in the ontology) only when its row says TRUE.
        self.includes = of.is_table(rulebook.get("ERBFields")) and any(
            f.get("name") == "Include" for f in rulebook["ERBFields"]["schema"])

    def table(self, name: str, key: str):
        value = self.tables.get(name, {}).get(key)
        return None if value == "" else value

    def field(self, table: str, field: str, key: str):
        value = self.fields.get((table, field), {}).get(key)
        return None if value == "" else value

    def role(self, table: str, field: str):
        """The field's OntologyRole; "none" for a field the rulebook does not include (see ``Include``)."""
        if self.includes and self.fields.get((table, field), {}).get("Include") is not True:
            return "none"
        return self.field(table, field, "OntologyRole")


def build(rulebook: dict, template: dict | None = None) -> tuple:
    """(the ontology-form rulebook, further triples) for a rulebook read as a domain model.

    Further triples are (subject, predicate, object) in Turtle terms, with ``{Name}`` standing for the term of
    a class or property of this ontology (``ontology_owl.to_owl`` resolves them)."""
    template = template if template is not None else of.load_template()
    said = _Declarations(rulebook)
    model = {name: of._model_schema(template, name, with_carriers=True) for name in of.MODEL_TABLES}
    graph_id = "rulebook"
    graph = of._stored_row(model["Graphs"], template["Graphs"]["data"][0])
    graph.update({"GraphId": graph_id, "Label": rulebook.get("Name") if isinstance(rulebook.get("Name"), str) else "Rulebook",
                  "Description": rulebook.get("Description")})
    model["Graphs"]["data"].append(graph)
    for name in ("Rules", "FiringKinds"):
        model[name]["data"] = [of._stored_row(template[name], r) for r in template[name]["data"]]

    tables = [(name, t) for name, t in rulebook.items() if of.is_table(t)]
    unique_names = _unique_names(rulebook)
    roles = {}
    for name, table in tables:
        role = said.table(name, "OntologyRole")
        if name == of.META_TABLE or name.startswith("ERB") or name in ("Vocabularies", "VocabularyLinks"):
            role = "none"       # the ontology's bookkeeping and its links to other vocabularies, not the domain
        elif role is None:
            role = "class"
        if role not in ROLES_OF_TABLES:
            raise OntologyFormError(f"ERBTables {name}: OntologyRole {role!r} is not one of {', '.join(ROLES_OF_TABLES)}")
        if said.table(name, "RowsAreDistinct") is True and role not in ("class", "individuals"):
            raise OntologyFormError(f"ERBTables {name}: RowsAreDistinct says its rows are distinct individuals, and a {role} "
                                    f"table's rows are not individuals (only a class or an individuals table's are)")
        roles[name] = role

    things, properties, axioms, statements, extra = [], {}, [], [], []
    through_of = {}             # a chain's head -> the class it goes through (ChainThrough)
    from_of = {}                # a chain's head -> the class it is from (ChainFrom)
    definitions, derived_fields = [], []     # (table, field, class, source); (table, field, property, source, class)
    # How this ontology holds each table and field, for the formulas' rules (formulas.read), and its derived fields.
    holds = {"classes": {}, "rows": {}, "fields": {}, "keys": {}, "junctions": {}, "unreadable": {}}
    formula_fields = []
    thing_ids, sort = {}, [0]

    def next_sort() -> int:
        sort[0] += 1
        return sort[0]

    listed_only = {}        # a class only named so far (as a superclass, a disjoint class, a domain...): its provenance's place in extra

    def add_class(cid: str, source: str, listed: bool = False):
        """``listed``: the row only NAMES the class (SubClassOf, DisjointClasses, a domain, a range); the row that
        declares it (its type field, its table) is where it came from, whichever is read first. A class that no row
        declares is derived from the first row that named it."""
        if cid not in thing_ids:
            thing_ids[cid] = "class"
            things.append({"ThingId": cid, "Label": cid, "Kind": "class", "SortOrder": None, "Portrait": None,
                           "Description": None, "Carry": None})
            if listed:
                listed_only[cid] = len(extra)
            extra.append((f"{{{cid}}}", "prov:wasDerivedFrom", source))
        elif not listed and cid in listed_only:
            extra[listed_only.pop(cid)] = (f"{{{cid}}}", "prov:wasDerivedFrom", source)
        elif thing_ids[cid] != "class":
            raise OntologyFormError(f"{cid} is both an individual and a class")

    def broader(cid: str, sup: str):
        """A class's broader class: Things.SubClassOf (the subclass rule reads it); a second one is an axiom as it is."""
        row = next(t for t in things if t["ThingId"] == cid)
        if row.get("SubClassOf") in (None, sup):
            row["SubClassOf"] = sup
        else:
            extra.append((f"{{{cid}}}", "rdfs:subClassOf", f"{{{sup}}}"))

    def add_property(pid: str, kind: str, source: str, **values):
        if pid in properties:
            p = properties[pid]
            for k, v in values.items():
                if v not in (None, False) and p.get(k) not in (None, False) and p.get(k) != v:
                    raise OntologyFormError(f"The property {pid} is said to have {k} {p[k]!r} and {v!r}")
                if v not in (None, False):
                    p[k] = v
            return p
        properties[pid] = {"PropertyId": pid, "Label": _words(pid), "PropertyKind": kind, "Datatype": None,
                           "IsUserAddable": True, "HasOneCurrentValue": False, "IsSymmetric": False,
                           "IsTransitive": False, "DomainClass": None, "RangeClass": None, "SortOrder": None,
                           "ValueNodeLabel": None, "CurrentValueWording": None, "InputName": None,
                           "RecordKind": None, "RecordOrder": None, "Description": None, "FieldType": None,
                           "Formula": None, "Carry": None}
        properties[pid].update({k: v for k, v in values.items() if v is not None})
        extra.append((f"{{{pid}}}", "prov:wasDerivedFrom", source))
        return properties[pid]

    def state(subject, pid, obj, value):
        seq = next_sort()
        statements.append({"StatementId": of.statement_id(subject, pid, obj, value), "Graph": graph_id,
                           "Subject": subject, "Property": pid, "ObjectThing": obj,
                           "ObjectValue": None if obj is not None else value, "IsListed": True, "IsBuiltIn": True,
                           "IsDetail": False, "IsStated": True, "ActivationSeq": seq, "SortOrder": seq})

    add_property(TYPE_PROPERTY, "type", None, IsUserAddable=True)
    extra.pop()     # the class membership is rdf:type itself, which no annotation is about

    def key_of(name: str, table: dict) -> str:
        if not table["schema"]:
            raise OntologyFormError(f"Table {name} has no fields")
        return table["schema"][0]["name"]

    def axioms_of(pid: str, getter, source: str):
        if getter("IsSymmetric") is True:
            properties[pid]["IsSymmetric"] = True
        if getter("IsTransitive") is True:
            properties[pid]["IsTransitive"] = True
        for flag, kind in of.CHARACTERISTIC_AXIOMS.items():
            if getter(flag) is True:
                if properties[pid]["PropertyKind"] != "object":
                    raise OntologyFormError(f"{_said_where(source)}: {flag} is said of {pid}, which holds values; only a "
                                            f"property that links two things can be {kind}")
                axioms.append((kind, pid, None, None))
        if getter("IsFunctional") is True:
            properties[pid]["HasOneCurrentValue"] = True
        elif getter("IsFunctional") is False:
            properties[pid]["HasOneCurrentValue"] = False
        for k in ("DomainClass", "RangeClass"):
            if getter(k):
                add_class(getter(k), source, listed=True)
                properties[pid][k] = getter(k)
        for broader in _list(getter("SubPropertyOf")):
            axioms.append(("subproperty", pid, broader, None))
        for other in _list(getter("DisjointWith")):
            axioms.append(("disjoint", pid, other, None))
        chain = _list(getter("ChainOf"))
        if chain:
            if len(chain) == 1 and not getter("ChainFrom"):
                raise OntologyFormError(f"{_said_where(source)}: ChainOf names one property and ChainFrom no class; a chain has two "
                                        "links, or one from a class")
            if len(chain) not in (1, 2):
                raise OntologyFormError(f"{_said_where(source)}: ChainOf names {len(chain)} properties; a chain has two links")
            if len(chain) == 1 and getter("ChainThrough"):
                raise OntologyFormError(f"{_said_where(source)}: ChainOf names one property and ChainThrough a class; a chain of "
                                        "one link has nothing between two links to go through")
            axioms.append(("chain", pid, chain[0], chain[1] if len(chain) == 2 else None))
            if getter("ChainThrough"):
                add_class(getter("ChainThrough"), source, listed=True)
                through_of[pid] = getter("ChainThrough")
            if getter("ChainFrom"):
                add_class(getter("ChainFrom"), source, listed=True)
                from_of[pid] = getter("ChainFrom")
        elif getter("ChainFrom") or getter("ChainThrough"):
            raise OntologyFormError(f"{_said_where(source)}: ChainFrom or ChainThrough names a class, and {pid} is no chain (ChainOf)")
        inverse = getter("InverseOf") or getter("InverseLabel")
        if inverse:
            axioms.append(("inverse", pid, inverse, None))
            axioms.append(("inverse", inverse, pid, None))

    # Pass 1: the individuals of class and individuals tables, so a link can point forward.
    individual_tables = [(n, t) for n, t in tables if roles[n] in ("class", "individuals")]
    for name, table in individual_tables:
        table_source = _from("ERBTables", name) if name in said.tables else _from("table", name)
        if roles[name] == "class":
            add_class(said.table(name, "OntologyLabel") or name, table_source)
            for sup in _list(said.table(name, "SubClassOf")):
                add_class(sup, table_source, listed=True)
                broader(said.table(name, "OntologyLabel") or name, sup)
            for other in _list(said.table(name, "DisjointClasses")):
                add_class(other, table_source, listed=True)
                extra.append((f"{{{said.table(name, 'OntologyLabel') or name}}}", "owl:disjointWith", f"{{{other}}}"))
        key = key_of(name, table)
        if said.table(name, "RowsAreDistinct") is True and len(table["data"]) > 1 and not unique_names:
            # owl:AllDifferent: OWL does not assume that two names are two things; the rulebook says its rows are.
            extra.append(("#alldifferent", [row.get(key) for row in table["data"]], _from("ERBTables", name)))
        for row in table["data"]:
            tid = row.get(key)
            if not isinstance(tid, str) or not tid:
                raise OntologyFormError(f"Table {name}: a row has no {key}")
            if tid in thing_ids:
                raise OntologyFormError(f"{tid} is a row of two tables, or a row and a class")
            thing_ids[tid] = "individual"
            things.append({"ThingId": tid, "Label": tid, "Kind": "individual", "SortOrder": None,
                           "Portrait": None, "Description": None, "Carry": None})

    if unique_names:
        # Every name is a different thing: one owl:AllDifferent of every individual (each table's is implied).
        everyone = [t["ThingId"] for t in things if t["Kind"] == "individual"]
        if len(everyone) > 1:
            extra.append(("#alldifferent", everyone, None))

    def target(value, where: str):
        if value in (None, ""):
            return None
        if value not in thing_ids or thing_ids[value] != "individual":
            raise OntologyFormError(f"{where} names {value!r}, which is no individual of the rulebook")
        return value

    # Pass 2: what each table says.
    by_id = {t["ThingId"]: t for t in things}
    closures = {}       # an individual -> the properties whose stated values are all it has
    for name, table in tables:
        role, schema = roles[name], table["schema"]
        fields = {f["name"]: f for f in schema}
        label = said.table(name, "OntologyLabel")
        get_t = lambda k, n=name: said.table(n, k)  # noqa: E731
        if role == "none":
            holds["unreadable"][name] = "the table is left out of the ontology"
        if role in ("class", "individuals"):
            key = key_of(name, table)
            class_id = (label or name) if role == "class" else None
            holds["keys"][name] = key
            if role == "class":
                holds["classes"][name] = class_id
            else:
                holds["rows"][name] = [row[key] for row in table["data"]]
            for field in schema[1:]:
                fname, ftype = field["name"], field.get("type")
                frole = said.role(name, fname)
                derived = ftype not in of.STATED_TYPES
                if frole is None:
                    frole = "property"      # a stated field is a property; a derived one too, read by its formula
                if frole not in ROLES_OF_FIELDS:
                    raise OntologyFormError(f"ERBFields {name}.{fname}: OntologyRole {frole!r} is not one of {', '.join(ROLES_OF_FIELDS)}")
                if frole == "none":
                    holds["unreadable"][f"{name}.{fname}"] = "the field is left out of the ontology"
                    continue
                source = _from("ERBFields", f"{name}.{fname}") if (name, fname) in said.fields else _from("field", f"{name}.{fname}")
                value_formula = said.field(name, fname, "ValueFormula")
                if value_formula is not None:
                    # A derived value of the ontology (ValueFormula: its formula in the ontology's own names): a property
                    # that holds values and states none, its formula carried as the ontology form carries it
                    # (Properties.ValueFormula, erb:valueFormula). The column's own formula is the tables' computation of
                    # it (reasoning.derive), not a second statement of what it is.
                    if frole != "property":
                        raise OntologyFormError(f"ERBFields {name}.{fname} has a ValueFormula and the role {frole}: a derived value is a property")
                    pid = said.field(name, fname, "OntologyLabel") or f"{name}.{fname}"
                    holds["fields"][f"{name}.{fname}"] = pid
                    add_property(pid, "datatype", source, Datatype=of.to_xsd(field.get("datatype")), DomainClass=class_id,
                                 HasOneCurrentValue=True, ValueFormula=str(value_formula))
                    axioms_of(pid, lambda k, t=name, f=fname: said.field(t, f, k), source)
                    continue
                if frole == "closure":
                    # A closure: TRUE states that the values stated of the row's individual for the property (OntologyLabel)
                    # are all it has. The ontology form holds it on the individual (Things.ClosedProperties), and its OWL
                    # types the individual "the property only to these".
                    closed_property = said.field(name, fname, "OntologyLabel")
                    if not closed_property:
                        raise OntologyFormError(f"{_said_where(source)} is a closure and names no property (OntologyLabel)")
                    holds["unreadable"][f"{name}.{fname}"] = f"it states that the {closed_property} facts stated of the row are all it has (a closure), not a value"
                    for row in table["data"]:
                        if row.get(fname) is True:
                            closures.setdefault(row[key], []).append(closed_property)
                    continue
                if frole == "label":
                    holds["fields"][f"{name}.{fname}"] = "label"
                    # The label is this field's text; where it is blank, the individual has no label.
                    for row in table["data"]:
                        by_id[row[key]]["Label"] = row[fname] if isinstance(row.get(fname), str) and row[fname] else None
                    continue
                if frole == "seeAlso":
                    holds["unreadable"][f"{name}.{fname}"] = "it is a page about the row (rdfs:seeAlso), not a value"
                    # A page about the individual (rdfs:seeAlso): the field's own text, or, for a link, the
                    # ValueField of the row it names.
                    value_field = said.field(name, fname, "ValueField")
                    linked = field.get("RelatedTo") or field.get("formula")
                    rows_of = {}
                    if ftype == "relationship":
                        if not value_field or not of.is_table(rulebook.get(linked)):
                            raise OntologyFormError(f"ERBFields {name}.{fname} is a seeAlso link and names no ValueField of {linked!r}")
                        lkey = rulebook[linked]["schema"][0]["name"]
                        rows_of = {r.get(lkey): r for r in rulebook[linked]["data"]}
                    for row in table["data"]:
                        page = rows_of.get(row.get(fname), {}).get(value_field) if ftype == "relationship" else row.get(fname)
                        if isinstance(page, str) and page:
                            extra.append((f"{{{row[key]}}}", "rdfs:seeAlso", f"<{page}>"))
                    continue
                if derived and frole in ("label", "seeAlso"):
                    raise OntologyFormError(f"{_said_where(source)}: a {ftype} field is computed, so it cannot be the "
                                            f"individual's {frole}; the rulebook states those")
                if derived and frole == "type":
                    # A computed yes/no field: its class is DEFINED (owl:equivalentClass), membership is concluded and
                    # never stated, and the formula is its closed-world reading.
                    cls = said.field(name, fname, "TypeOf")
                    if not cls:
                        raise OntologyFormError(f"{_said_where(source)} is a type field and names no class (TypeOf)")
                    add_class(cls, source)
                    for sup in _list(said.field(name, fname, "SubClassOf")):
                        add_class(sup, source, listed=True)
                        broader(cls, sup)
                    definitions.append((name, fname, cls, source))
                    pid = said.field(name, fname, "OntologyLabel") or f"{name}_{fname}"
                    derived_fields.append((name, field, pid, source, cls))
                    holds["fields"][f"{name}.{fname}"] = pid
                    continue
                if derived:
                    pid = said.field(name, fname, "OntologyLabel") or f"{name}_{fname}"
                    derived_fields.append((name, field, pid, source, None))
                    holds["fields"][f"{name}.{fname}"] = pid
                    continue
                if frole == "type":
                    holds["unreadable"][f"{name}.{fname}"] = f"it is held as class membership (rdf:type), not a value"
                    cls = said.field(name, fname, "TypeOf")
                    if not cls:
                        raise OntologyFormError(f"ERBFields {name}.{fname} is a type field and names no class (TypeOf)")
                    add_class(cls, source)
                    for sup in _list(said.field(name, fname, "SubClassOf")):
                        add_class(sup, source, listed=True)
                        broader(cls, sup)
                    for other in _list(said.field(name, fname, "DisjointClasses")):
                        add_class(other, source, listed=True)
                        extra.append((f"{{{cls}}}", "owl:disjointWith", f"{{{other}}}"))
                    if said.field(name, fname, "RowsAreDistinct") is True and not unique_names:
                        members = [row[key] for row in table["data"] if row.get(fname) is True]
                        if len(members) > 1:
                            extra.append(("#alldifferent", members, source))
                    for row in table["data"]:
                        if row.get(fname) is True:
                            state(row[key], TYPE_PROPERTY, cls, None)
                    continue
                pid = said.field(name, fname, "OntologyLabel") or f"{name}.{fname}"
                holds["fields"][f"{name}.{fname}"] = pid
                related = field.get("RelatedTo") or (field.get("formula") if ftype == "relationship" else None)
                if ftype == "relationship" and related in roles and roles[related] in ("class", "individuals"):
                    rng = (said.table(related, "OntologyLabel") or related) if roles[related] == "class" else None
                    add_property(pid, "object", source, RangeClass=rng, DomainClass=class_id,
                                 HasOneCurrentValue=of.one_value(field))
                    for row in table["data"]:
                        obj = target(row.get(fname), f"{name} {row[key]} {fname}")
                        if obj is not None:
                            state(row[key], pid, obj, None)
                elif ftype == "relationship":
                    holds["unreadable"][f"{name}.{fname}"] = "it links to a table left out of the ontology"
                    continue        # a link to machinery says nothing about the domain
                else:
                    add_property(pid, "datatype", source, Datatype=of.to_xsd(field.get("datatype")),
                                 DomainClass=class_id, HasOneCurrentValue=True,
                                 Carry=of._dumps({"required": True}) if field.get("nullable") is False else None)
                    for row in table["data"]:
                        value = row.get(fname)
                        if value is None or value == "":
                            continue
                        text, carried = of.encode_literal(value, field.get("datatype"))
                        state(row[key], pid, None, text)
                axioms_of(pid, lambda k, t=name, f=fname: said.field(t, f, k), source)
            if role == "class":
                for row in table["data"]:
                    state(row[key], TYPE_PROPERTY, class_id, None)
        elif role in ("relationship", "records", "property"):
            if not label:
                raise OntologyFormError(f"ERBTables {name} is a {role} and names no property (OntologyLabel)")
            source = _from("ERBTables", name)
            if role == "relationship":
                links = [f["name"] for f in schema if f.get("type") == "relationship"
                         and roles.get(f.get("RelatedTo") or f.get("formula")) in ("class", "individuals")]
                subject_field = get_t("SubjectField") or (links[0] if len(links) >= 2 else None)
                object_field = get_t("ObjectField") or (links[1] if len(links) >= 2 else None)
                if subject_field not in fields or object_field not in fields:
                    raise OntologyFormError(f"ERBTables {name}: a relationship needs SubjectField and ObjectField (two links)")
                rng_table = fields[object_field].get("RelatedTo") or fields[object_field].get("formula")
                add_property(label, "object", source)
                inverse = get_t("InverseLabel")
                if inverse:
                    add_property(inverse, "object", source)
                stated_field, inverse_stated = get_t("StatedField"), get_t("InverseStatedField")
                for row in table["data"]:
                    subject = target(row.get(subject_field), f"{name} {subject_field}")
                    obj = target(row.get(object_field), f"{name} {object_field}")
                    if subject is None or obj is None:
                        continue
                    if stated_field is None or row.get(stated_field) is True:
                        state(subject, label, obj, None)
                    if inverse and inverse_stated and row.get(inverse_stated) is True:
                        state(obj, inverse, subject, None)
                del rng_table
                # A formula reads the rows of this table as the property's edges when every row is one: the table
                # is rulebook-to-owl's "table that IS a property" (its first two links its two ends).
                ends = [f["name"] for f in schema if f.get("type") == "relationship"]
                if stated_field is not None or inverse_stated is not None:
                    holds["unreadable"][name] = (f"only the rows its {stated_field or inverse_stated} marks are facts of "
                                                 f"{label}, so a count of its rows is not a count of edges")
                elif ends[:2] != [subject_field, object_field]:
                    holds["unreadable"][name] = (f"its subject and object ({subject_field}, {object_field}) are not its "
                                                 f"first two links, which is how a table that is a property is read")
                else:
                    holds["junctions"][name] = (label, subject_field, object_field)
            elif role == "records":
                holds["unreadable"][name] = f"its rows are records of {label} over time, not individuals"
                subject_field, value_field = get_t("SubjectField"), get_t("ValueField")
                in_effect = get_t("InEffectField")
                if subject_field not in fields or value_field not in fields:
                    raise OntologyFormError(f"ERBTables {name}: a records table needs SubjectField and ValueField")
                # One value in effect is the page's policy over a record of values, not an axiom: it is checked
                # (SHACL sh:maxCount 1), and OWL is not told the property is functional (RecordKind says so).
                add_property(label, "datatype", source, Datatype=of.to_xsd(fields[value_field].get("datatype")),
                             HasOneCurrentValue=True, RecordKind=name)
                stated_field = get_t("StatedField")
                current_by = get_t("CurrentBy")
                if current_by is not None and current_by not in fields:
                    raise OntologyFormError(f"ERBTables {name}: CurrentBy names {current_by}, which is not a field of {name}")
                stated_rows = [row for row in table["data"] if stated_field is None or row.get(stated_field) is True]
                latest = {}
                if current_by is not None:
                    for row in stated_rows:
                        order = row.get(current_by)
                        if order is None or order == "":
                            raise OntologyFormError(f"{name}: a stated record has no {current_by}, so which one is current is not known")
                        who = row.get(subject_field)
                        latest[who] = order if who not in latest else max(latest[who], order)
                for row in stated_rows:
                    if current_by is not None and row.get(current_by) != latest[row.get(subject_field)]:
                        continue
                    if in_effect is not None:
                        if in_effect not in row:
                            raise OntologyFormError(
                                f"{name}: its rows carry no {in_effect} value: build the rulebook first "
                                f"(its computed values say which records are in effect)")
                        if row[in_effect] is not True:
                            continue
                    subject = target(row.get(subject_field), f"{name} {subject_field}")
                    value = row.get(value_field)
                    if subject is None or value in (None, ""):
                        continue
                    text, _ = of.encode_literal(value, fields[value_field].get("datatype"))
                    state(subject, label, None, text)
            else:
                add_property(label, "object", source, IsUserAddable=False)
                if get_t("InverseLabel"):
                    # A property nobody states still has the inverse its row names (a chain's head read backwards).
                    add_property(get_t("InverseLabel"), "object", source)
                holds["unreadable"][name] = "its rows are derived, never stated"
            axioms_of(label, get_t, source)
            for field in schema:
                if field.get("type") not in of.STATED_TYPES and said.role(name, field["name"]) != "none":
                    # The rows are facts of the property, not individuals: nothing holds a value per row.
                    formula_fields.append({"table": name, "field": field["name"], "formula": field.get("formula"),
                                           "type": field.get("type"), "of_facts": label})

    # Derived fields: each is a property the closed world computes (formulas.py reads it), or, for a computed type
    # field, the value its defined class is concluded from.
    for table, field, pid, source, defines in derived_fields:
        datatype = of.to_xsd(field.get("datatype")) if field.get("type") != "relationship" else None
        if pid in properties:
            raise OntologyFormError(f"{_said_where(source)}: the property {pid} is already said by another field")
        related = field.get("RelatedTo")
        kind = "object" if field.get("type") == "relationship" or (related and roles.get(related) in ("class", "individuals")) else "datatype"
        domain = said.field(table, field["name"], "DomainClass") or \
            ((said.table(table, "OntologyLabel") or table) if roles[table] == "class" else None)
        if domain is not None:
            add_class(domain, source, listed=True)
        add_property(pid, kind, source, Datatype=None if kind == "object" else datatype, DomainClass=domain,
                     HasOneCurrentValue=False)
        formula_fields.append({"table": table, "field": field["name"], "property": pid, "formula": field.get("formula"),
                               "type": field.get("type"), "datatype": field.get("datatype"), "defines": defines})
    for table, fname, cls, source in definitions:
        extra.append(("#defined", _definition(rulebook, said, table, fname, cls, source, properties, thing_ids, target), None))
    if formula_fields:
        extra.append(("#formulas", {"names": holds, "derived": formula_fields}, None))

    # Ontology-only axioms.
    if of.is_table(rulebook.get("ERBOntologyAxioms")):
        for row in rulebook["ERBOntologyAxioms"]["data"]:
            if row.get("Turtle"):
                extra.append(("#turtle", row["Turtle"], None))     # an axiom with blank nodes, written as it is
                continue
            subject, predicate, obj = row.get("Subject"), row.get("Predicate"), row.get("Object")
            if not subject or not predicate or obj in (None, ""):
                raise OntologyFormError(f"ERBOntologyAxioms {row.get('ERBOntologyAxiomId')}: Subject, Predicate and Object are needed")
            if row.get("ObjectIsLiteral") is True:
                obj = ("literal", str(obj), row.get("Datatype"), row.get("Language"))
            extra.append((subject, predicate, obj))

    # rdfs:label as said: an RdfsLabel column (InverseRdfsLabel for a relationship's inverse) holds the label, and
    # an empty one says the term has none. Without the column a class is labelled with its name and a property in
    # words (isParentOf: "is parent of").
    said_labels = {}
    for name, row in said.tables.items():
        target = row.get("OntologyLabel") or name
        if "RdfsLabel" in row and row["RdfsLabel"] is not None:
            said_labels[target] = row["RdfsLabel"]
        if "InverseRdfsLabel" in row and row["InverseRdfsLabel"] is not None and row.get("InverseLabel"):
            said_labels[row["InverseLabel"]] = row["InverseRdfsLabel"]
    for (tname, fname), row in said.fields.items():
        target = row.get("TypeOf") if row.get("OntologyRole") == "type" else (row.get("OntologyLabel") or f"{tname}.{fname}")
        if "RdfsLabel" in row and row["RdfsLabel"] is not None and target:
            said_labels[target] = row["RdfsLabel"]
    for t in things:
        if t["Kind"] == "class" and t["ThingId"] in said_labels:
            t["Label"] = said_labels[t["ThingId"]] or None
    for pid, p in properties.items():
        if pid in said_labels:
            p["Label"] = said_labels[pid] or None

    # The axioms, as PropertyAxioms rows; each names properties that exist.
    if through_of and "Through" not in {f["name"] for f in model["PropertyAxioms"]["schema"]}:
        # (a chain through a class: the column is there only when some chain goes through one, so every other model is as it was)
        model["PropertyAxioms"]["schema"].append({"name": "Through", "datatype": "string", "type": "raw", "nullable": True,
                                                  "Description": "Of a chain: the class it goes through. The chain holds only where "
                                                                 "the individual between its two links is a member of this class."})
    if from_of and "From" not in {f["name"] for f in model["PropertyAxioms"]["schema"]}:
        # (a chain from a class: the column is there only when some chain is from one, so every other model is as it was)
        model["PropertyAxioms"]["schema"].append({"name": "From", "datatype": "string", "type": "raw", "nullable": True,
                                                  "Description": "Of a chain: the class it is from. The chain holds only where "
                                                                 "the individual it begins at is a member of this class; with it, "
                                                                 "a chain may be one link (Second blank)."})
    seen = set()
    for kind, pid, first, second in axioms:
        for named in (pid, first, second):
            if named is not None and named not in properties:
                raise OntologyFormError(f"An axiom ({kind} of {pid}) names {named!r}, which is no property of the ontology")
        # The ids the ontology form gives its axioms (inverse:P, chain:P, subproperty:P~Q, disjoint:P~Q).
        aid = f"{kind}:{pid}" + (f"~{first}" if kind in ("subproperty", "disjoint") else "")
        if aid in seen:
            continue
        seen.add(aid)
        model["PropertyAxioms"]["data"].append({"PropertyAxiomId": aid, "Kind": kind, "Property": pid,
                                                "First": first, "Second": second,
                                                **({"Through": through_of[pid]} if kind == "chain" and pid in through_of else {}),
                                                **({"From": from_of[pid]} if kind == "chain" and pid in from_of else {})})

    order = 0
    for t in things:
        order += 1
        t["SortOrder"] = order
    for p in properties.values():
        order += 1
        p["SortOrder"] = order
    if closures:
        # A closure, as an ontology-form rulebook holds it (Things.ClosedProperties): only when one is said.
        for individual, closed in closures.items():
            for pid in closed:
                if pid not in properties or properties[pid].get("PropertyKind") != "object":
                    raise OntologyFormError(f"A closure is stated of {individual} for {pid!r}, which is no property that links two things")
            by_id[individual][CLOSED] = ", ".join(sorted(closed))
        if CLOSED not in {f["name"] for f in model["Things"]["schema"]}:
            model["Things"]["schema"].append({"name": CLOSED, "datatype": "string", "type": "raw", "nullable": True,
                                              "Description": "An individual: the properties (comma-separated) whose facts stated of it are all it has."})
    model["Things"]["data"] = [of._stored_row(model["Things"], t) for t in things]
    if any(p.get("ValueFormula") for p in properties.values()) and \
            "ValueFormula" not in {f["name"] for f in model["Properties"]["schema"]}:
        # A derived value's formula, as an ontology-form rulebook holds it (Properties.ValueFormula): only when one is said.
        model["Properties"]["schema"].append({"name": "ValueFormula", "datatype": "string", "type": "raw", "nullable": True,
                                              "Description": "A derived value: its formula, in the ontology's own names."})
    model["Properties"]["data"] = [of._stored_row(model["Properties"], p) for p in properties.values()]
    model["Statements"]["data"] = [of._stored_row(model["Statements"], s) for s in statements]

    out = {"$schema": template.get("$schema"), "Name": graph["Label"],
           "Description": "This rulebook read as a domain model, in the ontology form (rulebook-to-ontology, "
                          "domain_ontology.py): what each table and field is comes from its structure and from "
                          "the rulebook's ERBTables and ERBFields rows."}
    if of.is_table(rulebook.get(of.META_TABLE)):
        out[of.META_TABLE] = rulebook[of.META_TABLE]
    for name in of.MODEL_TABLES:
        out[name] = model[name]
    for name in ("Vocabularies", "VocabularyLinks"):
        if of.is_table(rulebook.get(name)):
            out[name] = rulebook[name]
    return out, extra
