"""Run with python -m unittest discover -s orchestration -p test_verify_answer_keys.py."""

import importlib.util
import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import answer_key_scalar as scalar
import verify_answer_keys as verifier

HERE = Path(__file__).resolve().parent
ACME = HERE.parent / "toy-rulebooks/acme-llc"


def ontology():
    doc = json.loads((HERE / "rulebook-to-ontology/runtime/form/ontology-form.json").read_text())
    doc["__meta__"] = {
        "schema": [{"name": n, "type": "raw"} for n in ("MetaKey", "StringValue")],
        "data": [{"MetaKey": "model_namespace", "StringValue": "https://example.org/audit#"}],
    }
    doc["Things"]["data"] = [{"ThingId": n, "Label": n, "Kind": "individual"} for n in "abc"]
    doc["Properties"]["data"] = [
        {"PropertyId": "type", "PropertyKind": "type", "Label": "type", "HasOneCurrentValue": False},
        {
            "PropertyId": "peer",
            "PropertyKind": "object",
            "Label": "peer",
            "HasOneCurrentValue": False,
            "IsSymmetric": True,
        },
    ]
    for rule in doc["Rules"]["data"]:
        rule["IsEnabled"] = rule["RuleId"] == "symmetric"
    doc["Statements"]["data"] = [
        {
            "StatementId": a + b,
            "Subject": a,
            "Property": "peer",
            "ObjectThing": b,
            "IsStated": stated,
            "IsInEffect": not stated,
            "Holds": not stated,
            "ActivationSeq": i,
        }
        for i, (a, b, stated) in enumerate([("a", "b", True), ("b", "a", False), ("a", "c", False)], 1)
    ]
    return doc


class AuditTests(unittest.TestCase):
    def test_export(self):
        book = json.loads((ACME / "effortless-rulebook/acme-llc-rulebook.json").read_text())
        keys = ACME / "testing/answer-keys"
        book["Customers"]["data"][0]["FullName"] = "poisoned"
        report = verifier.audit(book, keys)
        self.assertTrue(report["complete"])
        self.assertEqual(report["counts"], {"verified": 6})
        rows = json.loads((keys / "customers.json").read_text())
        rows.reverse()
        rows[0]["full_name"] = "wrong"
        del rows[1]["name"]
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "customers.json"
            path.write_text(json.dumps(rows))
            report = verifier.audit(book, path.parent)
            self.assertFalse(report["complete"])
            self.assertEqual(report["counts"], {"verified": 4, "contradicted": 2})
            path.write_text(json.dumps(rows + rows))
            with self.assertRaises(ValueError):
                verifier.audit(book, path.parent)

    @unittest.skipUnless(importlib.util.find_spec("z3"), "requires z3-solver")
    def test_z3(self):
        fields = {
            "Qty": {"type": "raw"},
            "Total": {"type": "calculated", "formula": "={{Qty}}*4+1"},
            "Flag": {"type": "calculated", "formula": "=IF(AND({{Total}}>=9,NOT(FALSE())),1,0)"},
        }
        row = {"Qty": 2, "Total": 0, "Flag": 0}
        self.assertEqual(scalar.check(fields, row, "Flag", 1)[:2], ("Z3", "verified"))
        self.assertEqual(scalar.check(fields, row, "Flag", 0)[1], "contradicted")
        self.assertEqual(scalar.check(fields, row, "Flag", True)[1], "contradicted")
        self.assertEqual(scalar.check(fields, {}, "Flag", 1)[1], "undetermined")
        with patch.dict("sys.modules", {"z3": None}):
            self.assertEqual(scalar.check(fields, row, "Flag", 1)[1], "undetermined")

    def test_boundaries(self):
        for formula, expected in [
            ('="a""b"&"c"', "verified"),
            ("={{X}}", "undetermined"),
            ("=NOW()", "unsupported"),
            ("=1 / 0", "unsupported"),
            ("={{Other}}", "unsupported"),
            ("=1+", "unsupported"),
        ]:
            fields = {"X": {"type": "calculated", "formula": formula}, "Other": {"type": "lookup"}}
            self.assertEqual(scalar.check(fields, {"Other": 'a"bc'}, "X", 'a"bc')[1], expected)
        self.assertFalse(verifier.audit({}, Path("."))["complete"])

    def test_aggregate(self):
        fields = {
            "Id": {"type": "raw"},
            "N": {"type": "aggregation", "formula": "=COUNTIFS(Lines!{{Parent}}, {{Id}})"},
            "Sum": {
                "type": "aggregation",
                "formula": "=SUMIFS(Lines!{{Amount}}, Lines!{{Parent}}, {{Id}})",
            },
        }
        lines = {
            "schema": [{"name": "Amount", "type": "raw"}, {"name": "Parent", "type": "relationship"}],
            "data": [
                {"Parent": "a", "Amount": 2},
                {"Parent": "a", "Amount": 5},
                {"Parent": "b", "Amount": 10},
            ],
        }
        for name, value in [("N", 2), ("Sum", 7)]:
            self.assertEqual(
                scalar.check(fields, {"Id": "a"}, name, value, {"Lines": lines})[1], "verified"
            )
        lines["schema"][0]["type"] = "calculated"
        self.assertEqual(scalar.check(fields, {"Id": "a"}, "Sum", 7, {"Lines": lines})[1], "unsupported")

    def test_current_value(self):
        doc = ontology()
        doc["Properties"]["data"][1]["HasOneCurrentValue"] = True
        doc["Statements"]["data"][2]["IsStated"] = True
        rows = verifier.premises(doc)["Statements"]["data"]
        self.assertEqual([r["IsInEffect"] for r in rows], [False, False, True])
        self.assertNotIn("Holds", rows[0])

    def test_failed_reasoner(self):
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "statements.json").write_text(
                json.dumps([{"statement_id": "ab", "holds": True}])
            )
            with patch.object(verifier, "hermit_checks", side_effect=RuntimeError("offline")):
                report = verifier.audit(ontology(), Path(tmp), True)
            self.assertIn("HermiT: offline", report["errors"])
            self.assertFalse(report["complete"])
            self.assertEqual(
                next(c["status"] for c in report["cells"] if c["field"] == "Holds"), "undetermined"
            )

    def test_open_world(self):
        doc = ontology()
        with tempfile.TemporaryDirectory() as tmp:
            keys = [{"statement_id": i, "holds": False} for i in ("ab", "ba", "ac")]
            (Path(tmp) / "statements.json").write_text(json.dumps(keys))
            with patch.object(
                verifier, "hermit_checks", return_value={"ab": True, "ba": True, "ac": False}
            ):
                report = verifier.audit(doc, Path(tmp), True)
            self.assertEqual(
                [c["status"] for c in report["cells"] if c["field"] == "Holds"],
                ["contradicted", "contradicted", "undetermined"],
            )

    @unittest.skipUnless(os.environ.get("RUN_HERMIT") == "1", "requires ROBOT")
    def test_real_hermit(self):
        self.assertEqual(verifier.hermit_checks(ontology()), {"ab": True, "ba": True, "ac": False})
