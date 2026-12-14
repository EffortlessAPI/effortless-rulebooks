// The street's gear (owner, 2026-12-13: "a gear next to the question mark ... settings for each of the kinds of things that the UI can show. We should be able to
// enable/disable any of the features"; what the street draws "is NOT part of the rulebook versioning - and should be a remembered setting (in local storage) for the
// street view and nothing else ... a select all, select none ... grouped"). The catalog is rows of the town (StreetFeatures, grouped by StreetFeatureGroups); which
// are off is one localStorage key of the street page: no request to the server, no unsaved change, no version.
//
// Run: node --test testing/app/street-settings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43641;
const KEY = 'southpark.street';
const saved = (page) => page.run(`JSON.parse(localStorage.getItem('${KEY}') || 'null')`);

test('the gear opens grouped settings; a feature switched off is not drawn and is remembered in the browser only; All, None, a group and Reset', async () => {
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
    assert.equal(await saved(page), null, 'nothing is kept until something is changed');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`!document.getElementById('street-settings').hidden && document.querySelectorAll('#street-settings input[data-feature]').length === 9`, 'nine features');
    const groups = await page.run(`[...document.querySelectorAll('#street-settings section')].map((s) => [s.querySelector('label').textContent.trim().replace(/\\s+/g, ' '), s.querySelectorAll('input[data-feature]').length])`);
    assert.deepEqual(groups, [['Out and about 3 of 3', 3], ['Who they are 3 of 3', 3], ['Schools 3 of 3', 3]], 'three groups of three, each with its count');
    assert.match(await page.run(`document.querySelector('#street-settings .ss-count').textContent`), /9 of 9/);
    assert.ok(await page.run(`[...document.querySelectorAll('#street-settings input[data-feature]')].every((i) => i.closest('label').title.length > 30)`), 'each says what it draws, on hover');

    // Shelly juggles (version 1): the street draws a juggler until the feature is switched off
    const jugglers = () => page.run(`window.street.plan().people.filter((p) => p.juggler).map((p) => p.id)`);
    assert.deepEqual(await jugglers(), ['Shelly']);
    const before = (await app.api('GET', '/api/admin/changes')).unsavedTotal;
    await page.run(`document.querySelector('#street-settings input[data-feature="juggler"]').click()`);
    await page.until(`window.street.plan().people.every((p) => !p.juggler)`, 'no juggler');
    assert.deepEqual(await saved(page), { v: 1, off: ['juggler'] }, 'remembered in this browser');
    assert.equal((await app.api('GET', '/api/admin/changes')).unsavedTotal, before, 'and nothing else: no unsaved change');
    assert.equal(await page.run(`document.querySelector('#street-gear .gear-count').textContent`), '1', 'the gear says how many things are switched off');
    assert.equal(await page.run(`document.querySelectorAll('#street-settings .ss-off .ss-on').length`), 1, 'and the panel says so, with one button to turn everything back on');
    assert.match(await page.run(`document.querySelector('#street-settings section .ss-count').textContent`), /2 of 3/);
    assert.equal(await page.run(`document.querySelector('#street-settings input[data-group-box="outAndAbout"]').indeterminate`), true, 'the group is mixed');
    assert.deepEqual(await page.run(`window.southparkStreet.features().off`), ['juggler']);
    // it is the town's fact still: the graph and the model have it
    assert.ok((await app.api('GET', '/api/sdlaf')).tables.OtherFacts.rows.some((r) => r.Property === 'isJuggler' && r.Subject === 'Shelly'), 'the fact is still in the town');

    // a reload keeps it
    await page.run(`location.reload()`);
    await page.until(`window.street && window.street.plan() && window.southparkStreet && window.southparkStreet.features().off.length`, 'reloaded');
    assert.deepEqual(await page.run(`window.southparkStreet.features().off`), ['juggler'], 'the choice is remembered');

    // one press turns everything back on (the street is as it was, the badge goes)
    await page.run(`window.southparkStreet.openSettings(true); true`);
    await page.until(`document.querySelector('#street-settings .ss-on')`, 'the button that turns everything back on');
    await page.run(`document.querySelector('#street-settings .ss-on').click()`);
    await page.until(`window.southparkStreet.features().off.length === 0 && document.querySelector('#street-gear .gear-count').hidden`, 'everything back on, no badge');
    assert.equal(await saved(page), null);
    await page.run(`window.southparkStreet.setFeatures({ off: ['juggler'] })`);
    await page.until(`window.southparkStreet.features().off.length === 1`, 'one off again');
    // None, All, a group and Reset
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
    assert.equal(await saved(page), null, 'everything on keeps nothing');
    await page.run(`document.querySelector('#street-settings input[data-feature="address"]').click(); document.querySelector('#street-settings [data-reset]').click()`);
    await page.until(`window.southparkStreet.features().off.length === 0`, 'Reset');
    assert.equal(await saved(page), null, 'and forgets the choice');
    // Escape closes it
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`);
    assert.equal(await page.run(`document.getElementById('street-settings').hidden`), true);
  } finally { await page.close(); app.stop(); }
});

test('?features= sets the street for a film or a test and never touches what is remembered; an id the street does not have is ignored', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf-model/street/?features=none`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && window.southparkStreet && window.southparkStreet.features().on.length === 0`, 'every feature off by the address');
    assert.equal(await saved(page), null, 'the address wrote nothing');
    assert.equal(await page.run(`window.street.plan().people.every((p) => !p.juggler && !p.color)`), true);
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`!document.getElementById('street-settings').hidden`, 'open');
    assert.equal(await page.run(`[...document.querySelectorAll('#street-settings input')].every((i) => i.disabled)`), true, 'read-only while the address decides');
    await page.run(`document.querySelector('#street-settings [data-saved]').click()`);
    await page.until(`window.southparkStreet.features().off.length === 0`, 'my saved setting (nothing off) is back');
    assert.equal(await saved(page), null);
    // -a,-b: all but these; unknown ids are ignored
    const second = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf-model/street/?features=-juggler,-address,-noSuchThing`);
    try {
      await second.until(`window.street && window.street.plan() && window.southparkStreet && window.southparkStreet.features().off.length === 2`, 'all but two');
      assert.deepEqual(await second.run(`window.southparkStreet.features().off.sort()`), ['address', 'juggler']);
    } finally { await second.close(); }
  } finally { await page.close(); app.stop(); }
});
