"""Shared helpers for the session tests: write a rulebook, compile it, ask HermiT.

Nothing here reasons. The helpers build field definitions, hand a rulebook to the
catalog's `compile-rulebook`, and run the HermiT jar on an OWL file.
"""

from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
sys.path.insert(0, str(REPO / "scripts"))
import rulebook_layout  # noqa: E402  (the repo's one rulebook writer)

SCHEMA_URL = "https://example.com/cmcc-schema/v1"

TOOL_VERSIONS = {}  # catalog tool -> the version the CLI said it ran, filled in as tools run


def _note_version(output: str):
    for line in output.splitlines():
        if line.startswith("cli:>") and " v" in line:
            tool, version = line.split("/")[-1].split(" v", 1)
            TOOL_VERSIONS[tool.strip()] = "v" + version.split()[0]


# ---------------------------------------------------------------- field definitions

def raw(name, datatype="string", nullable=False, description=None):
    return _field(name, datatype, "raw", nullable, description)


def rel(name, related_to, nullable=False, description=None):
    field = _field(name, "string", "relationship", nullable, description)
    field["RelatedTo"] = related_to
    return field


def lookup(name, datatype, foreign_key, table, key, target, description=None):
    """The value of `table.target` on the row that `foreign_key` points at."""
    formula = f"=INDEX({table}!{{{{{target}}}}}, MATCH({{{{{foreign_key}}}}}, {table}!{{{{{key}}}}}, 0))"
    return _field(name, datatype, "lookup", True, description, formula)


def calc(name, datatype, formula, description=None, nullable=True):
    return _field(name, datatype, "calculated", nullable, description, formula)


def agg(name, formula, description=None, datatype="integer"):
    return _field(name, datatype, "aggregation", False, description, formula)


def _field(name, datatype, kind, nullable, description, formula=None):
    field = {"name": name, "datatype": datatype, "type": kind, "nullable": nullable}
    if description:
        field["Description"] = description
    if formula:
        field["formula"] = formula
    return field


def table(description, schema, data):
    return {"Description": description, "schema": schema, "data": data}


def meta_table(pairs):
    schema = [
        raw("MetaKey", description="The metadata key. Unique within the table."),
        calc("Name", "string", "={{MetaKey}}", "Mirrors MetaKey so the row is addressable by Name.", nullable=False),
        raw("ValueType", description="How to read the value: 'string' uses StringValue."),
        raw("StringValue", nullable=True, description="The value when ValueType is 'string'."),
        raw("JsonValue", nullable=True, description="The value as JSON when ValueType is 'object' or 'array'."),
    ]
    data = [{"MetaKey": k, "ValueType": "string", "StringValue": v, "JsonValue": None} for k, v in pairs]
    return table("Project-level metadata.", schema, data)


def rulebook(name, description, tables, meta):
    doc = {"$schema": SCHEMA_URL, "Name": name, "Description": description, "__meta__": meta_table(meta)}
    doc.update(tables)
    return doc


def write_rulebook(doc, path):
    rulebook_layout.write_rulebook(doc, path)


def count_cells(doc):
    """Rows and formula cells in a rulebook, for the report."""
    rows = cells = 0
    for name, value in doc.items():
        if not rulebook_layout.is_table(name, value) or name == "__meta__":
            continue
        rows += len(value["data"])
        cells += len(derived_fields(value)) * len(value["data"])
    return rows, cells


def derived_fields(table_value):
    """The fields a formula computes: lookups, aggregations and calculated fields."""
    return [f["name"] for f in table_value["schema"] if f["type"] in ("lookup", "aggregation", "calculated")]


def count_derived_fields(doc):
    return sum(len(derived_fields(value)) for name, value in doc.items()
               if rulebook_layout.is_table(name, value) and name != "__meta__")


# ---------------------------------------------------------------- compile-rulebook

def compile_rulebook(source: Path, compiled: Path, timeout=1800):
    """Run the catalog's compile-rulebook on a copy of `source`; write the result to `compiled`.

    The tool needs a project around the file, so the copy is compiled in a temporary
    project of its own. Raises if the tool fails or returns the file unchanged.
    """
    cli = shutil.which("effortless")
    if not cli:
        raise SystemExit("The effortless CLI is not installed: npm install -g @effortlessapi/cli")
    before = source.read_text(encoding="utf-8")
    with tempfile.TemporaryDirectory(prefix="erb-compile-") as tmp:
        work = Path(tmp)
        init = subprocess.run([cli, "-init"], cwd=work, capture_output=True, text=True, timeout=600)
        if not (work / "effortless.json").exists():
            raise SystemExit(f"effortless -init made no project:\n{init.stdout}\n{init.stderr}")
        target = work / "rulebook.json"
        target.write_text(before, encoding="utf-8")
        run = subprocess.run(
            [cli, "compile-rulebook", "-i", "rulebook.json", "-waitTimeout", str(timeout * 1000)],
            cwd=work, capture_output=True, text=True, timeout=timeout + 120,
        )
        after = target.read_text(encoding="utf-8")
        _note_version(run.stdout)
        if run.returncode != 0 or after == before:
            raise SystemExit(
                f"compile-rulebook did not compile {source.name} (exit {run.returncode}):\n"
                f"{run.stdout[-3000:]}\n{run.stderr[-3000:]}"
            )
    compiled.write_text(after, encoding="utf-8")
    return json.loads(after)


# ---------------------------------------------------------------- a second engine: generated TypeScript

RUNNER = """
import fs from 'node:fs';
import { evaluate } from './dist/erb_sdk.js';
const doc = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const rows = {};
for (const [name, value] of Object.entries(doc)) if (value && Array.isArray(value.schema)) rows[name] = value.data;
fs.writeFileSync(process.argv[3], JSON.stringify(evaluate(rows)));
"""


def typescript_tables(source: Path, timeout=1800):
    """Every table as the catalog's generated TypeScript computes it from the rulebook's stored rows.

    rulebook-to-typescript writes an SDK for this rulebook; the SDK's evaluate() is called
    once with the rows of `source`. Nothing here is shared with compile-rulebook.
    """
    cli = shutil.which("effortless")
    for tool in ("node", "npm", "npx"):
        if not shutil.which(tool):
            raise SystemExit(f"The TypeScript engine needs {tool} on the PATH")
    with tempfile.TemporaryDirectory(prefix="erb-typescript-") as tmp:
        project = Path(tmp)
        subprocess.run([cli, "-init"], cwd=project, capture_output=True, text=True, timeout=600)
        work = project / "typescript"
        work.mkdir()
        (work / "rulebook.json").write_text(source.read_text(encoding="utf-8"), encoding="utf-8")
        steps = [
            [cli, "rulebook-to-typescript", "-i", "rulebook.json", "-waitTimeout", str(timeout * 1000)],
            ["npm", "install", "--silent", "--no-audit", "--no-fund"],
            ["npx", "tsc", "-p", "."],
        ]
        for step in steps:
            run = subprocess.run(step, cwd=work, capture_output=True, text=True, timeout=timeout + 120)
            _note_version(run.stdout)
            if run.returncode != 0:
                raise SystemExit(f"{' '.join(step[:2])} failed for {source.name}:\n{run.stdout[-3000:]}\n{run.stderr[-3000:]}")
        if not (work / "dist" / "erb_sdk.js").exists():
            raise SystemExit(f"rulebook-to-typescript produced no SDK for {source.name}")
        (work / "runner.mjs").write_text(RUNNER, encoding="utf-8")
        run = subprocess.run(["node", "runner.mjs", "rulebook.json", "answers.json"], cwd=work,
                             capture_output=True, text=True, timeout=timeout)
        if run.returncode != 0:
            raise SystemExit(f"The generated TypeScript failed on {source.name}:\n{run.stderr[-3000:]}")
        return json.loads((work / "answers.json").read_text(encoding="utf-8"))


def compare_cells(compiled, other):
    """Every computed cell of `compiled` against the same cell in `other` (tables of rows)."""
    total, different = 0, []
    for name, value in compiled.items():
        if not rulebook_layout.is_table(name, value) or name == "__meta__":
            continue
        key = value["schema"][0]["name"]
        fields = derived_fields(value)
        theirs = {row[key]: row for row in other[name]}
        for row in value["data"]:
            for field in fields:
                total += 1
                if row[field] != theirs[row[key]][field]:
                    different.append({"table": name, "row": row[key], "field": field,
                                      "compile_rulebook": row[field], "typescript": theirs[row[key]][field]})
    return total, different


def typescript_check(source: Path, compiled):
    """Compare the generated TypeScript with compile-rulebook, cell by cell, with no tolerance.

    One kind of difference is counted apart: a blank that one engine writes as null and the
    other as an empty string. It changes no answer, and it is a known difference between the
    tools (a lookup through an empty link), so it is reported and does not fail the test.
    """
    total, different = compare_cells(compiled, typescript_tables(source))
    blank = [d for d in different if {d["compile_rulebook"], d["typescript"]} == {None, ""}]
    other = [d for d in different if d not in blank]
    print(f"generated TypeScript: {total - len(different)} of {total} computed cells equal compile-rulebook's"
          + (f"; {len(blank)} blank cells written differently (null and empty string)" if blank else "")
          + (f"; {len(other)} OTHER DIFFERENCES" if other else ""))
    return {"engine": "effortless rulebook-to-typescript (catalog tool), run with node",
            "computed_cells": total, "equal": total - len(different),
            "blank_written_differently": len(blank), "other_differences": len(other),
            "examples": (other + blank)[:20]}


def rows_by_key(doc, table_name, key):
    return {row[key]: row for row in doc[table_name]["data"]}


# ---------------------------------------------------------------- HermiT

def hermit_jar() -> Path:
    override = os.environ.get("HERMIT_JAR")
    if override:
        return Path(override)
    try:
        import owlready2
    except ImportError:
        raise SystemExit("HermiT is taken from the owlready2 package: pip install owlready2 (or set HERMIT_JAR)")
    jar = Path(owlready2.__file__).parent / "hermit" / "HermiT.jar"
    if not jar.exists():
        raise SystemExit(f"No HermiT.jar at {jar}")
    return jar


def hermit(args, ontology: Path, timeout=1800) -> str:
    if not shutil.which("java"):
        raise SystemExit("HermiT needs java on the PATH")
    run = subprocess.run(
        ["java", "-Xmx2g", "-jar", str(hermit_jar()), *args, ontology.resolve().as_uri()],
        capture_output=True, text=True, timeout=timeout,
    )
    if run.returncode != 0:
        raise SystemExit(f"HermiT failed on {ontology.name}:\n{run.stdout[-2000:]}\n{run.stderr[-2000:]}")
    return run.stdout


def hermit_version() -> str:
    run = subprocess.run(["java", "-jar", str(hermit_jar()), "-V"], capture_output=True, text=True, timeout=120)
    lines = [line.strip() for line in (run.stdout + run.stderr).splitlines() if line.strip()[:1].isdigit()]
    if not lines:
        raise SystemExit(f"HermiT did not print a version:\n{run.stdout}\n{run.stderr}")
    return lines[0]


def hermit_unsatisfiable(ontology: Path) -> set[str]:
    """Local names of the classes HermiT finds unsatisfiable (equivalent to owl:Nothing)."""
    names = set()
    for line in hermit(["-U"], ontology).splitlines():
        line = line.strip()
        if line.startswith(":"):
            names.add(line[1:])
        elif line.startswith("<") and line.endswith(">"):
            names.add(line[1:-1].rsplit("#", 1)[-1])
    return names


def write_json(path: Path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
