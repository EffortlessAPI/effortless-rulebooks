#!/usr/bin/env python3
"""Sets how many rounds the rulebook's reasoning applies, by writing the fields of each round.

Her page's reasoner loops: every rule is applied to everything known, again, until nothing is new. A rulebook's
fields form a DAG, so the loop is unrolled: one round is five fields (Firings.FirstHoldsAfterRound<n-1>,
SecondHoldsAfterRound<n-1> and FiredInRound<n>Unit; Statements.CountOfFiringsInRound<n> and HoldsAfterRound<n>),
each reading the round before; the last round's "holds" is Statements.Holds itself. A rule application that fires
in one round fires in every later one (what holds goes on holding), so a fact holds after round n when it is in
effect or round n's count is not zero: no round reads the "holds" of the round before for the same fact, and what
the explainer opens behind a conclusion is its rule application, not a ladder of rounds. Graphs.IsComplete counts
what a further round would conclude, so too few rounds is said on the page, never passed over; this tool is how
more are added.

    python3 tools/set-rounds.py           say how many rounds the rulebook and the town have
    python3 tools/set-rounds.py 8         write the fields for eight rounds (and remove a ninth if there is one)

The town (talismans-southpark-sdlaf/) applies its Transitive rule in rounds too (Ancestries.CountOfPathsInRound<n>
and HoldsAfterRound<n>, AncestryPaths.Upper/LowerHoldsAfterRound<n-1> and FiresInRound<n>Unit), and the two always
have the same number: this tool writes both. With the same number the town reaches at least as far as the ontology
(its parent links need no round of their own), so whenever the ontology's Graphs.IsComplete is true the two say
the same. Its Reasoning.CountOfPendingAncestries says when the town's rounds were not enough.

It writes the two rulebook files' schema and the Postgres steps' memo_fields in the two effortless.json files, and
nothing else: run `effortless build` in the town and then here afterwards. A two-premise rule doubles its reach
each round, so a transitive property reaches 2^(n-1) links by round n (the town's 2^n). Firings.OrderKey holds the
round times 10^15 and must stay under 2^53: at most 8.
"""
import json
import re
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT.parent.parent / "scripts"))
import rulebook_layout  # noqa: E402  the platform's one rulebook file layout

import os  # noqa: E402
# The project's own two files; RULEBOOK_PATH and EFFORTLESS_JSON name copies (the test of this tool works on copies).
RULEBOOK = Path(os.environ.get("RULEBOOK_PATH") or PROJECT / "effortless-rulebook" / "effortless-rulebook.json")
BUILD = Path(os.environ.get("EFFORTLESS_JSON") or PROJECT / "effortless.json")
# The town's two files; SDLAF_RULEBOOK_PATH and SDLAF_EFFORTLESS_JSON name copies.
TOWN = Path(os.environ.get("SDLAF_RULEBOOK_PATH") or PROJECT / "talismans-southpark-sdlaf" / "effortless-rulebook" / "talismans-southpark-sdlaf-rulebook.json")
TOWN_BUILD = Path(os.environ.get("SDLAF_EFFORTLESS_JSON") or PROJECT / "talismans-southpark-sdlaf" / "effortless.json")
MOST = 8
ORDINAL = {1: "first", 2: "second", 3: "third", 4: "fourth", 5: "fifth", 6: "sixth", 7: "seventh", 8: "eighth", 9: "ninth"}
NUMBER = {1: "one", 2: "two", 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight"}
OPEN = (" Blank when nothing states or concludes it: not known, never FALSE (open world: removing a statement "
        "does not say that its opposite is true).")
ROUND_FIELD = re.compile(r"^(CountOfFiringsInRound|HoldsAfterRound|FirstHoldsAfterRound|SecondHoldsAfterRound|FiredInRound)(\d+)(Unit)?$")
TOWN_ROUND_FIELD = re.compile(r"^(CountOfPathsInRound|HoldsAfterRound|UpperHoldsAfterRound|LowerHoldsAfterRound|FiresInRound)(\d+)(Unit)?$")


def field(name, kind, datatype, formula, description, nullable=True):
    return {"name": name, "datatype": datatype, "type": kind, "nullable": nullable, "Description": description, "formula": formula}


def rounds_of(rulebook):
    return max(int(m.group(2)) for f in rulebook["Statements"]["schema"] if (m := ROUND_FIELD.match(f["name"])) and m.group(1) == "CountOfFiringsInRound")


def replace_block(rulebook, table, new_fields, anchor, pattern=ROUND_FIELD):
    """The table's round fields, replaced by `new_fields` where the first of them stood (or after `anchor`)."""
    schema = rulebook[table]["schema"]
    old = [f["name"] for f in schema if pattern.match(f["name"])]
    at = next((i for i, f in enumerate(schema) if f["name"] in old), None)
    kept = [f for f in schema if f["name"] not in old]
    if at is None:
        at = next(i for i, f in enumerate(kept) if f["name"] == anchor) + 1
    else:
        at = sum(1 for f in schema[:at] if f["name"] not in old)
    rulebook[table]["schema"] = kept[:at] + new_fields + kept[at:]
    gone = set(old) - {f["name"] for f in new_fields}
    for row in rulebook[table]["data"]:
        for name in gone:
            row.pop(name, None)


def replace_two_blocks(rulebook, table, pattern, unit_prefix, lookups, units):
    """A table of rule applications holds two blocks of round fields: the lookups of the rounds before, and the
    units of each round (named `unit_prefix`<n>Unit). Each block is replaced where it stood."""
    is_unit = lambda f: f["name"].startswith(unit_prefix) and pattern.match(f["name"])
    is_lookup = lambda f: pattern.match(f["name"]) and not is_unit(f)
    out, placed_lookups, placed_units = [], False, False
    for f in rulebook[table]["schema"]:
        if is_lookup(f):
            if not placed_lookups:
                out += lookups
                placed_lookups = True
        elif is_unit(f):
            if not placed_units:
                out += units
                placed_units = True
        else:
            out.append(f)
    if not (placed_lookups and placed_units):
        raise SystemExit(f"{table} has no round fields to replace: this tool changes the number of rounds of a rulebook that has them")
    rulebook[table]["schema"] = out
    names = {f["name"] for f in out}
    for row in rulebook[table]["data"]:
        for name in [k for k in row if pattern.match(k) and k not in names]:
            row.pop(name)


def set_formula(rulebook, table, name, formula, description=None):
    f = next(f for f in rulebook[table]["schema"] if f["name"] == name)
    f["formula"] = formula
    if description is not None:
        f["Description"] = description


def write_rounds(rulebook, n):
    statements, lookups, fired = [], [], []
    for r in range(1, n + 1):
        statements.append(field(f"CountOfFiringsInRound{r}", "aggregation", "integer",
                                f"=SUMIFS(Firings!{{{{FiredInRound{r}Unit}}}}, Firings!{{{{Target}}}}, {{{{StatementId}}}})",
                                f"Rule applications that conclude this fact by the {ORDINAL[r]} round: those whose premises hold after the round before. "
                                f"One that fires in a round fires in every later round."))
        if r < n:
            statements.append(field(f"HoldsAfterRound{r}", "calculated", "boolean",
                                    f"=IF(OR({{{{IsInEffect}}}}, {{{{CountOfFiringsInRound{r}}}}} > 0), TRUE())",
                                    f"TRUE when the fact is in effect or a rule has concluded it by the end of the {ORDINAL[r]} round." + OPEN))
        first = "{{FirstIsInEffect}}" if r == 1 else f"{{{{FirstHoldsAfterRound{r - 1}}}}}"
        second = "{{SecondIsInEffect}}" if r == 1 else f"{{{{SecondHoldsAfterRound{r - 1}}}}}"
        known = "facts that are in effect" if r == 1 else f"what holds after the {ORDINAL[r - 1]} round"
        fired.append(field(f"FiredInRound{r}Unit", "calculated", "integer",
                           f'=IF(AND({{{{RuleEnabled}}}}, {first}, OR({{{{Second}}}} = "", {second})), 1, 0)',
                           f"1 when the rule is on and this application's premises are among {known}: it fires in the {ORDINAL[r]} round.",
                           nullable=False))
        if r < n:
            for which, link in (("First", "premise"), ("Second", "second premise")):
                lookups.append(field(f"{which}HoldsAfterRound{r}", "lookup", "boolean",
                                     f"=INDEX(Statements!{{{{HoldsAfterRound{r}}}}}, MATCH({{{{{which}}}}}, Statements!{{{{StatementId}}}}, 0))",
                                     f"Whether the {link} holds after the {ORDINAL[r]} round."))
    replace_block(rulebook, "Statements", statements, "IsNextToAdd")
    replace_two_blocks(rulebook, "Firings", ROUND_FIELD, "FiredInRound", lookups, fired)

    times = f"{NUMBER[n]} times over"
    set_formula(rulebook, "Statements", "Holds", f"=IF(OR({{{{IsInEffect}}}}, {{{{CountOfFiringsInRound{n}}}}} > 0), TRUE())",
                f"TRUE when in effect or concluded by an enabled rule; the graph draws it. Every rule is applied to everything known, {times}, "
                f"as her page's own reasoner loops (CountOfFiringsInRound1 to {n}); Graphs.IsComplete says whether one more round would add anything." + OPEN)
    set_formula(rulebook, "Statements", "ConcludedRound",
                "=IF({{IsInEffect}}, 0, " + "".join(f"IF({{{{HoldsAfterRound{r}}}}}, {r}, " for r in range(1, n)) + f"IF({{{{Holds}}}}, {n}, 0)" + ")" * n)
    set_formula(rulebook, "Statements", "PendingUnit", "=IF({{CountOfPendingFirings}} > 0, 1, 0)",
                f"1 when the rules that are on conclude this fact, and {NUMBER[n]} rounds did not reach it.")
    set_formula(rulebook, "Firings", "FiredUnit", f"={{{{FiredInRound{n}Unit}}}}", f"1 when this application fires in one of the {NUMBER[n]} rounds.")
    set_formula(rulebook, "Firings", "Round", "=" + "".join(f"IF({{{{FiredInRound{r}Unit}}}} = 1, {r}, " for r in range(1, n + 1)) + "0" + ")" * n)
    set_formula(rulebook, "Firings", "PendingUnit",
                '=IF(AND({{RuleEnabled}}, {{FirstHolds}}, OR({{Second}} = "", {{SecondHolds}}), NOT({{TargetHolds}})), 1, 0)',
                f"1 when the rule is on and the premises hold, and the conclusion does not: {NUMBER[n]} rounds were not enough to reach it.")
    set_formula(rulebook, "Graphs", "CountOfPendingConclusions", "=SUMIFS(Statements!{{PendingUnit}}, Statements!{{Graph}}, {{GraphId}})",
                f"Facts the rules that are on conclude and {NUMBER[n]} rounds did not reach.")
    order = [f["name"] for f in rulebook["Graphs"]["schema"]]
    for i, row in enumerate(rulebook["Graphs"]["data"]):
        row["Rounds"] = n
        rulebook["Graphs"]["data"][i] = {k: row[k] for k in order if k in row} | {k: v for k, v in row.items() if k not in order}


def number_orders(rulebook):
    """'Order N.' at the head of every computed field's description: how many fields deep its formula reads."""
    tables = [t for t, v in rulebook.items() if isinstance(v, dict) and "schema" in v]
    fields = {(t, f["name"]): f for t in tables for f in rulebook[t]["schema"]}
    ref = re.compile(r"(?:([A-Za-z_][A-Za-z0-9_]*)!)?\{\{([A-Za-z0-9_]+)\}\}")
    depth = {}

    def order(key, trail=()):
        if key in depth:
            return depth[key]
        f = fields[key]
        if "formula" not in f:
            depth[key] = 0
            return 0
        if key in trail:
            raise SystemExit("The fields read each other in a circle: " + " -> ".join(".".join(k) for k in trail + (key,)))
        deps = set()
        for table, name in ref.findall(f["formula"]):
            dep = (table or key[0], name)
            if dep not in fields:
                raise SystemExit(f"{key[0]}.{key[1]} names {dep[0]}.{dep[1]}, which is no field of the rulebook")
            deps.add(dep)
        depth[key] = 1 + max((order(d, trail + (key,)) for d in deps), default=0)
        return depth[key]

    for key, f in fields.items():
        if "formula" in f and not key[0].startswith("ERB"):
            f["Description"] = f"Order {order(key)}. " + re.sub(r"^Order \d+\.\s*", "", f.get("Description") or "")


def set_memo_fields(build, count, n):
    """The Postgres step caches each round's count (memo_fields, `count` is <Table>.<Field> without the round's
    number); without it a round costs the one before, squared. The rounds stay where the first of them stood."""
    text = build.read_text(encoding="utf-8")
    found = re.search(r"memo_fields=([A-Za-z0-9_.,]+)", text)
    if not found:
        raise SystemExit(f"{build}: the rulebook-to-postgres step names no memo_fields")
    names = found.group(1).split(",")
    is_round = re.compile(rf"^{re.escape(count)}\d+$").match
    if not any(is_round(m) for m in names):
        raise SystemExit(f"{build}: memo_fields names no {count}<n>")
    at = sum(1 for m in names[:next(i for i, m in enumerate(names) if is_round(m))] if not is_round(m))
    kept = [m for m in names if not is_round(m)]
    fields = kept[:at] + [f"{count}{r}" for r in range(1, n + 1)] + kept[at:]
    build.write_text(text.replace(found.group(0), "memo_fields=" + ",".join(fields)), encoding="utf-8")


def town_rounds_of(town):
    return max(int(m.group(2)) for f in town["Ancestries"]["schema"] if (m := TOWN_ROUND_FIELD.match(f["name"])) and m.group(1) == "CountOfPathsInRound")


def set_description(rulebook, table, pattern, text):
    """One sentence of a table's description, which names the number of rounds, written for the new number."""
    description, found = re.subn(pattern, text, rulebook[table]["Description"])
    if found != 1:
        raise SystemExit(f"{table}'s description no longer says /{pattern}/: write this tool's sentence for it again")
    rulebook[table]["Description"] = description


def write_town_rounds(town, n):
    """The town's Transitive rule in n rounds. Its first round joins the ancestries that hold before any round (stated,
    or a parent with the Subproperty rule on), so round r reaches every line of up to 2^r links."""
    ancestries, lookups, fires = [], [], []
    for r in range(1, n + 1):
        before = "{{HoldsDirectly}}" if r == 1 else f"{{{{HoldsAfterRound{r - 1}}}}}"
        ancestries.append(field(f"CountOfPathsInRound{r}", "aggregation", "integer",
                                f"=SUMIFS(AncestryPaths!{{{{FiresInRound{r}Unit}}}}, AncestryPaths!{{{{Whole}}}}, Ancestries!{{{{AncestryId}}}})",
                                f"Paths that conclude this ancestry in the {ORDINAL[r]} round.", nullable=False))
        ancestries.append(field(f"HoldsAfterRound{r}", "calculated", "boolean",
                                f"=IF(OR({before}, {{{{CountOfPathsInRound{r}}}}} > 0), TRUE())",
                                f"TRUE when the ancestry holds by the end of the {ORDINAL[r]} round: every line of up to {2 ** r} links. "
                                "TRUE or not known, never FALSE."))
        if r < n:
            for which in ("Upper", "Lower"):
                lookups.append(field(f"{which}HoldsAfterRound{r}", "lookup", "boolean",
                                     f"=INDEX(Ancestries!{{{{HoldsAfterRound{r}}}}}, MATCH({{{{{which}}}}}, Ancestries!{{{{AncestryId}}}}, 0))",
                                     f"Whether the {which.lower()} ancestry holds after the {ORDINAL[r]} round."))
        upper, lower = ("{{UpperHoldsDirectly}}", "{{LowerHoldsDirectly}}") if r == 1 else \
            (f"{{{{UpperHoldsAfterRound{r - 1}}}}}", f"{{{{LowerHoldsAfterRound{r - 1}}}}}")
        fires.append(field(f"FiresInRound{r}Unit", "calculated", "integer",
                           f"=IF(AND({{{{TransitiveIsOn}}}}, {upper}, {lower}), 1, 0)",
                           f"1 when the Transitive rule is on and both halves hold going into the {ORDINAL[r]} round.", nullable=False))
    replace_block(town, "Ancestries", ancestries, "HoldsDirectly", TOWN_ROUND_FIELD)
    replace_two_blocks(town, "AncestryPaths", TOWN_ROUND_FIELD, "FiresInRound", lookups, fires)
    set_formula(town, "Ancestries", "Holds", f"=IF({{{{HoldsAfterRound{n}}}}}, TRUE())")
    set_formula(town, "Ancestries", "IsPending", "={{CountOfPendingPaths}} > 0",
                f"True when the Transitive rule concludes this ancestry and {NUMBER[n]} rounds did not reach it.")
    set_formula(town, "AncestryPaths", "PendingUnit", "=IF(AND({{TransitiveIsOn}}, {{UpperHolds}}, {{LowerHolds}}, NOT({{WholeHolds}})), 1, 0)",
                f"1 when the Transitive rule is on and both halves hold, and the whole does not: {NUMBER[n]} rounds were not enough to reach it.")
    set_formula(town, "Reasoning", "CountOfPendingAncestries",
                "=COUNTIFS(Ancestries!{{Reasoning}}, Reasoning!{{ReasoningId}}, Ancestries!{{IsPending}}, TRUE())",
                f"Ancestors the Transitive rule concludes and {NUMBER[n]} rounds did not reach (a line of more than {2 ** n} links).")
    following = ORDINAL[n + 1]
    set_description(town, "Ancestries", r"The Transitive rule is applied in \w+ rounds?, each doubling the reach, and Reasoning\.IsComplete says whether an? \w+ would add anything\.",
                    f"The Transitive rule is applied in {NUMBER[n]} rounds, each doubling the reach, and Reasoning.IsComplete says whether "
                    f"{'an' if following[0] in 'aeiou' else 'a'} {following} would add anything.")
    set_description(town, "AncestryPaths", r"so the reach doubles[^.]*\.",
                    f"so the reach doubles: two links after the first, four after the second, up to {2 ** n} after the {ORDINAL[n]}.")


def main(argv):
    rulebook = rulebook_layout.parse(RULEBOOK.read_text(encoding="utf-8"))
    town = rulebook_layout.parse(TOWN.read_text(encoding="utf-8"))
    have, town_has = rounds_of(rulebook), town_rounds_of(town)
    if not argv:
        print(f"{RULEBOOK.name} applies every rule {have} times; {TOWN.name} applies its Transitive rule {town_has} times.")
        if have != town_has:
            print("They differ: run this tool with the number both should have.")
            return 1
        return 0
    if len(argv) != 1 or not argv[0].isdigit() or not 1 <= int(argv[0]) <= MOST:
        raise SystemExit(f"Give the number of rounds, 1 to {MOST} (Firings.OrderKey holds the round times 10^15 and must stay under 2^53).")
    n = int(argv[0])
    if not any(f["name"] == "Rounds" for f in rulebook["Graphs"]["schema"]):
        schema = rulebook["Graphs"]["schema"]
        at = next(i for i, f in enumerate(schema) if f["name"] == "NoConclusionsText") + 1
        schema.insert(at, {"name": "Rounds", "datatype": "integer", "type": "raw", "nullable": False,
                           "Description": "How many times over every rule is applied (tools/set-rounds.py writes the fields of each round and this number)."})
    write_rounds(rulebook, n)
    number_orders(rulebook)
    write_town_rounds(town, n)
    rulebook_layout.write_rulebook(rulebook, RULEBOOK)
    rulebook_layout.write_rulebook(town, TOWN)
    set_memo_fields(BUILD, "Statements.CountOfFiringsInRound", n)
    set_memo_fields(TOWN_BUILD, "Ancestries.CountOfPathsInRound", n)
    print(f"{RULEBOOK.name}: {have} rounds before, {n} now. {TOWN.name}: {town_has} before, {n} now. "
          "Run effortless build in talismans-southpark-sdlaf/, then here.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
