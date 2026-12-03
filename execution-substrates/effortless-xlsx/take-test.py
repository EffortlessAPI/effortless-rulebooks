#!/usr/bin/env python3
"""
effortless-xlsx test runner.

Reads the workbook the project's own rulebook-to-xlsx step wrote, in the folder that step writes to
(whatever the project calls it: /effortless-xlsx, /xlsx), and emits test-answers/*.json. The cached
formula values stored in the workbook are produced by the Effortless tool
itself; if they are missing, we ask LibreOffice (if installed) to recalc.

If neither cached values nor LibreOffice are available, the substrate emits
nulls for calculated fields and scores 0 on them. That is the correct,
honest behaviour — this substrate is meant to demonstrate trust in the
licensed Effortless tool's output, not to reimplement Excel evaluation
locally.
"""

import json
import sys
from pathlib import Path

try:
    import openpyxl
except ImportError:
    print("FATAL: openpyxl not installed. pip install openpyxl", file=sys.stderr)
    sys.exit(1)

import os

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent

# Both env vars are required — defaulting to the repo's own dirs silently
# uses a different domain's tool output and testing data.
_ERB_DOMAIN = os.environ.get("ERB_DOMAIN_DIR")
if not _ERB_DOMAIN:
    raise RuntimeError(
        "ERB_DOMAIN_DIR is not set. effortless-xlsx/take-test.py must be invoked "
        "by the orchestrator with ERB_DOMAIN_DIR pointing at the active domain's "
        "directory (e.g. rulebook-examples/acme-llc)."
    )
# The step this substrate grades, and the folder it writes to, from the one reader of a project's steps
# (scripts/erb_project.py graded_steps): the folder's name decides nothing. Until 2026-12-02 this read
# $ERB_DOMAIN_DIR/effortless-xlsx, so a project whose step writes into /xlsx was graded by the open-source
# xlsx substrate instead (scripts/tests/test_step_is_graded_as_its_tool.py).
sys.path.insert(0, str(PROJECT_ROOT / "scripts"))
from erb_project import graded_steps  # noqa: E402

XLSX_STEP = next((step for step in graded_steps(Path(_ERB_DOMAIN)) if step.substrate == SCRIPT_DIR.name), None)
if XLSX_STEP is None:
    raise SystemExit(
        f"{_ERB_DOMAIN} has no enabled rulebook-to-xlsx step that reads its rulebook, so there is nothing "
        f"for {SCRIPT_DIR.name} to grade.")
XLSX_TOOL_DIR = XLSX_STEP.folder

_ERB_TESTING = os.environ.get("ERB_TESTING_DIR")
if not _ERB_TESTING:
    raise RuntimeError(
        "ERB_TESTING_DIR is not set. effortless-xlsx/take-test.py must be "
        "invoked by the orchestrator with ERB_TESTING_DIR pointing at the "
        "active domain's testing/ directory."
    )
BLANK_TESTS_DIR = Path(_ERB_TESTING) / "blank-tests"
TEST_ANSWERS_DIR = Path(_ERB_TESTING) / SCRIPT_DIR.name / "test-answers"


# A name is spelled as the harness spells it: one rule (orchestration/shared.py). This file had a copy of
# its own until 2026-12-01, which split 形状Id into 形状_id where the answer key says 形状id.
sys.path.insert(0, str(PROJECT_ROOT / "orchestration"))
from shared import to_snake_case  # noqa: E402


def workbook_name() -> str:
    """The file the step writes, as rulebook-to-xlsx names it: what its -o says, otherwise the rulebook's Name
    in lower case with every run of other characters a dash, otherwise output.xlsx."""
    import re
    import shlex
    args = shlex.split(XLSX_STEP.step.get("CommandLine") or "")

    def arg(flag):
        return args[args.index(flag) + 1] if flag in args and args.index(flag) + 1 < len(args) else None

    if arg("-o"):
        return Path(arg("-o")).name
    rulebook = json.loads((XLSX_TOOL_DIR / arg("-i").split(",")[0]).read_text(encoding="utf-8"))
    slug = re.sub(r"[^a-z0-9]+", "-", str(rulebook.get("model_name") or rulebook.get("Name") or "").lower()).strip("-")
    return f"{slug}.xlsx" if slug else "output.xlsx"


def find_workbook() -> Path:
    """The workbook the project's step writes, by name. This took the first *.xlsx of the folder by alphabet:
    job-search-rag's folder holds four ('Job Search RAG.xlsx' sorts first and is not the build's), customer-crm's
    holds cell-by-cell-test.xlsx before rulebook.xlsx."""
    path = XLSX_TOOL_DIR / workbook_name()
    if not path.is_file():
        raise SystemExit(
            f"FATAL: {path} does not exist. Run `effortless build` in {_ERB_DOMAIN}: its rulebook-to-xlsx step "
            f"writes that workbook. (Other workbooks in the folder are not read: "
            f"{sorted(p.name for p in XLSX_TOOL_DIR.glob('*.xlsx')) if XLSX_TOOL_DIR.is_dir() else 'the folder is not there'}.)")
    return path


def recalculated(workbook_path: Path) -> Path:
    """The workbook itself while the Effortless tool's cached values are all there; otherwise a copy
    LibreOffice recalculated (orchestration/shared.py, the one place both spreadsheet tests do it), or the
    workbook when LibreOffice is not installed. The recalculation used to be written over the project's
    own workbook, and to run even when every value was cached."""
    values = openpyxl.load_workbook(workbook_path, data_only=True)
    formulas = openpyxl.load_workbook(workbook_path)
    if all(values[ws.title][c.coordinate].value is not None
           for ws in formulas.worksheets for row in ws.iter_rows() for c in row
           if isinstance(c.value, str) and c.value.startswith("=")):
        return workbook_path
    sys.path.insert(0, str(PROJECT_ROOT / "orchestration"))
    from shared import recalculated_workbook
    import tempfile
    # The recalculated copy is read by this process only: its folder goes when the process ends. (It used to be
    # left behind, one 4 MB copy a grade; on 2026-12-02 such leftovers were part of a full disk.)
    import atexit
    import shutil
    folder = tempfile.mkdtemp(prefix="effortless-xlsx-recalc-")
    atexit.register(shutil.rmtree, folder, ignore_errors=True)
    copy = recalculated_workbook(workbook_path, Path(folder))
    if copy is None:
        print("  (LibreOffice not installed — relying on cached formula values)")
        return workbook_path
    print("  Formula values recalculated by LibreOffice")
    return copy


def sheet_to_records(ws) -> list:
    """Read a worksheet into a list of {snake_case_field: value} dicts.

    Row 1 is treated as the header row. Empty rows are skipped.
    """
    rows = list(ws.iter_rows(values_only=True))
    if not rows:
        return []
    headers = [to_snake_case(str(h)) if h else None for h in rows[0]]
    records = []
    for row in rows[1:]:
        if all(v is None or v == "" for v in row):
            continue
        record = {}
        for header, value in zip(headers, row):
            if header is None:
                continue
            record[header] = value
        records.append(record)
    return records


def match_records_to_blank_tests(sheet_records: list, blank_records: list, pk_field: str) -> list:
    """Order/filter sheet_records to match the blank_tests ordering by PK.

    Ensures the test-answers JSON aligns with answer-keys JSON.
    """
    by_pk = {r.get(pk_field): r for r in sheet_records if r.get(pk_field) is not None}
    matched = []
    for blank in blank_records:
        pk = blank.get(pk_field)
        sheet_row = by_pk.get(pk)
        if sheet_row is None:
            # Workbook is missing this record entirely → record fails honestly.
            matched.append({**blank})
        else:
            merged = {**blank}
            for k, v in sheet_row.items():
                merged[k] = v
            matched.append(merged)
    return matched


def main():
    print("Effortless-XLSX Substrate Test Runner")
    print("=" * 50)
    print()

    workbook_path = find_workbook()
    # workbook_path is resolved via ERB_DOMAIN_DIR, which may live outside
    # PROJECT_ROOT's own domain (e.g. toy-rulebooks/<domain> vs legacy-runner) —
    # display it relative to PROJECT_ROOT when possible, else the absolute path.
    try:
        display_path = workbook_path.relative_to(PROJECT_ROOT)
    except ValueError:
        display_path = workbook_path
    print(f"Workbook: {display_path}")

    wb = openpyxl.load_workbook(recalculated(workbook_path), data_only=True)
    sheet_names = wb.sheetnames
    print(f"Sheets: {sheet_names}")
    print()

    TEST_ANSWERS_DIR.mkdir(exist_ok=True)
    total_records = 0
    entity_count = 0
    sheets_by_table = {to_snake_case(name): wb[name] for name in wb.sheetnames}

    for blank_path in sorted(BLANK_TESTS_DIR.glob("*.json")):
        entity = blank_path.stem
        with open(blank_path) as f:
            blank_records = json.load(f)
        if not blank_records:
            continue

        # A table's sheet is the one whose name the harness spells as this table's. The name used to be
        # guessed back from the snake-case one (fa_qs, Fa_Qs, FaQs), which never finds a sheet named FAQs:
        # that table was skipped and every value of it graded as missing.
        ws = sheets_by_table.get(entity)
        if ws is None:
            print(f"  Skipping {entity} (no matching sheet in workbook)")
            continue

        sheet_records = sheet_to_records(ws)
        pk_field = next((k for k in blank_records[0].keys() if k.endswith("_id")), None) or list(blank_records[0].keys())[0]
        merged = match_records_to_blank_tests(sheet_records, blank_records, pk_field)

        out_path = TEST_ANSWERS_DIR / blank_path.name
        with open(out_path, "w") as f:
            json.dump(merged, f, indent=2, default=str)
        print(f"  -> {entity}: {len(merged)} records")
        total_records += len(merged)
        entity_count += 1

    print()
    print(f"effortless-xlsx: Processed {entity_count} entities, {total_records} total records")


if __name__ == "__main__":
    main()
