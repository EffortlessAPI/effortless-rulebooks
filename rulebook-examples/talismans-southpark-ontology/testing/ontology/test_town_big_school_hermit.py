"""The big school, checked by an outside reasoner.

The town defines a big school by counting (Individuals.IsBigSchool: at least as many students as the town's setting, 3), and
rulebook-to-ontology writes that definition as OWL 2 DL: a School that at least 3 Students attend
(owl:minQualifiedCardinality, the three written from the setting). The project's engines compute the count; until this
test nothing outside the project had checked the definition. Here HermiT (through ROBOT in Docker, the platform's own
runner: orchestration/owl_reasoner.py) reads the town's OWL file with students added, and is asked whether South Park
Elementary is a BigSchool:

- two students, declared distinct: not entailed (and, in the open world, "not big" is not entailed either);
- three students, declared distinct: entailed, and each of them is a BigSchoolStudent;
- three students NOT declared distinct: not entailed (OWL makes no unique name assumption: two names may be one boy),
  which is why the file declares the town's individuals owl:AllDifferent.

Run from the project folder: python3 testing/ontology/test_town_big_school_hermit.py
It is skipped, with the reason, where HermiT cannot be asked (no Docker, or no ROBOT image).
"""
import sys
import unittest
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
REPO = PROJECT.parents[1]
sys.path.insert(0, str(REPO / "orchestration"))
import owl_reasoner  # noqa: E402  the platform's HermiT check: the answer key, never an engine

TOWN = PROJECT / "talismans-southpark-sdlaf" / "ontology" / "talismans-southpark-sdlaf-rulebook.ttl"
SP = "https://effortlessapi.github.io/effortless-rulebooks/ns/southpark#"
SCHOOL = "https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/model#SouthParkElementary"
RDF_TYPE = "http://www.w3.org/1999/02/22-rdf-syntax-ns#type"
STUDENTS = ["explainer:Stan", "southpark:Kyle", "southpark:Shelly"]
BUTTERS = "southpark:Butters"


def town_with(students, distinct):
    """The town's own OWL file, with these students attending South Park Elementary (and stated distinct, or not)."""
    text = TOWN.read_text(encoding="utf-8")
    lines = ["", "# added by test_town_big_school_hermit.py",
             "southpark:Butters a owl:NamedIndividual .",
             *[f"{s} explainer:attends explainer:SouthParkElementary ." for s in students]]
    if distinct:
        lines.append(f"[] a owl:AllDifferent ; owl:distinctMembers ( {' '.join(students)} ) .")
    return text + "\n".join(lines) + "\n"


class BigSchoolHeldToHermiT(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        ok, why = owl_reasoner.available()
        if not ok:
            raise unittest.SkipTest(f"HermiT cannot be asked here: {why}")

    def ask(self, students, distinct):
        said = owl_reasoner.reason(town_with(students, distinct))
        self.assertTrue(said["ran"], said.get("reason"))
        self.assertTrue(said["consistent"])
        return {tuple(a) for a in said["assertions"]}

    def test_two_distinct_students_do_not_make_a_big_school(self):
        held = self.ask(STUDENTS[:2], True)
        self.assertNotIn((SCHOOL, RDF_TYPE, SP + "BigSchool"), held)

    def test_three_distinct_students_make_a_big_school_and_each_a_big_school_student(self):
        held = self.ask(STUDENTS, True)
        self.assertIn((SCHOOL, RDF_TYPE, SP + "BigSchool"), held)
        for s in ("Kyle", "Shelly"):
            self.assertIn((SP + s, RDF_TYPE, SP + "BigSchoolStudent"), held, s)

    def test_three_names_not_declared_distinct_are_not_three_students(self):
        # Stan and Kyle are distinct in the town's own declaration; Butters is not declared distinct from them unless
        # the test says so (the town's file names Shelly, never Butters), so he may be one of them
        held = self.ask([*STUDENTS[:2], BUTTERS], False)
        self.assertNotIn((SCHOOL, RDF_TYPE, SP + "BigSchool"), held)


if __name__ == "__main__":
    unittest.main(verbosity=2)
