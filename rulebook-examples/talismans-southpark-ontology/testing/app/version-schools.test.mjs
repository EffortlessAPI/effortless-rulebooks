// Each version says what the big-school question turns on (owner, 2026-12-12: "list schools w/ their enrollment count ... make the
// setting part of the rules, and the count as part of the data side of things. Like - the data are the facts"). Its rules: how many
// students make a school big (Graphs.BigSchoolMinSize). Its data: each school somebody attends and how many attend it
// (Things.CountAsPlace). The server computes both from the version's own rows; Just Rules takes the first and Just Data the second,
// and the unsaved row shows the combination before it is saved.
//
// Run: node --test testing/app/version-schools.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43313;
const SCHOOL = 'SouthParkElementary';
const env = () => {
  const dir = tempDir('southpark-version-schools-'), file = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), file);
  return { RULEBOOK_PATH: file, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };
};
// What a row of the versions answer says: [the setting, [school, students]...].
const says = (v) => [v.rules.bigSchoolMinSize, ...v.data.schools.map((s) => [s.id, s.students])];
const byNumber = (v) => Object.fromEntries(v.versions.map((x) => [x.number, says(x)]));
const setBigAt = async (app, n) => {
  const world = (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0];
  await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world.ReasoningId, values: { BigSchoolMinSize: n } }] });
};

test('every version says how many students make a school big (its rules) and how many attend each school (its data); the unsaved row says the combination', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    let v = await app.api('GET', '/api/versions');
    assert.deepEqual(byNumber(v), { 1: [2, [SCHOOL, 1]] }, 'version 1: a big school has at least 2 students, and Stan attends South Park Elementary');
    assert.equal(v.versions[0].data.schools[0].name, 'South Park Elementary');

    // A second student is a fact: the unsaved row says so before it is saved, and v2 keeps it.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'attends', object: 'South Park Elementary' });
    v = await app.api('GET', '/api/versions');
    assert.deepEqual(says(v.pending), [2, [SCHOOL, 2]], 'the unsaved row: the same rule, two students');
    await app.api('POST', '/api/admin/save', { name: 'Kyle goes to school' });
    // A bigger big school is a rule: v3 keeps it.
    await setBigAt(app, 3);
    v = await app.api('GET', '/api/versions');
    assert.deepEqual(says(v.pending), [3, [SCHOOL, 2]], 'the unsaved row: the new rule, the same students');
    await app.api('POST', '/api/admin/save', { name: 'three make a big school' });
    v = await app.api('GET', '/api/versions');
    assert.deepEqual(byNumber(v), { 1: [2, [SCHOOL, 1]], 2: [2, [SCHOOL, 2]], 3: [3, [SCHOOL, 2]] }, 'each version says its own, whichever is current');

    // From version 1, Just Rules of v3 is the rule of v3 over the students of v1; Just Data of v3 is the students of v3 under the
    // rule of v1, which is what v2 says.
    await app.api('POST', '/api/versions/1/switch');
    v = await app.api('POST', '/api/versions/3/take/rules');
    assert.deepEqual(says(v.pending), [3, [SCHOOL, 1]], 'Just Rules: v3\'s setting, v1\'s students');
    await app.api('POST', '/api/admin/discard');
    v = await app.api('POST', '/api/versions/3/take/data');
    assert.deepEqual(says(v.pending), [2, [SCHOOL, 2]], 'Just Data: v1\'s setting, v3\'s students');
    assert.equal(v.pending.twin, 2, 'which is version 2');
    await app.api('POST', '/api/admin/discard');

    // Nobody attends a school: the unsaved row lists none.
    await app.api('POST', `/api/facts/${encodeURIComponent(`Stan|attends|${SCHOOL}`)}/switch`, { on: false });
    v = await app.api('GET', '/api/versions');
    assert.deepEqual(says(v.pending), [2], 'no school, and the rule as it was');
  } finally { app.stop(); }
});

test('the versions page shows each version\'s rules and data under the icons of Just Rules and Just Data, in the rulebook\'s words', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/versions.html`);
  try {
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'attends', object: 'South Park Elementary' });
    await app.api('POST', '/api/admin/save', { name: 'Kyle goes to school' });
    await setBigAt(app, 3);
    await page.run('location.reload()');
    await page.until(`document.querySelectorAll('#list tr').length === 3`, 'two versions and the unsaved row');
    const words = Object.fromEntries((await app.api('GET', '/api/rows')).PageTexts.map((x) => [x.PageTextId, x.Text]));
    const fill = (key, values) => words[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
    assert.deepEqual(await page.run(`['col-rules', 'col-data'].map((id) => { const th = document.getElementById(id); return [th.textContent, !!th.querySelector('svg.take-icon'), th.title.length > 30]; })`),
      [[words['versions-col-rules'], true, true], [words['versions-col-data'], true, true]], 'two columns, each under the icon of the button that takes it, saying what it is on hover');
    const rows = await page.run(`[...document.querySelectorAll('#list tr')].map((tr) => [tr.querySelector('td').textContent, tr.querySelector('td.says-rules').textContent, [...tr.querySelectorAll('td.says-data [data-school]')].map((d) => d.textContent)])`);
    assert.deepEqual(rows, [
      ['v3', fill('versions-rules-big', { count: 3 }), [fill('versions-data-school', { name: 'South Park Elementary', count: 2 })]],
      ['v2', fill('versions-rules-big', { count: 2 }), [fill('versions-data-school', { name: 'South Park Elementary', count: 2 })]],
      ['v1', fill('versions-rules-big', { count: 2 }), [fill('versions-data-school-one', { name: 'South Park Elementary' })]],
    ], 'the unsaved row (v3), then each version: its setting and its schools');
  } finally { await page.close(); app.stop(); }
});
