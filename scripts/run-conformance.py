#!/usr/bin/env python3
"""Run the cross-substrate conformance harness for one project and record the
result as first-class rows in the root rulebook (ConformanceRuns / ConformanceResults, and one OutsideJudgements
row: what HermiT, asked by the harness, concluded about the values Postgres gave).

This does NOT reimplement the harness. It shells out to the existing
orchestration/test-orchestrator.py (its DOMAIN_DIR resolution checks
rulebook-examples/ then toy-rulebooks/ like orchestrate.sh's find_domain_dir
already does; its run_substrate_test() also sets ERB_NO_OPEN=1 on each
substrate subprocess so a run never pops one browser window per substrate,
matching what orchestrate.sh's own substrate loop already did), reads the
harness's own testing/_substrate_results.json output, and appends rows to
effortless-rulebook/effortless-rulebook.json the same way scripts/record-finding.py
and scripts/scan-project-slots.py add witnessed rows: edit the JSON directly, then
`effortless build` projects the new rows into Postgres. There is no direct-to-Postgres
write path here — the rulebook JSON is the only place a new row can originate,
per this repo's "Rulebook JSON is HEAD" doctrine.

After recording, this also shells out to orchestration/generate-report.py (again
unmodified except for now honoring ERB_NO_OPEN=1 to skip its browser popup) to
build the aggregate <domain>/orchestration-report.html, then prints a curated,
ctrl+click-able list of report file:// paths (the aggregate report first, then
every substrate's own substrate-report.html) instead of opening any of them.

Usage:
    python3 scripts/run-conformance.py <project-slug> [--skip-build]

<project-slug> must match a RulebookDomains.DomainId's slug (the part after
"domain-"), e.g. "acme-llc" for DomainId "domain-acme-llc", and must resolve to
a directory under rulebook-examples/ or toy-rulebooks/ that test-orchestrator.py
can run against (an Effortless project with a conformance-enabled effortless.json).

Exit code: 0 when every graded substrate scored 100, and when the rulebook has nothing derived to grade (the
summary then says "nothing_to_grade" and no run is recorded); 2 when the run was made and recorded and at
least one substrate did not (the last line of output is still the JSON summary, which names them
under "not_green"); 1 when the run could not be made at all, and nothing is recorded.

--skip-build records the rulebook rows but does not run `effortless build` — use
this only when the caller (e.g. the explorer's trigger endpoint) will run the
build itself right after, to avoid running it twice.

Fails loudly: no fallback path is substituted if the project has no
effortless.json, no testing/_substrate_results.json is produced, or the harness
process exits non-zero.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from erb_project import build_project, reset_db, rulebook_path  # noqa: E402

REPO_ROOT = Path(__file__).resolve().parent.parent
RULEBOOK_PATH = REPO_ROOT / "effortless-rulebook" / "effortless-rulebook.json"
ORCHESTRATOR_DIR = REPO_ROOT / "orchestration"
ORCHESTRATOR_SCRIPT = ORCHESTRATOR_DIR / "test-orchestrator.py"


def find_domain_dir(slug: str) -> Path:
    """Mirror orchestrate.sh's find_domain_dir(): rulebook-examples/ first,
    then toy-rulebooks/. Fails loudly if the slug is in neither."""
    examples_dir = REPO_ROOT / "rulebook-examples" / slug
    toy_dir = REPO_ROOT / "toy-rulebooks" / slug
    if examples_dir.is_dir():
        return examples_dir
    if toy_dir.is_dir():
        return toy_dir
    raise SystemExit(
        f"project slug {slug!r} not found under rulebook-examples/ or toy-rulebooks/ "
        f"(checked {examples_dir} and {toy_dir})"
    )


def resolve_domain_id(rulebook: dict, slug: str) -> str:
    """Find the RulebookDomains row for this slug, matched by RelativePath.
    Fails loudly if the project isn't modeled as a domain yet."""
    candidates = [
        f"rulebook-examples/{slug}/",
        f"toy-rulebooks/{slug}/",
    ]
    for row in rulebook["RulebookDomains"]["data"]:
        if row.get("RelativePath") in candidates:
            return row["DomainId"]
    raise SystemExit(
        f"no RulebookDomains row has RelativePath in {candidates!r}. "
        f"Add a RulebookDomains row for this project before recording conformance runs."
    )


def run_harness(slug: str, domain_dir: Path, allow_no_substrates: bool = False) -> Path | None:
    """Invoke the existing, unreimplemented harness against this domain.
    Returns the path to the testing/_substrate_results.json it produced."""
    effortless_json = domain_dir / "effortless.json"
    if not effortless_json.is_file():
        raise SystemExit(
            f"{effortless_json} does not exist — this project has no "
            f"effortless.json and cannot be conformance-tested."
        )
    if not ORCHESTRATOR_SCRIPT.is_file():
        raise SystemExit(f"harness script missing: {ORCHESTRATOR_SCRIPT}")

    db_name = f"erb_{slug.replace('-', '_')}"
    env = dict(os.environ)
    env["ERB_DOMAIN"] = slug
    env.setdefault("DATABASE_URL", f"postgresql://postgres@localhost:5432/{db_name}")
    # Suppress every per-substrate report popup and the aggregate report's own
    # popup below — this path (CLI-triggered or portal-triggered) prints a
    # curated report-link list instead of opening up to ~17 browser windows.
    env["ERB_NO_OPEN"] = "1"
    # test-orchestrator.py resolves its own TESTING_DIR/RULEBOOK_PATH from
    # ERB_DOMAIN, but the individual substrate take-test.sh scripts it shells
    # out to (execution-substrates/*/take-test.py)
    # do NOT inherit those computed paths automatically — they read
    # ERB_TESTING_DIR / ERB_RULEBOOK_PATH directly from the environment. This
    # matches exactly what orchestrate.sh's run_substrates() exports before
    # invoking the same machinery; without it every substrate fails with
    # "ERB_TESTING_DIR is not set" and grades 0% on missing test-answers.
    env["ERB_TESTING_DIR"] = str(domain_dir / "testing")
    # BOTH hub filenames are valid per the project-shape contract — <slug>-rulebook.json
    # and effortless-rulebook.json; the folder disambiguates. Resolving instead of
    # assuming: five projects use the second name and were reported as harness errors.
    env["ERB_RULEBOOK_PATH"] = str(rulebook_path(slug, domain_dir))

    print(f"[run-conformance] running test-orchestrator.py for ERB_DOMAIN={slug}", flush=True)
    result = subprocess.run(
        [sys.executable, str(ORCHESTRATOR_SCRIPT)],
        cwd=str(ORCHESTRATOR_DIR),
        env=env,
    )
    # 0: every substrate green. EXIT_NOT_GREEN: it graded them all and at least one is not, which is a
    # result and is recorded. EXIT_NOTHING_TO_GRADE: the rulebook has nothing derived, so no substrate was
    # run. Anything else: the harness itself did not finish, and there is no result.
    if result.returncode == EXIT_NOTHING_TO_GRADE:
        print(f"[run-conformance] {slug} has nothing derived to grade; no run is recorded", flush=True)
        return NOTHING_TO_GRADE
    if result.returncode not in (0, EXIT_NOT_GREEN):
        raise SystemExit(
            f"test-orchestrator.py exited {result.returncode} for ERB_DOMAIN={slug}. "
            f"Not recording a partial/guessed result — fix the harness failure and rerun."
        )

    results_path = domain_dir / "testing" / "_substrate_results.json"
    if not results_path.is_file():
        if allow_no_substrates:
            # The caller has checked the registry and this project declares that it
            # grades nothing (no execution substrates registered at all). Producing
            # no results file is then the correct outcome, not a failure.
            print(f"[run-conformance] {slug} graded no substrates, as its TestSuites row declares", flush=True)
            return None
        raise SystemExit(
            f"test-orchestrator.py exited 0 but did not produce {results_path}. "
            f"Refusing to record a conformance run with no results file."
        )
    return results_path


def run_report_generator(slug: str, domain_dir: Path) -> Path:
    """Build the aggregate orchestration-report.html the same way orchestrate.sh
    does (generate-report.py), with ERB_NO_OPEN=1 already set on the parent
    env so it prints its file:// path instead of popping a browser window."""
    report_script = ORCHESTRATOR_DIR / "generate-report.py"
    if not report_script.is_file():
        raise SystemExit(f"report generator missing: {report_script}")

    rb_path = rulebook_path(slug, domain_dir)
    output_path = domain_dir / "orchestration-report.html"
    print(f"[run-conformance] generating aggregate report for {slug}", flush=True)
    result = subprocess.run(
        [
            sys.executable, str(report_script),
            "--rulebook", str(rb_path),
            "--output", str(output_path),
        ],
        cwd=str(ORCHESTRATOR_DIR),
        env=dict(os.environ, ERB_NO_OPEN="1"),
    )
    if result.returncode != 0:
        raise SystemExit(f"generate-report.py exited {result.returncode} for {slug}")
    return output_path


def print_curated_report_list(domain_dir: Path, aggregate_report: Path) -> None:
    """Print a ctrl+click-able list of report paths instead of opening a
    browser window per substrate. The aggregate report is listed first; it
    is the one file worth opening by default. Per-substrate reports are
    listed for anyone who wants to drill into one substrate's detail."""
    print(flush=True)
    print("[run-conformance] Reports (ctrl+click to open):", flush=True)
    print(f"  Aggregate : file://{aggregate_report.resolve()}", flush=True)
    substrates_dir = REPO_ROOT / "execution-substrates"
    for substrate_dir in sorted(substrates_dir.iterdir()):
        report = substrate_dir / "substrate-report.html"
        if report.is_file():
            print(f"  {substrate_dir.name:<20}: file://{report.resolve()}", flush=True)
    print(flush=True)


# What this script exits with when the run is recorded and at least one substrate is not green (the
# harness's own code for the same thing). 0 is every substrate at 100; 1 is a run that could not be made.
EXIT_NOT_GREEN = 2
# The harness's exit code for a rulebook with nothing derived (test-orchestrator.EXIT_NOTHING_TO_GRADE), and what
# run_harness answers for it: no result to record, and not a failure.
EXIT_NOTHING_TO_GRADE = 3
NOTHING_TO_GRADE = object()


def not_green(result_rows: list[dict]) -> list[str]:
    """The substrates of a recorded run that did not finish green (the bar ConformanceResults.IsPassing
    applies: success at 100), each with what it did."""
    return [f"{r['SubstrateName']} ({r['Status'] or 'no status'}, "
            f"{'no score' if r['Score'] is None else format(float(r['Score']), '.1f')})"
            for r in result_rows if not (r["Status"] == "success" and float(r["Score"] or 0) >= 100)]


def build_rows(domain_id: str, slug: str, results: dict, ran_on: str) -> tuple[dict, list[dict]]:
    run_id = f"run-{slug}-{ran_on.replace(':', '').replace('-', '').replace('T', '-')}"
    run_row = {
        "ConformanceRunId": run_id,
        "Domain": domain_id,
        "RanOn": ran_on,
        "RawResultsJson": json.dumps(results, ensure_ascii=False),
    }
    result_rows = []
    for substrate_name, substrate in sorted(results.items()):
        # The row is THIS run's: its status, its score, its duration and its counts, which is what
        # ConformanceResults says of each field. last_run is the record of the run just made.
        #
        # Until 2026-12-01 the row was scored from last_successful_run whenever there was one (the
        # last run that scored 100, which the harness keeps so a later failure does not lose it),
        # on the reasoning that a failure might be a cold cloud tool timing out. The effect was that
        # a substrate that had ever been green was recorded green for ever, with another run's
        # numbers: a regression could not show. A transient failure is still a failure of this run;
        # run it again and the next row says what that run found.
        # (scripts/tests/test_conformance_records_this_run.py)
        last_run = substrate.get("last_run") or {}
        last_success = substrate.get("last_successful_run") or {}
        status = last_run.get("status", "")
        score = last_run.get("score")
        duration = last_run.get("duration_seconds")
        # The run's own field counts. The harness writes them into last_run (since 2026-12-01). A
        # results file from before that has counts only in last_successful_run, which is this run's
        # record exactly when this run succeeded at 100; otherwise they are not known, and are
        # recorded as null rather than borrowed from another run.
        test_results = last_run.get("test_results")
        if test_results is None and status == "success" and (score or 0) >= 100:
            test_results = last_success.get("test_results")
        test_results = test_results or {}
        result_rows.append({
            "ConformanceResultId": f"{run_id}:{substrate_name}",
            "Run": run_id,
            "SubstrateName": substrate_name,
            "Status": status,
            "Score": score,
            "FieldsTested": test_results.get("total_fields_tested"),
            "FieldsPassed": test_results.get("fields_passed"),
            "FieldsFailed": test_results.get("fields_failed"),
            "DurationSeconds": duration,
        })
    return run_row, result_rows


JUDGE = "HermiT"


def outside_judge():
    """orchestration/outside_judge.py, which the harness calls: it says where the answer is written and which engine is judged.
    Loaded when a run is recorded, since it brings the ontology runtime with it."""
    if str(ORCHESTRATOR_DIR) not in sys.path:
        sys.path.insert(0, str(ORCHESTRATOR_DIR))
    import outside_judge as module
    return module


def judgement_path(domain_dir: Path) -> Path:
    return outside_judge().report_path(domain_dir / "testing")


def judgement_stamp(domain_dir: Path) -> int | None:
    """When the judge's file was last written, taken before a run to tell that run's answer from an earlier one."""
    path = judgement_path(domain_dir)
    return path.stat().st_mtime_ns if path.is_file() else None


def judgement_of_this_run(domain_dir: Path, before: int | None) -> dict:
    """What the judge said in the run just made. The file is committed, so an earlier run's answer is usually there:
    unless this run wrote it again, this run has no answer."""
    if judgement_stamp(domain_dir) == before:
        return {"ran": False, "reason": f"the harness wrote no answer of {JUDGE} in this run ({judgement_path(domain_dir).name} is an earlier run's, or is not there)"}
    return json.loads(judgement_path(domain_dir).read_text(encoding="utf-8"))


def build_judgement_row(run_id: str, results: dict, said: dict | None) -> dict:
    """The run's OutsideJudgements row: HermiT's three counts, or that it was not run and why."""
    postgres = outside_judge().POSTGRES
    if postgres not in results:
        said = {"ran": False, "reason": f"{postgres} was not graded in this run, and its conclusions are what {JUDGE} is asked about"}
    ran = said["ran"]
    return {
        "OutsideJudgementId": f"{run_id}:{JUDGE}",
        "Run": run_id,
        "Judge": JUDGE,
        "WasRun": ran,
        "Reason": None if ran else said["reason"],
        "ValuesAgreed": said["agreed"] if ran else None,
        "ValuesDisagreed": said["disagreed"] if ran else None,
        "ValuesOutside": said["outside"] if ran else None,
    }


def record_rows(rulebook_path: Path, run_row: dict, result_rows: list[dict], judgement_row: dict) -> None:
    rulebook = json.loads(rulebook_path.read_text(encoding="utf-8"))
    existing_run_ids = {r["ConformanceRunId"] for r in rulebook["ConformanceRuns"]["data"]}
    if run_row["ConformanceRunId"] in existing_run_ids:
        raise SystemExit(f"ConformanceRunId {run_row['ConformanceRunId']!r} already recorded")
    rulebook["ConformanceRuns"]["data"].append(run_row)
    rulebook["ConformanceResults"]["data"].extend(result_rows)
    rulebook["OutsideJudgements"]["data"].append(judgement_row)
    rulebook_path.write_text(json.dumps(rulebook, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def run_effortless_build() -> None:
    print("[run-conformance] running effortless build at repo root", flush=True)
    # The same build_project every project build uses (see its docstring).
    build_project("root", REPO_ROOT, lambda line: print(line, flush=True))


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug", help="project slug, e.g. acme-llc")
    ap.add_argument("--skip-build", action="store_true",
                    help="record rows but do not run the ROOT effortless build (the caller will)")
    ap.add_argument("--project-build", action="store_true",
                    help="run `effortless build` in the project directory before grading")
    ap.add_argument("--reset-db", action="store_true",
                    help="recreate erb_<slug> + postgres-bootstrap/reset-rulebook-db.sh before grading")
    ap.add_argument("--allow-no-substrates", action="store_true",
                    help="a harness run that grades nothing is reported as zero substrates rather than "
                         "an error. Pass this ONLY when the project's TestSuites row declares "
                         "ExpectedSubstrateCount 0, i.e. it is not supposed to grade anything.")
    args = ap.parse_args()

    domain_dir = find_domain_dir(args.slug)
    rulebook = json.loads(RULEBOOK_PATH.read_text(encoding="utf-8"))
    domain_id = resolve_domain_id(rulebook, args.slug)

    def log(line):
        print(line, flush=True)

    # Build and database-reset are opt-in so the existing single-project path
    # keeps its old behaviour (grade whatever is already in the DB), while the
    # corpus runner can ask for the full build -> reset -> grade sequence
    # without a second implementation of either phase.
    if args.project_build:
        build_project(args.slug, domain_dir, log)
    if args.reset_db:
        reset_db(args.slug, domain_dir, log)

    judged_before = judgement_stamp(domain_dir)
    results_path = run_harness(args.slug, domain_dir, args.allow_no_substrates)
    if results_path is NOTHING_TO_GRADE:
        # The rulebook has no derived field: nothing was graded, nothing could have been, and a run that
        # graded nothing is not evidence. The caller is told why, and marks it skipped.
        print(json.dumps({"run_id": None, "substrates": 0, "substrates_passed": 0,
                          "nothing_to_grade": True, "not_green": [], "report_path": None}))
        return
    if results_path is None:
        # Nothing was graded and nothing was supposed to be. Report it plainly and
        # record no ConformanceRuns row — a run with no substrates is not evidence.
        print(json.dumps({"run_id": None, "substrates": 0, "substrates_passed": 0,
                          "no_substrates": True, "report_path": None}))
        return
    results = json.loads(results_path.read_text(encoding="utf-8"))
    if not results and args.allow_no_substrates:
        # The harness ran and graded no substrate, and the suite declares that it grades none: the same
        # answer as when it leaves no results file at all.
        print(f"[run-conformance] {args.slug} graded no substrates, as its TestSuites row declares", flush=True)
        print(json.dumps({"run_id": None, "substrates": 0, "substrates_passed": 0,
                          "no_substrates": True, "report_path": None}))
        return
    if not results:
        raise SystemExit(f"{results_path} is empty — refusing to record a run with zero substrates")

    ran_on = dt.datetime.now().isoformat(timespec="seconds")
    run_row, result_rows = build_rows(domain_id, args.slug, results, ran_on)
    judgement = build_judgement_row(run_row["ConformanceRunId"], results, judgement_of_this_run(domain_dir, judged_before))
    record_rows(RULEBOOK_PATH, run_row, result_rows, judgement)
    print(f"[run-conformance] recorded {run_row['ConformanceRunId']} with {len(result_rows)} substrate results")
    print(f"[run-conformance] {JUDGE} on what Postgres concluded: " + (
        f"{judgement['ValuesAgreed']} agreed, {judgement['ValuesDisagreed']} disagreed, {judgement['ValuesOutside']} outside what it can judge"
        if judgement["WasRun"] else f"not run: {judgement['Reason']}"), flush=True)

    aggregate_report = run_report_generator(args.slug, domain_dir)
    print_curated_report_list(domain_dir, aggregate_report)

    if not args.skip_build:
        run_effortless_build()

    # The final stdout line is the machine-readable summary every caller parses
    # (the explorer's SSE plugin and scripts/run-corpus.py). substrates_passed
    # counts substrates that scored a full 100 — the same bar ConformanceResults.
    # IsPassing applies, so the corpus row and the view agree.
    failing = not_green(result_rows)
    if failing:
        print(f"[run-conformance] NOT GREEN: {len(failing)} of {len(result_rows)} substrates did not score 100: "
              f"{', '.join(failing)}", flush=True)
    print(json.dumps({
        "run_id": run_row["ConformanceRunId"],
        "substrates": len(result_rows),
        "substrates_passed": len(result_rows) - len(failing),
        "not_green": failing,
        "report_path": str(aggregate_report),
    }), flush=True)
    # A run in which a substrate did not pass fails, after it is recorded. Until 2026-12-01 this exited
    # 0 whatever the scores were, and a caller had to read the summary to learn the run had not passed.
    if failing:
        sys.exit(EXIT_NOT_GREEN)


if __name__ == "__main__":
    main()
