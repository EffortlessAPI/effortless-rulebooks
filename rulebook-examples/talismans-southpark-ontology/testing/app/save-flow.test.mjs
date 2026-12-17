// Saving, in a real browser (owner, 2026-12-09): Save opens the Versions page with the next version as a row of its
// own, where it is named (a name is required) and saved, and the page you were on is where you come back to, on that
// version. Nothing else on the Versions page works until the changes are saved or discarded. Ctrl or Command S is
// Save (it takes in a text typed on a stop first); Ctrl or Command Z and the two buttons are Undo and Redo.
//
// Run: node --test testing/app/save-flow.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43252;
const BASE = `http://127.0.0.1:${PORT}`;
const env = () => {
  const dir = tempDir('southpark-save-flow-'), file = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), file);
  return { RULEBOOK_PATH: file, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };
};
const key = (page, k, mods = {}) => page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: ${JSON.stringify(k)}, bubbles: true, cancelable: true, ${Object.entries(mods).map(([m, v]) => `${m}: ${v}`).join(', ')} })) || true`);
const inFrame = (id, expression) => `(() => { const d = document.getElementById('${id}').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;

test('Save: the pill says which version it makes; its arrow carries the count and lists the changes with the name in focus and saves right there; Save itself goes to the Versions page', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=ontology`);
  try {
    await page.size(1400, 800);
    await page.until(`document.getElementById('save')?.textContent && document.querySelector('#steps.line .step')`, 'the stop');
    assert.ok(await page.run(`document.getElementById('save').disabled`), 'nothing to save yet');
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await page.until(`!document.getElementById('save').disabled && document.getElementById('save-label').textContent === 'Save v2' && !document.getElementById('save-badge').hidden && /^\\d+$/.test(document.getElementById('save-badge').textContent)`, 'the pill says Save v2 and counts the change in a badge');
    assert.ok(await page.run(`document.getElementById('save-pop').hidden`), 'the list is closed until the arrow is pressed');
    assert.ok(await page.run(`document.getElementById('save-caret').contains(document.getElementById('save-badge'))`), 'the badge is on the arrow');

    await page.run(`document.getElementById('save-caret').click()`);
    await page.until(`!document.getElementById('save-pop').hidden && document.activeElement === document.getElementById('save-name')`, 'the list of changes opens with the name in focus');
    assert.equal(await page.run(`location.pathname`), '/v2/', 'no navigation');
    assert.ok(await page.run(`document.querySelectorAll('#change-list li').length > 0`), 'the changes are listed');
    assert.ok(await page.run(`document.getElementById('save-now').disabled && document.getElementById('save-now').textContent === 'Save v2'`), 'Save v2 waits for a name');
    assert.match(await page.run(`document.querySelector('#save-pop a[href^="/versions.html"]').getAttribute('href')`), /^\/versions\.html/, 'a link to the versions page');
    // Blank spaces are no name.
    await page.run(`(() => { const n = document.getElementById('save-name'); n.value = '   '; n.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    assert.ok(await page.run(`document.getElementById('save-now').disabled`));
    await page.run(`(() => { const n = document.getElementById('save-name'); n.value = 'Kyle and Shelly'; n.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    assert.equal(await page.run(`document.getElementById('save-now').disabled`), false);
    await page.run(`document.getElementById('save-now').click()`);
    await page.until(`document.getElementById('save').disabled && document.getElementById('save-pop').hidden && document.getElementById('version')?.textContent.includes('v2')`, 'saved right there, on version 2');
    assert.equal(await page.run(`location.pathname + location.search`), '/v2/?stop=ontology', 'still on the stop');
    assert.equal(await page.run(`document.getElementById('save-label').textContent`), 'Saved');
    const versions = await app.api('GET', '/api/versions');
    assert.equal(versions.versions.find((v) => v.number === 2)?.name, 'Kyle and Shelly', 'version 2 has the name it was given');
    assert.equal(versions.pending, null);

    // Discard from the pill: back to version 2, with nothing left to save.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Stan' });
    await page.until(`document.getElementById('save-label').textContent === 'Save v3'`, 'the next one is v3');
    await page.run(`document.getElementById('save-caret').click()`);
    await page.until(`!document.getElementById('save-pop').hidden`, 'the list');
    await page.run(`document.getElementById('discard').click()`);
    await page.until(`document.getElementById('save').disabled && document.getElementById('save-pop').hidden`, 'discarded');
    // More than ten changes are a "10+" badge.
    for (const who of ['Stan', 'Shelly', 'Butters']) for (const other of ['Kyle']) await app.api('POST', '/api/facts', { subject: who, property: 'isFriendOf', object: other }).catch(() => {});
    const n = (await app.api('GET', '/api/town-admin/changes')).unsavedTotal;
    assert.ok(n > 10, `${n} changes made`);
    await page.until(`!document.getElementById('save-badge').hidden && document.getElementById('save-badge').textContent === '10+'`, 'the badge says 10+');
    assert.equal(await page.run(`document.getElementById('save-badge').textContent`), n > 10 ? '10+' : String(n));
    await app.api('POST', '/api/town-admin/discard', {}).catch(() => {});
    // The next change is v3; opened from the header's version (nothing unsaved) there is no row to name.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Stan' });
    await page.until(`!document.getElementById('save').disabled`, 'a change');
    await page.run(`document.getElementById('save').click()`);
    await page.until(`location.pathname === '/versions.html' && !!document.getElementById('version-name')`, 'the main part of Save goes to the Versions page, where the version is named');
    assert.match(await page.run(`location.search`), /save=1&return=%2Fv2%2F%3Fstop%3Dontology/, 'it knows where you came from');
    assert.equal(await page.run(`document.getElementById('app-header').dataset.app`), 'v2', 'and stays in the app you came from');
    assert.equal(await page.run(`document.querySelector('#list tr.pending').firstElementChild.textContent`), 'v3', 'v3 now');
    // Discard from the row: back to version 2, and the row goes.
    await page.run(`document.getElementById('discard-new').click()`);
    await page.until(`!document.querySelector('#list tr.pending')`, 'the row is gone once discarded');
    assert.ok(await page.run(`!document.getElementById('reset').disabled && document.getElementById('locked').hidden`), 'and the page works again');
    // Saved from the server with no name: refused, in words.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Stan' });
    await assert.rejects(app.api('POST', '/api/town-admin/save', {}), /needs a name/);
  } finally { await page.close(); app.stop(); }
});

test('Ctrl or Command S: a text typed on the stop is taken in first, then Save goes to the Versions page; the browser\'s own Save never opens', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=linkml`);
  try {
    await page.size(1400, 800);
    await page.until(inFrame('stop-editor', `!!d.getElementById('data-text') && d.getElementById('data-text').value.includes('Kyle') && !d.getElementById('refresh').disabled`), 'the LinkML data');
    await page.run(inFrame('stop-editor', `(() => { const t = d.getElementById('data-text'); t.value = t.value.replace('"Label": "Kyle"', '"Label": "Kyle Broflovski"'); t.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`));
    assert.ok(await page.run(inFrame('stop-editor', `!d.getElementById('apply').disabled`)), 'the text is edited, not applied');
    // Pressed in the text itself: it is applied (the stop's own Save), and the page stays.
    const prevented = await page.run(inFrame('stop-editor', `(() => { const e = new KeyboardEvent('keydown', { key: 's', metaKey: true, bubbles: true, cancelable: true }); d.getElementById('data-text').dispatchEvent(e); return e.defaultPrevented; })()`));
    assert.equal(prevented, true, 'the browser does not save the page');
    await page.until(`!document.getElementById('save').disabled`, 'the text was taken in: there is something to save');
    assert.equal(await page.run(`location.pathname`), '/v2/', 'and the stop stays');
    await page.until(inFrame('stop-editor', `d.getElementById('apply').disabled && !d.getElementById('data-text').classList.contains('edited')`), 'nothing is left to apply');
    // Pressed again, from the top page: the Versions page.
    await key(page, 's', { ctrlKey: true });
    await page.until(`location.pathname === '/versions.html' && !!document.getElementById('version-name')`, 'the Versions page');
    // And there, once more: the name box (no second page).
    await page.run(`document.getElementById('version-name').blur()`);
    await key(page, 's', { metaKey: true });
    assert.ok(await page.run(`document.activeElement === document.getElementById('version-name')`), 'on the Versions page Save is the name box');
  } finally { await page.close(); app.stop(); }
});

test('Undo and Redo: the two buttons and Ctrl or Command Z take the last change back and do it again, on every side of a stop', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=ontology`);
  try {
    await page.size(1400, 800);
    await page.until(`document.getElementById('undo') && document.getElementById('undo').title === 'Nothing to undo' && document.getElementById('redo').disabled`, 'nothing to undo yet');
    assert.ok(await page.run(`document.getElementById('undo').disabled`));
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    await page.until(`!document.getElementById('undo').disabled`, 'the change can be undone');
    assert.equal(await page.run(`document.getElementById('undo').title`), 'Undo: changed IsListed, IsStated, ActivationSeq, SortOrder of Kyle|isFriendOf|Shelly in Statements');
    await page.run(`document.getElementById('undo').click()`);
    await page.until(`document.getElementById('undo').disabled && !document.getElementById('redo').disabled && document.getElementById('save').disabled`, 'taken back: nothing to save, and it can be done again');
    assert.match(await page.run(`document.getElementById('redo').title`), /^Redo: changed IsListed, IsStated, ActivationSeq, SortOrder of Kyle\|isFriendOf\|Shelly/);
    assert.equal(await app.api('GET', '/api/town-admin/changes').then((s) => s.unsavedTotal), 0);
    // The key does the same, and the town's graph beside the stop follows.
    await key(page, 'z', { metaKey: true, shiftKey: true });
    await page.until(`!document.getElementById('save').disabled`, 'Command Shift Z: done again');
    await page.until(inFrame('stop-town', `!!d.querySelector('#graph .edge[data-edge="Kyle|isFriendOf|Shelly"]')`), 'and in the graph');
    await key(page, 'z', { ctrlKey: true });
    await page.until(`document.getElementById('save').disabled`, 'Control Z: taken back');
    await page.until(inFrame('stop-town', `!d.querySelector('#graph .edge[data-edge="Kyle|isFriendOf|Shelly"]')`), 'and gone from the graph');
  } finally { await page.close(); app.stop(); }
});
