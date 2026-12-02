#!/usr/bin/env python3
"""oss-owl-to-ontology-rulebook: an OWL file laid over an ontology-form rulebook (orchestration/ontology_owl.py)."""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "orchestration"))
from local_tool_shim import run_text_onto_rulebook
from ontology_form import OntologyFormError
from ontology_owl import from_owl


def lay_over(turtle: str, rulebook: dict) -> dict:
    try:
        document, report = from_owl(turtle, rulebook)
    except OntologyFormError as error:        # a refusal is the step's failure, in its own words
        raise SystemExit(str(error))
    for line in report["ignored"]:
        print(f"ignored: {line}", file=sys.stderr)
    return document


# -i <ontology>.ttl,<name>.json  ->  <name>.from-owl.json
run_text_onto_rulebook(lay_over, ".ttl", ".from-owl.json")
