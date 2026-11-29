#!/usr/bin/env python3
"""The xlsx test reads the workbook's formulas as a spreadsheet computes them.

rulebook-to-xlsx writes a workbook with formulas and no computed values, and the xlsx test worked them out
with a small evaluator of its own, which has no LEFT and other functions: customer-fullname's
Initials (=LEFT($B2, 1) & LEFT($C2, 1)) came out empty and counted as the workbook's failure. With
LibreOffice on the machine (owner's yes, 2026-11-29) the workbook is recalculated by it, on a copy, and its
values are what is graded. The project's own workbook is never written.

    python3 scripts/tests/test_xlsx_recalculated_by_libreoffice.py        (or pytest)
"""
import hashlib
import importlib.util
import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

from openpyxl import Workbook

REPO = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("xlsx_take_test", REPO / "execution-substrates" / "xlsx" / "take-test.py")
take_test = importlib.util.module_from_spec(spec)
spec.loader.exec_module(take_test)
sys.path.insert(0, str(REPO / "orchestration"))


def soffice():
    return shutil.which("soffice") or shutil.which("libreoffice")


@unittest.skipUnless(soffice(), "LibreOffice is not installed")
class RecalculatedByLibreOffice(unittest.TestCase):
    def test_left_is_computed_and_the_workbook_is_not_written(self):
        with tempfile.TemporaryDirectory() as d:
            wb = Workbook()
            ws = wb.active
            ws.title = "Customers"
            ws.append(["CustomerId", "FirstName", "LastName", "Initials"])
            ws.append(["c1", "Jane", "Smith", '=LEFT($B2, 1) & LEFT($C2, 1)'])
            xlsx = Path(d) / "rulebook.xlsx"
            wb.save(xlsx)
            before = hashlib.sha256(xlsx.read_bytes()).hexdigest()
            answers = Path(d) / "customers.json"
            answers.write_text(json.dumps([{"customer_id": "c1", "first_name": "Jane", "last_name": "Smith",
                                            "initials": None}]))

            take_test.fill_null_fields_from_xlsx(str(xlsx), str(answers))

            self.assertEqual(json.loads(answers.read_text())[0]["initials"], "JS")
            self.assertEqual(hashlib.sha256(xlsx.read_bytes()).hexdigest(), before)

    def test_a_date_a_formula_returns_is_written_as_the_rulebook_writes_dates(self):
        # LibreOffice gives a date back as a datetime; json could not write it, and customer-crm's
        # payments went ungraded ("Object of type datetime is not JSON serializable").
        import datetime
        with tempfile.TemporaryDirectory() as d:
            wb = Workbook()
            ws = wb.active
            ws.title = "Payments"
            ws.append(["PaymentId", "PaidOn", "OrderDate"])
            ws.append(["p1", datetime.datetime(2026, 1, 16), "=B2-1"])
            ws["C2"].number_format = "yyyy-mm-dd"   # rulebook-to-xlsx formats a date column as a date
            xlsx = Path(d) / "rulebook.xlsx"
            wb.save(xlsx)
            answers = Path(d) / "payments.json"
            answers.write_text(json.dumps([{"payment_id": "p1", "paid_on": "2026-01-16", "order_date": None}]))

            take_test.fill_null_fields_from_xlsx(str(xlsx), str(answers))

            self.assertEqual(json.loads(answers.read_text())[0]["order_date"], "2026-01-15")

    def test_the_recalculated_copy_has_every_value(self):
        from shared import recalculated_workbook
        with tempfile.TemporaryDirectory() as d:
            wb = Workbook()
            wb.active.append(["A", "B"])
            wb.active.append([2, "=A2*21"])
            xlsx = Path(d) / "book.xlsx"
            wb.save(xlsx)
            copy = recalculated_workbook(xlsx, Path(d) / "out")
            from openpyxl import load_workbook
            self.assertNotEqual(copy, xlsx)
            self.assertEqual(load_workbook(copy, data_only=True).active["B2"].value, 42)


if __name__ == "__main__":
    unittest.main()
