#!/usr/bin/env python3
"""The workbook oss-rulebook-to-xlsx writes holds formulas a spreadsheet can compute.

It turned {{Field}} into a cell and left the rest of the rulebook's formula as it was, so two things the
rulebook's dialect allows reached the workbook and every spreadsheet answered #NAME?: a string in single
quotes (star-trek's Episodes.Name, IF({{EpisodeNumber}} < 10, '0', '')) and BLANK() (Ratings.DisplayName).
The test's own evaluator let both through, so the workbook looked right until LibreOffice computed it.

    python3 scripts/tests/test_xlsx_formulas_are_excel.py        (or pytest)
"""
import importlib.util
import json
import shutil
import tempfile
import unittest
from pathlib import Path

from openpyxl import Workbook

REPO = Path(__file__).resolve().parents[2]


def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


inject = load("inject_into_xlsx", REPO / "execution-substrates" / "xlsx" / "inject-into-xlsx.py")
COLUMNS = {"Season": "C", "EpisodeNumber": "G", "Series": "E", "EpisodeName": "H", "SeriesName": "F"}


class FormulasAreExcel(unittest.TestCase):
    def test_a_single_quoted_string_becomes_an_excel_string(self):
        got = inject.convert_formula_to_excel(
            "={{Season}} & \"-Episode-\" & IF({{EpisodeNumber}} < 10, '0', '') & {{EpisodeNumber}}", COLUMNS, 2)
        self.assertEqual(got, '=$C2 & "-Episode-" & IF($G2 < 10, "0", "") & $G2')

    def test_blank_becomes_the_empty_string(self):
        got = inject.convert_formula_to_excel(
            '=IF({{Series}} = BLANK(), "Episode: " & {{EpisodeName}}, "Series: " &{{SeriesName}})', COLUMNS, 3)
        self.assertEqual(got, '=IF($E3 = "", "Episode: " & $H3, "Series: " &$F3)')

    def test_quotes_inside_a_string_are_left_alone(self):
        got = inject.convert_formula_to_excel('="it\'s " & {{Season}} & " BLANK()"', COLUMNS, 2)
        self.assertEqual(got, '="it\'s " & $C2 & " BLANK()"')

    @unittest.skipUnless(shutil.which("soffice") or shutil.which("libreoffice"), "LibreOffice is not installed")
    def test_libreoffice_computes_them(self):
        take_test = load("xlsx_take_test", REPO / "execution-substrates" / "xlsx" / "take-test.py")
        with tempfile.TemporaryDirectory() as d:
            wb = Workbook()
            ws = wb.active
            ws.title = "Episodes"
            ws.append(["EpisodeId", "Season", "EpisodeNumber", "Name"])
            ws.append(["e1", "tos-1", 7, inject.convert_formula_to_excel(
                "={{Season}} & \"-Episode-\" & IF({{EpisodeNumber}} < 10, '0', '') & {{EpisodeNumber}}",
                {"Season": "B", "EpisodeNumber": "C"}, 2)])
            xlsx = Path(d) / "rulebook.xlsx"
            wb.save(xlsx)
            answers = Path(d) / "episodes.json"
            answers.write_text(json.dumps([{"episode_id": "e1", "season": "tos-1", "episode_number": 7, "name": None}]))
            take_test.fill_null_fields_from_xlsx(str(xlsx), str(answers))
            self.assertEqual(json.loads(answers.read_text())[0]["name"], "tos-1-Episode-07")


if __name__ == "__main__":
    unittest.main()
