#!/bin/bash
set -e
set -o pipefail

# inject-substrate.sh for the effortless-python execution substrate
#
# Regenerates the COMMERCIAL rulebook-to-python output for the active domain,
# then runs the test. Mirrors effortless-postgres: `effortless -buildLocal` from
# inside the transpiler's own output directory rebuilds just this substrate,
# without rebuilding every other one.
#
# Structure:
#   <domain>/<the folder its rulebook-to-python step writes>/                  - commercial transpiler output
#   execution-substrates/effortless-python/      - this test runner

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
# The folder this project's rulebook-to-python step writes to, whatever the project calls it: read off its
# effortless.json by the one resolver every runner uses (scripts/erb_project.py graded_steps). A grader that
# built the path from its own name read only projects that named their folder after it
# (scripts/tests/test_step_is_graded_as_its_tool.py).
PYTHON_OUT_DIR="$(python3 "$PROJECT_ROOT/scripts/erb_project.py" "$(basename "$ERB_DOMAIN_DIR")" --output-dir effortless-python)"

echo "=== Effortless-Python Substrate: Regenerating from rulebook ==="
echo "  Output dir: $PYTHON_OUT_DIR"

if ! command -v effortless &> /dev/null; then
    echo "FATAL: the effortless CLI is not installed, so the commercial" >&2
    echo "  transpiler cannot run. This substrate grades that tool's output;" >&2
    echo "  without it there is nothing to grade." >&2
    exit 1
fi

# -buildLocal resolves the transpiler from this directory's entry in the
# project's effortless.json, so the directory has to exist before the first run.
mkdir -p "$PYTHON_OUT_DIR"
cd "$PYTHON_OUT_DIR"

GENERATED="$PYTHON_OUT_DIR/erb_sdk.py"
source "$SCRIPT_DIR/../regenerate.sh"
regenerate "$GENERATED" rulebook-to-python

cd "$SCRIPT_DIR"

# Run the test for this substrate
"$SCRIPT_DIR/take-test.sh"
