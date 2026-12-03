#!/usr/bin/env python3
"""A rulebook with nothing derived has nothing to grade: its run is skipped by name, never failed and never passed.

The harness grades every (record x derived field) pair of the answer keys. rulebook-examples/effortless-rulebooks
has only stored fields, so there are no such pairs: every substrate was "graded" on 0 of 0, scored 0.0, and the
run was recorded as a failing one (effortless-postgres 0.0, the worst score in the corpus, finding cr-27-06). Since
2026-12-01 a run that is not green fails, so that project could never be green, for a reason that is no failure.

Now the harness says so before it runs anything (exit 3), scripts/run-conformance.py records no run ("a run that
graded nothing is not evidence") and says nothing_to_grade in its summary, and the corpus runner marks the
conformance phase skipped, with the outcome nothing-to-grade: a skip, not a silent pass.

    python3 scripts/tests/test_nothing_to_grade.py        (or pytest)
"""
import contextlib
import importlib.util
import io
import json
import os
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "orchestration"))


def load(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


STORED_ONLY = {
    "Dependencies": {"schema": [{"name": "DependencyId", "type": "raw", "datatype": "string"}, {"name": "Version", "type": "raw", "datatype": "string"}],
                     "data": [{"DependencyId": "python", "Version": "3.13"}]},
    # __meta__ is never graded, so its calculated Name does not count.
    "__meta__": {"schema": [{"name": "MetaKey", "type": "raw", "datatype": "string"}, {"name": "Name", "type": "calculated", "datatype": "string", "formula": "={{MetaKey}}"}],
                 "data": [{"MetaKey": "tagline", "Name": "tagline"}]},
}
WITH_A_RULE = {**STORED_ONLY, "Orders": {"schema": [{"name": "OrderId", "type": "raw", "datatype": "string"}, {"name": "Total", "type": "calculated", "datatype": "number", "formula": "={{Net}} * 2"}],
                                         "data": [{"OrderId": "o1", "Total": 4}]}}


class NothingToGrade(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        os.environ["ERB_DOMAIN"] = "acme-llc"
        cls.to = load("test_orchestrator_nothing", REPO / "orchestration" / "test-orchestrator.py")
        cls.run_conformance = load("run_conformance_nothing", REPO / "scripts" / "run-conformance.py")
        cls.run_corpus = load("run_corpus_nothing", REPO / "scripts" / "run-corpus.py")

    def test_the_harness_counts_the_derived_fields_it_would_grade(self):
        self.assertEqual(self.to.derived_fields_to_grade(STORED_ONLY), [])
        self.assertEqual(self.to.derived_fields_to_grade(WITH_A_RULE), ["Orders.Total"])

    def test_the_harness_stops_before_running_a_substrate_and_says_why(self):
        to = self.to
        ran = []
        saved = (to.load_rulebook, to.generate_all_answer_keys, to.generate_all_blank_tests, to.run_and_grade_all_substrates)
        to.load_rulebook = lambda: STORED_ONLY
        to.generate_all_answer_keys = lambda rulebook: ran.append("keys") or {}
        to.generate_all_blank_tests = lambda keys, rulebook: ran.append("blank tests")
        to.run_and_grade_all_substrates = lambda keys, rulebook: ran.append("substrates") or {}
        out = io.StringIO()
        try:
            with contextlib.redirect_stdout(out), self.assertRaises(SystemExit) as stopped:
                to.main()
        finally:
            to.load_rulebook, to.generate_all_answer_keys, to.generate_all_blank_tests, to.run_and_grade_all_substrates = saved
        self.assertEqual(stopped.exception.code, to.EXIT_NOTHING_TO_GRADE)
        self.assertEqual(to.EXIT_NOTHING_TO_GRADE, 3)
        self.assertNotIn("substrates", ran, "a substrate was run though there is nothing to grade it on")
        self.assertIn("NOTHING TO GRADE", out.getvalue())

    def run_main(self, harness_result, argv):
        """run-conformance's own main with the harness and the rulebook write stood in for."""
        rc = self.run_conformance
        recorded = []
        saved = (rc.run_harness, rc.record_rows, sys.argv)
        rc.run_harness = lambda slug, domain_dir, allow: harness_result
        rc.record_rows = lambda path, run_row, rows: recorded.append(run_row)
        sys.argv = ["run-conformance.py", *argv]
        out, code = io.StringIO(), 0
        try:
            with contextlib.redirect_stdout(out):
                rc.main()
        except SystemExit as e:
            code = e.code or 0
        finally:
            rc.run_harness, rc.record_rows, sys.argv = saved
        lines = [line for line in out.getvalue().splitlines() if line.strip()]
        return code, json.loads(lines[-1]), recorded

    def test_run_conformance_records_no_run_and_says_nothing_to_grade(self):
        rc = self.run_conformance
        self.assertEqual(rc.EXIT_NOTHING_TO_GRADE, self.to.EXIT_NOTHING_TO_GRADE)
        code, summary, recorded = self.run_main(rc.NOTHING_TO_GRADE, ["effortless-rulebooks", "--skip-build"])
        self.assertEqual(code, 0, "nothing to grade is not a failed run")
        self.assertEqual(recorded, [], "a run that graded nothing is not evidence, and is not recorded")
        self.assertEqual([summary["nothing_to_grade"], summary["substrates"], summary["run_id"]], [True, 0, None])

    def test_the_harness_exit_code_is_what_run_conformance_reads(self):
        rc = self.run_conformance

        class Finished:
            returncode = 3

        saved = rc.subprocess.run
        rc.subprocess.run = lambda *args, **kwargs: Finished()
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertIs(rc.run_harness("effortless-rulebooks", REPO / "rulebook-examples" / "effortless-rulebooks", False), rc.NOTHING_TO_GRADE)
        finally:
            rc.subprocess.run = saved

    def test_the_corpus_marks_the_phase_skipped_with_its_reason(self):
        self.assertEqual(self.run_corpus.conformance_verdict({"nothing_to_grade": True, "substrates": 0, "substrates_passed": 0}),
                         ("skipped", "nothing-to-grade", None))
        # The other verdicts are what they were.
        self.assertEqual(self.run_corpus.conformance_verdict({"no_substrates": True}), ("skipped", "no-substrates", None))
        self.assertEqual(self.run_corpus.conformance_verdict({"substrates": 5, "substrates_passed": 5}), ("pass", "all-substrates-passed", None))
        self.assertEqual(self.run_corpus.conformance_verdict({"substrates": 5, "substrates_passed": 4}),
                         ("fail", "substrate-mismatch", "1 of 5 substrates did not score 100"))
        self.assertEqual(self.run_corpus.conformance_verdict({"substrates": 0, "substrates_passed": 0}),
                         ("fail", "harness-error", "the harness graded zero substrates"))

    def test_a_project_whose_steps_name_no_graded_tool_has_no_substrates(self):
        # turek-hitchens builds documentation, an explainer and an editor, and nothing that computes. Since a
        # step is graded as the tool it names (2026-12-02) such a project declares no substrate at all, and the
        # harness raised "no enabled ProjectTranspilers" where it used to find none on disk and run nothing.
        # None is the answer: the corpus then records the skip its suite declares (ExpectedSubstrateCount 0).
        to = self.to
        import shared
        saved = shared.get_active_project_substrates
        shared.get_active_project_substrates = lambda domain=None: []
        try:
            with contextlib.redirect_stdout(io.StringIO()):
                self.assertEqual(to.get_substrates(), [])
        finally:
            shared.get_active_project_substrates = saved

    def test_run_conformance_reports_no_substrates_when_the_harness_graded_none(self):
        import tempfile
        rc = self.run_conformance
        with tempfile.TemporaryDirectory() as tmp:
            empty = Path(tmp) / "_substrate_results.json"
            empty.write_text("{}")
            code, summary, recorded = self.run_main(empty, ["turek-hitchens", "--skip-build", "--allow-no-substrates"])
            self.assertEqual([code, summary.get("no_substrates"), recorded], [0, True, []])
            # A suite that declares substrates and graded none is still an error.
            code, _, _ = self.run_main_raw(empty, ["turek-hitchens", "--skip-build"])
            self.assertNotEqual(code, 0)

    def run_main_raw(self, harness_result, argv):
        rc = self.run_conformance
        saved = (rc.run_harness, rc.record_rows, sys.argv)
        rc.run_harness = lambda slug, domain_dir, allow: harness_result
        rc.record_rows = lambda path, run_row, rows: None
        sys.argv = ["run-conformance.py", *argv]
        out, code = io.StringIO(), 0
        try:
            with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
                rc.main()
        except SystemExit as e:
            code = e.code or 0
        finally:
            rc.run_harness, rc.record_rows, sys.argv = saved
        return code, out.getvalue(), None

    def test_a_suite_declares_that_it_grades_nothing_however_the_number_is_written(self):
        # The registry's ExpectedSubstrateCount reaches the runner as the rulebook writes it, and the root build
        # had written 0 as the text "0": `("0" or 0) == 0` is False, so a suite that declares it grades nothing
        # was treated as one that should, and its run was an error (turek-hitchens, 2026-12-02).
        expects = self.run_corpus.declares_no_substrates
        self.assertTrue(expects({"ExpectedSubstrateCount": "0"}))
        self.assertTrue(expects({"ExpectedSubstrateCount": 0}))
        self.assertTrue(expects({"ExpectedSubstrateCount": None}))
        self.assertTrue(expects({}))
        self.assertFalse(expects({"ExpectedSubstrateCount": "3"}))
        self.assertFalse(expects({"ExpectedSubstrateCount": 3}))

    def test_the_example_that_has_only_stored_fields_is_such_a_rulebook(self):
        # The project this was found on. When it gains a derived field this test is to be changed, not the harness.
        rulebook = json.loads((REPO / "rulebook-examples" / "effortless-rulebooks" / "effortless-rulebook" / "effortless-rulebooks-rulebook.json").read_text(encoding="utf-8"))
        self.assertEqual(self.to.derived_fields_to_grade(rulebook), [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
