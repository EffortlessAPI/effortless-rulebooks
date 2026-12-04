#!/usr/bin/env python3
"""orchestration/owl_reasoner.py: what HermiT says of an OWL file, and how a rulebook in the ontology form is held to it.

HermiT runs through ROBOT in Docker. Where that is not there, every test here is skipped WITH THE REASON (a skipped
test is printed as skipped, never as passed).

    python3 scripts/tests/test_owl_reasoner.py
"""
import json
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "orchestration"))
import owl_reasoner  # noqa: E402

SOUTH_PARK = REPO / "rulebook-examples" / "talismans-southpark-ontology" / "effortless-rulebook" / "effortless-rulebook.json"
NS = "https://example.org/town#"
HEAD = f"""@prefix : <{NS}> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
<https://example.org/town> a owl:Ontology .
:a a owl:NamedIndividual . :b a owl:NamedIndividual . :c a owl:NamedIndividual .
"""
OK, WHY = owl_reasoner.available()


def facts(result):
    return {(s[len(NS):], p[len(NS):] if p.startswith(NS) else "a", o[len(NS):]) for s, p, o in result["assertions"]}


@unittest.skipUnless(OK, f"HermiT cannot be asked here: {WHY}")
class Reason(unittest.TestCase):
    def test_entails_through_inverse_chain_and_transitivity(self):
        r = owl_reasoner.reason(HEAD + """
:parent a owl:ObjectProperty ; owl:inverseOf :child ; rdfs:subPropertyOf :ancestor .
:child a owl:ObjectProperty .
:ancestor a owl:ObjectProperty , owl:TransitiveProperty .
:grand a owl:ObjectProperty ; owl:propertyChainAxiom ( :parent :parent ) .
:a :parent :b . :c :child :b .
""")
        self.assertTrue(r["ran"], r)
        self.assertTrue(r["consistent"])
        self.assertEqual(facts(r), {
            ("a", "parent", "b"), ("c", "child", "b"),                      # stated
            ("b", "child", "a"), ("b", "parent", "c"),                      # inverse, both ways
            ("a", "ancestor", "b"), ("b", "ancestor", "c"), ("a", "ancestor", "c"),
            ("a", "grand", "c"),
        })

    def test_class_assertions_by_domain_and_range(self):
        r = owl_reasoner.reason(HEAD + """
:Person a owl:Class . :School a owl:Class .
:attends a owl:ObjectProperty ; rdfs:domain :Person ; rdfs:range :School .
:a :attends :b .
""")
        self.assertEqual(facts(r), {("a", "attends", "b"), ("a", "a", "Person"), ("b", "a", "School")})

    def test_a_contradiction_is_inconsistent_and_has_no_assertions(self):
        r = owl_reasoner.reason(HEAD + """
:parent a owl:ObjectProperty ; owl:propertyDisjointWith :spouse .
:spouse a owl:ObjectProperty .
:a :parent :b ; :spouse :b .
""")
        self.assertTrue(r["ran"])
        self.assertFalse(r["consistent"])
        self.assertEqual(r["assertions"], [])

    def test_a_file_outside_owl_2_dl_is_not_answered_and_says_why(self):
        r = owl_reasoner.reason(HEAD + """
:p a owl:ObjectProperty , owl:TransitiveProperty ; owl:propertyDisjointWith :q .
:q a owl:ObjectProperty .
:a :p :b .
""")
        self.assertFalse(r["ran"])
        self.assertTrue(r["refused"])
        self.assertIn("outside OWL 2 DL", r["reason"])
        self.assertIn("non-simple property", r["reason"])

    def test_a_chain_that_feeds_itself_through_an_inverse_is_not_answered(self):
        """Outside OWL 2 DL (the property hierarchy is not regular), and HermiT does not say so: it reasons anyway and
        leaves out what the chain entails. Found 2026-12-03 by the South Park walk: ancestor is a subproperty of the
        inverse of child, which is parent, and ancestor is parent then ancestor; HermiT entailed a parent of b and b a
        parent of c, and not that a is grandparent of c. ROBOT's OWL 2 DL profile check names the cycle."""
        r = owl_reasoner.reason(HEAD + """
:parent a owl:ObjectProperty ; owl:inverseOf :child .
:child a owl:ObjectProperty .
:ancestor a owl:ObjectProperty ; rdfs:subPropertyOf [ owl:inverseOf :child ] ;
    owl:propertyChainAxiom ( :parent :ancestor ) .
:grand a owl:ObjectProperty ; owl:propertyChainAxiom ( :parent :parent ) .
:a :parent :b . :b :ancestor :c .
""")
        self.assertFalse(r["ran"], r)
        self.assertTrue(r["refused"])
        self.assertIn("chain causes cycle", r["reason"])

    def test_a_symmetric_transitive_property_links_a_thing_to_itself(self):
        r = owl_reasoner.reason(HEAD + ":friend a owl:ObjectProperty , owl:SymmetricProperty , owl:TransitiveProperty .\n:a :friend :b .\n")
        self.assertEqual(facts(r), {("a", "friend", "b"), ("b", "friend", "a"), ("a", "friend", "a"), ("b", "friend", "b")})


@unittest.skipUnless(OK, f"HermiT cannot be asked here: {WHY}")
class Compare(unittest.TestCase):
    def setUp(self):
        self.rulebook = json.loads(SOUTH_PARK.read_text(encoding="utf-8"))

    def test_the_built_south_park_rulebook_agrees_exactly(self):
        r = owl_reasoner.compare(self.rulebook, SOUTH_PARK.name)
        self.assertTrue(r["ran"], r)
        self.assertTrue(r["agree"] and r["exact"], r)
        self.assertEqual(r["facts"], r["here"]["facts"])
        self.assertEqual((r["onlyHere"], r["onlyReasoner"], r["selfLinks"], r["pending"]), ([], [], [], []))

    def test_a_conclusion_the_rulebook_lacks_is_a_difference(self):
        # Hand the comparison rows that say the inverse rule is on while holding none of its conclusions.
        for row in self.rulebook["Rules"]["data"]:
            if row["RuleId"] == "inverse":
                row["IsEnabled"] = True
        r = owl_reasoner.compare(self.rulebook, "a rulebook that misses its inverse conclusions")
        self.assertFalse(r["agree"])
        self.assertIn("Randy is child of Marvin", r["onlyReasoner"])
        self.assertEqual(r["onlyHere"], [])

    def test_a_fact_the_rulebook_holds_and_hermit_does_not_is_a_difference(self):
        row = next(s for s in self.rulebook["Statements"]["data"] if s["StatementId"] == "Marvin|isParentOf|Sharon")
        row["Holds"] = True
        r = owl_reasoner.compare(self.rulebook, "a rulebook that holds a fact nothing states")
        self.assertFalse(r["agree"])
        self.assertEqual(r["onlyHere"], ["Marvin is parent of Sharon"])

    def test_a_fact_the_rulebook_marks_pending_is_not_a_difference(self):
        for row in self.rulebook["Rules"]["data"]:
            if row["RuleId"] == "inverse":
                row["IsEnabled"] = True
        for s in self.rulebook["Statements"]["data"]:
            if s["Property"] == "isChildOf":
                s["PendingUnit"] = 1
        for g in self.rulebook["Graphs"]["data"]:
            g["IsComplete"] = False
        r = owl_reasoner.compare(self.rulebook, "a rulebook that says what it has not reached")
        self.assertTrue(r["agree"])
        self.assertFalse(r["exact"])
        self.assertEqual(sorted(r["pending"]), ["Randy is child of Marvin", "Shelly is child of Randy", "Stan is child of Randy"])

    def test_values_the_rulebook_does_not_carry_are_asked_for(self):
        for s in self.rulebook["Statements"]["data"]:
            s.pop("Holds")
        with self.assertRaisesRegex(owl_reasoner.of.OntologyFormError, "carry no Holds value"):
            owl_reasoner.compare(self.rulebook, "an unbuilt rulebook")


if __name__ == "__main__":
    unittest.main()
