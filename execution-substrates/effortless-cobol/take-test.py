#!/usr/bin/env python3
"""take-test.py for the effortless-cobol execution substrate.

Runs the COBOL the project's own rulebook-to-cobol step generated, and writes what it computed as
test-answers for grading. The licensed counterpart to the open-source `cobol` substrate, as effortless-python
is to python: the open-source one regenerates a copy of its own with execution-substrates/cobol/inject-into-cobol.py
and never reads a project's output. Until 2026-12-02 a project that builds with the commercial tool into /cobol
was graded by that open-source substrate (effortless-banking: 39.5, ten tables with no answers at all), because
the harness took the folder's name for the substrate (scripts/tests/test_step_is_graded_as_its_tool.py).

The tool writes, into the folder its step names: src/ (ERBRULES.cbl, ERBBATCH.cbl, the copybooks and
erb_manifest.json, every record layout byte by byte) and erb_cobol.py, the runner that turns the rulebook's raw
facts into the record files, compiles src/ with GnuCOBOL (`cobc`) in a temporary folder, runs ERBBATCH and reads
its output files back. This file calls that runner on the project's rulebook and renames nothing but the keys:
a table and a field are spelled as the harness spells them (orchestration/shared.py to_snake_case), from the
names in the manifest. Every lookup, aggregation and calculated value was computed by the compiled COBOL.

NOW()/TODAY() are pinned to FORMULA_NOW when the harness sets it (the runner's `now` argument).
"""
import importlib.util
import json
import os
import sys
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
SUBSTRATE = SCRIPT_DIR.name
sys.dont_write_bytecode = True   # importing the project's runner must leave no __pycache__ in the project
sys.path.insert(0, str(PROJECT_ROOT / "orchestration"))
sys.path.insert(0, str(PROJECT_ROOT / "scripts"))
from shared import to_snake_case  # noqa: E402
from erb_project import rulebook_path, substrate_output_dir  # noqa: E402


def required_dir(name: str) -> Path:
    value = os.environ.get(name, "").strip()
    if not value or not Path(value).is_dir():
        raise SystemExit(f"{name} is not set or does not exist ({name}={value!r}). Invoke this substrate via the orchestrator.")
    return Path(value)


def main() -> None:
    domain_dir = required_dir("ERB_DOMAIN_DIR")
    answers_dir = required_dir("ERB_TESTING_DIR") / SUBSTRATE / "test-answers"
    cobol_dir = substrate_output_dir(domain_dir, SUBSTRATE)
    if cobol_dir is None:
        raise SystemExit(f"{domain_dir} has no enabled rulebook-to-cobol step that reads its rulebook, "
                         f"so there is nothing for {SUBSTRATE} to grade.")
    runner, manifest_path = cobol_dir / "erb_cobol.py", cobol_dir / "src" / "erb_manifest.json"
    for needed in (runner, manifest_path):
        if not needed.is_file():
            raise SystemExit(f"FATAL: {needed} does not exist. Run `effortless build` in {domain_dir}: "
                             f"its rulebook-to-cobol step writes it.")
    explicit = os.environ.get("ERB_RULEBOOK_PATH", "").strip()
    hub = Path(explicit) if explicit else rulebook_path(domain_dir.name, domain_dir)
    rulebook = json.loads(hub.read_text(encoding="utf-8"))
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))

    spec = importlib.util.spec_from_file_location("project_erb_cobol", runner)
    erb_cobol = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(erb_cobol)

    now = os.environ.get("FORMULA_NOW", "").strip()
    print(f"Program: {cobol_dir / 'src'}")
    print(f"Rulebook: {hub}")
    print(f"Clock: {'pinned to ' + now if now else 'the real one'}")
    try:
        tables, info = erb_cobol.run(rulebook, now)
    except erb_cobol.CobolError as failed:
        raise SystemExit(f"FATAL: {failed}")

    answers_dir.mkdir(parents=True, exist_ok=True)
    total = 0
    for table in manifest["tables"]:
        if table["snake"] not in tables:
            raise SystemExit(f"FATAL: the COBOL run returned no table {table['name']} ({table['snake']}); "
                             f"it returned {sorted(tables)}.")
        # The tool's own spelling of a name -> the harness's, from the names themselves.
        keys = {field["snake"]: to_snake_case(field["name"]) for field in table["fields"]}
        rows = [{keys[k]: v for k, v in row.items()} for row in tables[table["snake"]]]
        entity = to_snake_case(table["name"])
        (answers_dir / f"{entity}.json").write_text(json.dumps(rows, indent=2, ensure_ascii=False, default=str) + "\n", encoding="utf-8")
        print(f"  -> {entity}: {len(rows)} records")
        total += len(rows)

    print(f"{info.get('status') or 'ERBBATCH printed no status line'} (compile {info.get('compile')}s, run {info.get('run')}s)")
    # What the compiled program could not do is said, never dropped: the cells stay blank and are graded as such.
    for line in info.get("errors") or []:
        print(f"field error: {line}")
    for refused in info.get("compileErrors") or []:
        print(f"not compiled: {refused.get('table')}.{refused.get('field')}: {refused.get('error')}")
    print(f"{SUBSTRATE}: Processed {len(manifest['tables'])} entities, {total} total records")


if __name__ == "__main__":
    main()
