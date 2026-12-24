#!/usr/bin/env python3
"""A project's database reset keeps the tables the project declares it keeps.

Owner, 2026-12-20: a version he saved in the towns app while a build ran was gone
afterwards, and every build signed him out. What exists only in a project's
database (the people who signed up, the versions they saved, the sign-in seed's
signing key, auth.ml_key) was copied out by the project's tools/build.sh BEFORE the
build and laid back AFTER it, so anything saved during the build's minutes was
lost; and the key, which the reset makes anew, was not kept at all.

A project declares the tables in effortless.json, ProjectSettings
`keepAcrossDatabaseReset` (erb_project.kept_tables); erb_project.reset_db (the
build's database step, the corpus runner, run-conformance.py) copies them out right
before it drops the database and puts them back right after it is loaded: a row the
build loaded wins, unless the table says `=replace` (the key: the old one, or
everybody is signed out).

    python3 scripts/tests/test_reset_keeps_declared_tables.py        (or pytest)
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "scripts"))
from erb_project import db_name, kept_tables, reset_db  # noqa: E402

ADMIN = "postgresql://postgres@localhost:5432/postgres"


def local_postgres() -> bool:
    if shutil.which("psql") is None:
        return False
    return subprocess.run(["psql", "-Atqc", "select 1", ADMIN], capture_output=True, text=True).returncode == 0


class TheDeclaration(unittest.TestCase):
    def manifest(self, value):
        d = Path(tempfile.mkdtemp(prefix="erb-keep-"))
        settings = [] if value is None else [{"Name": "keepAcrossDatabaseReset", "Value": value}]
        (d / "effortless.json").write_text(json.dumps({"ProjectSettings": settings, "ProjectTranspilers": []}))
        return d

    def test_tables_and_how_each_is_kept(self):
        self.assertEqual(kept_tables(self.manifest("towns, rulebook_versions,auth.ml_key=replace")),
                         [("public.towns", False), ("public.rulebook_versions", False), ("auth.ml_key", True)])

    def test_none_declared_keeps_nothing(self):
        self.assertEqual(kept_tables(self.manifest(None)), [])

    def test_a_name_that_is_no_table_is_refused(self):
        with self.assertRaises(SystemExit):
            kept_tables(self.manifest("towns; drop table x"))
        with self.assertRaises(SystemExit):
            kept_tables(self.manifest("towns=keep"))

    def test_the_open_worlds_project_keeps_what_only_its_database_holds(self):
        kept = dict(kept_tables(REPO / "rulebook-examples" / "effortless-open-worlds"))
        for table in ("public.app_users", "public.worlds", "public.rulebook_versions"):
            self.assertIn(table, kept)
        self.assertIs(kept.get("auth.ml_key"), True, "the sign-in's key is kept, in place of the new one")


@unittest.skipUnless(local_postgres(), "needs psql and a Postgres on localhost:5432")
class AReset(unittest.TestCase):
    SLUG = "reset-keeps-probe-for-tests"

    def setUp(self):
        self.saved_url = os.environ.pop("DATABASE_URL", None)
        self.dir = Path(tempfile.mkdtemp(prefix="erb-keep-"))
        (self.dir / "effortless.json").write_text(json.dumps({
            "ProjectSettings": [{"Name": "keepAcrossDatabaseReset", "Value": "towns,auth.ml_key=replace"}],
            "ProjectTranspilers": [{"CommandLine": "rulebook-to-postgres -i x.json", "RelativePath": "/postgres-bootstrap"}]}))
        out = self.dir / "postgres-bootstrap"
        out.mkdir()
        # What the build loads: a table the rulebook seeds (one row of its own) and the sign-in's schema, with a NEW key each time.
        (out / "reset-rulebook-db.sh").write_text(
            'set -e\npsql "$1" -v ON_ERROR_STOP=1 -q <<SQL\n'
            "CREATE TABLE towns (town_id text PRIMARY KEY, label text);\n"
            "INSERT INTO towns VALUES ('starter', 'The starter town');\n"
            "CREATE SCHEMA auth;\n"
            "CREATE TABLE auth.ml_key (id integer PRIMARY KEY, k bytea NOT NULL);\n"
            "INSERT INTO auth.ml_key VALUES (1, sha256(convert_to(gen_random_uuid()::text, 'UTF8')));\n"
            "SQL\n")
        self.lines = []

    def tearDown(self):
        subprocess.run(["psql", "-qc", f"DROP DATABASE IF EXISTS {db_name(self.SLUG)} WITH (FORCE)", ADMIN], capture_output=True)
        shutil.rmtree(self.dir, ignore_errors=True)
        if self.saved_url is not None:
            os.environ["DATABASE_URL"] = self.saved_url

    def sql(self, q):
        return subprocess.run(["psql", "-Atqc", q, f"postgresql://postgres@localhost:5432/{db_name(self.SLUG)}"],
                              capture_output=True, text=True, check=True).stdout.strip()

    def test_what_was_saved_and_the_key_survive_the_reset(self):
        reset_db(self.SLUG, self.dir, self.lines.append)
        self.sql("INSERT INTO towns VALUES ('mine', 'Saved while the build ran'); UPDATE towns SET label = 'renamed' WHERE town_id = 'starter';")
        key = self.sql("SELECT encode(k, 'hex') FROM auth.ml_key")
        reset_db(self.SLUG, self.dir, self.lines.append)
        self.assertEqual(self.sql("SELECT string_agg(town_id || '=' || label, ',' ORDER BY town_id) FROM towns"),
                         "mine=Saved while the build ran,starter=The starter town",
                         "the saved row is back; the row the build loads is the build's")
        self.assertEqual(self.sql("SELECT encode(k, 'hex') FROM auth.ml_key"), key, "the key of before the reset, in place of the new one")


if __name__ == "__main__":
    unittest.main()
