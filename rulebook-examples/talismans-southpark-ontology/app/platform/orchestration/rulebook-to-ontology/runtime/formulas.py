#!/usr/bin/env python3
"""Every derived field of a rulebook (calculated, lookup, aggregation), read: never dropped in silence.

The formulas are translated by rulebook-to-owl, never by this tool: its ``rules_for`` (inject-into-owl.py) compiles each
formula into a SHACL-SPARQL rule, and this module only tells it which IRI each table, field and row has HERE, through
the naming tables rulebook-to-owl already reads (``__meta__`` ontology_* rows and ``SemanticMappings``). A table that is
a property here (a relationship table) is mapped as one, and the rules are compiled with ``junctions_as_edges``: this
graph holds those rows only as the property's edges. rulebook-to-owl's Python is vendored next to this module in the
published tool (``.vendor-assets``: python/rulebook_to_owl/); in the source repo it is the sibling tool's folder. It
runs in a process of its own, so its modules never meet a caller's (the platform has an ``orchestration`` package too).

Each derived field is one of:

  dl            a computed type field whose class the rulebook DEFINES (ERBFields definition columns): the class is an
                owl:equivalentClass (written by ontology_owl), and its closed-world reading is the field's own formula,
                the translator's rule for the field's value plus a rule that concludes membership where it is TRUE;
  shacl         a yes/no field that is a plain count of a relationship's edges compared with a whole number
                (COUNTIFS(Links!{{End}}, Table!{{Key}}) > 0): a SHACL Core shape (sh:minCount / sh:maxCount), no
                SPARQL, which conforms exactly where the field is TRUE; nothing else reads its value;
  sparql-only   any other value the translator compiles: its sh:SPARQLRule;
  untranslated  what the translator refuses, or a rule that would read something this ontology does not hold as a
                value (a field of a table whose rows are facts, a class membership that is stated, a relationship
                whose rows are not all facts): an rdfs:comment that names why, and no rule.

Each derived property carries its class (``erb:translation``), its formula (``erb:formula``) and field type
(``erb:fieldType``); the ontology's header says how many of each (``erb:translationSummary``).
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import ontology_form as of
import ontology_owl as oo

OntologyFormError = of.OntologyFormError
HERE = Path(__file__).resolve().parent
CLASSES = ("dl", "shacl", "sparql-only", "untranslated")
TIME_LIMIT_SECONDS = 300
ROWS_PATH = "rulebook/rows/"            # the class of a table's rows where the table has no class of its own
DERIVED_TYPES = ("calculated", "lookup", "aggregation")


def injector() -> Path:
    """rulebook-to-owl's injector: vendored next to this module in the published tool, or the sibling tool's own in
    the source repo. Both are rulebook-to-owl's one copy; neither is a fallback for the other."""
    vendored = HERE / "rulebook_to_owl"
    # The source repo's sibling is three folders up; the published tool's /app/python has only two above it.
    sibling = HERE.parents[2] / "rulebook-to-owl" / "workload" / "python" if len(HERE.parents) > 2 else None
    for folder in (vendored, sibling):
        if folder is not None and (folder / "inject-into-owl.py").is_file():
            return folder / "inject-into-owl.py"
    raise OntologyFormError(
        f"rulebook-to-owl's formula translation is not here: neither {vendored} (where the published tool has it, "
        f".vendor-assets) nor {sibling or 'a sibling tool folder'} (the source repo)")


def rules_for(rulebook: dict, junctions_as_edges: bool) -> dict:
    """rulebook-to-owl's rules_for, run in its own process, with a time limit."""
    with tempfile.TemporaryDirectory(prefix="rulebook-to-ontology-formulas-") as tmp:
        path = Path(tmp) / "formulas-rulebook.json"
        path.write_text(json.dumps(rulebook, ensure_ascii=False), encoding="utf-8")
        env = {k: v for k, v in os.environ.items() if k != "ERB_DEMO_NOW"}
        try:
            done = subprocess.run([sys.executable, str(injector()), "--rules-for", str(path),
                                   *(["--junctions-as-edges"] if junctions_as_edges else [])],
                                  capture_output=True, text=True, timeout=TIME_LIMIT_SECONDS, env=env)
        except subprocess.TimeoutExpired:
            raise OntologyFormError(f"rulebook-to-owl's formula translation ran for {TIME_LIMIT_SECONDS} s and was stopped")
    if done.returncode != 0:
        raise OntologyFormError(f"rulebook-to-owl's formula translation failed: {(done.stderr or done.stdout).strip()[-2000:]}")
    return json.loads(done.stdout)


def _plain(words: str) -> str:
    return " ".join(str(words).split())


class Reading:
    """What to add to the OWL (``extra`` triples, in ontology_owl.to_owl's terms) and to the shapes (Turtle)."""

    def __init__(self):
        self.extra, self.shapes, self.summary = [], [], dict.fromkeys(CLASSES, 0)


def read(rulebook: dict, ontology: dict, names: dict, derived: list, namespace: str | None, stated: bool) -> Reading:
    """Classify each derived field and give it its reading.

    ``names``: how this ontology holds the rulebook: {"classes": {table: class id | None}, "rows": {table: [row ids]}
    (tables whose rows are individuals with no class of their own), "fields": {"Table.Field": property id | "label"},
    "keys": {table: key field}, "junctions": {table: (property id, from field, to field)}, "unreadable": {"Table.Field"
    or "Table": why}}. ``derived``: one dict per derived field (table, field, property, formula, type, defines,
    of_facts)."""
    out = Reading()
    if not derived:
        return out
    o = oo._Ontology(ontology, "The rulebook", namespace=namespace, stated=stated)

    def class_iri(table):
        cid = names["classes"].get(table)
        if cid is not None:
            return o.thing_iri[cid]
        return o.namespace + ROWS_PATH + oo.quote(table, safe=oo.IRI_SAFE)

    # ---- the naming tables rulebook-to-owl reads, saying this ontology's IRIs
    mappings = []

    def mapping(path, iri, kind=""):
        mappings.append({"SemanticMappingId": path, "SourcePath": path, "TargetIri": iri, "MappingRelation": "exact",
                         "MappingKind": kind})

    tables = {name: t for name, t in rulebook.items() if of.is_table(t) and name != of.META_TABLE}
    for table in tables:
        if table in names["junctions"]:
            pid = names["junctions"][table][0]
            mapping(table, o.property_iri[pid], "property")
            continue
        mapping(table, class_iri(table), "class")
    for path, pid in names["fields"].items():
        if pid == "label":
            mapping(path, oo.NS["rdfs"] + "label", "annotationProperty")
        elif pid in o.property_iri:
            mapping(path, o.property_iri[pid])
    copy = {k: v for k, v in rulebook.items() if k not in ("SemanticMappings", "OntologyProfiles")}
    meta = [r for r in (rulebook.get(of.META_TABLE) or {}).get("data", []) if not str(r.get("MetaKey", "")).startswith("ontology_")]
    meta += [{"MetaKey": k, "ValueType": "string", "StringValue": v} for k, v in (
        ("ontology_iri", o.iri), ("ontology_namespace", o.namespace), ("ontology_data_namespace", o.namespace),
        *((("ontology_prefix", o.prefix),) if o.prefix else ()))]
    copy[of.META_TABLE] = {"schema": [{"name": n, "datatype": "string", "type": "raw"} for n in ("MetaKey", "ValueType", "StringValue")],
                           "data": [{k: r.get(k) for k in ("MetaKey", "ValueType", "StringValue")} for r in meta]}
    copy["SemanticMappings"] = {"schema": [{"name": n, "datatype": "string", "type": "raw"} for n in
                                           ("SemanticMappingId", "SourcePath", "TargetIri", "MappingRelation", "MappingKind")],
                                "data": mappings}
    compiled = rules_for(copy, junctions_as_edges=bool(names["junctions"]))
    rules = {f"{r['table']}.{r['field']}": r for r in compiled["rules"]}
    errors = {f"{e['table']}.{e['field']}": e["error"] for e in compiled["errors"]}

    # ---- what each derived field is
    fields = {f"{d['table']}.{d['field']}": d for d in derived}
    why = {}            # path -> why it is untranslated
    for path, d in fields.items():
        if d.get("of_facts"):
            why[path] = (f"{d['table']} is the property {d['of_facts']}: its rows are facts, not individuals, so no row "
                         f"holds a value of {d['field']}")
        elif path in errors:
            why[path] = f"rulebook-to-owl's translator refused the formula: {errors[path]}"
        elif path not in rules:
            why[path] = "rulebook-to-owl's translator gave no rule for it"

    def unreadable(table, field) -> str | None:
        """Why a rule that reads Table.Field would read nothing here; None when this ontology holds it."""
        path = f"{table}.{field}"
        if table in names["junctions"]:
            return None     # an end, or a lookup through one: rules_for compiled it as an edge, or refused it
        if path in fields:
            return f"{path} is untranslated" if path in why else None
        if path in names["unreadable"] or table in names["unreadable"]:
            return names["unreadable"].get(path) or names["unreadable"][table]
        if names["keys"].get(table) == field or path in names["fields"]:
            return None
        return f"this ontology holds no value of {path}"

    changed = True
    while changed:              # a rule that reads an untranslated field is untranslated too
        changed = False
        for path, rule in rules.items():
            if path in why or path not in fields:
                continue
            for table, field in rule["reads"]:
                if f"{table}.{field}" == path:
                    continue
                reason = unreadable(table, field)
                if reason:
                    why[path] = f"it reads {table}.{field}: {reason}"
                    changed = True
                    break

    read_by_others = {f"{t}.{f}" for path, r in rules.items() if path not in why for t, f in r["reads"] if f"{t}.{f}" != path}
    kind_of = {}
    for path, d in fields.items():
        if path in why:
            kind_of[path] = "untranslated"
        elif d.get("defines"):
            kind_of[path] = "dl"
        elif _core(rules[path], d, names) is not None and path not in read_by_others:
            kind_of[path] = "shacl"
        else:
            kind_of[path] = "sparql-only"

    # ---- the readings
    # rulebook-to-owl's rules find a row by its key (erb:key), as its own graph states it. This ontology states no
    # such thing; the closed world names each row's key, from the rulebook's rows, before any rule reads one.
    keyed = []
    for table, key in sorted(names["keys"].items()):
        for row in tables[table]["data"]:
            if row.get(key) in o.thing_iri and o.thing[row[key]]["Kind"] == "individual":
                keyed.append(f"(<{o.thing_iri[row[key]]}> {oo._string(row[key])})")
    if keyed:
        out.shapes.append(
            f"<{o.namespace}shape-row-keys> a <http://www.w3.org/ns/shacl#NodeShape> ;\n"
            f"    rdfs:comment {oo._string('The key of each row, as the rulebook holds it: rulebook-to-owl’s rules find a row by its key (erb:key). The ontology states no such thing; the closed world names the rows here.')} ;\n"
            f"    <http://www.w3.org/ns/shacl#targetNode> <{o.iri}> ;\n"
            f"    <http://www.w3.org/ns/shacl#order> -2 ;\n"
            f"    <http://www.w3.org/ns/shacl#rule> [ a <http://www.w3.org/ns/shacl#SPARQLRule> ; <http://www.w3.org/ns/shacl#order> -2 ;\n"
            f"        <http://www.w3.org/ns/shacl#construct> {oo._string(f'CONSTRUCT {{ ?row <{oo.ERB_NS}key> ?key . }} WHERE {{ VALUES (?row ?key) {{ {chr(32).join(keyed)} }} }}')} ] .\n")
    individual_tables = {t for t in names["rows"]}
    for table in sorted(individual_tables):
        rows = names["rows"][table]
        if rows:
            out.shapes.append(
                f"<{o.namespace}shape-rows-{oo.quote(table, safe='')}> a <http://www.w3.org/ns/shacl#NodeShape> ;\n"
                f"    rdfs:comment {oo._string(f'The rows of {table}, a table of individuals with no class of its own, named so the formula rules of its fields find them (closed world: these rows, and no others).')} ;\n"
                f"    <http://www.w3.org/ns/shacl#targetNode> {', '.join(f'<{o.thing_iri[r]}>' for r in rows)} ;\n"
                f"    <http://www.w3.org/ns/shacl#order> -1 ;\n"
                f"    <http://www.w3.org/ns/shacl#rule> [ a <http://www.w3.org/ns/shacl#SPARQLRule> ; <http://www.w3.org/ns/shacl#order> -1 ;\n"
                f"        <http://www.w3.org/ns/shacl#construct> {oo._string(f'CONSTRUCT {{ $this a <{class_iri(table)}> . }} WHERE {{ }}')} ] .\n")
    for path, d in sorted(fields.items()):
        kind = kind_of[path]
        out.summary[kind] += 1
        if d.get("of_facts"):
            out.extra.append((f"{{{d['of_facts']}}}", "erb:untranslatedField", ("literal", f"{path}: {why[path]}", None)))
            continue
        term = f"{{{d['property']}}}"
        formula = d.get("formula") or ""
        out.extra += [(term, "erb:translation", ("literal", kind, None)),
                      (term, "erb:formula", ("literal", formula, None)),
                      (term, "erb:fieldType", ("literal", d.get("type") or "calculated", None))]
        if d.get("defines"):
            out.extra.append((term, "erb:defines", f"{{{d['defines']}}}"))
        if kind == "untranslated":
            comment = f"{path} is derived ({formula}) and not read here: {why[path]}."
        elif kind == "dl":
            comment = (f"{path} is derived ({formula}): the value {d['defines']} is concluded from. Open world: the "
                       f"class's definition (owl:equivalentClass). Closed world: this formula, by rulebook-to-owl's rule "
                       f"for it in the .shapes.ttl, and a rule that concludes {d['defines']} where it is TRUE.")
            out.shapes.append(rules[path]["turtle"])
            value = o.property_iri[d["property"]]
            klass = o.thing_iri[d["defines"]]
            member_words = (f"The closed-world reading of {d['defines']}: a member is exactly what {path} (its formula) "
                            f"is TRUE of, in the data in hand. OWL reasons in the open world and cannot conclude that "
                            f"something is NOT a member; this rule reads the data as complete.")
            out.shapes.append(
                f"<{o.namespace}shape-member-{oo.quote(d['defines'], safe='')}> a <http://www.w3.org/ns/shacl#NodeShape> ;\n"
                f"    rdfs:comment {oo._string(member_words)} ;\n"
                f"    <http://www.w3.org/ns/shacl#targetClass> <{class_iri(d['table'])}> ;\n"
                f"    <http://www.w3.org/ns/shacl#order> {rules[path]['rank'] + 1} ;\n"
                f"    <http://www.w3.org/ns/shacl#rule> [ a <http://www.w3.org/ns/shacl#SPARQLRule> ;\n"
                f"        <http://www.w3.org/ns/shacl#order> {rules[path]['rank'] + 1} ;\n"
                f"        <http://www.w3.org/ns/shacl#construct> {oo._string(f'CONSTRUCT {{ $this a <{klass}> . }} WHERE {{ $this <{value}> true . }}')} ] .\n")
        elif kind == "shacl":
            core = _core(rules[path], d, names)
            pid, inverse, low, high = core
            iri = o.property_iri[pid]
            path_term = f"[ <http://www.w3.org/ns/shacl#inversePath> <{iri}> ]" if inverse else f"<{iri}>"
            counts = "".join(f" ;\n        <http://www.w3.org/ns/shacl#{name}> {n}" for name, n in (("minCount", low), ("maxCount", high)) if n is not None)
            comment = (f"{path} is derived ({formula}): a yes/no check SHACL Core says without SPARQL. The shape in the "
                       f".shapes.ttl conforms exactly where it is TRUE (each row of the relationship one edge).")
            out.shapes.append(
                f"<{o.namespace}shape-check-{oo.quote(path, safe='')}> a <http://www.w3.org/ns/shacl#NodeShape> ;\n"
                f"    rdfs:comment {oo._string(f'{path} = {formula}: a focus node conforms exactly where it is TRUE. A result here is the value FALSE, not an error, so it is reported as sh:Info.')} ;\n"
                f"    <{oo.ERB_NS}checks> <{o.property_iri[d['property']]}> ;\n"
                f"    <http://www.w3.org/ns/shacl#severity> <http://www.w3.org/ns/shacl#Info> ;\n"
                f"    <http://www.w3.org/ns/shacl#targetClass> <{class_iri(d['table'])}> ;\n"
                f"    <http://www.w3.org/ns/shacl#property> [\n        <http://www.w3.org/ns/shacl#path> {path_term}{counts} ;\n"
                f"        <http://www.w3.org/ns/shacl#severity> <http://www.w3.org/ns/shacl#Info> ;\n"
                f"        <http://www.w3.org/ns/shacl#message> {oo._string(f'{path} is FALSE here')}\n    ] .\n")
        else:
            comment = (f"{path} is derived ({formula}): a value the closed world computes from the data in hand, by "
                       f"rulebook-to-owl's rule for it in the .shapes.ttl. OWL does not entail it.")
            out.shapes.append(rules[path]["turtle"])
        out.extra.append((term, "rdfs:comment", ("literal", _plain(comment), None)))
    out.extra.append(("#ontology", "erb:translationSummary",
                      ("literal", ", ".join(f"{out.summary[k]} {k}" for k in CLASSES), None)))
    return out


def _core(rule: dict, d: dict, names: dict):
    """(property, read backwards?, min, max) when a yes/no field is a plain count of a relationship's edges compared
    with a whole number, said by SHACL Core; None otherwise."""
    check = rule.get("count_check")
    if check is None or d.get("defines") or (d.get("datatype") or "boolean") != "boolean":
        return None
    junction = names["junctions"].get(check["table"])
    if junction is None:
        return None
    pid, start, end = junction
    if check["column"] not in (start, end):
        return None
    n, op = check["value"], check["op"]
    low, high = {">": (n + 1, None), ">=": (n, None), "<": (None, n - 1), "<=": (None, n), "=": (n, n)}[op]
    if (low is not None and low < 0) or (high is not None and high < 0):
        return None
    if low == 0:
        low = None
    if low is None and high is None:
        return None
    return pid, check["column"] == end, low, high
