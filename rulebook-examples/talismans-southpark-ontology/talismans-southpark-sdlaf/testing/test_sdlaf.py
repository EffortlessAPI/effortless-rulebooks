#!/usr/bin/env python3
"""The South Park ontology in SDLAF: what its views must answer.

Her page's ten built-in facts with her five rules switched on give ten stated facts and nine
conclusions (three child links, a mirrored marriage and friendship, two grandparents, Stan as a
Student and South Park Elementary as a School), and no contradiction. (Her page concludes eight:
its Domain and range rule concludes Person, which Stan is stated to be. This rebuild's concludes
Student, a class of its own and a kind of Person, and Person is only stated: owner, 2026-12-04.) Each rule is then switched, and her
kinds of change are made (a new current value, a fact stated from the other end, a fact that
contradicts the disjoint rule), each inside a transaction that is rolled back. The two rules
this rebuild added (Subproperty, Transitive) conclude five ancestors more, and are tested the
same way, a line of five parents included.

Run after `effortless build` in this folder. The tests load a database of their own
(erb_talismans_southpark_sdlaf_test) from the build, the way the build loads the project's.
They never touch the project's own database, which a running South Park app keeps level with
its live rows: the app can stay up.

    python3 testing/test_sdlaf.py        (or pytest)

That the model and her ontology conclude the same from the same facts, in hundreds of states,
is ../testing/app/two-rulebooks.test.mjs.
"""
import copy
import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
REPO = HERE.parents[2]
RULEBOOK = HERE / "effortless-rulebook" / "talismans-southpark-sdlaf-rulebook.json"
sys.path.insert(0, str(REPO / "orchestration"))
sys.path.insert(0, str(REPO / "scripts"))
import erb_project  # noqa: E402  the platform's one way to load a project's database
import live_substrates as live  # noqa: E402  the platform's one way to run a substrate on rows and compare
from shared import to_snake_case  # noqa: E402  the harness's own naming rule
TEST_DB = "erb_talismans_southpark_sdlaf_test"   # the same one ../testing/app/two-rulebooks.test.mjs loads
DB = os.environ.get("DATABASE_URL") or f"postgresql://postgres@localhost:5432/{TEST_DB}"


def sql(script: str) -> list[list[str]]:
    """Runs the script in one transaction that is rolled back; the rows of its last statement.

    The build caches the round counts of the ancestries (memo_fields in effortless.json) and fills the cache again when
    a write is committed (a deferred trigger). Nothing here is committed, so the transaction asks for its deferred
    triggers at once: a read then finds the cache as a committed write would leave it. Without it every read computes
    the six rounds from nothing, one inside the other, which takes minutes for a line of five parents."""
    run = subprocess.run(["psql", DB, "-v", "ON_ERROR_STOP=1", "-AtqF", "\t", "-c", f"begin; set constraints all immediate; {script}; rollback;"],
                         capture_output=True, text=True)
    if run.returncode != 0:
        raise AssertionError(f"psql failed against {DB} (run `effortless build` in {HERE.name}/ first):\n{run.stderr}")
    return [line.split("\t") for line in run.stdout.splitlines() if line]


def setUpModule():
    """The tests' own database, as the rulebook file states it: made new, then loaded by the build's own reset."""
    if not os.environ.get("DATABASE_URL"):
        for statement in (f"DROP DATABASE IF EXISTS {TEST_DB} WITH (FORCE)", f"CREATE DATABASE {TEST_DB}"):
            made = subprocess.run(["psql", "-X", "-v", "ON_ERROR_STOP=1", "-Atqc", statement, "postgresql://postgres@localhost:5432/postgres"],
                                  capture_output=True, text=True)
            if made.returncode != 0:
                raise AssertionError(f"could not make {TEST_DB}: {made.stderr.strip()}")
    os.environ["DATABASE_URL"] = DB      # erb_project loads the database this names, in place
    lines = []
    if erb_project.reset_db(HERE.name, HERE, lines.append) is None:      # it raises when the reset itself fails
        raise AssertionError(f"{HERE.name} has no Postgres build to load: run `effortless build` in it\n" + "\n".join(lines[-6:]))


HER_FIVE_ON = "update reasoning set inverse_is_on = true, symmetric_is_on = true, chain_is_on = true, domain_range_is_on = true, disjoint_is_on = true"
ADDED_ON = "update reasoning set subproperty_is_on = true, transitive_is_on = true"
ALL_ON = f"{HER_FIVE_ON}; {ADDED_ON}"
# Three more parenthoods among the individuals there are (so every candidate row exists): with her three,
# Marvin > Randy > Stan > Kyle > Sharon > South Park Elementary is a line of five parents, and Randy is Shelly's.
A_LINE_OF_FIVE = ("insert into parenthoods (parenthood_id, reasoning, parent, child, is_stated_as_parent_of, is_stated_as_child_of) values "
                  "('Stan|isParentOf|Kyle', 'south-park', 'Stan', 'Kyle', true, false), ('Kyle|isParentOf|Sharon', 'south-park', 'Kyle', 'Sharon', true, false), "
                  "('Sharon|isParentOf|SouthParkElementary', 'south-park', 'Sharon', 'SouthParkElementary', false, true)")
ANCESTORS = "select name from vw_ancestries where holds order by 1"
SUMMARY = "select summary, is_consistent from vw_reasoning"


class AsHerPageStates(unittest.TestCase):
    def test_every_view_answers(self):
        views = [r[0] for r in sql("select table_name from information_schema.views where table_schema = 'public' and table_name like 'vw_%'")]
        rulebook = json.loads(RULEBOOK.read_text())
        tables = [k for k, v in rulebook.items() if isinstance(v, dict) and "schema" in v and k != "__meta__"]
        # rulebook-to-postgres writes vw_<table>_inferred for each relationship ERBTables declares symmetric or with an inverse
        inferred = sorted(f"vw_{to_snake_case(r['ERBTableId'])}_inferred" for r in rulebook["ERBTables"]["data"]
                          if r.get("OntologyRole") == "relationship" and (r.get("IsSymmetric") is True or (r.get("InverseLabel") or "") != ""))
        self.assertEqual(sorted(v for v in views if v.endswith("_inferred")), inferred)
        self.assertEqual(len(views), len(tables) + 1 + len(inferred), views)   # one for each table, the closure of the parenthood rows (the family tree as recorded), and the inferred links
        for v in views:
            sql(f"select * from {v}")

    def test_ten_stated_facts_and_nine_conclusions(self):
        self.assertEqual(sql(f"{HER_FIVE_ON}; {SUMMARY}"), [["10 stated facts, 9 conclusions, 0 contradictions", "t"]])

    def test_each_conclusion(self):
        self.assertEqual(sql(f"{HER_FIVE_ON}; select child_of_sentence from vw_parenthoods where child_of_is_concluded order by 1"),
                         [["Randy is child of Marvin"], ["Shelly is child of Randy"], ["Stan is child of Randy"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; select mirror_sentence from vw_marriages where mirror_is_concluded union all "
                             f"select mirror_sentence from vw_friendships where mirror_is_concluded"),
                         [["Sharon is spouse of Randy"], ["Kyle is friend of Stan"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; select name from vw_grandparenthoods where is_concluded order by 1"),
                         [["Marvin is grandparent of Shelly"], ["Marvin is grandparent of Stan"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; select individual_id, coalesce(is_person::text, ''), coalesce(is_school::text, ''), "
                             f"coalesce(is_school_concluded::text, '') from vw_individuals where is_person or is_school order by 1"),
                         [["SouthParkElementary", "", "true", "true"], ["Stan", "true", "", ""]])
        # Stan attends a school and has a grade and a role: the Domain and range rule concludes he is a Student.
        self.assertEqual(sql(f"{HER_FIVE_ON}; select individual_id, coalesce(is_student_concluded::text, ''), coalesce(is_person_concluded::text, '') "
                             f"from vw_individuals where is_student order by 1"), [["Stan", "true", ""]])

    def test_stans_columns(self):
        self.assertEqual(sql("select age, school_count, grade_level, role, classes from vw_individuals where individual_id = 'Stan'"),
                         [["10", "1", "4", "Student", "Person"]])
        self.assertEqual(sql("select name from vw_enrollments"), [["Stan attends South Park Elementary"]])

    def test_the_family_rolls_up(self):
        family = ("select individual_id, child_count, parent_count, grandchild_count, grandparent_count, "
                  "descendant_count, ancestor_count, spouse_count, friend_count from vw_individuals order by sort_order")
        # Descendants and ancestors are what the Subproperty and Transitive rules conclude: with those two off, nobody.
        self.assertEqual([r[5:7] for r in sql(f"{HER_FIVE_ON}; {family}")], [["0", "0"]] * 7)
        rows = sql(f"{ALL_ON}; {family}")
        self.assertEqual(rows, [
            ["Marvin", "1", "0", "2", "0", "3", "0", "0", "0"],
            ["Randy", "2", "1", "0", "0", "2", "1", "1", "0"],
            ["Stan", "0", "1", "0", "1", "0", "2", "0", "1"],
            ["Sharon", "0", "0", "0", "0", "0", "0", "1", "0"],
            ["Shelly", "0", "1", "0", "1", "0", "2", "0", "0"],
            ["Kyle", "0", "0", "0", "0", "0", "0", "0", "1"],
            ["SouthParkElementary", "0", "0", "0", "0", "0", "0", "0", "0"],
        ])


class TheRuleSwitches(unittest.TestCase):
    def switched(self, **on):
        sets = ", ".join(f"{k} = {'true' if v else 'false'}" for k, v in on.items())
        return sql(f"{HER_FIVE_ON}; update reasoning set {sets}; {SUMMARY}")[0][0]

    def test_all_off_concludes_nothing(self):
        self.assertEqual(self.switched(inverse_is_on=False, symmetric_is_on=False, chain_is_on=False,
                                       domain_range_is_on=False, disjoint_is_on=False),
                         "10 stated facts, 0 conclusions, 0 contradictions")

    def test_each_rule_takes_its_own_conclusions_with_it(self):
        self.assertEqual(self.switched(inverse_is_on=False), "10 stated facts, 6 conclusions, 0 contradictions")
        self.assertEqual(self.switched(symmetric_is_on=False), "10 stated facts, 7 conclusions, 0 contradictions")
        self.assertEqual(self.switched(chain_is_on=False), "10 stated facts, 7 conclusions, 0 contradictions")
        self.assertEqual(self.switched(domain_range_is_on=False), "10 stated facts, 7 conclusions, 0 contradictions")

    def test_the_parenthood_is_there_whatever_the_rule_says_and_the_parent_count_follows_the_rule(self):
        # Owner, 2026-12-03: a card's count is what its card lists. Stan's parenthood row is there either way,
        # but "Stan is child of Randy" holds only once the Inverse rule concludes it, and so does his parent count.
        stan = ("select (select count(*) from vw_parenthoods where child = 'Stan'), parent_count "
                "from vw_individuals where individual_id = 'Stan'")
        self.assertEqual(sql(f"{HER_FIVE_ON}; update reasoning set inverse_is_on = false; {stan}"), [["1", "0"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {stan}"), [["1", "1"]])

    def test_a_parenthood_stated_from_the_childs_end(self):
        # Stan says he is Randy's child; nobody says Randy is Stan's parent. The Inverse rule concludes it,
        # and the Property chain rule then reads it: Marvin is still Stan's grandparent.
        from_child = ("update parenthoods set is_stated_as_parent_of = false, is_stated_as_child_of = true "
                      "where parenthood_id = 'Randy|isParentOf|Stan'")
        held = "select coalesce(parent_of_holds::text, ''), coalesce(parent_of_is_concluded::text, '') from vw_parenthoods where parenthood_id = 'Randy|isParentOf|Stan'"
        self.assertEqual(sql(f"{HER_FIVE_ON}; {from_child}; {held}"), [["true", "true"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {from_child}; {SUMMARY}")[0][0], "10 stated facts, 9 conclusions, 0 contradictions")
        self.assertEqual(sql(f"{HER_FIVE_ON}; {from_child}; update reasoning set inverse_is_on = false; {held}"), [["", ""]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {from_child}; update reasoning set inverse_is_on = false; "
                             f"select name from vw_grandparenthoods where is_concluded"), [["Marvin is grandparent of Shelly"]])

    def test_two_paths_between_the_same_two_people_are_one_grandparent(self):
        # Marvin is also Sharon's parent, and Sharon is Stan's: two paths from Marvin to Stan, one conclusion.
        more = ("insert into parenthoods (parenthood_id, reasoning, parent, child, is_stated_as_parent_of, is_stated_as_child_of) values "
                "('Marvin|isParentOf|Sharon', 'south-park', 'Marvin', 'Sharon', true, false), ('Sharon|isParentOf|Stan', 'south-park', 'Sharon', 'Stan', true, false); "
                "insert into grandparenthoods (grandparenthood_id, reasoning, upper_link, lower_link, path_number) values "
                "('extra', 'south-park', 'Marvin|isParentOf|Sharon', 'Sharon|isParentOf|Stan', 99)")
        self.assertEqual(sql(f"{HER_FIVE_ON}; {more}; select count(*) filter (where holds), count(*) filter (where is_concluded) "
                             f"from vw_grandparenthoods where grandparent = 'Marvin' and grandchild = 'Stan'"), [["2", "1"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {more}; select grandchild_count from vw_individuals where individual_id = 'Marvin'"), [["2"]])


class TheAddedRules(unittest.TestCase):
    """Subproperty (a parent is an ancestor) and Transitive (an ancestor of an ancestor is an ancestor):
    the two rules this rebuild added, as her ontology concludes them."""

    def test_all_seven_rules_conclude_fourteen(self):
        self.assertEqual(sql(f"{ALL_ON}; {SUMMARY}"), [["10 stated facts, 14 conclusions, 0 contradictions", "t"]])
        self.assertEqual(sql(f"{ALL_ON}; {ANCESTORS}"), [["Marvin is ancestor of Randy"], ["Marvin is ancestor of Shelly"], ["Marvin is ancestor of Stan"],
                                                           ["Randy is ancestor of Shelly"], ["Randy is ancestor of Stan"]])
        self.assertEqual(sql(f"{ALL_ON}; select count_of_ancestors_from_parenthoods, count_of_ancestors_through_others, count_of_pending_ancestries, is_complete from vw_reasoning"),
                         [["3", "2", "0", "t"]])

    def test_each_of_the_two_alone(self):
        self.assertEqual(sql(f"update reasoning set subproperty_is_on = true; {SUMMARY}")[0][0], "10 stated facts, 3 conclusions, 0 contradictions")
        # An ancestor of an ancestor, with nobody an ancestor yet: nothing.
        self.assertEqual(sql(f"update reasoning set transitive_is_on = true; {SUMMARY}")[0][0], "10 stated facts, 0 conclusions, 0 contradictions")
        # A stated ancestor is what the Transitive rule can start from, with no parent in sight.
        stated = "update ancestries set is_stated = true where ancestry_id in ('Kyle|isAncestorOf|Marvin', 'Marvin|isAncestorOf|Stan')"
        self.assertEqual(sql(f"update reasoning set transitive_is_on = true; {stated}; {SUMMARY}")[0][0], "12 stated facts, 1 conclusions, 0 contradictions")
        self.assertEqual(sql(f"update reasoning set transitive_is_on = true; {stated}; select name from vw_ancestries where is_concluded_through_others"),
                         [["Kyle is ancestor of Stan"]])
        self.assertEqual(sql(f"{stated}; select name from vw_ancestries where is_concluded"), [], "and with the rule off, a stated ancestor concludes nothing")

    def test_a_student_is_a_person_by_the_subclass_rule(self):
        # Subclass (this rebuild's addition): a Student is a kind of Person. Shelly attends the school: the Domain and
        # range rule concludes she is a Student, and the Subclass rule that she is a Person. Stan is stated a Person,
        # so of him only Student is a conclusion.
        shelly = ("insert into enrollments (enrollment_id, reasoning, student, school) "
                  "values ('Shelly|attends|SouthParkElementary', 'south-park', 'Shelly', 'SouthParkElementary')")
        who = ("select individual_id, coalesce(is_student_concluded::text, ''), coalesce(is_person_concluded::text, '') "
               "from vw_individuals where is_student order by 1")
        self.assertEqual(sql(f"update reasoning set domain_range_is_on = true; {shelly}; {who}"), [["Shelly", "true", ""], ["Stan", "true", ""]])
        self.assertEqual(sql(f"update reasoning set domain_range_is_on = true, subclass_is_on = true; {shelly}; {who}"),
                         [["Shelly", "true", "true"], ["Stan", "true", ""]])
        self.assertEqual(sql(f"update reasoning set domain_range_is_on = true, subclass_is_on = true; {shelly}; {SUMMARY}")[0][0],
                         "11 stated facts, 4 conclusions, 0 contradictions")
        # A Student stated outright is a Person by the same rule, with the Domain and range rule off.
        self.assertEqual(sql("update reasoning set subclass_is_on = true; update individuals set is_asserted_student = true where individual_id = 'Kyle'; "
                             "select coalesce(is_person_concluded::text, '') from vw_individuals where individual_id = 'Kyle'"), [["true"]])

    def test_a_parent_known_only_from_the_childs_end_waits_for_the_inverse_rule(self):
        from_child = ("update parenthoods set is_stated_as_parent_of = false, is_stated_as_child_of = true "
                      "where parenthood_id = 'Marvin|isParentOf|Randy'")
        # Randy is child of Marvin says nothing about Marvin being a parent, so nothing about an ancestor, until Inverse is on.
        self.assertEqual(sql(f"{ADDED_ON}; {from_child}; {ANCESTORS}"), [["Randy is ancestor of Shelly"], ["Randy is ancestor of Stan"]])
        self.assertEqual(len(sql(f"{ADDED_ON}; {from_child}; update reasoning set inverse_is_on = true; {ANCESTORS}")), 5)

    def test_a_line_of_five_parents(self):
        # Fifteen pairs along the line of six, and Shelly under Randy and Marvin: seventeen, six of them parents.
        # The last link is stated from the child's end, so the whole line below Sharon waits for the Inverse rule.
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select count(*) filter (where holds), count(*) filter (where is_concluded_from_parenthood), "
                             f"count(*) filter (where is_concluded_through_others) from vw_ancestries"), [["17", "6", "11"]])
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select descendant_count from vw_individuals where individual_id = 'Marvin'"), [["6"]])
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select ancestor_count from vw_individuals where individual_id = 'SouthParkElementary'"), [["5"]])
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select count_of_pending_ancestries, is_complete from vw_reasoning"), [["0", "t"]])
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; update reasoning set inverse_is_on = false; select count(*) from vw_ancestries where holds"), [["12"]])
        # The same answer by another road: the closure of the parenthood rows (a recursive query, no rounds). With Inverse,
        # Subproperty and Transitive on and no ancestor stated outright, what the rounds conclude is what the closure holds,
        # person by person, however long the line.
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select count(*), count(*) filter (where descendant_count = recorded_descendant_count "
                             f"and ancestor_count = recorded_ancestor_count), max(recorded_descendant_count) from vw_individuals"), [["7", "7", "6"]])
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select count(*), max(hop_distance) from vw_parenthoods_closure"), [["17", "5"]])
        # The closure asks no rule: with every switch off it is the family tree as recorded, and the rules' own counts are zero.
        self.assertEqual(sql(f"{A_LINE_OF_FIVE}; select recorded_descendant_count, descendant_count from vw_individuals where individual_id = 'Marvin'"), [["6", "0"]])
        # Five links take three rounds of doubling (2, 4, 8): the far end holds after the third and not after the second.
        self.assertEqual(sql(f"{ALL_ON}; {A_LINE_OF_FIVE}; select coalesce(holds_after_round2::text, ''), coalesce(holds_after_round3::text, '') "
                             f"from vw_ancestries where ancestry_id = 'Marvin|isAncestorOf|SouthParkElementary'"), [["", "true"]])


class HerChanges(unittest.TestCase):
    def test_a_later_grade_level_is_the_current_one(self):
        add = ("insert into grade_level_records (grade_level_record_id, reasoning, individual, grade_level, stated_seq, is_on) "
               "values ('Stan|hasGradeLevel|11', 'south-park', 'Stan', 5, 11, true)")
        self.assertEqual(sql(f"{add}; select grade_level from vw_individuals where individual_id = 'Stan'"), [["5"]])
        self.assertEqual(sql(f"{add}; select name, is_current from vw_grade_level_records order by stated_seq"),
                         [["Stan has grade level 4", "f"], ["Stan has grade level 5", "t"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {add}; {SUMMARY}")[0][0], "10 stated facts, 9 conclusions, 0 contradictions")
        # As on her page: switching the latest one off does not bring the earlier one back.
        self.assertEqual(sql(f"{add}; update grade_level_records set is_on = false where stated_seq = 11; "
                             f"select coalesce(grade_level::text, ''), coalesce(has_grade_level::text, '') from vw_individuals where individual_id = 'Stan'"),
                         [["", "false"]])

    def test_stan_leaves_school(self):
        leave = ("delete from enrollments where student = 'Stan'; "
                 "update grade_level_records set is_on = false; update role_records set is_on = false")
        self.assertEqual(sql(f"{HER_FIVE_ON}; {leave}; select grade_level, role, is_person from vw_individuals where individual_id = 'Stan'"),
                         [["", "", "t"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {leave}; select count_of_schools from vw_reasoning"), [["0"]])

    def test_a_parent_who_is_also_the_spouse_is_a_contradiction(self):
        wed = ("insert into marriages (marriage_id, reasoning, partner_a, partner_b) "
               "values ('Stan|isSpouseOf|Randy', 'south-park', 'Stan', 'Randy')")
        self.assertEqual(sql(f"{HER_FIVE_ON}; {wed}; {SUMMARY}"), [["11 stated facts, 10 conclusions, 1 contradictions", "f"]])
        self.assertEqual(sql(f"{HER_FIVE_ON}; {wed}; select name from vw_parenthoods where is_contradiction"),
                         [["Randy is parent of Stan"]])
        # Stated Stan -> Randy: Randy is Stan's spouse only when the symmetric rule mirrors it.
        self.assertEqual(sql(f"{HER_FIVE_ON}; {wed}; update reasoning set symmetric_is_on = false; {SUMMARY}")[0][1], "t")


GRADE_FIVE_AND_A_WEDDING = (
    f"{HER_FIVE_ON}; "
    "insert into grade_level_records (grade_level_record_id, reasoning, individual, grade_level, stated_seq, is_on) "
    "values ('Stan|hasGradeLevel|11', 'south-park', 'Stan', 5, 11, true); "
    "insert into marriages (marriage_id, reasoning, partner_a, partner_b) "
    "values ('Stan|isSpouseOf|Randy', 'south-park', 'Stan', 'Randy')")


def postgres_answers(change: str) -> dict:
    """Every view after `change`, under the rulebook's field names, read inside the rolled-back transaction."""
    rulebook = live.load_rulebook(HERE)
    tables = {n: t for n, t in live.tables_of(rulebook).items() if n != "__meta__"}
    parts = ", ".join(f"'{n}', (select coalesce(jsonb_agg(x), '[]') from vw_{to_snake_case(n)} x)" for n in tables)
    (text,), = sql(f"{change}; select jsonb_build_object({parts})")
    got = json.loads(text)
    return {n: [{f["name"]: r.get(to_snake_case(f["name"])) for f in t["schema"]} for r in got[n]] for n, t in tables.items()}


def stored_rows() -> dict:
    return {n: [{f: r.get(f) for f in live.stored_fields(t)} for r in t["data"]]
            for n, t in live.tables_of(live.load_rulebook(HERE)).items()}


HER_FIVE = ("InverseIsOn", "SymmetricIsOn", "ChainIsOn", "DomainRangeIsOn", "DisjointIsOn")


def switched_on(rows: dict, rules=HER_FIVE) -> dict:
    rows = copy.deepcopy(rows)
    for r in rows["Reasoning"]:
        for rule in rules:
            r[rule] = True
    return rows


def a_line_of_five(rows: dict) -> dict:
    rows = switched_on(rows, HER_FIVE + ("SubpropertyIsOn", "TransitiveIsOn"))
    for parent, child, from_parent in (("Stan", "Kyle", True), ("Kyle", "Sharon", True), ("Sharon", "SouthParkElementary", False)):
        rows["Parenthoods"].append({"ParenthoodId": f"{parent}|isParentOf|{child}", "Reasoning": "south-park", "Parent": parent, "Child": child,
                                    "IsStatedAsParentOf": from_parent, "IsStatedAsChildOf": not from_parent})
    return rows


def grade_five_and_a_wedding(rows: dict) -> dict:
    rows = switched_on(rows)
    rows["GradeLevelRecords"].append({"GradeLevelRecordId": "Stan|hasGradeLevel|11", "Reasoning": "south-park", "Individual": "Stan",
                                      "GradeLevel": 5, "StatedSeq": 11, "IsOn": True})
    rows["Marriages"].append({"MarriageId": "Stan|isSpouseOf|Randy", "Reasoning": "south-park", "PartnerA": "Stan", "PartnerB": "Randy"})
    return rows


SCENARIOS = {  # name: (the change in Postgres, the same change to the stored rows)
    "as stored (her page starts with every rule off)": ("set local search_path = public", lambda rows: rows),
    "her five rules on": (HER_FIVE_ON, switched_on),
    "all seven rules on and a line of five parents": (f"{ALL_ON}; {A_LINE_OF_FIVE}", a_line_of_five),
    "grade five and a parent who is a spouse": (GRADE_FIVE_AND_A_WEDDING, grade_five_and_a_wedding),
}


class EveryEngineAgrees(unittest.TestCase):
    """Postgres (the views), TypeScript (the SDK's evaluate), Python and OWL compute every cell alike,
    compared by the harness's own compare_values, in each scenario."""

    def compare(self, substrates):
        for name, (change, rows_after) in SCENARIOS.items():
            with self.subTest(scenario=name):
                rows = rows_after(stored_rows())
                answers = {"effortless-postgres": postgres_answers(change)}
                answers.update({s: live.evaluate(HERE, s, rows)["tables"] for s in substrates})
                result = live.compare(HERE, answers)
                self.assertGreater(result["cells"], 400)
                self.assertEqual(result["missingRows"], [])
                self.assertEqual(result["differing"], [], json.dumps(result["differing"][:6], indent=1))

    def test_postgres_typescript_and_python(self):
        self.compare(("effortless-typescript", "effortless-python"))

    # OWL too, on the same rows handed to it live.
    def test_owl_on_live_rows(self):
        self.compare(("effortless-owl",))


class TheFile(unittest.TestCase):
    def test_these_tests_never_load_the_projects_own_database(self):
        # Found 2026-11-28: these tests loaded erb_talismans_southpark_sdlaf again from the file, while the
        # South Park app was running and keeping that database level with its live rows. The app's model
        # page then failed ("The engine computed no row ...") until it was restarted.
        self.assertNotEqual(DB.rsplit("/", 1)[-1], erb_project.db_name(HERE.name))

    def test_is_in_the_layout(self):
        run = subprocess.run([sys.executable, str(REPO / "scripts" / "rulebook_layout.py"), "--check", str(RULEBOOK)],
                             capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_every_grandparenthood_candidate_is_there(self):
        # The candidates are every ordered pair of two different parenthoods: nothing about the family decides them.
        self.assertEqual(sql("select (select count(*) from vw_parenthoods) * ((select count(*) from vw_parenthoods) - 1) = (select count(*) from vw_grandparenthoods) "
                             "and not exists (select 1 from vw_parenthoods u join vw_parenthoods l on l.parenthood_id <> u.parenthood_id where not exists "
                             "(select 1 from vw_grandparenthoods g where g.upper_link = u.parenthood_id and g.lower_link = l.parenthood_id))"),
                         [["t"]])


    def test_every_ancestry_candidate_is_there(self):
        # Every ordered pair of two different individuals, and every two ancestries that meet with the ancestry they make up.
        self.assertEqual(sql("select (select count(*) from vw_individuals), (select count(*) from vw_ancestries), (select count(*) from vw_ancestry_paths), "
                             "(select count(*) from vw_ancestry_paths p join vw_ancestries u on u.ancestry_id = p.upper join vw_ancestries l on l.ancestry_id = p.lower "
                             "join vw_ancestries w on w.ancestry_id = p.whole where u.descendant = l.ancestor and w.ancestor = u.ancestor and w.descendant = l.descendant)"),
                         [["7", "42", "210", "210"]])


if __name__ == "__main__":
    unittest.main()
