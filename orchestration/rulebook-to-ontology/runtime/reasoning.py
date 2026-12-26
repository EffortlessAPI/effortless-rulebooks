"""The rules an ontology's axioms state, written as the formulas of the rulebook that holds it.

``ontology-to-rulebook`` writes an ontology as ordinary tables (``Individuals``, a relationship table per object
property) and says each axiom in a row of ``ERBTables`` / ``ERBFields``. Every field it writes is stored: the tables
hold what was stated and conclude nothing. ``add`` gives the same rulebook the fields that conclude, one axiom at a
time, so that the rulebook's own engines (Postgres views, TypeScript, Python, a workbook) reach what a reasoner
reaches from the same axioms. Nothing is said twice: an axiom is its row, and a formula here is what that row means.

What an axiom becomes
---------------------

**Every fact of a property is one row of the property's own table, with one yes/no field that says it holds**
(``<Property>Holds``; an inverse is the same row read backwards, ``<Inverse>HoldsReversed``). ``ERBFactSources`` names
that table and field for each property and class, so whoever lists the facts that hold (a page, a test against a
reasoner) reads those rows and names no table of its own.

One-premise rules are worked out here, from the axioms alone, before any data is read. From a fact ``P(a, b)``:

  inverse      ``Q(b, a)`` for the inverse ``Q`` of ``P``                       switch ``InverseIsOn``
  symmetric    ``P(b, a)``                                                   switch ``SymmetricIsOn``
  subproperty  ``M(a, b)`` for each ``M`` that ``P`` is a subproperty of        switch ``SubpropertyIsOn``

These compose (the inverse of a subproperty's fact, read backwards by a symmetric one), and what composes is a finite
walk over the properties, so every property a stated row makes true is known when the rulebook is written: the row
carries a field for each, whose formula is the row's own stated flags and the switches on the way. A property's own
table then gathers them: it has a row for each pair of ends that a row of another table names (written with the data;
formulas decide which hold), and its ``Holds`` is "stated here, or made true by a row elsewhere", a count per source.

  chain        ``P`` from ``Q`` then ``R``: a table ``<P>Paths`` of every pair of rows that meet (a ``Q`` fact ending where
               an ``R`` fact begins); a path holds when both rows do, and ``P``'s table gathers the paths.
               Switch ``ChainIsOn``. A chain THROUGH a class (``ChainThrough``; OWL's rolification, the middle link the
               class's own property of being itself, owl:hasSelf) holds only where the individual between its two links is
               a member of the class: the path also reads that (``MiddleIs<Class>``). Max is riding the Comet while his turn
               on it is a turn on the ride: has turn, then is a turn on, through RidingTurn. A class whose membership
               reads the chain's own head is refused by name.
               A chain FROM a class (``ChainFrom``; rolification of the chain's start, ``( CSelf Q R )``) holds only
               where the individual it begins at is a member of the class: the path reads that too (``StartIs<Class>``).
               With a From, a chain may be ONE link (``ChainOf`` naming one property): ``P`` from ``Q``, from C, is
               ``Q(a, b)`` where a is a C, a table ``<P>Paths`` of one row per ``Q`` row. A chain whose head is its
               own second link (lives at: makes a home with, then lives at, from HasNoHomeStated) runs over its steps
               with each step of the other link holding only from a member. Refused by name: a one-link chain with no
               From, a From on a chain whose head is its own first link, a class whose membership reads the head.
  transitive   ``P`` over any number of links: the property's table holds a row for every pair a path can join (the
               closure of every link that could hold directly: stated here, or named by a row of another table), its
               direct links are ``HoldsDirectly``, and the rulebook's own ``closure`` field closes over them, to any
               depth. Switch ``TransitiveIsOn``. A pair no path can join never holds, whatever is switched on, so it
               has no row: the rows grow with what can hold, not with the square of the world.
  domain, range  whoever a fact of the property is said of (or links to) is of the class: a count on ``Individuals``.
               Switch ``DomainRangeIsOn``.
  subclass     a member of a class is a member of each class it is a kind of. Switch ``SubclassIsOn``.

  a defined class  ``owl:equivalentClass`` of named classes and at most one restriction (a value, some value of a
               class, a least number of a class): ``Is<Class>ByDefinition``, read from the Turtle the definition is kept
               as. A count is written only when the individuals are declared distinct: OWL does not assume two names
               are two things.
  a comparison  a definition handed in as a row may also compare two values (``CompareValue``, ``CompareOp``,
               ``CompareToValue``): a member has ``OnProperty`` to some y such that the member's own value of
               ``CompareValue`` is <, <=, > or >= y's value of ``CompareToValue`` (too short to ride: riding a ride whose
               minHeight is more than one's heightCm). It is a yes/no field on the property's rows
               (``<Class>Comparison``, over a lookup of each end's value) that the count reads. A blank value on either
               end never compares: an unknown height is not too short. OWL 2 cannot compare two individuals' values, so
               such a definition is never written as OWL; it stays a row.
  a complement  a definition handed in as a row may also say the classes a member must NOT be of (``NotIn``, a list):
               on the ride is still riding and none of too short, too tall, no start time. Each of those is read as the
               rules conclude it here, over the facts in hand, and a member is one of whom none of them is concluded: a
               closed-world reading (an open world concludes nothing from a membership that is not said), so ``NotIn``
               is written with ``IsClosedWorld``, it is never written as OWL, and it needs something a member IS
               (``IntersectionOf`` or ``OnProperty``): a class of everything that is not of some classes is no class.
  a union      a definition handed in as a row may say the classes a member is of AT LEAST ONE of (``UnionOf``, a list:
               a vegetarian topping is a cheese topping or a vegetable topping; owl:unionOf). A member is whoever is
               concluded to be of one of them.
  only         ``AllValuesFrom`` with ``OnProperty``: every value the member has of the property is of the class
               (owl:allValuesFrom: a vegetarian pizza has only vegetarian toppings). In an open world that is concluded
               of an individual only when its values of the property are CLOSED: somebody stated that the values stated
               are all there are (a closure, below). Then a member is one whose every value that holds is concluded to be
               of the class; one with no value at all is a member too, as in OWL.
  a closure    a statement about ONE individual and ONE property: the values stated of it are all it has
               (``Individuals.<Property>IsClosed``, stored; in OWL the individual is typed ``p only {v1, v2}``, the
               values stated). A value of a closed property that holds and that nobody stated is a contradiction
               (``<Property>BreaksClosure``, a check of kind ``closure``), as it is to a reasoner told the names are
               different things.
  not (open world)  ``NotIn`` WITHOUT ``IsClosedWorld`` is OWL's complement (owl:complementOf): a member is one PROVEN
               not to be of the class, never one of whom membership is merely not known. What proves it
               (``NotIs<Class>``): being of a class that is disjoint with it or with a class it is a kind of; for a
               defined class, failing its definition for certain: proven not of a class of its intersection, proven
               of none of its union, having a value proven not of the class every value must be of (only), or, for
               "some value of a class", every value proven not of it AND the property closed. A non-vegetarian pizza
               is a pizza with a topping that is a meat, where meat is disjoint with every vegetarian topping.

A class that can have no member (a kind of two classes that are disjoint, or defined as both) is listed in
``ERBClassChecks`` (kind ``unsatisfiable``) with a yes/no field of the one Reasoning row and counted there
(``CountOfUnsatisfiableClasses``): the ontology is still consistent, as a reasoner says, until something is stated to be one.
The same table names, for each class some complement reads, the field that says who is PROVEN not to be one (kind
``proven-not``): what an open world keeps apart from "not known to be one".

A fact that holds and that nobody stated is a conclusion (``<Property>IsConcluded``, ``Is<Class>Concluded``). What must
not hold is a check, and ``ERBCheckSources`` says where each is reported: two disjoint properties between the same two
individuals, or two disjoint classes of one (switch ``DisjointIsOn``); an irreflexive property of a thing and itself;
an asymmetric one both ways. The one row of ``Reasoning`` holds the switches, all TRUE as written (a rule switched off
concludes nothing, and what it was concluding is seen by switching it), and the totals: ``CountOfStatedFacts``,
``CountOfConclusions``, ``CountOfContradictions``, ``CountOfViolations``, ``IsConsistent``. Every row has a ``Name``
in words.

What is refused, and what is listed
-----------------------------------

A chain whose head is one of its own two links (located in, then part of, gives located in) is a closure too: a table
``<P>Steps`` of the direct links of ``P`` and the links of the other property, and the rulebook's ``closure`` over it.
Any other recursion (a chain through a second chain, a symmetric head that extends itself, classes defined through
each other) is refused by name: the fields of a rulebook form a DAG, and only ``closure`` reaches a fixpoint. What the ontology says that no formula here
reads (a restriction kept as Turtle, a functional property's sameness) is listed in ``ERBReasoningGaps``, one row
each: never dropped in silence, never claimed.

``self_links=False`` is the rule of the explainer this began with: no rule concludes that a thing is linked to itself.
OWL does conclude such links; the default follows OWL. ``property_switches=True`` gives the one Reasoning row a
switch for each property as well (``<Property>IsIn``): switched off, the property's facts are not in effect, nothing
concludes it and nothing follows from it, which is what a reasoner concludes from the ontology without that property.
It gives one for each class too (``<Class>ClassIsIn``): switched off, nobody is of the class, stated or concluded, and
nothing follows from being one (a class it is a kind of, a definition that reads it): the ontology without that class.
"""
from __future__ import annotations

import copy
import re
from collections import defaultdict

WORLD, WORLD_KEY, WORLD_ID = "Reasoning", "ReasoningId", "world"
INDIVIDUALS, INDIVIDUAL_KEY = "Individuals", "IndividualId"
SOURCES, CHECKS, GAPS = "ERBFactSources", "ERBCheckSources", "ERBReasoningGaps"
SWITCHES = {
    "inverse": ("InverseIsOn", "Inverse: a fact of a property is the fact of its inverse read the other way."),
    "symmetric": ("SymmetricIsOn", "Symmetric: a fact of a symmetric property holds both ways."),
    "subproperty": ("SubpropertyIsOn", "Subproperty: a fact of a property is a fact of each property it is a subproperty of."),
    "chain": ("ChainIsOn", "Property chain: a property follows from one link then another."),
    "transitive": ("TransitiveIsOn", "Transitive: a transitive property holds over any number of its links."),
    "domain": ("DomainRangeIsOn", "Domain and range: what a property is said of, and what it links to, is of the property's classes."),
    "subclass": ("SubclassIsOn", "Subclass: a member of a class is a member of each class it is a kind of."),
    "disjoint": ("DisjointIsOn", "Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction."),
}
# The world's own clock: fields of the one Reasoning row (the same names as on the ontology-form rulebook's one world
# row, Graphs), and WorldNow, the world's now, which every NOW() of a derived value reads. The one line of clock
# arithmetic is WorldNow's formula: an engine's own NOW() is the time outside the world, which whoever runs the engines
# pins to one instant for all of them (FORMULA_NOW, erb.now: the platform's way of handing engines a now).
CLOCK = (
    ("ClockInstant", "datetime", "The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)."),
    ("ClockSetAt", "datetime", "The time outside the world (the engine's NOW()) when the clock was last set."),
    ("ClockIsRunning", "boolean", "Whether the world's clock runs. Stopped, the world's now stays at ClockInstant."),
    ("ClockSpeed", "number", "How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)."),
)
WORLD_NOW = "WorldNow"
WORLD_NOW_FORMULA = ('=IF({{ClockInstant}} <> "", IF(AND({{ClockIsRunning}}, {{ClockSetAt}} <> ""), '
                     'DATEADD({{ClockInstant}}, ROUND(DATETIME_DIFF(NOW(), {{ClockSetAt}}, "seconds") * {{ClockSpeed}}, 0), "seconds"), '
                     '{{ClockInstant}}))')
# A derived value's formula, in the ontology's own names (ERBFields.ValueFormula; Properties.ValueFormula of an ontology-form
# rulebook, erb:valueFormula in its OWL). Every name in it is one of these; anything else is the rulebook dialect as it is.
#   {{p}}              the individual's own value of the value property p (a derived value too)
#   {{link.p}}         the number p of the individual at the other end of link (a link property read its own way; an inverse
#                      by its own name): the one such value, blank when no link or several links of the kind reach one
#   SUM/MIN/MAX({{link.p}})  over every link of the kind that holds and reaches a value (SUM of none is 0, MIN and MAX blank)
#   COUNT({{link}})    how many links of the kind hold
#   SUM/MIN/MAX({{link.p}}, <condition>, ...) and COUNT({{link}}, <condition>, ...): only the links whose far end meets
#                      every condition, each a comparison ``{{link.q}} <op> <here>`` of a value q at the far end (of the same
#                      link) with the individual's own value ({{r}}), the world's now (NOW()) or a number; <op> is <, <=, >, >=
#                      or =. Times are compared with times, numbers with numbers; a blank on either side meets no condition
#                      (the board in force at a turn's check: SUM({{b.minHeight}}, {{b.inForceFrom}} <= {{checkDoneAt}}) -
#                      SUM({{b.minHeight}}, {{b.inForceUntil}} <= {{checkDoneAt}}))
#   NOW()              the world's now (WorldNow), never the time outside it
# The value is blank while any value it reads is blank (an unknown start is no end time), except a SUM or a COUNT, which
# reads the facts in hand.
AGGREGATED = {"SUM": "SUMIFS", "MIN": "MINIFS", "MAX": "MAXIFS"}
_CONDITION = r"\{\{\w+\.\w+\}\}\s*(?:<=|>=|<|>|=)\s*(?:\{\{\w+\}\}|NOW\(\s*\)|-?\d+(?:\.\d+)?)"
REFERENCE = re.compile(r"\b(SUM|MIN|MAX)\(\s*\{\{(\w+)\.(\w+)\}\}((?:\s*,\s*" + _CONDITION + r")*)\s*\)"
                       r"|\bCOUNT\(\s*\{\{(\w+)\}\}((?:\s*,\s*" + _CONDITION + r")*)\s*\)"
                       r"|\{\{(\w+)(?:\.(\w+))?\}\}|\b(NOW|TODAY)\(\s*\)")
# One condition of an aggregation along a link: (link, its far end's value, the comparison, a value here | NOW | a number).
CONDITION = re.compile(r"\{\{(\w+)\.(\w+)\}\}\s*(<=|>=|<|>|=)\s*(?:\{\{(\w+)\}\}|(NOW)\(\s*\)|(-?\d+(?:\.\d+)?))")
# A condition's comparison in a field's name, and between two times: a <op> b is DATETIME_DIFF(b, a) <mirrored op> 0.
CONDITION_WORDS = {"<": "Below", "<=": "AtMost", ">": "Above", ">=": "AtLeast", "=": "Is"}
MIRRORED = {"<": ">", "<=": ">=", ">": "<", ">=": "<=", "=": "="}
# A definition that compares two values: the member's value of CompareValue, CompareOp, the other end's of CompareToValue.
COMPARISON = ("CompareValue", "CompareOp", "CompareToValue")
# A definition that says the classes a member is NOT of (a closed-world complement, with IsClosedWorld): a list of classes.
COMPLEMENT = "NotIn"
# A definition that says the classes a member is of at least one of (owl:unionOf), and the class every value of its
# property is of (owl:allValuesFrom, concluded where the individual's values of the property are closed).
UNION, ONLY = "UnionOf", "AllValuesFrom"
# A closure (the values stated of one individual's property are all it has): the role of its field of Individuals in
# ERBFields (OntologyLabel names the property), and the column of an ontology-form rulebook's Things that states it.
CLOSURE_ROLE, CLOSED = "closure", "ClosedProperties"
CLASS_CHECKS = "ERBClassChecks"
COMPARE_OPS = ("<", "<=", ">", ">=")
COMPARE_WORDS = {"<": "less than", "<=": "at most", ">": "more than", ">=": "at least"}
NUMBERS = ("integer", "number", "decimal", "float")
RDF_TYPE = "<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>"
RDFS = "http://www.w3.org/2000/01/rdf-schema#"
OWL = "http://www.w3.org/2002/07/owl#"
# Kept axioms that say nothing a rule could conclude from: notes about a term.
NOTES = ("http://www.w3.org/2000/01/rdf-schema#comment", "http://www.w3.org/2000/01/rdf-schema#label",
         "http://www.w3.org/2000/01/rdf-schema#seeAlso", "http://www.w3.org/2000/01/rdf-schema#isDefinedBy",
         "http://purl.org/dc/", "http://www.w3.org/2004/02/skos/core#", "http://www.w3.org/ns/prov#",
         "http://www.w3.org/2002/07/owl#versionInfo", "https://effortlessapi.com/ns/erb#")


class ReasoningError(ValueError):
    """The axioms ask for something a rulebook's fields cannot compute: said by name, nothing written."""


def has_reasoning(rulebook: dict) -> bool:
    return SOURCES in rulebook


def _cap(name: str) -> str:
    return name[:1].upper() + name[1:]


def _snake(name: str) -> str:
    """The substrates' rule for a table's or a field's name in a view (orchestration/shared.py to_snake_case)."""
    s1 = re.sub("([^_])([A-Z][a-z]+)", r"\1_\2", name)
    return re.sub("([a-z0-9])([A-Z])", r"\1_\2", s1).lower()


def closure_view(table: str, edge_filter: str) -> str:
    """The name every substrate gives a filtered closure (orchestration/shared.py closure_view_name)."""
    return f"vw_{_snake(table)}_closure_where_{_snake(edge_filter)}"


def _reachable(edges: set) -> set:
    """Every (a, c) joined by one or more of the edges: the transitive closure, by a walk from each start."""
    nexts = defaultdict(set)
    for a, b in edges:
        nexts[a].add(b)
    closed = set()
    for start in list(nexts):
        seen, todo = set(), list(nexts[start])
        while todo:
            b = todo.pop()
            if b in seen:
                continue
            seen.add(b)
            todo.extend(nexts.get(b, ()))
        closed.update((start, b) for b in seen)
    return closed


def _words(name: str) -> str:
    """isParentOf -> is parent of (domain_ontology's own rule for a term's words)."""
    from domain_ontology import _words as words
    return words(name)


def _yes(value) -> bool:
    return value is True or str(value).strip().lower() == "true"


def _list(value) -> list:
    return [x.strip() for x in str(value).split(",") if x.strip()] if value else []



def _said(table, field: str) -> str:
    """The test that a value column says something on a row. A blank is tested for by comparing with the empty text,
    which every substrate reads the same way for a text or a number; a yes/no value is no text, and compared with one
    the OWL rules answer that nothing is said (found 2026-12-18: a town's `is juggler: true` was counted by Postgres
    and TypeScript and not by the rules). So a yes/no value is written as text first: yes and no are each some text,
    and a blank is none. (Comparing it with TRUE and with FALSE will not do: a blank reads as FALSE in a predicate.)"""
    datatype = next(f for f in table.body["schema"] if f["name"] == field).get("datatype")
    if datatype == "boolean":
        return f'CONCAT({{{{{field}}}}}, "") <> ""'
    return f'{{{{{field}}}}} <> ""'


def _unsaid(table, field: str) -> str:
    """The test that a value column says nothing on a row: ``_said`` the other way round (a yes/no value as text first)."""
    return _said(table, field).replace(' <> ""', ' = ""')


def _absent(said: dict) -> bool:
    """A definition that asks of a value property how many of its values are said, in the closed world (MaxCount with
    IsClosedWorld, and no value asked for): "nobody said when they started"."""
    return said.get("MaxCount") is not None and _yes(said.get("IsClosedWorld")) and said.get("HasValue") in (None, "") \
        and not _yes(said.get("OnInverse"))


def fits(name: str) -> bool:
    """Whether a field's name keeps its meaning as a Postgres column: Postgres keeps 63 characters of a name (of its snake-case column)."""
    return len(_snake(name)) <= 63


def _field(name, datatype, typ, description, **more):
    return {"name": name, "datatype": datatype, "type": typ, "nullable": True, "Description": description, **more}


def _or(terms: list) -> str:
    return terms[0] if len(terms) == 1 else f"OR({', '.join(terms)})"


def _and(terms: list) -> str:
    return terms[0] if len(terms) == 1 else f"AND({', '.join(terms)})"


class _Table:
    """One table of the rulebook while fields are added to it: its schema, its rows, and for each row the two ends
    its facts have (known from stored values, so the rows that meet can be written)."""

    def __init__(self, name, body, key, frm, to):
        self.name, self.body, self.key, self.frm, self.to = name, body, key, frm, to
        self.names = {f["name"] for f in body["schema"]}
        self.transitive = None          # the transitive property whose table this is
        self.upper = self.lower = None  # a paths table: the two sources its rows pair
        self.steps = False              # a steps table: the links a chain that feeds itself runs over
        self.ends = {}                  # row id -> (from individual, to individual)

    def add(self, field: dict) -> str:
        if field["name"] in self.names:
            raise ReasoningError(f"{self.name} already has a field named {field['name']}: the reasoning would overwrite it")
        self.names.add(field["name"])
        self.body["schema"].append(field)
        return field["name"]

    def has(self, name: str) -> bool:
        return name in self.names


class _Atom:
    """Rows of a table whose yes/no field ``flag`` says a fact of ``prop`` from ``frm`` to ``to``."""

    def __init__(self, table, flag, reversed_, prop, kind):
        self.table, self.flag, self.reversed, self.prop, self.kind = table, flag, reversed_, prop, kind


class _Source:
    """A place facts of one property hold: rows of ``table`` where ``holds`` is TRUE, from ``frm`` to ``to``."""

    def __init__(self, table, reversed_, holds):
        self.table, self.reversed, self.holds = table, reversed_, holds
        self.frm, self.to = (table.to, table.frm) if reversed_ else (table.frm, table.to)

    def ends_criteria(self, first: str, second: str) -> str:
        """COUNTIFS criteria that match this source's rows whose two ends (read in the property's direction) are ``first`` and ``second``:
        one pair for each end, on the stored fields. Never one pair on a key made by joining the two ends (a computed key): Postgres
        scans such a key row by row, and a key that is cached is read through its cache for every row of every scan."""
        return f"{self.table.name}!{{{{{self.frm}}}}}, {first}, {self.table.name}!{{{{{self.to}}}}}, {second}"


class _Reasoning:
    def __init__(self, rulebook: dict, self_links: bool, property_switches: bool = False, definitions=None, settings=None, clock=None,
                 closures=None):
        self.rb, self.self_links, self.property_switches = rulebook, self_links, property_switches
        self.given_definitions, self.settings = list(definitions or []), dict(settings or {})
        self.given_closures = {str(i): list(props) for i, props in (closures or {}).items() if props}   # individual -> the properties closed of it
        self.closed = {}                                                  # a property -> the field of Individuals that says its values are all stated
        self.never_class, self.never_building = {}, []                    # class -> the field that says "proven not one" (None: nothing proves it)
        self.unsatisfiable = []                                           # the classes that can have no member: rows of ERBClassChecks
        self.clock = dict(clock) if clock is not None else None          # the world's clock: its fields of the one Reasoning row
        self.derived = {}                                                 # a derived value's property -> {field, formula}
        self.tables, self.atoms, self.gaps, self.generated = {}, [], [], []     # generated: (table, field) added here
        self.columns = {}               # (table, property, reversed, direct) -> the field that says it
        self.props, self.owner = {}, {}  # property -> its axioms; property -> the table that states it
        self.rules = defaultdict(list)   # property -> [(property it makes true, read backwards?, switch)]
        self.chains, self.transitive = {}, set()
        self.through, self.middles = {}, []    # a chain's head -> the class it goes through; (paths table, head, class, field, key, kind) to fill
        self.start = {}                  # a chain's head -> the class it is from (ChainFrom): the class its start is a member of
        self.linear = {}                 # a chain's head that is one of its own links -> (which link it is, the other link)
        self.domain, self.range = defaultdict(list), defaultdict(list)   # class -> properties
        self.classes, self.kinds = {}, defaultdict(set)                  # class -> its type field; class -> classes it is a kind of
        self.value_domains = defaultdict(list)                            # class -> (table, field) of a value whose domain it is
        self.disjoint, self.disjoint_classes = [], []                     # pairs of properties; pairs of classes
        self.irreflexive, self.asymmetric = set(), set()
        self.words, self.values, self.records = {}, [], []                # property -> its words; value columns; records tables
        self.rules_of = {}                                                # (table, field) -> the rules that can make it TRUE
        self.turtle, self.defined = [], {}                                # kept Turtle rows; class -> its definition
        self.value_props = {}                                             # a value's property -> (table, subject field, value field)
        self._reach, self.final = {}, {}                                  # property -> where its facts are, and the field that says so

    # ------------------------------------------------------------------ reading the declarations
    def read(self):
        rb = self.rb
        if INDIVIDUALS not in rb or not any(f["name"] == INDIVIDUAL_KEY for f in rb[INDIVIDUALS]["schema"]):
            raise ReasoningError(f"The rulebook has no {INDIVIDUALS} table keyed by {INDIVIDUAL_KEY}: reasoning is written for "
                                 "the model ontology-to-rulebook writes")
        if WORLD in rb or SOURCES in rb:
            raise ReasoningError(f"The rulebook already has {WORLD if WORLD in rb else SOURCES}: reasoning is added once, to the "
                                 "rulebook as ontology-to-rulebook wrote it")
        self.people = _Table(INDIVIDUALS, rb[INDIVIDUALS], INDIVIDUAL_KEY, None, None)
        self.tables[INDIVIDUALS] = self.people
        declared = {}
        for row in rb.get("ERBTables", {}).get("data", []):
            role, name = row.get("OntologyRole"), row.get("TableName")
            if role in ("relationship", "property"):
                if name not in rb:
                    raise ReasoningError(f"ERBTables names the table {name}, which the rulebook does not have")
                p = row.get("OntologyLabel")
                for needed in ("SubjectField", "ObjectField", "StatedField"):
                    if not row.get(needed):
                        raise ReasoningError(f"ERBTables {name}: a relationship's reasoning needs its {needed}")
                table = _Table(name, rb[name], rb[name]["schema"][0]["name"], row["SubjectField"], row["ObjectField"])
                for r in rb[name]["data"]:
                    table.ends[r[table.key]] = (r[table.frm], r[table.to])
                self.tables[name] = table
                declared[p] = row
                self.owner[p] = table
                self.props[p] = {"table": table, "stated": row["StatedField"], "inverse_of": None}
                if row.get("InverseLabel"):
                    q = row["InverseLabel"]
                    if not row.get("InverseStatedField"):
                        raise ReasoningError(f"ERBTables {name}: the inverse {q} needs its InverseStatedField")
                    self.props[q] = {"table": table, "stated": row["InverseStatedField"], "inverse_of": p}
                    self.rules[p].append((q, True, "inverse"))
                    self.rules[q].append((p, True, "inverse"))
                if _yes(row.get("IsFunctional")):
                    self.gap(f"{p} is functional", "Two values of a functional property are the same individual (owl:sameAs); "
                             "the rows of Individuals are distinct, and no formula concludes that two are one.")
                if _yes(row.get("IsIrreflexive")):
                    self.irreflexive.add(p)
                if _yes(row.get("IsAsymmetric")):
                    self.asymmetric.add(p)
                self.words[p] = row.get("RdfsLabel") or _words(p)
                if row.get("InverseLabel"):
                    self.words[row["InverseLabel"]] = row.get("InverseRdfsLabel") or _words(row["InverseLabel"])
            elif role == "records":
                self.records.append(name)
                self.value_props[row.get("OntologyLabel")] = (name, row.get("SubjectField"), row.get("ValueField"))
                if row.get("DomainClass"):
                    self.value_domains[row["DomainClass"]].append((name, row.get("SubjectField")))
        for p, row in declared.items():
            if _yes(row.get("IsSymmetric")):
                self.rules[p].append((p, True, "symmetric"))
            if _yes(row.get("IsTransitive")):
                self.transitive.add(p)
            for m in _list(row.get("SubPropertyOf")):
                self.subproperty(p, m)
            if row.get("ChainOf"):
                steps = _list(row["ChainOf"])
                if len(steps) == 1 and not row.get("ChainFrom"):
                    raise ReasoningError(f"{p} is a chain of one link ({row['ChainOf']}) from no class: a chain of one link holds "
                                         "only from a member of a class (ChainFrom); without one it is a subproperty (SubPropertyOf)")
                if len(steps) not in (1, 2):
                    raise ReasoningError(f"{p} is a chain of {len(steps)} links ({row['ChainOf']}): a chain is two, or one from a class (ChainFrom)")
                if len(steps) == 1 and row.get("ChainThrough"):
                    raise ReasoningError(f"{p} is a chain of one link ({row['ChainOf']}) through the class {row['ChainThrough']} "
                                         "(ChainThrough): a chain of one link has nothing between two links to go through")
                for s in steps:
                    self.known(s, f"the chain of {p}")
                self.chains[p] = tuple(steps)
                if row.get("ChainThrough"):
                    self.through[p] = row["ChainThrough"]
                if row.get("ChainFrom"):
                    self.start[p] = row["ChainFrom"]
            elif row.get("ChainThrough"):
                raise ReasoningError(f"{p} goes through the class {row['ChainThrough']} (ChainThrough) and is no chain (ChainOf)")
            elif row.get("ChainFrom"):
                raise ReasoningError(f"{p} is from the class {row['ChainFrom']} (ChainFrom) and is no chain (ChainOf)")
            if row.get("DomainClass"):
                self.domain[row["DomainClass"]].append(p)
            if row.get("RangeClass"):
                self.range[row["RangeClass"]].append(p)
            for q in _list(row.get("DisjointWith")):
                self.known(q, f"{p} as disjoint")
                self.disjoint.append((p, q))
        for row in rb.get("ERBFields", {}).get("data", []):
            if row.get("ERBTable") != INDIVIDUALS:
                continue
            if row.get("OntologyRole") == "type":
                field = next(f for f in rb[INDIVIDUALS]["schema"] if f["name"] == row["FieldName"])
                self.classes[row["TypeOf"]] = {"field": row["FieldName"], "defined": field["type"] != "raw", "row": row}
                for broader in _list(row.get("SubClassOf")):
                    self.kinds[row["TypeOf"]].add(broader)
                for other in _list(row.get("DisjointClasses")):
                    self.disjoint_classes.append((row["TypeOf"], other))
            elif row.get("OntologyRole") == "property":
                self.values.append(row["FieldName"])
                self.value_props[row.get("OntologyLabel") or row["FieldName"]] = (INDIVIDUALS, INDIVIDUAL_KEY, row["FieldName"])
                if row.get("ValueFormula") not in (None, ""):
                    # A derived value with a domain is computed for the members of that class only, and never concludes it:
                    # it is worked out, never said (a count is 0, and never blank, of every individual of the world).
                    self.derived[row.get("OntologyLabel") or row["FieldName"]] = {"field": row["FieldName"], "formula": str(row["ValueFormula"]),
                                                                                   "domain": row.get("DomainClass") or None}
                elif row.get("DomainClass"):
                    self.value_domains[row["DomainClass"]].append((INDIVIDUALS, row["FieldName"]))
        self.kept()
        self.definitions()
        self.given()
        for head, c in sorted(self.through.items()):
            if c not in self.classes:
                raise ReasoningError(f"The chain of {head} goes through the class {c}, which the ontology does not have")
        for head, c in sorted(self.start.items()):
            if c not in self.classes:
                raise ReasoningError(f"The chain of {head} is from the class {c} (ChainFrom), which the ontology does not have")
        for prop, info in sorted(self.derived.items()):
            if info["domain"] and info["domain"] not in self.classes:
                raise ReasoningError(f"The derived value {prop} is of the class {info['domain']} (its domain), which the ontology does not have")
        seen_pairs, once = set(), []        # two classes are disjoint both ways: one check, one count
        for pair in self.disjoint_classes:
            if frozenset(pair) not in seen_pairs:
                seen_pairs.add(frozenset(pair))
                once.append(pair)
        self.disjoint_classes = once
        for c in list(self.domain) + list(self.range) + list(self.value_domains) + [b for k in self.kinds.values() for b in k] \
                + [c for pair in self.disjoint_classes for c in pair]:
            if c not in self.classes:
                raise ReasoningError(f"The class {c} is named by an axiom and has no type field on {INDIVIDUALS}")

    def known(self, prop, where):
        if prop not in self.props:
            raise ReasoningError(f"{where} names the property {prop}, which no relationship table states")

    def subproperty(self, p, m):
        self.known(m, f"{p} as a subproperty")
        self.rules[p].append((m, False, "subproperty"))

    def gap(self, axiom, why):
        self.gaps.append({"ERBReasoningGapId": f"gap-{len(self.gaps) + 1}", "Axiom": axiom, "Why": why})

    def kept(self):
        """The axioms ontology-to-rulebook kept as they are: the ones a rule reads are read, the rest are listed."""
        name = lambda text: text[1:-1] if text and text.startswith("{") and text.endswith("}") else None  # noqa: E731
        for row in self.rb.get("ERBOntologyAxioms", {}).get("data", []):
            if row.get("Turtle"):
                self.turtle.append(row)       # read for the classes it defines (definitions), the rest listed there
                continue
            s, pred, o = name(row.get("Subject")), (row.get("Predicate") or "")[1:-1], row.get("Object")
            if pred.startswith(NOTES) or _yes(row.get("ObjectIsLiteral")):
                continue
            target = name(o)
            if pred == RDFS + "subClassOf" and s in self.classes and target in self.classes:
                self.kinds[s].add(target)
            elif pred == OWL + "equivalentClass" and s in self.classes and target in self.classes:
                self.kinds[s].add(target)
                self.kinds[target].add(s)
            elif pred == RDFS + "subPropertyOf" and s in self.props and target in self.props:
                self.subproperty(s, target)
            elif pred == OWL + "equivalentProperty" and s in self.props and target in self.props:
                self.subproperty(s, target)
                self.subproperty(target, s)
            elif pred == RDFS + "domain" and s in self.props and target in self.classes:
                self.domain[target].append(s)
            elif pred == RDFS + "range" and s in self.props and target in self.classes:
                self.range[target].append(s)
            elif "<" + pred + ">" == RDF_TYPE and s in self.props and o == f"<{OWL}SymmetricProperty>":
                self.rules[s].append((s, True, "symmetric"))
            elif "<" + pred + ">" == RDF_TYPE and s in self.props and o == f"<{OWL}TransitiveProperty>":
                self.transitive.add(self.props[s]["inverse_of"] or s)      # the inverse of a transitive property is transitive
            elif "<" + pred + ">" == RDF_TYPE and s in self.props and o == f"<{OWL}IrreflexiveProperty>":
                self.irreflexive.add(s)
            elif "<" + pred + ">" == RDF_TYPE and s in self.props and o == f"<{OWL}AsymmetricProperty>":
                self.asymmetric.add(s)
            elif pred == OWL + "propertyDisjointWith" and s in self.props and target in self.props:
                self.disjoint.append((s, target))
            elif pred == OWL + "disjointWith" and s in self.classes and target in self.classes:
                self.disjoint_classes.append((s, target))
            else:
                self.gap(f"{row.get('Subject')} <{pred}> {o}", "Kept as it is; no formula reads it.")


    # ------------------------------------------------------------------ defined classes
    def definitions(self):
        """The classes the ontology DEFINES (owl:equivalentClass of named classes and at most one restriction: a value,
        some value of a class, or a least number), read from the Turtle ontology-to-rulebook kept. The Turtle stays as
        it is, so the ontology is written back unchanged; what of it no formula reads is listed."""
        if not self.turtle:
            return
        from rdflib import Graph, OWL as owl, URIRef
        import ontology_to_rulebook as reader
        meta = {r.get("MetaKey"): r.get("StringValue") for r in self.rb.get("__meta__", {}).get("data", [])}
        namespace = meta.get("model_namespace") or ""
        vocabularies = {v["VocabularyId"]: v["Namespace"] for v in self.rb.get("Vocabularies", {}).get("data", [])}
        elsewhere = {(l.get("Thing") or l.get("Property")): vocabularies[l["Vocabulary"]] + l["LocalName"]
                     for l in self.rb.get("VocabularyLinks", {}).get("data", []) if l.get("Relation") == "is"}
        node = lambda term: URIRef(elsewhere.get(term) or namespace + term)   # noqa: E731
        classes = {node(c): c for c in self.classes}
        properties = {node(p): p for p in list(self.props) + list(self.value_props)}
        individuals = {node(r[INDIVIDUAL_KEY]): r[INDIVIDUAL_KEY] for r in self.rb[INDIVIDUALS]["data"]}
        ids = {**individuals, **classes, **properties}
        distinct = meta.get("unique_names") == "true"
        for row in self.turtle:
            g = Graph().parse(data=row["Turtle"], format="nt")
            read = set()
            for c in sorted(set(g.subjects(owl.equivalentClass, None)), key=str):
                name = classes.get(c)
                found = reader._definition(g, c, ids, list(classes), list(properties)) if name else None
                if found is None:
                    continue
                said, cells = found
                why = self.definable(name, said, distinct)
                if why:
                    self.gap(f"{name} is defined (owl:equivalentClass)", why)
                    continue
                self.defined[name] = said
                read |= set(cells)
            left = len(set(g) - read)
            if left:
                self.gap(f"An axiom with a class expression or a list (ERBOntologyAxioms {row['ERBOntologyAxiomId']}: {left} triples)",
                         "Kept as Turtle; the tables have no place for it, so no formula reads it.")

    def given(self):
        """The definitions handed in as rows (an ontology-form rulebook's ClassDefinitions): the same columns as a
        definition read from OWL, and two that OWL cannot say. ``MinCountFrom`` names a setting, a field of the one
        Reasoning row, so the number is data and changing it changes no formula. ``MaxCount`` with ``IsClosedWorld``
        is a count over the facts in hand ("a school nobody attends"): absence concludes nothing in an open world, so
        it is said to be closed-world, and it is never written as OWL. ``CompareValue``, ``CompareOp`` and
        ``CompareToValue`` compare the member's value with the other end's (``comparable``), which OWL cannot say
        either. A class defined this way needs no field of its own on Individuals: nobody is stated to be one."""
        for said in self.given_definitions:
            name = said.get("Class")
            if not name:
                raise ReasoningError(f"A definition names no Class: {said}")
            if name in self.defined:
                raise ReasoningError(f"{name} is defined twice: by the ontology and by a definition handed in")
            for column in ("SomeValuesFrom", "OnClass", ONLY):
                if said.get(column) and said[column] not in self.classes and said[column] not in {d.get("Class") for d in self.given_definitions}:
                    raise ReasoningError(f"The definition of {name} names the class {said[column]} ({column}), which the ontology does not have")
            for column in ("IntersectionOf", UNION):
                for part in _list(said.get(column)):
                    if part == name:
                        raise ReasoningError(f"The definition of {name} names {name} itself ({column})")
                    if part not in self.classes and part not in {d.get("Class") for d in self.given_definitions}:
                        raise ReasoningError(f"The definition of {name} names the class {part} ({column}), which the ontology does not have")
            on = said.get("OnProperty")
            self.only(name, said)
            if on and on not in self.props and on not in self.value_props:
                raise ReasoningError(f"The definition of {name} names the property {on}, which the ontology does not have")
            self.complement(name, said)
            if said.get("MaxCount") is not None and not _yes(said.get("IsClosedWorld")):
                raise ReasoningError(f"The definition of {name} says at most {said['MaxCount']}: in an open world a count that is low concludes "
                                     "nothing (more may be true than is said). Say IsClosedWorld, or leave it out")
            if said.get("MinCountFrom") and said["MinCountFrom"] not in self.settings:
                raise ReasoningError(f"The definition of {name} takes its number from the setting {said['MinCountFrom']}, which was not handed in")
            self.comparable(name, said)
            if on in self.value_props and not _absent(said) and (said.get("HasValue") is None or _yes(said.get("OnInverse"))):
                raise ReasoningError(f"The definition of {name} asks a count or a class of the values of {on}, which holds values: only a value "
                                     "itself can be asked of it, or (MaxCount with IsClosedWorld) how many of its values are said")
            if name not in self.classes:
                self.classes[name] = {"field": None, "defined": False, "row": None, "virtual": True}
            self.defined[name] = {**said, "OnInverse": True if _yes(said.get("OnInverse")) else None, "Given": True}

    def only(self, name: str, said: dict):
        """"Every value is of this class" (AllValuesFrom), refused by name when it cannot be read: it is asked of a
        property that links two individuals, read its own way (a closure is stated of a property by its own name: of
        the inverse, name the inverse), and it is the row's one restriction."""
        if not said.get(ONLY):
            return
        on = said.get("OnProperty")
        if on not in self.props:
            raise ReasoningError(f"The definition of {name} says every value is a {said[ONLY]} ({ONLY}) of {on or 'no property'}: "
                                 "OnProperty must be a property that links two individuals")
        if _yes(said.get("OnInverse")):
            raise ReasoningError(f"The definition of {name} says every value of {on} read backwards is a {said[ONLY]} ({ONLY} with OnInverse): "
                                 f"a closure is stated of a property by its own name, so name the inverse of {on} as OnProperty")
        other = [c for c in ("HasValue", "SomeValuesFrom", "MinCount", "MinCountFrom", "OnClass", "MaxCount", "CompareOp") if said.get(c) not in (None, "")]
        if other:
            raise ReasoningError(f"The definition of {name} says every value is a {said[ONLY]} ({ONLY}) and {', '.join(other)} too: "
                                 "a row asks one thing of its property (define a second class, and say IntersectionOf)")

    def complement(self, name: str, said: dict):
        """The classes a definition handed in says a member is NOT of (NotIn), refused by name when it cannot be read:
        it names classes there are (and not the class itself), and it says what a member IS besides (IntersectionOf,
        UnionOf or OnProperty). With IsClosedWorld it is read over the facts in hand; without, it is OWL's complement:
        a member is one PROVEN not to be of the class (``never``)."""
        out = _list(said.get(COMPLEMENT))
        if not out:
            return
        if not _list(said.get("IntersectionOf")) and not _list(said.get(UNION)) and not said.get("OnProperty"):
            raise ReasoningError(f"The definition of {name} says only what a member is not (NotIn {', '.join(out)}): say what a member is "
                                 "too (IntersectionOf or OnProperty)")
        given = {d.get("Class") for d in self.given_definitions}
        for part in out:
            if part == name:
                raise ReasoningError(f"The definition of {name} says a member is not of {name} itself (NotIn)")
            if part not in self.classes and part not in given:
                raise ReasoningError(f"The definition of {name} names the class {part} (NotIn), which the ontology does not have")

    def comparable(self, name: str, said: dict):
        """A comparison a definition handed in asks for (CompareValue, CompareOp, CompareToValue), refused by name when
        no formula can compute it: all three are said or none, the property is a link, and each value is a number held
        once per individual (a column of Individuals)."""
        given = [c for c in COMPARISON if said.get(c) not in (None, "")]
        if not given:
            return
        if len(given) != len(COMPARISON):
            raise ReasoningError(f"The definition of {name} compares values and says only {', '.join(given)}: a comparison is "
                                 f"{', '.join(COMPARISON)}, all three")
        if said["CompareOp"] not in COMPARE_OPS:
            raise ReasoningError(f"The definition of {name} compares with {said['CompareOp']!r}: CompareOp is one of {', '.join(COMPARE_OPS)}")
        on = said.get("OnProperty")
        if on not in self.props:
            raise ReasoningError(f"The definition of {name} compares values across {on or 'no property'}: OnProperty must be a "
                                 "property that links two individuals")
        for column in ("CompareValue", "CompareToValue"):
            prop = said[column]
            if prop not in self.value_props:
                raise ReasoningError(f"The definition of {name} compares {prop} ({column}), which is no value property of the ontology")
            table, _, field = self.value_props[prop]
            if table != INDIVIDUALS:
                raise ReasoningError(f"The definition of {name} compares {prop} ({column}), which holds several values for one "
                                     "individual: a comparison reads one value of each end")
            datatype = next(f for f in self.people.body["schema"] if f["name"] == field).get("datatype")
            if datatype not in NUMBERS:
                raise ReasoningError(f"The definition of {name} compares {prop} ({column}), whose values are {datatype}: a comparison "
                                     "is between numbers")

    def definable(self, name: str, said: dict, distinct: bool):
        """Why no formula can compute the definition; None when one can."""
        if self.classes[name]["defined"]:
            return "its field already carries a formula from the rulebook it was written from"
        on = said.get("OnProperty")
        if on is None:
            return None
        if said.get(ONLY) and on not in self.props:
            return f"every value of {on} is of a class, and {on} holds values: only a property that links two individuals has values of a class"
        if on in self.value_props:
            if _absent(said):
                return None
            if said.get("HasValue") is None or said.get("OnInverse"):
                return f"a count or a class of the values of {on}, which holds values: only a value itself can be asked of it"
            return None
        if said.get("MinCount") is not None and int(said["MinCount"]) > 1:
            fillers = self.classes.get(said.get("OnClass") or "", {}).get("row", {})
            if not distinct and not _yes(fillers.get("RowsAreDistinct")):
                return (f"at least {said['MinCount']} of them: counting needs the individuals declared distinct (owl:AllDifferent); "
                        "OWL does not assume two names are two things, so a reasoner concludes nothing here either")
        return None

    def definition(self, name: str) -> tuple:
        """(the terms that must all be TRUE for an individual to be of the defined class, the classes they read)."""
        said, people = self.defined[name], self.people
        parts = _list(said.get("IntersectionOf"))
        terms, reads = [f"{{{{{self.final_class[c]}}}}}" for c in parts], set(parts)
        # A union: of at least one of these.
        union = _list(said.get(UNION))
        if union:
            terms.append(_or([f"{{{{{self.final_class[c]}}}}}" for c in union]))
            reads |= set(union)
        for c in _list(said.get(COMPLEMENT)):
            if _yes(said.get("IsClosedWorld")):
                # Closed world: of none of these is the individual concluded a member, over the facts in hand (a blank
                # membership is no membership: NOT reads it as FALSE, as the stated-or-concluded fields do).
                terms.append(f"NOT({{{{{self.final_class[c]}}}}})")
            else:
                # Open world (owl:complementOf): PROVEN not to be one. Where nothing could ever prove it the class would
                # have no member whatever is stated, which is refused by name.
                proven = self.never(c)
                if proven is None and not said.get("Given"):
                    # (read from the ontology's own OWL: listed, and nobody is a member, which is what the formulas can say)
                    self.gap(f"{name} is defined as not a {c} (owl:complementOf)",
                             f"Nothing here can prove that something is not a {c} (no class is disjoint with it, and it is not defined in a "
                             "way that can fail for certain), so no formula concludes a member.")
                    terms.append(f'{{{{{INDIVIDUAL_KEY}}}}} = ""')
                    reads.add(c)
                    continue
                if proven is None:
                    raise ReasoningError(
                        f"The definition of {name} says a member is not a {c} (NotIn), and in an open world nothing here can prove that "
                        f"something is not a {c}: no class is disjoint with it, and it is not defined in a way that can fail for certain "
                        "(more may be true than is said). Say IsClosedWorld to read it over the facts in hand, say what "
                        f"{c} is disjoint with, or leave it out")
                terms.append(f"{{{{{proven}}}}}")
            reads.add(c)
        on = said.get("OnProperty")
        if on is None:
            return terms, reads
        if said.get(ONLY):
            # Every value is of the class, concluded only where the individual's values of the property are closed: the
            # property is closed of it, and as many of its facts hold as hold with a member of the class at the other end
            # (none at all is every one of them, as in OWL). A property or a class switched out of the ontology takes
            # the definition with it: the ontology without the term does not say it.
            filler, src = said[ONLY], self.final[on]
            table = src.table
            closed = self.closure(on)
            is_filler = self.end_is(table, src.to, filler)
            criteria = [f"{table.name}!{{{{{src.frm}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}", f"{table.name}!{{{{{src.holds}}}}}, TRUE()"]
            every = self.new(people, _field(f"{_cap(name)}ValueCount", "integer", "aggregation", f"How many {on} facts of it hold: every value {name} asks about.",
                                            formula=f"=COUNTIFS({', '.join(criteria)})"))
            fitting = self.new(people, _field(f"{_cap(name)}Count", "integer", "aggregation",
                                              f"How many {on} facts of it hold whose other end is a {filler}: what {name} is defined by.",
                                              formula=f"=COUNTIFS({', '.join(criteria + [f'{table.name}!{{{{{is_filler}}}}}, TRUE()'])})"))
            terms.append(f"{{{{{closed}}}}}")
            terms.append(f"{{{{{every}}}}} = {{{{{fitting}}}}}")
            if self.property_switches:
                terms.append(f"{{{{{self.is_in(people, on)}}}}}")
                terms.append(f"{{{{{self.class_in(filler)}}}}}")
            reads.add(filler)
            return terms, reads
        if on in self.value_props:
            table, subject, value = self.value_props[on]
            if _absent(said):
                # Closed world: how many values of it are SAID, over the facts in hand ("no start time is said"). An open
                # world concludes nothing from a value that is not said, so this is never OWL (ontology_owl leaves out
                # every MaxCount); a derived value is blank wherever what it reads is, so only a count can ask it.
                most = int(said["MaxCount"])
                if table == INDIVIDUALS:
                    if most == 0:
                        terms.append(_unsaid(people, value))
                else:
                    count = self.new(people, _field(f"{_cap(name)}ValueCount", "integer", "aggregation",
                                                    f"How many values of {on} the rows of {table} give this individual.",
                                                    formula=f'=COUNTIFS({table}!{{{{{subject}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}})'))
                    terms.append(f"{{{{{count}}}}} <= {most}")
                return terms, reads
            wanted = said["HasValue"]
            if table == INDIVIDUALS:
                field = next(f for f in people.body["schema"] if f["name"] == value)
                literal = (("TRUE()" if str(wanted).lower() == "true" else "FALSE()") if field["datatype"] == "boolean"
                           else str(wanted) if field["datatype"] in ("integer", "number", "decimal", "float") else f'"{wanted}"')
                # A blank is no value: a predicate reads it as FALSE, and as 0, so "has the value false" (or 0) would be
                # true of an individual nobody said anything of. OWL's hasValue needs the value said; so does this.
                terms.append(_said(people, value))
                terms.append(f"{{{{{value}}}}} = {literal}")
            else:
                count = self.new(people, _field(f"{_cap(name)}ValueCount", "integer", "aggregation",
                                                f"How many rows of {table} give this individual the value {wanted}.",
                                                formula=f'=COUNTIFS({table}!{{{{{subject}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, {table}!{{{{{value}}}}}, "{wanted}")'))
                terms.append(f"{{{{{count}}}}} > 0")
            return terms, reads
        src = self.final[on]
        mine, theirs = (src.to, src.frm) if said.get("OnInverse") else (src.frm, src.to)
        table = src.table
        criteria = [f"{table.name}!{{{{{mine}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}", f"{table.name}!{{{{{src.holds}}}}}, TRUE()"]
        filler = said.get("SomeValuesFrom") or said.get("OnClass")
        if filler:
            is_filler = self.end_is(table, theirs, filler)
            criteria.append(f"{table.name}!{{{{{is_filler}}}}}, TRUE()")
            reads.add(filler)
        if said.get("HasValue") is not None:
            criteria.append(f'{table.name}!{{{{{theirs}}}}}, "{said["HasValue"]}"')
        compared = ""
        if said.get("CompareOp"):
            # Each end's value, looked up on the property's own rows, and a yes/no field that compares them: TRUE only
            # when both are said and the comparison holds (a blank is no number: an unknown height is not too short).
            ends = []
            for end, prop in ((mine, said["CompareValue"]), (theirs, said["CompareToValue"])):
                value = self.value_props[prop][2]
                looked = f"{end}{_cap(value)}"
                if not table.has(looked):
                    datatype = next(f for f in people.body["schema"] if f["name"] == value).get("datatype")
                    self.new(table, _field(looked, datatype, "lookup", f"The {prop} of the individual at {end}.",
                                           formula=f"=INDEX({INDIVIDUALS}!{{{{{value}}}}}, MATCH({{{{{end}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"))
                ends.append(looked)
            a, b, op = ends[0], ends[1], said["CompareOp"]
            compared = f" whose {said['CompareValue']} here is {COMPARE_WORDS[op]} the {said['CompareToValue']} there"
            compares = self.new(table, _field(f"{_cap(name)}Comparison", "boolean", "calculated",
                                              f"TRUE when the {said['CompareValue']} at {mine} is {COMPARE_WORDS[op]} the {said['CompareToValue']} "
                                              f"at {theirs}, both said: what {name} compares.",
                                              formula=f'=IF(AND({{{{{a}}}}} <> "", {{{{{b}}}}} <> "", {{{{{a}}}}} {op} {{{{{b}}}}}), TRUE())'))
            criteria.append(f"{table.name}!{{{{{compares}}}}}, TRUE()")
        least = int(said["MinCount"]) if said.get("MinCount") is not None else 1
        setting = said.get("MinCountFrom")
        if setting:
            if not any(f["name"] == setting for f in self.rb[WORLD]["schema"]):
                self.rb[WORLD]["schema"].append(_field(setting, "integer", "raw", f"A setting: the least number that makes a {name}."))
                self.rb[WORLD]["data"][0][setting] = self.settings[setting]
            if not people.has(setting):
                self.new(people, _field(setting, "integer", "lookup", f"The setting {setting}, from the one row of {WORLD}.",
                                        formula=f"=INDEX({WORLD}!{{{{{setting}}}}}, MATCH({{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, 0))"))
        what = f"{on} facts" + (" to it" if said.get("OnInverse") else " of it") + (f" whose other end is a {filler}" if filler else "") \
            + (f" whose other end is {said['HasValue']}" if said.get("HasValue") is not None else "") + compared
        count = self.new(people, _field(f"{_cap(name)}Count", "integer", "aggregation", f"How many {what} hold: what {name} is defined by.",
                                        formula=f"=COUNTIFS({', '.join(criteria)})"))
        if said.get("MaxCount") is not None:      # closed world: counted over the facts in hand
            most = int(said["MaxCount"])
            terms.append(f"{{{{{count}}}}} = 0" if most == 0 else f"{{{{{count}}}}} <= {most}")
        elif setting:
            terms.append(f"{{{{{count}}}}} >= {{{{{setting}}}}}")
        else:
            terms.append(f"{{{{{count}}}}} >= {least}" if least > 1 else f"{{{{{count}}}}} > 0")
        return terms, reads

    def end_is(self, table: _Table, end: str, c: str) -> str:
        """The yes/no lookup on a property's rows: whether the individual at ``end`` is a member of ``c``."""
        name = f"{end}Is{_cap(c)}"
        if not table.has(name):
            self.new(table, _field(name, "boolean", "lookup", f"Whether the individual at {end} is a {c}.",
                                   formula=f"=INDEX({INDIVIDUALS}!{{{{{self.final_class[c]}}}}}, MATCH({{{{{end}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"))
        return name

    # ------------------------------------------------------------------ closures: the values stated are all there are
    def closure(self, prop: str) -> str:
        """The stored yes/no field of Individuals that says the property is CLOSED of the individual: the values stated
        of it are all it has ("these are all of the Margherita's toppings"). It is a statement, made of one individual
        and one property, and it is what lets an open world conclude "only" (AllValuesFrom) and "none" (a complement
        of "some"). Written for a property a definition asks it of and for one a closure was handed in for, TRUE on
        the individuals it was stated of."""
        if prop in self.closed:
            return self.closed[prop]
        if prop not in self.props:
            raise ReasoningError(f"A closure is stated of {prop}, which is no property that links two individuals")
        people, name = self.people, f"{_cap(prop)}IsClosed"
        if people.has(name):
            raise ReasoningError(f"{INDIVIDUALS} already has a field named {name}")
        people.add(_field(name, "boolean", "raw", f"Stated: the {prop} facts stated of this individual are all it has (a closure). "
                                                  f"Blank: it may have more than is said."))
        for row in people.body["data"]:
            row[name] = True if prop in self.given_closures.get(str(row[INDIVIDUAL_KEY]), ()) else None
        self.closed[prop] = name
        return name

    def subject_closed(self, prop: str) -> str:
        """On the property's own rows: whether the property is closed of the individual the row's fact is said of."""
        src, closed = self.final[prop], self.closure(prop)
        name = f"{src.frm}{_cap(prop)}IsClosed"
        if not src.table.has(name):
            self.new(src.table, _field(name, "boolean", "lookup", f"Whether {prop} is closed of the individual at {src.frm}: the values stated of it are all it has.",
                                       formula=f"=INDEX({INDIVIDUALS}!{{{{{closed}}}}}, MATCH({{{{{src.frm}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"))
        return name

    # ------------------------------------------------------------------ proven not: what an open world can say of a membership that does not hold
    def ancestors(self, c: str) -> dict:
        """{a class the class is a kind of: the classes on the way to it}, itself included ({c: [c]}): by SubClassOf, and
        by what a definition says in passing (a member of a defined class is of each class of its IntersectionOf)."""
        out, todo = {c: [c]}, [c]
        while todo:
            at = todo.pop(0)
            for broader in sorted(self.kinds.get(at, set()) | set(_list(self.defined.get(at, {}).get("IntersectionOf")))):
                if broader not in out and broader in self.classes:
                    out[broader] = out[at] + [broader]
                    todo.append(broader)
        return out

    def being_built(self, c: str) -> bool:
        """Whether the class's own field is being written right now (so nothing may read it: the fields form a DAG)."""
        return any(x in self.group_of[c] for _, x in self.building)

    def never(self, c: str) -> str | None:
        """The field of Individuals that is TRUE when the individual is PROVEN not to be a ``c`` (``NotIs<C>``), or None
        when nothing here could ever prove it. An open world concludes nothing from a membership that is merely not
        said, so a complement (NotIn without IsClosedWorld) reads this and never the absence of the class's own field.

        What proves it, each sound in OWL:
          * the individual is of a class that is disjoint with ``c``, or with a class ``c`` is a kind of (the Disjoint
            rule's switch; the Subclass rule's too for a broader class);
          * ``c`` is defined, and its definition fails for certain: the individual is proven not of a class of its
            IntersectionOf; proven of none of its UnionOf; IS of a class its (open-world) NotIn names; has a value of the
            property proven not of the class every value must be of (AllValuesFrom: one counter-example, no closure
            needed); or, for SomeValuesFrom, the property is CLOSED of it and every value that holds is proven not of
            the class (no value at all is that too).
        A closed-world definition, a count, a value and a comparison prove nothing either way."""
        if c in self.never_class:
            return self.never_class[c]
        if c in self.never_building:
            return None             # (a class whose complement reads itself: nothing is proven through the circle)
        self.never_building.append(c)
        people, said = self.people, self.defined.get(c)
        ups, own, inherited = self.ancestors(c), [], []
        for a, b in self.disjoint_classes:
            for mine, other in ((a, b), (b, a)):
                if mine not in ups or other in ups or other not in self.classes:
                    continue
                if self.being_built(other):
                    self.gap(f"{other} is disjoint with {mine}, which {c} is" + ("" if mine == c else " a kind of"),
                             f"Not read to prove that something is not a {c}: whether something is a {other} reads that itself.")
                    continue
                (own if mine == c else inherited).append(f"{{{{{self.whole(other)}}}}}")
        terms = []
        if own or inherited:
            ways = sorted(set(own))
            if inherited:
                ways.append(_and([f"{{{{{self.switch(people, 'subclass')}}}}}", _or(sorted(set(inherited)))]))
            terms.append(_and([f"{{{{{self.switch(people, 'disjoint')}}}}}", _or(ways)]))
        if said and not _yes(said.get("IsClosedWorld")) and said.get("MaxCount") is None:
            for part in _list(said.get("IntersectionOf")):
                proven = self.never(part)
                if proven:
                    terms.append(f"{{{{{proven}}}}}")
            union = [self.never(u) for u in _list(said.get(UNION))]
            if union and all(union):
                terms.append(_and([f"{{{{{u}}}}}" for u in union]))
            for part in _list(said.get(COMPLEMENT)):
                if not self.being_built(part):
                    terms.append(f"{{{{{self.whole(part)}}}}}")
            on, filler = said.get("OnProperty"), said.get(ONLY) or said.get("SomeValuesFrom")
            if on in self.props and filler and not _yes(said.get("OnInverse")) and said.get("HasValue") is None and not said.get("CompareOp") \
                    and said.get("MinCount") is None and not said.get("MinCountFrom"):
                proven = self.never(filler)
                if proven:
                    src = self.final[on]
                    table = src.table
                    is_not = f"{src.to}IsNot{_cap(filler)}"
                    if not table.has(is_not):
                        self.new(table, _field(is_not, "boolean", "lookup", f"Whether the individual at {src.to} is proven not to be a {filler}.",
                                               formula=f"=INDEX({INDIVIDUALS}!{{{{{proven}}}}}, MATCH({{{{{src.to}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"))
                    criteria = [f"{table.name}!{{{{{src.frm}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}", f"{table.name}!{{{{{src.holds}}}}}, TRUE()"]
                    against = self.new(people, _field(f"{_cap(c)}CounterCount", "integer", "aggregation",
                                                      f"How many {on} facts of it hold whose other end is proven not to be a {filler}.",
                                                      formula=f"=COUNTIFS({', '.join(criteria + [f'{table.name}!{{{{{is_not}}}}}, TRUE()'])})"))
                    if said.get(ONLY):
                        terms.append(f"{{{{{against}}}}} > 0")
                    else:
                        every = self.new(people, _field(f"{_cap(c)}EveryCount", "integer", "aggregation", f"How many {on} facts of it hold.",
                                                        formula=f"=COUNTIFS({', '.join(criteria)})"))
                        both = [f"{{{{{self.closure(on)}}}}}", f"{{{{{every}}}}} = {{{{{against}}}}}"]
                        if self.property_switches:
                            both += [f"{{{{{self.is_in(people, on)}}}}}", f"{{{{{self.class_in(filler)}}}}}"]
                        terms.append(_and(both))
        self.never_building.pop()
        if not terms:
            self.never_class[c] = None
            return None
        self.never_class[c] = self.new(people, _field(
            f"NotIs{_cap(c)}", "boolean", "calculated",
            f"TRUE when this individual is PROVEN not to be a {c}: it is of a class disjoint with it, or what {c} is defined as fails for "
            "certain. Blank where it is merely not known to be one (an open world concludes nothing from that).",
            formula=self.gated(c, _or(terms))))
        return self.never_class[c]

    # ------------------------------------------------------------------ the one-premise rules, worked out from the axioms
    def reach(self, prop) -> dict:
        """From a fact prop(a, b): {(property, read backwards?): [the switches each way of getting there needs]}."""
        if prop not in self._reach:
            # With a switch for each property, a fact of a property that is switched out is not in effect, and a walk
            # that passes through one stops there: "in:<property>" stands for the property's switch.
            start = frozenset({f"in:{prop}"}) if self.property_switches else frozenset()
            best, queue = {(prop, False): [start]}, [(prop, False, start)]
            while queue:
                n, backwards, used = queue.pop()
                for m, flips, switch in self.rules[n]:
                    state, cost = (m, backwards ^ flips), used | {switch} | ({f"in:{m}"} if self.property_switches else set())
                    ways = best.setdefault(state, [])
                    if any(w <= cost for w in ways):
                        continue
                    ways[:] = [w for w in ways if not cost <= w] + [cost]
                    queue.append((m, backwards ^ flips, cost))
            self._reach[prop] = best
        return self._reach[prop]

    def components(self) -> list:
        """The properties in the order their facts can be known: a group is the properties that make each other true."""
        graph = defaultdict(set)
        for n, rules in self.rules.items():
            for m, _, _ in rules:
                if m != n:
                    graph[n].add(m)
        for head, links in self.chains.items():
            for link in links:
                graph[link].add(head)
        order, index, low, on, stack, counter = [], {}, {}, set(), [], [0]

        def visit(v):
            index[v] = low[v] = counter[0]
            counter[0] += 1
            stack.append(v)
            on.add(v)
            for w in sorted(graph[v]):
                if w not in index:
                    visit(w)
                    low[v] = min(low[v], low[w])
                elif w in on:
                    low[v] = min(low[v], index[w])
            if low[v] == index[v]:
                group = set()
                while True:
                    w = stack.pop()
                    on.discard(w)
                    group.add(w)
                    if w == v:
                        break
                order.append(group)

        for v in sorted(self.props):
            if v not in index:
                visit(v)
        return list(reversed(order))      # Tarjan gives a group after everything it leads to: the reverse is the order to build in

    # ------------------------------------------------------------------ fields
    def world(self):
        fields = [_field(WORLD_KEY, "string", "raw", "The one row: the rules that are switched on.")]
        fields += [_field(name, "boolean", "raw", words) for name, words in SWITCHES.values()]
        row = {WORLD_KEY: WORLD_ID, **{name: True for name, _ in SWITCHES.values()}}
        if self.property_switches:
            for prop in sorted(self.props):
                fields.append(_field(f"{_cap(prop)}IsIn", "boolean", "raw",
                                     f"Whether {prop} is part of the ontology. Switched off, its facts are not in effect and nothing concludes it."))
                row[f"{_cap(prop)}IsIn"] = True
            for c in sorted(self.classes):
                fields.append(_field(f"{_cap(c)}ClassIsIn", "boolean", "raw",
                                     f"Whether the class {c} is part of the ontology. Switched off, nobody is a {c}, stated or concluded."))
                row[f"{_cap(c)}ClassIsIn"] = True
        if self.clock is not None:
            for name, datatype, words in CLOCK:
                fields.append(_field(name, datatype, "raw", words))
                row[name] = self.clock.get(name)
            fields.append(_field(WORLD_NOW, "datetime", "calculated",
                                 "The world's now: the clock's time, and while it runs, as many of the world's seconds more as have "
                                 "passed outside it since it was set, times its speed. Every NOW() of a derived value reads it.",
                                 formula=WORLD_NOW_FORMULA))
        self.rb[WORLD] = {"Description": "Which rules are switched on. One row; every table reads its switches from it.",
                          "schema": fields, "data": [row]}

    def prepare(self, table: _Table, description_of_key=None):
        """A table that will read switches: its link to the one row of Reasoning."""
        if not table.has(WORLD):
            self.new(table, _field(WORLD, "string", "relationship", "The row of Reasoning this row reads its switches from.",
                                   RelatedTo=WORLD))
            for row in table.body["data"]:
                row[WORLD] = WORLD_ID

    def new(self, table: _Table, field: dict) -> str:
        self.generated.append((table.name, field["name"]))
        return table.add(field)

    def switch(self, table: _Table, kind: str) -> str:
        name, words = SWITCHES[kind]
        if not table.has(name):
            self.prepare(table)
            self.new(table, _field(name, "boolean", "lookup", f"Whether the rule is switched on. {words}",
                                   formula=f"=INDEX({WORLD}!{{{{{name}}}}}, MATCH({{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, 0))"))
        return name

    def class_in(self, c: str) -> str | None:
        """The class's switch on Individuals (a lookup of the one Reasoning row), when the tables have one for each class."""
        if not self.property_switches:
            return None
        name = f"{_cap(c)}ClassIsIn"
        if not self.people.has(name):
            self.prepare(self.people)
            self.new(self.people, _field(name, "boolean", "lookup", f"Whether the class {c} is part of the ontology.",
                                         formula=f"=INDEX({WORLD}!{{{{{name}}}}}, MATCH({{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, 0))"))
        return name

    def gated(self, c: str, test: str) -> str:
        """A class's own field: TRUE when `test` is, and the class is part of the ontology."""
        on = self.class_in(c)
        return f"=IF(AND({{{{{on}}}}}, {test}), TRUE())" if on else f"=IF({test}, TRUE())"

    def is_in(self, table: _Table, prop: str) -> str:
        name = f"{_cap(prop)}IsIn"
        if not table.has(name):
            self.prepare(table)
            self.new(table, _field(name, "boolean", "lookup", f"Whether {prop} is part of the ontology.",
                                   formula=f"=INDEX({WORLD}!{{{{{name}}}}}, MATCH({{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, 0))"))
        return name

    def home(self, prop: str) -> tuple:
        """(the table whose rows are the property's facts, whether a row is read backwards for it)."""
        info = self.props[prop]
        return info["table"], bool(info["inverse_of"])

    def direct(self, prop: str) -> list:
        """Every place a row makes the property true by the one-premise rules: the rows that state it, the rows that
        state another property it follows from, the paths of a chain, and what a transitive property of an earlier
        group concluded. Each comes with the field that says so (made here when it is new). A transitive property
        never reads the closure of its own group: its direct links are what the closure runs over."""
        table, backwards = self.home(prop)
        found = {}
        for atom in self.atoms:
            if atom.kind == "final" and (prop in self.transitive or prop in self.linear) and self.same_group(prop, atom.prop):
                continue
            ways_of = self.reach(atom.prop)
            for read_backwards in (False, True):
                ways = ways_of.get((prop, read_backwards))
                if ways:
                    found.setdefault((atom.table.name, atom.reversed ^ read_backwards), []).append((atom, ways))
        at_home = lambda key: key == (table.name, backwards)   # noqa: E731
        gathers = prop in self.transitive or prop in self.linear or any(not at_home(key) for key in found)
        out = []
        for key, terms in sorted(found.items()):
            where = self.tables[key[0]]
            out.append(_Source(where, key[1], self.column(where, prop, key[1], gathers and at_home(key), terms)))
        return out

    def same_group(self, a, b) -> bool:
        return any(a in g and b in g for g in self.groups)

    def column(self, table: _Table, prop: str, reversed_: bool, direct: bool, terms: list) -> str:
        key = (table.name, prop, reversed_, direct)
        if key in self.columns:
            return self.columns[key]
        if len(terms) == 1 and terms[0][0].kind != "stated" and terms[0][1] == [frozenset()]:
            self.columns[key] = terms[0][0].flag          # a path's or a closure's own field already says exactly this
            return terms[0][0].flag
        name = f"{_cap(prop)}{'StatedHere' if direct else 'Holds'}{'Reversed' if reversed_ else ''}"
        parts, rules = [], set()
        for atom, ways in terms:
            for way in sorted(ways, key=lambda w: (len(w), sorted(w))):
                kinds = {t for t in way if not t.startswith("in:")}
                cells = [f"{{{{{atom.flag}}}}}"] + [f"{{{{{self.is_in(table, t[3:]) if t.startswith('in:') else self.switch(table, t)}}}}}"
                                                    for t in sorted(way, key=lambda t: (not t.startswith("in:"), t))]
                if kinds and not self.self_links:
                    cells.append(f"{{{{{table.frm}}}}} <> {{{{{table.to}}}}}")
                rules |= kinds
                parts.append(_and(cells))
        ends = f"{table.to} to {table.frm}" if reversed_ else f"{table.frm} to {table.to}"
        by = f" by the rules {', '.join(sorted(rules))}" if rules else ""
        words = (f"TRUE when this row makes {prop} true from {ends}: stated, or concluded{by}." if rules
                 else f"TRUE when this row states {prop} from {ends}.")
        self.new(table, _field(name, "boolean", "calculated", words, formula=f"=IF({_or(parts)}, TRUE())"))
        self.columns[key] = name
        self.rules_of[(table.name, name)] = set(rules) | {r for atom, _ in terms for r in self.rules_of.get((table.name, atom.flag), set())}
        return name

    # ------------------------------------------------------------------ chains
    def member_field(self, table: _Table, head: str, c: str, key: str, name: str, words: str, kind: str) -> str:
        """A yes/no lookup on ``table``: whether the individual at its field ``key`` is a member of the class ``c``. Its formula
        is written once the classes are (``after_classes``: a class may be defined by a derived value, which reads the links)."""
        field = self.new(table, _field(name, "boolean", "lookup", words, formula=None))
        self.middles.append((table, head, c, field, key, kind))
        return field

    def chain(self, head: str, group: set):
        links = self.chains[head]
        q, r = links[0], (links[1] if len(links) == 2 else None)
        upper, lower = self.final[q], (self.final[r] if r else None)
        start = self.start.get(head)
        name = f"{_cap(head)}Paths"
        if name in self.rb:
            raise ReasoningError(f"The rulebook already has a table named {name}")
        key = f"{name}Id"
        look = lambda field, via, src: (f"=INDEX({src.table.name}!{{{{{field}}}}}, MATCH({{{{{via}}}}}, "   # noqa: E731
                                        f"{src.table.name}!{{{{{src.table.key}}}}}, 0))")
        if lower is None:
            # A chain of one link, from a class: one path for each row that makes q true, holding where it begins at a member.
            schema = [
                _field(key, "string", "raw", f"One way {head} could follow: a row that makes {q} true, from a {start}."),
                _field("Upper", "string", "relationship", f"The row that makes {q} true.", RelatedTo=upper.table.name),
                _field("PathStart", "string", "lookup", f"Where the path begins: who the {q} fact is said of.", formula=look(upper.frm, "Upper", upper)),
                _field("PathEnd", "string", "lookup", f"Where the path ends: what the {q} fact links to.", formula=look(upper.to, "Upper", upper)),
                _field("UpperHolds", "boolean", "lookup", f"Whether the {q} fact holds.", formula=look(upper.holds, "Upper", upper)),
            ]
            description = f"{head}: every row that makes {q} true. A path holds when it does and it begins at a {start}."
        else:
            schema = [
                _field(key, "string", "raw", f"One way {head} could follow: a row that makes {q} true, then a row that makes {r} true."),
                _field("Upper", "string", "relationship", f"The row that makes {q} true.", RelatedTo=upper.table.name),
                _field("Lower", "string", "relationship", f"The row that makes {r} true.", RelatedTo=lower.table.name),
                _field("PathStart", "string", "lookup", f"Where the path begins: who the {q} fact is said of.", formula=look(upper.frm, "Upper", upper)),
                _field("Middle", "string", "lookup", f"Where the {q} fact ends.", formula=look(upper.to, "Upper", upper)),
                _field("LowerStart", "string", "lookup", f"Where the {r} fact begins.", formula=look(lower.frm, "Lower", lower)),
                _field("PathEnd", "string", "lookup", f"Where the path ends: what the {r} fact links to.", formula=look(lower.to, "Lower", lower)),
                _field("UpperHolds", "boolean", "lookup", f"Whether the {q} fact holds.", formula=look(upper.holds, "Upper", upper)),
                _field("LowerHolds", "boolean", "lookup", f"Whether the {r} fact holds.", formula=look(lower.holds, "Lower", lower)),
            ]
            description = f"{head}: every pair of rows that meet, a {q} fact then a {r} fact. A path holds when both do."
        body = {"Description": description, "schema": schema, "data": []}
        self.rb[name] = body
        table = _Table(name, body, key, "PathStart", "PathEnd")
        table.upper, table.lower = upper, lower
        self.tables[name] = table
        self.generated += [(name, f["name"]) for f in schema]
        self.prepare(table)
        terms = []
        if lower is not None:
            meets = "{{Middle}} = {{LowerStart}}" if self.self_links else "AND({{Middle}} = {{LowerStart}}, {{PathStart}} <> {{PathEnd}})"
            self.new(table, _field("Meets", "boolean", "calculated", "Whether the first fact ends where the second begins"
                                   + ("." if self.self_links else ", and the path does not come back to where it began."),
                                   formula=f"={meets}"))
            terms.append("{{Meets}}")
        elif not self.self_links:
            self.new(table, _field("Meets", "boolean", "calculated", "Whether the path does not come back to where it began.",
                                   formula="={{PathStart}} <> {{PathEnd}}"))
            terms.append("{{Meets}}")
        on = self.switch(table, "chain")
        terms += [f"{{{{{on}}}}}", "{{UpperHolds}}"] + (["{{LowerHolds}}"] if lower is not None else [])
        through = self.through.get(head)
        if start:
            terms.append("{{" + self.member_field(table, head, start, "PathStart", f"StartIs{_cap(start)}",
                                                  f"Whether the individual the path begins at (PathStart) is a {start}: the chain is from it.",
                                                  "from") + "}}")
        if through:
            terms.append("{{" + self.member_field(table, head, through, "Middle", f"MiddleIs{_cap(through)}",
                                                  f"Whether the individual between the two facts (Middle) is a {through}: the chain goes through it.",
                                                  "through") + "}}")
        facts = "both facts hold" if lower is not None else f"the {q} fact holds"
        self.new(table, _field("Holds", "boolean", "calculated", f"TRUE when this path makes {head} true from PathStart to PathEnd: "
                               + facts + (f", it begins at a {start}" if start else "")
                               + (f", the individual between them is a {through}" if through else "")
                               + ("," if start or through else "") + " and the Property chain rule is on.",
                               formula=f"=IF({_and(terms)}, TRUE())"))
        if lower is None:
            for up_id, (a, b) in sorted(self.ends_of(upper).items()):
                if a == b and not self.self_links:
                    continue
                body["data"].append({key: up_id, "Upper": up_id, WORLD: WORLD_ID})
                table.ends[up_id] = (a, b)
        else:
            starts = defaultdict(list)
            for low_id, (a, b) in self.ends_of(lower).items():
                starts[a].append((low_id, b))
            for up_id, (a, middle) in sorted(self.ends_of(upper).items()):
                for low_id, b in sorted(starts.get(middle, [])):
                    if a == b and not self.self_links:
                        continue
                    row_id = f"{up_id}~{low_id}"
                    body["data"].append({key: row_id, "Upper": up_id, "Lower": low_id, WORLD: WORLD_ID})
                    table.ends[row_id] = (a, b)
        self.rules_of[(name, "Holds")] = {"chain"}
        self.atoms.append(_Atom(table, "Holds", False, head, "path"))

    def recursion(self, head: str, group: set):
        """None for a chain of two properties known before its head. For a chain whose head is one of its own two links
        (located in, then part of, gives located in), which link the head is and the other one: a closure computes it.
        Any other chain that reads what its head makes true is refused by name."""
        links = self.chains[head]
        if not any(link in group for link in links):
            return None
        if len(links) == 1:
            raise ReasoningError(f"The chain of {head} ({links[0]}, from {self.start.get(head)}) reads a property that {head} itself "
                                 "makes true: a chain of one link reads a property known before its head, which the fields of a "
                                 "rulebook can compute; this recursion they cannot")
        q, r = links
        refused = ReasoningError(f"The chain of {head} ({q}, {r}) reads a property that {head} itself makes true: a recursion "
                                 "other than a transitive property's own or a chain that extends its own head by one link, "
                                 "which the fields of a rulebook cannot compute")
        if (q in group) == (r in group) or head not in (q, r) or head in self.transitive or self.props[head]["inverse_of"]:
            raise refused
        if any(p != head and (p in self.transitive or p in self.chains) for p in group):
            raise refused
        # Within the group only an inverse may make one property true from another: anything else (a symmetric head, two
        # properties that are subproperties of each other) feeds the chain's conclusions back in a way one closure does not follow.
        if any(m in group and kind != "inverse" for n in group for m, _, kind in self.rules[n]):
            raise refused
        if head in self.through:
            # (extend() runs over steps that know no individual between two links: a class there would be left out unsaid)
            raise ReasoningError(f"The chain of {head} ({q}, {r}) goes through the class {self.through[head]} (ChainThrough) and its "
                                 f"head is one of its own links: a chain that extends its own head is computed by a closure over "
                                 "its steps, which does not read a class between two links. Not written here")
        if q == head and head in self.start:
            raise ReasoningError(f"The chain of {head} ({q}, {r}) is from the class {self.start[head]} (ChainFrom) and its head is its "
                                 "own first link: a chain from a class extends its own head when the head is its second link "
                                 f"({r if r != head else 'another property'}, then {head}). Not written here")
        return ("first", r) if q == head else ("second", q)

    def ends_of(self, source: _Source) -> dict:
        return {k: ((b, a) if source.reversed else (a, b)) for k, (a, b) in source.table.ends.items()}

    # ------------------------------------------------------------------ one table for each property's facts
    def gather(self, prop: str):
        """Every fact of a property is a row of the property's own table, with one field that says it holds. A fact
        another table makes true (a subproperty's row, a chain's path) needs a row here to be true of: the rows are
        written with the data, one for each pair of ends some row elsewhere names, and the formula decides which hold.
        A transitive property has a row for every pair a path of direct links can join, and its closure over them."""
        table, backwards = self.home(prop)
        sources = self.direct(prop)
        own = [s for s in sources if s.table is table and s.reversed == backwards]
        foreign = [s for s in sources if not (s.table is table and s.reversed == backwards)]
        transitive, linear = prop in self.transitive, prop in self.linear
        rules = {r for s in sources for r in self.rules_of.get((s.table.name, s.holds), ())}
        if not foreign and not transitive and not linear:
            self.final[prop] = own[0]
            return
        self.prepare(table)
        stated = [f["name"] for f in table.body["schema"] if f["type"] == "raw" and f["datatype"] == "boolean"]
        have = set(table.ends.values())
        if linear:
            ids = [r[INDIVIDUAL_KEY] for r in self.rb[INDIVIDUALS]["data"]]
            wanted = [(a, b) for a in ids for b in ids]
        elif transitive:
            # Every link that could hold directly (a row here, or a pair some row of another table makes true), closed over: switches
            # only take links away, so a pair this does not reach can never hold. Until 2026-12-19 every pair of individuals was a row
            # (a world of 257: 65,792 rows, 94 percent of them never true, and Postgres closed over the whole world again for each).
            direct = set(have) | {(pair[1], pair[0]) if backwards else pair for s in foreign for pair in self.ends_of(s).values()}
            wanted = sorted(_reachable(direct))
        else:
            wanted = sorted({(pair[1], pair[0]) if backwards else pair for s in foreign for pair in self.ends_of(s).values()})
        owner = next(p for p, t in self.owner.items() if t is table)
        for a, b in wanted:
            if (a == b and not self.self_links) or (a, b) in have:
                continue
            row_id = f"{a}|{owner}|{b}"
            table.body["data"].append({table.key: row_id, table.frm: a, table.to: b, **{f: False for f in stated}, WORLD: WORLD_ID})
            table.ends[row_id] = (a, b)
            have.add((a, b))
        mine = (table.to, table.frm) if backwards else (table.frm, table.to)
        suffix = "Reversed" if backwards else ""
        terms = [f"{{{{{s.holds}}}}}" for s in own]
        for src in foreign:
            count = self.new(table, _field(f"{_cap(prop)}From{src.table.name}{'Reversed' if src.reversed else ''}Count", "integer", "aggregation",
                                           f"How many rows of {src.table.name} make {prop} true between this row's two ends.",
                                           formula=f"=COUNTIFS({src.ends_criteria(f'{{{{{mine[0]}}}}}', f'{{{{{mine[1]}}}}}')}, "
                                                   f"{src.table.name}!{{{{{src.holds}}}}}, TRUE())"))
            terms.append(f"{{{{{count}}}}} > 0")
        if linear:
            return self.extend(prop, table, terms, rules)
        if not transitive:
            ends = f"{table.to} to {table.frm}" if backwards else f"{table.frm} to {table.to}"
            final = self.new(table, _field(f"{_cap(prop)}Holds{suffix}", "boolean", "calculated",
                                           f"TRUE when {prop} holds from {ends}: stated here, or made true by a row of another table.",
                                           formula=f"=IF({_or(terms)}, TRUE())"))
            self.rules_of[(table.name, final)] = rules
            self.final[prop] = _Source(table, backwards, final)
            return
        directly = self.new(table, _field("HoldsDirectly", "boolean", "calculated",
                                          f"TRUE when {prop} holds between this row's two ends without the Transitive rule: "
                                          "stated, or concluded by the other rules. These are the links the closure runs over.",
                                          formula=f"=IF({_or(terms or ['FALSE()'])}, TRUE())"))
        self.new(table, _field(f"{_cap(prop)}Closure", "string", "closure",
                               f"The transitive closure of {prop}: every pair joined by one or more direct links.",
                               EdgeTable=table.name, FromColumn=table.frm, ToColumn=table.to, EdgeFilterColumn=directly))
        view = closure_view(table.name, directly)
        if len(view) > 63:
            raise ReasoningError(f"The closure of {prop} would be the view {view}, {len(view)} characters: Postgres keeps 63 of an "
                                 "identifier and would cut it. Give the property a shorter name.")
        reached = self.new(table, _field(f"{_cap(prop)}ReachCount", "integer", "aggregation",
                                         f"1 when the closure of {prop} joins this row's two ends, by any number of links.",
                                         formula=f"=COUNTIFS({view}!{{{{FromId}}}}, {{{{{table.frm}}}}}, {view}!{{{{ToId}}}}, {{{{{table.to}}}}})"))
        on = self.switch(table, "transitive")
        final = self.new(table, _field(f"{_cap(prop)}Holds", "boolean", "calculated",
                                       f"TRUE when {prop} holds between this row's two ends: directly, or over any number of links "
                                       "when the Transitive rule is on.",
                                       formula=f"=IF(OR({{{{{directly}}}}}, AND({{{{{on}}}}}, {{{{{reached}}}}} > 0)), TRUE())"))
        table.transitive = prop
        self.rules_of[(table.name, final)] = rules | {"transitive"}
        self.final[prop] = _Source(table, False, final)
        self.atoms.append(_Atom(table, final, False, prop, "final"))

    def extend(self, prop: str, table: _Table, terms: list, rules: set):
        """A chain whose head is one of its own links: P from P then R (or from Q then P). What it concludes is a direct
        link of P followed by any number of R links, which is a closure over one table of steps: each direct link of P
        as a step out of a starting point of its own ("from:<individual>"), and each R link as a step between
        individuals. Which rows are steps is structure, written with the data; the formula of a step says whether it
        holds, and the closure does the rest, to any depth."""
        which, other = self.linear[prop]
        link = self.final[other]
        directly = self.new(table, _field("HoldsDirectly", "boolean", "calculated",
                                          f"TRUE when {prop} holds between this row's two ends without its chain: stated, or "
                                          "concluded by the other rules. These are the links the chain extends.",
                                          formula=f"=IF({_or(terms or ['FALSE()'])}, TRUE())"))
        name, mark = f"{_cap(prop)}Steps", ("from:" if which == "first" else "to:")
        if name in self.rb:
            raise ReasoningError(f"The rulebook already has a table named {name}")
        key = f"{name}Id"
        look = lambda field, via, t: f"=INDEX({t.name}!{{{{{field}}}}}, MATCH({{{{{via}}}}}, {t.name}!{{{{{t.key}}}}}, 0))"   # noqa: E731
        schema = [
            _field(key, "string", "raw", f"One step the chain of {prop} can take."),
            _field("OwnLink", "string", "relationship", f"The {prop} link this step is, when it is one.", RelatedTo=table.name),
            _field("OtherLink", "string", "relationship", f"The {other} link this step is, when it is one.", RelatedTo=link.table.name),
            _field("StepFrom", "string", "raw", f"Where the step begins: an individual, or for a {prop} link its own starting point ({mark}<individual>)."
                   if which == "first" else "Where the step begins: an individual."),
            _field("StepTo", "string", "raw", "Where the step ends: an individual." if which == "first"
                   else f"Where the step ends: an individual, or for a {prop} link its own end point ({mark}<individual>)."),
            _field("OwnHolds", "boolean", "lookup", f"Whether the {prop} link holds without the chain.", formula=look(directly, "OwnLink", table)),
            _field("OtherHolds", "boolean", "lookup", f"Whether the {other} link holds.", formula=look(link.holds, "OtherLink", link.table)),
        ]
        start = self.start.get(prop)       # (recursion() lets a From through only when the head is the second link)
        if start:
            schema.append(_field("Holds", "boolean", "calculated", f"TRUE when the link this step is holds: a {prop} link, or a {other} "
                                 f"link from a {start} (the chain is from {start}: each {other} link it runs over begins at one).",
                                 formula=f"=IF(OR({{{{OwnHolds}}}}, AND({{{{OtherHolds}}}}, {{{{StartIs{_cap(start)}}}}})), TRUE())"))
        else:
            schema.append(_field("Holds", "boolean", "calculated", "TRUE when the link this step is holds.", formula="=IF(OR({{OwnHolds}}, {{OtherHolds}}), TRUE())"))
        body = {"Description": f"The steps the chain of {prop} runs over: each direct {prop} link, and each {other} link"
                               + (f" that begins at a {start}." if start else "."), "schema": schema, "data": []}
        self.rb[name] = body
        steps = _Table(name, body, key, "StepFrom", "StepTo")
        steps.steps = True
        self.tables[name] = steps
        self.generated += [(name, f["name"]) for f in schema]
        if start:
            self.member_field(steps, prop, start, "StepFrom", f"StartIs{_cap(start)}",
                              f"Whether the individual the step begins at (StepFrom) is a {start}: a {other} step holds only from one.", "from")
        self.prepare(steps)
        self.new(steps, _field(f"{name}Closure", "string", "closure", f"Every place the chain of {prop} reaches, by any number of steps.",
                               EdgeTable=name, FromColumn="StepFrom", ToColumn="StepTo", EdgeFilterColumn="Holds"))
        for row_id, (a, b) in sorted(table.ends.items()):
            body["data"].append({key: f"own~{row_id}", "OwnLink": row_id, "OtherLink": None, WORLD: WORLD_ID,
                                 "StepFrom": mark + a if which == "first" else a, "StepTo": b if which == "first" else mark + b})
        for row_id, (a, b) in sorted(self.ends_of(link).items()):
            body["data"].append({key: f"other~{row_id}", "OwnLink": None, "OtherLink": row_id, WORLD: WORLD_ID, "StepFrom": a, "StepTo": b})
        view = closure_view(name, "Holds")
        if len(view) > 63:
            raise ReasoningError(f"The chain of {prop} would be the view {view}, {len(view)} characters: Postgres keeps 63 of an "
                                 "identifier and would cut it. Give the property a shorter name.")
        marked = self.new(table, _field("ChainKey", "string", "calculated", "This row's end as the chain's steps name it.",
                                        formula=f'=CONCAT("{mark}", {{{{{table.frm if which == "first" else table.to}}}}})'))
        frm, to = (marked, table.to) if which == "first" else (table.frm, marked)
        reached = self.new(table, _field(f"{_cap(prop)}ReachCount", "integer", "aggregation",
                                         f"1 when the chain of {prop} joins this row's two ends, by any number of {other} links.",
                                         formula=f"=COUNTIFS({view}!{{{{FromId}}}}, {{{{{frm}}}}}, {view}!{{{{ToId}}}}, {{{{{to}}}}})"))
        on = self.switch(table, "chain")
        final = self.new(table, _field(f"{_cap(prop)}Holds", "boolean", "calculated",
                                       f"TRUE when {prop} holds between this row's two ends: directly, or over any number of {other} "
                                       "links when the Property chain rule is on.",
                                       formula=f"=IF(OR({{{{{directly}}}}}, AND({{{{{on}}}}}, {{{{{reached}}}}} > 0)), TRUE())"))
        self.rules_of[(table.name, final)] = rules | {"chain"}
        self.final[prop] = _Source(table, False, final)
        self.atoms.append(_Atom(table, final, False, prop, "final"))

    # ------------------------------------------------------------------ derived values
    def derive(self):
        """Each derived value (an ERBFields property row with a ValueFormula): its column of Individuals computed by the
        formula, its ontology names (``REFERENCE``) written as the tables' own fields. A value along a link reads the
        link's facts that HOLD (stated or concluded), through a lookup on the link's own rows and a count and an
        aggregation on Individuals, each a field of its own: a substrate computes a lookup or an aggregation as the
        whole formula of a field. Refused by name: a name that is not a value or a link of the ontology, a value along
        a link that is no number, a table's field written directly, TODAY(), and derived values that read each other."""
        if not self.derived:
            return
        people = self.people
        datatype_of = lambda column: next(f for f in people.body["schema"] if f["name"] == column).get("datatype")  # noqa: E731

        def column_of(prop: str, where: str) -> str:
            if prop in self.props:
                raise ReasoningError(f"The derived value {where} reads {{{{{prop}}}}}, which links two individuals: write "
                                     f"{{{{{prop}.<a value>}}}} for a value at its other end, or COUNT({{{{{prop}}}}})")
            if prop not in self.value_props:
                raise ReasoningError(f"The derived value {where} reads {{{{{prop}}}}}, which is no value property of the ontology")
            table, _, field = self.value_props[prop]
            if table != INDIVIDUALS:
                raise ReasoningError(f"The derived value {where} reads {prop}, which holds several values for one individual: "
                                     "a formula reads one value of each individual")
            return field

        def reads(prop: str) -> set:
            body = self.derived[prop]["formula"]
            out = set()
            for m in REFERENCE.finditer(body):
                named = m.group(3) or m.group(8) or (m.group(7) if not m.group(8) else None)
                if named in self.derived:
                    out.add(named)
                for c in CONDITION.finditer((m.group(4) or "") + (m.group(6) or "")):
                    out |= {n for n in (c.group(2), c.group(4)) if n in self.derived}
            return out

        order, state = [], {}

        def visit(prop, path):
            if state.get(prop) == "done":
                return
            if state.get(prop) == "on":
                raise ReasoningError(f"The derived values {', '.join(path[path.index(prop):] + [prop])} read each other: "
                                     "a value computed from itself, which the fields of a rulebook cannot compute")
            state[prop] = "on"
            for other in sorted(reads(prop)):
                visit(other, path + [prop])
            state[prop] = "done"
            order.append(prop)

        for prop in sorted(self.derived):
            visit(prop, [])

        for prop in order:
            info = self.derived[prop]
            text = info["formula"].strip()
            body = text[1:] if text.startswith("=") else text
            if re.search(r"\w+!\{\{", body):
                raise ReasoningError(f"The derived value {prop} writes a table's field ({body}): a derived value names the "
                                     "ontology's values and links ({{value}}, {{link.value}}), never a table")
            guards = []
            conditioned, aggregations = [0], [0]        # this value's condition fields named by number, and its aggregations with conditions

            def guard(term):
                if term not in guards:
                    guards.append(term)

            def along(link: str, value_prop: str) -> tuple:
                """(the link's source, the looked-up value's field on its rows, the yes/no field that says the row counts)."""
                if link not in self.props:
                    raise ReasoningError(f"The derived value {prop} reads {{{{{link}.{value_prop}}}}}: {link} is no link property of the ontology")
                column = column_of(value_prop, prop)
                if datatype_of(column) not in NUMBERS:
                    raise ReasoningError(f"The derived value {prop} reads {value_prop} along {link}, whose values are "
                                         f"{datatype_of(column)}: a value read along a link is a number")
                src = self.final[link]
                table, theirs = src.table, src.to
                looked = f"{theirs}{_cap(column)}"
                if not table.has(looked):
                    self.new(table, _field(looked, datatype_of(column), "lookup", f"The {value_prop} of the individual at {theirs}.",
                                           formula=f"=INDEX({INDIVIDUALS}!{{{{{column}}}}}, MATCH({{{{{theirs}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"))
                counts = f"{_cap(link)}With{_cap(column)}"
                if not table.has(counts):
                    self.new(table, _field(counts, "boolean", "calculated",
                                           f"TRUE when this row makes {link} true and the individual it links to says {value_prop}.",
                                           formula=f'=IF(AND({{{{{src.holds}}}}}, {{{{{looked}}}}} <> ""), TRUE())'))
                return src, column, looked, counts

            def on_people(name, typ, datatype, words, formula):
                if not people.has(name):
                    self.new(people, _field(name, datatype, typ, words, formula=formula))
                return name

            def lookup_on(table: _Table, end: str, column: str, what: str) -> str:
                """The value ``column`` of the individual at ``end`` of a link's row, looked up on the row."""
                looked = f"{end}{_cap(column)}"
                if not table.has(looked):
                    self.new(table, _field(looked, datatype_of(column), "lookup", f"The {what} of the individual at {end}.",
                                           formula=f"=INDEX({INDIVIDUALS}!{{{{{column}}}}}, MATCH({{{{{end}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"))
                return looked

            def conditions(link: str, text: str) -> tuple:
                """(the criteria that keep only the link's rows meeting each condition, the name of a field that aggregates with them,
                and the words they add to its description). Each condition is a yes/no field of the link's own rows: TRUE when both sides
                are said and compare, named for what it compares (InForceFromAtMostCheckDoneAt). An aggregation with conditions is named for
                the derived value that reads it and its place there (RideMinCmSum1): a name made of the link, the value and every condition
                outgrows the 63 characters Postgres keeps of a column's name, and two such names would then be one column."""
                criteria, words = [], []
                for c in CONDITION.finditer(text or ""):
                    c_link, c_value, op, c_own, c_now, c_number = c.groups()
                    said_as = c.group(0)
                    if c_link != link:
                        raise ReasoningError(f"The derived value {prop} adds up along {link} where {said_as}: a condition reads a value at the "
                                             f"far end of the same link, {{{{{link}.<a value>}}}}")
                    if link not in self.props:
                        raise ReasoningError(f"The derived value {prop} reads {{{{{link}}}}}, which is no link property of the ontology")
                    src = self.final[link]
                    table = src.table
                    column = column_of(c_value, prop)
                    left, left_type = lookup_on(table, src.to, column, c_value), datatype_of(column)
                    if c_own is not None:
                        own_column = column_of(c_own, prop)
                        right, right_type, right_name = lookup_on(table, src.frm, own_column, c_own), datatype_of(own_column), _cap(c_own)
                        right_term = f"{{{{{right}}}}}"
                    elif c_now:
                        if self.clock is None:
                            raise ReasoningError(f"The derived value {prop} reads NOW(), the world's clock, and the ontology has no clock "
                                                 f"(the fields {', '.join(n for n, _, _ in CLOCK)} of its one world row)")
                        self.prepare(table)
                        right, right_type, right_name = WORLD_NOW, "datetime", "Now"
                        if not table.has(right):
                            self.new(table, _field(right, "datetime", "lookup", f"The world's now, from the one row of {WORLD}.",
                                                   formula=f"=INDEX({WORLD}!{{{{{WORLD_NOW}}}}}, MATCH({{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, 0))"))
                        right_term = f"{{{{{right}}}}}"
                    else:
                        right, right_type, right_term = None, "number", c_number
                        right_name = c_number.replace("-", "Minus").replace(".", "Point")
                    timed = (left_type == "datetime", right_type == "datetime")
                    if timed[0] != timed[1] or (not timed[0] and (left_type not in NUMBERS or right_type not in NUMBERS)):
                        raise ReasoningError(f"The derived value {prop} compares {said_as}: {left_type} with {right_type}, a time with a number "
                                             "(a condition compares a time with a time, or a number with a number)")
                    said = [_said(table, left)] + ([_said(table, right)] if right is not None else [])
                    test = (f'DATETIME_DIFF({right_term}, {{{{{left}}}}}, "seconds") {MIRRORED[op]} 0' if timed[0]
                            else f"{{{{{left}}}}} {op} {right_term}")
                    name = f"{_cap(c_value)}{CONDITION_WORDS[op]}{right_name}"
                    if not fits(name):
                        conditioned[0] += 1
                        name = f"{_cap(prop)}Condition{conditioned[0]}"
                    if not fits(name):
                        raise ReasoningError(f"The derived value {prop} has a condition ({said_as}) whose field would be named {name}, "
                                             f"{len(_snake(name))} characters as a column: Postgres keeps 63 of a name. Give {prop} a shorter name")
                    if not table.has(name):
                        self.new(table, _field(name, "boolean", "calculated",
                                               f"TRUE when the {c_value} at {src.to} is {COMPARE_WORDS.get(op, 'the same as')} "
                                               f"{'the world' + chr(39) + 's now' if c_now else (c_own + ' at ' + src.frm if c_own else c_number)}, both said.",
                                               formula=f"=IF(AND({', '.join(said + [test])}), TRUE())"))
                    criteria.append(f"{table.name}!{{{{{name}}}}}, TRUE()")
                    words.append(said_as)
                if not criteria:
                    return "", None, ""
                aggregations[0] += 1
                return ("".join(f", {c}" for c in criteria), f"{_cap(prop)}{{}}{aggregations[0]}",
                        f" whose far end meets {' and '.join(words)}")

            def replace(m) -> str:
                aggregate, a_link, a_value, a_conditions, counted, c_conditions, own, own_value, clock = m.groups()
                if aggregate:
                    src, column, looked, counts = along(a_link, a_value)
                    more, where, whose = conditions(a_link, a_conditions)
                    mine = src.frm
                    criteria = f"{src.table.name}!{{{{{mine}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, {src.table.name}!{{{{{counts}}}}}, TRUE(){more}"
                    name = on_people(where.format(aggregate.title()) if where else f"{_cap(a_link)}{_cap(column)}{aggregate.title()}", "aggregation",
                                     "number" if aggregate == "SUM" else datatype_of(column),
                                     f"The {aggregate.lower()} of {a_value} over the {a_link} links of this individual that hold{whose}.",
                                     f"={AGGREGATED[aggregate]}({src.table.name}!{{{{{looked}}}}}, {criteria})")
                    if aggregate != "SUM":
                        many = on_people(where.format(aggregate.title()) + "Count" if where else f"{_cap(a_link)}{_cap(column)}Count", "aggregation", "integer",
                                         f"How many {a_link} links of this individual hold and reach a {a_value}{whose}.",
                                         f"=COUNTIFS({criteria})")
                        guard(f"{{{{{many}}}}} > 0")
                    return f"{{{{{name}}}}}"
                if counted:
                    if counted not in self.props:
                        raise ReasoningError(f"The derived value {prop} counts {{{{{counted}}}}}, which is no link property of the ontology")
                    src = self.final[counted]
                    more, where, whose = conditions(counted, c_conditions)
                    name = on_people(where.format("Count") if where else f"{_cap(counted)}AsSubjectCount", "aggregation", "integer",
                                     f"How many {counted} facts hold with this individual as their subject{whose}.",
                                     f"=COUNTIFS({src.table.name}!{{{{{src.frm}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, "
                                     f"{src.table.name}!{{{{{src.holds}}}}}, TRUE(){more})")
                    return f"{{{{{name}}}}}"
                if clock:
                    if clock == "TODAY":
                        raise ReasoningError(f"The derived value {prop} reads TODAY(): the world's clock is read with NOW()")
                    if self.clock is None:
                        raise ReasoningError(f"The derived value {prop} reads NOW(), the world's clock, and the ontology has no clock "
                                             f"(the fields {', '.join(n for n, _, _ in CLOCK)} of its one world row)")
                    self.prepare(people)
                    on_people(WORLD_NOW, "lookup", "datetime", f"The world's now, from the one row of {WORLD}.",
                              f"=INDEX({WORLD}!{{{{{WORLD_NOW}}}}}, MATCH({{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, 0))")
                    guard(f'{{{{{WORLD_NOW}}}}} <> ""')
                    return f"{{{{{WORLD_NOW}}}}}"
                if own_value:
                    src, column, looked, counts = along(own, own_value)
                    criteria = f"{src.table.name}!{{{{{src.frm}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, {src.table.name}!{{{{{counts}}}}}, TRUE()"
                    many = on_people(f"{_cap(own)}{_cap(column)}Count", "aggregation", "integer",
                                     f"How many {own} links of this individual hold and reach a {own_value}.", f"=COUNTIFS({criteria})")
                    one = on_people(f"{_cap(own)}{_cap(column)}", "aggregation", datatype_of(column),
                                    f"The {own_value} at the other end of this individual's {own} link, when exactly one holds "
                                    f"(read with {many}).", f"=MAXIFS({src.table.name}!{{{{{looked}}}}}, {criteria})")
                    guard(f"{{{{{many}}}}} = 1")
                    return f"{{{{{one}}}}}"
                column = column_of(own, prop)
                guard(_said(people, column))
                return f"{{{{{column}}}}}"

            translated = REFERENCE.sub(replace, body)
            field = next(f for f in people.body["schema"] if f["name"] == info["field"])
            field["type"] = "calculated"
            field["formula"] = f"=IF({_and(guards)}, {translated})" if guards else f"={translated}"
            info["guards"], info["translated"] = guards, translated        # (a domain's membership joins the guards: after_classes)
            field["Description"] = (f"{prop}, derived: {text if text.startswith('=') else '=' + text}"
                                    + (" (blank while a value it reads is blank)." if guards else "."))

    # ------------------------------------------------------------------ classes
    def class_fields(self):
        people = self.people
        self.prepare(people)
        # A stated class is the stored field; the class itself is what is stated or concluded.
        renamed = {}
        for c, info in self.classes.items():
            if info["defined"] or info.get("virtual"):
                continue
            old, new = info["field"], f"IsStated{_cap(c)}"
            if people.has(new):
                raise ReasoningError(f"{INDIVIDUALS} already has a field named {new}")
            for f in people.body["schema"]:
                if f["name"] == old:
                    f["name"], f["Description"] = new, f"Stated to be a {c} (rdf:type)."
            for row in people.body["data"]:
                if old in row:
                    row[new] = row.pop(old)
            people.names.discard(old)
            people.names.add(new)
            info["row"]["FieldName"], info["row"]["ERBFieldId"] = new, f"{INDIVIDUALS}.{new}"
            renamed[c] = new
        # What a definition says in passing: a member of a defined class is a member of each class it is the
        # intersection of. Those classes read the defined class WITHOUT its definition (which reads them).
        parts = {c: set(_list(said.get("IntersectionOf"))) for c, said in self.defined.items()}
        narrower = defaultdict(set)
        for n, broader in self.kinds.items():
            for b in broader:
                if b != n:
                    narrower[b].add(n)
        for c, into in parts.items():
            for b in into:
                narrower[b].add(c)
        groups = self.class_order(narrower)
        group_of = self.group_of = {c: g for g in groups for c in g}
        for c in self.defined:
            if len(group_of[c]) > 1:
                raise ReasoningError(f"{c} is defined and is also a kind of a class that is a kind of it ({', '.join(sorted(group_of[c] - {c}))}): "
                                     "a class defined through itself, which the fields of a rulebook cannot compute")
        final, pre, self.concluded_class = {}, {}, {}
        for c, info in self.classes.items():
            if info["defined"]:
                final[c] = pre[c] = info["field"]
        self.final_class = final

        def own(c) -> list:
            """What says the individual is of the class without any other class: stated, or by a domain or range."""
            evidence = []
            for role, props in (("subject", self.domain.get(c, [])), ("object", self.range.get(c, []))):
                for p in sorted(set(props)):
                    src = self.final[p]
                    end = src.frm if role == "subject" else src.to
                    count = f"{_cap(p)}As{_cap(role)}Count"
                    if not people.has(count):
                        self.new(people, _field(count, "integer", "aggregation",
                                                f"How many {p} facts hold with this individual as their {role}.",
                                                formula=f"=COUNTIFS({src.table.name}!{{{{{end}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, "
                                                        f"{src.table.name}!{{{{{src.holds}}}}}, TRUE())"))
                    evidence.append(f"{{{{{count}}}}} > 0")
            for table, field in sorted(self.value_domains.get(c, [])):
                if table == INDIVIDUALS:
                    evidence.append(_said(people, field))
                else:
                    count = f"{table}Count"
                    if not people.has(count):
                        self.new(people, _field(count, "integer", "aggregation", f"How many rows of {table} are about this individual.",
                                                formula=f"=COUNTIFS({table}!{{{{{field}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}})"))
                    evidence.append(f"{{{{{count}}}}} > 0")
            terms = [f"{{{{{renamed[c]}}}}}"] if c in renamed else []
            if evidence:
                on = self.switch(people, "domain")
                by = self.new(people, _field(f"Is{_cap(c)}ByDomain", "boolean", "calculated",
                                             f"TRUE when a property whose domain or range is {c} is said of, or links to, this "
                                             "individual, and the Domain and range rule is on.",
                                             formula=f"=AND({{{{{on}}}}}, {_or(evidence)})"))
                terms.append(f"{{{{{by}}}}}")
            return terms

        building = self.building = []
        unknown = sorted(set(self.given_closures) - {str(r[INDIVIDUAL_KEY]) for r in people.body["data"]})
        if unknown:
            raise ReasoningError(f"A closure is stated of {', '.join(unknown)}, which {INDIVIDUALS} does not have")
        for prop in sorted({p for props in self.given_closures.values() for p in props}):
            if prop not in self.props:
                raise ReasoningError(f"A closure is stated of {prop}, which is no property that links two individuals")

        def before_definition(c) -> str:
            """The class without its own definition: stated, by a domain or range, or by a narrower class (for classes
            that are kinds of each other, by any of them)."""
            if c in pre:
                return pre[c]
            group = group_of[c]
            if any(("pre", member) in building for member in group):
                raise ReasoningError(f"The classes {', '.join(sorted({x for _, x in building}))} are defined through each other: "
                                     "a recursion the fields of a rulebook cannot compute")
            building.extend(("pre", member) for member in sorted(group))
            mine = {}
            for member in sorted(group):
                terms = own(member)
                mine[member] = terms if len(group) == 1 else [f"{{{{" + self.new(people, _field(
                    f"Is{_cap(member)}Itself", "boolean", "calculated", f"TRUE when this individual is a {member} without the Subclass rule.",
                    formula=self.gated(member, _or(terms)))) + "}}"]
            # Classes that are kinds of each other are one class: what is a kind of any of them is a kind of each.
            inputs = []
            for n in sorted({n for member in group for n in narrower[member]} - group):
                # A class this one is part of the definition of is read without that definition.
                read = before_definition(n) if parts.get(n, set()) & group else whole(n)
                if read is not None:            # a class that is only its definition says nothing without it
                    inputs.append(f"{{{{{read}}}}}")
            for member in sorted(group):
                others = [t for o in sorted(group) if o != member for t in mine[o]]
                terms = list(mine[member])
                if inputs or others:
                    on = self.switch(people, "subclass")
                    by = self.new(people, _field(f"Is{_cap(member)}BySubclass", "boolean", "calculated",
                                                 f"TRUE when this individual is of a class that is a kind of {member}, and the Subclass rule is on.",
                                                 formula=f"=AND({{{{{on}}}}}, {_or(others + inputs)})"))
                    terms.append(f"{{{{{by}}}}}")
                defined = member in self.defined
                if not terms:                   # a class nobody states and nothing else concludes: its definition is all it is
                    pre[member] = None
                    continue
                name = f"Is{_cap(member)}Itself" if defined else f"Is{_cap(member)}"
                words = (f"TRUE when this individual is a {member} without its definition: stated, or concluded by the other rules."
                         if defined else f"TRUE when this individual is a {member}: stated, or concluded.")
                pre[member] = self.new(people, _field(name, "boolean", "calculated", words, formula=self.gated(member, _or(terms))))
                self.rules_of[(INDIVIDUALS, name)] = ({"domain"} if any(people.has(f"Is{_cap(o)}ByDomain") for o in group) else set()) \
                    | ({"subclass"} if inputs or others else set())
                if not defined:
                    final[member] = pre[member]
            del building[-len(group):]
            return pre[c]

        def whole(c) -> str:
            """The class: what it is without its definition, or what its definition says."""
            if c in final:
                return final[c]
            before = before_definition(c)
            if c in final:
                return final[c]
            if ("whole", c) in building:
                raise ReasoningError(f"The classes {', '.join(sorted({x for _, x in building}))} are defined through each other: "
                                     "a recursion the fields of a rulebook cannot compute")
            building.append(("whole", c))
            open_complement = bool(_list(self.defined[c].get(COMPLEMENT))) and not _yes(self.defined[c].get("IsClosedWorld"))
            for read in sorted(set(_list(self.defined[c].get("IntersectionOf"))) | set(_list(self.defined[c].get(UNION)))
                               | (set() if open_complement else set(_list(self.defined[c].get(COMPLEMENT))))     # (an open-world complement reads "proven not", never the class's own field)
                               | {x for x in (self.defined[c].get("SomeValuesFrom"), self.defined[c].get("OnClass"), self.defined[c].get(ONLY)) if x}):
                whole(read)
            terms, _ = self.definition(c)
            closed = " (closed world: counted over the facts in hand)" if self.defined[c].get("MaxCount") is not None else \
                f" (proven not of {', '.join(_list(self.defined[c][COMPLEMENT]))}: an open world's complement)" if open_complement else \
                f" (closed world: of none of {', '.join(_list(self.defined[c][COMPLEMENT]))} over the facts in hand)" if _list(self.defined[c].get(COMPLEMENT)) else ""
            name = f"Is{_cap(c)}"
            if before is None:
                final[c] = self.new(people, _field(name, "boolean", "calculated", f"TRUE when this individual is what {c} is defined as{closed}.",
                                                   formula=self.gated(c, _and(terms))))
                self.rules_of[(INDIVIDUALS, name)] = {"definition"}
            else:
                by = self.new(people, _field(f"Is{_cap(c)}ByDefinition", "boolean", "calculated",
                                             f"TRUE when this individual is what {c} is defined as{closed}.", formula=f"={_and(terms)}"))
                final[c] = self.new(people, _field(name, "boolean", "calculated", f"TRUE when this individual is a {c}: stated, concluded, or by its definition.",
                                                   formula=self.gated(c, f"OR({{{{{before}}}}}, {{{{{by}}}}})")))
                self.rules_of[(INDIVIDUALS, name)] = self.rules_of.get((INDIVIDUALS, before), set()) | {"definition"}
            building.pop()
            return final[c]

        self.whole = whole
        for c in sorted(self.classes):
            whole(c)
        # A closure handed in is a stored field of Individuals whatever reads it: the statement is kept, and checked.
        # (After the definitions' own, so that stating a closure of a property a definition asks about changes a row and no field.)
        for prop in sorted({p for props in self.given_closures.values() for p in props}):
            self.closure(prop)
        for c in sorted(renamed):
            self.concluded_class[c] = self.new(people, _field(
                f"Is{_cap(c)}Concluded", "boolean", "calculated", f"TRUE when this individual is a {c} and nobody stated it: a conclusion.",
                formula=f"=IF(AND({{{{{final[c]}}}}}, NOT({{{{{renamed[c]}}}}})), TRUE())"))
        for c, info in sorted(self.classes.items()):
            if info.get("virtual"):
                self.concluded_class[c] = final[c]      # nobody is stated to be one: every member is a conclusion
        self.stated_class = renamed

    def after_classes(self):
        """What needs the classes' own fields, written once they are: a derived value of a class (its domain) is
        computed for that class's members only, blank for everyone else; a chain through a class reads, on each
        path, whether the individual between its two links is a member; and a chain from a class, whether the individual
        its path (or, for a chain that extends its own head, its step) begins at is one. Each is refused by name when the class's
        membership reads the thing that reads it (the fields of a rulebook form a DAG)."""
        people = self.people
        for prop, info in sorted(self.derived.items()):
            c = info.get("domain")
            if not c:
                continue
            member = self.final_class[c]
            if self.reads((INDIVIDUALS, member), (INDIVIDUALS, info["field"])):
                raise ReasoningError(f"The derived value {prop} is computed for members of {c}, and whether something is a {c} "
                                     f"reads {prop}: a value computed from itself, which the fields of a rulebook cannot compute")
            field = next(f for f in people.body["schema"] if f["name"] == info["field"])
            field["formula"] = f"=IF({_and([f'{{{{{member}}}}}', *info['guards']])}, {info['translated']})"
            field["Description"] = field["Description"].rstrip(".") + f"; worked out for a {c} only."
        for table, head, c, name, key, kind in self.middles:
            member = self.final_class[c]
            field = next(f for f in table.body["schema"] if f["name"] == name)
            field["formula"] = (f"=INDEX({INDIVIDUALS}!{{{{{member}}}}}, MATCH({{{{{key}}}}}, "
                                f"{INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))")
            src = self.final[head]
            if self.reads((INDIVIDUALS, member), (src.table.name, src.holds)):
                raise ReasoningError(f"The chain of {head} {'goes through' if kind == 'through' else 'is from'} {c}, and whether "
                                     f"something is a {c} reads {head} itself: a recursion the fields of a rulebook cannot compute")

    def reads(self, start: tuple, target: tuple) -> bool:
        """Whether the field ``start`` (table, field) reads ``target``, by any number of formulas."""
        formulas = {(t, f["name"]): f.get("formula") or "" for t, body in self.rb.items()
                    if isinstance(body, dict) and isinstance(body.get("schema"), list) for f in body["schema"]}
        seen, todo = set(), [start]
        while todo:
            at = todo.pop()
            if at == target:
                return True
            if at in seen:
                continue
            seen.add(at)
            text = formulas.get(at, "")
            todo += [(other, x) for other, x in re.findall(r"(\w+)!\{\{(\w+)\}\}", text)]
            todo += [(at[0], x) for x in re.findall(r"(?<![!\w])\{\{(\w+)\}\}", text)]
        return False

    def class_order(self, narrower: dict) -> list:
        """The classes in groups: a group is the classes that are kinds of each other."""
        graph = {c: set() for c in self.classes}
        for broader, kinds in narrower.items():
            for n in kinds:
                graph[n].add(broader)
        order, index, low, on, stack, counter = [], {}, {}, set(), [], [0]

        def visit(v):
            index[v] = low[v] = counter[0]
            counter[0] += 1
            stack.append(v)
            on.add(v)
            for w in sorted(graph[v]):
                if w not in index:
                    visit(w)
                    low[v] = min(low[v], low[w])
                elif w in on:
                    low[v] = min(low[v], index[w])
            if low[v] == index[v]:
                group = set()
                while True:
                    w = stack.pop()
                    on.discard(w)
                    group.add(w)
                    if w == v:
                        break
                order.append(group)

        for v in sorted(graph):
            if v not in index:
                visit(v)
        return list(reversed(order))      # the narrowest classes first: a broader class reads them


    # ------------------------------------------------------------------ which facts are conclusions
    def conclusion(self, prop: str) -> str:
        """The field that is TRUE on a row whose fact holds and nobody stated. A fact is one row of its property's own
        table, so a conclusion is counted once."""
        src, flag = self.final[prop], self.props[prop]["stated"]
        name = self.new(src.table, _field(f"{_cap(prop)}IsConcluded{'Reversed' if src.reversed else ''}", "boolean", "calculated",
                                          f"TRUE when {prop} holds on this row and nobody stated it: a conclusion.",
                                          formula=f"=IF(AND({{{{{src.holds}}}}}, NOT({{{{{flag}}}}})), TRUE())"))
        self.tally[src.table.name]["ConclusionCount"].append(name)
        return name

    # ------------------------------------------------------------------ the checks: what must not hold
    def checks(self) -> list:
        rows = []

        def between(prop, src, swapped, label):
            """A term that is TRUE when ``prop`` holds between the two ends of ``src``'s row, taken the other way round when ``swapped``."""
            other = self.final[prop]
            if other.table is src.table and (other.reversed == src.reversed) == (not swapped):
                return f"{{{{{other.holds}}}}}"
            first, second = (src.to, src.frm) if swapped else (src.frm, src.to)
            count = self.new(src.table, _field(f"{label}Count", "integer", "aggregation",
                                               f"How many rows of {other.table.name} make {prop} true between the ends this check reads.",
                                               formula=f"=COUNTIFS({other.ends_criteria(f'{{{{{first}}}}}', f'{{{{{second}}}}}')}, "
                                                       f"{other.table.name}!{{{{{other.holds}}}}}, TRUE())"))
            return f"{{{{{count}}}}} > 0"

        done = set()
        for p, q in self.disjoint:
            if p == q or frozenset((p, q)) in done:
                continue
            done.add(frozenset((p, q)))
            src = self.final[p]
            table, suffix = src.table, "Reversed" if src.reversed else ""
            both = between(q, src, False, f"{_cap(p)}Meets{_cap(q)}{suffix}")
            flag = self.new(table, _field(f"{_cap(p)}Clashes{_cap(q)}{suffix}", "boolean", "calculated",
                                          f"TRUE when {p} and {q}, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction.",
                                          formula=f"=IF(AND({{{{{self.switch(table, 'disjoint')}}}}}, {{{{{src.holds}}}}}, {both}), TRUE())"))
            self.tally[table.name]["ContradictionCount"].append(flag)
            rows.append({"Kind": "disjoint", "Terms": f"{p}, {q}", "TableName": table.name, "SubjectField": src.frm, "ObjectField": src.to, "FlagField": flag})
        done = set()
        for c, d in self.disjoint_classes:
            if c == d or frozenset((c, d)) in done:
                continue
            done.add(frozenset((c, d)))
            flag = self.new(self.people, _field(f"Is{_cap(c)}And{_cap(d)}", "boolean", "calculated",
                                                f"TRUE when this individual is a {c} and a {d}, which are disjoint, and the Disjoint rule is on: a contradiction.",
                                                formula=f"=IF(AND({{{{{self.switch(self.people, 'disjoint')}}}}}, {{{{{self.final_class[c]}}}}}, {{{{{self.final_class[d]}}}}}), TRUE())"))
            self.tally[INDIVIDUALS]["ContradictionCount"].append(flag)
            rows.append({"Kind": "disjoint-classes", "Terms": f"{c}, {d}", "TableName": INDIVIDUALS, "SubjectField": INDIVIDUAL_KEY, "ObjectField": None, "FlagField": flag})
        # A closure: the values stated of the individual are all it has. A value that holds and that nobody stated is one more
        # (a reasoner told that the names are different things says the ontology contradicts itself).
        for p in sorted(self.closed):
            src, stated = self.final[p], self.props[p]["stated"]
            if src.table is not self.props[p]["table"]:
                raise ReasoningError(f"A closure is stated of {p}, whose facts hold in {src.table.name} and are stated in {self.props[p]['table'].name}")
            flag = self.new(src.table, _field(f"{_cap(p)}BreaksClosure{'Reversed' if src.reversed else ''}", "boolean", "calculated",
                                              f"TRUE when {p} holds on this row, nobody stated it, and the {p} facts stated of the individual at {src.frm} "
                                              "were said to be all it has (a closure): a contradiction.",
                                              formula=f"=IF(AND({{{{{src.holds}}}}}, NOT({{{{{stated}}}}}), {{{{{self.subject_closed(p)}}}}}), TRUE())"))
            self.tally[src.table.name]["ContradictionCount"].append(flag)
            rows.append({"Kind": "closure", "Terms": p, "TableName": src.table.name, "SubjectField": src.frm, "ObjectField": src.to, "FlagField": flag})
        for p in sorted(self.irreflexive):
            src = self.final[p]
            flag = self.new(src.table, _field(f"{_cap(p)}IsSelfLink{'Reversed' if src.reversed else ''}", "boolean", "calculated",
                                              f"TRUE when {p}, which nothing has to itself, holds of a thing and itself.",
                                              formula=f"=IF(AND({{{{{src.holds}}}}}, {{{{{src.frm}}}}} = {{{{{src.to}}}}}), TRUE())"))
            self.tally[src.table.name]["ViolationCount"].append(flag)
            rows.append({"Kind": "irreflexive", "Terms": p, "TableName": src.table.name, "SubjectField": src.frm, "ObjectField": src.to, "FlagField": flag})
        for p in sorted(self.asymmetric):
            src = self.final[p]
            suffix = "Reversed" if src.reversed else ""
            back = between(p, src, True, f"{_cap(p)}Back{suffix}")
            flag = self.new(src.table, _field(f"{_cap(p)}IsBothWays{suffix}", "boolean", "calculated",
                                              f"TRUE when {p}, which never holds both ways, holds from this row's first end to its second and back.",
                                              formula=f"=IF(AND({{{{{src.holds}}}}}, {{{{{src.frm}}}}} <> {{{{{src.to}}}}}, {back}), TRUE())"))
            self.tally[src.table.name]["ViolationCount"].append(flag)
            rows.append({"Kind": "asymmetric", "Terms": p, "TableName": src.table.name, "SubjectField": src.frm, "ObjectField": src.to, "FlagField": flag})
        return rows

    def cannot_have_members(self):
        """The classes that can have no member: a kind of two classes that are disjoint (or defined as both), by SubClassOf
        and by what a definition says in passing. Worked out from the axioms alone, as a reasoner's classification is, and
        said on the one Reasoning row, a yes/no field for each (TRUE while the Subclass and Disjoint rules are on and the
        classes on the way are part of the ontology), with their count. The ontology is still consistent: nothing must be
        a member. Something stated to be one is the contradiction the disjoint classes already report."""
        world = self.rb[WORLD]["schema"]
        flags = []
        for c in sorted(self.classes):
            ups, ways, pairs = self.ancestors(c), [], []
            for a, b in self.disjoint_classes:
                if a in ups and b in ups and a != b:
                    on_the_way = sorted(set(ups[a]) | set(ups[b]))
                    cells = [f"{{{{{SWITCHES['disjoint'][0]}}}}}"] + ([f"{{{{{SWITCHES['subclass'][0]}}}}}"] if len(on_the_way) > 1 else [])
                    if self.property_switches:
                        cells += [f"{{{{{_cap(x)}ClassIsIn}}}}" for x in on_the_way]
                    ways.append(_and(cells))
                    pairs.append(f"{a}, {b}")
            if not ways:
                continue
            name = f"{_cap(c)}IsUnsatisfiable"
            world.append(_field(name, "boolean", "calculated",
                                f"TRUE when nothing can be a {c}: it is a kind of {' and of '.join(pairs[0].split(', '))}, which are disjoint.",
                                formula=f"=IF({_or(ways)}, TRUE())"))
            flags.append(name)
            self.unsatisfiable.append({"Kind": "unsatisfiable", "Class": c, "Terms": "; ".join(pairs), "TableName": WORLD, "FlagField": name})
        world.append(_field("CountOfUnsatisfiableClasses", "integer", "calculated", "How many classes can have no member (each a kind of two disjoint classes).",
                            formula="=" + (" + ".join(f"IF({{{{{f}}}}}, 1, 0)" for f in flags) if flags else "0")))

    # ------------------------------------------------------------------ a name on every row, and the totals
    def names(self):
        people = self.people
        people.body["schema"].insert(1, _field("Name", "string", "calculated", "The individual's label, or its id when it has none.",
                                               formula=f'=IF({{{{Label}}}} = "", {{{{{INDIVIDUAL_KEY}}}}}, {{{{Label}}}})'))
        people.names.add("Name")
        self.generated.append((INDIVIDUALS, "Name"))
        for table in list(self.tables.values()):
            if table is people:
                continue
            if table.steps:
                table.body["schema"].insert(1, _field("Name", "string", "calculated", "The step in words.",
                                                      formula='=CONCAT({{StepFrom}}, " to ", {{StepTo}})'))
                table.names.add("Name")
                self.generated.append((table.name, "Name"))
                continue
            frm, to = f"{table.frm}Label", f"{table.to}Label"
            if table.upper is None:
                look = lambda end: f"=INDEX({INDIVIDUALS}!{{{{Name}}}}, MATCH({{{{{end}}}}}, {INDIVIDUALS}!{{{{{INDIVIDUAL_KEY}}}}}, 0))"  # noqa: E731
                self.new(table, _field(frm, "string", "lookup", "The name of the individual the row begins at.", formula=look(table.frm)))
                self.new(table, _field(to, "string", "lookup", "The name of the individual the row ends at.", formula=look(table.to)))
                prop = next(p for p, t in self.owner.items() if t is table)
                name = f'=CONCAT({{{{{frm}}}}}, " {self.words[prop]} ", {{{{{to}}}}})'
            elif table.lower is None:       # a chain of one link, from a class
                via = lambda field, link, src: (f"=INDEX({src.table.name}!{{{{{field}}}}}, MATCH({{{{{link}}}}}, "   # noqa: E731
                                                f"{src.table.name}!{{{{{src.table.key}}}}}, 0))")
                self.new(table, _field(frm, "string", "lookup", "The name of the individual the path begins at.",
                                       formula=via(f"{table.upper.frm}Label", "Upper", table.upper)))
                self.new(table, _field(to, "string", "lookup", "The name of the individual the path ends at.",
                                       formula=via(f"{table.upper.to}Label", "Upper", table.upper)))
                head = next(a.prop for a in self.atoms if a.table is table)
                name = f'=CONCAT({{{{{frm}}}}}, " {self.words[head]} ", {{{{{to}}}}})'
            else:
                via = lambda field, link, src: (f"=INDEX({src.table.name}!{{{{{field}}}}}, MATCH({{{{{link}}}}}, "   # noqa: E731
                                                f"{src.table.name}!{{{{{src.table.key}}}}}, 0))")
                self.new(table, _field(frm, "string", "lookup", "The name of the individual the path begins at.",
                                       formula=via(f"{table.upper.frm}Label", "Upper", table.upper)))
                self.new(table, _field("MiddleLabel", "string", "lookup", "The name of the individual the path passes through.",
                                       formula=via(f"{table.upper.to}Label", "Upper", table.upper)))
                self.new(table, _field(to, "string", "lookup", "The name of the individual the path ends at.",
                                       formula=via(f"{table.lower.to}Label", "Lower", table.lower)))
                head = next(a.prop for a in self.atoms if a.table is table)
                name = f'=CONCAT({{{{{frm}}}}}, " {self.words[head]} ", {{{{{to}}}}}, " through ", {{{{MiddleLabel}}}})'
            table.body["schema"].insert(1, _field("Name", "string", "calculated", "The row in words.", formula=name))
            table.names.add("Name")
            self.generated.append((table.name, "Name"))

    def totals(self):
        """The counts of the one Reasoning row: what is stated, what is concluded, what must not hold."""
        world = self.rb[WORLD]["schema"]
        people = self.people
        # What a row states: its stated flags; an individual's stated classes and values.
        for prop, info in sorted(self.props.items()):
            if self.property_switches:      # a fact of a property that is switched out is not in effect: not counted
                counted = self.new(info["table"], _field(
                    f"{_cap(prop)}IsStatedAndIn", "boolean", "calculated", f"TRUE when this row states {prop} and {prop} is part of the ontology.",
                    formula=f"=AND({{{{{info['stated']}}}}}, {{{{{self.is_in(info['table'], prop)}}}}})"))
                self.tally[info["table"].name]["StatedCount"].append(counted)
            else:
                self.tally[info["table"].name]["StatedCount"].append(info["stated"])
        for c in sorted(self.stated_class):
            on = self.class_in(c)
            if on:                          # a stated class that is switched out is not in effect: not counted
                self.tally[INDIVIDUALS]["StatedCount"].append(self.new(people, _field(
                    f"IsStated{_cap(c)}AndIn", "boolean", "calculated", f"TRUE when this individual is stated to be a {c} and {c} is part of the ontology.",
                    formula=f"=AND({{{{{self.stated_class[c]}}}}}, {{{{{on}}}}})")))
            else:
                self.tally[INDIVIDUALS]["StatedCount"].append(self.stated_class[c])
        for c in sorted(self.concluded_class):
            self.tally[INDIVIDUALS]["ConclusionCount"].append(self.concluded_class[c])
        values = [f'IF({_said(people, v)}, 1, 0)' for v in sorted(self.values)
                  if next(f for f in people.body["schema"] if f["name"] == v)["type"] == "raw"]
        # A value the world works out by its formula (a derived value) is a conclusion: nobody states it, and an individual that has one has
        # one more fact that holds (owner, 2026-12-20: the Fair's ride times belong with "the facts, conclusions or definitions").
        worked_out = [f'IF({_said(people, self.derived[p]["field"])}, 1, 0)' for p in sorted(self.derived)]
        if worked_out:
            self.tally[INDIVIDUALS]["ConclusionCount"]          # (the row counts its conclusions even when no class is concluded on it)
        sums = {"StatedCount": [], "ConclusionCount": [], "ContradictionCount": [], "ViolationCount": []}
        words = {"StatedCount": "How many facts this row states.", "ConclusionCount": "How many conclusions are counted on this row.",
                 "ContradictionCount": "How many contradictions this row shows.", "ViolationCount": "How many checks this row fails."}
        for name in sorted(self.tally):
            table = self.tables[name]
            for kind, flags in sorted(self.tally[name].items()):
                parts = ([f"IF({{{{{f}}}}}, 1, 0)" for f in flags] + (values if name == INDIVIDUALS and kind == "StatedCount" else [])
                         + (worked_out if name == INDIVIDUALS and kind == "ConclusionCount" else []))
                if not parts:
                    continue
                self.prepare(table)
                self.new(table, _field(kind, "integer", "calculated", words[kind], formula="=" + " + ".join(self.summed(table, kind, parts))))
                total = f"{name}{kind}"
                world.append(_field(total, "integer", "aggregation", f"{words[kind][:-1]}, over every row of {name}.",
                                    formula=f"=SUMIFS({name}!{{{{{kind}}}}}, {name}!{{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}})"))
                sums[kind].append(f"{{{{{total}}}}}")
        for name in sorted(self.records):
            body = self.rb[name]
            body["schema"].append(_field(WORLD, "string", "relationship", "The row of Reasoning this row is counted on.", RelatedTo=WORLD))
            for row in body["data"]:
                row[WORLD] = WORLD_ID
            self.generated.append((name, WORLD))
            world.append(_field(f"{name}StatedCount", "integer", "aggregation", f"How many values {name} states.",
                                formula=f"=COUNTIFS({name}!{{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}})"))
            sums["StatedCount"].append(f"{{{{{name}StatedCount}}}}")
        # How many members each class has (stated, concluded or defined): the size of each class, on the one row.
        for c in sorted(self.classes):
            world.append(_field(f"{_cap(c)}MemberCount", "integer", "aggregation", f"How many individuals are a {c}: stated, concluded or by its definition.",
                                formula=f"=COUNTIFS({INDIVIDUALS}!{{{{{WORLD}}}}}, {WORLD}!{{{{{WORLD_KEY}}}}}, {INDIVIDUALS}!{{{{{self.final_class[c]}}}}}, TRUE())"))
        total = lambda parts: "=" + (" + ".join(parts) if parts else "0")   # noqa: E731
        world.append(_field("CountOfStatedFacts", "integer", "calculated", "How many facts are stated.", formula=total(sums["StatedCount"])))
        world.append(_field("CountOfConclusions", "integer", "calculated", "How many facts hold that nobody stated, each counted once.",
                            formula=total(sums["ConclusionCount"])))
        world.append(_field("CountOfContradictions", "integer", "calculated", "How many times two disjoint properties, or two disjoint classes, both hold.",
                            formula=total(sums["ContradictionCount"])))
        world.append(_field("CountOfViolations", "integer", "calculated", "How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways.",
                            formula=total(sums["ViolationCount"])))
        world.append(_field("IsConsistent", "boolean", "calculated", "TRUE when nothing that must not hold does.",
                            formula="=AND({{CountOfContradictions}} = 0, {{CountOfViolations}} = 0)"))

    SUM_PARTS = 20      # the most terms one formula adds up (a translator nests a sum one level a term; rulebook-to-postgres stops at 50)

    def summed(self, table: _Table, name: str, parts: list) -> list:
        """The terms of a long sum, as at most SUM_PARTS fields of the same row that each add up at most SUM_PARTS of them. A world with many
        derived values counts each as a conclusion of every row (the Family Fair's turns: about seventy), and a sum of seventy terms in one
        formula was more than rulebook-to-postgres would nest (2026-12-22: "Maximum recursion depth (50) exceeded")."""
        if len(parts) <= self.SUM_PARTS:
            return parts
        out = []
        for n, at in enumerate(range(0, len(parts), self.SUM_PARTS), 1):
            out.append("{{" + self.new(table, _field(f"{name}Part{n}", "integer", "calculated", f"Part {n} of {name}: the terms it adds up, {self.SUM_PARTS} to a field.",
                                                       formula="=" + " + ".join(parts[at:at + self.SUM_PARTS]))) + "}}")
        return self.summed(table, name, out) if len(out) > self.SUM_PARTS else out

    # ------------------------------------------------------------------ the whole
    def build(self):
        self.read()
        self.world()
        for p, info in self.props.items():
            table = info["table"]
            self.atoms.append(_Atom(table, info["stated"], bool(info["inverse_of"]), p, "stated"))
        self.groups = self.components()
        for group in self.groups:
            for head in sorted(h for h in group if h in self.chains):
                extends = self.recursion(head, group)
                if extends is None:
                    self.chain(head, group)
                else:
                    self.linear[head] = extends
            # The properties a closure concludes first: the others of the group may follow from what it concludes.
            for prop in sorted(group, key=lambda n: (n not in self.transitive and n not in self.linear, n)):
                self.gather(prop)
        self.derive()           # (before the classes: a definition may read a derived value)
        self.class_fields()
        self.after_classes()
        self.tally = defaultdict(lambda: defaultdict(list))
        rows = []
        for prop in sorted(self.props):
            src, info = self.final[prop], self.props[prop]
            concluded = self.conclusion(prop)
            rows.append({"Kind": "link", "Term": prop, "Words": self.words.get(prop) or _words(prop),
                         "TableName": src.table.name, "SubjectField": src.frm, "ObjectField": src.to,
                         "HoldsField": src.holds, "StatedField": info["stated"], "ConcludedField": concluded,
                         "Rules": ", ".join(sorted(self.rules_of.get((src.table.name, src.holds), ()))) or None})
        for c in sorted(self.classes):
            said = (self.classes[c].get("row") or {}).get("RdfsLabel") or self.defined.get(c, {}).get("Label")
            rows.append({"Kind": "class", "Term": c, "Words": said or _words(c),
                         "TableName": INDIVIDUALS, "SubjectField": INDIVIDUAL_KEY, "ObjectField": None,
                         "HoldsField": self.final_class[c], "StatedField": self.stated_class.get(c),
                         "ConcludedField": self.concluded_class.get(c),
                         "Rules": ", ".join(sorted(self.rules_of.get((INDIVIDUALS, self.final_class[c]), ()))) or None})
        checks = self.checks()
        self.names()
        self.totals()
        self.cannot_have_members()
        columns = ["ERBFactSourceId", "Kind", "Term", "Words", "TableName", "SubjectField", "ObjectField", "HoldsField", "StatedField",
                   "ConcludedField", "Rules"]
        words = {"ERBFactSourceId": "Where one kind of fact holds.", "Kind": "link (a property's fact) or class (a membership).",
                 "Term": "The property or the class.", "Words": "The term in words: its label where the ontology gives one.",
                 "TableName": "The table whose rows are its facts: one row for each.",
                 "SubjectField": "The field holding who the fact is said of.", "ObjectField": "The field holding what it links to; none for a class.",
                 "HoldsField": "The yes/no field that is TRUE on a row that makes the fact true.",
                 "StatedField": "The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it.",
                 "ConcludedField": "The yes/no field that is TRUE when the row makes the fact true and nobody stated it.",
                 "Rules": "The kinds of rule that can make the fact true here; none when the row can only state it."}
        self.rb[SOURCES] = {"Description": "Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts.",
                            "schema": [_field(c, "string", "raw", words[c]) for c in columns],
                            "data": [{"ERBFactSourceId": f"{r['Kind']}:{r['Term']}", **{c: r.get(c) for c in columns[1:]}} for r in rows]}
        columns = ["ERBCheckSourceId", "Kind", "Terms", "TableName", "SubjectField", "ObjectField", "FlagField"]
        words = {"ERBCheckSourceId": "One place a check can fail.", "Kind": "disjoint, disjoint-classes, closure, irreflexive or asymmetric.",
                 "Terms": "The property, the two properties or the two classes the check is about.", "TableName": "The table whose rows can fail it.",
                 "SubjectField": "The field holding the first individual.", "ObjectField": "The field holding the second; none for classes.",
                 "FlagField": "The yes/no field that is TRUE on a row where the check fails."}
        self.rb[CHECKS] = {"Description": "Where each thing that must not hold is reported: the contract for whoever lists them.",
                           "schema": [_field(c, "string", "raw", words[c]) for c in columns],
                           "data": [{"ERBCheckSourceId": f"{r['Kind']}:{r['Terms']}:{r['TableName']}:{r['FlagField']}", **{c: r.get(c) for c in columns[1:]}}
                                    for r in checks]}
        columns = ["ERBClassCheckId", "Kind", "Class", "Terms", "TableName", "FlagField"]
        words = {"ERBClassCheckId": "One thing said of a class beyond who is a member.",
                 "Kind": f"unsatisfiable: the class can have no member (a field of the one row of {WORLD}). "
                         f"proven-not: who is PROVEN not to be a member (a field of {INDIVIDUALS}; blank where it is merely not known).",
                 "Class": "The class.", "Terms": "unsatisfiable: the disjoint classes it is a kind of, two by two.",
                 "TableName": "The table whose rows say it.", "FlagField": "The yes/no field that is TRUE on a row that says it."}
        proven_not = [{"Kind": "proven-not", "Class": c, "Terms": None, "TableName": INDIVIDUALS, "FlagField": field}
                      for c, field in sorted(self.never_class.items()) if field]
        self.rb[CLASS_CHECKS] = {"Description": "What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one "
                                                "(an open world keeps that apart from not being known to be one). The contract for whoever lists either.",
                                 "schema": [_field(c, "string", "raw", words[c]) for c in columns],
                                 "data": [{"ERBClassCheckId": f"{r['Kind']}:{r['Class']}", **{c: r.get(c) for c in columns[1:]}} for r in self.unsatisfiable + proven_not]}
        self.rb[GAPS] = {"Description": "What the ontology says that no formula here reads: listed, never dropped, never claimed.",
                         "schema": [_field("ERBReasoningGapId", "string", "raw", "One thing the ontology says."),
                                    _field("Axiom", "string", "raw", "What it says."),
                                    _field("Why", "string", "raw", "Why no formula reads it.")],
                         "data": self.gaps}
        self.keep_definitions()
        self.declare()
        self.cache_facts()
        return self.rb

    def cache_facts(self):
        """A computed field says ``"Cache": true`` when it is one of three things, and never otherwise:

        * a fact: each ``HoldsField`` and ``ConcludedField`` of ``ERBFactSources`` and every ``HoldsDirectly``;
        * a field that reads another table (a lookup or an aggregation): a table of candidate links has tens of thousands of rows, and
          every view that shows such a field reads it once per row;
        * a key a count matches on, when it is computed from other tables (a chain's ends), with the count that matches on it: a write
          can only be followed to the rows it reaches when the key's old values are in its cache.

        A field that reads only its own row's fields stays computed: it is cheap, and every cached field is more for a write to refill.
        (A count never matches on a key made of two ends joined into one value: it matches each end on its own stored field.)
        A principled cache is data in the rulebook: a substrate that keeps
        computed values (rulebook-to-postgres keeps them in tables, emptied by a write and refilled at commit) reads the mark;
        one that does not ignores it, and the answers are the same."""
        named = {(r["TableName"], r[c]) for r in self.rb[SOURCES]["data"] for c in ("HoldsField", "ConcludedField") if r.get(c)}
        fields = {t: {f["name"]: f for f in body["schema"]} for t, body in self.rb.items() if isinstance(body, dict) and isinstance(body.get("schema"), list)}
        for table, by_name in fields.items():
            for name, f in by_name.items():
                if f.get("formula") and f.get("type") != "raw" and ((table, name) in named or name == "HoldsDirectly"):
                    f["Cache"] = True
        # A count over another table that matches on a field of that table read through a lookup (a chain's ends): the key is
        # computed from other tables, so a write can only be followed to the rows it reaches when the key is cached (its old
        # values are in its cache), and the count is cached with it, so a read asks for each count once, not for every row of the
        # other table once per row. A key that is a stored field, or computed from its own row's stored fields, needs neither.
        for table, by_name in fields.items():
            for name, f in by_name.items():
                if f.get("type") != "aggregation":
                    continue
                for other, key in re.findall(r"(\w+)!\{\{(\w+)\}\}", f.get("formula") or ""):
                    if other in fields and fields[other].get(key, {}).get("type") == "lookup":
                        fields[other][key]["Cache"] = f["Cache"] = True
        # A field that reads another table (a lookup or a count): a read of its table pays for that read once for every row, in every
        # view that shows it, and a table of candidate links has tens of thousands of rows (a world of 1,025 individuals: 65,792 links,
        # a read of every view 17 s). Cached, the view's call of it is one index probe. Measured without a join in the view
        # (rulebook-to-postgres README, "A field that asks to be cached"): a full read 15.7 s with only the facts cached, 4.6 s with
        # these too. A field that reads only its own row's fields stays computed: it is cheap, and every cached field is more to
        # refill when a write reaches it.
        for table, by_name in fields.items():
            for name, f in by_name.items():
                if f.get("formula") and f.get("type") in ("lookup", "aggregation"):
                    f["Cache"] = True
        # A field that reads the clock (NOW(), or a field that does, on its own row or through another table) is never
        # cached: a cache is refilled when a row is written, and the time passing writes no row. Cached, the world's now
        # and every value computed from it would stand still at the last write (a ride's seconds left, who is still riding).
        clocked = {(t, n) for t, by_name in fields.items() for n, f in by_name.items() if re.search(r"\b(NOW|TODAY)\(", f.get("formula") or "")}
        changed = bool(clocked)
        while changed:
            changed = False
            for table, by_name in fields.items():
                for name, f in by_name.items():
                    if (table, name) in clocked or not f.get("formula") or f.get("type") == "raw":
                        continue
                    text = f["formula"]
                    reads = {(other, x) for other, x in re.findall(r"(\w+)!\{\{(\w+)\}\}", text)}
                    reads |= {(table, x) for x in re.findall(r"(?<![!\w])\{\{(\w+)\}\}", text)}
                    if reads & clocked:
                        clocked.add((table, name))
                        changed = True
        for table, name in clocked:
            fields[table][name].pop("Cache", None)

    def keep_definitions(self):
        """The definitions handed in as rows stay rows of the tables (``ClassDefinitions``, the columns they came with):
        the formulas above compute them, and the rows are what says them. rulebook-to-ontology writes the tables back
        as OWL from those rows, exactly as it writes the rulebook they came from (``ontology_owl.defined_by_rows``), so
        the ontology comes back with its definitions. A number taken from a setting is now the field of the one
        Reasoning row that holds it."""
        if not self.given_definitions:
            return
        if DEFINITIONS in self.rb:
            raise ReasoningError(f"The rulebook already has a table named {DEFINITIONS}")
        words = {"ClassDefinitionId": "The class that is defined.", "Label": "The class in words.",
                 "IntersectionOf": "The classes a member is of, all of them (comma-separated).",
                 "OnProperty": "The property the definition asks about.", "OnInverse": "TRUE when the property is read backwards.",
                 "HasValue": "The value, or the individual, the property must have.",
                 "SomeValuesFrom": "The class at least one of the property's values must be of.",
                 "MinCount": "The least number of the property's values.",
                 "MinCountFrom": f"Table.Field: the field of a one-row table that holds the least number (a setting of {WORLD}).",
                 "OnClass": "The class the counted values must be of.",
                 "MaxCount": "The greatest number of the property's values (closed world only).",
                 "IsClosedWorld": "TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it.",
                 "CompareValue": "A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end.",
                 "CompareOp": "How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values.",
                 "CompareToValue": "A value property of the individual at the property's other end (minHeight).",
                 "NotIn": "The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. "
                          "Without: PROVEN not to be one (OWL's complement).",
                 UNION: "The classes a member is of at least one of (comma-separated).",
                 ONLY: "The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed."}
        kinds = {"OnInverse": "boolean", "IsClosedWorld": "boolean", "MinCount": "integer", "MaxCount": "integer"}
        rows = []
        for said in self.given_definitions:
            row = {c: said.get(c) for c in words}
            row["ClassDefinitionId"] = said["Class"]
            row["OnInverse"] = True if _yes(said.get("OnInverse")) else None
            row["IsClosedWorld"] = True if _yes(said.get("IsClosedWorld")) else None
            row["MinCountFrom"] = f"{WORLD}.{said['MinCountFrom']}" if said.get("MinCountFrom") else None
            rows.append(row)
        self.rb[DEFINITIONS] = {
            "Description": "The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that "
                           "compute them are written from these rows, and the ontology is written back from them.",
            "schema": [_field(c, kinds.get(c, "string"), "raw", words[c]) for c in words], "data": rows}

    def declare(self):
        """What was added is machinery to the ontology: rulebook-to-ontology writes the same ontology back."""
        tables = self.rb["ERBTables"]
        known = {r.get("TableName") for r in tables["data"]}
        columns = [f["name"] for f in tables["schema"]]
        for name in self.rb:
            body = self.rb[name]
            if isinstance(body, dict) and "schema" in body and name not in known and not name.startswith("ERB") and name != "__meta__" \
                    and (name == WORLD or name in self.tables or (name == DEFINITIONS and self.given_definitions)):
                tables["data"].append({**{c: None for c in columns}, **({"ERBTableId": name} if "ERBTableId" in columns else {}),
                                       "TableName": name, "OntologyRole": "none"})
        fields = self.rb["ERBFields"]
        columns = [f["name"] for f in fields["schema"]]
        said = {(r.get("ERBTable"), r.get("FieldName")) for r in fields["data"]}
        roles = {r.get("TableName"): r.get("OntologyRole") for r in tables["data"]}
        for table, field in self.generated:
            if (table, field) not in said and roles.get(table) != "none":
                fields["data"].append({**{c: None for c in columns}, "ERBFieldId": f"{table}.{field}", "ERBTable": table,
                                       "FieldName": field, "OntologyRole": "none"})
        # A closure is part of the ontology (the individual's values of the property are all stated): its field says which property's.
        for prop, field in sorted(self.closed.items()):
            fields["data"].append({**{c: None for c in columns}, "ERBFieldId": f"{INDIVIDUALS}.{field}", "ERBTable": INDIVIDUALS,
                                   "FieldName": field, "OntologyRole": CLOSURE_ROLE, "OntologyLabel": prop})


def add(rulebook: dict, self_links: bool = True, property_switches: bool = False, definitions=None, settings=None,
        clock=None, closures=None) -> dict:
    """The rulebook ontology-to-rulebook wrote, with the fields that conclude what its axioms state.
    ``property_switches``: the one Reasoning row also has a switch for each property (``<Property>IsIn``, TRUE as
    written): switched off, the property's facts are not in effect and nothing concludes it or follows from it.
    ``definitions``: classes defined by rows (``_Reasoning.given``), each a dict of Class, IntersectionOf, OnProperty,
    OnInverse, HasValue, SomeValuesFrom, MinCount, MinCountFrom, OnClass, MaxCount, IsClosedWorld, CompareValue,
    CompareOp, CompareToValue, NotIn; ``settings``: the
    value of each setting a MinCountFrom names. ``clock``: the world's clock ({ClockInstant, ClockSetAt, ClockIsRunning,
    ClockSpeed}, ``clock_of``), set on the one Reasoning row with WorldNow, the world's now every NOW() of a derived
    value reads; None: the world has no clock, and a derived value that reads NOW() is refused. ``closures``: {an
    individual: the properties whose stated values are all it has} (``closed_by``): what lets "only" (AllValuesFrom)
    and an open-world complement be concluded."""
    return _Reasoning(copy.deepcopy(rulebook), self_links, property_switches, definitions, settings, clock, closures).build()


def said(model: dict) -> dict:
    """What the one Reasoning row of a rulebook with reasoning says, in the terms of the ontology-form rulebook it may
    have been written from: {"rules": {rule: on?}, "properties": {property: part of the ontology?}, "settings":
    {setting: value}}. The way back of ``carry`` and of a definition's setting: the OWL the tables give back says none
    of the three, so whoever takes tables back into an ontology-form rulebook reads them here."""
    if WORLD not in model or SOURCES not in model:
        raise ReasoningError(f"The rulebook has no {WORLD} and {SOURCES}: reasoning was not added to it")
    world, fields = model[WORLD]["data"][0], {f["name"]: f for f in model[WORLD]["schema"]}
    rules = {kind: world.get(name) is True for kind, (name, _) in SWITCHES.items() if name in fields}
    properties = {src["Term"]: world.get(f"{_cap(src['Term'])}IsIn") is True
                  for src in model[SOURCES]["data"] if src["Kind"] == "link" and f"{_cap(src['Term'])}IsIn" in fields}
    classes = {src["Term"]: world.get(f"{_cap(src['Term'])}ClassIsIn") is True
               for src in model[SOURCES]["data"] if src["Kind"] == "class" and f"{_cap(src['Term'])}ClassIsIn" in fields}
    known = {name for name, _ in SWITCHES.values()} | {f"{_cap(p)}IsIn" for p in properties} | {f"{_cap(c)}ClassIsIn" for c in classes} | {WORLD_KEY}
    settings = {name: world.get(name) for name, field in fields.items() if field["type"] == "raw" and name not in known}
    return {"rules": rules, "properties": properties, "classes": classes, "settings": settings}


DEFINITIONS = "ClassDefinitions"


def given_by(ontology: dict) -> tuple:
    """(definitions, settings) an ontology-form rulebook hands in: the rows of its ClassDefinitions table, when it has
    one. A row's MinCountFrom is "Table.Field", the field of a one-row table that holds the number (the town's
    "a big school has at least N students"): the tables get a setting of the same name, with that value."""
    table = ontology.get(DEFINITIONS)
    if not isinstance(table, dict) or "data" not in table:
        return [], {}
    definitions, settings = [], {}
    columns = ("IntersectionOf", "OnProperty", "OnInverse", "HasValue", "SomeValuesFrom", "MinCount", "OnClass", "MaxCount", "IsClosedWorld") + COMPARISON + (COMPLEMENT, UNION, ONLY)
    for row in table["data"]:
        said = {"Class": row.get("ClassDefinitionId"), "Label": row.get("Label"), **{c: row.get(c) for c in columns if row.get(c) not in (None, "")}}
        source = row.get("MinCountFrom")
        if source:
            if "." not in str(source):
                raise ReasoningError(f"{DEFINITIONS} {said['Class']}: MinCountFrom is Table.Field, the field of a one-row table that holds the number; it says {source!r}")
            where, field = str(source).split(".", 1)
            rows = (ontology.get(where) or {}).get("data") or []
            if len(rows) != 1 or rows[0].get(field) in (None, ""):
                raise ReasoningError(f"{DEFINITIONS} {said['Class']}: MinCountFrom names {source}, and {where} holds {len(rows)} rows"
                                     + ("" if len(rows) != 1 else f", whose {field} is blank") + ": the number is the field of a one-row table")
            said["MinCountFrom"], settings[field] = field, int(rows[0][field])
        definitions.append(said)
    return definitions, settings


def closed_by(ontology: dict) -> dict:
    """{an individual: the properties closed of it} an ontology-form rulebook states: its Things rows' ClosedProperties
    (a comma-separated list of property ids: "the hasTopping facts stated of this pizza are all it has")."""
    things = ontology.get("Things")
    if not isinstance(things, dict) or "data" not in things:
        return {}
    out = {}
    for row in things["data"]:
        props = _list(row.get(CLOSED))
        if props:
            if row.get("Kind") != "individual":
                raise ReasoningError(f"Things {row.get('ThingId')}: {CLOSED} is said of an individual, and this is a {row.get('Kind')}")
            out[row["ThingId"]] = props
    return out


def clock_of(ontology: dict):
    """The world's clock an ontology-form rulebook holds on its one world row (Graphs): {field: value} of the fields of
    ``CLOCK``, or None when the row has none of them. A row with some of them and not all is refused by name."""
    graphs = ontology.get("Graphs")
    if not isinstance(graphs, dict) or "schema" not in graphs:
        return None
    names = {f["name"] for f in graphs["schema"]}
    have = [n for n, _, _ in CLOCK if n in names]
    if not have:
        return None
    if len(have) != len(CLOCK):
        raise ReasoningError(f"Graphs holds {', '.join(have)} of the world's clock and not "
                             f"{', '.join(n for n, _, _ in CLOCK if n not in names)}: a clock is all {len(CLOCK)} fields")
    rows = graphs.get("data") or []
    if len(rows) != 1:
        raise ReasoningError(f"Graphs holds {len(rows)} rows: the world's clock is a field of its one row")
    return {n: rows[0].get(n) for n, _, _ in CLOCK}


def carry(ontology: dict, model: dict) -> dict:
    """The switches an ontology-form rulebook holds as rows, set on the one Reasoning row of the tables written from
    it: which rules are on (``Rules.IsEnabled``) and, when the tables have a switch for each property, which
    properties are part of the ontology (``Properties.IsOutOfOntology``). The OWL between the two says neither."""
    world = model[WORLD]["data"][0]
    for rule in ontology.get("Rules", {}).get("data", []):
        if rule.get("RuleId") in SWITCHES:
            world[SWITCHES[rule["RuleId"]][0]] = rule.get("IsEnabled") is True
    for prop in ontology.get("Properties", {}).get("data", []):
        name = f"{_cap(str(prop.get('PropertyId')))}IsIn"
        if name in world:
            world[name] = prop.get("IsOutOfOntology") is not True
    for thing in ontology.get("Things", {}).get("data", []):
        name = f"{_cap(str(thing.get('ThingId')))}ClassIsIn"
        if thing.get("Kind") == "class" and name in world:
            world[name] = thing.get("IsOutOfOntology") is not True
    return model


def facts(rulebook: dict, rows: dict = None) -> dict:
    """What a rulebook with reasoning says, from its computed values: {"links": {(property, subject, object)},
    "classes": {(class, individual)}} that hold; "concluded": the same two, of the facts nobody stated; "counted": how
    many rows count a conclusion (each conclusion once); "checks": {(kind, terms, subject, object)} that fail; and
    "totals": the counts of the one Reasoning row. ``rows``: every table's computed rows by table name; the rulebook's
    own rows when they already carry their computed values (compile-rulebook's output)."""
    if SOURCES not in rulebook:
        raise ReasoningError(f"The rulebook has no {SOURCES}: reasoning was not added to it")
    rows = rows or {name: body["data"] for name, body in rulebook.items() if isinstance(body, dict) and "data" in body}
    out = {"links": set(), "classes": set(), "concluded": {"links": set(), "classes": set()}, "counted": 0, "checks": set()}
    for source in rulebook[SOURCES]["data"]:
        for row in rows[source["TableName"]]:
            fact = (source["Term"], row[source["SubjectField"]]) if source["Kind"] == "class" \
                else (source["Term"], row[source["SubjectField"]], row[source["ObjectField"]])
            kind = "classes" if source["Kind"] == "class" else "links"
            if row.get(source["HoldsField"]) is True:
                out[kind].add(fact)
            if source.get("ConcludedField") and row.get(source["ConcludedField"]) is True:
                out["concluded"][kind].add(fact)
                out["counted"] += 1
    for check in rulebook.get(CHECKS, {}).get("data", []):
        for row in rows[check["TableName"]]:
            if row.get(check["FlagField"]) is True:
                out["checks"].add((check["Kind"], check["Terms"], row[check["SubjectField"]],
                                   row[check["ObjectField"]] if check["ObjectField"] else None))
    world = rows[WORLD][0]
    out["totals"] = {k: world.get(k) for k in ("CountOfStatedFacts", "CountOfConclusions", "CountOfContradictions", "CountOfViolations", "IsConsistent")}
    # The classes that can have no member (a kind of two disjoint classes): {(class, the disjoint classes)}.
    class_checks = rulebook.get(CLASS_CHECKS, {}).get("data", [])
    out["unsatisfiable"] = {(check["Class"], check["Terms"]) for check in class_checks
                            if check["Kind"] == "unsatisfiable" and world.get(check["FlagField"]) is True}
    # Who is PROVEN not to be of a class (an open world's "not"): {(class, individual)}, for the classes some complement reads.
    out["proven_not"] = {(check["Class"], row[INDIVIDUAL_KEY]) for check in class_checks if check["Kind"] == "proven-not"
                         for row in rows[check["TableName"]] if row.get(check["FlagField"]) is True}
    return out


def main(argv: list) -> int:
    """python3 reasoning.py said <tables.json>: what the tables' one Reasoning row says, as JSON."""
    import json
    import sys
    from pathlib import Path
    if len(argv) != 2 or argv[0] != "said":
        raise SystemExit(main.__doc__)
    try:
        print(json.dumps(said(json.loads(Path(argv[1]).read_text(encoding="utf-8")))))
    except ReasoningError as error:
        print(f"reasoning: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    import sys
    sys.exit(main(sys.argv[1:]))
