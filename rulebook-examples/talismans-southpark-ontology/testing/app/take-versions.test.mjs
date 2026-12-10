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
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#list tr')].map((tr) => [tr.querySelector('td').textContent, [...tr.querySelectorAll('button')].map((b) => b.textContent).join('|')])`),
      [['v2', 'Make v1'], ['v1', 'Switch to it|Take data|Take rules']]);
    assert.ok(await page.run(`[...document.querySelectorAll('[data-take]')].every((b) => b.title.length > 40)`), 'each says what it does on hover');
    await page.run(`document.querySelector('[data-take="data"]').click()`);
    await page.until(`document.querySelector('#list tr.pending')`, 'the combination, as the next version, to be named');
    assert.match(await page.run(`document.getElementById('message')?.textContent || document.body.textContent`), /facts are now those of version 1/);
    assert.ok(await page.run(`[...document.querySelectorAll('[data-take]')].every((b) => b.disabled)`), 'the rest waits for it to be saved or discarded');
  } finally { await page.close(); app.stop(); }
});
