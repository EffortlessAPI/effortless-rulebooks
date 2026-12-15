#!/bin/bash
# Builds this project and keeps, across the build, what people saved in this machine's database.
#
# A build's last step drops the project's database and loads it again from the rulebook file (scripts/reset-project-db.py). That is right for the town's own
# rows, which the app holds and mirrors again; it is not right for what exists ONLY in the database: the people who joined, their towns, and every saved
# version (AppUsers, Towns, RulebookVersions). On 2026-12-15 a build wiped two towns and eight versions made at the front on this machine: they had been
# copied out first, but with a pg_dump older than the server, which refused; the build ran anyway. So this script copies them out FIRST, stops if that
# fails for any reason, builds, and puts them back. The copy is kept and its path printed.
#   tools/build.sh            (from anywhere)
set -euo pipefail
PROJECT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DB="${SOUTHPARK_DATABASE:-erb_talismans_southpark_ontology}"
KEPT_TABLES=(app_users towns rulebook_versions)
fail() { echo "tools/build.sh: $*" >&2; exit 1; }
command -v psql >/dev/null 2>&1 || fail "psql was not found on PATH"
command -v effortless >/dev/null 2>&1 || fail "effortless was not found on PATH"

KEEP=""
if [[ "$(psql -d postgres -qAt -c "SELECT 1 FROM pg_database WHERE datname = '$DB'")" == "1" ]]; then
  SERVER="$(psql -d "$DB" -qAt -c "SHOW server_version_num")"; SERVER=$((SERVER / 10000))
  # A pg_dump of the server's own version: one older than the server refuses to read it.
  DUMP=""
  for candidate in "$(command -v pg_dump || true)" "/Applications/Postgres.app/Contents/Versions/$SERVER/bin/pg_dump" "/Applications/Postgres.app/Contents/Versions/latest/bin/pg_dump"; do
    [[ -n "$candidate" && -x "$candidate" ]] || continue
    if [[ "$("$candidate" --version | sed -E 's/.* ([0-9]+)\..*/\1/')" == "$SERVER" ]]; then DUMP="$candidate"; break; fi
  done
  [[ -n "$DUMP" ]] || fail "no pg_dump of version $SERVER (the server's) was found, so what people saved in $DB cannot be kept across a build. Nothing was built."
  HAVE=()
  for t in "${KEPT_TABLES[@]}"; do [[ "$(psql -d "$DB" -qAt -c "SELECT to_regclass('public.$t') IS NOT NULL")" == "t" ]] && HAVE+=("-t" "$t"); done
  if [[ ${#HAVE[@]} -gt 0 ]]; then
    KEEP="${TMPDIR:-/tmp}/southpark-saved-$(date +%Y%m%d-%H%M%S).sql"
    "$DUMP" -d "$DB" --data-only --column-inserts --on-conflict-do-nothing "${HAVE[@]}" > "$KEEP" || fail "what people saved in $DB could not be copied out. Nothing was built."
    [[ -s "$KEEP" ]] || fail "the copy of what people saved in $DB is empty ($KEEP). Nothing was built."
    echo "kept: $(grep -c '^INSERT INTO public.towns' "$KEEP" || true) towns, $(grep -c '^INSERT INTO public.rulebook_versions' "$KEEP" || true) versions, $(grep -c '^INSERT INTO public.app_users' "$KEEP" || true) people -> $KEEP"
  fi
fi

LOG="${TMPDIR:-/tmp}/southpark-build-$(date +%Y%m%d-%H%M%S).log"
(cd "$PROJECT" && effortless build -continueOnError) > "$LOG" 2>&1 || true
FAILED="$(grep -E '^\[cli\]   FAILED:' "$LOG" || true)"

if [[ -n "$KEEP" ]]; then
  # (the build's own rows are there again; what people saved goes back beside them)
  psql -d "$DB" -v ON_ERROR_STOP=1 -q -f "$KEEP" > /dev/null || fail "the build ran, but what people saved could not be put back. It is in $KEEP: put it back with psql -d $DB -f $KEEP"
  echo "put back: $(psql -d "$DB" -qAt -c 'SELECT count(*) FROM towns') towns, $(psql -d "$DB" -qAt -c 'SELECT count(*) FROM rulebook_versions') versions"
fi
if [[ -n "$FAILED" ]]; then echo "the build finished with failed steps (log: $LOG):" >&2; echo "$FAILED" >&2; exit 1; fi
echo "built (log: $LOG)"
