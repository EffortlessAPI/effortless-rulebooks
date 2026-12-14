// What the street can draw (owner, 2026-12-13): the street knows how to draw friends playing, a juggler, siblings fighting, a favorite color, an address, a
// student's cap, a big school with its bus and an empty school, and nothing of what gives somebody a sibling or makes them a juggler. Each is a row of the town's
// StreetFeatures that The town pop-up beside a stop switches on and off ("What the street can draw"), so the street can be shown with few of its features or all.
// A feature off is not drawn; the fact it reads stays in the town, on the graph and in the lists. The plan's own rules (rows made for the purpose, and the table
// absent) are in street.test.mjs; here it is the pop-up, the street and the graph on the real model.
//
// Run: node --test testing/app/street-features.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43551;
const IDS = ['friendsPlay', 'juggler', 'siblingFights', 'favoriteColor', 'address', 'studentCap', 'bigSchool', 'schoolBus', 'emptySchool'];
const isOn = (view, id) => view.tables.StreetFeatures.rows.find((r) => r.StreetFeatureId === id).IsOn;

test('the town has a row for every drawing, all on (the street as it is), and a FactPatterns row says where they are', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const town = await app.api('GET', '/api/sdlaf');
    assert.deepEqual(town.tables.StreetFeatures.rows.map((r) => r.StreetFeatureId), IDS);
    assert.ok(town.tables.StreetFeatures.rows.every((r) => r.IsOn === true && r.Label && r.Description), 'each says what it is and what it reads, and is on');
    const pattern = town.patterns.find((p) => p.Kind === 'features');
    assert.deepEqual([pattern.TableName, pattern.ObjectField, pattern.SubjectField, pattern.FlagField, pattern.Wording, pattern.SortOrder], ['StreetFeatures', 'Label', 'Description', 'IsOn', 'What the street can draw', 50]);
  } finally { app.stop(); }
});

test('the pop-up lists every drawing; switching one off changes the street and keeps the fact on the graph; Leave town and the resets do not touch them', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  // Version 1's school is not big (one student attends it): a school of one student is big, so the BIG sign and the bus are there to be switched.
  const world = (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].ReasoningId;
  await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolMinSize: 1 } }] });
  const graph = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf.html?frame=graph&backend=typescript`);
  const street = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf-model/street/`);
  const streetState = () => street.run(`JSON.stringify({ colors: document.querySelectorAll('.person.has-color').length, plates: document.querySelectorAll('.address-plate').length,
    caps: document.querySelectorAll('.student-badge').length, bigSigns: document.querySelectorAll('.neon').length, emptySigns: document.querySelectorAll('.empty-neon').length, buses: document.querySelectorAll('.bus').length,
    bare: document.querySelectorAll('.playground.bare').length, juggler: street.plan().people.filter((p) => p.juggler).length, fights: street.plan().siblings.Stan.length, friends: street.plan().friends.Stan.length })`).then(JSON.parse);
  const isOnNow = async (id) => isOn(await app.api('GET', '/api/sdlaf'), id);
  const pick = async (id) => {
    const was = await isOnNow(id);
    await graph.run(`document.querySelector('#town-pop input[data-feature="${id}"]').click()`);
    await graph.until(`document.querySelector('#town-pop input[data-feature="${id}"]').checked === ${!was}`, `${id} is switched`);
  };
  try {
    await graph.size(1300, 1000); await street.size(1500, 1900);
    await graph.until(`document.querySelector('#graph [data-node="Randy"]') && document.querySelector('#town-pop .rulebox')`, 'the graph, with the pop-up');
    await street.until(`document.querySelector('.person') && document.querySelector('.school')`, 'the street');
    await graph.run(`document.getElementById('town-open').click()`);
    await graph.until(`!document.getElementById('town-pop').hidden`, 'the pop-up opens');
    // The section, in plain words, with a switch for each drawing, its label and its explanation as hover.
    const wording = (await app.api('GET', '/api/sdlaf')).patterns.find((p) => p.Kind === 'features').Wording;
    assert.equal(await graph.run(`[...document.querySelectorAll('#town-pop h3')].some((h) => h.textContent.trim() === ${JSON.stringify(wording)})`), true, 'the heading is the FactPatterns row\'s own Wording');
    assert.equal(await graph.run(`document.querySelectorAll('#town-pop input[data-feature]').length`), IDS.length);
    const hovers = await graph.run(`[...document.querySelectorAll('#town-pop input[data-feature]')].map((i) => [i.dataset.feature, i.closest('label').title.length > 40])`);
    assert.ok(hovers.every(([, long]) => long), 'each has its explanation as the hover');
    assert.equal(await graph.run(`[...document.querySelectorAll('#town-pop input[data-feature]')].every((i) => i.checked)`), true, 'all on: the street as it is');

    // The street as it is: version 1 exercises every drawing.
    const all = await streetState();
    assert.ok(all.colors > 0 && all.plates > 0 && all.caps > 0 && all.bigSigns > 0 && all.emptySigns > 0 && all.buses > 0 && all.bare > 0 && all.juggler > 0 && all.fights > 0 && all.friends > 0, JSON.stringify(all));

    // Off, one at a time: only that drawing goes, and the town still has the fact (the graph's list of what is stated still says it).
    const stated = () => graph.run(`[...document.querySelectorAll('#stated li')].map((li) => [...li.querySelectorAll('.triple > *')].map((e) => e.textContent.trim()).join(' '))`);
    const before = await stated();
    assert.ok(before.includes('Stan has favorite color royalblue') && before.includes('Shelly is juggler true'));
    await pick('favoriteColor');
    await street.until(`document.querySelectorAll('.person.has-color').length === 0`, 'no ring of color');
    await pick('juggler');
    await street.until(`street.plan().people.every((p) => !p.juggler)`, 'no juggler');
    await pick('studentCap');
    await street.until(`document.querySelectorAll('.student-badge').length === 0`, 'no cap');
    await pick('address');
    await street.until(`document.querySelectorAll('.address-plate').length === 0`, 'no house plate');
    await pick('emptySchool');
    await street.until(`document.querySelectorAll('.empty-neon').length === 0 && document.querySelectorAll('.playground.bare').length === 0`, 'no EMPTY sign, and the playground has its equipment');
    await pick('schoolBus');
    await street.until(`document.querySelectorAll('.bus').length === 0`, 'no bus');
    assert.ok((await streetState()).bigSigns > 0, 'the BIG sign is its own switch');
    await pick('bigSchool');
    await street.until(`document.querySelectorAll('.neon').length === 0`, 'no BIG sign');
    await pick('siblingFights'); await pick('friendsPlay');
    await street.until(`street.plan().siblings.Stan.length === 0 && street.plan().friends.Stan.length === 0`, 'no fights, no friends playing');
    const after = await stated();
    assert.deepEqual(after, before, 'every fact is still in the town and in the graph\'s lists: the street only skips drawing');
    const facts = await app.api('GET', '/api/sdlaf');
    assert.ok(facts.tables.OtherFacts.rows.some((r) => r.Property === 'hasFavoriteColor') && facts.tables.Friendships.rows.length > 0, 'and in the model');

    // Leave town and the two resets are about the town: the switches stay as they are.
    await graph.run(`document.getElementById('leave-town').click()`);
    await graph.until(`!document.querySelector('#graph [data-node]')`, 'nobody is left');
    let now = await app.api('GET', '/api/sdlaf');
    assert.ok(IDS.every((id) => isOn(now, id) === false), 'Leave town leaves every drawing as it was (all off)');
    for (const reset of ['full-town', 'basic-town', 'full-town']) {
      await app.api('POST', `/api/town/reset/${reset}`);
      now = await app.api('GET', '/api/sdlaf');
      assert.ok(IDS.every((id) => isOn(now, id) === false), `the ${reset} reset leaves every drawing as it was`);
    }
    // Switched back on from the pop-up, the street draws them again.
    for (const id of IDS) await pick(id);
    await street.until(`document.querySelectorAll('.person.has-color').length > 0 && document.querySelectorAll('.address-plate').length > 0`, 'drawn again');
  } finally { await street.close(); await graph.close(); app.stop(); }
});

// The switches are about the picture, not the town: a version says what the town says (its hash), so a switch is no change to save, it is not in a version, and
// Discard (which takes the unsaved changes of the town back) leaves it as it is. (Make v1 writes the town's file with the rows as they are, which makes a switch
// the file's own, like any row.)
test('a switch is no unsaved change and is in no version: nothing to save, the same hash, Discard keeps it; a real change beside it is counted alone', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  try {
    const was = await app.api('GET', '/api/sdlaf'), changes0 = await app.api('GET', '/api/admin/changes');
    assert.equal(changes0.unsavedTotal, 0, 'a fresh town has nothing to save');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'StreetFeatures', key: 'favoriteColor', values: { IsOn: false } }] });
    const now = await app.api('GET', '/api/sdlaf'), changes1 = await app.api('GET', '/api/admin/changes');
    assert.equal(isOn(now, 'favoriteColor'), false);
    assert.equal(changes1.unsavedTotal, 0, 'nothing to save: Save could not keep it, so it is not counted');
    assert.equal(now.hash, was.hash, 'and no version says it');
    assert.equal((await app.api('GET', '/api/edits')).undoCount, 0, 'Undo goes back through the town\'s changes, and this is not one');
    // A real change beside it counts alone, and Discard takes that one back and leaves the switch.
    const world = was.tables.Reasoning.rows[0].ReasoningId;
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolMinSize: 5 } }] });
    assert.equal((await app.api('GET', '/api/admin/changes')).unsavedTotal, 2, 'the setting is the change, in the ontology\'s row and the town\'s: the switch is not counted');
    await app.api('POST', '/api/admin/discard');
    const after = await app.api('GET', '/api/sdlaf');
    assert.equal(after.tables.Reasoning.rows[0].BigSchoolMinSize, was.tables.Reasoning.rows[0].BigSchoolMinSize, 'the town is as saved');
    assert.equal(isOn(after, 'favoriteColor'), false, 'the switch is kept');
    assert.equal((await app.api('GET', '/api/admin/changes')).unsavedTotal, 0);
  } finally { app.stop(); }
});
