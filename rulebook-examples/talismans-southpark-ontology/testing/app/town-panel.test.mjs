// The one pop-up beside a stop, "Town v<n>" (owner, 2026-12-13): the town's big setting as a slider, the versions (switch to one: exactly that
// version with all its settings; save the unsaved rows; pull only some kinds of facts; start again from a template), the avatars (click one to
// add that person), the picks (defined classes, her rules and ours, every relationship and value: each one switch, each one row of a rulebook)
// and nothing about what the street draws (that is the street's own, remembered in the browser). Just Rules and Just Data are gone.
//
// Run: node --test testing/app/town-panel.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43611;
const town = (app) => app.api('GET', '/api/sdlaf');
const rowsOf = async (app, t) => (await app.api('GET', `/api/admin/tables/${t}`)).rows;

test('every property is a switch, the three defined classes too, and a class that is off is never true', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const t = await town(app);
    const ids = t.tables.PropertyDefinitions.rows.map((r) => r.PropertyDefinitionId);
    for (const id of ['isParentOf', 'isFriendOf', 'isGrandparentOf', 'isAncestorOf', 'isA', 'isSiblingOf', 'hasAge']) assert.ok(ids.includes(id), `${id} is a switch`);
    assert.equal(ids.length, (await rowsOf(app, 'Properties')).length, 'one switch per property of her ontology: no special pleading');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolMinSize: 1 } }] });
    assert.ok((await town(app)).tables.Individuals.rows.some((r) => r.IsBigSchool === true), 'South Park Elementary is big at one student');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolIsOn: false, EmptyBuildingIsOn: false } }] });
    const off = await town(app);
    assert.ok(!off.tables.Individuals.rows.some((r) => r.IsBigSchool === true || r.IsEmptyBuilding === true), 'Big school and Empty building off: no school is either');
    assert.equal((await rowsOf(app, 'Graphs'))[0].BigSchoolIsOn, false, 'her ontology holds the switch, so a version does');
    await app.api('POST', '/api/edits/undo');
    assert.ok((await town(app)).tables.Individuals.rows.some((r) => r.IsBigSchool === true), 'Undo brings the class back');
  } finally { app.stop(); }
});

test('the empty town: nobody, no relationship, no rule, no defined class; and a switch to version 1 is exactly version 1, every setting', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  try {
    const full = await town(app);
    await app.api('POST', '/api/town/reset/empty-town');
    const empty = await town(app);
    assert.equal(empty.tables.Individuals.rows.length, 0, 'nobody');
    assert.ok(empty.tables.PropertyDefinitions.rows.every((r) => r.IsDefined === false), 'no relationship');
    const w = empty.tables.Reasoning.rows[0];
    assert.ok(Object.keys(w).filter((k) => k.endsWith('IsOn')).every((k) => w[k] === false), 'no rule and no defined class');
    assert.equal((await app.api('GET', '/api/versions')).unsaved > 0, true, 'unsaved, like any change');
    const saved = await app.api('POST', '/api/admin/save', { name: 'Nothing yet' });
    assert.equal(saved.version, 2);
    // switching to version 1 resets to EXACTLY that rulebook and all of its settings
    const v = await app.api('POST', '/api/versions/1/switch');
    assert.equal(v.current, 1);
    const back = await town(app);
    assert.equal(back.tables.Individuals.rows.length, full.tables.Individuals.rows.length, 'everybody is back');
    assert.ok(back.tables.PropertyDefinitions.rows.every((r) => r.IsDefined === true), 'every relationship');
    const b = back.tables.Reasoning.rows[0];
    assert.ok(Object.keys(b).filter((k) => k.endsWith('IsOn')).every((k) => b[k] === true), 'every rule and defined class');
    assert.equal(b.BigSchoolMinSize, w.BigSchoolMinSize, 'and the setting');
    // the versions say what they pick, for the pop-up's rows
    const list = (await app.api('GET', '/api/versions')).versions;
    const [one, two] = [list.find((x) => x.number === 1), list.find((x) => x.number === 2)];
    assert.equal(two.data.people.length, 0);
    assert.equal(two.rules.on.length, 0);
    assert.ok(one.rules.on.length === one.rules.count && one.data.people.length > 5, `v1: ${JSON.stringify([one.rules.on.length, one.data.people.length])}`);
    assert.ok(one.data.kinds.some((k) => k.id === 'attends'), 'the kinds of facts a version has, for Pull facts');
  } finally { app.stop(); }
});

test('Pull facts takes only the kinds ticked (school attendance, and nothing else) and the rules stay as they are; the old Just buttons are gone', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  try {
    await app.api('POST', '/api/town/reset/empty-town');
    await app.api('POST', '/api/admin/save', { name: 'Nothing yet' });
    await assert.rejects(app.api('POST', '/api/versions/1/take/data'), /Unexpected token|404|Cannot POST/, 'Just Data is gone');
    await assert.rejects(app.api('POST', '/api/versions/1/pull', { kinds: [], people: false }), /Tick at least one kind/);
    const r = await app.api('POST', '/api/versions/1/pull', { kinds: ['attends'], people: false });
    assert.match(r.message, /Pulled 1 kinds of facts from v1/);
    const t = await town(app);
    assert.deepEqual(t.tables.Enrollments.rows.map((e) => `${e.Student}>${e.School}`).sort(), ['Stan>SouthParkElementary'], 'attendance came, with the two it names');
    assert.deepEqual(t.tables.Individuals.rows.map((i) => i.IndividualId).sort(), ['SouthParkElementary', 'Stan'], 'and nobody else');
    assert.equal(t.tables.Parenthoods.rows.length, 0, 'no parenthood: its kind was not ticked');
    assert.equal(t.tables.Reasoning.rows[0].InverseIsOn, false, 'the rules are today\'s');
    assert.ok((await app.api('GET', '/api/versions')).unsaved > 0, 'the result is unsaved');
    await app.api('POST', '/api/edits/undo');
    assert.equal((await town(app)).tables.Individuals.rows.length, 0, 'Undo takes it back');
  } finally { app.stop(); }
});

test('the pop-up: big setting slider, versions, avatars that add a person and go grey, picks with definitions on hover, and no street switches in it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(700, 1100);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('town-open')`, 'the graph');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#graph-bar > .join-wrap > button, #graph-bar > button')].map((b) => b.id || b.dataset.pop)`), ['town-open', 'help'], 'two controls on the bar: the pop-up and the how-to');
    assert.match(await page.run(`document.getElementById('town-open').textContent`), /Town v1/);
    await page.run(`document.getElementById('town-open').click()`);
    await page.until(`document.querySelectorAll('#town-pop .avatar-cell').length > 5 && document.querySelector('#town-pop .vrow')`, 'the pop-up, with its avatars and versions');
    assert.equal(await page.run(`!!document.querySelector('#town-pop input[data-feature]')`), false, 'what the street draws is not here');
    assert.equal(await page.run(`document.querySelectorAll('#town-pop input[data-define]').length`), 15, 'every relationship is a switch');
    assert.equal(await page.run(`document.querySelectorAll('#town-pop input[data-rule]').length`), 8 + 3, 'her rules, ours and the three defined classes');
    assert.ok(await page.run(`[...document.querySelectorAll('#town-pop input[data-define], #town-pop input[data-rule]')].every((i) => i.closest('label').title.length > 30)`), 'each says how it is defined, on hover');
    const hover = await page.run(`document.querySelector('#town-pop input[data-define="isAncestorOf"]').closest('label').title`);
    assert.match(hover, /Ancestries/);
    assert.match(hover, /transitive/);
    const big = await page.run(`document.querySelector('#town-pop input[data-rule="BigSchoolIsOn"]').closest('label').title`);
    assert.match(big, /BigSchool ≡ School/, 'the OWL definition, from ERBFields');
    assert.match(big, /Formula:/);
    assert.match(await page.run(`document.querySelector('#town-pop input[data-rule="EmptyBuildingIsOn"]').closest('li').textContent`), /town only/, 'Empty building is the town\'s alone');

    // the slider is the one big setting
    assert.equal(await page.run(`document.querySelector('#town-pop input[type="range"]').value`), '2');
    await page.run(`(() => { const r = document.querySelector('#town-pop input[type="range"]'); r.value = 4; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    await page.until(`document.querySelector('#town-pop .town-setting label').textContent.includes('4')`, 'the slider says 4');
    assert.equal((await town(app)).tables.Reasoning.rows[0].BigSchoolMinSize, 4);

    // an avatar: hover says add; a click adds that person and the cell goes grey
    const free = await page.run(`document.querySelector('#town-pop .avatar-cell:not([disabled])').dataset.join`);
    assert.match(await page.run(`document.querySelector('#town-pop .avatar-cell[data-join="${free}"]').title`), /^Add /);
    await page.run(`document.querySelector('#town-pop .avatar-cell[data-join="${free}"]').click()`);
    await page.until(`document.querySelector('#town-pop .avatar-cell[data-join="${free}"]')?.disabled && document.querySelector('#graph [data-node="${free}"]')`, `${free} is in town and the cell is disabled`);
    assert.equal(await page.run(`document.getElementById('town-pop').hidden`), false, 'the pop-up stays open');

    // an unsaved row appears with the name field; Save keeps it as v2
    await page.until(`document.getElementById('town-save-name') && document.getElementById('town-save')`, 'the unsaved row');
    assert.ok((await page.run(`document.querySelectorAll('#town-pop .vrow[data-version] [data-switch]').length`)) >= 1);
    assert.equal(await page.run(`[...document.querySelectorAll('#town-pop .vrow[data-version] [data-switch]')].every((b) => b.getAttribute('aria-disabled') === 'true' || b.disabled)`), true, 'the other versions wait for a save or a discard');
    await page.run(`(() => { const n = document.getElementById('town-save-name'); n.value = 'Four to a big school'; n.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('town-save').click(); return true; })()`);
    await page.until(`!document.getElementById('town-save-name') && /Town v2/.test(document.getElementById('town-open').textContent)`, 'saved as version 2');

    // pulling facts: the chooser lists the kinds of v1's facts
    await page.run(`document.querySelector('#town-pop [data-pull="1"]').click()`);
    await page.until(`document.querySelectorAll('#town-pop .pull-chooser input[name="kind"]').length > 3`, 'the kinds of facts of v1');
    assert.match(await page.run(`document.querySelector('#town-pop .pull-chooser').textContent`), /attends/);
  } finally { await page.close(); app.stop(); }
});
