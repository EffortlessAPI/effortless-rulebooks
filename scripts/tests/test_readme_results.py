#!/usr/bin/env python3
"""The README states the results the governing rulebook records, and no others.

A reader found the README's results table with 16 rows under the words "17 of 17 substrates conformant"
(2026-12-17): the table had been typed, and a later run had graded 13. The section "What has been
checked" is now written by scripts/readme-results.py from ConformanceRuns, ConformanceResults and
RulebookDomains, and this test fails when README.md does not hold exactly that.

    python3 scripts/tests/test_readme_results.py        (or pytest)
"""
import importlib.util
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

    def test_the_prose_carries_no_counts_and_does_not_grade_the_product(self):
        """Owner, 2026-12-31: dozens of examples and over a dozen substrates, with no exact count of either in the prose, and no
        commentary on what a result fails to show. A score is a row of a table."""
        text = (REPO / 'README.md').read_text()
        ours = text[:text.index('<!-- faq:start')]
        ours = ours[:ours.index('## Local transpiler bus')]          # (the block each project's README ends with, the same in all of them)
        prose = '\n'.join(line for line in ours.splitlines() if not line.startswith(('|', '▶', '[!')))
        counts = re.findall(r'\b\d+\*{0,2} (?:of them|projects|examples|toys|engines|substrates)\b', prose)
        self.assertEqual(counts, [], 'a count of projects or engines in the prose')
        self.assertTrue('dozens of examples' in prose and 'over a dozen substrates' in prose)
        for gone in ('does not show', 'nothing more is claimed', 'and that is all', 'not complete', 'fell short', 'read the first table',
                     'how far each result goes', 'cannot judge', 'informational'):
            self.assertFalse(gone in ours, f'README.md says {gone!r}')

    def test_a_score_under_100_is_the_most_recent_of_its_engine_on_its_project(self):
        spec = importlib.util.spec_from_file_location('readme_results', REPO / 'scripts' / 'readme-results.py')
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        runs = {'old': {'Domain': 'd', 'RanOn': '2026-01-01'}, 'new': {'Domain': 'd', 'RanOn': '2026-02-01'}}
        result = lambda run, engine, score: {'Run': run, 'SubstrateName': engine, 'Score': score, 'FieldsTested': 10, 'FieldsPassed': score / 10}
        latest = module.latest_results(runs, [result('new', 'owl', 100.0), result('old', 'owl', 40.0), result('old', 'cobol', 30.0)])
        self.assertEqual([(k, x['Score']) for k, x in module.under_100(latest)], [(('d', 'cobol'), 30.0)])


if __name__ == '__main__':
    unittest.main()
