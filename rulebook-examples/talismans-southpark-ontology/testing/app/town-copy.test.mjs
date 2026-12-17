// A copy of the site that runs one town (SAAS-PLAN.md; owner, 2026-12-14: "when someone logs in and picks a specific rulebook version - THAT VERSION should
// be used to start a new workload, that starts up with the same build of the town - but without the login, or version picker ... it could even be run in an
// iframe of the main site"). RUN_AS=town: the copy answers only the site that started it (a token) and the one browser that site gave a ticket to; it is
// handed its town by one request; it has no versions of its own to go to; and the page that shows it is told when a version is saved, and pulls it.
//
// Run: node --test testing/app/town-copy.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { startApp, PROJECT, committed, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43865, FRONT_PORT = 43869;
const TOKEN = 'the-front-says-this-to-the-copy-0001', TICKET = 'the-browser-shows-this-ticket-0001', FRONT = `http://localhost:${FRONT_PORT}`;
const env = { RUN_AS: 'town', TOWN_TOKEN: TOKEN, TOWN_TICKET: TICKET, TOWN_FRONT_ORIGIN: FRONT };
const copyAt = (port) => `http://localhost:${port}`;
const asFront = async (port, method, url, body) => {
  const r = await fetch(copyAt(port) + url, { method, headers: { 'content-type': 'application/json', 'X-Town-Token': TOKEN }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
  return j;
};
const fullTown = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-town.json'), 'utf8'));
// (asked of the TypeScript engine by name: the tests keep no database for the model's Postgres engine)
const peopleOf = async (port) => (await asFront(port, 'GET', '/api/sdlaf?backend=typescript')).tables.Individuals.rows.map((r) => r.IndividualId);

test('a copy answers the site that started it and the browser that site gave a ticket to, and nobody else', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  try {
    const bare = await fetch(`${copyAt(PORT)}/api/sdlaf`);
    assert.equal(bare.status, 403, 'a stranger is refused');
    assert.equal((await fetch(`${copyAt(PORT)}/v2/`)).status, 403, 'its pages too');
    assert.equal((await fetch(`${copyAt(PORT)}/api/health`)).status, 200, 'but it says it is up');
    assert.equal((await fetch(`${copyAt(PORT)}/v2/?ticket=not-the-ticket-not-the-ticket-000`, { redirect: 'manual' })).status, 403, 'a wrong ticket is refused');
    const shown = await fetch(`${copyAt(PORT)}/v2/?stop=southpark&ticket=${TICKET}`, { redirect: 'manual' });
    assert.equal(shown.status, 302, 'the ticket is taken');
    assert.equal(shown.headers.get('location'), '/v2/?stop=southpark', 'and is not left in the address');
    const cookie = shown.headers.get('set-cookie');
    assert.match(cookie, /^town=the-browser-shows-this-ticket-0001; Path=\/; HttpOnly; SameSite=Lax$/, 'kept as a cookie the page cannot read');
    const page = await fetch(`${copyAt(PORT)}/api/sdlaf`, { headers: { cookie: cookie.split(';')[0] } });
    assert.equal(page.status, 200, 'the browser with the ticket is answered');
    assert.equal(page.headers.get('content-security-policy'), `frame-ancestors 'self' ${FRONT}`, 'and only the front may frame it (and the copy its own pages: a stop frames the street and the graph)');
    assert.equal((await fetch(`${copyAt(PORT)}/api/sdlaf`, { headers: { 'X-Town-Token': 'not-the-token-not-the-token-000000000' } })).status, 403);
    assert.ok((await peopleOf(PORT)).length > 0, 'the front is answered');
    // the browser's ticket is not the front's token: it cannot hand the copy a town or read what was saved in it
    for (const [method, url] of [['POST', '/api/town'], ['GET', '/api/town/saved']]) {
      const r = await fetch(copyAt(PORT) + url, { method, headers: { cookie: cookie.split(';')[0], 'content-type': 'application/json' }, body: method === 'POST' ? JSON.stringify({ town: fullTown() }) : undefined });
      assert.equal(r.status, 400);
      assert.match((await r.json()).error, /Only the site that started this copy/);
    }
    // a copy has no home and no versions page of its own
    for (const url of ['/', '/v2/towns.html', '/versions.html']) {
      const r = await fetch(copyAt(PORT) + url, { redirect: 'manual', headers: { 'X-Town-Token': TOKEN } });
      assert.deepEqual([r.status, r.headers.get('location')], [302, '/v2/'], `${url} is the town`);
    }
    assert.deepEqual((await asFront(PORT, 'GET', '/api/frame?form=ontology')).copy, { front: FRONT }, 'and its pages are told they are a copy');
  } finally { app.stop(); }
});

test('RUN_AS=town refuses to start without the three things the front makes for it', async () => {
  await assert.rejects(startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: 'town', TOWN_TOKEN: TOKEN, TOWN_FRONT_ORIGIN: FRONT } }), /RUN_AS=town needs TOWN_TICKET/);
  await assert.rejects(startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: 'front-door' } }), /RUN_AS is "front-door"/);
});

test('the front hands a copy its town; what is saved in the copy is the front\'s to pull; handed another town, the copy is that town and nothing else', async () => {
  // this copy starts on the committed version 1 (six individuals), as a container of the build does
  const dir = tempDir('southpark-copy-'), hub = path.join(dir, path.basename(committedHub())), MODEL = 'talismans-southpark-sdlaf-rulebook.json';
  fs.copyFileSync(committedHub(), hub);
  fs.copyFileSync(committed(`talismans-southpark-sdlaf/effortless-rulebook/${MODEL}`), path.join(dir, MODEL));
  const app = await startApp({ engine: 'typescript', port: PORT + 2, env: { ...env, RULEBOOK_PATH: hub } });
  try {
    const before = await peopleOf(PORT + 2);
    assert.ok(!before.includes('Marvin'), `the build's own town has no Marvin (${before.join(', ')})`);
    const laid = await asFront(PORT + 2, 'POST', '/api/town', { town: fullTown(), engine: 'postgres' });
    assert.equal(laid.version, 1, 'the town it is handed is its version 1');
    assert.equal(laid.engine, 'postgres', 'on the engine the version was saved with');
    const people = await peopleOf(PORT + 2);
    assert.ok(people.includes('Marvin') && people.includes('NorthParkHigh'), `the tests' town is in the copy (${people.join(', ')})`);
    const state = await asFront(PORT + 2, 'GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.unsavedTotal, state.engine], [1, 0, 'postgres'], 'version 1, nothing unsaved');
    assert.equal(state.file.changedOnDisk, false, 'and no file is held: the copy wrote its own concept file');
    assert.deepEqual((await asFront(PORT + 2, 'GET', '/api/town/saved')).saved, [], 'nothing is saved yet');
    // a change and a Save in the copy
    await asFront(PORT + 2, 'POST', '/api/facts', { subject: 'Butters', property: 'attends', object: 'South Park Elementary' });
    assert.equal((await asFront(PORT + 2, 'POST', '/api/town-admin/save', { name: 'Butters enrols' })).version, 2);
    const pulled = await asFront(PORT + 2, 'GET', '/api/town/saved');
    assert.deepEqual(pulled.saved.map((v) => [v.number, v.name, v.baseNumber, v.engine]), [[2, 'Butters enrols', 1, 'postgres']]);
    assert.ok(pulled.saved[0].rulebook.Things.data.some((r) => r.ThingId === 'Butters'), 'the saved version comes as a rulebook, with its rows');
    assert.ok(Array.isArray(pulled.saved[0].rulebook.Things.schema), 'and its fields');
    assert.deepEqual((await asFront(PORT + 2, 'GET', '/api/town/saved?after=2')).saved, [], 'asked again after it, there is nothing new');
    // what was pulled is a town: handed back to a copy, it is that town (and the copy's own earlier saves are gone)
    await asFront(PORT + 2, 'POST', '/api/town', { town: pulled.saved[0].rulebook });
    const again = await peopleOf(PORT + 2);
    assert.ok(again.includes('Butters'), `Butters is in the town handed back (${again.join(', ')})`);
    assert.deepEqual((await asFront(PORT + 2, 'GET', '/api/town/saved')).saved, []);
    assert.equal((await asFront(PORT + 2, 'GET', '/api/town-admin/changes')).version, 1);
    await assert.rejects(asFront(PORT + 2, 'POST', '/api/town', {}), /No town was handed over/);
  } finally { app.stop(); }
});

test('inside the page that shows it: the copy\'s header has no versions to go to, the logo asks that page for home, and a Save is told to it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3, env });
  // the page that shows the copy: another site, with the copy in a frame, keeping what the copy tells it
  const front = http.createServer((req, res) => {
    res.setHeader('content-type', 'text/html');
    res.end(`<!doctype html><title>front</title><script>window.told = []; addEventListener('message', (e) => { if (e.origin === '${copyAt(PORT + 3)}') told.push(e.data); });</script>
      <iframe id="town" style="width:1300px;height:800px" src="${copyAt(PORT + 3)}/v2/?stop=southpark&ticket=${TICKET}"></iframe>`);
  });
  await new Promise((r) => front.listen(FRONT_PORT, '127.0.0.1', r));
  const page = await openPage(`${FRONT}/`);
  try {
    await page.size(1400, 900);
    // the copy's own pages are another site: the test asks the copy what its header shows through the frame's own messages and through the front's token
    await page.until(`document.getElementById('town')`, 'the frame');
    const told = () => page.run(`JSON.stringify(window.told)`).then(JSON.parse);
    // a change and a Save in the copy (through the front's token): within a few seconds the page around the copy is told
    await asFront(PORT + 3, 'POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await asFront(PORT + 3, 'POST', '/api/town-admin/save', { name: 'No chain' })).version, 2);
    await page.until(`window.told.some((m) => m.type === 'town-saved' && m.version === 2)`, 'the page around the copy told of the Save');
    assert.deepEqual((await told()).filter((m) => m.type === 'town-saved'), [{ type: 'town-saved', version: 2 }], 'told once');
  } finally { await page.close(); front.close(); app.stop(); }
});

test('a town whose questions name somebody who is not in it is still opened: those questions go, and nothing else', async () => {
  // (owner, 2026-12-14: "Why can't I open any of the stan town snapshots?" A mix had put the rules of one house, which then carried the competency questions,
  // over the facts of a house Randy had left; the version saved from it named Randy in six questions and could not be opened again.)
  const app = await startApp({ engine: 'typescript', port: PORT + 4, env });
  try {
    const town = fullTown();
    const asks = town.CompetencyQuestions.data.filter((q) => q.Subject === 'Marvin' || q.Object === 'Marvin').map((q) => q.CompetencyQuestionId);
    assert.ok(asks.length > 0, 'the tests\' town asks something about Marvin');
    // Marvin is not in this town, nor any fact about him; the questions about him are left behind
    town.Things.data = town.Things.data.filter((t) => t.ThingId !== 'Marvin');
    town.Statements.data = town.Statements.data.filter((r) => r.Subject !== 'Marvin' && r.ObjectThing !== 'Marvin');
    town.VocabularyLinks.data = town.VocabularyLinks.data.filter((l) => l.Thing !== 'Marvin');
    const laid = await asFront(PORT + 4, 'POST', '/api/town', { town });
    assert.equal(laid.version, 1, 'the town is opened');
    const people = await peopleOf(PORT + 4);
    assert.ok(!people.includes('Marvin') && people.includes('Randy'), `Marvin is not in it (${people.join(', ')})`);
    const kept = (await asFront(PORT + 4, 'GET', '/api/town-admin/tables/CompetencyQuestions')).rows.map((q) => q.CompetencyQuestionId);
    assert.deepEqual(kept.filter((id) => asks.includes(id)), [], 'the questions about him are gone');
    assert.equal(kept.length, town.CompetencyQuestions.data.length - asks.length, 'and the others are all there');
    assert.equal((await asFront(PORT + 4, 'GET', '/api/town-admin/changes')).unsavedTotal, 0);
  } finally { app.stop(); }
});
