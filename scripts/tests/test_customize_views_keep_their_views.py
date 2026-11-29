#!/usr/bin/env python3
"""A project's customize-views file never loses a view it made.

`DROP VIEW x CASCADE` also drops every view built on x. simpsons-paradox's 03b-customize-views.sql made
vw_studies (which joins vw_stratum_variables), then replaced vw_stratum_variables with DROP ... CASCADE, so
vw_studies was gone after the file ran: the keygen found no Studies view and the Studies answer keys could
not be refreshed. This reads every project's *b-customize-views.sql in order and fails on a view a later
CASCADE drops and nothing makes again.

    python3 scripts/tests/test_customize_views_keep_their_views.py        (or pytest)
"""
import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]

CREATE = re.compile(r"^\s*CREATE\s+(?:OR\s+REPLACE\s+)?VIEW\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:\w+\.)?(\w+)", re.I)
DROP = re.compile(r"^\s*DROP\s+VIEW\s+(?:IF\s+EXISTS\s+)?(?:\w+\.)?(\w+)\s*(CASCADE)?", re.I)
VIEW_NAME = re.compile(r"\bvw_\w+\b", re.I)


def statements(sql):
    sql = re.sub(r"--[^\n]*", "", sql)
    sql = re.sub(r"/\*.*?\*/", "", sql, flags=re.S)
    sql = re.sub(r"\$(\w*)\$.*?\$\1\$", "''", sql, flags=re.S)  # function bodies are not view definitions
    return [s for s in sql.split(";") if s.strip()]


def lost_views(sql):
    """Views the file made that a later DROP ... CASCADE took away and nothing made again."""
    alive = {}  # view -> the views its definition names
    lost = {}   # view -> the view whose CASCADE dropped it
    for stmt in statements(sql):
        m = CREATE.match(stmt)
        if m:
            name = m.group(1).lower()
            alive[name] = {v.lower() for v in VIEW_NAME.findall(stmt)} - {name}
            lost.pop(name, None)
            continue
        m = DROP.match(stmt)
        if m:
            name = m.group(1).lower()
            alive.pop(name, None)
            if m.group(2):
                gone, changed = {name}, True
                while changed:
                    changed = False
                    for v, deps in list(alive.items()):
                        if deps & gone:
                            gone.add(v)
                            del alive[v]
                            lost[v] = name
                            changed = True
    return lost


class LostViewTests(unittest.TestCase):
    def test_the_check_sees_a_lost_view(self):
        sql = """
        DROP VIEW IF EXISTS vw_studies CASCADE;
        CREATE VIEW vw_studies AS SELECT * FROM studies s LEFT JOIN vw_stratum_variables sv ON true;
        DROP VIEW IF EXISTS vw_stratum_variables CASCADE;
        CREATE VIEW vw_stratum_variables AS SELECT * FROM stratum_variables;
        """
        self.assertEqual(lost_views(sql), {"vw_studies": "vw_stratum_variables"})

    def test_the_right_order_loses_nothing(self):
        sql = """
        DROP VIEW IF EXISTS vw_stratum_variables CASCADE;
        CREATE VIEW vw_stratum_variables AS SELECT * FROM stratum_variables;
        DROP VIEW IF EXISTS vw_studies CASCADE;
        CREATE VIEW vw_studies AS SELECT * FROM studies s LEFT JOIN vw_stratum_variables sv ON true;
        """
        self.assertEqual(lost_views(sql), {})

    def test_every_project_keeps_its_views(self):
        files = sorted(p for p in (REPO / "rulebook-examples").rglob("*b-customize-views.sql")
                       if "node_modules" not in p.parts)
        self.assertTrue(files)
        problems = []
        for f in files:
            for view, by in lost_views(f.read_text(encoding="utf-8")).items():
                problems.append(f"{f.relative_to(REPO)}: {view} is made, then dropped by "
                                f"DROP VIEW {by} CASCADE and never made again")
        self.assertEqual(problems, [], "\n".join(problems))


if __name__ == "__main__":
    unittest.main()
