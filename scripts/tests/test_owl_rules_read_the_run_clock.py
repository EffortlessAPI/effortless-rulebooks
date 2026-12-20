"""The OWL rules read the run's clock: each NOW() of a rule is the instant FORMULA_NOW names, written in the zone the rules
say their datetimes are in (src/manifest.json `now`, which rulebook-to-owl writes since 2026-12-20), as every other engine
reads FORMULA_NOW. Until that date a run could not pin the rules (they read the runner's own clock), so a value that reads
the clock agreed with the other engines only on the day the rules were built with -p formula_now; the town's world clock
(a value worked out from NOW()) could not be computed by them at all. Rules built before say no zone, and a pinned run of
one that reads NOW() is refused by name; a run that pins nothing, or rules that read no clock, are as they were.

Run: python3 scripts/tests/test_owl_rules_read_the_run_clock.py
"""
import importlib.util
import os
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("owl_take_test", ROOT / "execution-substrates" / "owl" / "take-test.py")
runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(runner)
from rdflib import Graph  # noqa: E402

RULES = """
@prefix sh: <http://www.w3.org/ns/shacl#> . @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> . @prefix ex: <https://example.net/#> .
ex:Shape a sh:NodeShape ; sh:targetClass ex:Ride ; sh:order 1 ; sh:rule [ a sh:SPARQLRule ; rdfs:label "rule_Rides_Left" ;
  sh:construct "CONSTRUCT { $this <https://example.net/#now> ?n } WHERE { $this a <https://example.net/#Ride> . BIND(NOW() AS ?n) }" ] .
ex:Other a sh:NodeShape ; sh:targetClass ex:Ride ; sh:order 2 ; sh:rule [ a sh:SPARQLRule ; rdfs:label "rule_Rides_Name" ;
  sh:construct "CONSTRUCT { $this <https://example.net/#name> ?n } WHERE { $this <https://example.net/#label> ?n }" ] .
"""


class RulesReadTheRunClock(unittest.TestCase):
    def setUp(self):
        self.was = os.environ.pop("FORMULA_NOW", None)
        self.rules = Graph().parse(data=RULES, format="turtle")

    def tearDown(self):
        os.environ.pop("FORMULA_NOW", None)
        if self.was is not None:
            os.environ["FORMULA_NOW"] = self.was

    def constructs(self, manifest):
        return {label: text for _, label, _, text, _, _ in runner.load_sparql_rules(self.rules, manifest)}

    def test_a_pinned_run_writes_its_instant_for_each_now_in_the_rules_zone(self):
        os.environ["FORMULA_NOW"] = "2026-12-20T15:00:10Z"
        said = self.constructs({"now": {"pinnedAt": None, "timezone": "UTC"}})
        self.assertNotIn("NOW()", said["rule_Rides_Left"])
        self.assertIn('"2026-12-20T15:00:10+00:00"^^<http://www.w3.org/2001/XMLSchema#dateTime>', said["rule_Rides_Left"])
        os.environ["FORMULA_NOW"] = "2026-12-20T15:00:10Z"
        chicago = self.constructs({"now": {"pinnedAt": None, "timezone": "America/Chicago"}})["rule_Rides_Left"]
        self.assertIn('"2026-12-20T09:00:10-06:00"', chicago, "the same instant, in the zone the rules write datetimes in")

    def test_an_unpinned_run_reads_the_runners_clock_as_before(self):
        self.assertIn("NOW()", self.constructs({"now": {"pinnedAt": None, "timezone": "UTC"}})["rule_Rides_Left"])
        self.assertIn("NOW()", self.constructs({})["rule_Rides_Left"], "rules built before the manifest said a zone, unpinned")

    def test_rules_that_say_no_zone_are_refused_a_pin_by_name_and_rules_with_no_clock_need_none(self):
        os.environ["FORMULA_NOW"] = "2026-12-20T15:00:10Z"
        with self.assertRaisesRegex(RuntimeError, "older than 2026-12-20"):
            self.constructs({})
        no_clock = Graph().parse(data=RULES.split("ex:Other")[0].replace("BIND(NOW() AS ?n)", "BIND(1 AS ?n)"), format="turtle")
        self.assertEqual(len(runner.load_sparql_rules(no_clock, {})), 1)

    def test_a_pinned_rule_computes_the_instant(self):
        import pyoxigraph
        os.environ["FORMULA_NOW"] = "2026-12-20T15:00:10Z"
        store = pyoxigraph.Store()
        store.load(b"<https://example.net/#Comet> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.net/#Ride> .", format=pyoxigraph.RdfFormat.N_TRIPLES)
        runner.run_shacl_reasoning(store, runner.load_sparql_rules(self.rules, {"now": {"pinnedAt": None, "timezone": "UTC"}}))
        got = [str(q.object.value) for q in store.quads_for_pattern(None, pyoxigraph.NamedNode("https://example.net/#now"), None)]
        self.assertEqual(got, ["2026-12-20T15:00:10Z"])


if __name__ == "__main__":
    unittest.main()
