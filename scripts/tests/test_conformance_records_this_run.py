#!/usr/bin/env python3
"""A conformance result says what THIS run found, never what an earlier run found.

scripts/run-conformance.py records one ConformanceResults row per substrate from the harness's
testing/_substrate_results.json. That file keeps two records per substrate: last_run (the run just made)
and last_successful_run (the last run that scored 100, kept so a later failure does not lose it).

Until 2026-12-01 the row took its Status, Score and field counts from last_successful_run whenever there
was one. So a substrate that had ever been green was recorded green for ever: on 2026-12-01 the
talismans-southpark-ontology run graded effortless-typescript at 38,340 of 56,426 (its regenerate step had
failed), and the row said success, 100, 31,456 fields, which were the numbers of a run five days earlier.
The summary line said 5 of 5 substrates passed. A regression in a substrate that once passed could never
have shown in ConformanceResults, in the corpus rows made from it, or in a project's CorpusTestState.

The row is the run's own: status, score, duration and counts from last_run. The harness now writes the
run's counts into last_run; a results file from before that has them only in last_successful_run, which is
this run's record exactly when this run succeeded at 100, and otherwise the counts are not known (null),
never borrowed.

    python3 scripts/tests/test_conformance_records_this_run.py        (or pytest)
"""
import importlib.util
import os
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]


def load(name: str, path: Path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


run_conformance = load("run_conformance_under_test", REPO / "scripts" / "run-conformance.py")

GREEN = {"total_fields_tested": 56426, "fields_passed": 56426, "fields_failed": 0, "score": 100.0}
# What the harness wrote on 2026-12-01 for the substrate whose regenerate step failed (shape and numbers as recorded).
FAILED_AFTER_GREEN = {
    "last_run": {"status": "failure", "duration_seconds": 2.2, "exit_code": 1, "score": 67.94739999999999, "error_message": "Script failed: "},
    "last_successful_run": {"duration_seconds": 1.0, "status": "success",
                            "test_results": {"total_fields_tested": 31456, "fields_passed": 31456, "fields_failed": 0, "score": 100.0}},
}


def row(results: dict, substrate: str) -> dict:
    _, rows = run_conformance.build_rows("domain-x", "x", results, "2026-12-01T21:14:26")
    return next(r for r in rows if r["SubstrateName"] == substrate)


class TheRowIsThisRuns(unittest.TestCase):
    def test_a_run_that_failed_is_recorded_as_failed_whatever_an_earlier_run_scored(self):
        r = row({"effortless-typescript": FAILED_AFTER_GREEN}, "effortless-typescript")
        self.assertEqual(r["Status"], "failure")
        self.assertAlmostEqual(r["Score"], 67.9474, places=3)
        self.assertEqual(r["DurationSeconds"], 2.2)
        # The earlier run's counts are not this run's: not known, never borrowed.
        self.assertEqual([r["FieldsTested"], r["FieldsPassed"], r["FieldsFailed"]], [None, None, None])

    def test_a_run_that_scored_less_than_before_is_recorded_at_its_own_score(self):
        results = {"python": {"last_run": {"status": "success", "duration_seconds": 3.0, "exit_code": 0, "score": 73.0,
                                           "test_results": {"total_fields_tested": 100, "fields_passed": 73, "fields_failed": 27, "score": 73.0}},
                              "last_successful_run": {"duration_seconds": 1.0, "status": "success", "test_results": GREEN}}}
        r = row(results, "python")
        self.assertEqual([r["Status"], r["Score"], r["FieldsTested"], r["FieldsPassed"], r["FieldsFailed"]], ["success", 73.0, 100, 73, 27])

    def test_a_green_run_is_recorded_green_with_its_counts(self):
        with_counts = {"last_run": {"status": "success", "duration_seconds": 4.0, "exit_code": 0, "score": 100.0, "test_results": GREEN},
                       "last_successful_run": {"duration_seconds": 4.0, "status": "success", "test_results": GREEN}}
        before_the_harness_wrote_them = {"last_run": {"status": "success", "duration_seconds": 4.0, "exit_code": 0, "score": 100.0},
                                         "last_successful_run": {"duration_seconds": 4.0, "status": "success", "test_results": GREEN}}
        for results in (with_counts, before_the_harness_wrote_them):
            r = row({"effortless-postgres": results}, "effortless-postgres")
            self.assertEqual([r["Status"], r["Score"], r["FieldsTested"], r["FieldsPassed"], r["FieldsFailed"], r["DurationSeconds"]],
                             ["success", 100.0, 56426, 56426, 0, 4.0])

    def test_a_substrate_that_never_passed_keeps_its_own_record(self):
        r = row({"cobol": {"last_run": {"status": "failure", "duration_seconds": 9.0, "exit_code": 1, "score": 12.5}, "last_successful_run": None}}, "cobol")
        self.assertEqual([r["Status"], r["Score"], r["FieldsTested"]], ["failure", 12.5, None])


class TheHarnessWritesTheRunsCounts(unittest.TestCase):
    """orchestration/test-orchestrator.py: last_run carries the counts of the run it records, passed or not."""

    def setUp(self):
        self.saved = os.environ.get("ERB_DOMAIN")
        os.environ["ERB_DOMAIN"] = "acme-llc"
        self.to = load("test_orchestrator_run_record", REPO / "orchestration" / "test-orchestrator.py")
        self.central = {}
        self.to.load_central_results = lambda: self.central
        self.to.save_central_results = lambda results: self.central.update(results)

    def tearDown(self):
        if self.saved is None:
            os.environ.pop("ERB_DOMAIN", None)
        else:
            os.environ["ERB_DOMAIN"] = self.saved

    def test_a_failed_run_after_a_green_one_keeps_both_records_apart(self):
        green = {"total_fields_tested": 31456, "fields_passed": 31456, "fields_failed": 0, "elapsed_seconds": 1.0}
        self.to.update_run_metadata("effortless-typescript", green, success=True)
        failed = {"total_fields_tested": 56426, "fields_passed": 38340, "fields_failed": 18086, "elapsed_seconds": 2.2}
        self.to.update_run_metadata("effortless-typescript", failed, success=False, error_msg="Script failed: ")
        record = self.central["effortless-typescript"]
        self.assertEqual(record["last_run"]["status"], "failure")
        self.assertEqual(record["last_run"]["test_results"],
                         {"total_fields_tested": 56426, "fields_passed": 38340, "fields_failed": 18086, "score": 38340 / 56426 * 100})
        self.assertEqual(record["last_successful_run"]["test_results"]["total_fields_tested"], 31456, "the last green run is still on record")
        # And the row made from it is the failed run's.
        r = row(self.central, "effortless-typescript")
        self.assertEqual([r["Status"], r["FieldsTested"], r["FieldsPassed"], r["FieldsFailed"]], ["failure", 56426, 38340, 18086])

    def test_a_substrate_whose_script_failed_before_grading_is_recorded_as_failed(self):
        # Its last run was green, and is on record. This run its regenerate step fails: the script never reaches
        # grade-and-record.py, so nothing but the harness's own loop can say what happened.
        self.to.update_run_metadata("effortless-typescript", {"total_fields_tested": 31456, "fields_passed": 31456, "fields_failed": 0, "elapsed_seconds": 1.0}, success=True)
        self.to.get_substrates = lambda: ["effortless-typescript"]
        self.to.prepare_substrate_for_test = lambda substrate: 21
        self.to.run_substrate_test = lambda substrate: (False, "Script failed: ERROR: the tool answered with no files", 2.2, False)
        self.to.grade_substrate = lambda substrate, keys, rulebook: {"substrate": substrate, "entities": {}, "total_fields_tested": 56426, "fields_passed": 38340, "fields_failed": 18086}
        self.to.generate_substrate_report = lambda *args: None
        self.to.print_substrate_test_summary = lambda *args: None
        self.to.prune_stale_central_results = lambda substrates: None
        self.to.run_and_grade_all_substrates({}, {})
        record = self.central["effortless-typescript"]
        self.assertEqual([record["last_run"]["status"], record["last_run"]["error_message"]], ["failure", "Script failed: ERROR: the tool answered with no files"])
        r = row(self.central, "effortless-typescript")
        self.assertEqual([r["Status"], round(r["Score"], 1), r["FieldsTested"], r["FieldsPassed"], r["FieldsFailed"]], ["failure", 67.9, 56426, 38340, 18086])


class ARunThatIsNotGreenFails(unittest.TestCase):
    """Owner, 2026-12-01: "change the logic so that it fails the tests if they don't pass." Until then the harness
    ended with DONE and exit code 0 whatever the grades were, and so did scripts/run-conformance.py: a caller
    had to read the summary to learn a run had not passed. Now a run that graded and is not green exits 2,
    AFTER it is recorded; 1 stays "the run could not be made"; the corpus runner and the explorer take 2 as a
    result that names the substrates, not as a crash."""

    GREEN_RUN = {"effortless-postgres": {"last_run": {"status": "success", "duration_seconds": 4.0, "exit_code": 0, "score": 100.0, "test_results": GREEN},
                                         "last_successful_run": {"duration_seconds": 4.0, "status": "success", "test_results": GREEN}}}

    def run_main(self, results: dict):
        """run-conformance's own main, with the harness, the rulebook write and the report stood in for."""
        import contextlib, io, json, sys, tempfile
        recorded = []
        with tempfile.TemporaryDirectory() as tmp:
            results_path = Path(tmp) / "_substrate_results.json"
            results_path.write_text(json.dumps(results))
            saved = (run_conformance.run_harness, run_conformance.record_rows, run_conformance.run_report_generator,
                     run_conformance.print_curated_report_list, sys.argv)
            run_conformance.run_harness = lambda slug, domain_dir, allow: results_path
            run_conformance.record_rows = lambda path, run_row, rows, judgement: recorded.append((run_row, rows))
            run_conformance.run_report_generator = lambda slug, domain_dir: Path(tmp) / "report.html"
            run_conformance.print_curated_report_list = lambda domain_dir, report: None
            sys.argv = ["run-conformance.py", "acme-llc", "--skip-build"]
            out = io.StringIO()
            code = 0
            try:
                with contextlib.redirect_stdout(out):
                    run_conformance.main()
            except SystemExit as e:
                code = e.code
            finally:
                (run_conformance.run_harness, run_conformance.record_rows, run_conformance.run_report_generator,
                 run_conformance.print_curated_report_list, sys.argv) = saved
        lines = [line for line in out.getvalue().splitlines() if line.strip()]
        return code, json.loads(lines[-1]), recorded, lines

    def test_a_green_run_exits_0(self):
        code, summary, recorded, _ = self.run_main(self.GREEN_RUN)
        self.assertEqual(code, 0)
        self.assertEqual([summary["substrates"], summary["substrates_passed"], summary["not_green"]], [1, 1, []])
        self.assertEqual(len(recorded), 1)

    def test_a_run_with_a_substrate_that_did_not_pass_is_recorded_and_then_fails(self):
        code, summary, recorded, lines = self.run_main({**self.GREEN_RUN, "effortless-typescript": FAILED_AFTER_GREEN})
        self.assertEqual(code, 2)
        self.assertEqual(len(recorded), 1, "the run is recorded before it fails")
        self.assertEqual([summary["substrates"], summary["substrates_passed"]], [2, 1])
        self.assertEqual(summary["not_green"], ["effortless-typescript (failure, 67.9)"])
        self.assertTrue(any(line.startswith("[run-conformance] NOT GREEN: 1 of 2 substrates did not score 100") for line in lines))

    def test_the_harness_names_the_substrates_that_did_not_pass(self):
        os.environ["ERB_DOMAIN"] = "acme-llc"
        to = load("test_orchestrator_exit", REPO / "orchestration" / "test-orchestrator.py")
        self.assertEqual(to.EXIT_NOT_GREEN, run_conformance.EXIT_NOT_GREEN)
        grades = {"python": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0},
                  "golang": {"total_fields_tested": 6, "fields_passed": 4, "fields_failed": 2},
                  "owl": {"total_fields_tested": 6, "fields_passed": 0, "fields_failed": 6, "error": "Script failed: no such tool"},
                  "uml": {"total_fields_tested": 0, "fields_passed": 0, "fields_failed": 0}}
        self.assertEqual(to.not_green_substrates(grades),
                         ["golang: 2 of 6 values differ from the answer key", "owl: Script failed: no such tool", "uml: no value was graded"])
        self.assertEqual(to.not_green_substrates({"python": grades["python"]}), [])

    def test_the_corpus_runner_takes_exit_2_as_a_result_and_anything_else_as_a_run_that_could_not_be_made(self):
        run_corpus = load("run_corpus_under_test", REPO / "scripts" / "run-corpus.py")

        def process(code, lines):
            class Process:
                stdout = iter(line + "\n" for line in lines)
                def wait(self):
                    return code
            return lambda *args, **kwargs: Process()

        saved = run_corpus.subprocess.Popen
        try:
            summary = '{"run_id": "run-x-1", "substrates": 5, "substrates_passed": 4, "not_green": ["owl (success, 99.9)"]}'
            run_corpus.subprocess.Popen = process(2, ["grading...", "[run-conformance] NOT GREEN: 1 of 5", summary])
            self.assertEqual(run_corpus.run_conformance_for("x", lambda line: None)["substrates_passed"], 4)
            run_corpus.subprocess.Popen = process(1, ["test-orchestrator.py exited 1 for ERB_DOMAIN=x."])
            with self.assertRaises(SystemExit):
                run_corpus.run_conformance_for("x", lambda line: None)
            run_corpus.subprocess.Popen = process(2, ["something else exited 2 and printed no summary"])
            with self.assertRaises(SystemExit):
                run_corpus.run_conformance_for("x", lambda line: None)
        finally:
            run_corpus.subprocess.Popen = saved


if __name__ == "__main__":
    unittest.main()
