#!/bin/bash
set -e
set -o pipefail

# inject-substrate.sh for the effortless-golang execution substrate
#
# Regenerates the COMMERCIAL rulebook-to-go output for the active domain, then
# runs the test. Mirrors effortless-python and effortless-postgres:
# `effortless -buildLocal` from inside the transpiler's own output directory
# rebuilds just this substrate, without rebuilding every other one.
#
# Structure:
#   <domain>/<the folder its rulebook-to-go step writes>/                  - commercial transpiler output
#   execution-substrates/effortless-golang/      - this test runner

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# ERB_DOMAIN_DIR is required. Guessing a domain would silently grade one
# project's code against another project's answer key and report it as a score.
if [ -z "$ERB_DOMAIN_DIR" ] || [ ! -d "$ERB_DOMAIN_DIR" ]; then
    echo "FATAL: ERB_DOMAIN_DIR is not set or does not exist." >&2
    echo "  ERB_DOMAIN_DIR=${ERB_DOMAIN_DIR:-<unset>}" >&2
    echo "  Invoke this script via the orchestrator, which sets it to the" >&2
    echo "  active domain's directory." >&2
    exit 1
fi

PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
# The folder this project's rulebook-to-go step writes to, whatever the project calls it: read off its
# effortless.json by the one resolver every runner uses (scripts/erb_project.py graded_steps). A grader that
# built the path from its own name read only projects that named their folder after it
# (scripts/tests/test_step_is_graded_as_its_tool.py).
GO_OUT_DIR="$(python3 "$PROJECT_ROOT/scripts/erb_project.py" "$(basename "$ERB_DOMAIN_DIR")" --output-dir effortless-golang)"

echo "=== Effortless-Golang Substrate: Regenerating from rulebook ==="
echo "  Output dir: $GO_OUT_DIR"

if ! command -v effortless &> /dev/null; then
    echo "FATAL: the effortless CLI is not installed, so the commercial" >&2
    echo "  transpiler cannot run. This substrate grades that tool's output;" >&2
    echo "  without it there is nothing to grade." >&2
    exit 1
fi

if ! command -v go &> /dev/null; then
    echo "FATAL: the Go toolchain is not installed. This substrate compiles" >&2
    echo "  and runs the generated module natively." >&2
    exit 1
fi

# -buildLocal resolves the transpiler from this directory's entry in the
# project's effortless.json, so the directory has to exist before the first run.
mkdir -p "$GO_OUT_DIR"
cd "$GO_OUT_DIR"

GENERATED="$GO_OUT_DIR/erb_sdk.go"
source "$SCRIPT_DIR/../regenerate.sh"
regenerate "$GENERATED" rulebook-to-go

cd "$SCRIPT_DIR"

# Run the test for this substrate
"$SCRIPT_DIR/take-test.sh"
