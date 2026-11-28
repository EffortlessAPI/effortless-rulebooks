#!/usr/bin/env python3
"""The keygen adopts Postgres's values into every table, whatever its name.

orchestration/regenerate-answer-keys.sh lets Postgres compute every derived value, then
execution-substrates/postgres-calculated-to-rulebook adopts them into the rulebook. The adopter looked a
table up by our snake case, and ours and rulebook-to-postgres's differ on acronyms: RSVPs is rsv_ps here,
rsvps in Postgres. So it said "table 'RSVPs' (rsv_ps) not found", skipped it, and community-event-planner's
RSVPs answer keys were never refreshed (a column like IsAdjustedForAncestryPCs was skipped without a word).

    python3 scripts/tests/test_keygen_adopts_every_table.py        (or pytest)
"""
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
ADOPTER = REPO / "execution-substrates" / "postgres-calculated-to-rulebook" / "inject-into-postgres-calculated-to-rulebook.py"

RULEBOOK = {
    "RSVPs": {
        "schema": [
            {"name": "RSVPId", "type": "raw", "datatype": "string"},
            {"name": "Guests", "type": "raw", "datatype": "integer"},
            {"name": "SeatsNeeded", "type": "calculated", "datatype": "integer", "formula": "={{Guests}} + 1"},
            {"name": "IsAdjustedForAncestryPCs", "type": "calculated", "datatype": "boolean", "formula": "=TRUE()"},
        ],
        "data": [{"RSVPId": "r1", "Guests": 2, "SeatsNeeded": 0, "IsAdjustedForAncestryPCs": False}],
    }
}
# What rulebook-to-postgres's vw_rsvps returns (its ToSnakeCase: rsvps, rsvp_id, is_adjusted_for_ancestry_pcs).
RAW = {"rsvps": [{"rsvp_id": "r1", "guests": 2, "seats_needed": 3, "is_adjusted_for_ancestry_pcs": True}]}


class AdoptsEveryTable(unittest.TestCase):
    def test_an_acronym_table_and_column_are_adopted(self):
        with tempfile.TemporaryDirectory() as d:
            rb, raw = Path(d) / "rulebook.json", Path(d) / "raw.json"
            rb.write_text(json.dumps(RULEBOOK, indent=2), encoding="utf-8")
            raw.write_text(json.dumps(RAW), encoding="utf-8")
            env = {k: v for k, v in os.environ.items() if not k.startswith("ERB_")}
            env["ERB_WRITE_COMPUTED"] = "true"
            out = subprocess.run([sys.executable, str(ADOPTER), str(rb), str(raw)], env=env,
                                 capture_output=True, text=True)
            self.assertEqual(out.returncode, 0, out.stdout + out.stderr)
            self.assertNotIn("not found", out.stderr)
            row = json.loads(rb.read_text(encoding="utf-8"))["RSVPs"]["data"][0]
            self.assertEqual(row["SeatsNeeded"], 3)
            self.assertIs(row["IsAdjustedForAncestryPCs"], True)

    def test_a_table_postgres_lost_stops_the_keygen(self):
        with tempfile.TemporaryDirectory() as d:
            rb, raw = Path(d) / "rulebook.json", Path(d) / "raw.json"
            rb.write_text(json.dumps(RULEBOOK, indent=2), encoding="utf-8")
            raw.write_text(json.dumps({"other_table": [{"x": 1}]}), encoding="utf-8")
            env = {k: v for k, v in os.environ.items() if not k.startswith("ERB_")}
            env["ERB_WRITE_COMPUTED"] = "true"
            out = subprocess.run([sys.executable, str(ADOPTER), str(rb), str(raw)], env=env,
                                 capture_output=True, text=True)
            self.assertNotEqual(out.returncode, 0, out.stdout + out.stderr)
            self.assertIn("RSVPs", out.stdout + out.stderr)
            self.assertEqual(json.loads(rb.read_text(encoding="utf-8")), RULEBOOK)


if __name__ == "__main__":
    unittest.main()
