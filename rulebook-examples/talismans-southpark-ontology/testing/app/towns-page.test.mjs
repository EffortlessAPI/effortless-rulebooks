// The town through time (owner, 2026-12-14: "a list of town snapshots ... where we can navigate to them based on going back to the version that we saved
// 42m ago ... Or maybe we just take the rules from 42 minutes ago, and then the facts from 2 days ago, and see what happens then"): /v2/towns.html shows
// every saved version as a house, newest first, with who was in town at its windows; a house is opened (the town is exactly that version again), and the
// rules of one house are mixed with the facts of another into a town that is not saved yet. The page decides nothing: every figure is the server's.
//
// Run: node --test testing/app/towns-page.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43855;
// Three saves on top of the tests' town: Butters comes, the Chain rule goes off, Kenny comes. Then the saves are spread over two days, in the app's own
// database (the test's own copy), so the page has "minutes ago", "hours ago" and "days ago" to say.
async function threeSaves(app) {
  const save = (name) => app.api('POST', '/api/admin/save', { name });
  await app.api('POST', '/api/facts', { subject: 'Butters', property: 'attends', object: 'South Park Elementary' });
  assert.equal((await save('Butters enrols')).version, 2);
  await app.api('POST', '/api/rules/chain/switch', { on: false });
  assert.equal((await save('No chain')).version, 3);
  await app.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
  assert.equal((await save('Kenny, a friend')).version, 4);
  const db = app.databaseUrl.split('/').pop();
  for (const [n, back] of [[2, '2 days 3 hours'], [3, '3 hours'], [4, '42 minutes']]) execFileSync('psql', ['-d', db, '-qAt', '-c', `UPDATE rulebook_versions SET saved_at = now() - interval '${back}' WHERE number = ${n}`]);
}
const houses = (page) => page.run(`[...document.querySelectorAll('#street .house-card')].map((c) => ({ v: c.dataset.version, when: c.querySelector('.when').textContent, name: c.querySelector('.house-name').lastChild.textContent, here: c.classList.contains('here'), faces: [...c.querySelectorAll('svg.house .window title')].map((t) => t.textContent) }))`);

test('every saved version is a house, newest first, with its time in words and who was in town; opening one is that version again', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await threeSaves(app);
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/towns.html`);
  try {
    await page.size(1400, 1000);
    await page.until(`document.querySelectorAll('#street .house-card').length === 4`, 'four houses');
    const list = await houses(page);
    const one = (await app.api('GET', '/api/versions')).versions[0];
    assert.deepEqual(list.map((h) => [h.v, h.when, h.name]), [['4', 'v4 · saved 42m ago', 'Kenny, a friend'], ['3', 'v3 · saved 3h ago', 'No chain'], ['2', 'v2 · saved 2 days ago', 'Butters enrols'], ['1', 'v1 · saved just now', one.name]], 'newest first, each with its number and how long ago it was saved');
    assert.ok(one.savedAt, 'version 1 is as old as its file: when it was made the starting point');
    assert.deepEqual(list.map((h) => h.here), [true, false, false, false], 'the town is on the newest');
    // who is at the windows is what the server says of each version, not something the page keeps
    const said = (await app.api('GET', '/api/versions')).versions;
    const v2 = said.find((v) => v.number === 2), v1 = said.find((v) => v.number === 1);
    assert.ok(v2.data.people.some((p) => p.label === 'Butters') && !v1.data.people.some((p) => p.label === 'Butters'), 'Butters is in version 2 and not in version 1');
    assert.ok(v2.data.people.every((p) => p.kind === 'place' || typeof p.image === 'string' || p.image === null), 'each person comes with their picture, or with none');
    assert.deepEqual(v2.since.came, ['Butters'], 'and each version says what changed since the one it was saved from');
    assert.deepEqual(said.find((v) => v.number === 3).since.rulesOff.length, 1, 'version 3 switched one rule off');
    assert.match(await page.run(`document.querySelector('.house-card[data-version="2"] .since').textContent`), /Since v1:.*Butters came/);
    assert.match(await page.run(`document.querySelector('.house-card[data-version="3"] .since').textContent`), /switched off/);
    // the rail says the same moments, newest first
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#rail .moment')].map((m) => m.textContent)`), ['42m ago', '3h ago', '2 days ago', 'just now']);
    // a day's sign stands where the day begins
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#street .day-sign .plate')].map((s) => s.textContent).slice(0, 1)`), ['Today']);
    // the last card on the street is a new town from a template: it shows the templates, each a way to start again
    assert.equal(await page.run(`document.querySelector('#street > :last-child').id`), 'add-town');
    assert.equal(await page.run(`document.getElementById('models').hidden`), true, 'the templates wait until they are asked for');
    await page.run(`document.getElementById('add-town').click()`);
    await page.until(`!document.getElementById('models').hidden && document.querySelectorAll('#model-list [data-model]').length >= 1`, 'the templates');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#model-list [data-model]')].map((b) => b.dataset.model)`), (await app.api('GET', '/api/town/resets')).resets.map((r) => r.id), 'one for each of the town\'s templates');
    // opening the house of two days ago: the town is version 2 again, and the page goes to the town's first stop
    await page.run(`document.querySelector('.house-card[data-version="2"] [data-open]').click()`);
    await page.until(`location.pathname === '/v2/' && new URLSearchParams(location.search).get('stop')`, 'the first stop');
    const now = await app.api('GET', '/api/versions');
    assert.equal(now.current, 2);
    assert.equal(now.unsaved, 0, 'exactly that version: nothing is unsaved');
    // the logo, in the header of the town, goes back to the houses; and the bare address of the site is home
    await page.until(`document.getElementById('brand')?.textContent.includes('Effortless Town Designer')`, 'the header, named Effortless Town Designer');
    assert.equal(await page.run(`document.getElementById('brand').getAttribute('href')`), '/v2/towns.html');
    assert.equal(await page.run(`document.getElementById('brand-app').textContent`), 'One model, ten forms', 'with what this town shows under the name');
    await page.run(`location.href = '/'; true`);
    await page.until(`location.pathname === '/v2/towns.html' && document.querySelector('.house-card.here')?.dataset.version === '2'`, 'home, with the town on house 2');
  } finally { await page.close(); app.stop(); }
});

test('the rules of one house with the facts of another open as a town that is not saved yet; saved, it is the next house', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  await threeSaves(app);
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/towns.html`);
  try {
    await page.size(1400, 1000);
    await page.until(`document.querySelectorAll('#street .house-card').length === 4`, 'four houses');
    assert.equal(await page.run(`document.getElementById('mix').hidden`), true, 'no mix until a side is picked');
    // the rules of version 3 (the Chain rule off)...
    await page.run(`document.querySelector('[data-take="rules"][data-of="3"]').click()`);
    await page.until(`!document.getElementById('mix').hidden && document.body.classList.contains('mix-wants-facts')`, 'the mix, asking for facts');
    assert.match(await page.run(`document.querySelector('#mix .mix-slot:not(.filled)').textContent`), /the town as it is now/, 'a side nobody picked is the town as it is now');
    // ...with the facts of version 1 (neither Butters nor Kenny)
    await page.run(`document.querySelector('[data-take="facts"][data-of="1"]').click()`);
    await page.until(`document.querySelectorAll('#mix .mix-slot.filled').length === 2`, 'both sides');
    const before = (await app.api('GET', '/api/versions')).versions;
    await page.run(`document.getElementById('mix-go').click()`);
    await page.until(`location.pathname === '/v2/'`, 'the town, to see what happens');
    const mixed = await app.api('GET', '/api/versions');
    assert.ok(mixed.unsaved > 0 && mixed.pending, 'the mix is not saved yet');
    assert.deepEqual(mixed.pending.mix, { rules: 3, facts: 1 }, 'and says what it is a mix of');
    const v3 = before.find((v) => v.number === 3), v1 = before.find((v) => v.number === 1);
    assert.deepEqual(mixed.pending.rules.on, v3.rules.on, 'its rules are version 3\'s');
    assert.deepEqual(mixed.pending.data.people.map((p) => p.id), v1.data.people.map((p) => p.id), 'its people are version 1\'s');
    assert.equal(mixed.pending.data.facts, v1.data.facts, 'and so are its stated facts');
    assert.notEqual(mixed.pending.data.concluded, v1.data.concluded, 'what follows is new: version 1\'s facts under other rules');
    // back on the street it is a house still being built, first in the row, and nothing else can be opened until it is saved or discarded
    await page.run(`location.href = '/v2/towns.html'; true`);
    await page.until(`document.querySelector('.house-card.pending')`, 'the house still being built');
    assert.equal(await page.run(`document.querySelector('#street .house-card').dataset.version`), 'pending');
    assert.match(await page.run(`document.querySelector('.house-card.pending .mixed').textContent`), /rules of v3 with the facts of v1/);
    assert.equal(await page.run(`[...document.querySelectorAll('.house-card:not(.pending) [data-open], .house-card:not(.pending) [data-take]')].every((b) => b.disabled)`), true);
    await assert.rejects(app.api('POST', '/api/versions/mix', { rules: 2 }), /not saved yet/, 'the server refuses a mix over unsaved changes too');
    // named and saved, it is the next house, first on the street, and the town is on it
    await page.run(`(() => { const i = document.getElementById('town-name'); i.value = 'Old facts, no chain'; i.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('save-town').click(); })()`);
    await page.until(`document.querySelector('#street .house-card')?.dataset.version === '5' && !document.querySelector('.house-card.pending')`, 'house 5');
    const first = (await houses(page))[0];
    assert.deepEqual([first.v, first.name, first.here], ['5', 'Old facts, no chain', true]);
    assert.equal((await app.api('GET', '/api/versions')).unsaved, 0);
  } finally { await page.close(); app.stop(); }
});

test('one side of a mix: the rules of a house over the facts as they are now; a mix that changes nothing says so', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  try {
    await threeSaves(app);
    const was = (await app.api('GET', '/api/versions')).versions;
    const same = await app.api('POST', '/api/versions/mix', { rules: 4, facts: 4 });
    assert.equal(same.changed, 0, 'the town is already version 4');
    assert.equal(same.unsaved, 0);
    const r = await app.api('POST', '/api/versions/mix', { rules: 1 });
    assert.ok(r.changed > 0);
    assert.deepEqual(r.pending.mix, { rules: 1, facts: null });
    assert.deepEqual(r.pending.rules.on, was.find((v) => v.number === 1).rules.on, 'the rules of version 1');
    assert.deepEqual(r.pending.data.people.map((p) => p.id), was.find((v) => v.number === 4).data.people.map((p) => p.id), 'over the people of version 4, where the town was');
    await assert.rejects(app.api('POST', '/api/versions/mix', {}), /Pick a snapshot/);
    await app.api('POST', '/api/admin/discard');
    await assert.rejects(app.api('POST', '/api/versions/mix', { rules: 9 }), /There is no version 9/);
  } finally { app.stop(); }
});

test('each version runs on the engine it was saved with; another can be picked on its house; the engine is the app\'s, never the browser\'s', async () => {
  const app = await startApp({ port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/v2/towns.html`);
  try {
    await page.size(1400, 1000);
    await page.until(`document.querySelector('.house-card.here .engine-pick')`, 'the house, with its engine');
    const pressed = (version) => page.run(`document.querySelector('.house-card[data-version="${version}"] .engine-pick [aria-pressed="true"]')?.textContent`);
    const fallback = (await app.api('GET', '/api/engines')).defaultId;
    assert.equal((await app.api('GET', '/api/engines')).engine, fallback, 'a town starts on the default engine');
    // the house the town is on: a press changes the engine the town runs on, at once
    await page.run(`document.querySelector('.house-card.here [data-run-now="postgres"]').click()`);
    await page.until(`document.querySelector('.house-card.here .engine-pick [aria-pressed="true"]')?.dataset.runNow === 'postgres'`, 'Postgres');
    assert.equal((await app.api('GET', '/api/engines')).engine, 'postgres');
    assert.deepEqual(await page.run(`Object.keys(localStorage).filter((k) => k.includes('backend') || k.includes('engine'))`), [], 'nothing about the engine is kept in the browser');
    // a save records the engine the town runs on
    await app.api('POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await app.api('POST', '/api/admin/save', { name: 'Saved on Postgres' })).version, 2);
    await app.api('POST', '/api/engine', { id: 'owl' });
    await app.api('POST', '/api/rules/chain/switch', { on: true });
    await app.api('POST', '/api/rules/disjoint/switch', { on: false });
    assert.equal((await app.api('POST', '/api/admin/save', { name: 'Saved on the rules' })).version, 3);
    const said = (await app.api('GET', '/api/versions')).versions;
    assert.deepEqual(said.map((v) => [v.number, v.engine]), [[1, fallback], [2, 'postgres'], [3, 'owl']], 'each version says the engine it was saved with; version 1 the default');
    // opening a house runs it on its own engine
    await page.run(`location.reload()`);
    await page.until(`document.querySelectorAll('#street .house-card').length === 3`, 'three houses');
    assert.equal(await pressed(2), 'Postgres');
    await page.run(`document.querySelector('.house-card[data-version="2"] [data-open]').click()`);
    await page.until(`location.pathname === '/v2/'`, 'the town');
    assert.equal((await app.api('GET', '/api/engines')).engine, 'postgres', 'version 2 is open on Postgres');
    assert.equal((await app.api('GET', '/api/admin/changes')).engine, 'postgres', 'and every page is told so');
    // the header of the town has no engine switch in its band any more: it is in More, and follows the app
    // (looked at on a stop of the ontology's own form: its engines are the ontology's)
    await page.run(`location.href = '/v2/?stop=graph'; true`);
    await page.until(`new URLSearchParams(location.search).get('stop') === 'graph' && document.querySelector('#more-menu #engines [data-engine]')`, 'the Graph stop');
    await page.until(`document.querySelector('#more-menu #engines [data-engine][aria-pressed="true"]')`, 'the engine, in More');
    assert.equal(await page.run(`!!document.querySelector('.band .hdr-in > .bar')`), false, 'the band has no Computed by row');
    assert.equal(await page.run(`document.querySelector('#more-menu #engines [aria-pressed="true"]').dataset.engine`), 'postgres');
    assert.equal(await page.run(`document.getElementById('brand').getAttribute('href')`), '/v2/towns.html', 'the logo goes home');
    // another engine picked on a house: that version opens on it, and nothing of the town is unsaved by that
    await page.run(`location.href = '/v2/towns.html'; true`);
    await page.until(`document.querySelector('.house-card[data-version="3"] [data-run="typescript"]')`, 'home');
    await page.run(`document.querySelector('.house-card[data-version="3"] [data-run="typescript"]').click()`);
    await page.until(`document.querySelector('.house-card[data-version="3"] .engine-pick [aria-pressed="true"]')?.dataset.run === 'typescript'`, 'TypeScript picked for house 3');
    await page.run(`document.querySelector('.house-card[data-version="3"] [data-open]').click()`);
    await page.until(`location.pathname === '/v2/'`, 'the town');
    const now = await app.api('GET', '/api/versions');
    assert.deepEqual([now.current, now.engine, now.unsaved], [3, 'typescript', 0], 'version 3, on TypeScript, with nothing unsaved');
    assert.equal(now.versions.find((v) => v.number === 3).engine, 'owl', 'the version still says the engine it was saved with');
    await assert.rejects(app.api('POST', '/api/engine', { id: 'cobol' }), /no engine/);
  } finally { await page.close(); app.stop(); }
});
