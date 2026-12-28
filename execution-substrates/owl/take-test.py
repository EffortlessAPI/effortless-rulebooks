#!/usr/bin/env python3
"""
Take Test - OWL Execution Substrate

GUARD: This substrate must compute calculated fields using its own native
engine: the generated SHACL-AF SPARQL rules, executed by a SPARQL 1.1 engine
(pyoxigraph). It must NOT import python_only_erb_simulator or call
compute_lookups / compute_aggregations from any orchestration helper. Fields it
cannot compute natively (SHACL rules that fail to compile, or formula classes
the rulebook-to-owl translator doesn't yet support) must be left null and
counted as failures by the grader.

This script runs the SHACL-AF rules to compute the derived values:
1. Loads the generated ontology, individuals and SHACL rules
2. Runs every sh:SPARQLRule once, in ascending sh:order (the injector emits each
   rule's depth in the formula DAG); the shapes of one erb:fixpointGroup are
   repeated until they add nothing
3. Reads every row's cells back and writes them to test-answers/

The computation happens in the SPARQL engine, not in Python code; Python only
sequences the rules. pyshacl was dropped because it evaluates every rule once per
focus node and repeats whole passes until nothing changes, which on a large
rulebook takes hours and never converges within its pass cap.

Nothing here knows how a name was minted. src/manifest.json, which both injectors
write, says which class each table is, which property each field is, and which
property holds a row's key. (Until 2026-11-25 this file carried the namespace as
a constant, https://w3id.org/effortless-ntwf#, and rebuilt every IRI from it.)

When the build also wrote ontology-with-individuals.ttl (the commercial tool's
OWL 2 DL document), a description-logic reasoner reads it too: ROBOT with HermiT,
in Docker. See dl_check().
"""

import functools
import queue
import threading
from collections import deque
from concurrent.futures import ThreadPoolExecutor
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

# Auto-install dependencies if needed
def ensure_dependencies():
    """Install required packages if not present."""
    try:
        import rdflib
        import pyoxigraph
    except ImportError:
        print("Installing dependencies...")
        subprocess.check_call([
            sys.executable, "-m", "pip", "install",
            "rdflib", "pyoxigraph", "--quiet"
        ])

ensure_dependencies()

from rdflib import BNode, Graph, Namespace, Literal, URIRef
from rdflib.namespace import RDF, RDFS, XSD
import pyoxigraph

# pyoxigraph 0.5.9 and older multiply some xsd:decimals wrongly (an error where
# there is a product). An engine that quietly computes other values is worse than
# none, so an old one is refused.
_ENGINE = tuple(int(re.match(r'\d+', part).group(0)) for part in pyoxigraph.__version__.split('.')[:3])
if _ENGINE < (0, 5, 10):
    raise SystemExit(
        f"pyoxigraph {pyoxigraph.__version__} is too old to run these rules: versions before 0.5.10 "
        f"multiply some decimals wrongly. Upgrade it: python3 -m pip install -U pyoxigraph")

# Add project root to path for shared imports
sys.path.insert(0, str(Path(__file__).resolve().parent.parent.parent))

from orchestration.shared import load_rulebook

# Script directory
script_dir = Path(__file__).parent.resolve()


# =============================================================================
# NAMES
# =============================================================================

SH = Namespace("http://www.w3.org/ns/shacl#")
# The generator's own vocabulary (a row's key, a rule's fixpoint group).
ERB = Namespace("https://effortlessapi.com/ns/erb#")


def load_manifest(src_dir: Path) -> dict:
    """src/manifest.json: the class of each table, the property of each field,
    the property that holds a row's key."""
    path = src_dir / "manifest.json"
    if not path.exists():
        raise SystemExit(
            f"{path} is missing. Both OWL injectors write it since 2026-11-25; these files are "
            f"from an older build. Rebuild the project (for effortless-owl, with the published "
            f"rulebook-to-owl of that date or later).")
    return json.loads(path.read_text(encoding='utf-8'))


# =============================================================================
# UTILITY FUNCTIONS
# =============================================================================

@functools.lru_cache(maxsize=None)
def camel_to_snake(name: str) -> str:
    """Convert CamelCase to snake_case for output compatibility."""
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', name)
    s2 = re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower()
    # Normalize consecutive underscores to single underscore
    return re.sub('_+', '_', s2)


def _one_value(values, table_name, field_name, pk_value):
    """The single value of a cell. Rules run in sh:order and only add triples, so
    a cell with two values means a rule fired on an input that was not there yet:
    a defect in the rules, reported, never settled by picking one."""
    distinct = []
    for v in values:
        if v not in distinct:
            distinct.append(v)
    if len(distinct) == 1:
        return distinct[0]
    raise ValueError(
        f"{table_name}.{field_name} (id={pk_value!r}) holds several values {distinct!r}. "
        f"A rule fired before the field it reads was computed; fix the rule's sh:order "
        f"rather than choosing a value.")


def rdf_value_to_python(value, graph=None, key_property=None):
    """Convert an RDF value to Python native type."""
    if value is None:
        return None
    if isinstance(value, URIRef) and graph is not None and key_property is not None:
        # A relationship resolved to an individual: that row's key, verbatim.
        key = graph.value(value, key_property)
        if key is not None:
            return str(key)

    if isinstance(value, Literal):
        py_val = value.toPython()
        if isinstance(py_val, bool):
            return py_val
        if isinstance(py_val, (int, float)):
            return py_val
        return str(py_val)

    if isinstance(value, URIRef):
        # An FK / lookup that resolved to an individual comes back as that
        # individual's IRI (effortless-ntwf:<pk> = https://w3id.org/effortless-ntwf#<pk>).
        # The conformance answer is the bare PK — what Postgres stores in the
        # FK text column — so strip the namespace to the local name. This is the
        # OWL analogue of selecting the id column, not the row's IRI. (Robust to
        # any namespace: splits on the last '#' or '/'.)
        iri = str(value)
        local = re.split(r'[#/]', iri)[-1]
        return local

    return str(value)


# =============================================================================
# SHACL REASONING
# =============================================================================

THIS_VAR = re.compile(r'\$this\b')
CONSTRUCT_HEAD = re.compile(r'(?:\s*(?:PREFIX\s+\S+\s*<[^>]*>\s*)*)CONSTRUCT\b')
SUBSELECT = re.compile(r'\bSELECT\b([^{]*?)\bWHERE\b', re.S)
XSD_STRING = pyoxigraph.NamedNode('http://www.w3.org/2001/XMLSchema#string')
XSD_DOUBLE = pyoxigraph.NamedNode('http://www.w3.org/2001/XMLSchema#double')
RDF_TYPE_NODE = pyoxigraph.NamedNode('http://www.w3.org/1999/02/22-rdf-syntax-ns#type')
MAX_FIXPOINT_PASSES = 10000


def _sqrt(value):
    """XPath math:sqrt, which SQRT() compiles to and Oxigraph does not ship."""
    try:
        number = float(value.value)
    except (AttributeError, TypeError, ValueError):
        return None
    return None if number < 0 else pyoxigraph.Literal(repr(math.sqrt(number)), datatype=XSD_DOUBLE)


CUSTOM_FUNCTIONS = {
    pyoxigraph.NamedNode('http://www.w3.org/2005/xpath-functions/math#sqrt'): _sqrt,
}


FOCUS_PATTERN = re.compile(r'WHERE\s*\{\s*(\$this\s+a\s+\S+)\s*\.')
# `OPTIONAL { ?v erb:key ?v__key . }`: the key of the row a value names, read beside the value (rulebook-to-owl's _keyed)
KEYED_READ = re.compile(r'OPTIONAL\s*\{\s*\?\w+\s+\S+\s+\?\w+__key\s*\.\s*\}')
OPTIONAL_ON_FOCUS = re.compile(r'OPTIONAL\s*\{(\s*)(\$this\b)')
FOCUS_FIRST = re.compile(r'\s*\$this\s+a\s+\S+\s*\.')


def _focus_in_optionals(construct: str) -> str:
    """The same rule, with each OPTIONAL group that starts at $this read for the focus node's own rows.

    Oxigraph evaluates an OPTIONAL group on its own before joining it, over every triple of the group's first
    property (every link table's `subject`, for a label): a rule over a table of 128 rows took 70 ms for it, over
    an empty one the same. A group of triples alone is read row by row instead, as a LATERAL group (SPARQL
    SEP-0006, which Oxigraph runs): `$this` is the row's, so each value is one look in the store's index, and the
    answer is the OPTIONAL's (a group that finds nothing leaves the row as it is). Over the 65,792 ancestor rows
    of a world of 1,025 individuals, a rule reading three of the row's own values took 380 ms with the class said
    again in each group (below) and 226 ms so. So is a value read with the key of the row it names beside it
    (`OPTIONAL { ?v erb:key ?v__key . }` inside the group): a Name made of two labels took 561 ms read once per
    distinct label (_lookup_once_per_value) and 279 ms so. A group holding any other group of its own (a lookup, which
    _lookup_once_per_value reads once per value, or a sub-select) has the focus node's class said again at its
    head instead: the rule's own `$this a <Class>` already restricts the group to the class's individuals, so the
    answer is the same, and the group is read for the class alone (0.7 ms)."""
    focus = FOCUS_PATTERN.search(construct)
    if focus is None:
        return construct
    out, i = [], 0
    for m in OPTIONAL_ON_FOCUS.finditer(construct):
        if m.start() < i:
            continue
        open_at = construct.index('{', m.start())
        end = _group_end(construct, open_at)
        if end is None:
            continue
        body = KEYED_READ.sub('', construct[open_at + 1:end])
        around = _groups_around(construct, m.start())
        # (LATERAL is the OPTIONAL only where $this is the row's already: the group the OPTIONAL is in begins with `$this a C .`)
        focused = bool(around) and FOCUS_FIRST.match(construct, around[-1] + 1) is not None
        if '{' in body or '}' in body or not focused:
            out.append(construct[i:m.start()] + f'OPTIONAL {{{m.group(1)}{focus.group(1)} . {m.group(2)}')
            i = m.end()
        else:
            out.append(construct[i:m.start()] + 'LATERAL { ' + construct[m.start():end + 1] + ' }')
            i = end + 1
    out.append(construct[i:])
    return ''.join(out)


KEY_EQUALITY = re.compile(r'FILTER\(\s*COALESCE\(\s*\?(\w+)__key\s*,\s*STR\(\s*\?\1\s*\)\s*\)\s*=\s*COALESCE\(\s*\?(\w+)__key\s*,\s*STR\(\s*\?\2\s*\)\s*\)\s*\)')


def _keyed_triple(var: str) -> "re.Pattern":
    """`<subject> <property> ?var . OPTIONAL { ?var erb:key ?var__key . }`: a value and the key of the row it
    names (a COUNTIFS' back-FK, in rulebook-to-owl's rules)."""
    return re.compile(r'(\S+)\s+(\S+)\s+\?' + var + r'\s*\.\s*(OPTIONAL\s*\{\s*\?' + var + r'\s+\S+\s+\?' + var + r'__key\s*\.\s*\})')


def _groups_around(text: str, at: int) -> tuple:
    """The `{` of every group that holds text[at], outermost first (quoted strings skipped)."""
    stack, i, quote = [], 0, None
    while i < at:
        c = text[i]
        if quote:
            if c == '\\':
                i += 1
            elif c == quote:
                quote = None
        elif c in '"\'':
            quote = c
        elif c == '{':
            stack.append(i)
        elif c == '}':
            stack.pop()
        i += 1
    return tuple(stack)


OPTIONAL_HEAD = re.compile(r'OPTIONAL\s*\{\s*$')
RESTATED_CLASS = re.compile(r'^\s*(\S+)\s+a\s+\S+\s*\.\s*')


def _join_on_key_equality(construct: str) -> str:
    """An aggregate that counts the rows whose value equals this row's, as the generator writes it, is
    `?child P ?a . ?this Q ?b . FILTER(COALESCE(?a__key, STR(?a)) = COALESCE(?b__key, STR(?b)))`. Oxigraph
    pairs every ?child with every ?this and then filters: 191 x 4,160 pairs took 1.2 s for one rule of a world
    of 257 individuals. Each side is made to bind the same variable to that text instead, and the two are
    joined on it (30 ms, the same rows): an equal pair of texts is a pair the filter lets through, and a row
    with no value is in neither. A filter this does not recognise is left as it is.

    The text is said so that Oxigraph knows it is always there: COALESCE(key, STR(value), value). Oxigraph
    joins two groups by a hash of their shared variables only when it knows each of them is bound in every
    answer, and the result of a function (STR) or of a variable an OPTIONAL binds may be missing, as far as it
    can tell; so it compared every row of one side with every row of the other (65,792 x 768 for a count of a
    world of 1,025 individuals: 1.4 s; hashed, 0.18 s). The value itself, last, is always bound, and is reached
    only where STR fails, which it does for a blank node alone; a blank node with no key never matched (the
    filter's COALESCE failed), and is left out of the side by name, so the rows joined are the filter's.
    Hashed, each side is read on its own: the class its row is of, where the filter's group says it
    (`?child a C .`), is said again inside the side, or the side holds the property's triples of every table
    (every link table has a subject).

    A side may be a value the generator reads in an OPTIONAL of its own (a COUNTIFS' second criteria:
    `OPTIONAL { ?child Q ?c2 . OPTIONAL { ?c2 erb:key ?c2__key . } }`, as the next pair). The filter, in the
    group the OPTIONAL is in, lets no row through whose value is missing, so the OPTIONAL is the same as the
    value read outright, and the whole OPTIONAL becomes the side. A side anywhere else (deeper, or under
    another OPTIONAL) is not the filter's alone, and the filter is left as it is."""
    # Every filter is looked at on the text as the generator wrote it, and all are rewritten at once at the end. The two
    # sides of the filters that read one row (a count of the rows whose subject AND object are this row's) are one
    # sub-select: that row is read once, with both texts.
    plans, taken = [], []
    for number, match in enumerate(KEY_EQUALITY.finditer(construct)):
        where = _groups_around(construct, match.start())
        spans = []
        for var in (match.group(1), match.group(2)):
            found = _keyed_triple(var).search(construct)
            if found is None:
                break
            around = _groups_around(construct, found.start())
            if around == where:
                spans.append((found.start(), found.end(), found, var))
                continue
            if around[:-1] != where:
                break
            head = OPTIONAL_HEAD.search(construct, 0, around[-1] + 1)
            close = _group_end(construct, around[-1])
            inside = construct[around[-1] + 1:close]
            restated = RESTATED_CLASS.match(inside)
            lead = restated.end() if restated and restated.group(1) == found.group(1) else 0
            if head is None or close is None or inside[lead:].strip() != found.group(0).strip():
                break
            spans.append((head.start(), close + 1, found, var))
        if len(spans) != 2 or spans[0][2].group(1) == spans[1][2].group(1):
            continue
        if any(a < y and x < b for a, b, _, _ in spans for x, y in taken):
            continue
        taken.extend((a, b) for a, b, _, _ in spans)
        plans.append((match, where, spans, f'?_joinkey{number}'))
    if not plans:
        return construct

    def klass_of(subject, where):
        for t in re.finditer(re.escape(subject) + r'\s+a\s+(\S+)\s*\.', construct):
            if _groups_around(construct, t.start()) == where:
                return f'{subject} a {t.group(1)} . '
        return ''

    sides = {}  # (subject, the filter's group) -> [(start, end, body, shared)]
    for match, where, spans, shared in plans:
        for a, b, found, var in spans:
            body = (f'{found.group(1)} {found.group(2)} ?{var} . {found.group(3)} '
                    f'FILTER(BOUND(?{var}__key) || !isBlank(?{var})) '
                    f'BIND(COALESCE(?{var}__key, STR(?{var}), ?{var}) AS {shared})')
            sides.setdefault((found.group(1), where), []).append((a, b, body, shared))
    edits = [(match.start(), match.end(), '') for match, _, _, _ in plans]
    for (subject, where), parts in sides.items():
        parts.sort()
        names = ' '.join(shared for _, _, _, shared in parts)
        bodies = ' '.join(body for _, _, body, _ in parts)
        edits.append((parts[0][0], parts[0][1], f'{{ SELECT {subject} {names} WHERE {{ {klass_of(subject, where)}{bodies} }} }}'))
        edits.extend((a, b, '') for a, b, _, _ in parts[1:])
    for a, b, text in sorted(edits, reverse=True):
        construct = construct[:a] + text + construct[b:]
    return construct


CHILD_OF_THIS = re.compile(r'(\?child\s+a\s+\S+\s*\.)\s*(\?child\s+\S+\s+\$this\s*\.)')


def _children_first(construct: str) -> str:
    """An aggregate over the rows that name this row, as the generator writes it: `$this a P . ?child a C .
    ?child <fk> $this .`. Oxigraph starts from $this's class and looks up every triple whose object is the row,
    of any property (the 512 attendances of a world of 1,025 individuals were found among the 66,000 links whose
    object is somebody: 157 ms for a count, for each of ten such counts). Said as a sub-select, the children and
    the row each names are read first, from the child's class, and joined to $this by a hash: the same pairs
    (both variables are bound by the sub-select's own triples), in 1 ms."""
    return CHILD_OF_THIS.sub(lambda m: f'{{ SELECT ?child $this WHERE {{ {m.group(1)} {m.group(2)} }} }}', construct)


PATH_BOTH_ENDS = re.compile(r'(\?\w+)\s+(<[^>\s]+>|[\w-]+:[\w-]+)\+\s+(\?\w+)\s*\.')


def _path_once(construct: str) -> str:
    """`?a <p>+ ?b` with both ends bound by the rule's own triples (an aggregate counting the rows whose two
    ends are joined by a path) is asked by Oxigraph once for each row, from the one end to the other: 90 us a
    row, 6 s for the 65,000 ancestor rows of a world of 1,025 individuals. Said as a sub-select that asks for
    every pair the path joins, once, and joined to the rows, it is the same set of pairs (a path yields each pair
    once) in 0.35 s. Only `+`: `*` also joins a node to itself even where the node has no triple."""
    return PATH_BOTH_ENDS.sub(lambda m: f'{{ SELECT {m.group(1)} {m.group(3)} ?_once WHERE {{ {m.group(1)} {m.group(2)}+ {m.group(3)} }} }}', construct)


def _group_end(text: str, start: int):
    """The index of the `}` closing the `{` at text[start], skipping quoted strings; None when it never closes."""
    depth, i, quote = 0, start, None
    while i < len(text):
        c = text[i]
        if quote:
            if c == '\\':
                i += 1
            elif c == quote:
                quote = None
        elif c in '"\'':
            quote = c
        elif c == '{':
            depth += 1
        elif c == '}':
            depth -= 1
            if depth == 0:
                return i
        i += 1
    return None


LOOKUP_GROUP = re.compile(r'OPTIONAL\s*\{(\s*\$this\s+a\s+\S+\s*\.)?(\s*\$this\s+(?!a\s)(\S+)\s+(\?\w+)\s*\.)(.*)\}\s*$', re.S)


def _lookup_once_per_value(construct: str) -> str:
    """A lookup is a group `OPTIONAL { $this a C . $this <link> ?j0 . <what is read from the row ?j0 names> }`
    whose second half never mentions $this. Oxigraph runs it over every row of C (65,792 ancestor rows of a world
    of 1,025 individuals: 2 s for a label, 3 s on the two together), though ?j0 takes 1,025 different values. The
    second half is asked once for each distinct ?j0 (a sub-select over the values the link takes), and joined to the
    rows on ?j0: the same rows, 0.19 s. A group that has a sub-select, an aggregate or a name outside it is left as it is."""
    where_at = construct.find('WHERE')
    if where_at < 0:
        return construct
    out, i, count = [], 0, 0
    for found in re.finditer(r'OPTIONAL\s*\{', construct[where_at:]):
        start = where_at + found.start()
        if start < i:
            continue
        open_at = construct.index('{', start)
        end = _group_end(construct, open_at)
        if end is None:
            continue
        group = construct[start:end + 1]
        m = LOOKUP_GROUP.match(group)
        if m is None:
            continue
        focus_class, link, prop, value, rest = m.groups()
        if '$this' in rest or re.search(r'\bSELECT\b|\bGROUP\b|\bVALUES\b', rest) or not re.search(re.escape(value) + r'\b', rest):
            continue
        outside = construct[:start] + construct[end + 1:]
        outputs = sorted({v for v in re.findall(r'\?\w+', rest) if v != value and re.search(re.escape(v) + r'\b', outside)})
        if not outputs:
            continue
        klass = re.search(r'\$this\s+a\s+(\S+)', focus_class).group(1) if focus_class else None
        if klass is None:
            continue
        values = (f'{{ SELECT DISTINCT {value} ?_once WHERE {{ ?_t{count} a {klass} . ?_t{count} {prop} {value} . BIND(1 AS ?_once) }} }}')
        out.append((start, end + 1, f'OPTIONAL {{{focus_class}{link} {{ SELECT {value} {" ".join(outputs)} ?_once WHERE {{ {values} {rest} }} }} }}'))
        count += 1
    for start, end, text in reversed(out):
        construct = construct[:start] + text + construct[end:]
    return construct


NOW_CALL = re.compile(r'\bNOW\(\s*\)')


def pinned_now(manifest: dict):
    """The instant every NOW() of the rules is to read, as an xsd:dateTime literal in the rules' own zone, when the
    run pins the clock (FORMULA_NOW, as every other engine reads it); None when it does not. The rules then read the
    runner's own clock. rulebook-to-owl says in the manifest which zone its datetimes are written in (``now``); rules
    built before it said so cannot be pinned, and a run that asks is refused rather than run on the wrong clock."""
    instant = (os.environ.get("FORMULA_NOW") or "").strip()
    if not instant:
        return None
    said = manifest.get("now")
    if not isinstance(said, dict) or not said.get("timezone"):
        raise RuntimeError("FORMULA_NOW asks for the rules' NOW() to be pinned, and src/manifest.json does not say which zone the "
                           "rules write datetimes in (its 'now'): they were built by a rulebook-to-owl older than 2026-12-20; build them again")
    import datetime as _dt
    from zoneinfo import ZoneInfo
    try:
        when = _dt.datetime.fromisoformat(re.sub(r'^(\d{4}-\d{2}-\d{2})\s+', r'\1T', instant).replace("Z", "+00:00"))
    except ValueError:
        raise RuntimeError(f"FORMULA_NOW {instant!r} is not an ISO-8601 datetime")
    zone = _dt.timezone.utc if said["timezone"] == "UTC" else ZoneInfo(said["timezone"])
    when = (when if when.tzinfo else when.replace(tzinfo=zone)).astimezone(zone)
    text = when.strftime('%Y-%m-%dT%H:%M:%S') + (('.%06d' % when.microsecond).rstrip('0') if when.microsecond else "")
    offset = int(when.utcoffset().total_seconds() // 60)
    text += f"{'-' if offset < 0 else '+'}{abs(offset) // 60:02d}:{abs(offset) % 60:02d}"
    return f'"{text}"^^<http://www.w3.org/2001/XMLSchema#dateTime>'


def load_sparql_rules(shacl_graph: Graph, manifest: dict | None = None) -> list:
    """Every sh:SPARQLRule as (order, label, target_class, construct, group, derives),
    sorted by sh:order. Both injectors give every rule an sh:order (its depth in
    the formula DAG); a rule without one cannot be sequenced and is refused.
    ``manifest``: the rules' manifest. When the run pins the clock (FORMULA_NOW), each NOW() of a rule reads that
    instant (``pinned_now``) instead of the runner's own clock."""
    rules, now = [], None
    for shape, target in shacl_graph.subject_objects(SH.targetClass):
        group = shacl_graph.value(shape, ERB.fixpointGroup)
        derives = shacl_graph.value(shape, ERB.derives)
        for rule in shacl_graph.objects(shape, SH.rule):
            construct = shacl_graph.value(rule, SH.construct)
            if construct is None:
                continue
            label = shacl_graph.value(rule, RDFS.label)
            # sh:order sits on the rule (this repo's injector: several rules to a
            # shape) or on its shape (rulebook-to-owl: one shape per rule).
            order = shacl_graph.value(rule, SH.order)
            if order is None:
                order = shacl_graph.value(shape, SH.order)
            if order is None:
                raise RuntimeError(f"SHACL rule {label} carries no sh:order; it cannot be sequenced.")
            text = str(construct)
            if NOW_CALL.search(text) and os.environ.get("FORMULA_NOW"):
                now = now or pinned_now(manifest or {})
                text = NOW_CALL.sub(now, text)
            rules.append((int(order.toPython()), str(label), str(target), _path_once(_lookup_once_per_value(_focus_in_optionals(_children_first(_join_on_key_equality(text))))),
                          str(group) if group is not None else None,
                          str(derives) if derives is not None else None))
    rules.sort(key=lambda r: (r[0], r[1]))
    return rules


def _returns_this(construct: str) -> bool:
    where = construct[construct.find('WHERE'):]
    # (the sub-SELECTs _join_on_key_equality adds only bring a text to join on: they are not the rule's own)
    return all('$this' in projection for projection in SUBSELECT.findall(where) if '?_joinkey' not in projection and '?_once' not in projection)


def _one_query(rule) -> bool:
    """A rule that is one query over every focus node at once, constructing no blank node: what the store can add itself."""
    query = THIS_VAR.sub('?this', rule[3])
    return _returns_this(rule[3]) and bool(CONSTRUCT_HEAD.match(query)) and '_:' not in query[:query.find('WHERE')]


def _constructed(store, rule) -> bytes:
    """The triples a one-query rule constructs, as N-Triples: the store makes and writes them, none of them a Python
    object, and lets other threads run meanwhile."""
    try:
        return store.query(THIS_VAR.sub('?this', rule[3]), custom_functions=CUSTOM_FUNCTIONS).serialize(format=pyoxigraph.RdfFormat.N_TRIPLES)
    except SyntaxError as exc:
        raise RuntimeError(f"SHACL rule {rule[1]} is not valid SPARQL: {exc}") from exc


# The rules of one sh:order read only what the orders before them made (an order is a field's depth in the formula DAG),
# so they are asked at once, each on its own thread: the store answers queries in parallel and releases the interpreter
# while it does. What each constructs is added as it comes (a write does not disturb a query in flight: each reads the
# store as it was when it began, and no rule of the order reads what another of it writes). With one processor the
# rules are said as INSERTs instead, which is quicker one at a time. Over a world of 1,025 individuals the 166 rules took
# 4.0 s one after another and 3.0 s so (most of an order's time is its slowest rule); the triples are the same.
RULE_THREADS = max(1, min(8, (getattr(os, 'process_cpu_count', None) or os.cpu_count)() or 1))   # (the processors this process may use)


def _fire(store, rule, count_new=False) -> int:
    """Run one rule once; with count_new, return how many new triples it added (otherwise 0).

    A rule whose every sub-SELECT returns $this (SHACL 5.3.1; the commercial tool
    and, since 2026-11-25, this repo's injector) means the same evaluated once for
    all focus nodes, with $this an ordinary variable: one query. Any other rule
    needs $this pre-bound inside its sub-SELECT, one focus node at a time (SPARQL
    SEP-0007 substitution, which is what a SHACL engine does)."""
    _, label, target, construct, _, _ = rule
    query = THIS_VAR.sub('?this', construct)
    returns_this = _returns_this(construct)
    try:
        if returns_this and not count_new and CONSTRUCT_HEAD.match(query) and '_:' not in query[:query.find('WHERE')]:
            # Said as an INSERT over the same WHERE, the store adds the triples itself: the same triples, with none of
            # them made into Python objects and handed back (a third of the time of a rule over a 65,000-row table).
            store.update(query.replace('CONSTRUCT', 'INSERT', 1), custom_functions=CUSTOM_FUNCTIONS)
            return 0
        if returns_this:
            triples = list(store.query(query, custom_functions=CUSTOM_FUNCTIONS))
        else:
            this = pyoxigraph.Variable('this')
            triples = []
            for node in [s['n'] for s in store.query(f'SELECT ?n WHERE {{ ?n a <{target}> }}')]:
                triples.extend(store.query(query, substitutions={this: node}, custom_functions=CUSTOM_FUNCTIONS))
    except SyntaxError as exc:
        raise RuntimeError(f"SHACL rule {label} is not valid SPARQL: {exc}") from exc
    quads = (pyoxigraph.Quad(t.subject, t.predicate, t.object, pyoxigraph.DefaultGraph()) for t in triples)
    if not count_new:
        store.extend(quads)
        return 0
    # What is new is found by asking the store about each triple, never by counting it before and after:
    # a store's length is a scan of the whole store. Only a fixpoint group needs the count.
    new = [q for q in set(quads) if q not in store]
    store.extend(new)
    return len(new)


def run_shacl_reasoning(store: "pyoxigraph.Store", rules: list) -> int:
    """Run each SHACL-AF rule once, in sh:order, inserting what it constructs. The
    shapes of one erb:fixpointGroup (fields that depend on themselves through
    other rows) are repeated until a pass adds nothing; their rules mark the rows
    they have computed and wait for the rows they read, so that is exact.

    Returns the number of distinct sh:order levels executed.
    """
    by_order = {}
    for rule in rules:
        by_order.setdefault(rule[0], []).append(rule)
    pool = ThreadPoolExecutor(RULE_THREADS) if RULE_THREADS > 1 else None
    # How many rows each rule runs over (its target class's individuals), for _run_together's choice of who runs what.
    rows_of_class = {}
    if pool is not None:
        for target in {rule[2] for rule in rules}:
            rows_of_class[target] = int(next(iter(store.query(f'SELECT (COUNT(*) AS ?n) WHERE {{ ?n a <{target}> }}')))['n'].value)
    try:
        for order in sorted(by_order):
            _run_order(store, by_order[order], pool, rows_of_class)
    finally:
        if pool is not None:
            pool.shutdown(cancel_futures=True)
    return len(by_order)


def _run_together(store, rules: list, pool, rows_of_class: dict) -> None:
    """One-query rules of one order, each run once: the pool's threads ask the store for what a rule constructs, and this
    thread adds it; while nothing has come back, this thread takes the next rule itself and has the store add its triples
    as an INSERT (reading what a rule made back in costs about a third of making it, so this thread is never idle). This
    thread takes the rules over the most rows first and the pool's threads the fewest first, so the rules whose triples
    would cost the most to read back are the ones the store adds itself."""
    waiting = deque(sorted(rules, key=lambda rule: -rows_of_class.get(rule[2], 0)))
    lock = threading.Lock()
    made = queue.Queue()

    def next_rule(largest=False):
        with lock:
            if not waiting:
                return None
            return waiting.popleft() if largest else waiting.pop()

    def ask():
        while (rule := next_rule()) is not None:
            try:
                made.put((rule, _constructed(store, rule), None))
            except BaseException as error:  # (handed to the thread that adds the triples, and raised there)
                made.put((rule, None, error))

    asking = [pool.submit(ask) for _ in range(RULE_THREADS - 1)]
    pending = len(rules)
    while pending:
        try:
            rule, data, error = made.get_nowait()
        except queue.Empty:
            rule = next_rule(largest=True)
            if rule is not None:
                _fire(store, rule)
                pending -= 1
                continue
            rule, data, error = made.get()
        pending -= 1
        if error is not None:
            for each in asking:
                each.cancel()
            with lock:
                waiting.clear()
            raise error
        if data:
            # (lenient: the store wrote these terms itself, so their IRIs need no checking again)
            store.load(data, format=pyoxigraph.RdfFormat.N_TRIPLES, lenient=True)
    for each in asking:
        each.result()


def _run_order(store, rules: list, pool, rows_of_class: dict | None = None) -> None:
    """The rules of one sh:order: the ones outside a fixpoint group at once (RULE_THREADS), then each fixpoint group."""
    groups, alone = {}, []
    for rule in rules:
        if rule[4] is None:
            alone.append(rule)
        else:
            groups.setdefault(rule[4], []).append(rule)
    together = [rule for rule in alone if _one_query(rule)] if pool is not None and len(alone) > 1 else []
    if together:
        _run_together(store, together, pool, rows_of_class or {})
    for rule in alone:
        if not together or rule not in together:
            _fire(store, rule)
    for name in sorted(groups):
        for _ in range(MAX_FIXPOINT_PASSES):
            if sum(_fire(store, rule, count_new=True) for rule in groups[name]) == 0:
                break
        else:
            raise RuntimeError(f"fixpoint group {name} still added triples after {MAX_FIXPOINT_PASSES} passes")
        for _, label, target, _, _, derives in groups[name]:
            if derives is None:
                continue
            waiting = [s['n'].value for s in store.query(
                f'SELECT ?n WHERE {{ ?n a <{target}> . FILTER NOT EXISTS {{ ?n <{ERB.derived}> <{derives}> }} }}')]
            if waiting:
                raise RuntimeError(
                    f"fixpoint group {name}: {len(waiting)} row(s) of <{target}> never got <{derives}> "
                    f"({label}): the rows they read include themselves, a cycle in the DATA "
                    f"(first: {', '.join(sorted(waiting)[:5])}).")


class StoreGraph:
    """The few reads extract_entity_results makes of a graph (subjects of a type, a value, the values of a
    property), answered from the pyoxigraph store the rules ran in, with rdflib terms. Dumping the store to
    N-Triples and parsing it into an rdflib Graph first cost more than the rules did."""

    def __init__(self, store):
        self.store = store
        self._columns = {}
        self._converted = {}
        self._python_columns = {}

    def _column(self, predicate):
        """Every (subject -> values) of one property, read from the store once and only when a cell of it is asked
        for (the whole store held 1.5 million triples, most of them of properties no cell reads)."""
        column = self._columns.get(predicate)
        if column is None:
            column = self._columns[predicate] = {}
            for quad in self.store.quads_for_pattern(None, predicate, None):
                column.setdefault(quad.subject, []).append(quad.object)
        return column

    # A world has a few hundred thousand cells and a few hundred distinct terms among the ones a row reads
    # (true, false, small numbers, the same keys): a term is made into an rdflib one once.
    @staticmethod
    @functools.lru_cache(maxsize=None)
    def _out(term):
        if isinstance(term, pyoxigraph.NamedNode):
            return URIRef(term.value)
        if isinstance(term, pyoxigraph.BlankNode):
            return BNode(term.value)
        if term.language:
            return Literal(term.value, lang=term.language)
        return Literal(term.value, datatype=URIRef(term.datatype.value))

    @staticmethod
    @functools.lru_cache(maxsize=None)
    def _in(term):
        return pyoxigraph.BlankNode(str(term)) if isinstance(term, BNode) else pyoxigraph.NamedNode(str(term))

    def rows_of(self, klass, key_property):
        """{key text: the store's term} of every individual of a class: what subjects(RDF.type, klass) and value(subject,
        key_property) say, without an rdflib term made for each row. A row's key is the first its key property holds."""
        keys = self._column(self._in(key_property))
        out = {}
        for quad in self.store.quads_for_pattern(None, RDF_TYPE_NODE, self._in(klass)):
            for key in keys.get(quad.subject, ()):
                out.setdefault(key.value, quad.subject)
                break
        return out

    def subjects(self, predicate, obj):
        for quad in self.store.quads_for_pattern(None, self._in(predicate), self._in(obj)):
            yield self._out(quad.subject)

    def objects(self, subject, predicate):
        for term in self._column(self._in(predicate)).get(self._in(subject), ()):
            yield self._out(term)

    def column_cells(self, predicate, key_property):
        """One property's cells as Python values (what rdf_value_to_python makes of each term), read from the store in one
        pass: ({subject term: its value}, {subject term: [its values]} for the subjects that hold more than one). Over a
        world of 1,025 individuals a million cells hold one value each, and a list made for each was a million lists."""
        key = (predicate, key_property, 'cells')
        found = self._python_columns.get(key)
        if found is not None:
            return found
        converted, python = self._converted, self._python
        single, several = {}, {}
        for quad in self.store.quads_for_pattern(None, self._in(predicate), None):
            term = quad.object
            value = converted.get(term, converted)
            if value is converted:
                value = converted[term] = python(term, key_property)
            subject = quad.subject
            if subject not in single:
                single[subject] = value
            elif subject in several:
                several[subject].append(value)
            else:
                several[subject] = [single[subject], value]
        found = self._python_columns[key] = (single, several)
        return found

    def _python(self, term, key_property):
        """rdf_value_to_python of the term, without making an rdflib term for the two common kinds: a plain string
        (its text) and an individual (its row's key, else the local name of its IRI)."""
        if isinstance(term, pyoxigraph.Literal) and term.datatype == XSD_STRING and not term.language:
            return term.value
        if isinstance(term, pyoxigraph.NamedNode):
            for key in self._column(self._in(key_property)).get(term, ()):
                if isinstance(key, pyoxigraph.Literal):
                    return key.value
                break
            else:
                return re.split(r'[#/]', term.value)[-1]
        return rdf_value_to_python(self._out(term), self, key_property)

    def term_of(self, subject):
        return self._in(subject)

    def cell_values(self, subject, predicate, key_property):
        """The values of a cell as Python values, what rdf_value_to_python makes of each of its terms. A term is
        converted once however many cells hold it (a world has a million cells and a few thousand distinct terms)."""
        converted = self._converted
        values = []
        for term in self._column(self._in(predicate)).get(self._in(subject), ()):
            value = converted.get(term, converted)
            if value is converted:
                value = converted[term] = rdf_value_to_python(self._out(term), self, key_property)
            values.append(value)
        return values

    def value(self, subject, predicate):
        for term in self.objects(subject, predicate):
            return term
        return None


def extract_entity_results(
    data_graph: Graph,
    table_name: str,
    schema: list,
    data: list,
    manifest: dict,
) -> list:
    """
    Extract computed results from RDF graph for a single entity type.

    Returns list of records with all fields (raw + computed) in snake_case.
    """
    records = []

    # Build field info map and partition into raw vs computed.
    # Conformance-cleanup fix 2026-05-12: only RAW field values are carried
    # forward from the rulebook's data array. Computed/lookup/aggregation
    # fields must come from the RDF graph (i.e. from SHACL inference) or
    # remain absent — otherwise we were silently passing the answer key
    # through the supposed reasoner.
    all_fields = []
    raw_snake_keys = set()
    for col in schema:
        col_type = col.get('type', 'raw')
        snake_name = camel_to_snake(col.get('name', ''))
        all_fields.append({
            'name': col.get('name', ''),
            'datatype': col.get('datatype', 'string'),
            'type': col_type,
        })
        if col_type == 'raw':
            raw_snake_keys.add(snake_name)

    # A row's individual is found by its table's class and its key, both named by
    # the manifest: the IRI itself is the injector's business (a slug of the key,
    # with the table in it when two tables share a key).
    names = manifest['tables'].get(table_name)
    if names is None:
        raise ValueError(f"manifest.json has no table {table_name!r}: it was made from another rulebook")
    key_property = URIRef(manifest['keyProperty'])
    pk_field = names['keyField']
    in_store = hasattr(data_graph, 'rows_of')
    if in_store:
        # (the store's own terms: making an rdflib term of each of 65,000 rows, and the store's term of it again, took 0.6 s)
        by_key = data_graph.rows_of(URIRef(names['class']), key_property)
    else:
        by_key = {}
        for subject in data_graph.subjects(RDF.type, URIRef(names['class'])):
            key = data_graph.value(subject, key_property)
            if key is not None:
                by_key.setdefault(str(key), subject)

    # Extract each individual
    # (a graph that is the store itself answers a whole column at once: a million cells were a million calls)
    columns = None
    if hasattr(data_graph, 'column_cells'):
        # Only the computed cells are read from the store: a stored one (raw or relationship) is the row's own value, which the
        # rules never write (a quarter of a world's cells, and 0.4 s of reading over a world of 1,025 individuals).
        columns = [(f['name'], camel_to_snake(f['name']), *data_graph.column_cells(URIRef(names['fields'][f['name']]), key_property))
                   for f in all_fields if f['type'] not in ('raw', 'relationship')]
        stored_snake_keys = raw_snake_keys | {camel_to_snake(f['name']) for f in all_fields if f['type'] == 'relationship'}
    for i, original_row in enumerate(data):
        pk_value = original_row.get(pk_field) if pk_field else None
        if pk_value is None or str(pk_value).strip() == '':
            raise ValueError(
                f"{table_name}[{i}] has no primary-key value in field "
                f"'{pk_field}'; cannot locate its individual in the graph. The "
                f"OWL injector keys every individual by PK — fix the rulebook row."
            )
        ind_uri = by_key.get(str(pk_value))
        if ind_uri is None:
            raise ValueError(
                f"{table_name}[{i}] (id={pk_value!r}) has no individual of <{names['class']}> "
                f"carrying that key: the graph and the rulebook are not the same build.")

        # Start with the row's stored data only (raw; and, read from the store, its relationships too); never carry
        # pre-computed values through.
        record = {}
        carried = stored_snake_keys if columns is not None else raw_snake_keys
        for key, value in original_row.items():
            snake_key = camel_to_snake(key)
            if snake_key in carried:
                record[snake_key] = value

        # Query each field from the graph (includes computed values)
        if columns is not None:
            ind_term = ind_uri if in_store else data_graph.term_of(ind_uri)
            for field_name, snake_key, single, several in columns:
                py_value = single.get(ind_term, single)
                if py_value is single:
                    continue
                if several and ind_term in several:
                    py_value = _one_value(several[ind_term], table_name, field_name, pk_value)
                if py_value is not None:
                    record[snake_key] = py_value
        else:
            for field_info in all_fields:
                field_name = field_info['name']
                prop_uri = URIRef(names['fields'][field_name])
                objs = list(data_graph.objects(ind_uri, prop_uri))
                if not objs:
                    continue
                py_values = [rdf_value_to_python(o, data_graph, key_property) for o in objs]
                snake_key = camel_to_snake(field_name)
                py_value = _one_value(py_values, table_name, field_name, pk_value)

                if py_value is not None:
                    record[snake_key] = py_value

        # Normalize empty strings to None for all string fields
        # (matches semantic intent - empty string means "no value")
        for key, value in record.items():
            if value == "":
                record[key] = None

        records.append(record)

    return records


# =============================================================================
# MAIN
# =============================================================================

def _get_testing_paths(substrate_name: str):
    """Resolve blank-tests and test-answers dirs. ERB_TESTING_DIR is required.

    There is no implicit per-substrate testing dir — running with no env var
    silently mixed results across domains. The orchestrator MUST set
    ERB_TESTING_DIR before invoking this substrate.
    """
    erb_testing = os.environ.get("ERB_TESTING_DIR")
    if not erb_testing:
        raise RuntimeError(
            "ERB_TESTING_DIR is not set. take-test.py must be invoked by the "
            "orchestrator with ERB_TESTING_DIR pointing at the active domain's "
            "testing/ directory."
        )
    return Path(erb_testing) / "blank-tests", Path(erb_testing) / substrate_name / "test-answers"


ROBOT_IMAGE = os.environ.get('ROBOT_IMAGE', 'obolibrary/robot')
DL_DOCUMENT = 'ontology-with-individuals.ttl'


# Seconds one ROBOT run may take. HermiT over a rulebook of tens of thousands of rows can run for hours: set it as
# long as the run is worth (ROBOT_TIMEOUT=14400). A run that does not finish is said (NOT RUN), never passed.
ROBOT_TIMEOUT = int(os.environ.get('ROBOT_TIMEOUT', '3600'))


# ROBOT's Java settings, handed to its container as they are: the heap for HermiT (ROBOT_JAVA_ARGS=-Xmx6G). Without
# it Java takes a quarter of the memory Docker has.
ROBOT_JAVA_ARGS = os.environ.get('ROBOT_JAVA_ARGS', '')


class _RobotCouldNotFinish(Exception):
    """ROBOT ran out of time or of memory: the check did not finish. Never a pass, and not a failed ontology."""


# ROBOT without Docker. A published stage has no Docker and no Java, so ROBOT can also run as a plain Java process:
# a private JRE (Eclipse Temurin 17, from Adoptium) and the pinned robot.jar are fetched once into a folder of the
# machine's temporary space (ROBOT_LOCAL_HOME) and used from there. Docker stays the way where it is installed and has
# the image (ROBOT_FORCE_LOCAL=1 takes the local one instead, for a test).
ROBOT_VERSION = 'v1.9.11'
ROBOT_JAR_URL = f'https://github.com/ontodev/robot/releases/download/{ROBOT_VERSION}/robot.jar'
ROBOT_JAR_SHA256 = '53cd275c8e4c0dad1fc2c1c34174876795cd7d6b6926e1444adcbb0cb3c7ab26'
ROBOT_LOCAL_HOME = Path(os.environ.get('ROBOT_LOCAL_HOME') or Path(tempfile.gettempdir()) / 'southpark-robot')
_DOWNLOAD_SECONDS = 240
_DOWNLOAD_AGENT = 'curl/8.7.1 (southpark-robot)'


def _docker_ready() -> bool:
    if os.environ.get('ROBOT_FORCE_LOCAL') or shutil.which('docker') is None:
        return False
    try:
        return subprocess.run(['docker', 'image', 'inspect', ROBOT_IMAGE], capture_output=True, timeout=30).returncode == 0
    except subprocess.TimeoutExpired:
        return False


_CA_FILES = ('/etc/ssl/cert.pem', '/etc/ssl/certs/ca-certificates.crt', '/etc/pki/tls/certs/ca-bundle.crt',
             '/etc/ssl/ca-bundle.pem', '/opt/homebrew/etc/ca-certificates/cert.pem', '/usr/local/etc/openssl/cert.pem')


def _download(url: str, target: Path) -> None:
    """Fetch url into target. A Python with no certificate store of its own (python.org's on a Mac, a slim image)
    cannot verify the site: the machine's own certificate file is then used, and curl (wherever it is) after that."""
    import ssl
    import urllib.error
    import urllib.request

    def fetch(context=None):
        # Adoptium answers 403 to Python's own "Python-urllib" User-Agent (and 200 to curl's): say what we are.
        request = urllib.request.Request(url, headers={'User-Agent': _DOWNLOAD_AGENT})
        with urllib.request.urlopen(request, timeout=_DOWNLOAD_SECONDS, context=context) as response, open(target, 'wb') as out:
            shutil.copyfileobj(response, out)

    try:
        return fetch()
    except (ssl.SSLError, urllib.error.URLError) as first:
        if 'CERTIFICATE' not in str(first).upper():
            raise
        for ca in [os.environ.get('SSL_CERT_FILE')] + list(_CA_FILES):
            if ca and Path(ca).is_file():
                try:
                    return fetch(ssl.create_default_context(cafile=ca))
                except (ssl.SSLError, urllib.error.URLError):
                    continue
        curl = shutil.which('curl') or next((c for c in ('/usr/bin/curl', '/usr/local/bin/curl', '/opt/homebrew/bin/curl') if Path(c).exists()), None)
        if curl is None:
            raise first
        subprocess.run([curl, '-fsSL', '--max-time', str(_DOWNLOAD_SECONDS), '-o', str(target), url], check=True)


def _jre_url() -> str:
    import platform
    system = platform.system()
    if system == 'Darwin':
        os_name = 'mac'
    elif system == 'Linux':
        os_name = 'alpine-linux' if Path('/etc/alpine-release').exists() else 'linux'
    else:
        raise RuntimeError(f"no Java runtime is fetched for {system}")
    machine = platform.machine().lower()
    arch = {'x86_64': 'x64', 'amd64': 'x64', 'arm64': 'aarch64', 'aarch64': 'aarch64'}.get(machine)
    if arch is None:
        raise RuntimeError(f"no Java runtime is fetched for the processor {machine}")
    return f'https://api.adoptium.net/v3/binary/latest/17/ga/{os_name}/{arch}/jre/hotspot/normal/eclipse'


def _find_java(folder: Path):
    for found in sorted(folder.glob('**/bin/java')):
        if found.is_file() and os.access(found, os.X_OK):
            return found
    return None


def _starts(java: Path) -> bool:
    """Whether this java runs at all. macOS empties the temporary folder of files nobody has read for three days, one by one, so a JRE
    fetched days ago can keep its bin/java and lose lib/jvm.cfg ("could not open jvm.cfg" on every run, 2026-12-27)."""
    try:
        return subprocess.run([str(java), '-version'], capture_output=True, timeout=60).returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        return False


def _local_robot():
    """(java, robot.jar) of the private copy, fetched on first use. Raises RuntimeError saying what is missing."""
    import hashlib
    import tarfile
    jar = ROBOT_LOCAL_HOME / f'robot-{ROBOT_VERSION}.jar'
    jre = ROBOT_LOCAL_HOME / 'jre'
    java = _find_java(jre) if jre.is_dir() else None
    if java is not None and not _starts(java):
        shutil.rmtree(jre)                   # (what the cleaning left of it: fetched whole again below)
        java = None
    if java is not None and jar.is_file():
        return java, jar
    ROBOT_LOCAL_HOME.mkdir(parents=True, exist_ok=True)
    scratch = Path(tempfile.mkdtemp(prefix='fetch-', dir=ROBOT_LOCAL_HOME))
    try:
        if not jar.is_file():
            try:
                _download(ROBOT_JAR_URL, scratch / 'robot.jar')
            except Exception as e:
                raise RuntimeError(f"ROBOT could not be downloaded ({e})")
            if hashlib.sha256((scratch / 'robot.jar').read_bytes()).hexdigest() != ROBOT_JAR_SHA256:
                raise RuntimeError(f"the robot.jar that came from {ROBOT_JAR_URL} is not the one this app was tested with")
            os.replace(scratch / 'robot.jar', jar)
        if java is None:
            try:
                _download(_jre_url(), scratch / 'jre.tar.gz')
                (scratch / 'jre').mkdir()
                with tarfile.open(scratch / 'jre.tar.gz') as archive:
                    try:
                        archive.extractall(scratch / 'jre', filter='data')
                    except TypeError:        # Python before the extraction filters
                        archive.extractall(scratch / 'jre')
            except Exception as e:
                raise RuntimeError(f"a Java runtime could not be downloaded ({e})")
            if _find_java(scratch / 'jre') is None:
                raise RuntimeError("the Java runtime that was downloaded holds no java")
            try:
                os.replace(scratch / 'jre', jre)
            except OSError:                  # another request put its copy there first
                if not jre.is_dir():
                    raise
        java = _find_java(jre)
        if java is None:
            raise RuntimeError("the Java runtime that was downloaded holds no java")
        return java, jar
    finally:
        shutil.rmtree(scratch, ignore_errors=True)


def robot_available() -> tuple:
    """(True, None), or (False, why ROBOT cannot run here): Docker with the image, else a Java process (fetched
    on first use, so this can take a minute the first time)."""
    if _docker_ready():
        return True, None
    try:
        _local_robot()
        return True, None
    except RuntimeError as e:
        return False, (f"HermiT runs through ROBOT, and there is no Docker with the {ROBOT_IMAGE} image here, "
                       f"nor a private Java runtime: {e}")


def _robot_local(src_dir: Path, out_dir: Path, *args: str):
    java, jar = _local_robot()
    swap = {'/work/': str(Path(src_dir).resolve()) + os.sep, '/out/': str(Path(out_dir).resolve()) + os.sep}
    mapped = [next((swap[k] + a[len(k):] for k in swap if a.startswith(k)), a) for a in args]
    try:
        return subprocess.run([str(java), *ROBOT_JAVA_ARGS.split(), '-jar', str(jar), *mapped],
                              capture_output=True, text=True, timeout=ROBOT_TIMEOUT)
    except subprocess.TimeoutExpired:
        raise _RobotCouldNotFinish(f"{args[0]} did not finish within {ROBOT_TIMEOUT} seconds "
                                   f"(ROBOT_TIMEOUT sets the limit, in seconds)")


def _robot(src_dir: Path, out_dir: Path, *args: str):
    """One ROBOT command. The build is read-only at /work and ROBOT writes under /out, so nothing of ROBOT's is
    ever left in the build's folder (an example's committed effortless-owl/src/). In Docker those are mounts; as a
    Java process they are the same two paths, swapped for the real folders."""
    name = f'owl-dl-check-{os.getpid()}-{len(list(Path(out_dir).iterdir()))}-{int(time.time() * 1000) % 100000}'
    java = ['-e', f'ROBOT_JAVA_ARGS={ROBOT_JAVA_ARGS}'] if ROBOT_JAVA_ARGS else []
    if _docker_ready():
        try:
            done = subprocess.run(['docker', 'run', '--rm', '--name', name, *java,
                                   '-v', f'{src_dir.resolve()}:/work:ro', '-v', f'{Path(out_dir).resolve()}:/out',
                                   ROBOT_IMAGE, 'robot', *args],
                                  capture_output=True, text=True, timeout=ROBOT_TIMEOUT)
        except subprocess.TimeoutExpired:
            # Stopping the docker command does not stop the container it started.
            subprocess.run(['docker', 'kill', name], capture_output=True)
            raise _RobotCouldNotFinish(f"{args[0]} did not finish within {ROBOT_TIMEOUT} seconds "
                                       f"(ROBOT_TIMEOUT sets the limit, in seconds)")
    else:
        try:
            done = _robot_local(src_dir, out_dir, *args)
        except RuntimeError as e:
            raise _RobotCouldNotFinish(str(e))
    # 137 is the container killed for the memory Docker gives it; the other is Java's own heap running out.
    if done.returncode in (137, -9) or 'OutOfMemoryError' in done.stdout + done.stderr:
        raise _RobotCouldNotFinish(f"{args[0]} ran out of memory"
                                   f"{' with ROBOT_JAVA_ARGS=' + ROBOT_JAVA_ARGS if ROBOT_JAVA_ARGS else ''} "
                                   f"(ROBOT_JAVA_ARGS=-Xmx<n>G gives HermiT more heap, up to what the machine has)")
    return done


def _dl_verdict(src_dir: Path, work: Path, known: dict) -> dict:
    """What ROBOT and HermiT say about the build's DL document; ROBOT's own files go to `work`. What each finished
    step found is also put in `known`, so a later step that cannot finish does not lose it."""
    _robot(src_dir, work, 'validate-profile', '--input', f'/work/{DL_DOCUMENT}', '--profile', 'DL',
           '--output', '/out/profile-DL.txt')
    profile = work / 'profile-DL.txt'
    if not profile.exists():
        return {'ran': True, 'reasoner': 'HermiT (ROBOT)', 'owl2dl': None, 'dlViolations': [], 'consistent': None,
                'unsatisfiable': [], 'error': 'ROBOT wrote no profile report'}
    profile_lines = [line for line in profile.read_text(encoding='utf-8').splitlines() if line.strip()]
    violations = profile_lines[1:] if profile_lines and 'NOT in profile' in profile_lines[0] else []
    verdict = {'ran': True, 'reasoner': 'HermiT (ROBOT)', 'owl2dl': not violations,
               'dlViolations': violations[:20], 'consistent': None, 'unsatisfiable': []}
    known['owl2dl'] = not violations
    if violations:
        return verdict
    reasoned = _robot(src_dir, work, 'reason', '--reasoner', 'hermit', '--input', f'/work/{DL_DOCUMENT}',
                      '--output', '/out/inferred-hermit.ttl')
    log = reasoned.stdout + reasoned.stderr
    verdict['unsatisfiable'] = sorted(set(re.findall(r'unsatisfiable:\s*(\S+)', log)))
    if 'inconsistent' in log.lower():
        verdict['consistent'] = False
    elif reasoned.returncode == 0 or verdict['unsatisfiable']:
        verdict['consistent'] = True          # HermiT finished; anything else leaves it unknown
    if verdict['consistent'] is False:
        _robot(src_dir, work, 'explain', '--reasoner', 'hermit', '--input', f'/work/{DL_DOCUMENT}',
               '-M', 'inconsistency', '--explanation', '/out/inconsistency.md')
        explanation = work / 'inconsistency.md'
        verdict['explanation'] = explanation.read_text(encoding='utf-8')[:4000] if explanation.exists() else ''
    elif reasoned.returncode != 0 and not verdict['unsatisfiable']:
        verdict['error'] = log[-2000:]
    return verdict


def dl_check(src_dir: Path, report_dir: Path) -> None:
    """Put the build through an ontologist's own tools, and say what they say.

    The rules above are SPARQL; they prove agreement between substrates, not with
    a reasoner an ontologist already trusts. The commercial rulebook-to-owl also
    writes ontology-with-individuals.ttl, the ontology and its rows in one OWL 2
    DL document. ROBOT (the tool OBO ontologies are released with), in its Docker
    image, checks that it IS OWL 2 DL and runs HermiT over it: is it consistent,
    and can every class have a member.

    The verdict is written to dl-check.json beside the answers, and a document
    that is outside OWL 2 DL, inconsistent, or holds a class with no possible
    member fails the run. Where the check cannot run (no document: the
    open-source injector does not write one; no Docker; no image) that is said,
    in the log and in dl-check.json. It is never reported as passed."""
    report_dir.mkdir(parents=True, exist_ok=True)
    report = report_dir / 'dl-check.json'
    document = src_dir / DL_DOCUMENT

    def record(verdict: dict) -> None:
        report.write_text(json.dumps(verdict, indent=2) + '\n', encoding='utf-8')

    print("\nDescription-logic check (ROBOT + HermiT)...")
    why_not = None
    if not document.exists():
        why_not = f"this build wrote no {DL_DOCUMENT} (only the commercial rulebook-to-owl does)"
    elif shutil.which('docker') is None:
        why_not = "docker is not installed"
    elif subprocess.run(['docker', 'image', 'inspect', ROBOT_IMAGE], capture_output=True).returncode != 0:
        why_not = f"the Docker image {ROBOT_IMAGE} is not here (docker pull {ROBOT_IMAGE}), or Docker is not running"
    if why_not:
        print(f"   NOT RUN: {why_not}")
        record({'ran': False, 'reason': why_not})
        return

    known = {}
    try:
        with tempfile.TemporaryDirectory(prefix='owl-dl-check-') as work:
            verdict = _dl_verdict(src_dir, Path(work), known)
    except _RobotCouldNotFinish as could_not:
        if known.get('owl2dl'):
            print("   OWL 2 DL: yes")
        print(f"   HermiT NOT RUN: {could_not}")
        record({'ran': False, 'reason': str(could_not), **known})
        return
    if verdict.get('error'):
        record(verdict)
        print(f"   ROBOT failed: {verdict['error'][-600:]}")
        sys.exit(1)
    if not verdict['owl2dl']:
        record(verdict)
        print(f"   NOT OWL 2 DL: {len(verdict['dlViolations'])} violation(s) shown. First: {verdict['dlViolations'][0][:300]}")
        sys.exit(1)
    record(verdict)
    if verdict['consistent'] is False:
        print("   INCONSISTENT under HermiT:")
        print('   ' + '\n   '.join(verdict['explanation'].splitlines()[:14]))
        sys.exit(1)
    if verdict['unsatisfiable']:
        print(f"   {len(verdict['unsatisfiable'])} class(es) can have no member: {', '.join(verdict['unsatisfiable'][:8])}")
        sys.exit(1)
    print("   OWL 2 DL, consistent, every class can have a member")


def main(src_dir: Path, substrate_name: str, missing_hint: str):
    """Reason over the TBox/ABox/SHACL triple in src_dir and write answers for
    substrate_name. The oss `owl` substrate passes its own injector's src/;
    `effortless-owl` passes the domain's rulebook-to-owl output. Both share
    this runner because both mint the same effortless-ntwf: IRIs."""
    print("=" * 70)
    print(f"OWL Execution Substrate ({substrate_name}) - SHACL Reasoning Test")
    print("=" * 70)
    print()

    # Check required files exist. inject-into-owl.py writes the TBox/ABox/SHACL
    # source artifacts under src/ (test-answers.json/test-results.md stay at the
    # substrate root); read from the same place they're written.
    ontology_path = src_dir / "ontology.owl"
    individuals_path = src_dir / "individuals.ttl"
    rules_path = src_dir / "rules.shacl.ttl"

    for path in [ontology_path, individuals_path, rules_path]:
        if not path.exists():
            print(f"ERROR: Required file not found: {path}")
            print(missing_hint)
            sys.exit(1)

    # Load rulebook to get schema info
    print("Loading rulebook...")
    try:
        rulebook = load_rulebook()
    except FileNotFoundError as e:
        print(f"ERROR: {e}")
        sys.exit(1)

    # Filter to just table definitions
    tables = {k: v for k, v in rulebook.items()
              if isinstance(v, dict) and 'schema' in v}

    # Identify which tables have computed columns
    tables_with_computed = {}
    for table_name, table_def in tables.items():
        if table_name.startswith('_') or table_name.startswith('$'):
            continue
        schema = table_def.get('schema', [])
        computed_cols = [c['name'] for c in schema if c.get('formula')]
        if computed_cols:
            tables_with_computed[table_name] = computed_cols

    print(f"Tables with computed columns: {', '.join(tables_with_computed.keys())}")
    manifest = load_manifest(src_dir)

    # Load ontology + individuals into a single store
    print("\nLoading ontology and data...")
    store = pyoxigraph.Store()
    for path in (ontology_path, individuals_path):
        store.load(path=str(path), format=pyoxigraph.RdfFormat.TURTLE)
        print(f"   Loaded: {path}")
    print(f"   Total triples: {len(store)}")

    # Load SHACL rules
    print("\nLoading SHACL rules...")
    shacl_graph = Graph()
    shacl_graph.parse(rules_path, format='turtle')
    rules = load_sparql_rules(shacl_graph, manifest)
    print(f"   Loaded: {rules_path} ({len(rules)} rules)")

    print("\nExecuting SHACL-AF rules in sh:order...")
    try:
        levels = run_shacl_reasoning(store, rules)
        print(f"   Completed {len(rules)} rules across {levels} sh:order levels")
        print(f"   Final triple count: {len(store)}")
    except Exception as e:
        print(f"   ERROR: SHACL rule execution failed: {e}")
        sys.exit(1)

    data_graph = Graph()
    data_graph.parse(data=store.dump(format=pyoxigraph.RdfFormat.N_TRIPLES,
                                     from_graph=pyoxigraph.DefaultGraph()),
                     format='nt')

    # Extract results and save to test-answers/
    print("\nExtracting computed values...")

    _, test_answers_dir = _get_testing_paths(substrate_name)
    test_answers_dir.mkdir(parents=True, exist_ok=True)

    total_records = 0

    for table_name in tables_with_computed:
        table_def = tables[table_name]
        schema = table_def.get('schema', [])
        data = table_def.get('data', [])

        if not schema or not data:
            continue

        records = extract_entity_results(data_graph, table_name, schema, data, manifest)
        total_records += len(records)

        # Convert table name to snake_case for filename
        filename = camel_to_snake(table_name) + ".json"
        output_path = test_answers_dir / filename

        with open(output_path, "w", encoding='utf-8') as f:
            json.dump(records, f, indent=2)

        computed_cols = tables_with_computed[table_name]
        print(f"   {table_name}: {len(records)} records ({len(computed_cols)} computed fields)")

    print(f"\nTotal: {total_records} records extracted")
    print(f"Output: {test_answers_dir}/")

    dl_check(src_dir, test_answers_dir.parent)

    print("\n" + "=" * 70)
    print("SHACL reasoning complete!")
    print("=" * 70)


if __name__ == "__main__":
    main(script_dir / "src", "owl", "Run: python inject-into-owl.py first")
