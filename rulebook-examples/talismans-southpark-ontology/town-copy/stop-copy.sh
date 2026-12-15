#!/usr/bin/env bash
# Stops one copy of the site started by start-copy.sh, and everything it kept (app/lib/copies.mjs: TOWN_COPY_STOP).
set -euo pipefail
[[ -n "${COPY_ID:-}" ]] || { echo "stop-copy.sh: COPY_ID is not set" >&2; exit 1; }
# A copy that has gone already is stopped: that is what was asked for.
if docker container inspect "southpark-copy-$COPY_ID" >/dev/null 2>&1; then docker rm --force --volumes "southpark-copy-$COPY_ID" >/dev/null; fi
