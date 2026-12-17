// The line of stops (/v2/: app/public/v2/, the rulebook's Stops rows): where the app opens. In a real browser:
// every stop is the same page, with its own editor on the left and the town's graph on the right; a change made on
// one side is on the other; a stop's file goes out and comes back with the buttons under it; and the previous app
// (the four tabs) is one click away in More, and it links back.
//
// Run: node --test testing/app/stops-page.test.mjs
// The app runs on temporary copies of the committed rulebooks; SOUTHPARK_HUB names another copy of the ontology
// rulebook and SOUTHPARK_SDLAF of the town's (the files being worked on, before they are committed).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const HUB = process.env.SOUTHPARK_HUB ? path.resolve(process.env.SOUTHPARK_HUB) : townHub();
function copyOfHub() {
  const dir = tempDir('southpark-stops-');
  const file = path.join(dir, path.basename(HUB));
  fs.copyFileSync(HUB, file);
  // The app copies the committed town model beside the hub by itself; one named by SOUTHPARK_SDLAF is put there first.
  if (process.env.SOUTHPARK_SDLAF) fs.copyFileSync(path.resolve(process.env.SOUTHPARK_SDLAF), path.join(dir, path.basename(process.env.SOUTHPARK_SDLAF)));
  return file;
}
const PORT = 43262;
const BASE = `http://127.0.0.1:${PORT}`;
// The stop Rulebook editor starts the town's editor by being opened. Here a stand-in is started in its place (a page
// on a port of the test's own), never the project's container.
const EDITOR_PORT = PORT + 3;
function launcher() {
  const file = path.join(tempDir('southpark-stops-launcher-'), 'start.sh');
  fs.writeFileSync(file, `#!/usr/bin/env bash\nexec node -e "require('http').createServer((q, s) => s.end('the rulebook editor, standing in')).listen(${EDITOR_PORT})"\n`);
  return file;
}
const env = () => ({ RULEBOOK_PATH: copyOfHub(), SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never',
  START_SCRIPT: launcher(), SDLAF_EDITOR_UI_PORT: String(EDITOR_PORT), EDITOR_START_LIMIT_MS: '20000' });
const stopsOf = () => JSON.parse(fs.readFileSync(HUB, 'utf8')).Stops.data;
// Something in one of the stop's two frames: an expression over `d`, the frame's document.
const inFrame = (id, expression) => `(() => { const d = document.getElementById('${id}').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
const noError = async (page) => assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');

test('the app opens on the line of stops, and her page keeps an address of its own', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const bare = await fetch(`${BASE}/`, { redirect: 'manual' });
    assert.equal(bare.status, 302);
    assert.equal(bare.headers.get('location'), '/v2/', 'the tests\' one town has no home: its bare address is the town (the site\'s home is a person\'s towns: front.test.mjs)');
    for (const hers of ['/v1/', '/v1/index.html', '/index.html', '/?step=1', '/?embed=1']) {
      const res = await fetch(BASE + hers, { redirect: 'manual' });
      assert.equal(res.status, 200, `${hers} is her page`);
      assert.match(await res.text(), /id="graph"/, `${hers} is her page`);
    }
    const { stops } = await app.api('GET', '/api/stops');
    assert.deepEqual(stops.map((s) => s.StopId), stopsOf().sort((a, b) => a.Number - b.Number).map((s) => s.StopId), 'the stops are the rulebook\'s rows, in their order');
    assert.deepEqual(stops.map((s) => s.Number), stops.map((_, i) => i + 1), 'numbered from 1 with no gap');
    for (const s of stops) {
      const res = await fetch(BASE + s.EditorPath, { redirect: 'manual' });
      assert.equal(res.status, 200, `the page ${s.StopId} shows on its left (${s.EditorPath}) answers`);
    }
  } finally { app.stop(); }
});

test('beside the graph\'s title: the engine it is computed by and how long it took (owner, 2026-12-15)', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=southpark`);
  try {
    await page.size(1400, 900);
    await page.until(`/^TypeScript · \\d+ ms$/.test(document.getElementById('graph-engine')?.textContent ?? '')`, 'TypeScript and its time, beside the title');
  } finally { await page.close(); app.stop(); }
});

test('the header scrolls off the top with the page, and the street fills the whole left side (owner, 2026-12-12)', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=southpark`);
  try {
    await page.size(1500, 900);
    await page.until(`document.getElementById('next').getAttribute('href')`, 'the page is drawn');
    await page.until(inFrame('stop-editor', `d.querySelectorAll('#street .house').length > 0`), 'the street is drawn');
    assert.equal(await page.run(`getComputedStyle(document.getElementById('app-header')).position`), 'static', 'the header is part of the page: it scrolls off it');
    // The header is the top of the page and goes off the top; the sides are what is left, and each side's button for the whole page floats over its corner.
    assert.ok(await page.run(`document.getElementById('app-header').getBoundingClientRect().bottom > 0`), 'at first the header is in view');
    await page.run(`window.scrollTo(0, Math.ceil(document.getElementById('stop-left').getBoundingClientRect().top + scrollY)); true`);
    assert.ok(await page.run(`document.getElementById('app-header').getBoundingClientRect().bottom <= 1`), 'scrolled down, the header is off the top');
    assert.ok(await page.run(`document.getElementById('stop-left').getBoundingClientRect().top <= 1`), 'the left side is at the top of the screen');
    for (const side of ['left', 'right']) {
      const [top, right, paneRight] = await page.run(`(() => { const b = document.querySelector('.max[data-max="${side}"]').getBoundingClientRect(); return [Math.round(b.top), Math.round(b.right), Math.round(document.getElementById('stop-${side}').getBoundingClientRect().right)]; })()`);
      assert.ok(top >= 0 && top <= 40 && right <= paneRight, `the ${side} side's full-screen button floats in its top right corner (${top}, ${right} of ${paneRight})`);
    }
    // The street takes the left frame: its title and words are the stop's own label, so what is above the street is one row of controls.
    const box = await page.run(inFrame('stop-editor', `(() => { const r = d.getElementById('street').getBoundingClientRect(); return [Math.round(r.top), Math.round(r.height), d.defaultView.innerHeight, Math.round(r.width), d.defaultView.innerWidth]; })()`));
    assert.ok(box[0] <= 60, `the street starts under one row of controls, at ${box[0]}`);
    // The stop's words stand in the row of houses as one more house (so they never cover one), and the line above the sides leaves them out.
    // the note starts closed (owner, 2026-12-16); its ? opens it
    await page.until(inFrame('stop-editor', `!d.getElementById('words-open').hidden`), 'the note starts closed');
    await page.run(inFrame('stop-editor', `d.getElementById('words-open').click()`));
    await page.until(inFrame('stop-editor', `d.querySelector('.stop-words-text b')`), 'the note, opened');
    assert.ok(await page.run(inFrame('stop-editor', `d.querySelector('.stop-words-text b').textContent === '1 South Park' && d.querySelector('.stop-words-text span').textContent.startsWith('A page made for this town')`)), 'the stop\'s words are in the street');
    const covers = await page.run(inFrame('stop-editor', `(() => { const w = d.querySelector('.stop-words').getBoundingClientRect(); return [...d.querySelectorAll('.house')].filter((h) => { const r = h.getBoundingClientRect(); return r.left < w.right && r.right > w.left; }).length; })()`));
    assert.equal(covers, 0, 'and cover no house');
    assert.equal(await page.run(`getComputedStyle(document.getElementById('intro-left')).display`), 'none', 'and are not in a line above it');
    assert.ok(box[1] <= box[2] - 46 + 1, `the street is never taller than the frame under the controls (${box[1]} of ${box[2]})`);
    // No empty band under the street (owner, 2026-12-13): the lists under it follow at once, whatever the shape of the frame.
    const gap = await page.run(inFrame('stop-editor', `(() => { const s = d.getElementById('street').getBoundingClientRect(), t = d.querySelector('.scene').getBoundingClientRect(); return Math.round(t.bottom - s.bottom); })()`));
    assert.ok(gap <= 2, `nothing but the street is in the scene: ${gap}px of empty band under it`);
  } finally { await page.close(); app.stop(); }
});

test('the street\'s note about the stop is yellow with an x; closed, it is a question mark in the top right corner, beside the clock, that opens it again (owner, 2026-12-13)', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=southpark`);
  try {
    await page.size(1500, 900);
    // it starts closed (owner, 2026-12-16: "the help should be hidden right out of the gate (until someone presses the ? button)")
    await page.until(inFrame('stop-editor', `d.defaultView.street && d.defaultView.street.plan() && !d.getElementById('words-open').hidden`), 'the note starts closed: a question mark');
    assert.equal(await page.run(inFrame('stop-editor', `d.querySelector('.stop-words-text')`)), null, 'no note at first');
    await page.run(inFrame('stop-editor', `d.getElementById('words-open').click()`));
    await page.until(inFrame('stop-editor', `d.querySelector('.stop-words-text b')`), 'the note');
    assert.equal(await page.run(inFrame('stop-editor', `getComputedStyle(d.querySelector('.stop-words-text')).backgroundColor`)), 'rgb(255, 243, 168)', 'the note is yellow');
    assert.equal(await page.run(inFrame('stop-editor', `d.querySelector('.stop-words-text .words-toggle').textContent`)), '×', 'with an x');
    const width = await page.run(inFrame('stop-editor', `Math.round(d.querySelector('.stop-words').getBoundingClientRect().width)`));
    await page.run(inFrame('stop-editor', `d.querySelector('.words-toggle').click()`));
    await page.until(inFrame('stop-editor', `!d.getElementById('words-open').hidden && d.getElementById('words-open').textContent === '?'`), 'a question mark');
    assert.equal(await page.run(inFrame('stop-editor', `d.querySelector('.stop-words')`)), null, 'the note is gone, and takes no room in the row');
    // The question mark is in the scene's top right corner, just left of the clock (owner, 2026-12-13: "next to the full screen icon").
    assert.ok(await page.run(inFrame('stop-editor', `(() => { const q = d.getElementById('words-open').getBoundingClientRect(), c = d.getElementById('wall-clock').getBoundingClientRect(), w = d.documentElement.clientWidth; return q.right <= c.left + 2 && c.left - q.right < 20 && Math.abs(q.top - c.top) < 16 && q.right > w - 160; })()`)), 'beside the clock, in the top right corner');
    assert.ok(width > 0);
    await page.run(inFrame('stop-editor', `d.getElementById('words-open').click()`));
    await page.until(inFrame('stop-editor', `d.querySelector('.stop-words-text b')?.textContent === '1 South Park'`), 'the note comes back');
  } finally { await page.close(); app.stop(); }
});

test('every stop is the same page: its editor on the left, the town\'s graph on the right, the next stop one click away', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const { stops } = await app.api('GET', '/api/stops');
  let page = await openPage(`${BASE}/v2/`);        // (the bare address is home, the houses; the line of stops is /v2/)
  try {
    await page.until(`document.querySelectorAll('#steps.line .step').length === ${stops.length}`, 'the line of stops');
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"]').dataset.stop`), stops[0].StopId, 'the app opens on the first stop');
    // One Effortless header: the line of stops is in its band with the version, Save and More, and nowhere else.
    assert.ok(await page.run(`document.querySelector('#app-header .band').contains(document.getElementById('steps')) && document.querySelectorAll('.steps').length === 1`), 'the line of stops is in the header\'s band');
    await page.close(); page = null;
    for (const [i, stop] of stops.entries()) {
      const next = stops[(i + 1) % stops.length];
      page = await openPage(`${BASE}/v2/?stop=${stop.StopId}`);
      await page.until(`document.getElementById('next').getAttribute('href')`, `${stop.StopId}: the page is drawn`);
      assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"]').dataset.stop`), stop.StopId);
      assert.equal(await page.run(`document.getElementById('stop-name').textContent`), `${stop.Number} ${stop.Label}`);
      assert.equal(await page.run(`document.getElementById('stop-editor').getAttribute('src')`), stop.EditorPath, `${stop.StopId}: the left side is the page its row names`);
      assert.equal(await page.run(`document.getElementById('next').getAttribute('href')`), `/v2/?stop=${next.StopId}`, `${stop.StopId}: Next goes to ${next.StopId}`);
      assert.ok((await page.run(`document.getElementById('next').textContent`)).includes(next.Label));
      await page.until(inFrame('stop-town', `d.querySelectorAll('#graph image').length === 8`), `${stop.StopId}: the town's graph, with its eight portraits, on the right`);
      // The graph alone: the town's cards are not drawn beside it. What follows is (a narrow panel, there while something follows: the tests' town
      // has every rule on, so something does; until 2026-12-13 version 1 had every rule off and this looked for no panel at all).
      const beside = await page.run(inFrame('stop-town', `[...d.querySelectorAll('.town-main > *')].filter((e) => !e.matches('.follows, .follows-bar')).map((e) => [e.id, getComputedStyle(e).display])`));
      assert.ok(beside.some(([id]) => id === 'tab-people') && beside.every(([, display]) => display === 'none'), `the graph alone: the town's cards are not drawn beside it (${JSON.stringify(beside)})`);
      assert.equal(await page.run(inFrame('stop-town', `getComputedStyle(d.querySelector('.app-header .band')).display`)), 'none', 'a page in a frame draws no header band of its own');
      // The stop's file: a button for each of the header's own controls, wearing its words.
      const wanted = { owl: ['owl-download', 'owl-import'], linkml: ['linkml-schema', 'linkml-data', 'linkml-import'], excel: ['export', 'import'] }[stop.FileKind] || [];
      assert.deepEqual(await page.run(`[...document.querySelectorAll('#stop-files button')].map((b) => b.dataset.file)`), wanted, `${stop.StopId}: its file's buttons`);
      assert.ok(await page.run(`[...document.querySelectorAll('#stop-files button')].every((b) => b.textContent.trim().length > 3)`), 'each button says what it does');
      await noError(page);
      await page.close(); page = null;
    }
  } finally { if (page) await page.close(); app.stop(); }
});

test('a change on one side of a stop is on the other: a rule ticked on the town\'s graph is ticked on her page, and can be saved from the header', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  for (const rule of ['inverse', 'symmetric', 'chain', 'domain', 'disjoint', 'subproperty', 'transitive', 'subclass']) await app.api('POST', `/api/rules/${rule}/switch`, { on: false });   // (every rule is on in version 1)
  await app.api('POST', '/api/town-admin/save', { name: 'Every rule off' });
  const page = await openPage(`${BASE}/v2/?stop=graph`);
  try {
    await page.until(inFrame('stop-town', `d.querySelector('#rules input[data-rule="InverseIsOn"]')`), 'the rule switches under the town\'s graph');
    await page.until(inFrame('stop-editor', `d.querySelectorAll('#rules input[type="checkbox"]').length > 0`), 'her page, on the left');
    assert.equal(await page.run(inFrame('stop-editor', `[...d.querySelectorAll('#rules input[type="checkbox"]')].filter((x) => x.checked).length`)), 0, 'her page starts with every rule off');
    assert.ok(await page.run(`document.getElementById('save').disabled`), 'nothing to save yet');
    await page.run(inFrame('stop-town', `d.querySelector('#rules input[data-rule="InverseIsOn"]').click()`));
    await page.until(inFrame('stop-editor', `[...d.querySelectorAll('#rules input[type="checkbox"]')].filter((x) => x.checked).length === 1`), 'her page shows the rule ticked');
    await page.until(`!document.getElementById('save').disabled`, 'the header of the stop offers to save it');
    assert.ok((await app.api('GET', '/api/page')).rules.find((r) => r.rule_id === 'inverse').is_enabled);
    // And the other way: the rule unticked on her page is unticked under the town's graph.
    await page.run(inFrame('stop-editor', `[...d.querySelectorAll('#rules input[type="checkbox"]')].find((x) => x.checked).click()`));
    await page.until(inFrame('stop-town', `!d.querySelector('#rules input[data-rule="InverseIsOn"]').checked`), 'the town\'s graph shows the rule off again');
    await noError(page);
  } finally { await page.close(); app.stop(); }
});

test('one Effortless header on both apps: each names itself, More is the same in both and links each to the other, and the previous app says where the new one is', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const { texts } = await app.api('GET', '/api/page');
  // What stands on the band beside the name: the version with Save (one control) and More. No button of its own for
  // Start blank or for settings: both are in More.
  const onBand = `[...document.querySelector('#app-header .hdr-actions').children].map((c) => c.id)`;
  const cards = `[...document.querySelectorAll('#more-menu .app-card')].map((c) => [c.dataset.app, c.getAttribute('href'), c.getAttribute('aria-current'), c.querySelector('b').textContent, !!c.querySelector('svg')])`;
  let page = await openPage(`${BASE}/v2/`);
  try {
    await page.until(`document.getElementById('brand-app')?.textContent`, 'the header of the line of stops');
    assert.equal(await page.run(`document.getElementById('app-header').dataset.app`), 'v2');
    assert.deepEqual(await page.run(`[document.querySelector('#brand .brand-name').textContent, document.getElementById('brand-app').textContent, document.getElementById('brand').getAttribute('href')]`), [texts.brand, texts['brand-v2'], '/v2/towns.html']);        // the logo is the way home
    assert.deepEqual(await page.run(onBand), ['undoredo', 'unsaved', 'more-menu']);
    // The engines in a word or two each; the one that computed the page wears how long it took.
    await page.until(`!!document.querySelector('#engines [aria-pressed="true"] .ms')`, 'the engine at work says how long it took');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#engines [data-engine]')].map((b) => b.firstChild.textContent.trim())`), ['Postgres', 'TypeScript', 'OWL & SHACL']);
    assert.match(await page.run(`document.querySelector('#engines [aria-pressed="true"] .ms').textContent`), /^\d+ ms$/);
    assert.ok(await page.run(`[...document.querySelectorAll('#engines [data-engine]')].every((b) => b.title.length > 30) && document.querySelectorAll('#engines .ms').length === 1`), 'each says its whole name and what it is on hover; only one wears a time');
    assert.ok(await page.run(`document.getElementById('unsaved').contains(document.getElementById('version')) && document.getElementById('unsaved').contains(document.getElementById('save'))`), 'the version and Save are one control');
    assert.ok(await page.run(`document.getElementById('more-menu').contains(document.getElementById('blank'))`), 'Start blank is in More');
    assert.deepEqual(await page.run(cards), [['v2', '/v2/', 'page', texts['brand-v2'], true], ['v1', '/v1/', null, texts['brand-v1'], true]], 'More: the two apps, this one marked, the other a link');
    assert.equal(await page.run(`document.getElementById('to-v2')`), null);
    assert.equal((await fetch(`${BASE}/v2/settings.html`)).status, 404, 'there is no settings page beside More');
    // The other card goes to the previous app, which wears the same header in its own colour.
    await page.run(`document.querySelector('#more-menu .app-card[data-app="v1"]').click()`);
    await page.until(`location.pathname === '/v1/' && document.getElementById('brand-app')?.textContent`, 'the previous app, from More');
    assert.equal(await page.run(`document.getElementById('app-header').dataset.app`), 'v1');
    assert.deepEqual(await page.run(`[document.getElementById('brand-app').textContent, document.getElementById('brand').getAttribute('href')]`), [texts['brand-v1'], '/v1/index.html']);
    assert.deepEqual(await page.run(onBand), ['undoredo', 'unsaved', 'more-menu']);
    assert.deepEqual(await page.run(cards), [['v2', '/v2/', null, texts['brand-v2'], true], ['v1', '/v1/', 'page', texts['brand-v1'], true]], 'the same More, the other one marked');
    assert.notEqual(await page.run(`getComputedStyle(document.querySelector('#app-header .band')).backgroundImage`), 'none', 'the header is a band of its own, not the page\'s plain background');
    // And on the band itself, in plain sight: the way to the line of stops.
    assert.equal(await page.run(`document.getElementById('to-v2').getAttribute('href')`), '/v2/');
    assert.ok(await page.run(`document.getElementById('to-v2').textContent`).then((t) => t.includes(texts['brand-v2'])), 'it names the new app');
    await page.run(`document.getElementById('to-v2').click()`);
    await page.until(`location.pathname === '/v2/' && document.querySelector('#steps.line .step')`, 'back on the line of stops');
    await page.close();
    page = await openPage(`${BASE}/v1/admin.html`);
    await page.until(`document.querySelector('#steps a[data-step="1"]')`, 'the previous app\'s tabs');
    assert.equal(await page.run(`document.querySelector('#steps a[data-step="1"]').getAttribute('href')`), '/v1/index.html', 'its first tab is her page, under /v1/ like the page it is on');
    assert.equal(await page.run(`document.querySelector('#steps a[data-step="4"]').getAttribute('href')`), '/v1/sdlaf.html', 'and so is every other tab');
    // The addresses of before still answer, and their tabs stay where they were.
    await page.close();
    page = await openPage(`${BASE}/admin.html`);
    await page.until(`document.querySelector('#steps a[data-step="1"]')`, 'the previous app at its old address');
    assert.equal(await page.run(`document.querySelector('#steps a[data-step="1"]').getAttribute('href')`), '/index.html');
    assert.equal((await fetch(`${BASE}/v1/v2/`)).status, 404, 'the new pages are not under /v1/');
  } finally { await page.close(); app.stop(); }
});

test('OWL and SHACL: the Turtle is edited on the page and Apply the text takes it in; a text that cannot be read takes nothing; the SHACL is only read', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=owl`);
  const type = (text) => inFrame('stop-editor', `(() => { const t = d.getElementById('owl-text'); t.value = ${text}; t.dispatchEvent(new Event('input', { bubbles: true })); return true; })()`);
  const message = inFrame('stop-editor', `d.getElementById('message').textContent`);
  try {
    await page.until(inFrame('stop-editor', `d.getElementById('owl-text').value.includes('owl:Ontology') && !!d.querySelector('.code-sheet .j-key')`), 'the Turtle, coloured by what each piece is');
    assert.ok(await page.run(inFrame('stop-editor', `(() => { const sheet = d.querySelector('.code-sheet'); return sheet.textContent === d.getElementById('owl-text').value + '\\n' && !!sheet.querySelector('.j-str') && !!sheet.querySelector('.c-iri') && getComputedStyle(d.getElementById('owl-text')).color === 'rgba(0, 0, 0, 0)'; })()`)), 'the sheet under the box says what the box says');
    // Whoever the town's graph picks: the line of the text that is about them.
    await page.run(`document.getElementById('stop-editor').contentWindow.postMessage({ type: 'erb-select', id: 'Stan', label: 'Stan' }, location.origin) || true`);
    await page.until(inFrame('stop-editor', `/^\\S*:Stan a /.test(d.querySelector('.code-sheet .ln.found')?.textContent || '')`), 'the line that is about Stan is marked');
    await page.until(inFrame('stop-editor', `d.getElementById('owl-text').value.includes('owl:Ontology')`), 'the ontology as Turtle, in the text box');
    assert.ok(await page.run(inFrame('stop-editor', `d.getElementById('apply').disabled`)), 'nothing to apply before an edit');
    const before = (await app.api('GET', '/api/town-admin/changes')).unsavedTotal;

    // A text that cannot be read: said in the stop's own editor, and nothing is taken.
    await page.run(type(`t.value + '\\nthis is not turtle'`));
    assert.equal(await page.run(inFrame('stop-editor', `d.getElementById('apply').disabled`)), false, 'an edit can be applied');
    await page.run(inFrame('stop-editor', `d.getElementById('apply').click()`));
    await page.until(inFrame('stop-editor', `d.getElementById('message').classList.contains('bad')`), 'the refusal is shown');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).unsavedTotal, before, 'and nothing was taken');
    await page.run(inFrame('stop-editor', `d.getElementById('undo').click()`));
    assert.ok(await page.run(inFrame('stop-editor', `d.getElementById('apply').disabled && !d.getElementById('owl-text').value.includes('not turtle')`)), 'Undo my edits gives the text back');

    // One more fact, typed in: Kyle is friend of Shelly.
    await page.run(type(`t.value + '\\nsouthpark:Kyle southpark:isFriendOf southpark:Shelly .\\n'`));
    await page.run(inFrame('stop-editor', `d.getElementById('apply').click()`));
    await page.until(inFrame('stop-editor', `!d.getElementById('message').classList.contains('bad') && d.getElementById('apply').disabled && d.getElementById('message').textContent`), `the text is taken (its message: ${await page.run(message)})`);
    const facts = (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => `${f.subject} ${f.property} ${f.object_text}`);
    assert.ok(facts.includes('Kyle isFriendOf Shelly'), `the fact is stated in the town: ${facts.join('; ')}`);
    await page.until(`!document.getElementById('save').disabled`, 'the header of the stop offers to save it');
    await page.until(inFrame('stop-editor', `/isFriendOf[^.]*southpark:Shelly/.test(d.getElementById('owl-text').value)`), 'the text is the server\'s again, with the fact in it');

    // The SHACL: shown, and no way to change it.
    await page.run(inFrame('stop-editor', `d.querySelector('[data-tab="shacl"]').click()`));
    await page.until(inFrame('stop-editor', `d.getElementById('shacl-text').textContent.includes('sh:NodeShape')`), 'the SHACL checks');
    assert.equal(await page.run(inFrame('stop-editor', `d.getElementById('tab-shacl').querySelectorAll('textarea, button, input').length`)), 0, 'nothing on the SHACL tab can be edited');
  } finally { await page.close(); app.stop(); }
});

test('LinkML: the schema and the data are on the page, and a fact typed into the data is taken with Apply the text', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=linkml`, { timeoutMs: 90000 });
  const stated = async () => (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => `${f.subject} ${f.property} ${f.object_text}`);
  try {
    await page.until(inFrame('stop-editor', `d.getElementById('schema-text').textContent.includes('classes:') && d.getElementById('data-text').value.includes('"isFriendOf"')`), 'the LinkML schema and data, written by the tool from the live rows');
    assert.ok(await page.run(inFrame('stop-editor', `d.getElementById('apply').disabled`)), 'nothing to apply before an edit');
    assert.ok(!(await stated()).includes('Kyle isFriendOf Shelly'));
    // One more row in the data: Kyle is friend of Shelly.
    await page.run(inFrame('stop-editor', `(() => {
      const t = d.getElementById('data-text'), data = JSON.parse(t.value);
      data.isFriendOf.push({ isFriendOfId: 'Kyle|isFriendOf|Shelly', Subject: 'Kyle', Object: 'Shelly' });
      t.value = JSON.stringify(data, null, 2);
      t.dispatchEvent(new Event('input', { bubbles: true }));
      return true;
    })()`));
    assert.equal(await page.run(inFrame('stop-editor', `d.getElementById('apply').disabled`)), false, 'an edit can be applied');
    await page.run(inFrame('stop-editor', `d.getElementById('apply').click()`));
    await page.until(inFrame('stop-editor', `!d.getElementById('data-text').classList.contains('edited') && (d.getElementById('message').classList.contains('bad') || d.getElementById('message').textContent)`), 'the data is taken, or refused in words');
    assert.equal(await page.run(inFrame('stop-editor', `d.getElementById('message').classList.contains('bad') ? d.getElementById('message').textContent : ''`)), '', 'no refusal');
    assert.ok((await stated()).includes('Kyle isFriendOf Shelly'), `the fact is stated in the town: ${(await stated()).join('; ')}`);
    await page.until(`!document.getElementById('save').disabled`, 'the header of the stop offers to save it');
    await page.until(inFrame('stop-editor', `d.getElementById('data-text').value.includes('Kyle|isFriendOf|Shelly') && !d.getElementById('refresh').disabled`), 'the data is written again from the rows, with the fact in it');
    assert.equal(await page.run(inFrame('stop-editor', `d.getElementById('schema-text').tagName`)), 'PRE', 'the schema is read, not edited');
  } finally { await page.close(); app.stop(); }
});

// The town's graph beside a stop is where the town is edited by hand (owner, 2026-12-08: "the right hand graph is like
// jessica's graph ON CRACK ... the format on the left side just follows along").
test('the graph beside a stop: from blank, an arrow drawn from a ring states a link through a menu; a link is changed, pointed elsewhere and binned; the rules stay under it and what follows beside it; a person is moved and picked; a pencil pointed at opens a card', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  await app.api('POST', '/api/scenarios/blank/run');
  const page = await openPage(`${BASE}/v2/?stop=graph`);
  // The Graph stop opens on her page alone; this test is about the town's graph beside it, so both sides are asked for.
  await page.until(`document.body.dataset.stop === 'graph'`, 'the Graph stop');
  await page.run(`localStorage.setItem('southpark.stops.split.graph', JSON.stringify({ left: null, max: '' })); location.reload(); true`);
  const town = (expression) => inFrame('stop-town', expression);
  const centre = (id) => town(`(() => { const b = d.querySelector('#graph [data-node="${id}"] circle.shape').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
  const fire = (type, at, target) => town(`(() => { const [x, y] = ${JSON.stringify(at)}; d.querySelector('${target}').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: x, clientY: y, pointerId: 1, button: 0 })); return true; })()`);
  const stated = async () => (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => `${f.subject} ${f.property} ${f.object_text}`).sort();
  const menu = (expression) => town(`(() => { const m = d.getElementById('link-menu'); return m && !m.hidden ? (${expression}) : null; })()`);
  try {
    await page.until(town(`d.querySelectorAll('#graph .node.waiting').length === 8`), 'a blank town: nobody is linked, so all eight wait under the picture');
    assert.deepEqual(await stated(), []);
    assert.equal(await page.run(town(`getComputedStyle(d.querySelector('#rules .rule-desc')).display`)), 'none', 'the rule switches are drawn without their descriptions');

    // From the ring round Marvin to Randy: an arrow follows the pointer, nobody moves, and the menu asks which link.
    const marvin = await page.run(centre('Marvin')), randy = await page.run(centre('Randy'));
    await page.run(fire('pointerdown', marvin, '#graph [data-node="Marvin"] .ring'));
    await page.run(fire('pointermove', [(marvin[0] + randy[0]) / 2, marvin[1] + 12], '#graph'));
    await page.run(fire('pointermove', randy, '#graph'));
    assert.ok(await page.run(town(`!!d.querySelector('#graph #rubber') && d.querySelector('#graph [data-node="Randy"]').classList.contains('target')`)), 'the link to be is drawn, ending on Randy');
    // The arrow runs from the edge of Marvin to the edge of Randy, not centre to centre.
    assert.ok(await page.run(town(`(() => { const l = d.querySelector('#graph #rubber'), g = (id) => { const c = d.querySelector('#graph [data-node="' + id + '"] circle.shape'); return [+c.getAttribute('cx'), +c.getAttribute('cy'), +c.getAttribute('r')]; };
      const far = (x, y, [cx, cy, r]) => Math.hypot(x - cx, y - cy) >= r - 0.5 && Math.hypot(x - cx, y - cy) <= r + 6;
      return l.getAttribute('marker-end').includes('arrow') && far(+l.getAttribute('x1'), +l.getAttribute('y1'), g('Marvin')) && far(+l.getAttribute('x2'), +l.getAttribute('y2'), g('Randy')); })()`)), 'an arrow, from edge to edge');
    assert.deepEqual(await page.run(centre('Marvin')), marvin, 'Marvin has not moved');
    await page.run(fire('pointerup', randy, '#graph'));
    await page.until(menu(`m.classList.contains('compact') && [...m.querySelectorAll('[data-link-as]')].some((b) => b.textContent === 'Marvin is parent of Randy')`), 'the menu offers Marvin is parent of Randy');
    assert.equal(await page.run(town(`d.querySelector('#graph #rubber')`)), null, 'the drawn line is gone once dropped');
    // A click anywhere else closes it, and so does Escape; nothing is stated.
    await page.run(fire('pointerdown', [5, 5], 'body'));
    assert.equal(await page.run(menu('true')), null, 'a click elsewhere closes the menu');
    assert.deepEqual(await stated(), []);
    await page.run(fire('pointerdown', marvin, '#graph [data-node="Marvin"] .ring'));
    await page.run(fire('pointermove', randy, '#graph'));
    await page.run(fire('pointerup', randy, '#graph'));
    await page.until(menu('true'), 'the menu again');
    await page.run(town(`d.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) || true`));
    assert.equal(await page.run(menu('true')), null, 'Escape closes the menu');
    // Third time, the link is picked.
    await page.run(fire('pointerdown', marvin, '#graph [data-node="Marvin"] .ring'));
    await page.run(fire('pointermove', randy, '#graph'));
    await page.run(fire('pointerup', randy, '#graph'));
    await page.until(menu('true'), 'the menu a third time');
    await page.run(menu(`[...m.querySelectorAll('[data-link-as]')].find((b) => b.textContent === 'Marvin is parent of Randy').click() || true`));
    await page.until(town(`d.querySelectorAll('#graph .node.waiting').length === 6 && d.querySelectorAll('#graph .edge').length === 1`), 'two people and one link in the picture; six still wait');
    assert.deepEqual(await stated(), ['Marvin isParentOf Randy']);
    // The left side follows: her page lists the fact as stated.
    await page.until(inFrame('stop-editor', `[...d.querySelectorAll('#facts input[type="checkbox"]')].filter((x) => x.checked).length === 1`), 'her page, on the left, shows the one fact ticked');

    // The link clicked: its menu has a bin and an x, the other kinds it can be, and somebody else to point it at.
    const clickEdge = () => page.run(town(`(() => { const hit = d.querySelector('#graph .edge[data-state="stated"] path.hit'); const b = hit.getBoundingClientRect(); hit.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 })); return true; })()`));
    await clickEdge();
    await page.until(menu(`!!m.querySelector('[data-link-remove]') && !!m.querySelector('[data-link-cancel]') && !!m.querySelector('[data-link-to]')`), 'the link\'s menu: a bin, an x and someone else to point at');
    assert.ok(await page.run(menu(`m.querySelector('[data-link-remove]').getAttribute('aria-label') && m.querySelector('[data-link-cancel]').getAttribute('aria-label')`)), 'the bin and the x say what they do');
    // A name typed there that nobody has is a new thing, made and linked to: not a string, a thing like any other (it has a card and a node).
    await page.run(menu(`(() => { const sel = m.querySelector('[data-link-to]'); sel.value = 'North Park High'; sel.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`));
    await page.until(town(`!!d.querySelector('#graph .edge[data-s="Marvin"][data-o="NorthParkHigh"]')`), 'the link points at the new thing');
    const made = (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.find((r) => r.IndividualId === 'NorthParkHigh');
    assert.equal(made?.Label, 'North Park High', 'North Park High is an individual of the town');
    await clickEdge();
    await page.until(menu(`!!m.querySelector('[data-link-to]')`), 'the menu again');
    await page.run(menu(`(() => { const sel = m.querySelector('[data-link-to]'); sel.value = 'Stan'; sel.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`));
    await page.until(town(`!!d.querySelector('#graph .edge[data-s="Marvin"][data-o="Stan"]')`), 'the link now points at Stan');
    assert.deepEqual(await stated(), ['Marvin isParentOf Stan']);
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'remove', table: 'Individuals', key: 'NorthParkHigh' }] });   // the new thing was only to see it made
    await clickEdge();
    await page.until(menu(`[...m.querySelectorAll('[data-link-as]')].some((b) => b.textContent === 'is friend of')`), 'the other kinds of link it can become');
    await page.run(menu(`[...m.querySelectorAll('[data-link-as]')].find((b) => b.textContent === 'is friend of').click() || true`));
    await page.until(town(`!!d.querySelector('#graph .edge[data-edge="Marvin|isFriendOf|Stan"]')`), 'it is a friendship now');
    assert.deepEqual(await stated(), ['Marvin isFriendOf Stan']);

    // The rule switches are always under the graph, a name and a tick each (what a rule says is its hover); what
    // follows is a list of small labels beside the graph, there only while something follows.
    const shown = (selector) => town(`getComputedStyle(d.querySelector('${selector}')).display !== 'none'`);
    // (since 2026-12-13 they are in The town pop-up, with the properties and the resets)
    await page.until(inFrame('stop-panel', `d.querySelectorAll('#town-pop li[data-light^="rule:"]').length === 8`), 'the rule switches are in the Town panel over the street, each in its group');
    assert.ok(await page.run(inFrame('stop-panel', `[...d.querySelectorAll('#town-pop li[data-light^="rule:"] label.row')].every((l) => l.title.length > 20)`)), 'each rule says what it does on hover');
    assert.equal(await page.run(town(`d.querySelectorAll('#inferences li[data-light]').length`)), 0, 'nothing follows yet');
    const room = await page.run(town(`(() => { const g = d.getElementById('graph').getBoundingClientRect(); return [Math.round(g.top), Math.round(g.height)]; })()`));
    assert.ok(room[0] < 140 && room[1] >= 280, `the graph is at the top with its room, however short the frame (top, height: ${room})`);
    await page.run(town(`d.querySelector('#rules input[data-rule="SymmetricIsOn"]').click() || true`));
    await page.until(town(`!!d.querySelector('#graph .edge.con[data-edge="Stan|isFriendOf|Marvin"]')`), 'the graph draws what the rule concludes');
    await page.until(town(`getComputedStyle(d.querySelector('.town-main')).display !== 'none' && d.querySelectorAll('#inferences li[data-light]').length === 1`), 'What follows lists the conclusion beside the graph');
    assert.ok(await page.run(town(`(() => { const g = d.getElementById('graph').getBoundingClientRect(), f = d.querySelector('.town-main').getBoundingClientRect(); return f.left >= g.right - 1 && f.width < g.width; })()`)), 'down the right side of the graph, narrower than it');
    const panel = await page.run(town(`(() => { const g = d.getElementById('graph').getBoundingClientRect(), f = d.querySelector('.town-main').getBoundingClientRect(), li = d.querySelector('#inferences li[data-light]'), c = getComputedStyle(li);
      return [Math.round(f.top - g.top), Math.round(f.bottom - g.bottom), getComputedStyle(d.querySelector('.town-main')).overflowY, c.backgroundColor, parseFloat(c.fontSize) < 14, Number(getComputedStyle(li.querySelector('b')).fontWeight) >= 700]; })()`));
    assert.deepEqual(panel, [0, 0, 'auto', 'rgba(0, 0, 0, 0)', true, true], 'a panel as tall as the graph that scrolls; each conclusion small plain text with its two ends in bold');
    await page.run(town(`d.querySelector('#rules input[data-rule="SymmetricIsOn"]').click() || true`));
    await page.until(town(`!d.querySelector('#graph .edge.con') && !d.querySelector('#inferences li[data-light]')`), 'the rule is off again and nothing follows');
    // A click in the middle of a person picks them, as on the town's own page; a click on the canvas lets go.
    const stan = await page.run(centre('Stan'));
    await page.run(fire('pointerdown', stan, '#graph [data-node="Stan"] circle.shape'));
    await page.run(fire('pointerup', stan, '#graph'));
    await page.until(town(`d.querySelector('#graph [data-node="Stan"]').classList.contains('sel')`), 'a click on Stan picks him');
    await page.until(inFrame('stop-editor', `!!d.querySelector('.erb-found') && d.querySelector('.erb-found').textContent.includes('Stan')`), 'and the page on the left finds Stan and marks him');
    assert.ok(await page.run(town(`!d.getElementById('person-pop')?.open`)), 'and opens no card');
    await page.run(fire('pointerdown', [3, 3], '#graph'));
    await page.run(fire('pointerup', [3, 3], '#graph'));          // (a press on the canvas may start a box round several: the click is down and up)
    await page.until(town(`!d.querySelector('#graph .node.sel')`), 'a click on the canvas lets go of him');
    await page.until(inFrame('stop-editor', `!d.querySelector('.erb-found')`), 'and the left side lets go too');
    // Dragged by the middle, a person moves and stays there; nothing is stated.
    await page.run(fire('pointerdown', stan, '#graph [data-node="Stan"] circle.shape'));
    await page.run(fire('pointermove', [stan[0] + 30, stan[1] + 40], '#graph'));
    await page.run(fire('pointerup', [stan[0] + 30, stan[1] + 40], '#graph'));
    const put = await page.run(centre('Stan'));
    assert.ok(Math.abs(put[0] - stan[0] - 30) < 3 && Math.abs(put[1] - stan[1] - 40) < 3, `Stan is where he was put (${stan} to ${put})`);
    assert.equal(await page.run(menu('true')), null, 'moving somebody opens no menu');
    assert.deepEqual(await stated(), ['Marvin isFriendOf Stan']);

    // The pencil on a person, pointed at: their card opens beside them; a click outside it closes it, and so does Close.
    await page.run(fire('pointerover', marvin, '#graph [data-edit-person="Kyle"]'));
    await page.until(town(`d.getElementById('person-pop')?.open && !!d.querySelector('#person-pop .person[data-id="Kyle"]')`), 'pointing at the pencil opens Kyle\'s card');
    assert.equal(await page.run(town(`getComputedStyle(d.getElementById('person-pop')).position`)), 'fixed', 'beside the graph, not a page-wide dialog');
    await page.run(fire('pointerdown', [3, 3], 'body'));
    assert.ok(await page.run(town(`!d.getElementById('person-pop').open`)), 'a click outside closes it');
    await page.run(fire('pointerover', marvin, '#graph [data-edit-person="Kyle"]'));
    await page.until(town(`d.getElementById('person-pop')?.open`), 'the card again');
    await page.run(town(`d.querySelector('#person-pop .pop-close button').click() || true`));
    assert.ok(await page.run(town(`!d.getElementById('person-pop').open`)), 'Close closes it');
    await page.run(fire('pointerdown', marvin, '#graph [data-edit-person="Kyle"]'));
    await page.until(town(`d.getElementById('person-pop')?.open && !!d.querySelector('#person-pop .person[data-id="Kyle"] form[data-add]')`), 'Kyle\'s card, with its State a fact form');
    await page.run(town(`(() => {
      const form = d.querySelector('#person-pop .person[data-id="Kyle"] form[data-add]');
      const select = form.querySelector('select');
      select.value = [...select.options].find((o) => o.textContent.trim() === 'is friend of').value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      form.querySelector('input[type="text"]').value = 'Shelly';
      form.querySelector('button[type="submit"]').click();
      return true;
    })()`));
    await page.until(town(`!!d.querySelector('#graph .edge[data-edge="Kyle|isFriendOf|Shelly"]') || d.getElementById('message').classList.contains('bad')`), 'the fact is in the picture, or the graph says why not');
    assert.equal(await page.run(town(`d.getElementById('message').classList.contains('bad') ? d.getElementById('message').textContent : ''`)), '', 'no error is shown in the graph');
    assert.ok(await page.run(town(`d.getElementById('person-pop').open && !!d.querySelector('#person-pop .person[data-id="Kyle"]')`)), 'and the card is still open, drawn again');
    assert.deepEqual(await stated(), ['Kyle isFriendOf Shelly', 'Marvin isFriendOf Stan']);
    await page.run(town(`d.getElementById('person-pop').close() || true`));

    // The bin takes a link away, and whoever it leaves unlinked waits under the picture again.
    await page.run(town(`(() => { const hit = d.querySelector('#graph .edge[data-edge="Kyle|isFriendOf|Shelly"] path.hit'); const b = hit.getBoundingClientRect(); hit.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 })); return true; })()`));
    await page.until(menu(`!!m.querySelector('[data-link-remove]')`), 'the menu of Kyle\'s friendship');
    await page.run(menu(`m.querySelector('[data-link-remove]').click() || true`));
    await page.until(town(`!d.querySelector('#graph .edge[data-edge="Kyle|isFriendOf|Shelly"]') && d.querySelector('#graph [data-node="Kyle"]').classList.contains('waiting')`), 'the link is gone and Kyle waits again');
    assert.deepEqual(await stated(), ['Marvin isFriendOf Stan']);
    assert.equal(await page.run(town(`d.getElementById('message').classList.contains('bad') ? d.getElementById('message').textContent : ''`)), '', 'no error is shown in the graph');
    // What somebody is, is a node of its own, as on her page: stated, or concluded by Domain and range (a dashed line).
    assert.equal(await page.run(town(`d.querySelectorAll('#graph .node.class-node').length`)), 0, 'nobody is anything yet');
    await app.api('POST', '/api/town-admin/tables/Statements/rows', { Graph: 'south-park', Subject: 'Stan', Property: 'attends', ObjectThing: 'SouthParkElementary', IsStated: true });
    await page.until(town(`!!d.querySelector('#graph .edge[data-edge="Stan|attends|SouthParkElementary"]')`), 'Stan attends the school');
    await page.run(town(`d.querySelector('#rules input[data-rule="DomainRangeIsOn"]').click() || true`));
    await page.until(town(`!!d.querySelector('#graph .node.class-node[data-node="class:Student"]') && !!d.querySelector('#graph .edge.con[data-s="Stan"][data-o="class:Student"]')`), 'Student is a node, and Stan is one by a dashed line');
    assert.ok(await page.run(town(`!d.querySelector('#graph .node.class-node .ring') && !d.querySelector('#graph .node.class-node [data-edit-person]')`)), 'a class has no ring and no pencil');
    // A rule pointed at overrides, for as long as it is pointed at, whoever is picked (Marvin is picked; the rule's
    // conclusions are full strength though they are not his); and What follows can be given more room.
    await page.run(town(`d.querySelector('#rules input[data-rule="SymmetricIsOn"]').click() || true`));
    await page.until(town(`!!d.querySelector('#graph .edge.con[data-rules="symmetric"]')`), 'a rule on, concluding');
    const marvinPick = await page.run(centre('SouthParkElementary'));
    await page.run(fire('pointerdown', marvinPick, '#graph [data-node="SouthParkElementary"] circle.shape'));
    await page.run(fire('pointerup', marvinPick, '#graph'));
    await page.until(town(`d.querySelector('#graph [data-node="SouthParkElementary"]').classList.contains('sel') && !!d.querySelector('#graph .node.near')`), 'the school picked: its neighbours are marked');
    const opacities = town(`(() => { const o = (q) => getComputedStyle(d.querySelector(q)).opacity; return [o('#graph .node.sel'), o('#graph .node.dim')]; })()`);
    const [pickedOpacity, dimOpacity] = await page.run(opacities);
    assert.ok(pickedOpacity === '1' && Number(dimOpacity) < 0.3, `the picked is full, the rest stepped back (${pickedOpacity}, ${dimOpacity})`);
    await page.run(town(`d.querySelector('#rules li[data-light^="rule:symmetric"]').dispatchEvent(new PointerEvent('pointerover', { bubbles: true })) || true`));
    await page.until(town(`d.getElementById('graph').classList.contains('lighting') && d.querySelectorAll('#graph .edge.dim.lit').length > 0 && [...d.querySelectorAll('#graph .edge.dim.lit')].every((e) => getComputedStyle(e).opacity === '1')`), 'a rule pointed at: what it concluded is full strength, though the pick had stepped it back');
    await page.run(town(`d.body.dispatchEvent(new PointerEvent('pointerover', { bubbles: true })) || true`));
    const width = () => page.run(town(`Math.round(d.querySelector('.town-main').getBoundingClientRect().width)`));
    const before = await width();
    assert.ok(before >= 200, `What follows starts wide enough for most of its lines (${before})`);
    const bar = await page.run(town(`(() => { const b = d.querySelector('.follows-bar').getBoundingClientRect(); return [b.x + b.width / 2, b.y + 40]; })()`));
    const barFire = (type, x) => page.run(town(`d.querySelector('.follows-bar').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: ${x}, clientY: ${bar[1]}, pointerId: 2, button: 0 })) || true`));
    await barFire('pointerdown', bar[0]);
    await barFire('pointermove', bar[0] - 100);
    await barFire('pointerup', bar[0] - 100);
    assert.ok(Math.abs((await width()) - (before + 100)) < 12, `What follows was dragged wider (${before} to ${await width()})`);
    // A click on the canvas lets go: the press and the release, as a mouse makes them. (Since 2026-12-13 a press on the canvas begins a box that
    // gathers whoever it holds, and the release is what ends it; this test pressed and never released, so the box was still open when Stan was
    // picked below, and his release closed the box instead of picking him.)
    await page.run(fire('pointerdown', [3, 3], '#graph'));
    await page.run(fire('pointerup', [3, 3], '#graph'));
    await page.until(town(`!d.querySelector('#graph .node.sel')`), 'the click on the canvas let the school go');
    await page.run(town(`d.querySelector('#rules input[data-rule="SymmetricIsOn"]').click() || true`));
    await page.until(town(`!d.querySelector('#graph .edge.con[data-rules="symmetric"]')`), 'the rule off again');
    // Every line of What follows says why on hover: the rule that concluded it and what the rulebook says that rule is
    // (the school is a School by the range of attends); What is defined says how, by the field that decides it.
    await page.until(town(`!!d.querySelector('#inferences li[data-light="fact:SouthParkElementary|isA|School"]')`), 'the school is a School');
    assert.match(await page.run(town(`d.querySelector('#inferences li[data-light="fact:SouthParkElementary|isA|School"]').title`)), /Domain and range.*the place attended is a School/);
    await page.run(town(`d.querySelector('#rules input[data-rule="SymmetricIsOn"]') && true`));
    // Whoever is picked shows their values beside them (an age is a value, not a link to somebody).
    await app.api('POST', '/api/town-admin/tables/Statements/rows', { Graph: 'south-park', Subject: 'Stan', Property: 'hasAge', ObjectValue: '10', IsStated: true });
    await page.until(town(`d.querySelector('#graph [data-node="Stan"] title').textContent.includes('10')`), 'Stan has an age');
    assert.equal(await page.run(town(`d.querySelector('#graph .node-values')`)), null, 'nobody is picked: no values are drawn');
    const stanNow = await page.run(centre('Stan'));
    await page.run(fire('pointerdown', stanNow, '#graph [data-node="Stan"] circle.shape'));
    await page.run(fire('pointerup', stanNow, '#graph'));
    await page.until(town(`d.querySelector('#graph .node-values[data-values-of="Stan"]')?.textContent.includes('10')`), 'picked, Stan shows his age beside him');
    await noError(page);
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-09: the versions page, opened from the line of stops, wore the previous app's header.
test('a page that is no stop and no tab (the versions, a file) stays in the app it was opened from, and is the line of stops when opened cold', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const { stops } = await app.api('GET', '/api/stops');
  const owl = stops.find((s) => s.StopId === 'owl');
  const here = `[document.getElementById('app-header').dataset.app, document.querySelectorAll('#steps.line .step').length, document.getElementById('back').getAttribute('href'), document.getElementById('back').textContent]`;
  const page = await openPage(`${BASE}/versions.html`);
  try {
    // Opened cold: the line of stops, where the app opens.
    await page.until(`document.getElementById('back')?.textContent && document.querySelector('#steps .step')`, 'the versions page');
    assert.deepEqual(await page.run(here), ['v2', stops.length, `/v2/?stop=${stops[0].StopId}`, `Back to ${stops[0].Label}`]);
    // From a stop, through the header's version: still the line of stops, and Back goes to that stop.
    await page.run(`location.href = '/v2/?stop=owl'`);
    await page.until(`document.body.dataset.stop === 'owl' && document.getElementById('version').textContent`, 'the OWL stop');
    await page.run(`document.querySelector('#more-menu a[href^="/versions.html"]').click()`);
    await page.until(`location.pathname === '/versions.html' && document.getElementById('back')?.textContent`, 'the versions, from the stop');
    assert.deepEqual(await page.run(here), ['v2', stops.length, '/v2/?stop=owl', `Back to ${owl.Label}`]);
    assert.equal(await page.run(`document.getElementById('to-v2')`), null);
    // From a tab of the previous app: the previous app's header, and Back goes to a tab.
    await page.run(`location.href = '/admin.html'`);
    await page.until(`document.querySelector('#steps a[data-step="1"]') && document.getElementById('version').textContent`, 'a tab of the previous app');
    await page.run(`document.getElementById('version').click()`);
    await page.until(`location.pathname === '/versions.html' && document.getElementById('back')?.textContent`, 'the versions, from the tab');
    assert.deepEqual(await page.run(`[document.getElementById('app-header').dataset.app, document.querySelectorAll('#steps.line .step').length, document.getElementById('back').getAttribute('href')]`), ['v1', 0, '/admin.html']);
    await noError(page);
  } finally { await page.close(); app.stop(); }
});

// 2026-12-10: on the versions page and the rulebook file page the line of stops drew as large white pills with a very
// large Discuss button: the header draws the line on every page of the app, and its looks were in a stylesheet only the
// stop page linked.
test('the line of stops looks the same on a page that is no stop (the versions, a file) as on a stop', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  // How the line is drawn: a stop that is not the one shown, and the chat button's picture.
  const looks = `(() => { const step = document.querySelector('#steps.line a.step'), icon = document.querySelector('#steps.line .chat-open svg');
    if (!step || !icon) return null;
    const s = getComputedStyle(step), i = getComputedStyle(icon);
    return { minHeight: s.minHeight, background: s.backgroundColor, color: s.color, iconWidth: i.width, iconHeight: i.height }; })()`;
  const page = await openPage(`${BASE}/v2/?stop=owl`);
  try {
    await page.until(`document.body.dataset.stop === 'owl' && ${looks}`, 'the OWL stop');
    const onAStop = await page.run(looks);
    assert.equal(onAStop.iconWidth, '16px', 'on a stop the chat button is a small picture');
    for (const other of ['/versions.html', '/file.html?form=sdlaf']) {
      await page.run(`location.href = '${other}'`);
      await page.until(`location.pathname === '${other.split('?')[0]}' && document.getElementById('back')?.textContent && ${looks} && getComputedStyle(document.querySelector('#steps.line .chat-open svg')).width === '16px'`, `${other} wearing the line of stops as a stop does`);
      assert.deepEqual(await page.run(looks), onAStop, `${other}: the line of stops is drawn as on a stop`);
    }
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-09: the table editors inside a stop spent inches on paragraphs and a wide list before the rows.
test('a table editor inside a stop gives the rows the room: one line of tools, a bin at the end of each row, the key column and the list of tables shown or put away, and kept', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=ontology`);
  const left = (expression) => inFrame('stop-editor', expression);
  const shown = (q) => left(`!!d.querySelector('${q}') && getComputedStyle(d.querySelector('${q}')).display !== 'none'`);
  try {
    await page.size(1400, 800);
    await page.until(left(`!!d.querySelector('#grid tbody tr') && !!d.querySelector('.editor-switches') && !!d.getElementById('table-name').title`), 'the ontology form, in the stop, with its switches');
    assert.deepEqual(await page.run(left(`[getComputedStyle(d.querySelector('.page-intro')).display, getComputedStyle(d.getElementById('table-description')).display, d.getElementById('table-name').title === d.getElementById('table-description').textContent]`)), ['none', 'none', true], 'no paragraphs over the rows: what the table is, is on its name\'s hover');
    assert.ok(await page.run(left(`d.querySelector('#grid tbody tr').getBoundingClientRect().top < 200`)), 'the first row is near the top of the page');
    // The bin ends the row and says what it does; the key column is put away until asked for.
    assert.ok(await page.run(left(`(() => { const row = d.querySelector('#grid tbody tr'), bin = row.querySelector('button.bin[data-delete]'); return row.lastElementChild.contains(bin) && !!bin.querySelector('svg') && bin.title.length > 3; })()`)), 'a bin at the end of each row');
    const key = await page.run(left(`d.querySelector('#grid thead th').firstChild.textContent`));
    assert.equal(await page.run(shown('#grid thead th')), false, `the key column (${key}) is not shown`);
    assert.equal(await page.run(left(`d.querySelector('[data-switch="show-id"]').title`)), key, 'its switch is named by the key field');
    await page.run(left(`d.querySelector('[data-switch="show-id"]').click() || true`));
    assert.equal(await page.run(shown('#grid thead th')), true, 'asked for, it shows');
    await page.run(left(`d.querySelector('[data-switch="show-id"]').click() || true`));
    await page.run(left(`d.getElementById('add-row').click() || true`));
    assert.equal(await page.run(shown('#grid thead th')), true, 'and it shows while a row is being added');
    // Whoever the town's graph picks filters the facts to them (their subject); the canvas takes the filter off.
    await page.run(left(`d.querySelector('#new-row')?.remove() || true`));
    const rowsNow = left(`d.querySelectorAll('#grid tbody tr').length`);
    const all = await page.run(rowsNow);
    await page.run(`document.getElementById('stop-editor').contentWindow.postMessage({ type: 'erb-select', id: 'Randy', label: 'Randy' }, location.origin) || true`);
    await page.until(left(`d.querySelector('select[data-facet="Subject"]').value === 'Randy'`), 'the Subject filter is Randy');
    const randys = await page.run(rowsNow);
    assert.ok(randys > 0 && randys < all && await page.run(left(`[...d.querySelectorAll('#grid tbody tr select[data-field="Subject"]')].every((s) => s.value === 'Randy')`)), `only Randy's facts (${randys} of ${all})`);
    await page.run(`document.getElementById('stop-editor').contentWindow.postMessage({ type: 'erb-select', id: null, label: null }, location.origin) || true`);
    await page.until(left(`d.querySelector('select[data-facet="Subject"]').value === '' && d.querySelectorAll('#grid tbody tr').length === ${all}`), 'the canvas clicked: every fact again');
    // The list of tables is put away, and stays away on the next table editor.
    assert.equal(await page.run(shown('#tables')), true);
    await page.run(left(`d.querySelector('[data-switch="hide-nav"]').click() || true`));
    assert.equal(await page.run(shown('#tables')), false, 'the list of tables is put away');
    await page.run(`location.href = '/v2/?stop=concepts'`);
    await page.until(`document.body.dataset.stop === 'concepts'`, 'the concept form\'s stop');
    await page.until(left(`!!d.querySelector('#grid tbody tr') && !!d.querySelector('.editor-switches')`), 'the concept form, in the stop');
    assert.equal(await page.run(shown('#tables')), false, 'still put away');
    assert.equal(await page.run(shown('#about')), false, 'what the table is (its card) is closed until asked for');
    await page.run(left(`d.querySelector('[data-switch="show-about"]').click() || true`));
    assert.equal(await page.run(shown('#about')), true);
    // The page on its own (the previous app's tab) is as it was: words, and Delete leading the row.
    const tab = await openPage(`${BASE}/admin.html`);
    try {
      await tab.until(`!!document.querySelector('#grid tbody tr')`, 'the ontology form as a tab');
      assert.ok(await tab.run(`!document.querySelector('.editor-switches') && document.querySelector('#grid tbody tr').firstElementChild.querySelector('[data-delete]').textContent.length > 3`));
    } finally { await tab.close(); }
    await noError(page);
  } finally { await page.close(); app.stop(); }
});

test('the two sides of a stop are resized by the bar, either can have the whole page, and each stop keeps its own; the Graph stop opens on her page alone', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=owl`);
  const widths = `(() => { const w = (id) => Math.round(document.getElementById(id).getBoundingClientRect().width); return [w('stop-left'), w('stop-right'), Math.round(document.querySelector('.stop-page').getBoundingClientRect().width)]; })()`;
  const display = (id) => page.run(`getComputedStyle(document.getElementById('${id}')).display`);
  const fire = (type, x) => page.run(`document.getElementById('splitter').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: ${x}, clientY: 300, pointerId: 1, button: 0 })) || true`);
  const arrive = async (stop) => { await page.run(`location.href = '/v2/?stop=${stop}'`); await page.until(`document.body.dataset.stop === '${stop}' && document.getElementById('splitter').title`, `the ${stop} stop`); };
  try {
    await page.size(1400, 800);
    await page.until(`document.getElementById('splitter').title && document.querySelector('.max[data-max="left"]').title`, 'the bar between the sides and the two buttons, each saying what it does');
    const [left, right, all] = await page.run(widths);
    assert.ok(left > right && right > 200, `both sides are there (${left}, ${right})`);
    // The bar dragged to 40% of the page.
    await fire('pointerdown', left);
    assert.equal(await page.run(`getComputedStyle(document.getElementById('stop-editor')).pointerEvents`), 'none', 'while it is dragged the frames do not take the pointer');
    await fire('pointermove', Math.round(all * 0.4));
    await fire('pointerup', Math.round(all * 0.4));
    const [l2, r2] = await page.run(widths);
    assert.ok(Math.abs(l2 - all * 0.4) < 12 && r2 > l2, `the left side is 40% of the page now (${l2} of ${all})`);
    assert.equal(await page.run(`getComputedStyle(document.getElementById('stop-editor')).pointerEvents`), 'auto');
    // Another stop is its own: it was never shared out, so it has the room a stop starts with.
    await arrive('linkml');
    assert.ok((await page.run(widths))[0] > l2 + 100, 'the next stop does not take the bar of the one before');
    // The town's graph given the whole page; that is kept for this stop only, and the same button gives both sides back.
    await page.run(`document.querySelector('.max[data-max="right"]').click()`);
    assert.deepEqual(await page.run(`[getComputedStyle(document.getElementById('stop-left')).display, document.querySelector('.max[data-max="right"]').getAttribute('aria-pressed')]`), ['none', 'true']);
    assert.ok((await page.run(widths))[1] >= all - 2, 'the graph has the whole page');
    await arrive('owl');
    assert.notEqual(await display('stop-left'), 'none', 'the first stop was not given to the graph');
    assert.ok(Math.abs((await page.run(widths))[0] - l2) < 3, 'and it kept where its bar was put');
    await arrive('linkml');
    assert.equal(await display('stop-left'), 'none', 'the second stop still gives the graph the whole page');
    await page.run(`document.querySelector('.max[data-max="right"]').click()`);
    assert.notEqual(await display('stop-left'), 'none', 'both sides again');
    await page.run(`document.querySelector('.max[data-max="left"]').click()`);
    assert.equal(await display('stop-right'), 'none', 'the left side can have the whole page too');
    // The Graph stop is her page, so the town's graph beside it would show the town twice: it opens on the left alone.
    await arrive('graph');
    assert.equal(await display('stop-right'), 'none', 'her page has the whole page the first time');
    assert.notEqual(await display('stop-left'), 'none');
    await page.run(`document.querySelector('.max[data-max="left"]').click()`);
    assert.notEqual(await display('stop-right'), 'none', 'the town beside it can be had back');
    await arrive('owl');
    await arrive('graph');
    assert.notEqual(await display('stop-right'), 'none', 'and the stop remembers it, in place of what it opened with');
    await noError(page);
  } finally { await page.close(); app.stop(); }
});

test('a text typed on a stop goes where the caret is, the colours stay under it, and nothing reads the text again over what is typed', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/stop-owl.html?frame=editor`);
  // What the sheet of colours shows at a point: the line, and the character under it.
  const under = (x, y) => `(() => { const lines = [...document.querySelectorAll('.code-sheet .ln')]; const i = lines.findIndex((l) => { const r = l.getBoundingClientRect(); return r.top <= ${y} && r.bottom > ${y}; });
    const w = document.createTreeWalker(lines[i], NodeFilter.SHOW_TEXT); let n, col = 0, hit = -1;
    while ((n = w.nextNode())) for (let k = 0; k < n.length; k++, col++) { const r = document.createRange(); r.setStart(n, k); r.setEnd(n, k + 1); const b = r.getBoundingClientRect(); if (hit < 0 && b.left <= ${x} && b.right > ${x}) hit = col; }
    return [i, hit]; })()`;
  const typedAt = `(() => { const v = document.getElementById('owl-text').value; const k = v.indexOf('ZZ'); const before = v.slice(0, k).split('\\n'); return [before.length - 1, before.at(-1).length]; })()`;
  try {
    await page.size(900, 700);
    await page.until(`document.getElementById('owl-text').value.length > 100`, 'the Turtle');
    // At the top, scrolled down, and scrolled across: a click and what is typed land on the character the colours show there.
    for (const [top, left] of [[0, 0], [1500, 120]]) {
      await page.run(`(() => { const a = document.getElementById('owl-text'); a.value = a.value.replace(/ZZ/g, ''); a.scrollTop = ${top}; a.scrollLeft = ${left}; a.dispatchEvent(new Event('scroll')); a.dispatchEvent(new Event('input')); })()`);
      await new Promise((r) => setTimeout(r, 300));
      const [line, col] = await page.run(under(400, 300));
      await page.click(400, 300);
      // The engine is picked in the header of the stop's page, and this one reads its text again before the first key is pressed.
      await page.run(`window.dispatchEvent(new MessageEvent('message', { data: { type: 'erb-engine', engine: '${top ? 'typescript' : 'postgres'}' }, origin: location.origin }))`);
      await new Promise((r) => setTimeout(r, 1500));
      await page.type('ZZ');
      const [l, c] = await page.run(typedAt);
      assert.equal(l, line, `typed on the line the colours show at ${top},${left}`);
      assert.ok(Math.abs(c - col) <= 1, `typed at the character the colours show (${c} for ${col}) at ${top},${left}`);
    }
    // The page's own looks at how things stand (every few seconds) leave what is typed, and where the caret is, alone.
    const before = await page.run(`[document.getElementById('owl-text').value, document.getElementById('owl-text').selectionStart]`);
    await new Promise((r) => setTimeout(r, 7000));
    assert.deepEqual(await page.run(`[document.getElementById('owl-text').value, document.getElementById('owl-text').selectionStart]`), before, 'the text and the caret stay');
  } finally { await page.close(); app.stop(); }
});

test('the Excel stop has the download and a drop box on its own page, the footer has the buttons, and More does not offer Excel or OWL again', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=excel`);
  const hidden = (id) => `(!document.getElementById('${id}') || getComputedStyle(document.getElementById('${id}')).display === 'none')`;   // the model's header has no OWL group at all
  try {
    await page.size(1400, 800);
    await page.until(inFrame('stop-editor', `d.getElementById('file-download')?.textContent && d.getElementById('drop')?.textContent`), 'the download and the drop box, in words');
    await page.until(`document.querySelectorAll('#stop-files [data-file]').length === 2`, 'the two buttons under the stop');
    assert.deepEqual(await page.run(`[${hidden('export')}, ${hidden('import-label')}, ${hidden('owl-menu')}]`), [true, true, true], 'More offers no Excel and no OWL: the stop has them');
    assert.equal(await page.run(`getComputedStyle(document.getElementById('linkml-menu')).display !== 'none'`), true, 'the rest of More is as it was');
    await page.run(`location.href = '/v2/?stop=owl'`);
    await page.until(`document.body.dataset.stop === 'owl' && document.getElementById('owl-menu')`, 'the OWL stop');
    assert.equal(await page.run(hidden('owl-menu')), true, 'and More offers no OWL on the OWL stop either');
    await page.run(`location.href = '/v2/?stop=excel'`);
    await page.until(inFrame('stop-editor', `d.getElementById('file-download')?.textContent`), 'the Excel stop again');
    // A file dropped on the box is handed to the one import: the header's own control sees it as a chosen file.
    assert.equal(await page.run(`(() => { const d = document.getElementById('stop-editor').contentDocument; window.handed = []; d.getElementById('import').addEventListener('change', (e) => window.handed.push(e.target.files[0]?.name)); const handed = new DataTransfer(); handed.items.add(new File(['not a workbook'], 'town.xlsx')); d.getElementById('drop').dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: handed })); return true; })()`), true);
    assert.deepEqual(await page.run(`window.handed`), ['town.xlsx'], 'the dropped file reached the import');
    // The stop's own download is the header's export: pressing it starts the job (its button is busy while it runs).
    await page.run(`document.getElementById('stop-editor').contentDocument.getElementById('file-download').click()`);
    await page.until(inFrame('stop-editor', `d.getElementById('message').textContent !== '' || d.getElementById('export').disabled`), 'the export job started');
  } finally { await page.close(); app.stop(); }
});

test('every grid keeps its first column in view when scrolled sideways, and remembers its table and where it was scrolled', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`${BASE}/v2/?stop=postgres`);
  const left = (expression) => inFrame('stop-editor', expression);
  const pinned = (cell) => `(() => { const w = d.querySelector('.gridwrap'), c = w.querySelector('${cell}'); return [Math.round(c.getBoundingClientRect().left - w.getBoundingClientRect().left), Math.round(w.scrollLeft), w.scrollWidth > w.clientWidth + 100]; })()`;
  try {
    await page.size(1400, 800);
    await page.until(left(`d.querySelector('#model-index [data-show-table="Individuals"]')`), 'the list of the model\'s tables');
    await page.run(left(`d.querySelector('#model-index [data-show-table="Individuals"]').click()`));
    await page.until(left(`d.querySelector('.gridwrap[data-scroll-key="town:Individuals"] tbody tr')`), 'the Individuals table');
    const [at0, , wide] = await page.run(left(pinned('tbody tr:first-child td:first-child')));
    assert.equal(wide, true, 'the table is wider than the window: it scrolls sideways');
    // Scrolled across, the first cell (Stan, Marvin...) is still where it was.
    await page.run(left(`(() => { const w = d.querySelector('.gridwrap'); w.scrollLeft = 600; w.scrollTop = 20; return true; })()`));
    await new Promise((r) => setTimeout(r, 400));
    const [at, scrolled] = await page.run(left(pinned('tbody tr:first-child td:first-child')));
    assert.ok(scrolled >= 500, `it was scrolled (${scrolled})`);
    assert.ok(Math.abs(at - at0) <= 2, `the first column stays where it was (${at0} then ${at})`);
    assert.ok(Math.abs((await page.run(left(`Math.round(d.querySelector('.gridwrap thead th:first-child').getBoundingClientRect().left - d.querySelector('.gridwrap').getBoundingClientRect().left)`))) - at0) <= 2, 'and so does its heading');
    // F5: the same table, scrolled to the same place.
    const where = await page.run(left(`[Math.round(d.querySelector('.gridwrap').scrollLeft), Math.round(d.querySelector('.gridwrap').scrollTop)]`));   // (a table of seven rows has no room to scroll down)
    await new Promise((r) => setTimeout(r, 300));
    await page.run(`location.reload(); true`);
    await page.until(left(`d.querySelector('.gridwrap[data-scroll-key="town:Individuals"] tbody tr')`), 'the same table again');
    await page.until(left(`d.querySelector('.gridwrap').scrollLeft > 500`), 'the scroll put back');
    assert.deepEqual(await page.run(left(`[Math.round(d.querySelector('.gridwrap').scrollLeft), Math.round(d.querySelector('.gridwrap').scrollTop)]`)), where);
    // Another table has a place of its own.
    await page.run(left(`d.querySelector('#model-index [data-show-table="Parenthoods"]').click()`));
    await page.until(left(`d.querySelector('.gridwrap[data-scroll-key="town:Parenthoods"]')`), 'another table');
    assert.equal(await page.run(left(`Math.round(d.querySelector('.gridwrap').scrollLeft)`)), 0, 'which was not scrolled');
    // The ontology form's grid (its key column is hidden inside a stop: the next one is pinned) and the concept form's.
    await page.run(`location.href = '/v2/?stop=ontology'`);
    await page.until(left(`d.querySelector('#grid tbody tr td')`), 'the ontology form\'s grid');
    await page.run(left(`(d.documentElement.classList.add('show-id'), true)`));
    assert.equal(await page.run(left(`getComputedStyle(d.querySelector('#grid tbody td.pin')).position`)), 'sticky', 'with its key column shown, the key is pinned');
    await page.run(left(`(d.documentElement.classList.remove('show-id'), true)`));
    assert.equal(await page.run(left(`getComputedStyle(d.querySelector('#grid tbody td.pin-next')).position`)), 'sticky', 'with it hidden, the next column is');
    await page.run(`location.href = '/v2/?stop=concepts'`);
    await page.until(left(`d.querySelector('#grid tbody td.pin-next')`), 'the concept form\'s grid');
    assert.equal(await page.run(left(`getComputedStyle(d.querySelector('#grid tbody td.pin-next')).position`)), 'sticky');
  } finally { await page.close(); app.stop(); }
});

test('the Postgres stop: the whole model as a database tool shows it, one table at a time, without the candidate rows nothing uses', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  await app.api('POST', '/api/rules/chain/switch', { on: false });      // (every rule is on in version 1)
  const page = await openPage(`${BASE}/v2/?stop=postgres`);
  const left = (expression) => inFrame('stop-editor', expression);
  const show = (name) => page.run(left(`d.querySelector('#model-index [data-show-table="${name}"]').click() || true`));
  try {
    await page.until(left(`d.querySelectorAll('#model-index [data-show-table]').length > 5 && !!d.querySelector('#model table.rows')`), 'the list of tables, and one table in view');
    assert.equal(await page.run(left(`getComputedStyle(d.getElementById('tabs')).display`)), 'none', 'the whole model is the content: no tabs');
    assert.equal(await page.run(left(`d.querySelectorAll('#model table.rows').length`)), 1, 'one table at a time');
    assert.ok(await page.run(left(`d.querySelector('[data-only-used]').checked`)), 'only the rows in use, to begin with');
    // A table of candidate rows: only the ones a fact uses are listed, and the page says how many are left out.
    await show('Grandparenthoods');
    await page.until(left(`d.querySelector('#model table.rows').dataset.table === 'Grandparenthoods'`), 'the grandparenthoods');
    const all = (await app.api('GET', '/api/sdlaf')).tables.Grandparenthoods.rows.length;
    assert.ok(all > 0);
    assert.equal(await page.run(left(`d.querySelectorAll('#model table.rows tbody tr[data-key]').length`)), 0, 'no rule is on, so no candidate grandparenthood is in use');
    assert.match(await page.run(left(`d.querySelector('#model .table-count').textContent`)), new RegExp(`${all} candidate rows`));
    await page.run(left(`d.querySelector('[data-only-used]').click() || true`));
    await page.until(left(`d.querySelectorAll('#model table.rows tbody tr[data-key]').length === ${all}`), 'with the filter off, every candidate row');
    await page.run(left(`d.querySelector('[data-only-used]').click() || true`));
    // A row edited on the left is on the graph at once: the chain rule, switched on in the Reasoning table.
    await page.run(inFrame('stop-town', `d.querySelector('#rules input[data-rule="ChainIsOn"]').click() || true`));
    await page.until(left(`d.querySelector('#model table.rows').dataset.table === 'Grandparenthoods' && d.querySelectorAll('#model table.rows tbody tr[data-key]').length === 2`), 'the two grandparenthoods the chain rule concludes are now in use, and listed');
    // A stored table: a row typed in on the left is a link on the graph.
    await show('Friendships');
    await page.until(left(`d.querySelector('#model table.rows').dataset.table === 'Friendships' && !!d.querySelector('#model tr.new [data-new-cell="FriendA"]')`), 'the friendships, with a row to fill in');
    await page.run(left(`(() => { const tr = d.querySelector('#model tr.new'); tr.querySelector('[data-new-cell="FriendshipId"]').value = 'Kyle|isFriendOf|Shelly'; tr.querySelector('[data-new-cell="FriendA"]').value = 'Kyle'; tr.querySelector('[data-new-cell="FriendB"]').value = 'Shelly'; tr.querySelector('[data-insert]').click(); return true; })()`));
    await page.until(inFrame('stop-town', `!!d.querySelector('#graph .edge[data-edge="Kyle|isFriendOf|Shelly"]')`), 'the graph beside it draws the new friendship');
    assert.equal(await page.run(left(`d.getElementById('message').classList.contains('bad') ? d.getElementById('message').textContent : ''`)), '', 'no error is shown');
    await page.until(left(`d.querySelectorAll('#model table.rows tbody tr[data-key]').length === 2`), 'and the table lists it');
  } finally { await page.close(); app.stop(); }
});
