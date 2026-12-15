// The front (SAAS-PLAN.md; owner, 2026-12-14: "when they see their towns, they click on that first version of the first town as a house on that page. It
// then opens up the CURRENT USER experience ... running in a new workload ... entirely ephemeral"). With the two commands that start and stop a copy set,
// a house opened at home is handed to a copy of the site started for it and shown in a frame; what is saved there is kept at home as the next house; what
// is not saved goes with the copy; a copy nobody looks at is closed. Here a copy is a process (copy-as-process/), where the real thing is a container
// (town-copy/start-copy.sh): the front does not know the difference.
//
// Run: node --test testing/app/houses-open.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43875;
const launcher = (more = {}) => ({ TOWN_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), TOWN_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs'), ...more });
// The browser's side of a copy: the ticket in the address the front gave is taken once, and the cookie it leaves is what the pages send.
async function browserOf(url) {
  const first = await fetch(url, { redirect: 'manual' });
  assert.equal(first.status, 302, `the copy takes the ticket (${url})`);
  const cookie = first.headers.get('set-cookie').split(';')[0], origin = new URL(url).origin;
  return async (method, at, body) => {
    const r = await fetch(origin + at, { method, headers: { 'content-type': 'application/json', cookie }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${at}: ${j.error}`);
    return j;
  };
}
const people = async (copy) => (await copy('GET', '/api/sdlaf?backend=typescript')).tables.Individuals.rows.map((r) => r.IndividualId);
// Two houses beside version 1: Butters enrols (version 2), then the Chain rule goes off (version 3).
async function twoSaves(app) {
  await app.api('POST', '/api/facts', { subject: 'Butters', property: 'attends', object: 'South Park Elementary' });
  assert.equal((await app.api('POST', '/api/admin/save', { name: 'Butters enrols' })).version, 2);
  await app.api('POST', '/api/rules/chain/switch', { on: false });
  assert.equal((await app.api('POST', '/api/admin/save', { name: 'No chain' })).version, 3);
  await app.api('POST', '/api/versions/1/switch');
}

test('a house is opened in a copy of its own; what is saved there is the next house at home; what is not saved goes with the copy', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: launcher() });
  let opened = null;
  try {
    await twoSaves(app);
    assert.equal((await app.api('GET', '/api/versions')).copies, true, 'home is told that a house opens in a copy');
    opened = await app.api('POST', '/api/houses/open', { facts: 2 });
    assert.match(opened.url, /^http:\/\/localhost:437\d\d\/v2\/\?ticket=[0-9a-f]{48}$/, 'the front says where the copy is, with a ticket for this one browser');
    const copy = await browserOf(opened.url);
    assert.ok((await people(copy)).includes('Butters'), 'the copy runs version 2');
    const inCopy = await copy('GET', '/api/admin/changes');
    assert.deepEqual([inCopy.version, inCopy.unsavedTotal], [1, 0], 'as its own version 1, with nothing unsaved');
    assert.equal((await app.api('GET', '/api/versions')).current, 1, 'the front\'s own town is where it was');
    // a change and a Save in the copy, then the page around it asks the front to keep it
    await copy('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    assert.equal((await copy('POST', '/api/admin/save', { name: 'Kenny, a friend' })).version, 2);
    assert.deepEqual((await app.api('POST', `/api/copies/${opened.copy}/pull`)).kept, [4], 'kept at home as house 4');
    assert.deepEqual((await app.api('POST', `/api/copies/${opened.copy}/pull`)).kept, [], 'asked again, there is nothing new');
    const home = (await app.api('GET', '/api/versions')).versions.find((v) => v.number === 4);
    assert.deepEqual([home.name, home.baseNumber, home.engine], ['Kenny, a friend', 2, 'typescript'], 'with its name, the house it came from and its engine');
    assert.ok(home.data.people.some((p) => p.label === 'Kenny') && home.data.people.some((p) => p.label === 'Butters'));
    assert.deepEqual(home.since.came, ['Kenny']);
    // a change that is not saved, and the house is closed: it is gone, and the copy answers no more
    await copy('POST', '/api/rules/inverse/switch', { on: false });
    assert.deepEqual(await app.api('POST', `/api/copies/${opened.copy}/close`), { kept: [], closed: true });
    assert.equal((await app.api('GET', '/api/versions')).versions.length, 4, 'nothing more was kept');
    await assert.rejects(copy('GET', '/api/admin/changes'), /fetch failed/, 'the copy is stopped');
    await assert.rejects(app.api('POST', `/api/copies/${opened.copy}/pull`), /not open any more/);
    opened = null;
  } finally { if (opened) await app.api('POST', `/api/copies/${opened.copy}/close`).catch(() => {}); app.stop(); }
});

test('a mix and a template open in a copy as a town that is not saved yet', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1, env: launcher() });
  const open = [];
  try {
    await twoSaves(app);
    const said = (await app.api('GET', '/api/versions')).versions;
    // the rules of version 3 (no chain) with the facts of version 1 (no Butters)
    const mix = await app.api('POST', '/api/houses/open', { facts: 1, rules: 3 });
    open.push(mix.copy);
    const copy = await browserOf(mix.url);
    const state = await copy('GET', '/api/versions');
    assert.ok(state.unsaved > 0 && state.pending, 'the mix is not saved yet');
    assert.deepEqual(state.pending.rules.on, said.find((v) => v.number === 3).rules.on, 'its rules are version 3\'s');
    assert.deepEqual(state.pending.data.people.map((p) => p.id), said.find((v) => v.number === 1).data.people.map((p) => p.id), 'its people are version 1\'s');
    assert.equal((await copy('POST', '/api/admin/save', { name: 'Old facts, no chain' })).version, 2);
    assert.deepEqual((await app.api('POST', `/api/copies/${mix.copy}/close`)).kept, [4], 'saved, it is house 4 at home');
    open.pop();
    assert.equal((await app.api('GET', '/api/versions')).versions.find((v) => v.number === 4).baseNumber, 1);
    // a template: the town's own reset, run in the copy
    const template = (await app.api('GET', '/api/town/resets')).resets.find((r) => r.id === 'empty-town');
    assert.ok(template, 'the town has an empty template');
    const fresh = await app.api('POST', '/api/houses/open', { facts: 1, template: template.id });
    open.push(fresh.copy);
    const empty = await browserOf(fresh.url);
    assert.deepEqual(await people(empty), [], 'nobody is in the town yet');
    assert.ok((await empty('GET', '/api/admin/changes')).unsavedTotal > 0, 'and it is not saved yet');
    await assert.rejects(app.api('POST', '/api/houses/open', { facts: 9 }), /There is no version 9/);
    await assert.rejects(app.api('POST', '/api/houses/open', { facts: 1, template: 'blank' }), /not one of the town's templates/);
  } finally { for (const id of open) await app.api('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});

test('a copy nobody looks at is closed, and what was saved in it is kept first', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2, env: launcher({ TOWN_COPY_IDLE_MS: '6000' }) });
  try {
    const opened = await app.api('POST', '/api/houses/open', { facts: 1 });
    const copy = await browserOf(opened.url);
    await copy('POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await copy('POST', '/api/admin/save', { name: 'Saved, then left' })).version, 2);
    // looked at, it stays: the page around it says so
    await new Promise((r) => setTimeout(r, 3500));
    assert.deepEqual(await app.api('POST', `/api/copies/${opened.copy}/touch`), { open: true });
    await new Promise((r) => setTimeout(r, 3500));
    assert.equal((await copy('GET', '/api/admin/changes')).version, 2, 'still there, seven seconds after it was opened');
    // left alone, it is closed within the idle time, and its save is a house at home
    let gone = false;
    for (let i = 0; i < 40 && !gone; i++) { await new Promise((r) => setTimeout(r, 500)); gone = !(await app.api('GET', `/api/copies/${opened.copy}`)).open; }
    assert.ok(gone, 'closed for being idle');
    const versions = (await app.api('GET', '/api/versions')).versions;
    assert.deepEqual(versions.map((v) => [v.number, v.name]).slice(1), [[2, 'Saved, then left']], 'what was saved in it was kept');
  } finally { app.stop(); }
});

test('without the two commands a house opens here, in the site\'s own rows, and there are no copies', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  try {
    assert.equal((await app.api('GET', '/api/versions')).copies, false);
    await assert.rejects(app.api('POST', '/api/houses/open', { facts: 1 }), /starts no copies/);
    await assert.rejects(startApp({ engine: 'typescript', port: PORT + 4, env: { TOWN_COPY_START: '/bin/true' } }), /TOWN_COPY_START and TOWN_COPY_STOP go together/);
  } finally { app.stop(); }
});

test('at home, pressing a house opens it in a frame; the logo of the town inside it is the way back', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 5, env: launcher() });
  await twoSaves(app);
  const page = await openPage(`http://localhost:${PORT + 5}/`);
  try {
    await page.size(1400, 900);
    await page.until(`document.querySelectorAll('#street .house-card').length === 3`, 'three houses');
    assert.equal(await page.run(`document.querySelectorAll('.house-card.here, .house-card.pending').length`), 0, 'no house is "where the town is": each opens in a town of its own');
    assert.equal(await page.run(`!document.getElementById('copies-hint').hidden && document.getElementById('to-town').hidden`), true);
    await page.run(`document.querySelector('.house-card[data-version="2"] [data-open]').click()`);
    await page.until(`location.pathname === '/v2/town.html' && !document.getElementById('town').hidden`, 'the opened house, in its frame');
    const shown = JSON.parse(decodeURIComponent(await page.run(`location.hash.slice(1)`)));
    assert.ok(shown.copy && !shown.url.includes('ticket'), 'the ticket is not left in the address');
    assert.match(await page.run(`document.getElementById('town').src`), /^http:\/\/localhost:437\d\d\/v2\//);
    // the copy's own header is inside the frame: its logo, top left, asks this page for home (a real click, through the frame)
    await new Promise((r) => setTimeout(r, 4000));
    if (process.env.SHOT) await page.shot(process.env.SHOT, { width: 1400, height: 900 });
    await page.click(60, 26);
    await page.until(`location.pathname === '/v2/towns.html' && document.querySelectorAll('#street .house-card').length === 3`, 'home again');
    assert.deepEqual((await app.api('GET', `/api/copies/${shown.copy}`)), { open: false }, 'and the copy is closed');
  } finally { await page.close(); app.stop(); }
});
