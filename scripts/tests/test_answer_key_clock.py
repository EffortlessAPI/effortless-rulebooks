#!/usr/bin/env python3
"""A rulebook records the instant its stored answers are as of, and the grader pins every engine to it.

A field that reads NOW() or TODAY() has a different right answer every day. The answer key (the rulebook's own
stored values) holds what it was when the values were last computed, and nothing recorded when that was: on
2026-12-01 nakedclaude-v3's Customers.CustomerSinceDays was 266 in the key and 456 in Postgres, and the same
gap was traffic-ticket-contest's whole Postgres shortfall (root finding cr-27-11). Owner, 2026-12-02: record the
instant an answer key was computed at, and have the grader pin every engine to it.

  - The instant is a row of the rulebook's `__meta__` table: MetaKey `answer-key-as-of`, ValueType `string`,
    StringValue an ISO-8601 instant in UTC (orchestration/answer_key_clock.py).
  - orchestration/regenerate-answer-keys.sh, the one sanctioned way to refresh a project's answers, picks the
    instant when it runs, pins its ephemeral database's clock to it before it reads a view, and writes the row.
  - orchestration/test-orchestrator.py reads the row and runs every substrate with FORMULA_NOW set to it and
    the Postgres grader's own connection with erb.now set to it (PGOPTIONS; the project's database is never
    altered). An engine whose clock is fixed when its step is built (the workbook, the OWL rules) is said to be
    pinned only when that step was built with the same instant.
  - A rulebook that reads the clock and records no instant: the run says which fields, once, before it grades.

    python3 scripts/tests/test_answer_key_clock.py        (or pytest)
"""
import contextlib
import importlib.util
import io
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "orchestration"))
sys.path.insert(0, str(REPO / "scripts"))

INSTANT = "2026-05-07T12:00:00Z"
ADMIN = "postgresql://postgres@localhost:5432/postgres"


def rulebook(with_clock: bool = True, row: str | None = None, meta: bool = True) -> dict:
    book = {
        "$schema": "https://example.org/rulebook.json",
        "Name": "Clock Fixture",
        "Invoices": {
            "Description": "Invoices, and how long each is overdue — café.",
            "schema": [
                {"name": "InvoiceId", "datatype": "string", "type": "raw"},
                {"name": "DueDate", "datatype": "date", "type": "raw"},
                {"name": "NowPlaying", "datatype": "string", "type": "raw"},
                {"name": "DaysSinceDue", "datatype": "integer", "type": "calculated",
                 "formula": '=DATETIME_DIFF(today(), {{DueDate}}, "days")' if with_clock else "=1 + 1"},
                {"name": "ClockSeenByDatabase", "datatype": "string", "type": "calculated",
                 "formula": '=TEXT(NOW(), "yyyy-mm-dd")' if with_clock else '="none"'},
            ],
            "data": [{"InvoiceId": "inv-1", "DueDate": "2026-05-01", "NowPlaying": "naïve", "DaysSinceDue": 0,
                      "ClockSeenByDatabase": ""}],
        },
    }
    if meta:
        book["__meta__"] = {
            "schema": [{"name": "MetaKey", "datatype": "string", "type": "raw"},
                       {"name": "Name", "datatype": "string", "type": "calculated", "formula": "={{MetaKey}}"},
                       {"name": "ValueType", "datatype": "string", "type": "raw"},
                       {"name": "StringValue", "datatype": "string", "type": "raw"},
                       {"name": "JsonValue", "datatype": "string", "type": "raw"}],
            "data": [{"MetaKey": "tagline", "Name": "tagline", "ValueType": "string", "StringValue": "Überfällig", "JsonValue": None}],
        }
        if row is not None:
            book["__meta__"]["data"].append({"MetaKey": "answer-key-as-of", "Name": "answer-key-as-of", "ValueType": "string",
                                             "StringValue": row, "JsonValue": None})
    return book


class TheRulebookSaysWhenItsAnswersAreAsOf(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        import answer_key_clock
        cls.clock = answer_key_clock

    def test_the_fields_that_read_the_clock_are_found_by_name(self):
        self.assertEqual(self.clock.clock_fields(rulebook()), ["Invoices.DaysSinceDue", "Invoices.ClockSeenByDatabase"])
        # DEMO_NOW() is a project's own clock table, and a field named NowPlaying reads no clock.
        book = rulebook(with_clock=False)
        book["Invoices"]["schema"].append({"name": "DemoClock", "datatype": "string", "type": "calculated", "formula": "=DEMO_NOW()"})
        self.assertEqual(self.clock.clock_fields(book), [])

    def test_the_instant_is_read_from_the_meta_row(self):
        self.assertIsNone(self.clock.read(rulebook()))
        self.assertEqual(self.clock.read(rulebook(row=INSTANT)), INSTANT)
        self.assertIsNone(self.clock.read(rulebook(meta=False)))

    def test_an_instant_that_is_not_one_is_refused_by_name(self):
        for wrong in ("yesterday", "2026-05-07", "2026-05-07T12:00:00", ""):
            with self.assertRaises(ValueError, msg=wrong) as refused:
                self.clock.read(rulebook(row=wrong))
            self.assertIn("answer-key-as-of", str(refused.exception))

    def test_a_new_instant_is_utc_to_the_second(self):
        self.assertRegex(self.clock.new_instant(), r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$")

    def stamped(self, text: str, instant: str = INSTANT) -> str:
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "rulebook.json"
            path.write_text(text, encoding="utf-8")
            self.clock.stamp(path, instant)
            return path.read_text(encoding="utf-8")

    def test_the_row_is_written_and_nothing_else_changes_in_an_indented_file(self):
        before = json.dumps(rulebook(), indent=2, ensure_ascii=False) + "\n"
        after = self.stamped(before)
        self.assertEqual(self.clock.read(json.loads(after)), INSTANT)
        self.assertEqual(json.loads(after)["__meta__"]["data"][-1],
                         {"MetaKey": "answer-key-as-of", "Name": "answer-key-as-of", "ValueType": "string", "StringValue": INSTANT, "JsonValue": None})
        self.assertEqual(len(after.splitlines()), len(before.splitlines()) + 7, "one row of five values, as the file writes a row")
        self.assertIn("café", after)
        self.assertIn("Überfällig", after)
        self.assertNotIn("\\u", after, "UTF-8 is kept, never escaped")
        # Every line of the file as it was is still there, in order (the row before the new one gains its comma).
        kept = iter(after.splitlines())
        missing = [line for line in before.splitlines() if not any(k in (line, line + ",") for k in kept)]
        self.assertEqual(missing, [])

    def test_the_row_is_written_in_the_platform_layout_when_the_file_is_in_it(self):
        import rulebook_layout
        before = rulebook_layout.format_document(rulebook())
        after = self.stamped(before)
        self.assertEqual(rulebook_layout.format_text(after), after, "the file is still in the one layout")
        self.assertEqual(len(after.splitlines()), len(before.splitlines()) + 1, "one row, one line")
        self.assertIn(f'{{"MetaKey": "answer-key-as-of", "Name": "answer-key-as-of", "ValueType": "string", "StringValue": "{INSTANT}", "JsonValue": null}}', after)

    def test_a_second_refresh_moves_the_same_row(self):
        once = self.stamped(json.dumps(rulebook(), indent=2, ensure_ascii=False) + "\n")
        twice = self.stamped(once, "2026-06-01T00:00:00Z")
        rows = [r for r in json.loads(twice)["__meta__"]["data"] if r["MetaKey"] == "answer-key-as-of"]
        self.assertEqual([r["StringValue"] for r in rows], ["2026-06-01T00:00:00Z"])

    def test_a_rulebook_with_no_meta_table_is_refused(self):
        with self.assertRaises(ValueError) as refused:
            self.stamped(json.dumps(rulebook(meta=False), indent=2) + "\n")
        self.assertIn("__meta__", str(refused.exception))


def load_orchestrator(name: str):
    os.environ["ERB_DOMAIN"] = "acme-llc"
    spec = importlib.util.spec_from_file_location(name, REPO / "orchestration" / "test-orchestrator.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class TheGraderPinsEveryEngine(unittest.TestCase):
    def setUp(self):
        self.to = load_orchestrator("test_orchestrator_clock")
        self.dir = Path(tempfile.mkdtemp(prefix="erb-clock-substrates-"))
        self.saved = (self.to.SUBSTRATES_DIR, self.to.ANSWER_KEY_AS_OF)
        self.to.SUBSTRATES_DIR = str(self.dir)
        self.addCleanup(self.restore)

    def restore(self):
        self.to.SUBSTRATES_DIR, self.to.ANSWER_KEY_AS_OF = self.saved
        shutil.rmtree(self.dir, ignore_errors=True)

    def substrate(self, name: str) -> Path:
        d = self.dir / name
        d.mkdir()
        (d / "take-test.sh").write_text(f'echo "FORMULA_NOW=[$FORMULA_NOW] PGOPTIONS=[$PGOPTIONS]" > "{d}/saw"\n')
        return d

    def test_a_substrate_is_run_with_the_answer_keys_instant(self):
        self.to.ANSWER_KEY_AS_OF = INSTANT
        d = self.substrate("effortless-python")
        ok, error, _, _ = self.to.run_substrate_test("effortless-python")
        self.assertTrue(ok, error)
        self.assertEqual((d / "saw").read_text().strip(), f"FORMULA_NOW=[{INSTANT}] PGOPTIONS=[-c erb.now={INSTANT}]")

    def test_what_the_caller_already_asked_of_postgres_is_kept(self):
        self.to.ANSWER_KEY_AS_OF = INSTANT
        d = self.substrate("effortless-postgres")
        saved = os.environ.get("PGOPTIONS")
        os.environ["PGOPTIONS"] = "-c statement_timeout=0"
        try:
            self.to.run_substrate_test("effortless-postgres")
        finally:
            os.environ.pop("PGOPTIONS") if saved is None else os.environ.__setitem__("PGOPTIONS", saved)
        self.assertIn(f"PGOPTIONS=[-c statement_timeout=0 -c erb.now={INSTANT}]", (d / "saw").read_text())

    def test_a_rulebook_with_no_instant_leaves_every_clock_alone(self):
        self.to.ANSWER_KEY_AS_OF = None
        d = self.substrate("effortless-python")
        env = {k: os.environ.pop(k) for k in ("FORMULA_NOW", "PGOPTIONS") if k in os.environ}
        try:
            self.to.run_substrate_test("effortless-python")
        finally:
            os.environ.update(env)
        self.assertEqual((d / "saw").read_text().strip(), "FORMULA_NOW=[] PGOPTIONS=[]")

    def test_the_instant_is_the_rulebooks_own(self):
        self.assertEqual(self.to.answer_key_instant(rulebook(row=INSTANT)), INSTANT)
        self.assertIsNone(self.to.answer_key_instant(rulebook()))

    def lines(self, book: dict, steps=()) -> str:
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            self.to.say_how_the_clock_is_pinned(book, steps)
        return out.getvalue()

    def test_a_run_with_no_recorded_instant_names_the_fields_that_read_the_clock(self):
        said = self.lines(rulebook())
        self.assertIn("Invoices.DaysSinceDue", said)
        self.assertIn("Invoices.ClockSeenByDatabase", said)
        self.assertIn("answer-key-as-of", said)
        self.assertIn("regenerate-answer-keys.sh", said)

    def test_a_rulebook_that_reads_no_clock_says_nothing(self):
        self.assertEqual(self.lines(rulebook(with_clock=False)), "")
        self.assertEqual(self.lines(rulebook(with_clock=False, row=INSTANT)), "")

    def test_a_pinned_run_says_which_engines_the_pin_reaches(self):
        import erb_project
        folder = Path("/project")
        steps = [erb_project.GradedStep("effortless-postgres", "rulebook-to-postgres", folder / "pg", {"CommandLine": "rulebook-to-postgres -i x"}),
                 erb_project.GradedStep("effortless-python", "rulebook-to-python", folder / "py", {"CommandLine": "rulebook-to-python -i x"}),
                 erb_project.GradedStep("effortless-xlsx", "rulebook-to-xlsx", folder / "xl", {"CommandLine": "rulebook-to-xlsx -i x"}),
                 erb_project.GradedStep("effortless-owl", "rulebook-to-owl", folder / "owl", {"CommandLine": f"rulebook-to-owl -i x -p formula_now={INSTANT}"})]
        said = self.lines(rulebook(row=INSTANT), steps)
        self.assertIn(INSTANT, said)
        pinned = next(line for line in said.splitlines() if line.strip().startswith("pinned"))
        not_pinned = next(line for line in said.splitlines() if "NOT pinned" in line)
        self.assertIn("effortless-postgres", pinned)
        self.assertIn("effortless-python", pinned)
        self.assertIn("effortless-owl", pinned, "its runner pins its NOW() at run time (pinned_now)")
        self.assertIn("effortless-xlsx", not_pinned)
        self.assertIn("formula_now", not_pinned)


def postgres_answers() -> bool:
    try:
        return subprocess.run(["psql", ADMIN, "-X", "-Atqc", "select 1"], capture_output=True, text=True, timeout=20).stdout.strip() == "1"
    except (OSError, subprocess.TimeoutExpired):
        return False


RESET = r'''#!/usr/bin/env bash
# A stand-in for the script rulebook-to-postgres generates: one table, one view, and the clock read the way the
# generated SQL reads it (erb.now when the database pins it, otherwise the real clock).
set -euo pipefail
psql "$1" -X -q -v ON_ERROR_STOP=1 <<'SQL'
CREATE TABLE invoices (invoice_id text PRIMARY KEY, due_date date, now_playing text);
INSERT INTO invoices VALUES ('inv-1', '2026-05-01', 'naïve');
CREATE VIEW vw_invoices AS SELECT t.invoice_id, t.due_date, t.now_playing,
  (COALESCE(NULLIF(current_setting('erb.now', true), '')::timestamptz::date, CURRENT_DATE) - t.due_date)::integer AS days_since_due,
  COALESCE(NULLIF(current_setting('erb.now', true), ''), 'the real clock') AS clock_seen_by_database
FROM invoices t;
SQL
'''


@unittest.skipUnless(postgres_answers(), f"needs a local Postgres at {ADMIN} (the keygen computes its answers there)")
class TheKeygenPinsItsDatabaseAndWritesTheRow(unittest.TestCase):
    def keygen(self, book: dict, layout=None):
        tmp = Path(tempfile.mkdtemp(prefix="erb-keygen-clock-")).resolve()
        self.addCleanup(shutil.rmtree, tmp, ignore_errors=True)
        root = tmp / "clock-fixture"
        (root / "effortless-rulebook").mkdir(parents=True)
        (root / "postgres-bootstrap").mkdir()
        hub = root / "effortless-rulebook" / "clock-fixture-rulebook.json"
        hub.write_text(layout(book) if layout else json.dumps(book, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        (root / "postgres-bootstrap" / "reset-rulebook-db.sh").write_text(RESET, encoding="utf-8")
        (root / "effortless.json").write_text(json.dumps({"ProjectTranspilers": [
            {"Name": "rulebooktopostgres", "RelativePath": "/postgres-bootstrap",
             "CommandLine": "rulebook-to-postgres -i ../effortless-rulebook/clock-fixture-rulebook.json"}]}), encoding="utf-8")
        env = {k: v for k, v in os.environ.items() if k not in ("DATABASE_URL", "FORMULA_NOW", "PGOPTIONS", "ERB_RULEBOOK_PATH")}
        env.update(ERB_DOMAIN="clock-fixture", ERB_DOMAIN_DIR=str(root), ERB_TESTING_DIR=str(tmp / "testing"))
        run = subprocess.run(["bash", str(REPO / "orchestration" / "regenerate-answer-keys.sh")], env=env, capture_output=True, text=True, timeout=300)
        return run, hub, tmp

    def test_the_row_is_written_and_the_answers_are_as_of_it(self):
        before = rulebook()
        run, hub, tmp = self.keygen(before)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-3000:])
        after = json.loads(hub.read_text(encoding="utf-8"))
        import answer_key_clock
        instant = answer_key_clock.read(after)
        self.assertRegex(instant or "", r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$")
        row = after["Invoices"]["data"][0]
        # The database computed with the clock the row records: it saw exactly that instant.
        self.assertEqual(row["ClockSeenByDatabase"], instant)
        from datetime import date
        self.assertEqual(row["DaysSinceDue"], (date.fromisoformat(instant[:10]) - date(2026, 5, 1)).days)
        self.assertEqual(row["NowPlaying"], "naïve", "a raw value is untouched")
        self.assertNotIn("\\u", hub.read_text(encoding="utf-8"))
        self.assertIn(instant, run.stdout, "the run says the instant it pinned")
        # The answer key the harness will grade against is the refreshed one.
        key = json.loads((tmp / "clock-fixture" / "testing" / "answer-keys" / "invoices.json").read_text(encoding="utf-8"))
        self.assertEqual(key[0]["clock_seen_by_database"], instant)

    def test_a_file_in_the_platform_layout_comes_back_in_it(self):
        import rulebook_layout
        run, hub, _ = self.keygen(rulebook(), layout=rulebook_layout.format_document)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-3000:])
        text = hub.read_text(encoding="utf-8")
        self.assertEqual(rulebook_layout.format_text(text), text)
        self.assertIn('"MetaKey": "answer-key-as-of"', text)

    def test_a_rulebook_that_reads_no_clock_gets_no_row_and_no_pin(self):
        run, hub, _ = self.keygen(rulebook(with_clock=False))
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-3000:])
        after = json.loads(hub.read_text(encoding="utf-8"))
        self.assertEqual([r["MetaKey"] for r in after["__meta__"]["data"]], ["tagline"])
        self.assertEqual(after["Invoices"]["data"][0]["ClockSeenByDatabase"], "the real clock")


if __name__ == "__main__":
    unittest.main(verbosity=2)
