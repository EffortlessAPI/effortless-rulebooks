#!/usr/bin/env bash
# What a copy of the South Park site does when its container starts (town-copy/Dockerfile, SAAS-PLAN.md):
#
#   1. starts a Postgres of its own inside the container, a fresh cluster every time (a copy keeps nothing);
#   2. makes and loads the two databases the app uses, from the image's own generated SQL, the way the project's
#      build loads them (scripts/erb_project.py reset_db: `bash postgres-bootstrap/reset-rulebook-db.sh <url>`);
#   3. if TOWN_FILE names a town (a rulebook JSON inside the container), lays it over the image's two rulebook files
#      with the app's own function (tools/lay-town.mjs over app/lib/laytown.mjs), before the app starts;
#   4. becomes the app: `node server.js` on 0.0.0.0:8080, on the two databases of step 2.
#
# Every wait has an end, and anything that fails says what was expected and stops the container (exit 1): a copy that
# is not whole does not start.
set -euo pipefail

STARTED=$SECONDS
say()  { printf '[town-copy +%ss] %s\n' "$((SECONDS - STARTED))" "$*"; }
# The steps the front shows the person while the copy gets ready (boot-status.mjs answers them until the app starts, and the app after it):
# one JSON line a step, the last line of an id is how it stands.
export TOWN_BOOT_LOG=/var/lib/southpark/boot.jsonl
step() { node -e 'console.log(JSON.stringify({ id: process.argv[1], state: process.argv[2], note: process.argv[3] || "" }))' "$1" "$2" "${3:-}" >>"$TOWN_BOOT_LOG" 2>/dev/null || true; }
BOOT_STATUS_PID=""
fail() { printf '[town-copy] ERROR: %s\n' "$*" >&2; step foundations failed "$*"; exit 1; }

PROJECT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SDLAF="$PROJECT/talismans-southpark-sdlaf"
STATE=/var/lib/southpark
PGDATA="$STATE/pgdata"
PG_SOCKETS="$STATE/run"
PG_LOG="$STATE/postgres.log"
PG_PORT=5432
PG_START_LIMIT=30          # seconds Postgres is given to accept connections
DB_LOAD_LIMIT=300          # seconds one database's SQL is given to load
ONTOLOGY_DB=erb_talismans_southpark_ontology
SDLAF_DB=erb_talismans_southpark_sdlaf
url_of() { printf 'postgresql://postgres@127.0.0.1:%s/%s' "$PG_PORT" "$1"; }

# ---------------------------------------------------------------------------------------------- what must be here
[[ "$(id -u)" != "0" ]] || fail "this container is running as root. Postgres refuses to run as root, and three rulebook editors as root would share one data folder: run it as the image's own user (node), without --user 0."
PG_BIN="$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -n 1 || true)"
[[ -n "$PG_BIN" && -x "$PG_BIN/initdb" ]] || fail "no Postgres server was found at /usr/lib/postgresql/<version>/bin (expected initdb and pg_ctl there: the Debian package postgresql)."
export PATH="$PG_BIN:$PATH"
for command_name in node python3 psql initdb pg_ctl pg_isready timeout; do
  command -v "$command_name" >/dev/null 2>&1 || fail "the command '$command_name' was not found in the image."
done
for file in app/server.js tools/lay-town.mjs postgres-bootstrap/reset-rulebook-db.sh talismans-southpark-sdlaf/postgres-bootstrap/reset-rulebook-db.sh \
            effortless-typescript/dist/erb_sdk.js talismans-southpark-sdlaf/effortless-typescript/dist/erb_sdk.js; do
  [[ -f "$PROJECT/$file" ]] || fail "$PROJECT/$file is missing from the image."
done
[[ -d "$STATE" && -w "$STATE" ]] || fail "$STATE is not a folder this user ($(id -un)) can write: the image makes it for the user node."
TOWN_FILE="${TOWN_FILE:-}"
if [[ -n "$TOWN_FILE" ]]; then
  [[ -f "$TOWN_FILE" && -r "$TOWN_FILE" ]] || fail "TOWN_FILE is $TOWN_FILE, which is not a file this user ($(id -un)) can read inside the container. Mount the town's rulebook JSON there (-v <town.json>:$TOWN_FILE:ro) or leave TOWN_FILE unset to run the image's own town."
fi

# ---------------------------------------------------------------------------------------------- 0. say how it is going
: >"$TOWN_BOOT_LOG"
step foundations working "$(printf 'starting Postgres and loading the town\x27s two databases')"
PORT=8080 HOST=0.0.0.0 node "$PROJECT/town-copy/boot-status.mjs" &
BOOT_STATUS_PID=$!

# ---------------------------------------------------------------------------------------------- 1. Postgres
# A fresh cluster at every start: Undo's record and the versions saved in a copy must not outlive it (SAAS-PLAN.md,
# "Traps already seen"), so a container that is started again begins as a new one does.
rm -rf "$PGDATA" "$PG_SOCKETS"
mkdir -p "$PG_SOCKETS"
say "making a Postgres cluster in $PGDATA ($("$PG_BIN/postgres" --version))"
initdb --pgdata="$PGDATA" --username=postgres --auth=trust --encoding=UTF8 --locale=C.UTF-8 >"$STATE/initdb.log" 2>&1 \
  || { tail -n 30 "$STATE/initdb.log" >&2; fail "initdb could not make a cluster in $PGDATA (its output is above)."; }
# Answers on this container's own loopback and nowhere else, and trusts only that. The data is thrown away with the
# container, so it is not synced to disk (a load is several times quicker), and the server is kept small.
cat >>"$PGDATA/postgresql.conf" <<CONF
listen_addresses = '127.0.0.1'
port = $PG_PORT
unix_socket_directories = '$PG_SOCKETS'
fsync = off
synchronous_commit = off
full_page_writes = off
shared_buffers = 64MB
max_connections = 40
CONF
cat >"$PGDATA/pg_hba.conf" <<HBA
local   all   all                 trust
host    all   all   127.0.0.1/32  trust
HBA
pg_ctl --pgdata="$PGDATA" --log="$PG_LOG" --wait --timeout="$PG_START_LIMIT" start >"$STATE/pg_ctl.log" 2>&1 \
  || { tail -n 30 "$PG_LOG" "$STATE/pg_ctl.log" >&2 || true; fail "Postgres did not start within $PG_START_LIMIT s (expected it to accept connections on 127.0.0.1:$PG_PORT; its log is above)."; }
ready=""
for _ in $(seq 1 $((PG_START_LIMIT * 5))); do
  if pg_isready --host=127.0.0.1 --port="$PG_PORT" --username=postgres --quiet; then ready=yes; break; fi
  sleep 0.2
done
[[ -n "$ready" ]] || { tail -n 30 "$PG_LOG" >&2 || true; fail "Postgres did not accept connections on 127.0.0.1:$PG_PORT within $PG_START_LIMIT s (its log is above)."; }
say "Postgres answers on 127.0.0.1:$PG_PORT"

# ---------------------------------------------------------------------------------------------- 2. the two databases
# load_database <database> <project folder>: the project's own database step (scripts/erb_project.py reset_db): make
# the database, then the generated script with the database's address. The script's own DATABASE_URL comes first for
# it, so it is set to the same address: a DATABASE_URL from outside must never choose what a copy loads.
load_database() {
  local name="$1" folder="$2" url log
  url="$(url_of "$name")"
  log="$STATE/load-$name.log"
  [[ -f "$folder/postgres-bootstrap/01-drop-and-create-tables.sql" ]] || fail "$folder/postgres-bootstrap/01-drop-and-create-tables.sql is missing: the image holds no generated SQL for $name."
  psql -v ON_ERROR_STOP=1 -Atqc "CREATE DATABASE $name;" "$(url_of postgres)" >"$log" 2>&1 \
    || { tail -n 20 "$log" >&2; fail "could not create the database $name (psql's words are above)."; }
  local code=0
  (cd "$folder" && DATABASE_URL="$url" timeout "$DB_LOAD_LIMIT" bash postgres-bootstrap/reset-rulebook-db.sh "$url") >>"$log" 2>&1 || code=$?
  if [[ "$code" != "0" ]]; then
    tail -n 40 "$log" >&2
    [[ "$code" == "124" ]] && fail "loading $name did not finish within $DB_LOAD_LIMIT s (postgres-bootstrap/reset-rulebook-db.sh in $folder; the end of its output is above)."
    fail "loading $name failed: postgres-bootstrap/reset-rulebook-db.sh in $folder exited $code (the end of its output is above; all of it is in $log)."
  fi
  # The app's Postgres engine reads the generated vw_* views: a database without them is not this build's.
  local views
  views="$(psql -v ON_ERROR_STOP=1 -Atqc "SELECT count(*) FROM information_schema.views WHERE table_schema = 'public' AND table_name LIKE 'vw\\_%'" "$url" 2>>"$log")" \
    || { tail -n 20 "$log" >&2; fail "could not read the views of $name after loading it."; }
  [[ "$views" =~ ^[0-9]+$ && "$views" -gt 0 ]] || fail "$name was loaded but has no vw_* views (expected the views of $folder/postgres-bootstrap/03-create-views.sql)."
  say "loaded $name ($views views)"
  step foundations working "loaded $name ($views views)"
}
load_database "$ONTOLOGY_DB" "$PROJECT"
load_database "$SDLAF_DB" "$SDLAF"

# ---------------------------------------------------------------------------------------------- 3. the town
if [[ -n "$TOWN_FILE" ]]; then
  say "laying the town $TOWN_FILE over this build's rulebook files"
  (cd "$PROJECT" && timeout 120 node tools/lay-town.mjs "$TOWN_FILE") \
    || fail "the town $TOWN_FILE could not be laid over this build's rulebook files (tools/lay-town.mjs says why, above). The copy does not start as another town."
else
  say "no TOWN_FILE: running the town this image was built with"
fi

# ---------------------------------------------------------------------------------------------- 4. the app
# These five are a copy's own, whatever the container was handed: it answers to the outside of its container on
# 8080, runs the compiled TypeScript it was built with, and keeps its versions and Undo's record in its own databases.
export HOST=0.0.0.0
export PORT=8080
export NODE_ENV=production
export DATABASE_URL="$(url_of "$ONTOLOGY_DB")"
export SDLAF_DATABASE_URL="$(url_of "$SDLAF_DB")"
# The status answer gives the port to the app.
if [[ -n "$BOOT_STATUS_PID" ]]; then kill "$BOOT_STATUS_PID" 2>/dev/null || true; wait "$BOOT_STATUS_PID" 2>/dev/null || true; fi
say "starting the app on $HOST:$PORT"
cd "$PROJECT/app"
exec node server.js
