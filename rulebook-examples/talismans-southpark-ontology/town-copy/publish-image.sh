#!/usr/bin/env bash
# Builds the copy's image for Control Plane's processors and pushes it to the org's registry, under a tag given here:
#   town-copy/publish-image.sh 2026-12-15a
# Then name that tag as TOWN_COPY_IMAGE in effortless-app.json (//image/southpark-town-copy:<tag>) and publish: a house opened on the published site runs the
# image, and the site itself runs the release, so the two are level only when both were made from the same build.
# It needs Docker and this machine's Control Plane login (cpln image docker-login). It pushes to the org's registry: that is a change to a hosted system.
set -euo pipefail
TAG="${1:-}"
[[ -n "$TAG" ]] || { echo "usage: town-copy/publish-image.sh <tag>" >&2; exit 1; }
PROJECT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ORG="${TOWN_COPY_CPLN_ORG:-effortlessapi}"
command -v docker >/dev/null 2>&1 || { echo "docker was not found on PATH" >&2; exit 1; }
command -v cpln >/dev/null 2>&1 || { echo "cpln was not found on PATH" >&2; exit 1; }
cpln image docker-login --org "$ORG" >/dev/null
cd "$PROJECT"
docker buildx build --platform linux/amd64 -f town-copy/Dockerfile -t "$ORG.registry.cpln.io/southpark-town-copy:$TAG" --push .
echo "//image/southpark-town-copy:$TAG"
