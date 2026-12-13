// "Take data" and "Take rules" on the versions page (owner, 2026-12-10): a version's facts laid over today's rules, or its
// rules laid over today's facts. Either is unsaved changes, so Save names the new combination (its hash) as the next
// version, or goes back to a version that already says the same. Which tables are the facts and which the rules are
// rows of __meta__ (version-fact-tables, version-rule-tables).
//
// Run: node --test testing/app/take-versions.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43253;
const env = () => {
  const dir = tempDir('southpark-take-'), file = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), file);
  return { RULEBOOK_PATH: file, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };
};
const facts = async (app) => (await app.api('GET', '/api/rows')).Statements.filter((r) => r.IsStated).map((r) => r.StatementId).sort();
const rules = async (app) => Object.fromEntries((await app.api('GET', '/api/rows')).Rules.map((r) => [r.RuleId, !!r.IsEnabled]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const take = (app, n, part) => app.api('POST', `/api/versions/${n}/take/${part}`);

test('Take data keeps the rules and takes the facts; Take rules keeps the facts and takes the rules; the result is a combination of its own', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const f1 = await facts(app), r1 = await rules(app);
    // v2: one more fact, the rules as they were. v3: the same facts under another set of rules.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    const f2 = await facts(app);
    assert.ok(f2.length > f1.length, 'a fact is stated');
    await app.api('POST', '/api/admin/save', { name: 'one more fact' });
    await app.api('POST', '/api/rules/domain/switch', { on: !r1.domain });
    await app.api('POST', '/api/rules/symmetric/switch', { on: !r1.symmetric });
    const r3 = await rules(app);
    assert.ok(!same(r1, r3), 'the rules differ');
    await app.api('POST', '/api/admin/save', { name: 'other rules' });
    let v = await app.api('GET', '/api/versions');
    assert.deepEqual(v.versions.map((x) => x.number), [1, 2, 3]);
    await app.api('POST', '/api/versions/1/switch');
    assert.ok(same(await facts(app), f1) && same(await rules(app), r1), 'back on version 1');

    // Take data from v2: the facts of v2 under v1's rules is what v2 already says: the pending change is v2.
    v = await take(app, 2, 'data');
    assert.ok(same(await facts(app), f2), 'the facts are v2\'s');
    assert.ok(same(await rules(app), r1), 'the rules are as they were');
    assert.ok(v.unsaved > 0 && v.pending, 'unsaved, to be saved or discarded');
    assert.match(v.message, /facts are now those of version 2/);
    assert.equal(v.pending.twin, 2, 'a combination that is version 2 says so, and saving goes back to it');
    await app.api('POST', '/api/admin/discard');
    assert.ok(same(await facts(app), f1), 'discarded: version 1 again');

    // Take rules from v3: v1's facts under v3's rules is a combination nobody has saved.
    v = await take(app, 3, 'rules');
    assert.ok(same(await facts(app), f1), 'the facts are as they were');
    assert.ok(same(await rules(app), r3), 'the rules are v3\'s');
    assert.equal(v.pending.twin, null, 'a new combination');
    await assert.rejects(app.api('POST', '/api/admin/save', { name: '' }), /needs a name/, 'it is named');
    await app.api('POST', '/api/admin/save', { name: 'her facts, other rules' });
    v = await app.api('GET', '/api/versions');
    const four = v.versions.find((x) => x.number === 4);
    assert.equal(four?.name, 'her facts, other rules');
    assert.equal(new Set(v.versions.map((x) => x.hash)).size, 4, 'four versions, four hashes');
    assert.equal(v.current, 4);

    // And the other way round from there: v2's facts under v4's rules (v3's) are v3, which has that hash.
    v = await take(app, 2, 'data');
    assert.ok(same(await facts(app), f2) && same(await rules(app), r3));
    assert.equal(v.pending.twin, 3);
    await app.api('POST', '/api/admin/discard');
    // Taking what is already there changes nothing, and says so.
    v = await take(app, 4, 'rules');
    assert.equal(v.unsaved, 0);
    // Nothing is taken over unsaved changes, and a version that is not there is refused.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await assert.rejects(take(app, 2, 'data'), /not saved yet/);
    await app.api('POST', '/api/admin/discard');
    await assert.rejects(take(app, 9, 'data'), /no version 9/);
    await assert.rejects(take(app, 2, 'everything'), /no "everything" to take/);
  } finally { app.stop(); }
});

test('facts that would have no property to stand on are not lost: the take is refused, by name, and nothing changes', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    await app.api('POST', '/api/concepts/edit', [
      { op: 'addColumn', table: 'Person', name: 'favoriteColor', label: 'favorite color', datatype: 'string' },
      { op: 'patch', table: 'Person', key: 'Stan', values: { favoriteColor: 'Blue' } }]);
    await app.api('POST', '/api/admin/save', { name: 'with a color' });
    const before = await facts(app);
    assert.ok(before.includes('Stan|favoriteColor|Blue'));
    // Version 1 has no such property: its rules cannot hold the fact.
    await assert.rejects(take(app, 1, 'rules'), /rules of version 1 cannot be taken: 1 stated facts would have no property or person to stand on \(Stan\|favoriteColor\|Blue\)/);
    assert.ok(same(await facts(app), before), 'the facts are as they were');
    assert.equal((await app.api('GET', '/api/versions')).unsaved, 0, 'and nothing is unsaved');
    // Its data under today's rules, the other way: version 1's facts have nothing about a color, so that one is fine.
    const v = await take(app, 1, 'data');
    assert.ok(!(await facts(app)).includes('Stan|favoriteColor|Blue'), 'the facts of version 1 say nothing of a color');
    assert.ok(v.unsaved > 0);
  } finally { app.stop(); }
});

test('the versions page has Take data and Take rules beside Switch, on every version but the current one', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/versions.html`);
  try {
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await app.api('POST', '/api/admin/save', { name: 'one more fact' });
    await page.run('location.reload()');
    await page.until(`document.querySelectorAll('#list tr').length === 2`, 'two versions');
    // The words are the rulebook's (PageTexts: Just Data, Just Rules since 2026-12-11), each after an icon (a database, a rulebook).
    const words = Object.fromEntries((await app.api('GET', '/api/rows')).PageTexts.map((x) => [x.PageTextId, x.Text]));
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#list tr')].map((tr) => [tr.querySelector('td').textContent, [...tr.querySelectorAll('button:not(.held)')].map((b) => b.textContent).join('|')])`),
      [['v2', 'Make v1'], ['v1', [words['versions-switch'], words['versions-take-data'], words['versions-take-rules']].join('|')]]);
    assert.ok(await page.run(`[...document.querySelectorAll('[data-take]')].every((b) => b.querySelector('svg.take-icon'))`), 'each carries its icon');
    assert.ok(await page.run(`[...document.querySelectorAll('[data-take]')].every((b) => b.title.length > 40)`), 'each says what it does on hover');
    await page.run(`document.querySelector('[data-take="data"]').click()`);
    await page.until(`document.querySelector('#list tr.pending')`, 'the combination, as the next version, to be named');
    assert.match(await page.run(`document.getElementById('message')?.textContent || document.body.textContent`), /facts are now those of version 1/);
    assert.ok(await page.run(`[...document.querySelectorAll('[data-take]')].every((b) => b.disabled)`), 'the rest waits for it to be saved or discarded');
  } finally { await page.close(); app.stop(); }
});

// Every row is as tall and as wide whichever version is current, so switching moves no row (owner, 2026-12-11: "the version
// height should be constant so that when 'current' at the top becomes a Switch To button, the version 1 doesn't immediately
// scroll up"). The current row holds the same buttons, unseen, and "current" sits where its Switch would be.
test('switching versions moves no row of the versions page: every row holds the same buttons in the same places', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/v1/versions.html`);
  const geometry = `[...document.querySelectorAll('#list tr')].map((tr) => { const r = tr.getBoundingClientRect(); return [tr.querySelector('td').textContent, Math.round(r.top), Math.round(r.height)]; })`;
  try {
    await page.size(1300, 900);
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await app.api('POST', '/api/admin/save', { name: 'Shelly is a friend of Kyle' });
    await app.api('POST', '/api/facts', { subject: 'Shelly', property: 'isFriendOf', object: 'Marvin' });
    await app.api('POST', '/api/admin/save', { name: 'Shelly is a friend of Marvin as well' });
    await page.run('location.reload()');
    await page.until(`document.querySelectorAll('#list tr').length === 3 && document.querySelector('#list tr.here td').textContent === 'v3'`, 'three versions, at v3');
    await new Promise((r) => setTimeout(r, 1500));   // (the header finishes drawing its line under the page: measured before that, the rows were 36 px higher than after the switch)
    const before = await page.run(geometry);
    assert.equal(new Set(before.map((r) => r[2])).size, 1, `every row is as tall: ${JSON.stringify(before)}`);
    assert.ok(await page.run(`(() => { const m = document.querySelector('tr.here .here-mark').getBoundingClientRect(), b = document.querySelector('tr.here .here-slot .held').getBoundingClientRect(); return Math.abs(m.x - b.x) < 1 && Math.abs(m.width - b.width) < 1; })()`), '"current" sits where Switch is on the other rows');
    assert.ok(await page.run(`[...document.querySelectorAll('tr.here .held')].every((b) => getComputedStyle(b).visibility === 'hidden' && b.disabled)`), 'the held buttons are unseen and do nothing');
    await page.run(`document.querySelector('[data-switch="1"]').click()`);
    await page.until(`document.querySelector('#list tr.here td')?.textContent === 'v1'`, 'at version 1');
    await new Promise((r) => setTimeout(r, 400));
    assert.deepEqual(await page.run(geometry), before, 'no row moved and none changed size');
    assert.match(await page.run(`document.getElementById('current').textContent`), /version 1\b/, 'the line above the list says where the rows are');
  } finally { await page.close(); app.stop(); }
});

// The setting for a big school is a rule (owner, 2026-12-12: "a small school should be able to get big by moving the rules, and a big
// school should be able to get small by just changing the data"). Just Rules takes it; Just Data leaves it. Until this date the
// setting (Graphs.BigSchoolMinSize) was in neither list of tables, so no take ever moved it: only Switch did.
test('the big-school setting is a rule: Just Rules moves it, Just Data does not, so a small school gets big by the rules and a big one small by the data', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const school = async () => { const v = await app.api('GET', '/api/sdlaf'); return { big: !!v.tables.Individuals.rows.find((r) => r.IndividualId === 'SouthParkElementary').IsBigSchool,
    students: v.tables.Enrollments.rows.filter((r) => r.School === 'SouthParkElementary').length, setting: Number(v.tables.Reasoning.rows[0].BigSchoolMinSize) }; };
  const setting = (n) => app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolMinSize: n } }] });
  try {
    // v1: Stan goes to the school, the setting is 2. v2: Shelly too, so two students are a big school. v3: the setting is 3, so two students are a small school.
    assert.deepEqual(await school(), { big: false, students: 1, setting: 2 });
    await app.api('POST', '/api/facts', { subject: 'Shelly', property: 'attends', object: 'South Park Elementary' });
    await app.api('POST', '/api/admin/save', { name: 'Stan and Shelly' });
    assert.deepEqual(await school(), { big: true, students: 2, setting: 2 });
    await setting(3);
    await app.api('POST', '/api/admin/save', { name: 'Three is needed' });
    assert.deepEqual(await school(), { big: false, students: 2, setting: 3 });

    // A small school gets big by the rules: version 3's data (two students, a setting of 3) under version 2's rules.
    let v = await take(app, 2, 'rules');
    assert.deepEqual(await school(), { big: true, students: 2, setting: 2 }, 'the same two students, a smaller setting: big');
    assert.equal(v.pending.twin, 2, 'and that is what version 2 says');
    await app.api('POST', '/api/admin/discard');

    // A big school gets small by the data: version 2's rules (a setting of 2) over version 1's data (Stan alone).
    await app.api('POST', '/api/versions/2/switch');
    assert.deepEqual(await school(), { big: true, students: 2, setting: 2 });
    v = await take(app, 1, 'data');
    assert.deepEqual(await school(), { big: false, students: 1, setting: 2 }, 'the setting stays; one student is a small school');
    assert.equal(v.pending.twin, 1, 'and that is what version 1 says');
    await app.api('POST', '/api/admin/discard');
    assert.deepEqual(await school(), { big: true, students: 2, setting: 2 });
  } finally { app.stop(); }
});

// The versions page counts what the reader changed (owner, 2026-12-12, filming "Just Data of version 2": the page said "1049 changes, not
// saved yet" for one person and a school taken away: the rest were the candidate rows the rules read, which go with them). The header's
// Save and the change list already count apart those the rules read; the versions page did not.
test('the versions page says how many rows the reader changed, not the candidate rows a take adds or takes away with them', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/versions.html`);
  try {
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: 'Ike', Label: 'Ike', Reasoning: 'south-park' } }] });
    await app.api('POST', '/api/admin/save', { name: 'with Ike' });
    await page.run('location.reload()');
    await page.until(`document.querySelectorAll('#list tr').length === 2`, 'two versions');
    await page.run(`document.querySelector('[data-take="data"][data-version="1"]').click()`);
    await page.until(`document.querySelector('#list tr.pending')`, 'the take, as the next version, to be named');
    const v = await app.api('GET', '/api/versions');
    assert.ok(v.unsaved > 100, `the candidates are many rows (${v.unsaved})`);
    const said = Number((await page.run(`document.querySelector('#list tr.pending').textContent`)).match(/(\d+) changes?/)[1]);
    assert.ok(said > 0 && said <= 5, `the page counts the rows that were changed, not ${v.unsaved}: it said ${said}`);
    assert.equal(said, v.shown, 'and says what the view says');
    assert.match(await page.run(`document.getElementById('current').textContent`), new RegExp(`\\b${said} changes?\\b`), 'the line above the list says the same');
  } finally { await page.close(); app.stop(); }
});

// Changing to a version goes back to the street (owner, 2026-12-13): in the line of stops a Switch ends on the first stop, where the town is as that version says it.
test('switching to a version in the line of stops goes back to the street, on that version', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 7, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT + 7}/versions.html`);
  try {
    await page.size(1300, 900);
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await app.api('POST', '/api/admin/save', { name: 'Shelly is a friend of Kyle' });
    await page.run('location.reload()');
    await page.until(`document.querySelectorAll('#list tr').length === 2 && document.querySelector('#list tr.here td').textContent === 'v2'`, 'two versions, at v2');
    await page.run(`document.querySelector('[data-switch="1"]').click()`);
    await page.until(`location.pathname === '/v2/' && new URLSearchParams(location.search).get('stop') === 'southpark'`, 'the street');
    assert.equal(Number((await app.api('GET', '/api/versions')).current), 1, 'and the rows are at version 1');
  } finally { await page.close(); app.stop(); }
});
