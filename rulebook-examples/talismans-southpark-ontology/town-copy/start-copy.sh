#!/usr/bin/env bash
# Starts one copy of the site as a container on this machine (app/lib/copies.mjs: TOWN_COPY_START).
# In its environment: COPY_ID, COPY_PORT, RUN_AS, TOWN_TOKEN, TOWN_TICKET, TOWN_FRONT_ORIGIN (the last four go to the container
# by name, never on a command line). Prints the address the copy answers at as its last line.
# The image is town-copy/Dockerfile's: build it from the project folder with
#   docker build -f town-copy/Dockerfile -t southpark-town-copy:dev .
set -euo pipefail
IMAGE="${TOWN_COPY_IMAGE:-southpark-town-copy:dev}"
for name in COPY_ID COPY_PORT RUN_AS TOWN_TOKEN TOWN_TICKET TOWN_FRONT_ORIGIN; do
  [[ -n "${!name:-}" ]] || { echo "start-copy.sh: $name is not set" >&2; exit 1; }
done
command -v docker >/dev/null 2>&1 || { echo "start-copy.sh: docker was not found on PATH" >&2; exit 1; }
docker image inspect "$IMAGE" >/dev/null 2>&1 || { echo "start-copy.sh: there is no image $IMAGE on this machine: build it (docker build -f town-copy/Dockerfile -t $IMAGE . in the project folder)" >&2; exit 1; }
# Published on this machine's loopback only: the browser of the person at this machine reaches it, nobody else does.
docker run --detach --rm --name "southpark-copy-$COPY_ID" --label southpark.copy=1 \
  --publish "127.0.0.1:${COPY_PORT}:8080" \
  --env RUN_AS --env TOWN_TOKEN --env TOWN_TICKET --env TOWN_FRONT_ORIGIN \
  "$IMAGE" >/dev/null
echo "http://localhost:${COPY_PORT}"
