#!/usr/bin/env python3
"""Run every session test and print one line each. Exit 1 if any disagrees.

    python3 run_all.py

Needs: python3 with owlready2 (for the HermiT jar and to read pizza.owl), java, node and npm,
and the effortless CLI (npm install -g @effortlessapi/cli). The catalog tools are hosted, so
the machine needs network access to them and, for the Pizza file, to GitHub.
"""

import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TESTS = ["open-world", "schema-el", "schema-alc", "pizza"]


def main():
    failed = []
    for test in TESTS:
        run = subprocess.run([sys.executable, str(HERE / test / "run.py")], cwd=HERE)
        if run.returncode != 0:
            failed.append(test)
    print()
    for test in TESTS:
        result = json.loads((HERE / test / "results.json").read_text(encoding="utf-8"))
        print(f"{'FAILED' if test in failed else 'ok':7} {test:11} {result['test']}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
