"""The big school's four is written from the town's setting, and follows it.

The town defines a big school by counting: more students than the setting Reasoning.BigSchoolMoreThan (3). Its
ERBFields row for Individuals.IsBigSchool says MoreThanFrom "Reasoning.BigSchoolMoreThan", so rulebook-to-ontology
writes the OWL definition, a School that at least N Students attend (owl:minQualifiedCardinality), with N read from
that setting each time the file is made. Part 4 of the series "One Town, One Ontology" says so on film ("the four is
written from the setting each time the file is made, so the two do not drift apart"); until this test nothing changed
the setting and read the number back.

Here the town's rulebook is handed to the build's own code (talismans-southpark-sdlaf/ontology/runtime, which the
build step rulebooktoontology writes) with the setting at 3, 5 and 0, and the Turtle it makes must say 4, 6 and 1. The
committed Turtle must say what the committed setting gives.

Run from the project folder: python3 testing/ontology/test_big_school_follows_setting.py
"""
import copy
import json
import re
import sys
import unittest
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1].parent
TOWN = PROJECT / "talismans-southpark-sdlaf"
RULEBOOK = TOWN / "effortless-rulebook" / "talismans-southpark-sdlaf-rulebook.json"
COMMITTED_TTL = TOWN / "ontology" / "talismans-southpark-sdlaf-rulebook.ttl"
sys.path.insert(0, str(TOWN / "ontology" / "runtime"))
import rulebook_to_ontology  # noqa: E402  the build's own code (written by the rulebooktoontology step), never a copy

STEM = "talismans-southpark-sdlaf-rulebook"
# the BigSchool definition (its owl:equivalentClass) is one statement of the Turtle, with one qualified cardinality in it
MIN = re.compile(r'owl:minQualifiedCardinality\s+"(\d+)"\^\^xsd:nonNegativeInteger')


def setting_of(rulebook):
    rows = rulebook["Reasoning"]["data"]
    if len(rows) != 1:
        raise AssertionError(f"the town has {len(rows)} Reasoning records; this test reads the one setting")
    return rows[0]["BigSchoolMoreThan"]


def big_school_minimum(ttl):
    """The N of 'a School that at least N Students attend', from the BigSchool statement of the Turtle."""
    statements = [s for s in ttl.split(" .\n") if s.lstrip().startswith("southpark:BigSchool ") and "owl:equivalentClass" in s]
    if len(statements) != 1:
        raise AssertionError(f"the Turtle has {len(statements)} definitions of southpark:BigSchool, expected 1")
    found = MIN.findall(statements[0])
    if len(found) != 1:
        raise AssertionError(f"the BigSchool statement has {len(found)} minimum cardinalities: {statements[0][:400]}")
    return int(found[0])


def made_with(setting):
    rulebook = json.loads(RULEBOOK.read_text(encoding="utf-8"))
    town = copy.deepcopy(rulebook)
    town["Reasoning"]["data"][0]["BigSchoolMoreThan"] = setting
    files = rulebook_to_ontology.forms(town, STEM, profile="exact-source")
    return files[f"{STEM}.ttl"]


class BigSchoolFollowsTheSetting(unittest.TestCase):
    def test_the_minimum_is_one_more_than_the_setting(self):
        for setting in (3, 5, 0):
            with self.subTest(setting=setting):
                self.assertEqual(big_school_minimum(made_with(setting)), setting + 1)

    def test_the_committed_turtle_says_what_the_committed_setting_gives(self):
        setting = setting_of(json.loads(RULEBOOK.read_text(encoding="utf-8")))
        self.assertEqual(big_school_minimum(COMMITTED_TTL.read_text(encoding="utf-8")), setting + 1,
                         "the committed Turtle is not the build of the committed rulebook: build the town again")


if __name__ == "__main__":
    unittest.main(verbosity=2)
