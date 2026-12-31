#!/bin/bash
set -e
set -o pipefail

# inject-substrate.sh for the effortless-owl execution substrate
#
# Regenerates the COMMERCIAL rulebook-to-owl output for the active domain with
# `effortless -buildLocal` from inside its output directory, then runs the test.
#
# Structure:
#   <domain>/effortless-owl/src/              - commercial transpiler output
#   execution-substrates/effortless-owl/      - this test runner

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [ -z "$ERB_DOMAIN_DIR" ] || [ ! -d "$ERB_DOMAIN_DIR" ]; then
    echo "FATAL: ERB_DOMAIN_DIR is not set or does not exist." >&2
    echo "  ERB_DOMAIN_DIR=${ERB_DOMAIN_DIR:-<unset>}" >&2
    exit 1
fi

PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
# The folder this project's rulebook-to-owl step writes to, whatever the project calls it: read off its
# effortless.json by the one resolver every runner uses (scripts/erb_project.py graded_steps). A grader that
# built the path from its own name read only projects that named their folder after it
# (scripts/tests/test_step_is_graded_as_its_tool.py).
OWL_OUT_DIR="$(python3 "$PROJECT_ROOT/scripts/erb_project.py" "$(basename "$ERB_DOMAIN_DIR")" --output-dir effortless-owl)"
GENERATED="$OWL_OUT_DIR/src/rules.shacl.ttl"

echo "=== Effortless-OWL Substrate: Regenerating from rulebook ==="
echo "  Output dir: $OWL_OUT_DIR"

mkdir -p "$OWL_OUT_DIR"
cd "$OWL_OUT_DIR"

source "$SCRIPT_DIR/../regenerate.sh"
regenerate "$GENERATED" rulebook-to-owl

cd "$SCRIPT_DIR"
"$SCRIPT_DIR/take-test.sh"
