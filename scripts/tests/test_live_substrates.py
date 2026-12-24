#!/usr/bin/env python3
"""orchestration/live_substrates.py runs a substrate on rows as they are now, and
says when substrates disagree.

An app over a rulebook changes rows; the conformance harness only ever saw the
rows the rulebook stores. These tests take a real project
(rulebook-examples/effortless-open-worlds, whose page a person edits),
change its rows the way the page does, and check that:

  - the generated TypeScript and the generated OWL rules both follow the change
    (a rule switched on produces its conclusions on the live rows);
  - the two agree on every computed cell, by the harness's own compare_values;
  - a wrong answer is reported as a difference, naming the cell;
  - rows for a table the rulebook lacks, or a missing table, are refused.

Run: python3 scripts/tests/test_live_substrates.py
(needs node and npm for the TypeScript substrate, rdflib and pyoxigraph for OWL,
and the project built: effortless-typescript/ and effortless-owl/ present)
"""
import copy
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "orchestration"))
import live_substrates as live  # noqa: E402

PROJECT = ROOT / "rulebook-examples" / "effortless-open-worlds"


def stored_rows(rulebook):
    return {name: [{f: row.get(f) for f in live.stored_fields(table)} for row in table["data"]]
            for name, table in live.tables_of(rulebook).items()}


class LiveSubstrates(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rulebook = live.load_rulebook(PROJECT)
        cls.seed = stored_rows(cls.rulebook)
        # The project's stored world has every rule switched on (2026-12-22); the page's "tick the Inverse
        # rule" is therefore made from a world with every rule off: one stored value changes.
        cls.every_rule_off = copy.deepcopy(cls.seed)
        for rule in cls.every_rule_off["Rules"]:
            rule["IsEnabled"] = False
        cls.inverse_on = copy.deepcopy(cls.every_rule_off)
        for rule in cls.inverse_on["Rules"]:
            if rule["RuleId"] == "inverse":
                rule["IsEnabled"] = True
        cls.answers = {s: live.evaluate(PROJECT, s, cls.inverse_on)["tables"]
                       for s in ("effortless-typescript", "effortless-owl")}

    def conclusions(self, tables):
        return sorted(r["Name"] for r in tables["Statements"] if r["IsConclusion"] in (True, "true"))

    def test_live_rows_are_what_is_computed(self):
        expected = ["Cleo is child of Ms. Carter", "Donny is child of Martin", "Martin is child of Otto", "Rory is child of Ms. Carter"]
        for substrate, tables in self.answers.items():
            self.assertEqual(self.conclusions(tables), expected, substrate)
        for substrate in ("effortless-typescript", "effortless-owl"):
            off = live.evaluate(PROJECT, substrate, self.every_rule_off)["tables"]
            self.assertEqual(self.conclusions(off), [], f"{substrate}: with every rule off nothing is concluded")
        stored = live.evaluate(PROJECT, "effortless-typescript", self.seed)["tables"]
        self.assertGreater(len(self.conclusions(stored)), len(expected), "the stored rows have every rule on")

    def test_substrates_agree_cell_by_cell(self):
        result = live.compare(PROJECT, self.answers)
        self.assertGreater(result["cells"], 10000)
        self.assertEqual(result["missingRows"], [])
        self.assertEqual(result["differing"], [], json.dumps(result["differing"][:5], indent=1))

    def test_a_wrong_answer_is_named(self):
        wrong = copy.deepcopy(self.answers)
        row = next(r for r in wrong["effortless-owl"]["Statements"] if r["StatementId"] == "Martin|isChildOf|Otto")
        row["Holds"] = False
        result = live.compare(PROJECT, wrong)
        self.assertEqual([(d["table"], d["key"], d["field"]) for d in result["differing"]],
                         [("Statements", "Martin|isChildOf|Otto", "Holds")])

    def test_rows_must_match_the_rulebook(self):
        extra = dict(self.seed, Ghosts=[])
        with self.assertRaisesRegex(live.LiveSubstrateError, "does not have.*Ghosts"):
            live.evaluate(PROJECT, "effortless-typescript", extra)
        fewer = {k: v for k, v in self.seed.items() if k != "Rules"}
        with self.assertRaisesRegex(live.LiveSubstrateError, "missing tables.*Rules"):
            live.evaluate(PROJECT, "effortless-typescript", fewer)


NESTED = PROJECT / "world-tables"
NESTED_RULEBOOK = NESTED / "effortless-rulebook.rulebook.json"
PKO = ROOT / "rulebook-examples" / "procedural-knowledge-ontology"


class AProjectInsideAProject(unittest.TestCase):
    """Found 2026-11-27: compare told the harness its project by folder name alone, and the
    harness looked for that name directly under rulebook-examples/ and toy-rulebooks/, so a project
    inside a project could be evaluated but never compared: "Domain 'town-model' not found".
    It is now told the folder. That project's folder is world-tables/ since 2026-12-22 (the build
    writes its rulebook, under a name of its own, with TypeScript and OWL beside it; its build
    parameters are the enclosing project's: --settings)."""

    def test_its_substrates_can_be_compared(self):
        rows = stored_rows(live.load_rulebook(NESTED, NESTED_RULEBOOK))
        answers = {s: live.evaluate(NESTED, s, rows, NESTED_RULEBOOK)["tables"] for s in ("effortless-typescript", "effortless-owl")}
        result = live.compare(NESTED, answers, NESTED_RULEBOOK, PROJECT)
        self.assertGreater(result["cells"], 500)
        self.assertEqual(result["missingRows"], [])
        self.assertEqual(result["differing"], [], json.dumps(result["differing"][:5], indent=1))


class AClosureOnLiveRows(unittest.TestCase):
    """Found 2026-11-27: a rulebook counts the transitive closure of a junction (a closure field with
    an EdgeTable and no EdgeFilterColumn). rulebook-to-owl counts a closure against edge triples that
    are no field's own property, and manifest.json did not name them, so the individuals written from
    live rows carried none: every count over the closure read 0 while everything else agreed. The
    manifest now names each closure's edges and they are written; one it does not name is refused.

    The towns project's own closure (until 2026-12-01 DescendantCount) is gone: its ancestor closure is
    filtered (EdgeFilterColumn), whose edges a rule makes. procedural-knowledge-ontology has the
    unfiltered ones (StepTransitions.LeadsToClosure, ArtifactHandoffs.HandoffClosure), so the individuals
    are written here from its stored rows (no engine runs: its generated OWL files are older than
    2026-12-20 and carry no zone for datetimes, so the manifest is given the zone of the world-tables')."""

    @classmethod
    def setUpClass(cls):
        cls.rulebook = live.load_rulebook(PKO)
        cls.rows = stored_rows(cls.rulebook)
        cls.manifest = json.loads((PKO / "effortless-owl" / "src" / "manifest.json").read_text())
        cls.manifest["now"] = json.loads((NESTED / "effortless-owl" / "src" / "manifest.json").read_text())["now"]

    def test_the_edges_of_every_closure_are_written(self):
        nt = live.individuals_from_rows(self.rulebook, self.rows, self.manifest)
        self.assertGreater(len(self.manifest["closures"]), 1)
        for closure in self.manifest["closures"]:
            edges = len([line for line in nt.splitlines() if f" <{closure['property']}> " in line])
            self.assertEqual(edges, len(self.rows[closure["edgeTable"]]), closure["property"])
            self.assertGreater(edges, 0, closure["property"])

    def test_a_closure_the_manifest_does_not_name_is_refused(self):
        manifest = dict(self.manifest)
        manifest.pop("closures")
        with self.assertRaisesRegex(live.LiveSubstrateError, "does not name the edges of the closure StepTransitions.LeadsToClosure"):
            live.individuals_from_rows(self.rulebook, self.rows, manifest)


if __name__ == "__main__":
    unittest.main(verbosity=2)
