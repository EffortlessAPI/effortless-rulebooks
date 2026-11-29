// The two platform scripts a published site carries (app/platform/) are the platform's own, unchanged.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, '../..');
const repo = path.resolve(project, '../..');

for (const file of ['orchestration/ontology_form.py', 'scripts/rulebook_layout.py']) {
  test(`app/platform/${file} is the platform's ${file}`, () => {
    assert.equal(fs.readFileSync(path.join(project, 'app/platform', file), 'utf8'), fs.readFileSync(path.join(repo, file), 'utf8'),
      `copy it again: cp ${file} rulebook-examples/talismans-southpark-ontology/app/platform/${file}`);
  });
}

test('the project says it needs python3', () => {
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(project, 'effortless-app.json'), 'utf8')).needs, ['python3']);
});
