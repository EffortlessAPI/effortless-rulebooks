#!/bin/bash
set -e
set -o pipefail

# inject-substrate.sh for effortless-xlsx execution substrate
#
# This is a LICENSED Effortless substrate: the heavy lifting is done by the project's rulebook-to-xlsx step,
# which produces a workbook whose formulas mirror the rulebook. We read the computed values out of it.

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
if [ -z "$ERB_DOMAIN_DIR" ] || [ ! -d "$ERB_DOMAIN_DIR" ]; then
    echo "FATAL: ERB_DOMAIN_DIR is not set or does not exist (ERB_DOMAIN_DIR=${ERB_DOMAIN_DIR:-<unset>})." >&2
    echo "  Invoke this script via the orchestrator, which sets it to the active project's folder." >&2
    exit 1
fi
# The folder this project's rulebook-to-xlsx step writes to, whatever the project calls it: read off its
# effortless.json by the one resolver every runner uses (scripts/erb_project.py graded_steps). A grader that
# built the path from its own name read only projects that named their folder after it
# (scripts/tests/test_step_is_graded_as_its_tool.py).
XLSX_TOOL_DIR="$(python3 "$PROJECT_ROOT/scripts/erb_project.py" "$(basename "$ERB_DOMAIN_DIR")" --output-dir effortless-xlsx)"

echo "=== Effortless-XLSX Substrate: Regenerating from rulebook ==="
echo "  XLSX dir: $XLSX_TOOL_DIR"

if command -v effortless &> /dev/null; then
    cd "$XLSX_TOOL_DIR"
    effortless -buildLocal
else
    echo "Warning: effortless CLI not installed, skipping regeneration"
    echo "Install effortless or run 'effortless build' from project root"
fi

cd "$SCRIPT_DIR"

"$SCRIPT_DIR/take-test.sh"
