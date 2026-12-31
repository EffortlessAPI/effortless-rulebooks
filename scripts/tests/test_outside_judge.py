#!/usr/bin/env python3
"""A project graded on Postgres alone is also held to an outsider: HermiT, an OWL reasoner that knows nothing of this platform.

Such a grade compares Postgres with an answer key Postgres made, so it cannot say Postgres is right. orchestration/outside_judge.py
states the project's stored facts and its yes/no rules in OWL 2 DL, asks HermiT which rows each rule holds of, and compares that with
what Postgres concluded. It counts three things and never adds the third to the first: values HermiT judged and agreed with, values it
judged and disagreed with, and values outside what it can judge.

    python3 scripts/tests/test_outside_judge.py        (or pytest)

The tests that ask HermiT are skipped, with the reason, where ROBOT cannot run.
"""
import copy
import importlib.util
import json
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "orchestration"))
sys.path.insert(0, str(REPO / "scripts"))


def graded_on_postgres_alone():
    """{project folder: values compared} for each project whose most recent recorded run graded effortless-postgres and nothing else."""
    rulebook = json.loads((REPO / "effortless-rulebook" / "effortless-rulebook.json").read_text(encoding="utf-8"))
    folder = {d["DomainId"]: d["RelativePath"] for d in rulebook["RulebookDomains"]["data"]}
    latest = {}
    for run in rulebook["ConformanceRuns"]["data"]:
        if run["Domain"] not in latest or run["RanOn"] > latest[run["Domain"]]["RanOn"]:
            latest[run["Domain"]] = run
    out = {}
    for domain, run in latest.items():
        results = [r for r in rulebook["ConformanceResults"]["data"] if r["Run"] == run["ConformanceRunId"] and r.get("FieldsTested")]
        if [r["SubstrateName"] for r in results] == ["effortless-postgres"]:
            out[REPO / folder[domain]] = int(results[0]["FieldsTested"])
    return out


class EveryPostgresOnlyGradeHasAnOutsideVerdict(unittest.TestCase):
    def test_each_one_has_hermits_three_counts_and_they_cover_every_value_graded(self):
        projects = graded_on_postgres_alone()
        self.assertGreater(len(projects), 0)
        missing, wrong = [], []
        for folder, values in sorted(projects.items()):
            path = folder / "testing" / "outside-judge" / "hermit.json"
            if not path.is_file():
                missing.append(folder.name)
                continue
            said = json.loads(path.read_text(encoding="utf-8"))
            if not said["ran"]:
                if not said.get("reason"):
                    wrong.append(f"{folder.name}: did not run and says no reason")
                continue
            if said["agreed"] + said["disagreed"] + said["outside"] != values:
                wrong.append(f"{folder.name}: {said['agreed']} + {said['disagreed']} + {said['outside']} is not the {values} values Postgres was graded on")
            if len(said["disagreements"]) != said["disagreed"] or sum(said["outsideBecause"].values()) != said["outside"]:
                wrong.append(f"{folder.name}: a disagreement is not named, or a value outside has no reason")
        self.assertEqual(missing, [], f"{len(missing)} of {len(projects)} projects are graded by Postgres against Postgres, and no outsider was asked")
        self.assertEqual(wrong, [])


def _judge():
    import outside_judge
    return outside_judge


def field(name, datatype="string", typ="raw", formula=None, **more):
    out = {"name": name, "datatype": datatype, "type": typ, "nullable": True, **more}
    if formula:
        out["formula"] = formula
    return out


SHOP = {
    "Name": "outside-judge-shop",
    "Customers": {"schema": [
        field("CustomerId", nullable=False), field("Color"), field("Limit", "integer"), field("IsBlocked", "boolean"),
        field("IsGreen", "boolean", "calculated", '=IF({{Color}} = "Green", TRUE(), FALSE())'),
        field("HasNoColor", "boolean", "calculated", '={{Color}} = ""'),
        field("IsTrusted", "boolean", "calculated", "=AND({{IsGreen}}, {{Limit}} >= 100, NOT({{IsBlocked}}))"),
        field("CountOfOrders", "integer", "aggregation", "=COUNTIFS(Orders!{{Customer}}, Customers!{{CustomerId}})"),
        field("IsRegular", "boolean", "calculated", "={{CountOfOrders}} > 1"),
        field("IsLowLimit", "boolean", "calculated", "={{Limit}} < 50"),
        field("LimitText", "string", "calculated", '=CONCAT("limit ", {{Limit}})'),
        field("LimitIsOrders", "boolean", "calculated", "={{Limit}} = {{CountOfOrders}}"),
    ], "data": [
        {"CustomerId": "ann", "Color": "Green", "Limit": 100, "IsBlocked": False},
        {"CustomerId": "bob", "Color": "Green", "Limit": 500, "IsBlocked": True},
        {"CustomerId": "cy", "Color": None, "Limit": None, "IsBlocked": None},
    ]},
    "Orders": {"schema": [
        field("OrderId", nullable=False),
        field("Customer", "string", "relationship", RelatedTo="Customers", isReversed=False, prefersSingleRecordLink=True),
        field("CustomerIsTrusted", "boolean", "lookup", "=INDEX(Customers!{{IsTrusted}}, MATCH({{Customer}}, Customers!{{CustomerId}}, 0))"),
    ], "data": [
        {"OrderId": "o1", "Customer": "ann"}, {"OrderId": "o2", "Customer": "ann"},
        {"OrderId": "o3", "Customer": "bob"}, {"OrderId": "o4", "Customer": None},
    ]},
}
# What Postgres says of that shop (a blank is FALSE, 0 and "": erbBlankLogic = coerce).
RIGHT = {
    "customers": [
        {"customer_id": "ann", "is_green": True, "has_no_color": False, "is_trusted": True, "count_of_orders": 2, "is_regular": True,
         "is_low_limit": False, "limit_text": "limit 100", "limit_is_orders": False},
        {"customer_id": "bob", "is_green": True, "has_no_color": False, "is_trusted": False, "count_of_orders": 1, "is_regular": False,
         "is_low_limit": False, "limit_text": "limit 500", "limit_is_orders": False},
        {"customer_id": "cy", "is_green": False, "has_no_color": True, "is_trusted": False, "count_of_orders": 0, "is_regular": False,
         "is_low_limit": True, "limit_text": "limit ", "limit_is_orders": True}],
    "orders": [{"order_id": "o1", "customer_is_trusted": True}, {"order_id": "o2", "customer_is_trusted": True},
               {"order_id": "o3", "customer_is_trusted": False}, {"order_id": "o4", "customer_is_trusted": None}],
}


def _hermit_here():
    spec = importlib.util.find_spec("owl_reasoner")
    if spec is None:
        return False, "orchestration/owl_reasoner.py is not here"
    import owl_reasoner
    return owl_reasoner.available()


OK, WHY = _hermit_here()


@unittest.skipUnless(OK, f"HermiT cannot be asked here: {WHY}")
class HermiTJudgesPostgres(unittest.TestCase):
    def test_what_it_can_judge_agrees_and_the_rest_is_counted_apart(self):
        said = _judge().judge(SHOP, RIGHT)
        self.assertTrue(said["ran"], said)
        # Judged: 5 yes/no fields of 3 customers, and the looked-up one of 4 orders. Outside: a count, a text and a
        # comparison of two values, of 3 customers.
        self.assertEqual((said["agreed"], said["disagreed"], said["outside"]), (19, 0, 9), said)
        self.assertEqual(sum(said["outsideBecause"].values()), 9)

    def test_a_wrong_answer_of_postgres_is_found_and_named(self):
        for table, key, column, wrong in (("customers", 0, "is_trusted", False), ("customers", 2, "is_low_limit", False),
                                          ("customers", 1, "is_regular", True), ("orders", 3, "customer_is_trusted", True)):
            answers = copy.deepcopy(RIGHT)
            answers[table][key][column] = wrong
            said = _judge().judge(SHOP, answers)
            self.assertEqual((said["agreed"], said["disagreed"], said["outside"]), (18, 1, 9), (column, said))
            self.assertEqual((said["disagreements"][0]["postgres"], said["disagreements"][0]["hermit"]), (wrong, not wrong))

    def test_a_wrong_answer_outside_what_it_can_judge_is_never_called_agreement(self):
        answers = copy.deepcopy(RIGHT)
        answers["customers"][0]["limit_text"] = "nonsense"
        said = _judge().judge(SHOP, answers)
        self.assertEqual((said["agreed"], said["disagreed"], said["outside"]), (19, 0, 9))


class TheFileHermiTReads(unittest.TestCase):
    def test_no_derived_value_is_stated_in_it(self):
        """The rows may carry computed values (a built rulebook does). HermiT must never be told an answer."""
        baked = copy.deepcopy(SHOP)
        baked["Customers"]["data"][0].update(IsGreen=True, IsTrusted=True, CountOfOrders=2, IsRegular=True, LimitText="limit 100")
        plain, told = _judge().owl_file(SHOP)["turtle"], _judge().owl_file(baked)["turtle"]
        import rdflib
        graph = rdflib.Graph().parse(data=told, format="turtle")
        derived = {f"{t}.{f['name']}" for t in ("Customers", "Orders") for f in SHOP[t]["schema"] if f["type"] in ("calculated", "lookup", "aggregation")}
        people = set(graph.subjects(rdflib.RDF.type, rdflib.OWL.NamedIndividual))
        stated = {str(p).split("#")[-1] for s, p, o in graph if s in people}
        self.assertEqual(stated & derived, set())
        self.assertIn("Customers.Color", stated)
        self.assertTrue(plain)

    def test_postgres_answers_from_other_rows_are_refused(self):
        stale = copy.deepcopy(RIGHT)
        stale["customers"][0]["color"] = "Red"
        with self.assertRaisesRegex(_judge().OutsideJudgeError, "Customers ann.*Color"):
            _judge().judge(SHOP, stale)


if __name__ == "__main__":
    unittest.main()
