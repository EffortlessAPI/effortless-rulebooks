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

SOUTH_PARK = REPO / "rulebook-examples" / "effortless-open-worlds" / "effortless-rulebook" / "effortless-rulebook.json"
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

    def test_a_member_of_a_class_is_a_member_of_the_broader_class(self):
        # ROBOT asserts only the DIRECT types unless told otherwise, so a Student who is a Person because Student is a
        # kind of Person came back as a Student only, and the comparison called "is a Person" a fact HermiT does not
        # hold (2026-12-06: Bremen with the Subclass rule on, "Only here: Dax is a Person; Tessa is a Person").
        r = owl_reasoner.reason(HEAD + """
:Person a owl:Class . :Student a owl:Class ; rdfs:subClassOf :Person .
:attends a owl:ObjectProperty ; rdfs:domain :Student .
:a :attends :b .
""")
        self.assertTrue(r["ran"] and r["consistent"], r)
        self.assertIn(("a", "a", "Student"), facts(r))
        self.assertIn(("a", "a", "Person"), facts(r))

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
        leaves out what the chain entails. Found 2026-12-03 by the town walk: ancestor is a subproperty of the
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

    def lose_the_inverse_conclusions(self):
        """The rows say the inverse rule is on and hold none of its conclusions (whatever town version 1 is today, and
        whichever of its rules are on: until 2026-12-18 these tests counted on a version 1 with every rule off)."""
        for row in self.rulebook["Rules"]["data"]:
            if row["RuleId"] == "inverse":
                row["IsEnabled"] = True
        lost = [s for s in self.rulebook["Statements"]["data"] if s["Property"] == "isChildOf" and s.get("IsStated") is not True and s.get("Holds") is True]
        for s in lost:
            s["Holds"] = None
        label = {t["ThingId"]: t["Label"] for t in self.rulebook["Things"]["data"]}
        return sorted(f"{label[s['Subject']]} is child of {label[s['ObjectThing']]}" for s in lost)

    def test_a_conclusion_the_rulebook_lacks_is_a_difference(self):
        # Hand the comparison rows that say the inverse rule is on while holding none of its conclusions.
        self.assertIn("Martin is child of Otto", self.lose_the_inverse_conclusions())
        r = owl_reasoner.compare(self.rulebook, "a rulebook that misses its inverse conclusions")
        self.assertFalse(r["agree"])
        self.assertIn("Martin is child of Otto", r["onlyReasoner"])
        self.assertEqual(r["onlyHere"], [])

    def test_a_fact_the_rulebook_holds_and_hermit_does_not_is_a_difference(self):
        row = next(s for s in self.rulebook["Statements"]["data"] if s["StatementId"] == "Otto|isParentOf|Clara")
        row["Holds"] = True
        r = owl_reasoner.compare(self.rulebook, "a rulebook that holds a fact nothing states")
        self.assertFalse(r["agree"])
        self.assertEqual(r["onlyHere"], ["Otto is parent of Clara"])

    def test_a_fact_the_rulebook_marks_pending_is_not_a_difference(self):
        lost = self.lose_the_inverse_conclusions()
        for s in self.rulebook["Statements"]["data"]:
            if s["Property"] == "isChildOf":
                s["PendingUnit"] = 1
        for g in self.rulebook["Graphs"]["data"]:
            g["IsComplete"] = False
        r = owl_reasoner.compare(self.rulebook, "a rulebook that says what it has not reached")
        self.assertTrue(r["agree"])
        self.assertFalse(r["exact"])
        self.assertGreaterEqual(len(lost), 2)
        self.assertEqual(sorted(r["pending"]), lost)

    def test_values_the_rulebook_does_not_carry_are_asked_for(self):
        for s in self.rulebook["Statements"]["data"]:
            s.pop("Holds")
        with self.assertRaisesRegex(owl_reasoner.of.OntologyFormError, "carry no Holds value"):
            owl_reasoner.compare(self.rulebook, "an unbuilt rulebook")


HERS = ("inverse", "symmetric", "chain", "domain", "disjoint")


@unittest.skipUnless(OK, WHY)
class Ask(unittest.TestCase):
    """Ontology loop 6: competency questions, written from her explainer, answered three ways."""

    def setUp(self):
        self.rulebook = json.loads(SOUTH_PARK.read_text(encoding="utf-8"))

    def switch_on(self, rules=HERS):
        for row in self.rulebook["Rules"]["data"]:
            row["IsEnabled"] = row["RuleId"] in rules

    def every_kind_in(self):
        """The questions were written for her seed, where every kind of fact is in the ontology; a built-in town starts
        with some switched out (grandparent among them, 2026-12-19)."""
        for p in self.rulebook["Properties"]["data"]:
            if p.get("IsCarried") is not True:
                p["IsOutOfOntology"] = False

    def engine_holds(self, *ids):
        """Stand in for an engine's values: these facts hold (the app's test asks each real engine)."""
        for st in self.rulebook["Statements"]["data"]:
            if st["StatementId"] in ids:
                st["Holds"] = True

    def questions(self):
        return self.rulebook["CompetencyQuestions"]["data"]

    def test_a_question_is_asked_only_with_its_rules_on(self):
        # Each question says which rules it needs; with every rule off none is asked, and each says why.
        # (Set here: the town that is version 1 today asks its questions whatever is switched on.)
        for q in self.questions():
            q["RulesOn"] = ",".join(HERS)
        self.switch_on(())
        r = owl_reasoner.ask(self.rulebook, "the town, every rule off")
        self.assertTrue(r["ran"], r)
        self.assertEqual((r["asked"], r["skipped"]), (0, len(self.questions())))
        self.assertGreaterEqual(len(self.questions()), 5)
        self.assertEqual(r["questions"][-1]["reason"], "needs these rules on: inverse, symmetric, chain, domain, disjoint")

    def test_a_question_about_a_kind_that_is_out_of_the_ontology_is_not_asked(self):
        # The file HermiT reads says nothing of a kind of fact that is switched out, and no engine concludes it: the
        # question is left unasked, in words, and the others are answered as before.
        self.switch_on()
        self.every_kind_in()
        next(p for p in self.rulebook["Properties"]["data"] if p["PropertyId"] == "isGrandparentOf")["IsOutOfOntology"] = True
        self.engine_holds("Donny|isChildOf|Martin", "Clara|isSpouseOf|Martin", "Dax|isFriendOf|Donny", "BremenElementary|isA|School")
        r = owl_reasoner.ask(self.rulebook, "her seed, grandparent switched out")
        self.assertTrue(r["ran"], r)
        unasked = [q for q in r["questions"] if not q["asked"]]
        self.assertEqual([(q["id"], q["reason"]) for q in unasked], [("cq-04", "needs is grandparent of in the ontology: it is switched out")])
        self.assertEqual((r["asked"], r["skipped"]), (len(self.questions()) - 1, 1))
        self.assertTrue(r["agree"], [q for q in r["questions"] if q["asked"] and not (q["hermitAgrees"] and q["engineAgrees"])])

    def test_hermit_answers_every_question_as_an_ontologist_expects(self):
        self.switch_on()
        self.every_kind_in()
        self.engine_holds("Donny|isChildOf|Martin", "Clara|isSpouseOf|Martin", "Dax|isFriendOf|Donny", "Otto|isGrandparentOf|Donny",
                          "BremenElementary|isA|School")
        r = owl_reasoner.ask(self.rulebook, "her seed, her five rules on")
        self.assertTrue(r["ran"], r)
        self.assertEqual(r["asked"], len(self.questions()))
        answers = {q["id"]: (q["hermit"], q["engine"]) for q in r["questions"]}
        expected = {q["CompetencyQuestionId"]: q["Expected"] for q in self.questions()}
        self.assertEqual((expected["cq-06"], expected["cq-07"]), ("does-not-hold", "not-known"), "the two questions this test reads")
        self.assertEqual(answers["cq-06"], ("does-not-hold", "not-known"), "the open-world rulebook never says FALSE")
        self.assertEqual(answers["cq-07"], ("not-known", "not-known"))
        self.assertTrue(r["agree"], [q for q in r["questions"] if not (q["hermitAgrees"] and q["engineAgrees"])])
        school = next(q for q in r["questions"] if q["id"] == "cq-05")
        self.assertEqual((school["closedWorld"], school["afterRL"]), ("absent", "present"),
                         "the closed world over what is stated misses the range rule; after OWL 2 RL it is there")

    def test_an_engine_that_concludes_what_does_not_hold_disagrees(self):
        self.switch_on()
        self.every_kind_in()
        self.engine_holds("Donny|isChildOf|Martin", "Clara|isSpouseOf|Martin", "Dax|isFriendOf|Donny", "Otto|isGrandparentOf|Donny",
                          "BremenElementary|isA|School", "Martin|isSpouseOf|Donny")
        r = owl_reasoner.ask(self.rulebook, "an engine that says Martin is Donny's spouse")
        self.assertFalse(r["agree"])
        self.assertEqual([q["id"] for q in r["questions"] if q["asked"] and not q["engineAgrees"]], ["cq-06"])

    def test_a_rulebook_without_questions_is_told_so(self):
        del self.rulebook["CompetencyQuestions"]
        with self.assertRaisesRegex(owl_reasoner.of.OntologyFormError, "no CompetencyQuestions table"):
            owl_reasoner.ask(self.rulebook)

    def test_a_question_naming_no_rule_or_term_is_refused_by_name(self):
        self.rulebook["CompetencyQuestions"]["data"][0]["RulesOn"] = "inverse,telepathy"
        with self.assertRaisesRegex(owl_reasoner.of.OntologyFormError, "cq-01: RulesOn names 'telepathy'"):
            owl_reasoner.ask(self.rulebook)


if __name__ == "__main__":
    unittest.main()
