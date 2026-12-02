#!/usr/bin/env python3
"""oss-ontology-rulebook-to-owl: an ontology-form rulebook -> real OWL 2 in Turtle (orchestration/ontology_owl.py)."""
import pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "orchestration"))
from local_tool_shim import run_rulebook_to_text
from ontology_owl import to_owl

# -i <name>.json  ->  <name>.ttl
run_rulebook_to_text(to_owl, ".ttl")
