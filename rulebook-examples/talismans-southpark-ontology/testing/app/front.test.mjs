// The front (SAAS-PLAN.md; owner, 2026-12-14: "a user has an email ... the user has a town linked to their user, and that town stores N versions ... the
// moment someone logs in it adds them as a user ... they start with one starter town, and a 1st version of it ... they click on that first version of the
// first town as a house ... running in a new workload ... entirely ephemeral"). With the two commands that start and stop a copy set, the site keeps towns
// for the people who sign in and runs none itself: sign-in is the platform's sign-in seed (on this machine "pick who you are"; anybody with an email may
// join), a person sees only their own towns, a house opens in a copy started for it, what is saved there is the town's next house, and a new town starts
// from a template: the rulebook file's version 1, or a version an admin marked. Here a copy is a process (copy-as-process/), where the real thing is a
// container (town-copy/start-copy.sh): the front does not know the difference.
//
// Run: node --test testing/app/front.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43875;
const launcher = (more = {}) => ({ TOWN_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), TOWN_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs'), ...more });
// One browser's side of a site: its cookie is kept, and what it is answered comes back with its status.
function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, location: r.headers.get('location'), body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ask, ok };
}
// Somebody signs in on this machine: the seed's "pick who you are" (a simulated session), after joining when they are new.
async function signedIn(port, email, { join = true } = {}) {
  const v = visitor(`http://localhost:${port}`);
  if (join) await v.ok('POST', '/api/join', { email });
  await v.ok('POST', '/api/auth/simulated/sign-in', { email });
  return v;
}
// The browser's side of a copy: the ticket in the address the front gave is taken once.
async function inCopy(url) {
  const v = visitor(new URL(url).origin), u = new URL(url);
  assert.equal((await v.ask('GET', u.pathname + u.search)).status, 302, 'the copy takes the ticket');
  return v;
}
const people = async (copy) => (await copy.ok('GET', '/api/sdlaf?backend=typescript')).tables.Individuals.rows.map((r) => r.IndividualId);
const housesOf = (home, label) => home.towns.find((t) => t.label === label).houses;

test('the door: nobody is answered before they sign in; anybody with an email joins and is given a starter town; a person sees only their own', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: launcher() });
  try {
    const stranger = visitor(`http://localhost:${PORT}`);
    const health = await stranger.ok('GET', '/api/health');
    assert.deepEqual([health.front, health.door.mode], [true, 'dev'], 'the health check is open and says this site is the front');
    assert.equal(health.door.words.brand, 'Effortless Towns');
    assert.equal((await stranger.ask('GET', '/api/home')).status, 401, 'home needs somebody');
    assert.equal((await stranger.ask('GET', '/api/versions')).status, 401);
    for (const page of ['/', '/v2/', '/v1/index.html', '/versions.html', '/admin.html']) assert.deepEqual([(await stranger.ask('GET', page)).status, (await stranger.ask('GET', page)).location], [302, '/v2/towns.html'], `${page} is home`);
    assert.equal((await stranger.ask('GET', '/v2/towns.html')).status, 200);
    assert.equal((await stranger.ask('POST', '/api/auth/simulated/sign-in', { email: 'nobody@example.org' })).status, 403, 'an address nobody joined with is not let in');
    assert.equal((await stranger.ask('POST', '/api/join', { email: 'not an address' })).status, 400);
    // Wendy joins and signs in: she is a person now, with one town and one house, the rulebook file's version 1
    const wendy = await signedIn(PORT, 'Wendy@Example.org');
    const session = await wendy.ok('GET', '/api/auth/session');
    assert.deepEqual([session.signedIn, session.user.email], [true, 'wendy@example.org']);
    const home = await wendy.ok('GET', '/api/home');
    assert.deepEqual([home.who.email, home.who.admin], ['wendy@example.org', false]);
    assert.deepEqual(home.towns.map((t) => [t.label, t.houses.map((h) => [h.number, h.name])]), [['My first town', [[1, 'The starter town']]]], 'a starter town with a first house');
    assert.ok(home.towns[0].houses[0].data.people.some((p) => p.label === 'Stan'), 'the house says who is in town');
    assert.deepEqual(home.templates.map((t) => [t.key, t.name]), [['file', 'The starter town']], 'the one template every site has');
    assert.equal(home.towns[0].houses[0].hash, (await wendy.ok('GET', '/api/home')).towns[0].houses[0].hash);
    assert.equal((await wendy.ok('GET', '/api/home')).towns.length, 1, 'asked again, she still has one town');
    // the front runs no town of its own: the site's other routes answer nobody
    assert.equal((await wendy.ask('POST', '/api/facts', { subject: 'Stan', property: 'attends', object: 'x' })).status, 403);
    assert.equal((await wendy.ask('GET', '/api/versions')).status, 403);
    // Bebe joins: her own town, and nothing of Wendy's
    const bebe = await signedIn(PORT, 'bebe@example.org');
    const hers = await bebe.ok('GET', '/api/home');
    assert.equal(hers.towns.length, 1);
    assert.notEqual(hers.towns[0].id, home.towns[0].id);
    const wendysHouse = home.towns[0].houses[0].key;
    assert.match((await bebe.ask('POST', '/api/houses/open', { facts: wendysHouse })).body.error, /not one of your houses/, 'another person\'s house is not hers to open');
    assert.match((await bebe.ask('POST', `/api/versions/${wendysHouse}/template`, { on: true })).body.error, /Only an admin/);
    assert.match((await bebe.ask('POST', `/api/towns/${home.towns[0].id}/rename`, { label: 'Mine now' })).body.error, /not one of your towns/);
    // signed out, she is a stranger again
    await bebe.ok('POST', '/api/auth/logout');
    assert.equal((await bebe.ask('GET', '/api/home')).status, 401);
  } finally { app.stop(); }
});

test('a house is opened in a copy of its own; what is saved there is the town\'s next house; what is not saved goes with the copy', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1, env: launcher() });
  let opened = null, wendy = null;
  try {
    wendy = await signedIn(PORT + 1, 'wendy@example.org');
    const first = housesOf(await wendy.ok('GET', '/api/home'), 'My first town')[0];
    opened = await wendy.ok('POST', '/api/houses/open', { facts: first.key });
    assert.match(opened.url, /^http:\/\/localhost:437\d\d\/v2\/\?ticket=[0-9a-f]{48}$/, 'the front says where the copy is, with a ticket for this one browser');
    const copy = await inCopy(opened.url);
    assert.ok((await people(copy)).includes('Stan'), 'the copy runs the house');
    const state = await copy.ok('GET', '/api/admin/changes');
    assert.deepEqual([state.version, state.unsavedTotal], [1, 0], 'as its own version 1, with nothing unsaved');
    // a change and a Save in the copy, then the page around it asks the front to keep it
    await copy.ok('POST', '/api/facts', { subject: 'Butters', property: 'attends', object: 'South Park Elementary' });
    assert.equal((await copy.ok('POST', '/api/admin/save', { name: 'Butters enrols' })).version, 2);
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${opened.copy}/pull`)).kept, [2], 'kept as house 2 of her town');
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${opened.copy}/pull`)).kept, [], 'asked again, there is nothing new');
    const houses = housesOf(await wendy.ok('GET', '/api/home'), 'My first town');
    const second = houses.find((h) => h.number === 2);
    assert.deepEqual([second.name, second.baseNumber, second.engine], ['Butters enrols', 1, 'typescript'], 'with its name, the house it came from and its engine');
    assert.deepEqual(second.since.came, ['Butters'], 'and home says what changed');
    // somebody else cannot touch her copy
    const bebe = await signedIn(PORT + 1, 'bebe@example.org');
    assert.deepEqual(await bebe.ok('GET', `/api/copies/${opened.copy}`), { open: false });
    assert.match((await bebe.ask('POST', `/api/copies/${opened.copy}/pull`)).body.error, /not open any more/);
    assert.deepEqual(await bebe.ok('POST', `/api/copies/${opened.copy}/close`), { kept: [], closed: false });
    assert.equal((await bebe.ok('GET', '/api/home')).towns[0].houses.length, 1, 'and nothing of it is hers');
    // a change that is not saved, and the house is closed: it is gone, and the copy answers no more
    await copy.ok('POST', '/api/rules/inverse/switch', { on: false });
    assert.deepEqual(await wendy.ok('POST', `/api/copies/${opened.copy}/close`), { kept: [], closed: true });
    assert.equal(housesOf(await wendy.ok('GET', '/api/home'), 'My first town').length, 2, 'nothing more was kept');
    await assert.rejects(copy.ok('GET', '/api/admin/changes'), /fetch failed/, 'the copy is stopped');
    opened = null;
  } finally { if (opened) await wendy.ok('POST', `/api/copies/${opened.copy}/close`).catch(() => {}); app.stop(); }
});

test('an admin offers a version as a template; anybody starts a new town from it; the rules of one house mix with the facts of another', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2, env: launcher() });
  const open = [];
  let admin = null, wendy = null;
  try {
    // the admin (a person of the rulebook's own data) makes a town with no Chain rule and offers it
    admin = await signedIn(PORT + 2, 'admin@southpark.test', { join: false });
    const home = await admin.ok('GET', '/api/home');
    assert.equal(home.who.admin, true);
    const first = home.towns[0].houses[0];
    const made = await admin.ok('POST', '/api/houses/open', { facts: first.key });
    open.push([admin, made.copy]);
    const copy = await inCopy(made.url);
    await copy.ok('POST', '/api/rules/chain/switch', { on: false });
    await copy.ok('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    await copy.ok('POST', '/api/admin/save', { name: 'Kenny, and no chain' });
    assert.deepEqual((await admin.ok('POST', `/api/copies/${made.copy}/close`)).kept, [2]);
    open.pop();
    const offered = housesOf(await admin.ok('GET', '/api/home'), 'My first town').find((h) => h.number === 2);
    await admin.ok('POST', `/api/versions/${offered.key}/template`, { on: true });
    // Wendy sees it among the templates, with whose it is, and starts a town from it: her own town, whose first house says the same
    wendy = await signedIn(PORT + 2, 'wendy@example.org');
    const before = await wendy.ok('GET', '/api/home');
    assert.deepEqual(before.templates.map((t) => [t.name, t.by ?? null]), [['The starter town', null], ['Kenny, and no chain', 'Town Admin']]);
    assert.equal((await wendy.ask('POST', '/api/towns', { from: offered.key, label: '' })).status, 400, 'a town needs a name');
    await wendy.ok('POST', '/api/towns', { from: offered.key, label: 'Kenny\'s town' });
    const after = await wendy.ok('GET', '/api/home');
    assert.deepEqual(after.towns.map((t) => t.label), ['My first town', 'Kenny\'s town']);
    const kennys = housesOf(after, 'Kenny\'s town');
    assert.deepEqual(kennys.map((h) => [h.number, h.name, h.hash === offered.hash]), [[1, 'Kenny, and no chain', true]], 'its first house says what the template says');
    assert.ok(kennys[0].data.people.some((p) => p.label === 'Kenny'));
    assert.equal(after.towns[1].startedFrom, 'Kenny, and no chain');
    // a template is everybody's to read, and only its owner's to open: Wendy opens her own copy of it
    assert.match((await wendy.ask('POST', '/api/houses/open', { facts: offered.key })).body.error, /not one of your houses/);
    // a mix: the facts of her starter house under the rules of the admin's template (no chain), not saved yet
    const starter = housesOf(after, 'My first town')[0];
    const mix = await wendy.ok('POST', '/api/houses/open', { facts: starter.key, rules: offered.key });
    open.push([wendy, mix.copy]);
    const mixed = await inCopy(mix.url);
    const state = await mixed.ok('GET', '/api/versions');
    assert.ok(state.unsaved > 0 && state.pending, 'the mix is not saved yet');
    assert.deepEqual(state.pending.rules.on, offered.rules.on, 'its rules are the template\'s');
    assert.deepEqual(state.pending.data.people.map((p) => p.id), starter.data.people.map((p) => p.id), 'its people are her starter house\'s');
    await mixed.ok('POST', '/api/admin/save', { name: 'My town, no chain' });
    assert.deepEqual((await wendy.ok('POST', `/api/copies/${mix.copy}/close`)).kept, [2], 'saved, it is house 2 of the town the facts came from');
    open.pop();
    assert.deepEqual(housesOf(await wendy.ok('GET', '/api/home'), 'My first town').map((h) => [h.number, h.name, h.baseNumber]), [[1, 'The starter town', null], [2, 'My town, no chain', 1]]);
    // the admin stops offering it: it is no template any more, and Wendy's town is still hers
    await admin.ok('POST', `/api/versions/${offered.key}/template`, { on: false });
    const later = await wendy.ok('GET', '/api/home');
    assert.deepEqual(later.templates.map((t) => t.name), ['The starter town']);
    assert.equal(later.towns.length, 2);
  } finally { for (const [who, id] of open) await who.ok('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});

test('a copy nobody looks at is closed, and what was saved in it is kept first', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3, env: launcher({ TOWN_COPY_IDLE_MS: '6000' }) });
  try {
    const wendy = await signedIn(PORT + 3, 'wendy@example.org');
    const first = (await wendy.ok('GET', '/api/home')).towns[0].houses[0];
    const opened = await wendy.ok('POST', '/api/houses/open', { facts: first.key });
    const copy = await inCopy(opened.url);
    await copy.ok('POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await copy.ok('POST', '/api/admin/save', { name: 'Saved, then left' })).version, 2);
    // looked at, it stays: the page around it says so
    await new Promise((r) => setTimeout(r, 3500));
    assert.deepEqual(await wendy.ok('POST', `/api/copies/${opened.copy}/touch`), { open: true });
    await new Promise((r) => setTimeout(r, 3500));
    assert.equal((await copy.ok('GET', '/api/admin/changes')).version, 2, 'still there, seven seconds after it was opened');
    // left alone, it is closed within the idle time, and its save is a house of her town
    let gone = false;
    for (let i = 0; i < 40 && !gone; i++) { await new Promise((r) => setTimeout(r, 500)); gone = !(await wendy.ok('GET', `/api/copies/${opened.copy}`)).open; }
    assert.ok(gone, 'closed for being idle');
    assert.deepEqual((await wendy.ok('GET', '/api/home')).towns[0].houses.map((h) => [h.number, h.name]), [[1, 'The starter town'], [2, 'Saved, then left']], 'what was saved in it was kept');
  } finally { app.stop(); }
});

test('without the two commands the site is its own one town: no sign-in, no people, no copies', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4 });
  try {
    assert.equal((await app.api('GET', '/api/health')).front, false);
    assert.ok((await app.api('GET', '/api/versions')).versions.length >= 1, 'its versions answer anybody');
    // the rulebook file it shows is the one it runs on (this app runs on the tests' town, which has Marvin; the project's own file has not)
    assert.match(await (await fetch(`http://localhost:${PORT + 4}/rulebook/effortless-rulebook.json`)).text(), /"ThingId": "Marvin"/);
    await assert.rejects(app.api('POST', '/api/houses/open', { facts: 1 }), /starts no copies/);
    await assert.rejects(startApp({ engine: 'typescript', port: PORT + 5, env: { TOWN_COPY_START: '/bin/true' } }), /TOWN_COPY_START and TOWN_COPY_STOP go together/);
  } finally { app.stop(); }
});

test('in a browser: pick who you are, see your town\'s houses, open one in its frame, and come home by the logo of the town inside it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 6, env: launcher() });
  const page = await openPage(`http://localhost:${PORT + 6}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Stan/.test(b.textContent))`), 'the door: pick who you are');
    assert.equal(await page.run(`location.pathname`), '/v2/towns.html', 'the bare address is home');
    assert.equal(await page.run(`document.querySelectorAll('.house-card').length`), 0, 'no house is shown to nobody');
    assert.equal(await page.run(`document.getElementById('join').hidden`), false, 'somebody new can join here');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Stan/.test(b.textContent)).click()`));
    await page.until(`document.querySelectorAll('.town .house-card').length === 1`, 'Stan\'s starter town, one house');
    assert.equal(await page.run(`document.querySelector('.town .house-card .when').textContent`), 'v1 · saved just now');
    assert.equal(await page.run(`document.getElementById('join').hidden`), true);
    assert.deepEqual(await page.run(`Object.keys(localStorage)`), [], 'nothing is kept in the browser but the session\'s cookie');
    // the last card: a new town from a template
    await page.run(`document.getElementById('add-town').click()`);
    await page.until(`document.querySelectorAll('#model-list [data-start]').length === 1`, 'the templates');
    await page.run(`(() => { document.querySelector('.new-town-name').value = 'Second town'; document.querySelector('#model-list [data-start]').click(); })()`);
    await page.until(`document.querySelectorAll('.town').length === 2`, 'two towns');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.town-name')].map((h) => h.firstChild.textContent)`), ['My first town', 'Second town']);
    // open the first house: the town, in a frame, in a copy of its own
    await page.run(`document.querySelector('.town .house-card [data-open]').click()`);
    await page.until(`location.pathname === '/v2/town.html' && !document.getElementById('town').hidden`, 'the opened house, in its frame');
    const shown = JSON.parse(decodeURIComponent(await page.run(`location.hash.slice(1)`)));
    assert.ok(shown.copy && !shown.url.includes('ticket'), 'the ticket is not left in the address');
    await new Promise((r) => setTimeout(r, 4000));
    await page.click(60, 26);                                   // the logo of the town inside the frame
    await page.until(`location.pathname === '/v2/towns.html' && document.querySelectorAll('.town').length === 2`, 'home again, still signed in');
    assert.equal(await page.run(`fetch('/api/copies/${shown.copy}').then((r) => r.json()).then((j) => j.open)`), false, 'and the copy is closed');
  } finally { await page.close(); app.stop(); }
});
