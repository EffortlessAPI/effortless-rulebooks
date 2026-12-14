// The street's gear: settings for each of the kinds of things the street can draw, grouped, with All and None. The catalog is rows of the town (StreetFeatures,
// grouped by StreetFeatureGroups), and which are off is the TOWN's (owner, 2026-12-14, the SaaS town: a snapshot is a complete town, the street's settings
// included, and "there don't need to be ANY browser based settings. They should be able to connect in a private browser"): each feature's switch is a field of the
// one world row (StreetFeatures.SwitchField names it; Reasoning in the town, Graphs in the ontology), so switching one is an unsaved change, is in the version a
// Save makes, comes back with a Switch and is undone by Undo. So are the speed of the day and the note. Until this date they were one localStorage key.
//
// Run: node --test testing/app/street-settings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43641;
const kept = (page) => page.run(`Object.keys(localStorage).filter((k) => k.startsWith('southpark.street'))`);
const world = async (app) => { const v = await app.api('GET', '/api/sdlaf'); return v.tables.Reasoning.rows[0]; };
const unsaved = async (app) => (await app.api('GET', '/api/admin/changes')).unsavedTotal;

test('the gear opens grouped settings; a feature switched off is not drawn and is the town\'s: an unsaved change, in a version, undone by Undo, and nothing in the browser', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf-model/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`document.getElementById('street-gear') && !document.getElementById('street-gear').hidden && window.street && window.street.plan()`, 'the street, with its gear');
    // the gear sits in the corner with the ? and the clock, and clears them
    const box = (id) => page.run(`(() => { const r = document.getElementById('${id}').getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })()`);
    const [g, c] = [await box('street-gear'), await box('wall-clock')];
    assert.ok(g[1] <= c[0] && Math.abs(g[2] - c[2]) < 20, `the gear is left of the clock, in the same corner (${g} vs ${c})`);
    assert.equal(await page.run(`document.getElementById('street-settings').hidden`), true, 'closed until asked for');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`!document.getElementById('street-settings').hidden && document.querySelectorAll('#street-settings input[data-feature]').length === 9`, 'nine features');
    const groups = await page.run(`[...document.querySelectorAll('#street-settings section')].map((s) => [s.querySelector('label').textContent.trim().replace(/\\s+/g, ' '), s.querySelectorAll('input[data-feature]').length])`);
    assert.deepEqual(groups, [['Out and about 3 of 3', 3], ['Who they are 3 of 3', 3], ['Schools 3 of 3', 3]], 'three groups of three, each with its count');
    assert.match(await page.run(`document.querySelector('#street-settings .ss-count').textContent`), /9 of 9/);
    assert.ok(await page.run(`[...document.querySelectorAll('#street-settings input[data-feature]')].every((i) => i.closest('label').title.length > 30)`), 'each says what it draws, on hover');

    // Shelly juggles (version 1): the street draws a juggler until the feature is switched off
    const jugglers = () => page.run(`window.street.plan().people.filter((p) => p.juggler).map((p) => p.id)`);
    assert.deepEqual(await jugglers(), ['Shelly']);
    const before = await unsaved(app);
    await page.run(`document.querySelector('#street-settings input[data-feature="juggler"]').click()`);
    await page.until(`window.street.plan().people.every((p) => !p.juggler)`, 'no juggler');
    assert.equal((await world(app)).StreetJugglerIsOn, false, 'the town says so: the feature\'s switch is a field of its world row');
    assert.equal((await app.api('GET', '/api/admin/tables/Graphs')).rows[0].StreetJugglerIsOn, false, 'and so does the ontology the versions are made of');
    assert.ok(await unsaved(app) > before, 'it is an unsaved change');
    assert.deepEqual(await kept(page), [], 'and nothing is kept in the browser');
    assert.equal(await page.run(`document.querySelector('#street-gear .gear-count').textContent`), '1', 'the gear says how many things are switched off');
    assert.equal(await page.run(`document.querySelectorAll('#street-settings .ss-off .ss-on').length`), 1, 'and the panel says so, with one button to turn everything back on');
    assert.match(await page.run(`document.querySelector('#street-settings section .ss-count').textContent`), /2 of 3/);
    assert.equal(await page.run(`document.querySelector('#street-settings input[data-group-box="outAndAbout"]').indeterminate`), true, 'the group is mixed');
    assert.deepEqual(await page.run(`window.southparkStreet.features().off`), ['juggler']);
    // it is the town's fact still: the graph and the model have it
    assert.ok((await app.api('GET', '/api/sdlaf')).tables.OtherFacts.rows.some((r) => r.Property === 'isJuggler' && r.Subject === 'Shelly'), 'the fact is still in the town');

    // a browser that remembers nothing (a private window, another device) sees the same street
    await page.run(`localStorage.clear(); sessionStorage.clear(); location.reload()`);
    await page.until(`window.street && window.street.plan() && window.southparkStreet && window.southparkStreet.features().off.length`, 'reloaded with nothing remembered');
    assert.deepEqual(await page.run(`window.southparkStreet.features().off`), ['juggler'], 'the town says what the street draws');

    // Undo takes it back, Redo puts it back
    await app.api('POST', '/api/edits/undo');
    await page.until(`window.southparkStreet.features().off.length === 0`, 'undone');
    await app.api('POST', '/api/edits/redo');
    await page.until(`window.southparkStreet.features().off.length === 1`, 'redone');

    // it is part of the version a Save makes: version 1 draws a juggler, the saved version does not
    const savedAs = await app.api('POST', '/api/admin/save', { name: 'No juggler' });
    assert.equal(await unsaved(app), 0, 'saved');
    await app.api('POST', '/api/versions/1/switch');
    await page.until(`window.southparkStreet.features().off.length === 0`, 'version 1 draws everything');
    assert.deepEqual(await jugglers(), ['Shelly']);
    await app.api('POST', `/api/versions/${savedAs.version ?? savedAs.number ?? 2}/switch`);
    await page.until(`window.southparkStreet.features().off.length === 1`, 'the saved version does not draw the juggler');

    // the speed of the day is the town's too: a press of the clock is 2x, and a browser that remembers nothing still runs at 2x
    await page.run(`document.getElementById('wall-clock').click()`);
    await page.until(`window.street.speed() === 2`, '2x');
    const until = async (f, what) => { for (let i = 0; i < 50; i++) { if (await f()) return; await new Promise((r) => setTimeout(r, 100)); } assert.fail(what); };
    await until(async () => (await world(app)).StreetSpeed === 2, 'the town says the day goes by at 2x');
    await page.run(`localStorage.clear(); location.reload()`);
    await page.until(`window.street && window.street.plan() && window.street.speed() === 2`, 'reloaded at 2x');
    // and the note: closed in the town, closed for everybody
    const w = await world(app);
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: w.ReasoningId, values: { StreetNoteIsClosed: true } }] });
    assert.equal((await app.api('GET', '/api/admin/tables/Graphs')).rows[0].StreetNoteIsClosed, true, 'the note being closed is carried to the ontology');

    // one press turns everything back on (the street is as it was, the badge goes)
    await page.run(`window.southparkStreet.openSettings(true); true`);
    await page.until(`document.querySelector('#street-settings .ss-on')`, 'the button that turns everything back on');
    await page.run(`document.querySelector('#street-settings .ss-on').click()`);
    await page.until(`window.southparkStreet.features().off.length === 0 && document.querySelector('#street-gear .gear-count').hidden`, 'everything back on, no badge');
    await until(async () => (await world(app)).StreetJugglerIsOn === true, 'the town says the juggler is drawn again');
    await page.run(`window.southparkStreet.setFeatures({ off: ['juggler'] })`);
    await page.until(`window.southparkStreet.features().off.length === 1`, 'one off again');
    // None, All and a group
    await page.run(`window.southparkStreet.openSettings(true); document.querySelector('#street-settings [data-none]').click()`);
    await page.until(`window.southparkStreet.features().on.length === 0`, 'none');
    assert.equal(await page.run(`window.street.plan().schools.every((s) => !s.big && !s.bus && !s.empty)`), true, 'the plainest street: no big school, no bus, no sign');
    await page.run(`document.querySelector('#street-settings [data-group-all="schools"]').click()`);
    await page.until(`window.southparkStreet.features().on.length === 3`, 'the schools group is on again');
    assert.equal(await page.run(`document.querySelector('#street-settings input[data-group-box="schools"]').checked`), true);
    await page.run(`document.querySelector('#street-settings input[data-group-box="schools"]').click()`);         // all on -> all off
    await page.until(`window.southparkStreet.features().on.length === 0`, 'the box switches the group off');
    await page.run(`document.querySelector('#street-settings [data-all]').click()`);
    await page.until(`window.southparkStreet.features().off.length === 0`, 'All');
    await until(async () => { const r = await world(app); return r.StreetJugglerIsOn === true && r.StreetSchoolBusIsOn === true; }, 'the town has everything on');
    assert.equal(await page.run(`document.querySelector('#street-settings [data-reset]')`), null, 'there is no Reset: nothing is remembered that could be forgotten');
    assert.deepEqual(await kept(page), [], 'nothing was ever kept in the browser');
    // Escape closes it
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`);
    assert.equal(await page.run(`document.getElementById('street-settings').hidden`), true);
  } finally { await page.close(); app.stop(); }
});

test('?features= sets the street for a film or a test and never touches the town; an id the street does not have is ignored', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf-model/street/?features=none`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && window.southparkStreet && window.southparkStreet.features().on.length === 0`, 'every feature off by the address');
    assert.equal(await unsaved(app), 0, 'the address wrote nothing to the town');
    assert.equal(await page.run(`window.street.plan().people.every((p) => !p.juggler && !p.color)`), true);
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`!document.getElementById('street-settings').hidden`, 'open');
    assert.equal(await page.run(`[...document.querySelectorAll('#street-settings input')].every((i) => i.disabled)`), true, 'read-only while the address decides');
    await page.run(`document.querySelector('#street-settings [data-saved]').click()`);
    await page.until(`window.southparkStreet.features().off.length === 0`, 'the town\'s own setting (nothing off) is back');
    assert.equal(await unsaved(app), 0);
    // -a,-b: all but these; unknown ids are ignored
    const second = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf-model/street/?features=-juggler,-address,-noSuchThing`);
    try {
      await second.until(`window.street && window.street.plan() && window.southparkStreet && window.southparkStreet.features().off.length === 2`, 'all but two');
      assert.deepEqual(await second.run(`window.southparkStreet.features().off.sort()`), ['address', 'juggler']);
    } finally { await second.close(); }
  } finally { await page.close(); app.stop(); }
});
