// The one pop-up beside a stop, "Town v<n>" (owner, 2026-12-13): the town's big setting as a slider, the versions (switch to one: exactly that
// version with all its settings; save the unsaved rows; pull only some kinds of facts; start again from a template), the avatars (click one to
// add that person), the picks (defined classes, her rules and ours, every relationship and value: each one switch, each one row of a rulebook)
// and nothing about what the street draws (that is the street's own, remembered in the browser). Just Rules and Just Data are gone.
//
// Run: node --test testing/app/town-panel.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
const { plan } = createRequire(import.meta.url)(path.join(PROJECT, 'talismans-southpark-sdlaf/street/plan.js'));
import { openPage } from './browser.mjs';

const PORT = 43611;
const town = (app) => app.api('GET', '/api/sdlaf');
const rowsOf = async (app, t) => (await app.api('GET', `/api/town-admin/tables/${t}`)).rows;

// The switches of the rules and of the defined classes: the fields of the world row their FactPatterns rows name (a rule's switch row, a defined
// class's SwitchField). Never every field ending in IsOn: the street's own settings live on the same row (Street<Feature>IsOn, 2026-12-14).
const ruleSwitches = (view) => view.tables.FactPatterns.rows.flatMap((p) => (p.Kind === 'switch' ? [p.ObjectField] : p.Kind === 'defined' && p.SwitchField ? [p.SwitchField] : []));
test('every property is a switch, the three defined classes too, and a class that is off is hidden by the pages, never un-computed by the town', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const t = await town(app);
    const ids = t.tables.PropertyDefinitions.rows.map((r) => r.PropertyDefinitionId);
    for (const id of ['isParentOf', 'isFriendOf', 'isGrandparentOf', 'isAncestorOf', 'isA', 'isSiblingOf', 'hasAge']) assert.ok(ids.includes(id), `${id} is a switch`);
    assert.equal(ids.length, (await rowsOf(app, 'Properties')).length, 'one switch per property of her ontology: no special pleading');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolMinSize: 1 } }] });
    assert.ok((await town(app)).tables.Individuals.rows.some((r) => r.IsBigSchool === true), 'South Park Elementary is big at one student');
    // The class switches are the PAGES' (owner, 2026-12-13): "if it is a school, with 5 students, and only 2 are needed, then it is a big school", whatever any switch says.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolIsOn: false, EmptyBuildingIsOn: false } }] });
    const off = await town(app);
    assert.ok(off.tables.Individuals.rows.some((r) => r.IsBigSchool === true), 'the town still computes it: a school with enough students is a big school');
    assert.equal((await rowsOf(app, 'Graphs'))[0].BigSchoolIsOn, false, 'her ontology holds the switch, so a version does');
    // ... and the pages show it only while it is on: the street draws no big school (no bus), none empty
    assert.ok(plan(off).schools.every((x) => !x.big && !x.bus && !x.empty), 'with the switches off the street shows neither a big school nor an empty one');
    const on = await app.api('POST', '/api/edits/undo');
    assert.ok(plan(await town(app)).schools.some((x) => x.big), 'Undo brings it back on the street');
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
    assert.ok(ruleSwitches(empty).every((k) => w[k] === false), 'no rule and no defined class');
    assert.equal((await app.api('GET', '/api/versions')).unsaved > 0, true, 'unsaved, like any change');
    const saved = await app.api('POST', '/api/town-admin/save', { name: 'Nothing yet' });
    assert.equal(saved.version, 2);
    // switching to version 1 resets to EXACTLY that rulebook and all of its settings
    const v = await app.api('POST', '/api/versions/1/switch');
    assert.equal(v.current, 1);
    const back = await town(app);
    assert.equal(back.tables.Individuals.rows.length, full.tables.Individuals.rows.length, 'everybody is back');
    assert.ok(back.tables.PropertyDefinitions.rows.every((r) => r.IsDefined === true), 'every relationship');
    const b = back.tables.Reasoning.rows[0];
    assert.ok(ruleSwitches(back).every((k) => b[k] === true), 'every rule and defined class');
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
    await app.api('POST', '/api/town-admin/save', { name: 'Nothing yet' });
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
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/sdlaf.html?frame=town&backend=typescript`);
  try {
    await page.size(700, 1100);
    await page.until(`document.querySelector('#town-pop .pick-group') && document.querySelector('#town-pop .town-num')`, 'the graph');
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

    // the one big setting is five big numbers on a single line
    assert.equal(await page.run(`document.querySelectorAll('#town-pop .town-num').length`), 5);
    assert.equal(await page.run(`document.querySelector('#town-pop .town-num.on').textContent`), '2');
    assert.ok(await page.run(`document.querySelector('#town-pop .town-setting').getBoundingClientRect().height < 60`), 'on a single line: little vertical space');
    await page.run(`document.querySelector('#town-pop .town-num[data-value="4"]').click()`);
    await page.until(`document.querySelector('#town-pop .town-num.on')?.textContent === '4' && document.querySelector('#town-pop .town-setting-label').textContent.includes('4')`, 'the setting says 4');
    assert.equal((await town(app)).tables.Reasoning.rows[0].BigSchoolMinSize, 4);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#town-pop details.town-sec')].map((d) => d.dataset.sec)`), ['rules', 'avatars', 'versions'], 'the picks first, then the avatars, then the versions');

    // an avatar: hover says add; a click adds that person and the cell goes grey
    const free = await page.run(`document.querySelector('#town-pop .avatar-cell:not([disabled])').dataset.join`);
    assert.match(await page.run(`document.querySelector('#town-pop .avatar-cell[data-join="${free}"]').title`), /^Add /);
    await page.run(`document.querySelector('#town-pop .avatar-cell[data-join="${free}"]').click()`);
    await page.until(`document.querySelector('#town-pop .avatar-cell[data-join="${free}"]')?.disabled && document.querySelector('#graph [data-node="${free}"]')`, `${free} is in town and the cell is disabled`);

    // an unsaved row appears with the name field; Save keeps it as v2
    await page.until(`document.getElementById('town-save-name') && document.getElementById('town-save')`, 'the unsaved row');
    assert.ok((await page.run(`document.querySelectorAll('#town-pop .vrow[data-version] [data-switch]').length`)) >= 1);
    assert.equal(await page.run(`[...document.querySelectorAll('#town-pop .vrow[data-version] [data-switch]')].every((b) => b.getAttribute('aria-disabled') === 'true' || b.disabled)`), true, 'the other versions wait for a save or a discard');
    await page.run(`(() => { const n = document.getElementById('town-save-name'); n.value = 'Four to a big school'; n.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('town-save').click(); return true; })()`);
    await page.until(`!document.getElementById('town-save-name') && document.querySelector('#town-pop .vrow.here')?.dataset.version === '2'`, 'saved as version 2');

    // pulling facts: the chooser lists the kinds of v1's facts
    await page.run(`document.querySelector('#town-pop [data-pull="1"]').click()`);
    await page.until(`document.querySelectorAll('#town-pop .pull-chooser input[name="kind"]').length > 3`, 'the kinds of facts of v1');
    assert.match(await page.run(`document.querySelector('#town-pop .pull-chooser').textContent`), /attends/);
  } finally { await page.close(); app.stop(); }
});

// The picks are GROUPED by story and related to each other (owner, 2026-12-13: "they're related to each other, right? ... we can't really have friends and
// siblings without inverse, or others related to symmetry. We should be able to store the different templates that they should each be included in"):
// the groups are PickGroups rows, a pick belongs to one by its PickGroup, what a relationship needs is read from rows (the rule's AxiomColumn on the
// relationship's axiom row, and the rule's IsRequired), and a template lists only what differs from its PicksDefault.
test('picks are grouped by rows; ticking a relationship switches on what it needs; All and None act on a group; templates follow their defaults for a new property', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4 });
  const page = await openPage(`http://127.0.0.1:${PORT + 4}/sdlaf.html?frame=town&backend=typescript`);
  try {
    await page.size(700, 1300);
    await page.until(`document.querySelector('#town-pop .pick-group') && document.querySelector('#town-pop .town-num')`, 'the graph');
        await page.until(`document.querySelectorAll('#town-pop .pick-group').length === 4`, 'four groups of picks');
    const groups = await page.run(`[...document.querySelectorAll('#town-pop .pick-group')].map((g) => [g.dataset.group, g.querySelector('h4').firstChild.textContent.trim(), [...g.querySelectorAll('input')].length])`);
    assert.deepEqual(groups.map((g) => g.slice(0, 2)), [['family', 'Family'], ['friends', 'Friends and siblings'], ['school', 'School'], ['person', 'About a person']], 'the groups are the PickGroups rows, in their order');
    const friends = await page.run(`[...document.querySelectorAll('#town-pop .pick-group[data-group="friends"] input')].map((i) => i.dataset.define || i.dataset.rule)`);
    assert.deepEqual(friends, ['isFriendOf', 'isSiblingOf', 'InverseIsOn'].filter((x) => x !== 'InverseIsOn').concat(['SymmetricIsOn']), 'friend, sibling and the Symmetric rule are one story');
    assert.equal(groups.reduce((n, g) => n + g[2], 0), 15 + 8 + 3, 'every pick is in a group: nothing falls into Other');
    // What a relationship needs is read from rows: a friend link needs Symmetric, a child link Inverse
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { SymmetricIsOn: false } }] });
    await page.until(`document.querySelector('#town-pop li[data-light="rel:isFriendOf"] small.needs')`, 'friend of says it needs Symmetric');
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:isFriendOf"] small.needs').textContent`), /needs Symmetric/);
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:isFriendOf"] label').title`), /incomplete without Symmetric/);
    assert.equal(await page.run(`!!document.querySelector('#town-pop li[data-light="rel:hasAge"] small.needs')`), false, 'has age needs nothing');
    // attends (and has grade level, has role) need Domain and range: it is what makes the one who attends a Student and the place a School
    // attends is held on by the classes that count the ones who attend (Big school, Empty building): they are switched off first, or it is locked
    assert.equal(await page.run(`document.querySelector('#town-pop input[data-define="attends"]').disabled`), true, 'attends is locked while Big school and Empty building read it');
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:attends"] label').title`), /^Needed by .*Big school.*Empty building.*switch those off first/, 'its hover says first what holds it');
    // (owner, 2026-12-15: "why can't I uncheck the attends predicate?") clicked, it says so under itself, and what holds it lights up
    await page.run(`document.querySelector('#town-pop li[data-light="rel:attends"] .rule-name').click()`);
    await page.until(`document.querySelector('#town-pop li[data-light="rel:attends"] .held-note')`, 'a note under the locked pick');
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:attends"] .held-note').textContent`), /Needed by .*Big school.*Empty building/);
    assert.equal(await page.run(`[...document.querySelectorAll('#town-pop .holds-it')].map((el) => el.dataset.pick).sort().join(' ')`), 'defined:isA:BigSchool defined:isA:BigSchoolStudent defined:isA:EmptyBuilding', 'what holds it lights up: Big school, Empty building, and At a big school, which needs Big school');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolIsOn: false, BigSchoolStudentIsOn: false, EmptyBuildingIsOn: false, DomainRangeIsOn: false } }] });
    await page.until(`!document.querySelector('#town-pop input[data-define="attends"]').disabled`, 'attends is free once the classes that read it are off');
    await page.until(`document.querySelector('#town-pop li[data-light="rel:attends"] small.needs')`, 'attends says it needs Domain and range');
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:attends"] small.needs').textContent`), /needs Domain and range/);
    await page.run(`document.querySelector('#town-pop input[data-define="attends"]').click()`);          // off
    await page.until(`!document.querySelector('#town-pop input[data-define="attends"]').checked`, 'attends is off');
    await page.run(`document.querySelector('#town-pop input[data-define="attends"]').click()`);          // on again: brings the rule
    await page.until(`document.querySelector('#town-pop input[data-rule="DomainRangeIsOn"]').checked`, 'ticking attends switched Domain and range on');
    assert.equal((await town(app)).tables.Reasoning.rows[0].DomainRangeIsOn, true);
    // None of Friends and siblings, then ticking friend of alone switches Symmetric on with it
    await page.run(`document.querySelector('#town-pop [data-group-none="friends"]').click()`);
    await page.until(`!document.querySelector('#town-pop input[data-define="isFriendOf"]').checked`, 'the group is off');
    assert.equal((await town(app)).tables.Friendships.rows.length, 0);
    await page.run(`document.querySelector('#town-pop input[data-define="isFriendOf"]').click()`);
    await page.until(`document.querySelector('#town-pop input[data-define="isFriendOf"]').checked && document.querySelector('#town-pop input[data-rule="SymmetricIsOn"]').checked`, 'ticking friend of switched Symmetric on');
    assert.equal((await town(app)).tables.Reasoning.rows[0].SymmetricIsOn, true);
    assert.equal(await page.run(`document.querySelector('#town-pop input[data-define="isSiblingOf"]').checked`), false, 'and the sibling link stays as it was');
    // All switches the group on
    await page.run(`document.querySelector('#town-pop [data-group-all="friends"]').click()`);
    await page.until(`document.querySelector('#town-pop input[data-define="isSiblingOf"]').checked`, 'All of the group');
    // Each pick says which templates it is in
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:isFriendOf"] label').title`), /In the templates: The full town, The basic town/);
    assert.match(await page.run(`document.querySelector('#town-pop li[data-light="rel:isJuggler"] label').title`), /In the templates: The full town(?!, The basic)/);
  } finally { await page.close(); app.stop(); }
});

test('a template lists only what differs from its default: a relationship an AI adds later is in the full town and out of the basic and empty ones, with no template edited', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 5 });
  try {
    await app.api('POST', '/api/town-admin/tables/Properties/rows', { PropertyId: 'isMentorOf', Label: 'is mentor of', PropertyKind: 'object', IsUserAddable: true, HasOneCurrentValue: false, IsSymmetric: false, SortOrder: 99 });
    const defined = async (id) => (await town(app)).tables.PropertyDefinitions.rows.find((r) => r.PropertyDefinitionId === id);
    assert.equal((await defined('isMentorOf')).IsDefined, true, 'a new property is in the ontology');
    assert.equal((await defined('isMentorOf')).PickGroup ?? null, null, 'and has no group yet: it is listed under Other');
    // (a template runs on version 1's rows, which lack a property made since: its picks are laid over today's rows here)
    await app.api('POST', '/api/scenarios/basic-town/run');
    assert.equal((await defined('isMentorOf')).IsDefined, false, 'the basic town does not have it');
    assert.equal((await defined('isFriendOf')).IsDefined, true, 'but has her friend link');
    await app.api('POST', '/api/scenarios/full-town/run');
    assert.equal((await defined('isMentorOf')).IsDefined, true, 'the full town does');
    await app.api('POST', '/api/scenarios/empty-town/run');
    assert.equal((await defined('isMentorOf')).IsDefined, false);
    const resets = (await app.api('GET', '/api/town/resets')).resets;
    assert.deepEqual(resets.map((r) => [r.id, r.picksDefault]), [['full-town', true], ['basic-town', false], ['empty-town', false]]);
    assert.ok(resets.find((r) => r.id === 'basic-town').picks.some((p) => p.kind === 'rule' && p.pick === 'inverse' && p.on), 'a template lists what it has on');
  } finally { app.stop(); }
});

// The Town panel is the header's version (owner, 2026-12-13: the Town button and the versions page "do effectively the same thing ... combine them and have the big list popup ...
// from the top right in the header"): the version at the header's top right opens the one panel (the setting, the picks, the avatars and every version), over the page under it;
// the street has no button of its own; Escape or a click elsewhere closes it.
test('the header\'s version opens the Town panel from the top right (the street has no button of its own); it goes with Escape and a click elsewhere, and the graph bar has the +, the gear and the ?', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 6 });
  const page = await openPage(`http://127.0.0.1:${PORT + 6}/v2/?stop=southpark`);
  try {
    await page.size(1500, 900);
    await page.until(`document.getElementById('version') && document.getElementById('version').hasAttribute('data-popup') && /v1/.test(document.getElementById('version').textContent)`, 'the header\'s version is the opener');
    assert.equal(await page.run(`!!document.getElementById('town-button')`), false, 'the street has no Town button');
    const box = (sel) => page.run(`(() => { const r = document.querySelector('${sel}').getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })()`);
    assert.equal(await page.run(`getComputedStyle(document.getElementById('stop-panel')).visibility`), 'hidden', 'the panel is closed until asked for');
    await page.until(`document.getElementById('stop-town').contentDocument.querySelector('#graph-bar button')`, 'the graph bar');
    assert.deepEqual(await page.run(`[...document.getElementById('stop-town').contentDocument.querySelectorAll('#graph-bar > .join-wrap > button, #graph-bar > button')].map((x) => x.id || x.dataset.pop)`), ['join-open', 'props-open', 'help'], 'the graph bar has a plus (the portraits to add), the gear beside it (owner, 2026-12-15) and the ?');
    await page.run(`document.getElementById('version').click()`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'visible'`, 'open');
    const [p, hdr] = [await box('#stop-panel'), await box('#app-header')];
    assert.ok(p[1] >= 1500 - 40 && p[2] >= hdr[3], `the panel drops from the top right, under the header (${p} under ${hdr})`);
    assert.ok(p[3] - p[2] >= 600, `the panel has the room under the header, not a squished strip (${p[3] - p[2]} px high)`);
    assert.equal(await page.run(`document.getElementById('version').getAttribute('aria-expanded')`), 'true');
    assert.ok(await page.run(`document.getElementById('stop-panel').contentDocument.querySelectorAll('.pick-group').length === 4`), 'the picks are in it');
    await page.until(`document.getElementById('stop-panel').contentDocument.querySelectorAll('[data-switch]').length >= 1`, 'and the versions');
    // ticking in the panel changes the graph beside it (no reload), and the header counts the unsaved change
    await page.run(`document.getElementById('stop-panel').contentDocument.querySelector('input[data-rule="InverseIsOn"]').click()`);
    await page.until(`document.getElementById('version').classList.contains('dirty')`, 'the header counts the unsaved change');
    // Escape closes it
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'hidden'`, 'closed by Escape');
    // a click on the graph closes it too
    await page.run(`document.getElementById('version').click()`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'visible'`, 'open again');
    await page.run(`document.getElementById('stop-town').contentDocument.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); true`);
    await page.until(`getComputedStyle(document.getElementById('stop-panel')).visibility === 'hidden'`, 'closed by a click on the graph');
  } finally { await page.close(); app.stop(); }
});

// The picks are three kinds of thing, told apart and connected (owner, 2026-12-13: "the RULES and properties and classes are all totally mixed together ... Inverse is a parent
// of certain property. Symmetry of others ..."): links, rules and classes in bands of each group; a rule's line names the links it acts on, read from the axiom rows; pointing at
// one keeps what it is connected to; a rule that also acts in another group is a ghost line there; a required rule or class that is held is locked, and says by whom.
test('links, rules and classes are bands of a group, a rule names the links it acts on, pointing keeps what is connected, a ghost line jumps to its rule, a held pick is locked', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 7 });
  const page = await openPage(`http://127.0.0.1:${PORT + 7}/sdlaf.html?frame=town&backend=typescript`);
  try {
    await page.size(700, 1400);
    await page.until(`document.querySelectorAll('#town-pop .pick-group').length === 4`, 'the groups');
    const bands = await page.run(`[...document.querySelectorAll('#town-pop .pick-group')].map((g) => [g.dataset.group, [...g.querySelectorAll('.pick-band-name')].map((b) => b.textContent.trim())])`);
    assert.deepEqual(bands, [['family', ['Links', 'Rules']], ['friends', ['Links', 'Rules']], ['school', ['Links', 'Rules', 'Works out']], ['person', ['Links']]], 'links, rules, what the town works out: a band is left out when it has nothing');
    const line = (rule) => page.run(`document.querySelector('#town-pop li.rule-tab[data-pick="${rule}"]:not(.ghost) .sentence').textContent`);
    assert.equal(await line('rule:inverse'), 'is parent of ⇄ is child of', 'a rule says which links it acts on, and the other end of its line');
    assert.equal(await line('rule:subproperty'), 'is parent of ⊂ is ancestor of');
    assert.equal(await line('rule:chain'), 'is grandparent of = is parent of ∘ is parent of');
    assert.equal(await line('rule:disjoint'), 'is parent of ⊥ is spouse of');
    assert.match(await line('rule:symmetric'), /is spouse of ↔.*is friend of ↔.*is sibling of ↔/, 'Symmetric acts on spouse, friend and sibling');
    assert.match(await line('rule:domain'), /attends ⇥ Student → School/);
    assert.equal(await line('rule:subclass'), 'Student ⊑ Person', 'a rule on a class reads the OWL rows');
    // a link carries a badge per rule that acts on it
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#town-pop li[data-pick="rel:isParentOf"] .rule-badge')].map((b) => b.dataset.badge).sort()`), ['rule:chain', 'rule:disjoint', 'rule:inverse', 'rule:subproperty']);
    assert.equal(await page.run(`document.querySelectorAll('#town-pop li[data-pick="rel:hasAge"] .rule-badge').length`), 0, 'has age has no rule on it');
    // a rule is ticked in one place: Symmetric also acts on is spouse of (Family), where it is a ghost line, and the ghost jumps to it
    assert.equal(await page.run(`document.querySelectorAll('#town-pop .pick-group[data-group="family"] li.rule-tab.ghost').length`), 1);
    assert.equal(await page.run(`document.querySelectorAll('#town-pop input[data-rule="SymmetricIsOn"]').length`), 1, 'one switch, never ticked twice');
    // pointing at a rule keeps its links and dims the rest
    await page.run(`document.querySelector('#town-pop li[data-pick="rule:inverse"] label').dispatchEvent(new PointerEvent('pointerover', { bubbles: true })); true`);
    await page.until(`document.querySelector('#town-pop').classList.contains('lighting')`, 'lighting');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#town-pop [data-pick].connected')].map((e) => e.dataset.pick).sort()`), ['rel:isChildOf', 'rel:isParentOf', 'rule:inverse']);
    // a rule held on by a ticked link is locked; Big school holds attends and Domain and range
    assert.equal(await page.run(`document.querySelector('#town-pop input[data-rule="InverseIsOn"]').disabled`), true, 'Inverse is held by is child of: the link that is its other end');
    assert.match(await page.run(`document.querySelector('#town-pop li[data-pick="rule:inverse"] label').title`), /Needed by is child of: switch those off first/);
    assert.equal(await page.run(`document.querySelector('#town-pop input[data-rule="DomainRangeIsOn"]').disabled`), true, 'and Domain and range by attends and the classes');
    // (owner, 2026-12-15: grandparent "does not appear to be correctly linked to the property chain rule": the Property chain is what concludes it, so a
    // ticked grandparent holds it on, and an optional rule nothing needs is free)
    assert.equal(await page.run(`document.querySelector('#town-pop input[data-rule="ChainIsOn"]').disabled`), true, 'Property chain is held by is grandparent of');
    assert.match(await page.run(`document.querySelector('#town-pop li[data-pick="rule:chain"] label').title`), /Needed by is grandparent of/);
    assert.equal(await page.run(`document.querySelector('#town-pop input[data-rule="DisjointIsOn"]').disabled`), false, 'an optional rule is free');
    // ticking a class switches on what it needs: Big school brings attends and Domain and range; At a big school brings Big school
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolIsOn: false, BigSchoolStudentIsOn: false, EmptyBuildingIsOn: false, DomainRangeIsOn: false } }, { op: 'patch', table: 'PropertyDefinitions', key: 'attends', values: { IsDefined: false } }] });
    await page.until(`!document.querySelector('#town-pop input[data-rule="BigSchoolStudentIsOn"]').checked`, 'the classes are off');
    await page.run(`document.querySelector('#town-pop input[data-rule="BigSchoolStudentIsOn"]').click()`);
    await page.until(`document.querySelector('#town-pop input[data-rule="BigSchoolIsOn"]').checked && document.querySelector('#town-pop input[data-rule="DomainRangeIsOn"]').checked && document.querySelector('#town-pop input[data-define="attends"]').checked`, 'At a big school brought Big school, Domain and range and attends');
  } finally { await page.close(); app.stop(); }
});

// The graph's gear (owner, 2026-12-13): a thumbnail of the configuration, only the relationships that can be used, with the rules they need switched on with them. "If we turn on parent
// of, that does not REQUIRE inverse - but child of does - so that would turn it on."
test('the gear on the graph bar is a thumbnail of the usable relationships; parent of needs nothing, child of brings Inverse, a friend link brings Symmetric', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 8 });
  const page = await openPage(`http://127.0.0.1:${PORT + 8}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('props-open')`, 'the graph and its gear');
    assert.equal(await page.run(`document.getElementById('props-pop').hidden`), true, 'closed until asked for');
    await app.api('POST', '/api/town/reset/empty-town');
    await page.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await page.until(`document.getElementById('props-open') && document.querySelectorAll('#props-pop input[data-prop]').length > 5 && !document.querySelector('#props-pop input[data-prop="isParentOf"]').checked`, 'reloaded on the empty town');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden && document.querySelectorAll('#props-pop input[data-prop]').length > 5`, 'the thumbnail');
    const props = await page.run(`[...document.querySelectorAll('#props-pop input[data-prop]')].map((i) => i.dataset.prop)`);
    assert.ok(props.includes('isParentOf') && props.includes('isFriendOf') && props.includes('hasAge'), 'the relationships and values that can be used');
    // what the town works out is in it too, and all of About a person
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#props-pop input[data-prop-pick]')].map((i) => i.dataset.propPick).sort()`), ['defined:isA:BigSchool', 'defined:isA:BigSchoolStudent', 'defined:isA:EmptyBuilding']);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#props-pop input[data-prop]')].map((i) => i.dataset.prop).filter((id) => ['hasAge', 'hasFavoriteColor', 'hasAddress', 'isJuggler'].includes(id))`), ['hasAge', 'hasFavoriteColor', 'hasAddress', 'isJuggler'], 'all of About a person');
    // the gear is in the graph's bar, in the top right corner, right beside the plus that adds people (owner, 2026-12-15), and its pop-up opens under it
    const place = await page.run(`(() => { const box = (id) => { const r = document.getElementById(id).getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
      return { gear: box('props-open'), plus: box('join-open'), pop: box('props-pop'), inBar: !!document.getElementById('props-open').closest('#graph-bar'), w: innerWidth, h: innerHeight }; })()`);
    assert.ok(place.inBar, 'the gear is one of the bar\'s controls');
    assert.ok(place.gear.r > place.w - 90 && place.gear.t < 90, `the gear is in the top right corner (${JSON.stringify(place.gear)})`);
    assert.ok(Math.abs(place.gear.t - place.plus.t) < 3 && place.gear.l >= place.plus.r && place.gear.l - place.plus.r < 14, `right beside the plus, on its line (${JSON.stringify([place.plus, place.gear])})`);
    assert.ok(place.pop.t >= place.gear.b && place.pop.b <= place.h && place.pop.r <= place.w, `its pop-up opens under it, inside the frame (${JSON.stringify(place.pop)})`);
    assert.ok(props.includes('isGrandparentOf') && props.includes('isA'), 'what a rule only concludes (is grandparent of) is in the list too: it can be switched off (owner, 2026-12-15)');
    const world = async () => (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0];
    await page.run(`document.querySelector('#props-pop input[data-prop="isParentOf"]').click()`);
    await page.until(`document.querySelector('#props-pop input[data-prop="isParentOf"]').checked`, 'parent of on');
    assert.equal((await world()).InverseIsOn, false, 'is parent of does not need Inverse');
    await page.run(`document.querySelector('#props-pop input[data-prop="isChildOf"]').click()`);
    await page.until(`document.querySelector('#props-pop input[data-prop="isChildOf"]').checked`, 'child of on');
    assert.equal((await world()).InverseIsOn, true, 'is child of brings Inverse');
    await page.run(`document.querySelector('#props-pop input[data-prop="isFriendOf"]').click()`);
    await page.until(`document.querySelector('#props-pop input[data-prop="isFriendOf"]').checked`, 'friend of on');
    assert.equal((await world()).SymmetricIsOn, true, 'a friend link brings Symmetric');
  } finally { await page.close(); app.stop(); }
});

// "Is a" is in the quick list, and the row that states what somebody is on their card is there only while "is a" can be stated (owner, 2026-12-13).
test('is a is in the thumbnail; the card states what somebody is only while is a is switched on', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 9 });
  const graph = await openPage(`http://127.0.0.1:${PORT + 9}/sdlaf.html?frame=graph&backend=typescript`);
  const cards = await openPage(`http://127.0.0.1:${PORT + 9}/sdlaf.html?backend=typescript`);
  try {
    await graph.size(1300, 1000);
    await graph.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('props-open')`, 'the graph and its gear');
    assert.ok(await graph.run(`!!document.querySelector('#props-pop input[data-prop="isA"]')`), 'is a is in the quick list');
    await cards.until(`document.querySelector('#cards .person .classes')`, 'a card with its is a row');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: 'isA', values: { IsDefined: false } }] });
    await cards.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await cards.until(`document.querySelectorAll('#cards .person').length > 3`, 'the cards again');
    assert.equal(await cards.run(`document.querySelectorAll('#cards .person .classes').length`), 0, 'with is a off nobody can be stated to be anything');
  } finally { await graph.close(); await cards.close(); app.stop(); }
});

// The big school's size is set from the graph's relationships pop-up too (owner, 2026-12-14: "We should be able to set the big school min size from here too").
test('the graph\'s relationships pop-up carries the big-school size, 1 to 5, and pressing a number changes the town\'s setting', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 30 });
  const page = await openPage(`http://127.0.0.1:${PORT + 30}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('props-open')`, 'the graph and its gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`document.querySelectorAll('#props-pop .town-num').length === 5`, 'the numbers 1 to 5 in the pop-up');
    const size = async () => (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].BigSchoolMinSize;
    const was = await size();
    const pick = was === 5 ? 4 : 5;
    await page.run(`document.querySelector('#props-pop .town-num[data-value="${pick}"]').click()`);
    await page.until(`document.querySelector('#props-pop .town-num.on')?.dataset.value === '${pick}'`, 'the number is picked');
    assert.equal(await size(), pick, 'the town\'s setting changed');
  } finally { await page.close(); app.stop(); }
});
