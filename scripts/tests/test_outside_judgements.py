#!/usr/bin/env python3
"""What HermiT found of a run is a row of the governing rulebook, and the README shows it.

orchestration/outside_judge.py asks HermiT what Postgres concluded and writes testing/outside-judge/hermit.json. Until 2026-12-31 its
counts stopped there: no row held them, so no table of the README could. The owner said yes to the table OutsideJudgements that day:
one row for each run scripts/run-conformance.py records, with the three counts, or WasRun FALSE and the reason.

    python3 scripts/tests/test_outside_judgements.py        (or pytest)
"""
import contextlib
import importlib.util
import io
import json
import os
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
RULEBOOK = REPO / "effortless-rulebook" / "effortless-rulebook.json"
sys.path.insert(0, str(REPO / "orchestration"))


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


run_conformance = load("run_conformance_outside", REPO / "scripts" / "run-conformance.py")
RESULTS = {"effortless-postgres": {"last_run": {"status": "success", "duration_seconds": 1.0, "exit_code": 0, "score": 100.0,
                                                "test_results": {"total_fields_tested": 28, "fields_passed": 28, "fields_failed": 0}}}}
SAID = {"ran": True, "reasoner": "HermiT, through ROBOT", "agreed": 18, "disagreed": 1, "outside": 9}


class TheTable(unittest.TestCase):
    def setUp(self):
        self.rulebook = json.loads(RULEBOOK.read_text(encoding="utf-8"))

    def test_the_governing_rulebook_has_it_with_its_fields(self):
        self.assertTrue("OutsideJudgements" in self.rulebook, "the governing rulebook has no table OutsideJudgements")
        table = self.rulebook["OutsideJudgements"]
        fields = {f["name"]: (f["type"], f["datatype"]) for f in table["schema"]}
        self.assertEqual(fields, {
            "OutsideJudgementId": ("raw", "string"), "Name": ("calculated", "string"), "Run": ("relationship", "string"),
            "Judge": ("raw", "string"), "WasRun": ("raw", "boolean"), "Reason": ("raw", "string"), "ValuesAgreed": ("raw", "integer"),
            "ValuesDisagreed": ("raw", "integer"), "ValuesOutside": ("raw", "integer"), "ValuesJudged": ("calculated", "integer")})
        self.assertNotIn("\n", table["Description"])

    def test_a_run_reaches_its_judgement_and_back(self):
        run = next(f for f in self.rulebook["OutsideJudgements"]["schema"] if f["name"] == "Run")
        back = next(f for f in self.rulebook["ConformanceRuns"]["schema"] if f["name"] == "OutsideJudgements")
        self.assertEqual((run["RelatedTo"], run["InverseField"], run["isReversed"]), ("ConformanceRuns", "OutsideJudgements", False))
        self.assertEqual((back["RelatedTo"], back["InverseField"], back["isReversed"]), ("OutsideJudgements", "Run", True))

    def test_the_schema_module_lists_it(self):
        """ERBTables and ERBFields hold a row for each table and field of this rulebook."""
        self.assertIn("OutsideJudgements", {r["TableName"] for r in self.rulebook["ERBTables"]["data"]})
        listed = {r["ERBFieldId"] for r in self.rulebook["ERBFields"]["data"]}
        wanted = {f"OutsideJudgements.{f['name']}" for f in self.rulebook["OutsideJudgements"]["schema"]} | {"ConformanceRuns.OutsideJudgements"}
        self.assertEqual(wanted - listed, set())


class TheRecordedRows(unittest.TestCase):
    def test_each_row_is_of_a_run_and_its_counts_cover_what_postgres_was_graded_on(self):
        rulebook = json.loads(RULEBOOK.read_text(encoding="utf-8"))
        runs = {r["ConformanceRunId"] for r in rulebook["ConformanceRuns"]["data"]}
        graded = {r["Run"]: r["FieldsTested"] for r in rulebook["ConformanceResults"]["data"] if r["SubstrateName"] == "effortless-postgres"}
        rows, wrong = rulebook["OutsideJudgements"]["data"], []
        self.assertGreater(len(rows), 0, "no run has been recorded with what HermiT found of it")
        self.assertEqual(len({r["Run"] for r in rows}), len(rows), "a run has two judgements")
        for r in rows:
            if r["Run"] not in runs:
                wrong.append(f"{r['OutsideJudgementId']}: its run is not recorded")
            elif not r["WasRun"]:
                if not r["Reason"] or any(r[c] is not None for c in ("ValuesAgreed", "ValuesDisagreed", "ValuesOutside")):
                    wrong.append(f"{r['OutsideJudgementId']}: was not run, and gives no reason or gives counts")
            elif r["ValuesAgreed"] + r["ValuesDisagreed"] + r["ValuesOutside"] != graded[r["Run"]]:
                wrong.append(f"{r['OutsideJudgementId']}: the three counts are not the {graded[r['Run']]} values Postgres was graded on")
        self.assertEqual(wrong, [])


class ARunRecordsWhatHermiTFound(unittest.TestCase):
    def row(self, said, results=RESULTS):
        return run_conformance.build_judgement_row("run-x-1", results, said)

    def test_the_three_counts_of_a_judged_run(self):
        self.assertEqual(self.row(SAID), {"OutsideJudgementId": "run-x-1:HermiT", "Run": "run-x-1", "Judge": "HermiT", "WasRun": True, "Reason": None,
                                          "ValuesAgreed": 18, "ValuesDisagreed": 1, "ValuesOutside": 9})

    def test_a_project_hermit_could_not_be_put_to_has_the_reason_and_no_counts(self):
        said = {"ran": False, "reason": "validate-profile did not finish within 300 seconds"}
        self.assertEqual(self.row(said), {"OutsideJudgementId": "run-x-1:HermiT", "Run": "run-x-1", "Judge": "HermiT", "WasRun": False,
                                          "Reason": "validate-profile did not finish within 300 seconds",
                                          "ValuesAgreed": None, "ValuesDisagreed": None, "ValuesOutside": None})

    def test_a_run_without_postgres_says_so(self):
        row = self.row(None, {"effortless-xlsx": RESULTS["effortless-postgres"]})
        self.assertEqual((row["WasRun"], "effortless-postgres" in row["Reason"]), (False, True))

    def test_an_answer_left_by_an_earlier_run_is_never_recorded_as_this_ones(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "testing" / "outside-judge" / "hermit.json"
            path.parent.mkdir(parents=True)
            path.write_text(json.dumps(SAID))
            before = run_conformance.judgement_stamp(Path(tmp))
            self.assertEqual(run_conformance.judgement_of_this_run(Path(tmp), before)["ran"], False)
            os.utime(path, ns=(before + 5, before + 5))
            self.assertEqual(run_conformance.judgement_of_this_run(Path(tmp), before), SAID)

    def test_main_records_one_row_for_a_project_with_several_engines(self):
        recorded = []
        two = {**RESULTS, "effortless-python": RESULTS["effortless-postgres"]}
        with tempfile.TemporaryDirectory() as tmp:
            domain = Path(tmp) / "acme-llc"
            (domain / "testing" / "outside-judge").mkdir(parents=True)
            results_path = domain / "testing" / "_substrate_results.json"

            def harness(slug, domain_dir, allow):
                results_path.write_text(json.dumps(two))
                (domain / "testing" / "outside-judge" / "hermit.json").write_text(json.dumps(SAID))
                return results_path
            stand_ins = {"find_domain_dir": lambda slug: domain, "run_harness": harness, "record_rows": lambda *rows: recorded.append(rows),
                         "run_report_generator": lambda slug, d: domain / "report.html", "print_curated_report_list": lambda d, r: None}
            saved, argv = {k: getattr(run_conformance, k) for k in stand_ins}, sys.argv
            try:
                for k, v in stand_ins.items():
                    setattr(run_conformance, k, v)
                sys.argv = ["run-conformance.py", "acme-llc", "--skip-build"]
                with contextlib.redirect_stdout(io.StringIO()):
                    run_conformance.main()
            finally:
                sys.argv = argv
                for k, v in saved.items():
                    setattr(run_conformance, k, v)
        (_, run_row, _, judgement), = recorded
        self.assertEqual((judgement["Run"], judgement["WasRun"], judgement["ValuesAgreed"]), (run_row["ConformanceRunId"], True, 18))


class AJudgeThatBreaksDoesNotFailTheRun(unittest.TestCase):
    def test_an_error_nobody_foresaw_is_recorded_as_not_run_with_what_it_was(self):
        """The run's grades are made by then. A broken judge must not lose them, and must not pass for agreement."""
        import outside_judge
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "effortless-postgres" / "test-answers").mkdir(parents=True)
            saved = outside_judge.judge
            outside_judge.judge = lambda *a, **k: (_ for _ in ()).throw(RuntimeError("the ROBOT image could not be pulled"))
            try:
                with contextlib.redirect_stderr(io.StringIO()) as err:
                    said = outside_judge.judge_project("x", {}, tmp, "coerce")
            finally:
                outside_judge.judge = saved
            self.assertEqual(said["ran"], False)
            self.assertIn("RuntimeError: the ROBOT image could not be pulled", said["reason"])
            self.assertIn("Traceback", err.getvalue())
            self.assertEqual(json.loads(outside_judge.report_path(tmp).read_text()), said)


class TheReadmeShowsIt(unittest.TestCase):
    def setUp(self):
        self.readme = load("readme_results_outside", REPO / "scripts" / "readme-results.py")
        self.block = self.readme.block()
        self.rulebook = json.loads(RULEBOOK.read_text(encoding="utf-8"))

    def test_each_project_judged_in_its_latest_run_has_its_counts_in_its_row(self):
        latest = {}
        for r in self.rulebook["ConformanceRuns"]["data"]:
            if r["Domain"] not in latest or r["RanOn"] > latest[r["Domain"]]["RanOn"]:
                latest[r["Domain"]] = r
        folder = {d["DomainId"]: d["RelativePath"] for d in self.rulebook["RulebookDomains"]["data"]}
        by_run = {j["Run"]: j for j in self.rulebook["OutsideJudgements"]["data"]}
        rows = [line for line in self.block.splitlines() if line.startswith("| [")]
        seen = 0
        for domain, run in latest.items():
            j = by_run.get(run["ConformanceRunId"])
            if j and j["WasRun"]:
                line = next(line for line in rows if f"]({folder[domain]})" in line)
                a, d = j["ValuesAgreed"], j["ValuesDisagreed"]
                self.assertIn(f"| {a + d:,} | {a:,} | {d:,} |", line)
                seen += 1
        self.assertGreater(seen, 0)


if __name__ == "__main__":
    unittest.main()
