#!/usr/bin/env python3
"""The README states the results the governing rulebook records, and no others.

A reader found the README's results table with 16 rows under the words "17 of 17 substrates conformant"
(2026-12-17): the table had been typed, and a later run had graded 13. The section "What has been
checked" is now written by scripts/readme-results.py from ConformanceRuns, ConformanceResults and
RulebookDomains, and this test fails when README.md does not hold exactly that.

    python3 scripts/tests/test_readme_results.py        (or pytest)
"""
import re
import subprocess
import sys
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]


class ReadmeStatesRecordedResults(unittest.TestCase):
    def test_the_results_block_is_what_the_rulebook_records(self):
        run = subprocess.run([sys.executable, str(REPO / 'scripts' / 'readme-results.py'), '--check'], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stderr or run.stdout)

    def test_no_result_is_stated_outside_the_block(self):
        text = (REPO / 'README.md').read_text()
        outside = text[:text.index('<!-- results:start')] + text[text.index('<!-- results:end -->'):]
        stated = re.findall(r'\b\d+ of \d+ (?:substrates|engines)\b|\b\d+(?:\.\d+)?% \|', outside)
        self.assertEqual(stated, [], 'a result typed into README.md outside the block scripts/readme-results.py writes')


if __name__ == '__main__':
    unittest.main()
