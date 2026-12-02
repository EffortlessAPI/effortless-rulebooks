#!/usr/bin/env python3
"""Says whether each recorded conformance result is its own run's, and can put right the ones that are not.

Every ConformanceRuns row of the root rulebook keeps the harness's record of that run word for word
(RawResultsJson), and its ConformanceResults rows are made from it by scripts/run-conformance.py (build_rows).
Until 2026-12-01 build_rows took a substrate's status, score and counts from the last run that had scored 100
whenever there was one, so a run that failed or scored less was recorded as green with another run's numbers
(scripts/tests/test_conformance_records_this_run.py). The rule is fixed for new runs; this replays the old ones.

    python3 scripts/replay-conformance-results.py                 list the rows that are not their own run's (exit 1 when there are any)
    python3 scripts/replay-conformance-results.py --write         correct them from each run's own record
    python3 scripts/replay-conformance-results.py --write --run <ConformanceRunId>      one run only

Only Status, Score, FieldsTested, FieldsPassed, FieldsFailed and DurationSeconds are compared, by value (a score
stored as the text "100.0" is the number 100). Nothing is computed here: build_rows is run-conformance's own.
No row is added or removed. Run `effortless build` at the repo root afterwards so the views say the same.
"""
import importlib.util
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
RULEBOOK = REPO / "effortless-rulebook" / "effortless-rulebook.json"
FIELDS = ("Status", "Score", "FieldsTested", "FieldsPassed", "FieldsFailed", "DurationSeconds")

spec = importlib.util.spec_from_file_location("run_conformance", REPO / "scripts" / "run-conformance.py")
run_conformance = importlib.util.module_from_spec(spec)
spec.loader.exec_module(run_conformance)


def value(v):
    """A stored value as what it says: numbers by value, however they were written."""
    if isinstance(v, bool) or v is None:
        return v
    if isinstance(v, (int, float)):
        return float(v)
    try:
        return float(v)
    except (TypeError, ValueError):
        return v


def green(row) -> bool:
    score = value(row.get("Score"))
    return row.get("Status") == "success" and isinstance(score, float) and score >= 100


def main(argv) -> int:
    write = "--write" in argv
    only = argv[argv.index("--run") + 1] if "--run" in argv else None
    rulebook = json.loads(RULEBOOK.read_text(encoding="utf-8"))
    stored = {r["ConformanceResultId"]: r for r in rulebook["ConformanceResults"]["data"]}
    runs = [r for r in rulebook["ConformanceRuns"]["data"] if only in (None, r["ConformanceRunId"])]
    if only and not runs:
        raise SystemExit(f"ConformanceRuns has no row {only}")
    wrong = []
    for run in runs:
        if not run.get("RawResultsJson"):
            raise SystemExit(f"{run['ConformanceRunId']} keeps no RawResultsJson: there is nothing to replay it from")
        _, rows = run_conformance.build_rows(run["Domain"], "replay", json.loads(run["RawResultsJson"]), "2000-01-01T00:00:00")
        for row in rows:
            was = stored.get(f"{run['ConformanceRunId']}:{row['SubstrateName']}")
            if was is None:
                continue          # a substrate the run's record names and no row was kept for: nothing is added here
            changed = [f for f in FIELDS if value(was.get(f)) != value(row.get(f))]
            if changed:
                wrong.append((was, row, changed))
    flipped = [w for w in wrong if green(w[0]) and not green(w[1])]
    for was, row, changed in wrong:
        mark = "RECORDED GREEN, THE RUN WAS NOT" if green(was) and not green(row) else "differs"
        print(f"{mark}: {was['ConformanceResultId']}: " + ", ".join(f"{f} {was.get(f)!r} -> {row.get(f)!r}" for f in changed))
    print(f"\n{len(wrong)} of {sum(1 for r in stored.values() if only is None or r['Run'] == only)} result rows are not their own run's; "
          f"{len(flipped)} of them are recorded green for a run that was not.")
    if not write:
        return 1 if wrong else 0
    for was, row, changed in wrong:
        for f in changed:
            was[f] = row.get(f)
    if wrong:
        RULEBOOK.write_text(json.dumps(rulebook, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"corrected {len(wrong)} rows in {RULEBOOK.relative_to(REPO)}; run effortless build at the repo root.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
