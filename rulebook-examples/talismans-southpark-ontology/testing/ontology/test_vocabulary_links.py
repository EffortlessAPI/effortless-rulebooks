"""A link to an outside vocabulary is only made to a term whose own definition settles which way it points.

RELATIONSHIP (http://purl.org/vocab/relationship/) words its family terms from opposite sides: `ancestorOf` is
"A person who is a descendant of this person", `parentOf` "A person who has given birth to or nurtured and raised
this person". Whichever way the definitions are read, one of them is reversed, so none of them is linked; its
symmetric `spouseOf` and `friendOf` are safe. `ancestorOf` was linked until an ontologist's review (2026-12-03).

Both rulebooks are held: the town model's and her ontology's.

Run from the project folder: python3 testing/ontology/test_vocabulary_links.py
"""
import json
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]
RULEBOOKS = [PROJECT / "talismans-southpark-sdlaf" / "effortless-rulebook" / "talismans-southpark-sdlaf-rulebook.json",
             PROJECT / "effortless-rulebook" / "effortless-rulebook.json"]
UNSETTLED = {"parentOf", "childOf", "grandparentOf", "grandchildOf", "ancestorOf", "descendantOf"}


def test_no_link_to_a_relationship_term_whose_direction_its_vocabulary_does_not_settle():
    for path in RULEBOOKS:
        book = json.loads(path.read_text(encoding="utf-8"))
        bad = [v["VocabularyLinkId"] for v in book["VocabularyLinks"]["data"]
               if v.get("Vocabulary") == "rel" and v.get("LocalName") in UNSETTLED]
        assert not bad, f"{path.relative_to(PROJECT)} links {bad}: RELATIONSHIP's family terms point both ways"


if __name__ == "__main__":
    test_no_link_to_a_relationship_term_whose_direction_its_vocabulary_does_not_settle()
    print("ok")
    sys.exit(0)
