#!/usr/bin/env bash
# ./start.sh            the explainer app (foreground; Ctrl-C stops it)
# ./start.sh --front    the same app as the front (SAAS-PLAN.md): a house opened at home runs in a copy of the site of its own, a container
#                       on this machine (town-copy/). Build the copy's image first: docker build -f town-copy/Dockerfile -t southpark-town-copy:dev .
# ./start.sh --editor   the generated rulebook editor, in its own container
# ./start.sh --concept-editor   the same editor on the concept rulebook, in a second container
# ./start.sh --sdlaf-editor     the same editor on the SDLAF model's rulebook (talismans-southpark-sdlaf/), in a third
# (The app runs these itself when a form's "Rulebook editor" link is opened: app/server.js.)
# An editor runs in Docker where there is docker, and without it where there is not (a published
# site): edit-rulebook.sh --host, the same editor as this user, on the ports below, under the path
# the app serves it at (EDITOR_BASE_PATH, which the app sets).
set -euo pipefail

PROJECT_NAME="Talisman's South Park Ontology Explainer"
EXPERIENCE_DESCRIPTION="Jessica Talisman's South Park explainer on one rulebook, with interchangeable Postgres, TypeScript and OWL engines and an admin"
START_COMMAND='./start.sh'
PORT=43210
PRIMARY_URL="http://localhost:${PORT}/"
HEALTH_URL="http://localhost:${PORT}/api/health"
# The rulebook editor's ports are pinned here; the app's admin links to the UI port.
EDITOR_API_PORT=43611
EDITOR_UI_PORT=43612
EDITOR_PG_PORT=43613
# The concept rulebook's editor (concept-rulebook/): the Concepts page links to its UI port.
CONCEPT_EDITOR_API_PORT=43621
CONCEPT_EDITOR_UI_PORT=43622
CONCEPT_EDITOR_PG_PORT=43623
# Without Docker each editor also runs its page's dev server, behind its UI port, on one of these.
EDITOR_VITE_PORT=43614
CONCEPT_EDITOR_VITE_PORT=43624
export DATABASE_URL="${DATABASE_URL:-postgresql://postgres@localhost:5432/erb_talismans_southpark_ontology}"

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

fail() {
  printf 'ERROR: %s\n' "$*" >&2
  exit 1
}

free_port() {
  local port="$1" pids
  pids="$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
  if [[ -n "$pids" ]]; then
    kill $pids
    sleep 1
    pids="$(lsof -tiTCP:"$port" -sTCP:LISTEN 2>/dev/null || true)"
    [[ -z "$pids" ]] || kill -9 $pids
  fi
}

# run_editor <folder> <api port> <ui port> <pg port> <vite port>: the generated editor in that folder.
run_editor() {
  cd "$1"
  export RULEBOOK_EDITOR_API_PORT="$2" RULEBOOK_EDITOR_UI_PORT="$3" RULEBOOK_EDITOR_PG_PORT="$4" RULEBOOK_EDITOR_VITE_PORT="$5"
  if command -v docker >/dev/null 2>&1; then exec bash edit-rulebook.sh; fi
  exec bash edit-rulebook.sh --host
}

if [[ "${1:-}" == "--editor" ]]; then
  [[ -f "$PROJECT_ROOT/effortless-rulebook/edit-rulebook.sh" ]] \
    || fail "The rulebook editor is not generated: run 'effortless build' in $PROJECT_ROOT"
  printf '%s\n' "Rulebook editor: http://localhost:${EDITOR_UI_PORT}  (API http://localhost:${EDITOR_API_PORT})"
  run_editor "$PROJECT_ROOT/effortless-rulebook" "$EDITOR_API_PORT" "$EDITOR_UI_PORT" "$EDITOR_PG_PORT" "$EDITOR_VITE_PORT"
fi

if [[ "${1:-}" == "--sdlaf-editor" ]]; then
  # The SDLAF model is a project of its own inside this one; its start.sh pins its editor's ports (43631-43633).
  exec bash "$PROJECT_ROOT/talismans-southpark-sdlaf/start.sh"
fi

if [[ "${1:-}" == "--concept-editor" ]]; then
  [[ -f "$PROJECT_ROOT/concept-rulebook/edit-rulebook.sh" ]] \
    || fail "The concept rulebook editor is not generated: run 'effortless build' in $PROJECT_ROOT"
  [[ -f "$PROJECT_ROOT/concept-rulebook/talismans-southpark-ontology-concepts.json" ]] \
    || fail "There is no concept rulebook yet: run 'effortless build' in $PROJECT_ROOT, or Save in the app"
  printf '%s\n' "Concept rulebook editor: http://localhost:${CONCEPT_EDITOR_UI_PORT}  (API http://localhost:${CONCEPT_EDITOR_API_PORT})" \
    "Its Save rewrites concept-rulebook/talismans-southpark-ontology-concepts.json; the app takes that file into the ontology as the rulebook's next version."
  run_editor "$PROJECT_ROOT/concept-rulebook" "$CONCEPT_EDITOR_API_PORT" "$CONCEPT_EDITOR_UI_PORT" "$CONCEPT_EDITOR_PG_PORT" "$CONCEPT_EDITOR_VITE_PORT"
fi

for command_name in node npm python3 lsof; do
  command -v "$command_name" >/dev/null 2>&1 || fail "Required command '$command_name' was not found."
done
[[ -f "$PROJECT_ROOT/app/server.js" ]] || fail "The app is missing: $PROJECT_ROOT/app/server.js"
[[ -f "$PROJECT_ROOT/explainer/rulebook-explainer-dag/explainer-dag.js" ]] \
  || fail "The explainer is missing: run 'effortless build' in $PROJECT_ROOT"

# --front: the two commands that start and stop a copy of the site (app/lib/copies.mjs), as containers on this machine.
if [[ "${1:-}" == "--front" ]]; then
  command -v docker >/dev/null 2>&1 || fail "--front starts each opened house as a container, and docker was not found on PATH"
  docker image inspect "${TOWN_COPY_IMAGE:-southpark-town-copy:dev}" >/dev/null 2>&1 \
    || fail "--front needs the copy's image: run 'docker build -f town-copy/Dockerfile -t southpark-town-copy:dev .' in $PROJECT_ROOT"
  export TOWN_COPY_START="$PROJECT_ROOT/town-copy/start-copy.sh" TOWN_COPY_STOP="$PROJECT_ROOT/town-copy/stop-copy.sh"
  export TOWN_ENGINES=copies       # a member's town runs in a container of its own here, which is what --front is for (on Dev it runs in the site otherwise)
elif [[ -n "${1:-}" ]]; then
  fail "Unknown argument $1. Usage: ./start.sh [--front | --editor | --concept-editor | --sdlaf-editor]"
fi
free_port "$PORT"
[[ -d "$PROJECT_ROOT/app/node_modules" ]] || (cd "$PROJECT_ROOT/app" && npm install --no-audit --no-fund)

printf '%s\n' \
  "Project: $PROJECT_NAME" \
  "Experience: $EXPERIENCE_DESCRIPTION" \
  "App: $PRIMARY_URL" \
  "Admin: ${PRIMARY_URL}admin.html" \
  "Concept form: ${PRIMARY_URL}concepts.html" \
  "Health: $HEALTH_URL" \
  "Rulebook editor (optional): ./start.sh --editor  ->  http://localhost:${EDITOR_UI_PORT}" \
  "Concept rulebook editor (optional): ./start.sh --concept-editor  ->  http://localhost:${CONCEPT_EDITOR_UI_PORT}"
# The server stays in the foreground: it reports each engine's state itself (a
# missing database only switches the Postgres engine off), and a detached process
# is refused by Postgres.app's client check on this kind of machine.
cd "$PROJECT_ROOT/app"
RULEBOOK_EDITOR_UI_PORT="$EDITOR_UI_PORT" CONCEPT_EDITOR_UI_PORT="$CONCEPT_EDITOR_UI_PORT" PORT="$PORT" exec node server.js
