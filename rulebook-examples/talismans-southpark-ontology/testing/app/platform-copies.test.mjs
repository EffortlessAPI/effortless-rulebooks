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
  'scripts/erb_project.py', 'execution-substrates/owl/take-test.py'];
for (const file of COPIES) {
  test(`app/platform/${file} is the platform's ${file}`, () => {
    assert.equal(fs.readFileSync(path.join(project, 'app/platform', file), 'utf8'), fs.readFileSync(path.join(repo, file), 'utf8'),
      `copy it again: cp ${file} rulebook-examples/talismans-southpark-ontology/app/platform/${file}`);
  });
}

test('app/platform/orchestration/compare_values.py holds the harness\'s own lines of test-orchestrator.py', () => {
  const lines = (file) => fs.readFileSync(file, 'utf8').split('\n');
  const harness = lines(path.join(repo, 'orchestration/test-orchestrator.py')).slice(964, 1181);
  const copy = lines(path.join(project, 'app/platform/orchestration/compare_values.py'));
  const at = copy.indexOf('# ---- the harness\'s own lines, unchanged ----') + 1;
  assert.ok(at > 0 && harness[0].startsWith('_NULL_STRINGS'), 'the marker or the harness\'s lines moved');
  assert.deepEqual(copy.slice(at, at + harness.length), harness, 'copy lines 965-1181 of orchestration/test-orchestrator.py into compare_values.py again');
});

test('the project says it needs python3', () => {
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(project, 'effortless-app.json'), 'utf8')).needs, ['python3']);
});
