#!/bin/bash
set -e
set -o pipefail

# inject-substrate.sh for the effortless-cobol execution substrate
#
# Regenerates the COMMERCIAL rulebook-to-cobol output for the active project, then runs the test. Mirrors
# effortless-python: `effortless -buildLocal` from inside the step's own output folder rebuilds just this
# substrate, without rebuilding every other one.
#
# Structure:
#   <domain>/<the folder its rulebook-to-cobol step writes>/   - commercial transpiler output (src/, erb_cobol.py)
#   execution-substrates/effortless-cobol/                     - this test runner

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

# ERB_DOMAIN_DIR is required. Guessing a domain would silently grade one
# project's code against another project's answer key and report it as a score.
if [ -z "$ERB_DOMAIN_DIR" ] || [ ! -d "$ERB_DOMAIN_DIR" ]; then
    echo "FATAL: ERB_DOMAIN_DIR is not set or does not exist." >&2
    echo "  ERB_DOMAIN_DIR=${ERB_DOMAIN_DIR:-<unset>}" >&2
    echo "  Invoke this script via the orchestrator, which sets it to the" >&2
    echo "  active domain's directory." >&2
    exit 1
fi

# The folder this project's rulebook-to-cobol step writes to, whatever the project calls it: read off its
# effortless.json by the one resolver every runner uses (scripts/erb_project.py graded_steps).
COBOL_OUT_DIR="$(python3 "$PROJECT_ROOT/scripts/erb_project.py" "$(basename "$ERB_DOMAIN_DIR")" --output-dir effortless-cobol)"

echo "=== Effortless-COBOL Substrate: Regenerating from rulebook ==="
echo "  Output dir: $COBOL_OUT_DIR"

if ! command -v effortless &> /dev/null; then
    echo "FATAL: the effortless CLI is not installed, so the commercial" >&2
    echo "  transpiler cannot run. This substrate grades that tool's output;" >&2
    echo "  without it there is nothing to grade." >&2
    exit 1
fi
if ! command -v cobc &> /dev/null; then
    echo "FATAL: GnuCOBOL (cobc) is not installed. This substrate compiles and" >&2
    echo "  runs the generated program: brew install gnucobol / apt-get install gnucobol." >&2
    exit 1
fi

# -buildLocal resolves the transpiler from this directory's entry in the
# project's effortless.json, so the directory has to exist before the first run.
mkdir -p "$COBOL_OUT_DIR"
cd "$COBOL_OUT_DIR"

GENERATED="$COBOL_OUT_DIR/src/ERBRULES.cbl"
source "$SCRIPT_DIR/../regenerate.sh"
regenerate "$GENERATED" rulebook-to-cobol

cd "$SCRIPT_DIR"

# Run the test for this substrate
"$SCRIPT_DIR/take-test.sh"
