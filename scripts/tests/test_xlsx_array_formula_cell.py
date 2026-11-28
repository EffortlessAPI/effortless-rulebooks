#!/usr/bin/env python3
"""A cell holding an array formula never breaks the xlsx test's answers file.

rulebook-to-xlsx writes some aggregations as array formulas (customer-crm's LargeOrderCount:
{=SUMIFS(Orders!J2:J11*0+1, ...)}), which openpyxl reads as an ArrayFormula object, not a string. The
xlsx test copied that object into the answers, json.dump stopped half way ("Object of type ArrayFormula
is not JSON serializable"), and the half-written customers.json was graded as invalid JSON, so the whole
project went ungraded (2026-11-27). An array formula is now read as its formula, and the answers file is
written whole or not at all.

    python3 scripts/tests/test_xlsx_array_formula_cell.py        (or pytest)
"""
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

from openpyxl import Workbook
from openpyxl.worksheet.formula import ArrayFormula

REPO = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("xlsx_take_test", REPO / "execution-substrates" / "xlsx" / "take-test.py")
take_test = importlib.util.module_from_spec(spec)
spec.loader.exec_module(take_test)


class ArrayFormulaCell(unittest.TestCase):
    def test_the_answers_file_stays_valid_json(self):
        with tempfile.TemporaryDirectory() as d:
            wb = Workbook()
            ws = wb.active
            ws.title = "Widgets"
            ws.append(["WidgetsId", "Price", "Doubled", "Big"])
            ws.append(["w1", 3, "=B2*2", None])
            ws["D2"] = ArrayFormula("D2:D2", "=B2*0+1")
            xlsx = Path(d) / "rulebook.xlsx"
            wb.save(xlsx)
            answers = Path(d) / "widgets.json"
            answers.write_text(json.dumps([{"widgets_id": "w1", "price": 3, "doubled": None, "big": None}]))

            take_test.fill_null_fields_from_xlsx(str(xlsx), str(answers))

            row = json.loads(answers.read_text())[0]   # raises on a half-written file
            self.assertEqual(row["price"], 3)
            self.assertNotIsInstance(row["big"], ArrayFormula)


if __name__ == "__main__":
    unittest.main()
