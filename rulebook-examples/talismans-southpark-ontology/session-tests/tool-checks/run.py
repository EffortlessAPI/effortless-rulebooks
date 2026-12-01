#!/usr/bin/env python3
"""Recheck four tool defects the first session reported, on today's catalog tools.

    python3 tool-checks/run.py

Each check builds a rulebook of a few rows, runs one catalog tool on it and looks at what
came back. The verdicts are "still there" or "not reproduced"; a defect that is not
reproduced on a three-row probe may still exist on a larger rulebook.
"""

from __future__ import annotations

import datetime
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402


def chain_rulebook():
    """Three items in a chain: b follows a, c follows b. Holds passes down the chain."""
    return erb.rulebook("probe", "A three-row chain.", {
        "Items": erb.table("Items in a chain.", [
            erb.raw("ItemId"),
            erb.calc("Name", "string", "={{ItemId}}", nullable=False),
            erb.raw("Label"),
            erb.raw("Seed", "boolean"),
            erb.rel("Previous", "Items", nullable=True),
            erb.calc("Trimmed", "string", "=TRIM({{Label}})"),
            erb.lookup("PreviousSeed", "boolean", "Previous", "Items", "ItemId", "Seed"),
            erb.lookup("PreviousHolds", "boolean", "Previous", "Items", "ItemId", "Holds"),
            erb.calc("Holds", "boolean", "=OR({{Seed}}, {{PreviousHolds}})"),
        ], [
            {"ItemId": "a", "Label": "  a  ", "Seed": True, "Previous": None},
            {"ItemId": "b", "Label": " b", "Seed": False, "Previous": "a"},
            {"ItemId": "c", "Label": "c ", "Seed": False, "Previous": "b"},
        ]),
    }, [("title", "probe")])


def from_to_rulebook():
    return erb.rulebook("probe", "Fields named From and To.", {
        "Places": erb.table("Places.", [erb.raw("PlaceId"), erb.calc("Name", "string", "={{PlaceId}}", nullable=False)],
                            [{"PlaceId": "a"}, {"PlaceId": "b"}]),
        "Hops": erb.table("Hops.", [
            erb.raw("HopId"),
            erb.calc("Name", "string", "={{HopId}}", nullable=False),
            erb.rel("From", "Places"), erb.rel("To", "Places"),
            erb.calc("Label", "string", '=CONCAT({{From}}, " to ", {{To}})'),
        ], [{"HopId": "h1", "From": "a", "To": "b"}]),
    }, [("title", "probe")])


def run_tool(tool, doc, work: Path):
    """Run a catalog tool on `doc` in a temporary project; return the folder it wrote into."""
    cli = shutil.which("effortless")
    if not cli:
        raise SystemExit("The effortless CLI is not installed: npm install -g @effortlessapi/cli")
    subprocess.run([cli, "-init"], cwd=work, capture_output=True, text=True, timeout=600)
    out = work / tool
    out.mkdir()
    erb.write_rulebook(doc, out / "rulebook.json")
    run = subprocess.run([cli, tool, "-i", "rulebook.json"], cwd=out, capture_output=True, text=True, timeout=1200)
    erb._note_version(run.stdout)
    if run.returncode != 0:
        raise SystemExit(f"{tool} failed:\n{run.stdout[-2000:]}\n{run.stderr[-2000:]}")
    return out


def main():
    checks = []

    with tempfile.TemporaryDirectory(prefix="erb-check-") as tmp:
        out = run_tool("compile-rulebook", from_to_rulebook(), Path(tmp))
        label = json.loads((out / "rulebook.json").read_text(encoding="utf-8"))["Hops"]["data"][0].get("Label")
        checks.append({
            "defect": "Fields named From and To make compile-rulebook exit successfully with no output",
            "transcript_line": 185,
            "verdict": "not reproduced" if label == "a to b" else "still there",
            "seen": f"Hops.Label came back as {label!r}",
        })

    with tempfile.TemporaryDirectory(prefix="erb-check-") as tmp:
        out = run_tool("compile-rulebook", chain_rulebook(), Path(tmp))
        compiled = {r["ItemId"]: r for r in json.loads((out / "rulebook.json").read_text(encoding="utf-8"))["Items"]["data"]}

    with tempfile.TemporaryDirectory(prefix="erb-check-") as tmp:
        out = run_tool("rulebook-to-owl", chain_rulebook(), Path(tmp))
        rules = (out / "src" / "rules.shacl.ttl").read_text(encoding="utf-8")
        trim_line = next((line.strip() for line in rules.splitlines() if "REPLACE(" in line and "s+" in line), "")
        # In a Turtle string a regex backslash has to be written four times to reach SPARQL as two.
        doubled = "\\\\\\\\s+" in trim_line
        checks.append({
            "defect": "The TRIM rule's regex loses its backslash in the generated Turtle",
            "transcript_line": 20,
            "verdict": "not reproduced" if doubled else "still there",
            "seen": trim_line,
        })
        groups = sorted(set(re.findall(r'erb:fixpointGroup "([^"]+)"', rules)))
        checks.append({
            "defect": "Generated OWL rules give wrong values when a field depends on itself through other rows",
            "transcript_line": 21,
            "verdict": "changed, values not checked here" if groups else "still there",
            "seen": (f"the rules now mark fixed-point groups {groups} and wait for the row they read"
                     if groups else "no fixed-point group in the generated rules"),
        })
        manifest = json.loads((out / "src" / "manifest.json").read_text(encoding="utf-8"))
        checks.append({
            "defect": "Generated OWL uses one fixed namespace",
            "transcript_line": 19,
            "verdict": "not settled here",
            "seen": ("the namespace is made from the rulebook's name and manifest.json marks it a placeholder; whether a real "
                     f"ontology IRI and external terms can be set was not explored: {json.dumps(manifest.get('ontology'))}"),
        })

    with tempfile.TemporaryDirectory(prefix="erb-check-") as tmp:
        out = run_tool("rulebook-to-xlsx", chain_rulebook(), Path(tmp))
        workbook = next(out.glob("*.xlsx"))
        formulas = []
        with zipfile.ZipFile(workbook) as z:
            for name in z.namelist():
                if name.startswith("xl/worksheets/") and name.endswith(".xml"):
                    formulas += re.findall(r"<f[^>]*>([^<]*MATCH[^<]*)</f>", z.read(name).decode("utf-8"))
        single_cell = [f for f in formulas if re.search(r"INDEX\([A-Z]+\d+, MATCH\([A-Z]+\d+,\s*[A-Z]+\d+,", f)]
        checks.append({
            "defect": "Excel: a lookup into the same table is written against a single cell and returns nothing",
            "transcript_line": 398,
            "verdict": "still there" if single_cell else "not reproduced",
            "seen": (f"{len(single_cell)} of {len(formulas)} lookup formulas index one cell, for example {single_cell[0]!r}; "
                     f"compile-rulebook gives Holds = {compiled['b']['Holds']} for row b, which this formula cannot reach"
                     if single_cell else f"{len(formulas)} lookup formulas, none against a single cell"),
        })

    result = {"run_on": datetime.date.today().isoformat(), "catalog_tools": dict(erb.TOOL_VERSIONS), "checks": checks}
    erb.write_json(HERE / "results.json", result)
    for check in checks:
        print(f"{check['verdict']:34} {check['defect']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
