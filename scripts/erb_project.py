#!/usr/bin/env python3
"""Shared per-project phases used by both the single-project conformance path
(scripts/run-conformance.py) and the corpus fan-out (scripts/run-corpus.py).

There is exactly one implementation of "build this project" and "reset this
project's database" so the explorer's per-project button and the corpus runner
cannot drift apart.

Runnable standalone for one project:
    python3 scripts/erb_project.py <slug> --build --reset-db
"""

from __future__ import annotations

import argparse
import codecs
import json
import os
import re
import select
import signal
import subprocess
import sys
import time
from collections import OrderedDict
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def find_domain_dir(slug: str) -> Path:
    """rulebook-examples/ first, then toy-rulebooks/ — the same resolution
    orchestrate.sh's find_domain_dir() and test-orchestrator.py both use."""
    if slug == "root":
        return REPO_ROOT
    examples_dir = REPO_ROOT / "rulebook-examples" / slug
    toy_dir = REPO_ROOT / "toy-rulebooks" / slug
    if examples_dir.is_dir():
        return examples_dir
    if toy_dir.is_dir():
        return toy_dir
    raise SystemExit(
        f"project slug {slug!r} not found under rulebook-examples/ or toy-rulebooks/ "
        f"(checked {examples_dir} and {toy_dir})")


AREAS = ("rulebook-examples", "toy-rulebooks")


def project_dir_of_build(start: Path) -> Path:
    """The project folder holding the effortless.json of the build running in
    `start`: the nearest folder at or above `start` that has an effortless.json,
    inside a project directly under an area. A project can hold a project of its
    own (as the towns project's town model was until 2026-12-18); its build is the inner one. A
    build's `-exec` step takes no arguments, so this is how it knows its project."""
    start = start.resolve()
    if not any(d.parent.name in AREAS and d.parent.parent == REPO_ROOT for d in (start, *start.parents)):
        raise SystemExit(
            f"{start} is not inside a project under {', '.join(AREAS)} — "
            f"this step works on the project whose build runs it.")
    for d in (start, *start.parents):
        if (d / "effortless.json").is_file():
            return d
        if d.parent.name in AREAS and d.parent.parent == REPO_ROOT:
            raise SystemExit(f"{d} is a project folder with no effortless.json — nothing declares this build.")
    raise SystemExit(
        f"{start} is not inside a project under {', '.join(AREAS)} — "
        f"this step works on the project whose build runs it.")


def db_name(slug: str) -> str:
    """The per-project database name. Derived from the slug the same way
    orchestrate.sh derives it, so DATABASE_URL only ever OVERRIDES this value —
    it never selects a different database behind the caller's back."""
    return f"erb_{slug.replace('-', '_')}"


def database_url(slug: str) -> str:
    return os.environ.get("DATABASE_URL") or f"postgresql://postgres@localhost:5432/{db_name(slug)}"


def rulebook_path(slug: str, domain_dir: Path) -> Path:
    """The hub for this project. Both filenames the protocol allows are valid
    (<slug>-rulebook.json or effortless-rulebook.json); the folder disambiguates.
    Ambiguity and absence are both hard errors."""
    rb_dir = domain_dir / "effortless-rulebook"
    if not rb_dir.is_dir():
        raise SystemExit(f"{rb_dir} does not exist — {slug} is not a governed Effortless project.")
    named = rb_dir / f"{slug}-rulebook.json"
    canonical = rb_dir / "effortless-rulebook.json"
    found = [p for p in (named, canonical) if p.is_file()]
    if not found:
        raise SystemExit(f"neither {named.name} nor {canonical.name} exists in {rb_dir}")
    if len(found) == 2:
        raise SystemExit(f"{rb_dir} contains BOTH {named.name} and {canonical.name} — ambiguous hub, fix the project.")
    return found[0]


PIN_KEYS = ("LastUrl", "LastVersionUsed", "PinnedVersion")


def unpin(effortless_json: Path, log) -> int:
    """Drop every transpiler version pin from one manifest, returning how many
    keys were removed.

    The CLI writes LastUrl/LastVersionUsed after each build and RESOLVES TO THEM
    on the next one instead of re-resolving the bare tool name, so they are a
    de-facto pin that rots as soon as a new version ships. It offers no opt-out,
    and it re-adds them on every build — so this cannot be a one-time cleanup.
    Stripping them immediately before each build is what keeps the repo's
    "nothing is pinned, in any project" rule true in practice: every build
    resolves [latest], and the pin the CLI writes back is only ever a record of
    what [latest] was at that moment, never a stale host the NEXT build follows.
    """
    manifest = json.loads(effortless_json.read_text(encoding="utf-8"), object_pairs_hook=OrderedDict)
    transpilers = manifest.get("ProjectTranspilers")
    if transpilers is None:
        raise SystemExit(f"{effortless_json} has no ProjectTranspilers key — refusing to guess at its shape.")
    removed = 0
    for entry in transpilers:
        for key in PIN_KEYS:
            if key in entry:
                del entry[key]
                removed += 1
    if removed:
        effortless_json.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        log(f"[unpin] dropped {removed} version pin(s) so this build resolves [latest]")
    return removed


# A build that has not finished after this long is stuck, not slow: the largest
# project (procedural-knowledge-ontology) builds in a few minutes. On 2026-11-27 an
# older CLI crashed reading a step's error reply and its process never exited; the
# corpus runner waited on it for three hours with 34 projects still to build.
BUILD_TIME_LIMIT_SECONDS = 30 * 60

# The CLI's own summary of a build in which some step failed.
FAILED_STEP = re.compile(r"^\[cli\]\s+FAILED:\s*(?P<step>.+)$")
FAILED_SUMMARY = re.compile(r"^\[cli\]\s+BUILD (?:FAILED|FINISHED WITH \d+ FAILED STEP)")


def failed_steps(lines: list[str]) -> list[str]:
    """The steps a build's output says failed ("oss-rulebook-to-english  (/english)")."""
    steps = [m.group("step").strip() for m in (FAILED_STEP.match(l.strip()) for l in lines) if m]
    if not steps and any(FAILED_SUMMARY.match(l.strip()) for l in lines):
        steps = ["a step (the CLI did not name it)"]
    return steps


def build_project(slug: str, domain_dir: Path, log, time_limit: float = BUILD_TIME_LIMIT_SECONDS) -> None:
    """`effortless build` in the project directory: the whole pipeline declared
    in that project's effortless.json. Unpins first (see unpin()). Raises
    SystemExit on failure.

    Every step runs even when one fails (-continueOnError): a step that cannot run
    on this machine (oss-rulebook-to-english with no OPENAI_API_KEY) used to stop
    the build there and leave the nine steps after it, Postgres among them,
    unbuilt. The build still FAILS, naming every failed step: with
    -continueOnError the CLI exits 0, so its own summary is what is read."""
    effortless_json = domain_dir / "effortless.json"
    if not effortless_json.is_file():
        raise SystemExit(f"{effortless_json} does not exist — {slug} has no build pipeline.")
    unpin(effortless_json, log)
    log(f"[build] effortless build in {domain_dir.relative_to(REPO_ROOT) if domain_dir != REPO_ROOT else '.'}")
    lines = run_streaming(["effortless", "build", "-continueOnError"], cwd=domain_dir, log=log,
                          time_limit=time_limit)
    failed = failed_steps(lines)
    if failed:
        raise SystemExit(f"build finished with {len(failed)} failed step(s): {'; '.join(failed)}")


# The grader (execution-substrates/<name>/) of each commercial catalog tool. A build step is graded as the tool
# its CommandLine names, never as the name of the folder it writes into: until 2026-12-02 rulebook-to-owl
# writing into /owl was graded by the open-source `owl` substrate, which regenerates a copy of its own and never
# reads the project's output (root findings cr-26-03, cr-27-06; scripts/tests/test_step_is_graded_as_its_tool.py).
GRADER_OF_TOOL = OrderedDict([
    ("rulebook-to-postgres", "effortless-postgres"),
    ("rulebook-to-python", "effortless-python"),
    ("rulebook-to-go", "effortless-golang"),
    ("rulebook-to-typescript", "effortless-typescript"),
    ("rulebook-to-entity-framework", "effortless-entity-framework"),
    ("rulebook-to-xlsx", "effortless-xlsx"),
    ("rulebook-to-owl", "effortless-owl"),
    ("rulebook-to-cobol", "effortless-cobol"),
])
TOOL_OF_GRADER = {grader: tool for tool, grader in GRADER_OF_TOOL.items()}
# A repo-local route (effortless-tools/oss-rulebook-to-<x>, served on 127.0.0.1:4242) is graded by the open-source
# substrate <x>. oss-ontology-rulebook-to-owl and the other oss- routes that are not rulebook-to-<x> name none.
OSS_ROUTE = re.compile(r"^(?:https?://[^/\s]+/)?(?P<tool>oss-rulebook-to-(?P<substrate>[a-z0-9-]+))$")


class GradedStep:
    """One build step of a project that a conformance substrate grades: which grader, and the folder to read."""

    def __init__(self, substrate: str, tool: str, folder: Path, step: dict):
        self.substrate, self.tool, self.folder, self.step = substrate, tool, folder, step

    def __repr__(self) -> str:
        return f"GradedStep({self.substrate!r}, {self.tool!r}, {str(self.folder)!r})"

    def __eq__(self, other) -> bool:
        return isinstance(other, GradedStep) and (self.substrate, self.tool, self.folder) == (other.substrate, other.tool, other.folder)


def _manifest_steps(domain_dir: Path) -> tuple[Path, list]:
    manifest_path = domain_dir / "effortless.json"
    if not manifest_path.is_file():
        raise SystemExit(f"{manifest_path} does not exist — cannot read the project's build steps.")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    transpilers = manifest.get("ProjectTranspilers")
    if transpilers is None:
        raise SystemExit(f"{manifest_path} has no ProjectTranspilers key — refusing to guess at its shape.")
    return manifest_path, transpilers


def _step_folder(domain_dir: Path, step: dict) -> Path:
    return domain_dir / (step.get("RelativePath") or "/").lstrip("/")


def _step_reads(domain_dir: Path, step: dict) -> list[Path]:
    """The files a step's -i names, resolved from the folder the step runs in."""
    args = (step.get("CommandLine") or "").split()
    named = [args[i + 1] for i, a in enumerate(args[:-1]) if a == "-i"]
    folder = _step_folder(domain_dir, step)
    return [(folder / one).resolve() for value in named for one in value.split(",") if one]


def graded_steps(domain_dir: Path) -> list[GradedStep]:
    """The steps of this project's effortless.json that a conformance substrate grades, in the manifest's order.

    A step counts when it is enabled and names a commercial catalog tool (GRADER_OF_TOOL) or a repo-local
    oss-rulebook-to-<x> route. A project usually names a tool once, and that step is the one. When it names a
    tool in several folders (South Park names rulebook-to-typescript three times: its own, the explainer's copy
    at /explainer/rulebook-explainer-dag/typescript, and the concept rulebook's), the graded step is the one
    that reads the project's own rulebook and does not write inside another step's folder. Steps that are still
    several after that are ambiguous, and are refused by name: nothing is picked."""
    manifest_path, transpilers = _manifest_steps(domain_dir)
    enabled = [t for t in transpilers if not t.get("IsDisabled") and (t.get("CommandLine") or "").strip()]
    candidates = []
    for step in enabled:
        tool = step["CommandLine"].split()[0]
        route = OSS_ROUTE.match(tool)
        if route:
            substrate, tool = route.group("substrate"), route.group("tool")
        elif tool in GRADER_OF_TOOL:
            substrate = GRADER_OF_TOOL[tool]
        else:
            continue
        candidates.append(GradedStep(substrate, tool, _step_folder(domain_dir, step), step))

    def several(steps: list[GradedStep]) -> bool:
        return len({c.folder for c in steps}) > 1

    def inside_another_steps_folder(c: GradedStep) -> bool:
        mine = c.folder.resolve()
        for other in enabled:
            folder = _step_folder(domain_dir, other).resolve()
            if other is not c.step and other["CommandLine"].split()[0] != c.step["CommandLine"].split()[0] \
                    and folder != domain_dir.resolve() and folder in mine.parents:
                return True
        return False

    graded: list[GradedStep] = []
    for substrate in OrderedDict.fromkeys(c.substrate for c in candidates):
        mine = [c for c in candidates if c.substrate == substrate]
        if several(mine):
            hub = rulebook_path(domain_dir.name, domain_dir).resolve()
            mine = [c for c in mine if hub in _step_reads(domain_dir, c.step)] or mine
        if several(mine):
            mine = [c for c in mine if not inside_another_steps_folder(c)] or mine
        if several(mine):
            folders = sorted({"/" + str(c.folder.relative_to(domain_dir)) for c in mine})
            raise SystemExit(
                f"{manifest_path} names {mine[0].tool} in more than one folder {folders}, and which one "
                f"{substrate} is to grade is ambiguous: one of them reads the project's rulebook and stands in a "
                f"folder of its own, or the manifest is to be fixed.")
        graded.append(mine[0])
    order = {id(c): i for i, c in enumerate(candidates)}
    return sorted(graded, key=lambda c: order[id(c)])


def substrate_output_dir(domain_dir: Path, substrate: str) -> Path | None:
    """The folder the step graded as `substrate` writes to, read off the project's effortless.json; None when the
    project has no such step (for a database that is a skip, for a grader asked to run it is an error it says).

    There is no conventional directory. The corpus keeps its SQL in postgres-bootstrap/, postgres/ and
    effortless-postgres/ (hardcoding one made four projects look like database failures in the 2026-09-09
    baseline), and a commercial tool's output in effortless-<tech>/, <tech>/ or anything else."""
    for step in graded_steps(domain_dir):
        if step.substrate == substrate:
            return step.folder
    return None


def postgres_output_dir(domain_dir: Path) -> Path | None:
    """Where this project's rulebook-to-postgres output lands (substrate_output_dir for effortless-postgres).
    Returns None when the project registers no enabled rulebook-to-postgres step — that project has no database to
    reset, which is a skip, not a failure."""
    return substrate_output_dir(domain_dir, "effortless-postgres")


def project_dir_named(slug: str) -> Path:
    """The project folder for a slug: ERB_DOMAIN_DIR when the caller set it and it is that project's folder (a
    project inside a project, as the towns project's town model was until 2026-12-18, is not directly under an area),
    otherwise find_domain_dir. The same rule as test-orchestrator's _find_domain_dir."""
    explicit = os.environ.get("ERB_DOMAIN_DIR", "").strip()
    if explicit:
        folder = Path(explicit)
        if not (folder / "effortless.json").is_file():
            raise SystemExit(f"ERB_DOMAIN_DIR is {explicit}, which holds no effortless.json.")
        if folder.resolve().name != slug:
            raise SystemExit(f"ERB_DOMAIN_DIR is {explicit}, which is not the folder of {slug}.")
        return folder
    return find_domain_dir(slug)


KEEP_SETTING = "keepAcrossDatabaseReset"
ADMIN_URL = "postgresql://postgres@localhost:5432/postgres"


def kept_tables(domain_dir: Path) -> list[tuple[str, bool]]:
    """The tables a project's database keeps across a reset: [(table, replace)].

    A project declares them in its effortless.json, ProjectSettings
    `keepAcrossDatabaseReset`: a comma-separated list of tables (`schema.table`, or
    a table of `public`), each optionally `=replace`. They hold what exists ONLY in
    the database (the people who signed up, what they saved, the sign-in's signing
    key), never anything the rulebook says. Their rows are put back after the reset,
    beside the rows the build loaded: a row the build loaded with the same key wins,
    unless the table says `=replace`, whose kept rows take the place of the build's
    (the sign-in seed's key, auth.ml_key: a new one would sign everybody out)."""
    manifest = json.loads((domain_dir / "effortless.json").read_text(encoding="utf-8"))
    for setting in manifest.get("ProjectSettings") or []:
        if setting.get("Name") != KEEP_SETTING:
            continue
        out = []
        for item in str(setting.get("Value") or "").split(","):
            item = item.strip()
            if not item:
                continue
            name, _, how = item.partition("=")
            if not re.fullmatch(r"[a-z_][a-z0-9_]*(\.[a-z_][a-z0-9_]*)?", name) or how not in ("", "replace"):
                raise SystemExit(f"{domain_dir / 'effortless.json'}: {KEEP_SETTING} names {item!r}; each is a table "
                                 "(schema.table, or a table of public) and optionally =replace")
            out.append((name if "." in name else f"public.{name}", how == "replace"))
        return out
    return []


def _psql_value(url: str, sql: str) -> str:
    run = subprocess.run(["psql", "-Atqc", sql, url], capture_output=True, text=True)
    if run.returncode != 0:
        raise SystemExit(f"psql could not ask {url}: {run.stderr.strip()}")
    return run.stdout.strip()


def _pg_dump_for(url: str) -> str:
    """A pg_dump of the server's own major version: an older one refuses to read it
    (2026-12-15: two towns and eight saved versions were lost that way)."""
    server = int(_psql_value(url, "SHOW server_version_num")) // 10000
    candidates = [shutil_which("pg_dump"), f"/Applications/Postgres.app/Contents/Versions/{server}/bin/pg_dump",
                  "/Applications/Postgres.app/Contents/Versions/latest/bin/pg_dump"]
    for c in candidates:
        if c and Path(c).is_file():
            out = subprocess.run([c, "--version"], capture_output=True, text=True).stdout
            m = re.search(r"(\d+)\.", out)
            if m and int(m.group(1)) == server:
                return c
    raise SystemExit(f"no pg_dump of version {server} (the server's) was found, so the tables this project keeps "
                     "across a reset cannot be copied out. Nothing was reset.")


def shutil_which(name: str) -> str | None:
    import shutil
    return shutil.which(name)


def keep_rows(url: str, tables: list[tuple[str, bool]], log) -> Path | None:
    """Copy out the rows of the kept tables that exist, before the database is
    dropped; the copy is a file of INSERTs, kept (its path is printed)."""
    present = [t for t, _ in tables if _psql_value(url, f"SELECT to_regclass('{t}') IS NOT NULL") == "t"]
    if not present:
        return None
    import tempfile
    fd, name = tempfile.mkstemp(prefix=f"kept-{url.rsplit('/', 1)[-1]}-", suffix=".sql")
    os.close(fd)
    args = [_pg_dump_for(url), "-d", url, "--data-only", "--column-inserts", "--on-conflict-do-nothing"]
    for t in present:
        args += ["-t", t]
    with open(name, "w", encoding="utf-8") as f:
        run = subprocess.run(args, stdout=f, stderr=subprocess.PIPE, text=True)
    if run.returncode != 0 or Path(name).stat().st_size == 0:
        raise SystemExit(f"the tables this project keeps ({', '.join(present)}) could not be copied out of {url}: "
                         f"{run.stderr.strip() or 'the copy is empty'}. Nothing was reset.")
    log(f"[db] kept {', '.join(present)} -> {name}")
    return Path(name)


def put_back(url: str, kept: Path, tables: list[tuple[str, bool]], log) -> None:
    """Lay the kept rows back over the reset database: a `=replace` table loses the
    rows the build loaded first, when the copy has rows of its own."""
    text = kept.read_text(encoding="utf-8")
    for t, replace in tables:
        if replace and f"INSERT INTO {t} " in text and _psql_value(url, f"SELECT to_regclass('{t}') IS NOT NULL") == "t":
            run_streaming(["psql", "-v", "ON_ERROR_STOP=1", "-Atqc", f"DELETE FROM {t};", url], cwd=kept.parent, log=log)
    run_streaming(["psql", "-v", "ON_ERROR_STOP=1", "-q", "-f", str(kept), url], cwd=kept.parent, log=log)
    log(f"[db] put back what {kept.name} kept")


def reset_db(slug: str, domain_dir: Path, log) -> str | None:
    """Recreate the per-project database (only reset it in place when
    DATABASE_URL names one), then apply the freshly generated destructive
    dev-reset script. Returns the database URL used, or
    None when the project has no Postgres substrate to reset.

    reset-rulebook-db.sh is regenerated by every build and routinely comes back
    without its executable bit, so it is always invoked as `bash <script>`.

    The tables a project declares it keeps (kept_tables) are copied out first and
    put back right after: what exists only in the database survives a build, and a
    save made while the build ran is lost only if it lands in the seconds of the
    reset itself (owner, 2026-12-20: a version saved during a four-minute build was
    lost, because the copy was taken before the build and laid back after it)."""
    output_dir = postgres_output_dir(domain_dir)
    if output_dir is None:
        log("[db] no enabled rulebook-to-postgres step — this project has no database to reset")
        return None
    script = output_dir / "reset-rulebook-db.sh"
    if not script.is_file():
        raise SystemExit(
            f"{script} does not exist. rulebook-to-postgres is enabled for {slug} with output "
            f"{output_dir.name}/, so its build should have generated it — check the build log.")
    url = database_url(slug)
    name = db_name(slug)
    keep = kept_tables(domain_dir)
    exists = bool(os.environ.get("DATABASE_URL")) or _psql_value(ADMIN_URL, f"SELECT 1 FROM pg_database WHERE datname = '{name}'") == "1"
    kept = keep_rows(url, keep, log) if keep and exists else None
    if os.environ.get("DATABASE_URL"):
        # A database someone named is theirs: reset it, never drop it.
        log("[db] DATABASE_URL is set: resetting that database in place, not recreating it")
    else:
        # The project's own database is derived, like the root's (init-root-db.sh):
        # recreate it. The generated SQL says CREATE OR REPLACE FUNCTION, which
        # Postgres refuses once a function's return type changed, and 01-*.sql never
        # drops a table, so a database an older build left behind cannot be trusted.
        admin = "postgresql://postgres@localhost:5432/postgres"
        log(f"[db] recreating {name}")
        for sql in (f"DROP DATABASE IF EXISTS {name} WITH (FORCE);", f"CREATE DATABASE {name};"):
            run_streaming(["psql", "-v", "ON_ERROR_STOP=1", "-Atqc", sql, admin], cwd=domain_dir, log=log)
    log(f"[db] bash {output_dir.name}/reset-rulebook-db.sh against {name}")
    run_streaming(["bash", str(script), url], cwd=domain_dir, log=log)
    if kept is not None:
        put_back(url, kept, keep, log)
    return url


# Lines worth quoting back as "what went wrong", most specific first. The last
# line of a failing `effortless build` is usually a stray brace from a pretty-
# printed proxy error, so taking it verbatim produces "exited 255: }" — true and
# useless. These patterns pull the line a human would have pointed at.
ERROR_PATTERNS = [
    re.compile(r"^\[cli\]\s+FAILED:\s*(?P<detail>.+)$"),
    re.compile(r"^\[cli\]\s+BUILD FAILED\s*[-—]\s*(?P<detail>.+)$"),
    re.compile(r"^(?P<detail>\*\*\* TRANSPILER ERROR \*\*\*.*)$"),
    re.compile(r"^(?P<detail>ERROR:\s+.+)$"),
    re.compile(r"^(?P<detail>FATAL:?\s+.+)$"),
    re.compile(r"^(?P<detail>\w*(?:Error|Exception):\s+.+)$"),
    re.compile(r"^(?P<detail>psql:.*(?:ERROR|FATAL).*)$"),
]


def first_error(lines: list[str], fallback: str) -> str:
    """The most useful error line in a failed command's output.

    Scans in pattern priority order rather than line order: a run that prints a
    generic `ERROR:` early and the specific `[cli] FAILED: <transpiler>` late
    should be summarised by the specific one. Falls back to the caller's last
    line only when nothing matched — that is a formatting choice, not a
    substitute for a failure, and the full log is always on disk either way.
    """
    for pattern in ERROR_PATTERNS:
        for line in lines:
            match = pattern.match(line.strip())
            if match:
                return match.group("detail").strip()[:400]
    return fallback[:400]


LINE_BREAK = re.compile(r"\r\n|\r|\n")


def run_streaming(cmd: list[str], cwd: Path, log, env: dict | None = None,
                  time_limit: float | None = None) -> list[str]:
    """Run a command, forwarding every output line to `log` as it arrives, and
    return its non-blank lines. Raises SystemExit with the most useful error line
    on a nonzero exit — no partial success is ever reported as success.

    With `time_limit` (seconds), a command still running then is stopped (its
    whole process group) and reported as a failure. The output is read with a
    deadline rather than line by line, because a stuck process can hold the pipe
    open without writing to it, and even past SIGKILL (the 2026-11-27 CLI sat in
    the kernel's exit path, unkillable, for hours): waiting for the pipe to close
    would wait for ever."""
    proc = subprocess.Popen(
        cmd, cwd=str(cwd), env=env,
        stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
        start_new_session=time_limit is not None)
    deadline = None if time_limit is None else time.monotonic() + time_limit
    decoder = codecs.getincrementaldecoder("utf-8")("replace")
    fd = proc.stdout.fileno()
    lines, last, pending = [], "", ""

    def emit(line: str) -> None:
        nonlocal last
        if line:
            last = line
            lines.append(line)
        log(line)

    timed_out = False
    while True:
        wait = None if deadline is None else deadline - time.monotonic()
        if wait is not None and wait <= 0:
            timed_out = True
            break
        ready, _, _ = select.select([fd], [], [], wait)
        if not ready:
            continue
        chunk = os.read(fd, 65536)
        if not chunk:
            break
        pending += decoder.decode(chunk)
        # A "\r" at the end may be the first half of a "\r\n" still to come.
        held = "\r" if pending.endswith("\r") else ""
        parts = LINE_BREAK.split(pending[:len(pending) - len(held)])
        pending = parts.pop() + held
        for part in parts:
            emit(part)
    pending += decoder.decode(b"", final=True)
    if pending.rstrip("\r"):
        emit(pending.rstrip("\r"))

    if timed_out:
        try:
            os.killpg(proc.pid, signal.SIGKILL)
        except (ProcessLookupError, PermissionError):
            pass
        try:
            proc.wait(timeout=10)
        except subprocess.TimeoutExpired:
            pass
        proc.stdout.close()
        minutes = f"{time_limit / 60:g} minute(s)" if time_limit >= 60 else f"{time_limit:g} second(s)"
        raise SystemExit(f"{cmd[0]} was still running after {minutes} and was stopped "
                         f"(last output: {first_error(lines, last)})")
    proc.stdout.close()
    code = proc.wait()
    if code != 0:
        raise SystemExit(f"{cmd[0]} exited {code}: {first_error(lines, last)}")
    return lines


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slug")
    ap.add_argument("--build", action="store_true", help="run `effortless build` in the project directory")
    ap.add_argument("--reset-db", action="store_true", help="recreate erb_<slug> + postgres-bootstrap/reset-rulebook-db.sh")
    ap.add_argument("--postgres-dir", action="store_true",
                    help="print the folder the project's rulebook-to-postgres step writes to, and exit")
    ap.add_argument("--output-dir", metavar="SUBSTRATE",
                    help="print the folder the step graded as SUBSTRATE (effortless-owl, effortless-xlsx, ...) "
                         "writes to, and exit")
    ap.add_argument("--substrates", action="store_true",
                    help="print the substrates that grade this project's steps, one per line with its tool and "
                         "folder, and exit")
    args = ap.parse_args()
    if args.postgres_dir:
        args.output_dir = "effortless-postgres"
    if args.output_dir:
        out = substrate_output_dir(project_dir_named(args.slug), args.output_dir)
        if out is None:
            tool = TOOL_OF_GRADER.get(args.output_dir, f"oss-rulebook-to-{args.output_dir}")
            raise SystemExit(f"{args.slug} has no enabled {tool} step that reads its rulebook, "
                             f"so there is nothing for {args.output_dir} to grade")
        print(out)
        return
    if args.substrates:
        for step in graded_steps(project_dir_named(args.slug)):
            print(f"{step.substrate}\t{step.tool}\t{step.folder}")
        return
    if not (args.build or args.reset_db):
        ap.error("nothing to do — pass --build and/or --reset-db")

    def log(line):
        print(line, flush=True)

    domain_dir = find_domain_dir(args.slug)
    if args.build:
        build_project(args.slug, domain_dir, log)
    if args.reset_db:
        reset_db(args.slug, domain_dir, log)


if __name__ == "__main__":
    main()
