// A page is read from disk at every visit but a running app holds its rulebooks as they were when it started, so a page made after the app started asked for
// words the app never had and stopped at 'no page text "..."' (owner, 2026-12-13, three times in one day). The words a running app lacks are taken from the
// rulebook file, read again when it changes; the words it has are never replaced.
//
// Run: node --test testing/app/words-from-file.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committed, committedHub, tempDir } from '../her-app/lib.mjs';

const MODEL = 'talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json';

test('a word the rulebook file has and the running app lacks reaches the page without a restart; the words the app has stay', async () => {
  const dir = tempDir('southpark-words-');
  const hub = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), hub);
  const town = path.join(dir, 'town.json');
  fs.copyFileSync(committed(MODEL), town);
  const app = await startApp({ engine: 'typescript', port: 43393, env: { RULEBOOK_PATH: hub, SDLAF_RULEBOOK_PATH: town } });
  try {
    // The reader has unsaved changes, so the app does not take a changed file in (it never takes one over unsaved changes): the case in which it stays as it started.
    const world = (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].ReasoningId;
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolMinSize: 4 } }] });
    const before = (await app.api('GET', '/api/sdlaf')).texts;
    assert.equal(before['zz-new-word'], undefined, 'the running app has no such word');
    // The page is made later: its word is in the file, and the app is not started again.
    const file = JSON.parse(fs.readFileSync(town, 'utf8'));
    file.PageTexts.data.push({ PageTextId: 'zz-new-word', Text: 'a word made after the app started', Name: 'zz-new-word' });
    const first = file.PageTexts.data[0];
    file.PageTexts.data[0] = { ...first, Text: `${first.Text} (changed in the file)` };
    fs.writeFileSync(town, JSON.stringify(file));
    const after = (await app.api('GET', '/api/sdlaf')).texts;
    assert.equal(after['zz-new-word'], 'a word made after the app started', 'its word is on the page');
    assert.equal(after[first.PageTextId], before[first.PageTextId], 'and a word the app already had is as the app has it');
  } finally { app.stop(); }
});
