// The platform scripts a published site carries (app/platform/) are the platform's own, unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '../..');
const repo = path.resolve(project, '../..');

const COPIES = ['orchestration/ontology_form.py', 'orchestration/ontology_owl.py', 'orchestration/owl_reasoner.py', 'scripts/rulebook_layout.py', 'orchestration/live_substrates.py', 'orchestration/shared.py',
  'scripts/erb_project.py', 'execution-substrates/owl/take-test.py',
  // The three modules above load rulebook-to-ontology's own Python, which the root build writes here.
  ...['ontology_form.py', 'ontology_owl.py', 'rulebook_layout.py', 'domain_ontology.py', 'shapes.py', 'reading.py', 'rulebook_to_ontology.py', 'ontology_to_rulebook.py', 'form/ontology-form.json',
    // rulebook_to_ontology.py imports formulas.py, which runs rulebook-to-owl's translation vendored beside it.
    'formulas.py', 'rulebook_to_owl/inject-into-owl.py', 'rulebook_to_owl/owl_names.py', 'rulebook_to_owl/orchestration/__init__.py',
    'rulebook_to_owl/orchestration/formula_parser.py', 'rulebook_to_owl/orchestration/shared.py', 'rulebook_to_owl/orchestration/erb_build_parameters.py']
    .map((f) => `orchestration/rulebook-to-ontology/runtime/${f}`)];
for (const file of COPIES) {
  test(`app/platform/${file} is the platform's ${file}`, () => {
    assert.equal(fs.readFileSync(path.join(project, 'app/platform', file), 'utf8'), fs.readFileSync(path.join(repo, file), 'utf8'),
      `copy it again: cp ${file} rulebook-examples/talismans-southpark-ontology/app/platform/${file}`);
  });
}

test('app/platform/orchestration/compare_values.py holds the harness\'s own lines of test-orchestrator.py', () => {
  // The harness's lines from `_NULL_STRINGS = ...` to the end of compare_values (the line before grade_substrate),
  // found by what they say, not by their line numbers: an edit higher up in the harness moves them (2026-12-01).
  const lines = (file) => fs.readFileSync(file, 'utf8').split('\n');
  const harness = lines(path.join(repo, 'orchestration/test-orchestrator.py'));
  const from = harness.findIndex((line) => line.startsWith('_NULL_STRINGS')), to = harness.findIndex((line) => line.startsWith('def grade_substrate('));
  assert.ok(from > 0 && to > from, 'the harness no longer has _NULL_STRINGS followed by grade_substrate: its value comparison moved');
  const block = harness.slice(from, to);
  while (block[block.length - 1] === '') block.pop();
  const copy = lines(path.join(project, 'app/platform/orchestration/compare_values.py'));
  const at = copy.indexOf('# ---- the harness\'s own lines, unchanged ----') + 1;
  assert.ok(at > 0, 'the copy\'s marker line is gone');
  const mine = copy.slice(at);
  while (mine[mine.length - 1] === '') mine.pop();
  assert.deepEqual(mine, block, 'copy the harness\'s lines from _NULL_STRINGS to the end of compare_values into compare_values.py again');
});

test('the project says it needs python3', () => {
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(project, 'effortless-app.json'), 'utf8')).needs, ['python3']);
});
