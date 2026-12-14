// The town's ontology in one pop-up beside a stop (owner, 2026-12-13): who is in the town, which properties a fact can be stated
// with (each in the ontology or not), the rules, the settings, the two towns to start again from (the full town, which is version 1,
// and the basic one), and Leave town, which empties all of it. A property taken out keeps its facts in her ontology, none in effect:
// ticked again, they are back.
//
// Run: node --test testing/app/town-pop.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43471;
const statement = async (app, id) => (await app.api('GET', '/api/admin/tables/Statements')).rows.find((r) => r.StatementId === id);
const definition = (view, id) => view.tables.PropertyDefinitions.rows.find((r) => r.PropertyDefinitionId === id).IsDefined;

test('a property taken out of the ontology keeps its facts, none in effect; put back, they are there again', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const town = await app.api('GET', '/api/sdlaf');
    assert.ok(town.tables.Friendships.rows.some((r) => r.FriendA === 'Stan' && r.FriendB === 'Kyle'), 'the seed: Stan is friend of Kyle');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: 'isFriendOf', values: { IsDefined: false } }] });
    const out = await app.api('GET', '/api/sdlaf');
    assert.equal(definition(out, 'isFriendOf'), false);
    assert.equal(out.tables.Friendships.rows.length, 0, 'the town holds no friendship');
    assert.equal((await statement(app, 'Stan|isFriendOf|Kyle')).IsStated, true, 'her ontology keeps the fact, stated');
    assert.equal((await app.api('GET', '/api/admin/tables/Properties')).rows.find((r) => r.PropertyId === 'isFriendOf').IsOutOfOntology, true, 'and says the property is not in the ontology');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: 'isFriendOf', values: { IsDefined: true } }] });
    const back = await app.api('GET', '/api/sdlaf');
    assert.ok(back.tables.Friendships.rows.some((r) => r.FriendA === 'Stan' && r.FriendB === 'Kyle'), 'ticked again, the friendship is back');
  } finally { app.stop(); }
});

test('the full town is version 1 with everything on; the basic town is her family, with the rest kept switched off', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  try {
    const full = await app.api('GET', '/api/sdlaf');
    const w = full.tables.Reasoning.rows[0];
    assert.ok(Object.keys(w).filter((k) => k.endsWith('IsOn')).every((k) => w[k] === true), 'every rule is on in version 1');
    assert.ok(full.tables.PropertyDefinitions.rows.every((r) => r.IsDefined === true), 'and every property');
    const said = (t, p) => t.tables.OtherFacts.rows.filter((r) => r.Property === p).map((r) => r.Subject).sort();
    assert.deepEqual(said(full, 'isSiblingOf'), ['Stan'], 'siblings');
    assert.deepEqual(said(full, 'isJuggler'), ['Shelly'], 'a juggler');
    assert.equal(said(full, 'hasAddress').length, 6, 'everybody\'s address');
    assert.ok(full.tables.Individuals.rows.some((r) => r.IndividualId === 'NorthParkHigh'));

    const resets = (await app.api('GET', '/api/town/resets')).resets.map((r) => r.id);
    assert.deepEqual(resets, ['full-town', 'basic-town']);
    await app.api('POST', '/api/town/reset/basic-town');
    const basic = await app.api('GET', '/api/sdlaf');
    assert.ok(!basic.tables.Individuals.rows.some((r) => r.IndividualId === 'NorthParkHigh'), 'North Park High has left');
    assert.equal(basic.tables.OtherFacts.rows.length, 0, 'no colour, address, juggler or sibling');
    assert.deepEqual(basic.tables.PropertyDefinitions.rows.filter((r) => !r.IsDefined).map((r) => r.PropertyDefinitionId).sort(), ['hasAddress', 'hasFavoriteColor', 'isJuggler', 'isSiblingOf']);
    assert.equal(basic.tables.Reasoning.rows[0].ChainIsOn, false, 'the bells and whistles are off');
    assert.equal((await statement(app, 'Shelly|isJuggler|true')).IsStated, true, 'the juggler is kept in her ontology');
    assert.ok((await app.api('GET', '/api/admin/changes')).unsavedTotal > 0, 'unsaved, like any change');

    await app.api('POST', '/api/town/reset/full-town');
    const again = await app.api('GET', '/api/sdlaf');
    assert.equal(again.tables.OtherFacts.rows.length, full.tables.OtherFacts.rows.length, 'the full town is back');
    assert.ok(again.tables.Individuals.rows.some((r) => r.IndividualId === 'NorthParkHigh'));
  } finally { app.stop(); }
});

test('the pop-up: the rules moved into it, a property ticked off and on, Leave town empties everything, and a reset brings it back', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.querySelector('#town-pop .rulebox')`, 'the graph, with the rules in the pop-up');
    assert.equal(await page.run(`document.getElementById('town-pop').hidden`), true, 'the pop-up is closed until asked for');
    await page.run(`document.getElementById('town-open').click()`);
    await page.until(`!document.getElementById('town-pop').hidden && document.querySelectorAll('#town-resets [data-reset]').length === 2`, 'it opens, with the two towns');
    assert.equal(await page.run(`document.querySelectorAll('#town-pop input[data-rule]').length`), 8, 'the eight rules');
    assert.equal(await page.run(`document.querySelectorAll('#town-pop input[data-define]').length`), 12, 'the twelve properties');

    await page.run(`document.querySelector('#town-pop input[data-define="isFriendOf"]').click()`);
    await page.until(`!document.querySelector('#town-pop input[data-define="isFriendOf"]').checked`, 'friend of is out');
    assert.equal((await app.api('GET', '/api/sdlaf')).tables.Friendships.rows.length, 0);

    await page.run(`document.getElementById('leave-town').click()`);
    await page.until(`!document.querySelector('#graph [data-node]')`, 'nobody is left');
    const empty = await app.api('GET', '/api/sdlaf');
    assert.equal(empty.tables.Individuals.rows.length, 0);
    assert.ok(empty.tables.PropertyDefinitions.rows.every((r) => r.IsDefined === false), 'no property');
    const w = empty.tables.Reasoning.rows[0];
    assert.ok(Object.keys(w).filter((k) => k.endsWith('IsOn')).every((k) => w[k] === false), 'no rule');

    assert.equal(await page.run(`document.getElementById('town-pop').hidden`), false, 'the pop-up stays open, to add things back from');
    await page.run(`document.querySelector('[data-reset="full-town"]').click()`);
    await page.until(`document.querySelector('#graph [data-node="Randy"]')`, 'the full town is back');
    assert.ok((await app.api('GET', '/api/sdlaf')).tables.PropertyDefinitions.rows.every((r) => r.IsDefined === true));
  } finally { await page.close(); app.stop(); }
});

// Found by the owner (2026-12-13): Stan stated a Student was counted in "Stated facts 3" and not listed under What is stated, which
// listed only the links. Every stated fact is listed: a class stated of somebody, a value (an age, a grade level, a role), and a value
// of a property the model has no column for (a favorite color); the list is as long as the town's own count of stated facts.
test('What is stated lists every stated fact, not only the links: as many lines as the count says', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.querySelectorAll('#stated li').length`, 'the graph and what is stated');
    const lines = () => page.run(`[...document.querySelectorAll('#stated li')].map((li) => [...li.querySelectorAll('.triple > *')].map((e) => e.textContent.trim()).join(' '))`);
    const said = await lines();
    for (const line of ['Stan is a Person', 'Stan has age 10', 'Stan has grade level 4', 'Stan has role Student', 'Stan has favorite color royalblue', 'Shelly is juggler true', 'North Park High is a School']) assert.ok(said.includes(line), `${line}, in ${JSON.stringify(said)}`);
    const count = Number((await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].CountOfStatedFacts);
    assert.equal(said.length, count, 'as many lines as the count of stated facts');
    // Stated on Stan's card, Student is listed at once.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Individuals', key: 'Stan', values: { IsAssertedStudent: true } }] });
    await page.run(`window.dispatchEvent(new MessageEvent('message', { data: { type: 'erb-look' }, origin: location.origin })); true`);
    await page.until(`[...document.querySelectorAll('#stated li')].some((li) => [...li.querySelectorAll('.triple > *')].map((e) => e.textContent.trim()).join(' ') === 'Stan is a Student')`, 'Stan is a Student, listed');
  } finally { await page.close(); app.stop(); }
});
