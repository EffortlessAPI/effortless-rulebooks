// A change to one of the town's settings ("A big school has at least N students") is an unsaved change, and Save keeps it
// (owner, 2026-12-10: changing the setting showed no change to save). The setting is a stored value of the town model's
// Reasoning row; her ontology has no fact for it, so it must be counted from the model's side.
//
// Run: node --test testing/app/setting-is-unsaved.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';

const PORT = 43271;
const env = () => {
  const dir = tempDir('southpark-setting-'), file = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), file);
  return { RULEBOOK_PATH: file, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };
};

test('changing the big-school setting is an unsaved change, shows in the header count, and Save names a new version', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const town = await app.api('GET', '/api/sdlaf');
    const world = town.tables.Reasoning.rows[0], was = world.BigSchoolAtLeast;
    assert.equal((await app.api('GET', '/api/admin/changes')).unsavedTotal, 0, 'nothing is unsaved to begin with');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world.ReasoningId, values: { BigSchoolAtLeast: was + 1 } }] });
    assert.equal((await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].BigSchoolAtLeast, was + 1, 'the town holds the new setting');
    const state = await app.api('GET', '/api/admin/changes');
    assert.ok(state.unsavedTotal > 0, `the setting is an unsaved change (the header says ${state.unsavedTotal})`);
    assert.ok(state.pending, 'the next version is pending');
    const saved = await app.api('POST', '/api/admin/save', { name: 'a bigger school' });
    assert.equal(saved.version, 2, 'Save is the next version, not version 1 again');
    assert.equal((await app.api('GET', '/api/admin/changes')).unsavedTotal, 0, 'nothing is unsaved after Save');
    // The version keeps it: version 1 has the setting it had, version 2 the new one.
    await app.api('POST', '/api/versions/1/switch');
    assert.equal((await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].BigSchoolAtLeast, was, 'version 1 has the setting it had');
    await app.api('POST', '/api/versions/2/switch');
    assert.equal((await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].BigSchoolAtLeast, was + 1, 'version 2 has the new setting');
  } finally { app.stop(); }
});
