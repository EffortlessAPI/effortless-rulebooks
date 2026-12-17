// The versions page after "Just Rules" and "Just Data" went (owner, 2026-12-13: "There is ONLY switch to ... And then we can import facts"):
// Switch is exactly that version with all its settings, and Pull facts takes only some kinds of facts (test: town-panel). What is left here:
// a row never moves when another version becomes current, and a switch in the line of stops goes back to the street.
//
// Run: node --test testing/app/take-versions.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43253;
const env = () => {
  const dir = tempDir('southpark-take-'), file = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), file);
  return { RULEBOOK_PATH: file, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };
};
const facts = async (app) => (await app.api('GET', '/api/rows')).Statements.filter((r) => r.IsStated).map((r) => r.StatementId).sort();
const rules = async (app) => Object.fromEntries((await app.api('GET', '/api/rows')).Rules.map((r) => [r.RuleId, !!r.IsEnabled]));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const take = (app, n, part) => app.api('POST', `/api/versions/${n}/take/${part}`);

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
    await app.api('POST', '/api/town-admin/save', { name: 'Shelly is a friend of Kyle' });
    await app.api('POST', '/api/facts', { subject: 'Shelly', property: 'isFriendOf', object: 'Marvin' });
    await app.api('POST', '/api/town-admin/save', { name: 'Shelly is a friend of Marvin as well' });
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

// Changing to a version goes back to the street (owner, 2026-12-13): in the line of stops a Switch ends on the first stop, where the town is as that version says it.
test('switching to a version in the line of stops goes back to the street, on that version', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 7, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT + 7}/versions.html`);
  try {
    await page.size(1300, 900);
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await app.api('POST', '/api/town-admin/save', { name: 'Shelly is a friend of Kyle' });
    await page.run('location.reload()');
    await page.until(`document.querySelectorAll('#list tr').length === 2 && document.querySelector('#list tr.here td').textContent === 'v2'`, 'two versions, at v2');
    await page.run(`document.querySelector('[data-switch="1"]').click()`);
    await page.until(`location.pathname === '/v2/' && new URLSearchParams(location.search).get('stop') === 'southpark'`, 'the street');
    assert.equal(Number((await app.api('GET', '/api/versions')).current), 1, 'and the rows are at version 1');
  } finally { await page.close(); app.stop(); }
});
