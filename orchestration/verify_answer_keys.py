"""Read-only, strict audit of exported answer keys. See README.verify-answer-keys.md."""

import argparse
import json
import sys
from collections import Counter
from pathlib import Path

import answer_key_scalar
from shared import discover_entities, discover_primary_key, to_snake_case

DERIVED = {"calculated", "lookup", "aggregation"}


def premises(book):
    """Project the ontology to stored columns and reconstruct current facts."""
    doc = dict(book)
    for name in discover_entities(book):
        table = book[name]
        keep = {f["name"] for f in table["schema"] if f["type"] in ("raw", "relationship")}
        doc[name] = dict(table, data=[{k: v for k, v in r.items() if k in keep} for r in table["data"]])
    single = {p["PropertyId"]: p["HasOneCurrentValue"] for p in doc["Properties"]["data"]}
    rows = doc["Statements"]["data"]
    latest = {}
    for s in rows:
        key = s["Subject"], s["Property"]
        if single[key[1]]:
            latest[key] = max(latest.get(key, 0), s["ActivationSeq"])
    for s in rows:
        key = s["Subject"], s["Property"]
        s["IsInEffect"] = s["IsStated"] is True and (
            key not in latest or s["ActivationSeq"] == latest[key]
        )
    return doc


def hermit_checks(book):
    """Only positive entailments decide Holds. Non-entailment does not imply falsity."""
    import owl_reasoner as owl

    doc = premises(book)
    onto = owl.ontology_owl._Ontology(doc, "answer-key audit")
    result = owl.reason(owl.ontology_owl.to_owl(doc, switched=True))
    if not result["ran"]:
        raise RuntimeError(result["reason"])
    if not result["consistent"]:
        raise RuntimeError("inconsistent ontology, no assertions can be certified")
    facts = set(map(tuple, result["assertions"]))
    checks = {}
    for s in doc["Statements"]["data"]:
        pid = s["Property"]
        if onto.property[pid]["PropertyKind"] not in ("type", "object") or not s.get("ObjectThing"):
            continue
        predicate = owl.RDF_TYPE if pid == onto.type_pid else onto.property_iri[pid]
        triple = onto.thing_iri[s["Subject"]], predicate, onto.thing_iri[s["ObjectThing"]]
        checks[s["StatementId"]] = triple in facts
    return checks


def index(rows, key):
    result = {}
    for row in rows:
        value = row[key]
        if type(value) not in (str, int) or value == "" or value in result:
            raise ValueError(f"invalid or duplicate {key} in answer keys")
        result[value] = row
    return result


def audit(book, directory, hermit=False):
    cells = []
    errors = []
    entailed = None
    if hermit:
        try:
            entailed = hermit_checks(book)
        except (RuntimeError, ImportError, ValueError, KeyError, OSError, SystemExit) as exc:
            errors.append(f"HermiT: {exc}")
    tables = set()
    for name in discover_entities(book):
        table = book[name]
        if name == "__meta__" or not table.get("data"):
            continue
        fields = {f["name"]: f for f in table["schema"]}
        derived = [n for n, f in fields.items() if f["type"] in DERIVED]
        if not derived:
            continue
        snake = to_snake_case(name)
        if snake in tables or Path(snake).name != snake:
            raise ValueError(f"ambiguous or invalid entity {name}")
        tables.add(snake)
        columns = {to_snake_case(n): n for n in fields}
        if len(columns) != len(table["schema"]):
            raise ValueError(f"ambiguous columns in {name}")
        pk = discover_primary_key(book, name)
        if fields[columns[pk]]["type"] in DERIVED:
            raise ValueError(f"cannot join {name} on a derived key")
        source = index(table["data"], columns[pk])
        path = directory / (snake + ".json")
        keys = index(json.loads(path.read_text(encoding="utf8")), pk) if path.exists() else {}
        if keys.keys() != source.keys():
            errors.append(
                f"{name}: {len(source.keys() - keys.keys())} missing and "
                f"{len(keys.keys() - source.keys())} extra rows"
            )
        for ident, row in source.items():
            answers = keys.get(ident, {})
            for field in derived:
                col = to_snake_case(field)
                if col not in answers:
                    verdict = "export", "contradicted", "missing answer"
                elif hermit and (name, field) == ("Statements", "Holds"):
                    sid = row["StatementId"]
                    if entailed is None:
                        verdict = "HermiT", "undetermined", "ontology check failed"
                    elif sid not in entailed:
                        verdict = "HermiT", "unsupported", "requires type or object assertion"
                    elif not entailed[sid]:
                        verdict = "HermiT", "undetermined", "not entailed under open-world semantics"
                    else:
                        verdict = "HermiT", "verified" if answers[col] is True else "contradicted", None
                else:
                    verdict = answer_key_scalar.check(fields, row, field, answers[col], book)
                engine, status, reason = verdict
                cells.append(
                    {
                        "entity": name,
                        "key": ident,
                        "field": field,
                        "verifier": engine,
                        "status": status,
                        "reason": reason,
                    }
                )
    counts = Counter(c["status"] for c in cells)
    complete = bool(cells) and counts["verified"] == len(cells) and not errors
    return {"complete": complete, "counts": dict(counts), "errors": errors, "cells": cells}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("rulebook", type=Path)
    parser.add_argument("answer_keys", type=Path)
    parser.add_argument("--hermit", action="store_true", help="check ontology-form Statements.Holds")
    args = parser.parse_args()
    try:
        report = audit(
            json.loads(args.rulebook.read_text(encoding="utf8")), args.answer_keys, args.hermit
        )
    except (ValueError, OSError, KeyError, TypeError, AttributeError) as exc:
        parser.error(str(exc))
    print(json.dumps(report, indent=2))
    if report["counts"].get("contradicted"):
        return 1
    return 0 if report["complete"] else 2


if __name__ == "__main__":
    sys.exit(main())
