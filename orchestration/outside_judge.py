#!/usr/bin/env python3
"""What an outsider concludes from a project's rulebook, beside what Postgres concluded.

The harness's answer keys are Postgres's own output, so a project graded on Postgres alone is Postgres compared with itself. This
module asks HermiT, an OWL reasoner that knows nothing of this platform, and compares its conclusions with Postgres's.

How
---
1. The project's OWL is written by rulebook-to-ontology (``orchestration/rulebook-to-ontology/runtime/``): each table a class, each row
   an individual, each stored cell a stated fact. No derived value is in it, whatever the rulebook's rows carry.
2. Each yes/no field whose formula OWL 2 DL can state is added as two classes: the rows the formula is TRUE of, and the rows it is
   FALSE of. The formula is read by rulebook-to-owl's own parser, never one of this module's. Each is stated one way (whatever meets
   the condition is in the class): enough to conclude a row is in it, and no class is made that can have no member, which a rule that
   is TRUE of every row would give (ROBOT stops at one). Nothing in the file says a row must be in one of the two: HermiT proves it.
3. HermiT (``owl_reasoner.reason``: ROBOT, with the OWL 2 DL profile checked first) says which rows are in which class.
4. Each conclusion is held against Postgres's value for that row and field.

The three counts, which cover every derived value the harness grades (row x calculated, lookup or aggregation field):

  agreed      HermiT concluded TRUE or FALSE, and Postgres has the same
  disagreed   HermiT concluded one and Postgres has the other: each is listed
  outside     HermiT was not asked, or left it open. ``outsideBecause`` says why, with a count for each reason. Never part of ``agreed``.

What OWL 2 DL can state of a formula: a stored value compared with a constant, AND, OR, NOT, IF, a value or a yes/no read through a
link (INDEX/MATCH), a count of linked rows compared with a constant (COUNTIFS), LOWER(x) = constant. What it cannot: arithmetic, text
that is joined, two values compared with each other, the clock, a sum. A field that reads one of those is outside too.

What is stated for HermiT besides the cells, because a rulebook means it and OWL assumes the opposite:

* a blank cell has no value (OWL would take it as a value nobody gave). The blank then reads as the contract says for
  erbBlankLogic=coerce: FALSE, 0 and "" (docs/ERB-BUILD-PARAMETERS.md). A project set to ``propagate`` is refused by name: its blanks
  are "not known", which this comparison does not read yet;
* the rows of a table are different things, and, where a rule counts them, all there are.

A link from a row to itself that HermiT concludes and nobody stated (a symmetric and transitive property gives them, and a rulebook does
not) is listed under ``selfLinks``, as owl_reasoner lists it, and is in none of the three counts.

What agreement does not show: that the formula says what the business means, or that this module's reading of the formula as a class is
right where both sides would misread it the same way.

Usage:
The harness asks it in each run that grades effortless-postgres (test-orchestrator.py), on the answers of that run. By hand:

    python3 orchestration/outside_judge.py <project>             judge the answers of Postgres the project's testing/ folder holds, and
                                                                 write <project>/testing/outside-judge/hermit.json
    python3 orchestration/outside_judge.py <project> --file <out.ttl>     write the file HermiT is handed, and ask nothing
"""
from __future__ import annotations

import importlib.util
import json
import math
import sys
import traceback
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent
sys.path.insert(0, str(HERE))
import owl_reasoner  # noqa: E402  HermiT, through the harness's ROBOT runner (it also puts the ontology runtime on the path)
import ontology_form as of  # noqa: E402
import ontology_owl as oo  # noqa: E402
import shared  # noqa: E402
sys.path.insert(0, str(HERE / "rulebook-to-ontology" / "runtime"))
import rulebook_to_ontology  # noqa: E402

DERIVED = ("calculated", "lookup", "aggregation")
NUMBERS = ("integer", "number", "decimal", "float")
NOT_GRADED = ("__meta__",)              # (the harness's NON_GRADED_ENTITIES)
POSTGRES = "effortless-postgres"
NOT_YES_NO = "a text, a number or a date, not a yes/no: HermiT is asked which rows a rule holds of"
LEFT_OPEN = "HermiT leaves it open"


class OutsideJudgeError(ValueError):
    """The question cannot be put as it stands (answers from other rows, an unknown project)."""


class _CannotState(Exception):
    """OWL 2 DL has no way to say this formula: why, in a few words that are counted."""


_PARSER = None


def _parser():
    """rulebook-to-owl's formula parser, in the runtime rulebook-to-ontology vendors: it reads Table!{{Field}}. Its folder holds an
    ``orchestration`` package of its own, so it is loaded with this repository's set aside, and both are put back as they were."""
    global _PARSER
    if _PARSER is None:
        path = HERE / "rulebook-to-ontology" / "runtime" / "rulebook_to_owl" / "inject-into-owl.py"
        ours = lambda: [m for m in sys.modules if m == "orchestration" or m.startswith("orchestration.")]  # noqa: E731
        aside, search = {m: sys.modules.pop(m) for m in ours()}, list(sys.path)
        spec = importlib.util.spec_from_file_location("rulebook_to_owl_injector", path)
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module     # (its dataclasses look their module up by name)
        try:
            spec.loader.exec_module(module)
        finally:
            for m in ours():
                del sys.modules[m]
            sys.modules.update(aside)
            sys.path[:] = search
        _PARSER = module
    return _PARSER


# --------------------------------------------------------------------------- class expressions, in Turtle

THING, NOTHING = "owl:Thing", "owl:Nothing"


def _not(c):
    return {THING: NOTHING, NOTHING: THING}.get(c) or f"[ a owl:Class ; owl:complementOf {c} ]"


def _and(*cs):
    cs = [c for c in dict.fromkeys(cs) if c != THING]
    if NOTHING in cs:
        return NOTHING
    return THING if not cs else cs[0] if len(cs) == 1 else f"[ a owl:Class ; owl:intersectionOf ( {' '.join(cs)} ) ]"


def _or(*cs):
    cs = [c for c in dict.fromkeys(cs) if c != NOTHING]
    if THING in cs:
        return THING
    return NOTHING if not cs else cs[0] if len(cs) == 1 else f"[ a owl:Class ; owl:unionOf ( {' '.join(cs)} ) ]"


def _some(prop, filler):
    return NOTHING if filler == NOTHING else f"[ a owl:Restriction ; owl:onProperty {prop} ; owl:someValuesFrom {filler} ]"


def _has(prop, value):
    return f"[ a owl:Restriction ; owl:onProperty {prop} ; owl:hasValue {value} ]"


def _literal(text, datatype):
    return json.dumps(text, ensure_ascii=False) + "^^" + datatype


# A condition is a pair: the class of the rows it holds of, and the class of the rows it does not, each written so that HermiT can
# conclude membership from what is stated.
HOLDS, FAILS = (THING, NOTHING), (NOTHING, THING)


def _leaf(c):
    return c, _not(c)


def not_(c):
    return c[1], c[0]


def and_(*cs):
    return _and(*[c[0] for c in cs]), _or(*[c[1] for c in cs])


def or_(*cs):
    return not_(and_(*map(not_, cs)))


def if_(when, then, other):
    return or_(and_(when, then), and_(not_(when), other))


def linked_(prop, c):
    """The rows whose link (one at most) goes to a row ``c`` holds of."""
    only = THING if c[1] == THING else f"[ a owl:Restriction ; owl:onProperty {prop} ; owl:allValuesFrom {c[1]} ]"
    return _some(prop, c[0]), only


OPS = {"=": lambda a, b: a == b, "<>": lambda a, b: a != b, "<": lambda a, b: a < b, "<=": lambda a, b: a <= b,
       ">": lambda a, b: a > b, ">=": lambda a, b: a >= b}
MIRROR = {"=": "=", "<>": "<>", "<": ">", "<=": ">=", ">": "<", ">=": "<="}


class _Test:
    """What is asked of one value: a text equal to a constant (``any_case`` after LOWER), a number compared with one, or a yes/no."""

    def __init__(self, kind, op, value, any_case=False):
        self.kind, self.op, self.value, self.any_case = kind, op, value, any_case

    def of_constant(self, value):
        """Whether it holds of a constant. A blank (None) is 0, "" or FALSE."""
        if self.kind == "number":
            if value is not None and (isinstance(value, bool) or not isinstance(value, (int, float))):
                raise _CannotState("compares a text with a number")
            return OPS[self.op](0 if value is None else value, self.value)
        if self.kind == "text":
            if value is not None and not isinstance(value, str):
                raise _CannotState("compares a number with a text")
            value = value or ""
            return (value.lower() if self.any_case else value) == self.value
        return value is True

    @property
    def of_blank(self):
        return self.of_constant(None)


class _Definitions:
    """Each yes/no field of a rulebook as a class expression over the ontology's own terms, where OWL 2 DL can say it."""

    def __init__(self, rulebook, onto):
        self.rulebook, self.onto, self.parser = rulebook, onto, _parser()
        self.tables = {n: t for n, t in rulebook.items() if of.is_table(t) and n not in NOT_GRADED and t["schema"]}
        self.fields = {n: {f["name"]: f for f in t["schema"]} for n, t in self.tables.items()}
        self.first = {n: t["schema"][0]["name"] for n, t in self.tables.items()}        # (what the ontology names a row by)
        self.key = {n: next(f["name"] for f in t["schema"] if shared.to_snake_case(f["name"]) == shared.discover_primary_key(rulebook, n))
                    for n, t in self.tables.items()}                                    # (what the harness finds a row by)
        self.by = {}
        self.done, self.doing, self.lines = {}, set(), []
        self.blank_of, self.counted, self.text_links = {}, set(), {}     # what else the file must state for these definitions
        self.namespace = onto.namespace + "outside-judge/"

    # ---- terms
    def prop(self, table, field):
        return f"<{self.onto.property_iri[f'{table}.{field}']}>"

    def cls(self, table):
        return f"<{self.onto.thing_iri[table]}>"

    def me(self, table, r):
        """A row's individual."""
        name = r[self.first[table]]
        return f"<{self.onto.thing_iri[f'{table}/{name if isinstance(name, str) else json.dumps(name)}']}>"

    def row(self, table, column, value):
        """The individual of the row whose ``column`` is ``value``, or None where there is none."""
        if (table, column) not in self.by:
            self.by[table, column] = {r.get(column): self.me(table, r) for r in self.tables[table]["data"]}
        return self.by[table, column].get(value)

    def asked(self, table, field, holds=True):
        return f"<{self.namespace}{oo.quote(f'{table}.{field}', safe=oo.IRI_SAFE)}/{'true' if holds else 'false'}>"

    # ---- fields
    def field(self, table, ref):
        """The field a reference names on a row of ``table``."""
        if isinstance(ref, self.parser.QualifiedRef):
            if ref.table != table:
                raise _CannotState("reads a column of another table outside a lookup or a count")
            name = ref.column
        else:
            name = ref.name
        if name not in self.fields[table]:
            raise _CannotState("names a field the table does not have")
        return self.fields[table][name]

    def formula(self, table, f):
        if f.get("type") not in DERIVED or not f.get("formula"):
            raise _CannotState(f"reads a field of type {f.get('type')}")
        where = (table, f["name"], "formula")
        if where in self.doing:
            raise _CannotState("reads itself")
        try:
            return where, self.parser.parse_formula(f["formula"])
        except (SyntaxError, ValueError):
            raise _CannotState("its formula is not read by rulebook-to-owl's parser")

    def through(self, table, f, reading):
        """``reading`` of a derived field's formula, guarded against a formula that reads itself."""
        where, node = self.formula(table, f)
        self.doing.add(where)
        try:
            return reading(node)
        finally:
            self.doing.discard(where)

    def stored(self, f):
        return f.get("type") in of.STATED_TYPES and not f.get("isReversed")

    def is_link(self, table, f):
        return self.onto.property[f"{table}.{f['name']}"]["PropertyKind"] == "object"

    def one_value(self, table, f):
        if not self.onto.property[f"{table}.{f['name']}"]["HasOneCurrentValue"]:
            raise _CannotState("reads a cell that holds several values")
        self.blank_of[(table, f["name"])] = True

    # ---- the yes/no reading
    def defined(self, table, name):
        """The class of the rows a yes/no field is TRUE of, written once."""
        if (table, name) not in self.done:
            f = self.fields[table][name]
            try:
                self.done[table, name] = (self.through(table, f, lambda node: self.yes(table, node)), None)
            except _CannotState as why:
                self.done[table, name] = (None, str(why))
            else:
                for holds, c in zip((True, False), self.done[table, name][0]):
                    term, rows = self.asked(table, name, holds), _and(self.cls(table), c)
                    self.lines.append(f"{term} a owl:Class ." + (f"\n{rows} rdfs:subClassOf {term} ." if rows != NOTHING else ""))
        why = self.done[table, name][1]
        if why:
            raise _CannotState(why)
        return self.asked(table, name), self.asked(table, name, False)

    def yes(self, table, node):
        p = self.parser
        if isinstance(node, p.LiteralBool):
            return HOLDS if node.value else FAILS
        if isinstance(node, (p.FieldRef, p.QualifiedRef)):
            if self.field(table, node).get("datatype") != "boolean":
                raise _CannotState("reads a text, a number or a date as a yes/no")
            return self.value(table, node, _Test("yes", "=", True))
        if isinstance(node, p.UnaryOp) and node.op == "NOT":
            return not_(self.yes(table, node.operand))
        if isinstance(node, p.BinaryOp):
            return self.comparison(table, node.op, node.left, node.right)
        if isinstance(node, p.FuncCall):
            if node.name in ("AND", "OR"):
                return (and_ if node.name == "AND" else or_)(*[self.yes(table, a) for a in node.args])
            if node.name == "NOT" and len(node.args) == 1:
                return not_(self.yes(table, node.args[0]))
            if node.name == "IF" and len(node.args) in (2, 3):
                when = self.yes(table, node.args[0])
                return if_(when, self.yes(table, node.args[1]), self.yes(table, node.args[2]) if len(node.args) == 3 else FAILS)
            if node.name == "ISBLANK" and len(node.args) == 1:
                return self.value(table, node.args[0], _Test("text", "=", ""))
            if node.name == "BLANK":
                return FAILS
            if node.name == "INDEX":
                return self.value(table, node, _Test("yes", "=", True))
        raise _CannotState(self.says(node))

    def says(self, node):
        p = self.parser
        if isinstance(node, (p.Arith, p.Neg)):
            return "arithmetic"
        if isinstance(node, p.Concat):
            return "text that is joined"
        if isinstance(node, p.FuncCall):
            if node.name in ("NOW", "TODAY"):
                return "the clock"
            return f"{node.name}(...)"
        return "a constant where a yes/no is needed"

    def constant(self, node):
        """(True, the value) for a constant, else (False, None)."""
        p = self.parser
        if isinstance(node, (p.LiteralBool, p.LiteralInt, p.LiteralString)):
            return True, node.value
        if isinstance(node, p.Neg) and isinstance(node.operand, p.LiteralInt):
            return True, -node.operand.value
        if isinstance(node, p.FuncCall) and node.name == "BLANK":
            return True, ""
        return False, None

    def comparison(self, table, op, left, right):
        (left_is, _), (right_is, value) = self.constant(left), self.constant(right)
        if left_is and not right_is:
            return self.comparison(table, MIRROR[op], right, left)
        if not right_is:
            for side in (left, right):          # (the clock and arithmetic are the plainer reason, where one side is that)
                if isinstance(side, (self.parser.Arith, self.parser.Neg)) or (isinstance(side, self.parser.FuncCall) and side.name not in ("INDEX", "COUNTIFS", "COUNTIF", "IF")):
                    raise _CannotState(self.says(side))
            raise _CannotState("compares two values with each other")
        if isinstance(value, bool):
            if op not in ("=", "<>"):
                raise _CannotState("orders a yes/no")
            holds = self.yes(table, left)
            return holds if value is (op == "=") else not_(holds)
        if isinstance(value, str):
            if op not in ("=", "<>"):
                raise _CannotState("orders texts or dates")
            same = self.value(table, left, _Test("text", "=", value))
            return same if op == "=" else not_(same)
        return self.value(table, left, _Test("number", op, value))

    # ---- the rows a test holds of, for the value a formula gives
    def value(self, table, node, test):
        p = self.parser
        fixed, value = self.constant(node)
        if fixed:
            return HOLDS if test.of_constant(None if value == "" else value) else FAILS
        if isinstance(node, (p.FieldRef, p.QualifiedRef)):
            f = self.field(table, node)
            if self.stored(f):
                return self.cell(table, f, test)
            if f.get("datatype") == "boolean":
                if test.kind != "yes":
                    raise _CannotState("compares a yes/no with a text or a number")
                return self.defined(table, f["name"])
            return self.through(table, f, lambda inner: self.value(table, inner, test))
        if isinstance(node, p.FuncCall):
            if node.name == "INDEX":
                target, column, matched, key = self.lookup(node)
                found = self.linked(table, key, target, matched, self.value(target, p.FieldRef(name=column), test))
                return or_(found, not_(self.linked(table, key, target, matched, HOLDS))) if test.of_blank else found
            if node.name == "IF" and len(node.args) in (2, 3):
                when = self.yes(table, node.args[0])
                return if_(when, self.value(table, node.args[1], test),
                           self.value(table, node.args[2], test) if len(node.args) == 3 else (HOLDS if test.of_blank else FAILS))
            if node.name in ("COUNTIFS", "COUNTIF"):
                return self.count(table, node.args, test)
            if node.name == "LOWER" and len(node.args) == 1 and test.kind == "text":
                if test.value != test.value.lower():
                    return FAILS
                return self.value(table, node.args[0], _Test("text", "=", test.value, any_case=True))
        raise _CannotState(self.says(node))

    def cell(self, table, f, test):
        """The rows whose stored cell passes the test."""
        self.one_value(table, f)
        return _leaf(self.cell_class(table, f, test))

    def cell_class(self, table, f, test):
        prop = self.prop(table, f["name"])
        if self.is_link(table, f):
            if test.kind != "text" or test.any_case:
                raise _CannotState("reads a link as a value")
            if test.value == "":
                return _not(_some(prop, THING))
            row = self.row(f.get("RelatedTo"), self.first[f["RelatedTo"]], test.value)
            return _has(prop, row) if row else NOTHING
        datatype = f.get("datatype")
        xsd = oo.OWL_DATATYPE.get(of.to_xsd(datatype), of.to_xsd(datatype))
        if test.kind == "yes":
            if datatype != "boolean":
                raise _CannotState("reads a text, a number or a date as a yes/no")
            return _has(prop, _literal("true", xsd))
        if test.kind == "text":
            blank = _not(_some(prop, "rdfs:Literal"))
            if test.value == "":
                return _or(blank, _has(prop, _literal("", xsd))) if datatype == "string" else blank
            if datatype != "string":
                raise _CannotState("compares a number, a date or a yes/no with a text")
            if test.any_case:
                pattern = "".join(f"[{c.upper()}{c}]" if c.upper() != c else c for c in test.value)
                if not all(c.isalnum() or c in " -_" for c in test.value) or any(len(c.upper()) != 1 for c in test.value):
                    raise _CannotState("LOWER(...) of a text with punctuation")
                return _some(prop, _facets(xsd, ("pattern", _literal(pattern, xsd))))
            return _has(prop, _literal(test.value, xsd))
        if datatype not in NUMBERS:
            raise _CannotState("compares a text, a date or a yes/no with a number")
        number = _literal(repr(test.value), xsd)
        if xsd == "xsd:integer":                # (a bound of an integer column may be 0.5: OWL's integers are decimals)
            xsd, number = "xsd:decimal", _literal(repr(test.value), "xsd:decimal")
        facet = {"<": ["maxExclusive"], "<=": ["maxInclusive"], ">": ["minExclusive"], ">=": ["minInclusive"],
                 "=": ["minInclusive", "maxInclusive"], "<>": ["minInclusive", "maxInclusive"]}[test.op]
        inside = _some(prop, _facets(xsd, *[(name, number) for name in facet]))
        if test.op == "<>":
            return _not(inside) if test.of_blank else _and(_some(prop, "rdfs:Literal"), _not(inside))
        return _or(inside, _not(_some(prop, "rdfs:Literal"))) if test.of_blank else inside

    # ---- links
    def lookup(self, node):
        """(the table, its column, the column matched, the value looked for) of INDEX(Table!{{Column}}, MATCH(value, Table!{{Key}}, 0))."""
        p = self.parser
        if len(node.args) == 2 and isinstance(node.args[0], p.QualifiedRef) and isinstance(node.args[1], p.FuncCall) and node.args[1].name == "MATCH":
            column, match = node.args[0], node.args[1].args
            if len(match) in (2, 3) and isinstance(match[1], p.QualifiedRef) and match[1].table == column.table and column.table in self.tables:
                if column.column not in self.fields[column.table]:
                    raise _CannotState("names a field the table does not have")
                return column.table, column.column, self.names_rows(column.table, match[1].column), match[0]
        raise _CannotState("a lookup of another shape")

    def names_rows(self, table, column):
        """The column, when it is stored text and no two rows share its value: then a value of it names one row."""
        f = self.fields[table].get(column)
        values = [r.get(column) for r in self.tables[table]["data"]]
        if f is None or not self.stored(f) or f.get("datatype") != "string" or not all(isinstance(v, str) and v for v in values) or len(set(values)) != len(values):
            raise _CannotState("finds a row by a column that does not name one row")
        return column

    def linked(self, table, key, target, matched, filler):
        """The rows of ``table`` whose ``key`` is the ``matched`` column of a row of ``target`` that ``filler`` holds of."""
        p = self.parser
        if isinstance(key, (p.FieldRef, p.QualifiedRef)):
            f = self.field(table, key)
            if self.stored(f):
                return linked_(self.link(table, f, target, matched), filler)
            return self.through(table, f, lambda inner: self.linked(table, inner, target, matched, filler))
        if isinstance(key, p.FuncCall) and key.name == "INDEX":
            middle, column, by, first = self.lookup(key)
            return self.linked(table, first, middle, by, self.linked(middle, p.FieldRef(name=column), target, matched, filler))
        if isinstance(key, p.FuncCall) and key.name == "IF" and len(key.args) == 3:
            when = self.yes(table, key.args[0])
            return if_(when, self.linked(table, key.args[1], target, matched, filler), self.linked(table, key.args[2], target, matched, filler))
        raise _CannotState("a lookup by a computed key")

    def link(self, table, f, target, matched):
        """The property that links a row to the row of ``target`` its cell names: the ontology's own where the column is declared a
        relationship and is matched on what the ontology names rows by; otherwise one stated here, for each cell that names a row
        (what the ontology writes for a relationship column)."""
        self.one_value(table, f)
        if self.is_link(table, f):
            if f.get("RelatedTo") != target:
                raise _CannotState("matches a link to one table against the key of another")
            if matched == self.first[target]:
                return self.prop(table, f["name"])
        if f.get("datatype") != "string":
            raise _CannotState("matches a number or a date against a key")
        self.text_links[table, f["name"], target, matched] = True
        return self.text_link(table, f["name"], target, matched)

    def text_link(self, table, field, target, matched):
        return f"<{self.namespace}{oo.quote(f'{table}.{field}', safe=oo.IRI_SAFE)}/names/{oo.quote(f'{target}.{matched}', safe=oo.IRI_SAFE)}>"

    def count(self, table, args, test):
        """The rows whose count of linked rows passes the test: COUNTIFS(Child!{{Link}}, <this row's key>, Child!{{Field}}, constant...)."""
        p = self.parser
        if test.kind != "number":
            raise _CannotState("reads a count as a text")
        if len(args) % 2 or not args or not all(isinstance(a, p.QualifiedRef) for a in args[::2]) or len({a.table for a in args[::2]}) != 1:
            raise _CannotState("a count of another shape")
        child = args[0].table
        if child not in self.tables:
            raise _CannotState("counts something that is not a table of the rulebook (a closure)")
        link, also = None, []
        for column, wanted in zip(args[::2], args[1::2]):
            fixed, value = self.constant(wanted)
            if fixed:
                op = "="
                if isinstance(value, str):
                    for sign in ("<>", ">=", "<=", ">", "<", "="):
                        if value.startswith(sign):
                            op, value = sign, value[len(sign):]
                            try:
                                value = float(value) if "." in value else int(value)
                            except ValueError:
                                if op not in ("=", "<>"):
                                    raise _CannotState("a count of another shape")
                            break
                node = p.LiteralBool(value=value) if isinstance(value, bool) else p.LiteralString(value=value) if isinstance(value, str) else p.LiteralInt(value=value)
                also.append(self.comparison(child, op, p.FieldRef(name=column.column), node))
                continue
            if isinstance(wanted, p.QualifiedRef) and wanted.table != table or not isinstance(wanted, (p.QualifiedRef, p.FieldRef)):
                raise _CannotState("a count of another shape")
            if link is not None:
                raise _CannotState("a count of another shape")
            matched = self.names_rows(table, self.field(table, wanted)["name"])
            f = self.field(child, column)
            if not self.stored(f):
                raise _CannotState("counts through a computed link")
            link = self.link(child, f, table, matched)
        if link is None:
            raise _CannotState("counts the rows of a table, not the ones linked to a row")
        self.counted.add((child, link))
        counts, not_counted = and_(*also)

        def at_least(n):
            """At least n rows link here and count; and its denial, over every row not known to be left out."""
            if n <= 0:
                return HOLDS
            many = lambda c: NOTHING if c == NOTHING else (  # noqa: E731
                f"[ a owl:Restriction ; owl:onProperty [ owl:inverseOf {link} ] ; owl:minQualifiedCardinality "
                f"\"{n}\"^^xsd:nonNegativeInteger ; owl:onClass {_and(self.cls(child), c)} ]")
            return many(counts), _not(many(_not(not_counted)))
        k, whole = test.value, float(test.value).is_integer()
        up, above = math.ceil(k), math.floor(k) + 1
        exactly = and_(at_least(int(k)), not_(at_least(int(k) + 1))) if whole and k >= 0 else FAILS
        return {">=": lambda: at_least(up), ">": lambda: at_least(above), "<": lambda: not_(at_least(up)),
                "<=": lambda: not_(at_least(above)), "=": lambda: exactly, "<>": lambda: not_(exactly)}[test.op]()

    # ---- what the file states besides, for the definitions it holds
    def further_facts(self):
        lines, blanks, named = [], 0, 0
        rows = {t: [(self.me(t, r), r) for r in self.tables[t]["data"]] for t in self.tables}
        for table, name, target, matched in sorted(self.text_links):
            prop = self.text_link(table, name, target, matched)
            lines.append(f"{prop} a owl:ObjectProperty , owl:FunctionalProperty .")
            for me, r in rows[table]:
                found = self.row(target, matched, r.get(name)) if isinstance(r.get(name), str) and r[name] != "" else None
                named += found is not None
                lines.append(f"{me} {prop} {found} ." if found else f"{me} a {_not(_some(prop, THING))} .")
        for table, name in sorted(self.blank_of):
            link = self.is_link(table, self.fields[table][name])
            for me, r in rows[table]:
                if r.get(name) is None or (link and r[name] == ""):
                    blanks += 1
                    lines.append(f"{me} a {_not(_some(self.prop(table, name), THING if link else 'rdfs:Literal'))} .")
        for table in sorted({child for child, _ in self.counted if rows[child]}):
            lines.append(f"{self.cls(table)} owl:equivalentClass [ a owl:Class ; owl:oneOf ( {' '.join(me for me, _ in rows[table])} ) ] .")
        for table, link in sorted(self.counted):
            if not rows[table]:                 # (no row, so nothing is linked from one)
                lines.append(f"owl:Thing rdfs:subClassOf [ a owl:Restriction ; owl:onProperty {link} ; owl:allValuesFrom owl:Nothing ] .")
        for table in sorted(self.tables):
            if len(rows[table]) > 1:
                lines.append(f"[] a owl:AllDifferent ; owl:distinctMembers ( {' '.join(me for me, _ in rows[table])} ) .")
        return lines, {"blankCells": blanks, "tablesWhoseRowsAreAllThereAre": sorted({t for t, _ in self.counted}), "linksReadFromTextColumns": named}


def _facets(xsd, *facets):
    return (f"[ a rdfs:Datatype ; owl:onDatatype {xsd} ; owl:withRestrictions ( "
            + " ".join(f"[ xsd:{name} {value} ]" for name, value in facets) + " ) ]")


# --------------------------------------------------------------------------- the question, and the comparison

def owl_file(rulebook, stem="rulebook"):
    """What HermiT is handed: ``{"turtle", "definitions", "onto", "asked": [(table, field)], "why": {(table, field): why not}, "stated"}``."""
    if of._form_marker(rulebook) is not None or rulebook_to_ontology.is_ontology_form(rulebook) or rulebook_to_ontology.domain_ontology.has_declarations(rulebook):
        raise OutsideJudgeError("this rulebook is an ontology itself (its rows say what its classes and properties are): owl_reasoner.compare "
                                "holds it to HermiT fact for fact, and its tables are not the classes this module reads")
    name = rulebook.get("Name") if isinstance(rulebook.get("Name"), str) and rulebook["Name"].strip() else stem
    namespace = f"urn:effortless:{rulebook_to_ontology.slug(name)}#"
    base = rulebook_to_ontology.forms(rulebook, stem, namespace=namespace, only=(f"{stem}.ttl",))[f"{stem}.ttl"]
    onto = oo._Ontology(of.inject(rulebook), "the rulebook", namespace=namespace, stated=True)
    defs = _Definitions(rulebook, onto)
    asked, why = [], {}
    for table, fields in defs.fields.items():
        for field in fields.values():
            if field.get("type") not in DERIVED:
                continue
            if field.get("datatype") != "boolean":
                why[table, field["name"]] = NOT_YES_NO
                continue
            try:
                defs.defined(table, field["name"])
                asked.append((table, field["name"]))
            except _CannotState as reason:
                why[table, field["name"]] = str(reason)
    further, stated = defs.further_facts()
    head = "\n\n# Added by orchestration/outside_judge.py: each yes/no rule as the class of the rows it holds of, and of those it does not\n\n"
    turtle = base + head + "\n".join(defs.lines) + "\n\n# What the rows say that OWL does not assume: a blank cell has no value, two rows are two things\n\n" + "\n".join(further) + "\n"
    return {"turtle": turtle, "definitions": defs, "onto": onto, "asked": asked, "why": why, "stated": stated}


def _same_cell(stored, answered, datatype):
    if stored in (None, "") or answered in (None, ""):
        return stored in (None, "") and answered in (None, "")
    if datatype in NUMBERS:
        return math.isclose(float(stored), float(answered), rel_tol=1e-9, abs_tol=1e-12)
    return stored == answered


def _answers_by_row(rulebook, answers, defs):
    """{table: {key: Postgres's row}}, refused when Postgres answered for other rows than the rulebook holds now."""
    out = {}
    for table, definition in defs.tables.items():
        if not definition["data"] or not any(f.get("type") in DERIVED for f in definition["schema"]):
            continue
        entity = shared.to_snake_case(table)
        if entity not in answers:
            raise OutsideJudgeError(f"Postgres gave no answers for {table} ({entity}.json)")
        key_field = defs.key[table]
        found = {str(r.get(shared.to_snake_case(key_field))): r for r in answers[entity]}
        if len({str(r.get(key_field)) for r in definition["data"]}) != len(definition["data"]):
            raise OutsideJudgeError(f"two rows of {table} have the same {key_field}, which the harness finds a row's answers by")
        out[table] = []
        for row in definition["data"]:
            theirs = found.get(str(row.get(key_field)))
            if theirs is None:
                raise OutsideJudgeError(f"Postgres gave no answer for {table} {row.get(key_field)}: grade the project again first")
            for f in definition["schema"]:
                column = shared.to_snake_case(f["name"])
                # (only the cells a rule here reads: they are what HermiT and Postgres must both have been given)
                if (table, f["name"]) in defs.blank_of and f.get("datatype") in ("string", "boolean", *NUMBERS) and column in theirs \
                        and not _same_cell(row.get(f["name"]), theirs[column], f.get("datatype")):
                    raise OutsideJudgeError(f"Postgres answered from other rows than the rulebook holds: {table} {row.get(key_field)} has "
                                            f"{f['name']} {row.get(f['name'])!r} here and {theirs[column]!r} there. Grade the project again first")
            out[table].append((row, theirs))
    return out


def judge(rulebook, answers, blank_logic="coerce", stem="rulebook"):
    """HermiT's conclusions beside Postgres's. ``answers``: {entity: [rows]}, as the harness's test-answers hold them."""
    if blank_logic != "coerce":
        return {"ran": False, "reason": f"the project sets erbBlankLogic={blank_logic}: a blank is \"not known\" there, and this comparison reads a blank as FALSE, 0 and \"\""}
    try:
        file = owl_file(rulebook, stem)
    except of.OntologyFormError as e:
        return {"ran": False, "reason": f"rulebook-to-ontology does not write this rulebook as OWL: {e}"}
    defs = file["definitions"]
    rows = _answers_by_row(rulebook, answers, defs)
    result = {"ran": True, "reasoner": None, "agreed": 0, "disagreed": 0, "outside": 0, "outsideBecause": {}, "disagreements": [],
              "selfLinks": [], "fields": {}, "statedForHermiT": file["stated"]}
    concluded = set()
    asked = [(t, f) for t, f in file["asked"] if t in rows]
    if asked:
        said = owl_reasoner.reason(file["turtle"])
        if not said["ran"]:
            return {"ran": False, "reason": said["reason"]}
        if not said["consistent"]:
            return {"ran": False, "reason": "HermiT finds that the stated rows contradict each other, and everything follows from a contradiction"}
        result["reasoner"] = said["reasoner"]
        concluded = {(s, o) for s, p, o in said["assertions"] if p == owl_reasoner.RDF_TYPE}
        links = [(s, p, o) for s, p, o in said["assertions"] if s == o]
        if links:
            import rdflib
            stated = rdflib.Graph().parse(data=file["turtle"], format="turtle")
            result["selfLinks"] = [list(l) for l in links if tuple(map(rdflib.URIRef, l)) not in stated]
    because = Counter()
    for table, pairs in rows.items():
        for f in defs.tables[table]["schema"]:
            if f.get("type") not in DERIVED:
                continue
            name = f"{table}.{f['name']}"
            why = file["why"].get((table, f["name"]))
            if why:
                because[why] += len(pairs)
                result["fields"][name] = {"outside": len(pairs), "because": why}
                continue
            here = Counter()
            for row, theirs in pairs:
                me = defs.me(table, row)[1:-1]
                true, false = ((me, defs.asked(table, f["name"], holds)[1:-1]) in concluded for holds in (True, False))
                if true and false:
                    raise OutsideJudgeError(f"{name} of {row[defs.key[table]]}: HermiT concludes TRUE and FALSE. The two classes were stated wrongly here")
                if not true and not false:
                    because[LEFT_OPEN] += 1
                    here["outside"] += 1
                    continue
                postgres = theirs.get(shared.to_snake_case(f["name"]))
                if postgres not in (True, False, None):
                    raise OutsideJudgeError(f"{name} of {row[defs.key[table]]} is {postgres!r} in Postgres's answers, not a yes/no")
                if bool(postgres) is true:      # (a blank is FALSE: erbBlankLogic=coerce, as the harness compares a yes/no)
                    here["agreed"] += 1
                else:
                    here["disagreed"] += 1
                    result["disagreements"].append({"table": table, "row": row[defs.key[table]], "field": f["name"], "formula": f["formula"],
                                                    "postgres": postgres, "hermit": true})
            result["fields"][name] = dict(here)
            result["agreed"] += here["agreed"]
            result["disagreed"] += here["disagreed"]
    result["outside"] = sum(because.values())
    result["outsideBecause"] = dict(because.most_common())
    return result


def in_words(slug, said):
    """The result in a few lines, for the harness's log."""
    if not said["ran"]:
        return f"Outside judge (HermiT) on {slug}: NOT RUN: {said['reason']}"
    judged, total = said["agreed"] + said["disagreed"], said["agreed"] + said["disagreed"] + said["outside"]
    if not judged:
        return f"Outside judge (HermiT) on {slug}: it can judge none of the {total} derived values ({'; '.join(said['outsideBecause'])})"
    lines = [f"Outside judge (HermiT) on {slug}: of {total} derived values it judged {judged}: {said['agreed']} as Postgres has them, "
             f"{said['disagreed']} not. {said['outside']} are outside what it can judge."]
    lines += [f"  DISAGREES: {d['table']} {d['row']}.{d['field']}: Postgres {d['postgres']}, HermiT {d['hermit']} ({d['formula']})" for d in said["disagreements"][:20]]
    return "\n".join(lines)


def report_path(testing_dir):
    return Path(testing_dir) / "outside-judge" / "hermit.json"


def record(testing_dir, said):
    path = report_path(testing_dir)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(said, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    return said


def judge_project(slug, rulebook, testing_dir, blank_logic):
    """Judge the answers Postgres gave in this project's run, and write the result beside them. A question that cannot be put (answers
    from other rows, a rulebook that is an ontology itself, HermiT out of time or out of reach) is written as not run, with why: the run
    it belongs to stands."""
    folder = Path(testing_dir) / POSTGRES / "test-answers"
    try:
        if not folder.is_dir():
            raise OutsideJudgeError(f"{slug} has no answers of Postgres to judge: {folder} is not there")
        answers = {p.stem: json.loads(p.read_text(encoding="utf-8")) for p in sorted(folder.glob("*.json"))}
        said = judge(rulebook, answers, blank_logic, stem=slug)
    except OutsideJudgeError as e:
        said = {"ran": False, "reason": str(e)}
    except Exception as e:                  # (the run's grades are made: a judge that breaks is said in full, and does not lose them)
        traceback.print_exc()
        said = {"ran": False, "reason": f"the outside judge stopped on an error: {type(e).__name__}: {e}"}
    return record(testing_dir, said)


def main(argv):
    import os
    if not argv or len(argv) not in (1, 3) or (len(argv) == 3 and argv[1] != "--file"):
        raise SystemExit(__doc__.split("\nUsage:\n")[1])
    slug = argv[0]
    os.environ["ERB_DOMAIN"] = slug         # (the harness reads the project from it: its folders, its rulebook, its blank setting)
    spec = importlib.util.spec_from_file_location("test_orchestrator", HERE / "test-orchestrator.py")
    harness = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(harness)
    rulebook = json.loads(Path(harness.RULEBOOK_PATH).read_text(encoding="utf-8"))
    if len(argv) == 3:
        Path(argv[2]).write_text(owl_file(rulebook, slug)["turtle"], encoding="utf-8")
        return 0
    said = judge_project(slug, rulebook, harness.TESTING_DIR, harness.BLANK_LOGIC)
    print(in_words(slug, said))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main(sys.argv[1:]))
    except (OutsideJudgeError, of.OntologyFormError) as e:
        raise SystemExit(str(e))
