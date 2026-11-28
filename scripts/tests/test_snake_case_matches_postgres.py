#!/usr/bin/env python3
"""The harness names a column the way rulebook-to-postgres names it.

The answer keys and every primary-key lookup use orchestration/shared.to_snake_case. It put an
underscore between ANY character and a capitalised word, while rulebook-to-postgres (ToSnakeCase in
FormulaTranslator.cs) only splits after an ASCII letter or digit. So for guessing-game, whose names are
Chinese, the harness asked Postgres for "形状_id" and the view has "形状id": the effortless-postgres test
stopped on "column 形状_id does not exist" and the project was never graded (2026-11-27).

    python3 scripts/tests/test_snake_case_matches_postgres.py        (or pytest)
"""
import importlib.util
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "orchestration"))

import shared  # noqa: E402
import formula_parser  # noqa: E402

def load(name, path):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


generate_report = load("generate_report", REPO / "orchestration" / "generate-report.py")
# The keygen's adopter: it matched no row of guessing-game ("row missing expected PK column '形状_id'")
# and so adopted nothing, while saying "up to date".
adopter = load("adopter", REPO / "execution-substrates" / "postgres-calculated-to-rulebook"
               / "inject-into-postgres-calculated-to-rulebook.py")

CASES = {
    "形状Id": "形状id",          # guessing-game: no ASCII letter before Id, Postgres does not split
    "边Id": "边id",
    "UserAccounts": "user_accounts",
    "Bio_HockettScore": "bio_hockett_score",
    "HTTPServer": "http_server",
    "HasLinearDecodingPressure": "has_linear_decoding_pressure",
    "Name": "name",
    "Field2Value": "field2_value",
}


class SnakeCaseIsPostgres(unittest.TestCase):
    def check(self, fn):
        for name, want in CASES.items():
            with self.subTest(name=name):
                self.assertEqual(fn(name), want)

    def test_shared(self):
        self.check(shared.to_snake_case)

    def test_formula_parser(self):
        self.check(formula_parser.to_snake_case)

    def test_generate_report(self):
        self.check(generate_report.to_snake_case)

    def test_keygen_adopter(self):
        self.check(adopter.snake)


if __name__ == "__main__":
    unittest.main()
