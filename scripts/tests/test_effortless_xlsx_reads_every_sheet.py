#!/usr/bin/env python3
"""The workbook grader finds every table's sheet, whatever capitals its name has.

execution-substrates/effortless-xlsx/take-test.py reads the workbook rulebook-to-xlsx made, one sheet per
table. The harness names a table in snake case (orchestration/shared.py to_snake_case: FAQs is fa_qs), and
the grader looked for its sheet by turning that name back into capitals (fa_qs, Fa_Qs, FaQs) or by ignoring
case. Neither finds FAQs. On procedural-knowledge-ontology the sheet was "skipped", and every value of the
table was then graded as missing (2026-12-01: 8 of the 252 values the workbook was marked wrong on).

A sheet is the table whose snake-case name it has: one rule, the harness's own.

    python3 scripts/tests/test_effortless_xlsx_reads_every_sheet.py        (or pytest)
"""
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

import openpyxl

REPO = Path(__file__).resolve().parents[2]
TAKE_TEST = REPO / "execution-substrates" / "effortless-xlsx" / "take-test.py"
sys.path.insert(0, str(REPO / "orchestration"))
from shared import to_snake_case  # noqa: E402

# Table names as rulebooks have them: capitals in a row, a plural after capitals, and one that is not ASCII.
TABLES = {
    "FAQs": ("FAQId", [("faq-1", 3), ("faq-2", 0)]),
    "APIEndpoints": ("APIEndpointId", [("ep-1", 1)]),
    "形状": ("形状Id", [("1", 3), ("2", 4)]),
    "Customers": ("CustomerId", [("c-1", 2)]),
}


class TheWorkbookGraderReadsEverySheet(unittest.TestCase):
    def test_every_table_is_read_from_its_sheet(self):
        with tempfile.TemporaryDirectory() as tmp:
            domain, testing = Path(tmp) / "domain", Path(tmp) / "testing"
            (domain / "effortless-xlsx").mkdir(parents=True)
            # The grader reads the workbook of the project's own rulebook-to-xlsx step (erb_project.graded_steps).
            (domain / "effortless-rulebook").mkdir()
            (domain / "effortless-rulebook" / "domain-rulebook.json").write_text('{"Name": "Domain"}', encoding="utf-8")
            (domain / "effortless.json").write_text(json.dumps({"ProjectTranspilers": [
                {"Name": "rulebooktoxlsx", "RelativePath": "/effortless-xlsx",
                 "CommandLine": "rulebook-to-xlsx -i ../effortless-rulebook/domain-rulebook.json -o rulebook.xlsx"}]}), encoding="utf-8")
            (testing / "blank-tests").mkdir(parents=True)
            (testing / "effortless-xlsx").mkdir()
            workbook = openpyxl.Workbook()
            workbook.remove(workbook.active)
            for table, (key, rows) in TABLES.items():
                sheet = workbook.create_sheet(table)
                sheet.append([key, "ResolutionCount"])
                for row in rows:
                    sheet.append(list(row))
                blank = [{to_snake_case(key): row[0], "resolution_count": None} for row in rows]
                (testing / "blank-tests" / f"{to_snake_case(table)}.json").write_text(json.dumps(blank, ensure_ascii=False), encoding="utf-8")
            workbook.save(domain / "effortless-xlsx" / "rulebook.xlsx")

            env = dict(os.environ, ERB_DOMAIN_DIR=str(domain), ERB_TESTING_DIR=str(testing))
            run = subprocess.run([sys.executable, str(TAKE_TEST)], env=env, capture_output=True, text=True)
            self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
            self.assertNotIn("Skipping", run.stdout, "a table's sheet was not found")
            for table, (key, rows) in TABLES.items():
                answers = testing / "effortless-xlsx" / "test-answers" / f"{to_snake_case(table)}.json"
                self.assertTrue(answers.is_file(), f"no answers for {table} ({answers.name})")
                got = {r[to_snake_case(key)]: r["resolution_count"] for r in json.loads(answers.read_text(encoding="utf-8"))}
                self.assertEqual(got, {str(k): v for k, v in rows}, f"{table}: the values of its sheet")

    def test_the_grader_names_things_as_the_harness_does(self):
        # One rule for a name. The grader had a copy of its own, which split 形状Id into 形状_id.
        source = TAKE_TEST.read_text(encoding="utf-8")
        self.assertNotIn("def to_snake_case", source, "the grader has its own copy of the harness's naming rule")


if __name__ == "__main__":
    unittest.main(verbosity=2)
