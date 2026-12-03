// The town page itself (app/public/sdlaf.js) in a real browser: what a person does with the
// mouse on the third view, and that her page shows it.
//
// Run: node --test testing/app/town-page.test.mjs
// Nothing here writes the project's rulebooks or databases: the app runs on temporary copies,
// and every request names the TypeScript engine. The rulebooks are the ones the repo commits;
// SOUTHPARK_SDLAF names another copy of the model's (the file being worked on, before it is committed).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const HUB = committedHub();   // the rulebook as the repo commits it, never the project's own file
function copyOfHub() {
  const dir = tempDir('southpark-town-page-');
  const file = path.join(dir, path.basename(HUB));
  fs.copyFileSync(HUB, file);
  // The app copies the committed model beside the hub by itself; one named by SOUTHPARK_SDLAF is put there first.
  if (process.env.SOUTHPARK_SDLAF) fs.copyFileSync(path.resolve(process.env.SOUTHPARK_SDLAF), path.join(dir, path.basename(process.env.SOUTHPARK_SDLAF)));
  return file;
}
const PORT = 43280;
const env = () => ({ RULEBOOK_PATH: copyOfHub(), SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' });
const noError = async (page) => assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');

test('the town: tick a rule, state a fact from a card, and her page shows both', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 7`, 'a card for each of the seven individuals');
    assert.equal(await page.run(`document.querySelectorAll('#graph image').length`), 7, 'and a portrait for each in the graph');
    assert.equal(await page.run(`document.querySelectorAll('#inferences li[data-light]').length`), 0, 'her page starts with every rule off: nothing is concluded');
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"] .long').textContent`), (await app.api('GET', '/api/page')).texts['step-4']);

    // Her Inverse rule, ticked here.
    await page.run(`document.querySelector('#rules input[data-rule="InverseIsOn"]').click()`);
    await page.until(`document.querySelectorAll('#inferences li[data-light]').length === 3`, 'the three child links the Inverse rule concludes');
    await noError(page);
    assert.ok((await app.api('GET', '/api/page')).rules.find((r) => r.rule_id === 'inverse').is_enabled, 'her page has the rule ticked');

    // A fact stated from Kyle's card, about someone the town has not met.
    await page.run(`(() => {
      const form = document.querySelector('.person[data-id="Kyle"] form[data-add]');
      const select = form.querySelector('select');
      select.value = [...select.options].find((o) => o.textContent.trim() === 'is parent of').value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      const input = form.querySelector('input[type="text"], input[type="number"]');
      input.value = 'Ike';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      form.requestSubmit();
    })()`);
    await page.until(`!!document.querySelector('.person[data-id="Ike"]')`, 'a card for Ike');
    await noError(page);
    const herPage = await app.api('GET', '/api/page');
    assert.ok(herPage.facts.some((f) => f.statement_id === 'Kyle|isParentOf|Ike' && f.is_in_effect), 'her fact list states it');
    assert.ok(herPage.edges.some((e) => e.statement_id === 'Ike|isChildOf|Kyle' && e.is_conclusion), 'and her graph draws what the Inverse rule concludes from it');
    assert.equal(await page.run(`document.querySelectorAll('#inferences li[data-light]').length`), 4);
  } finally {
    app.stop();
    await page.close();
  }
});

// The two rules this rebuild added (2026-12-01): listed apart from her five, and what they conclude is on the
// cards, in the list of what follows, on the Relationships tab and on her page.
test('the town: the two added rules stand apart from her five, and the ancestors they conclude show here and on her page', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  const concluded = `document.querySelectorAll('#inferences li[data-light]').length`;
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 7`);
    // Her five switches, a line saying whose the next ones are, then the two.
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#rules > li')].map((li) => li.querySelector('input')?.dataset.rule ?? li.textContent.trim())`),
      ['InverseIsOn', 'SymmetricIsOn', 'ChainIsOn', 'DomainRangeIsOn', 'DisjointIsOn', 'Two more rules, added by this rebuild', 'SubpropertyIsOn', 'TransitiveIsOn']);

    await page.run(`document.querySelector('#rules input[data-rule="SubpropertyIsOn"]').click()`);
    await page.until(`${concluded} === 3`, 'a parent is an ancestor: three');
    await page.run(`document.querySelector('#rules input[data-rule="TransitiveIsOn"]').click()`);
    await page.until(`${concluded} === 5`, 'and Marvin is an ancestor of his two grandchildren');
    await noError(page);
    // Each conclusion names the rule that answers for it.
    const by = await page.run(`Object.fromEntries([...document.querySelectorAll('#inferences li[data-light]')].map((li) => [li.dataset.light.slice(5), li.querySelector('.by').textContent]))`);
    assert.equal(by['Marvin|isAncestorOf|Randy'], 'Subproperty');
    assert.equal(by['Marvin|isAncestorOf|Stan'], 'Transitive');
    // Marvin's card counts them, and her page has both rules ticked and draws the ancestor.
    const tiles = await page.run(`Object.fromEntries([...document.querySelectorAll('.person[data-id="Marvin"] .tiles > div')].map((d) => [d.querySelector('dt').textContent, parseInt(d.querySelector('dd').textContent, 10)]))`);   // the explainer adds its own mark beside the number
    assert.equal(tiles.Descendants, 3);
    const herPage = await app.api('GET', '/api/page');
    // The town switches the two it has a switch for; Subclass (added 2026-12-02) stays off: the town says a class
    // hierarchy in ERBFields, not as one of her rule switches.
    assert.deepEqual(herPage.addedRules.map((r) => [r.rule_id, r.is_enabled]), [['subproperty', true], ['transitive', true], ['subclass', false]]);
    assert.ok(herPage.edges.some((e) => e.statement_id === 'Marvin|isAncestorOf|Stan' && e.is_conclusion), 'her graph draws the ancestor');

    // An ancestor stated outright from Kyle's card: it is her fact, and the Transitive rule carries it down the line.
    await page.run(`(() => {
      const form = document.querySelector('.person[data-id="Kyle"] form[data-add]');
      const select = form.querySelector('select');
      select.value = [...select.options].find((o) => o.textContent.trim() === 'is ancestor of').value;
      const input = form.querySelector('input[type="text"]');
      input.value = 'Marvin';
      form.requestSubmit();
    })()`);
    await page.until(`${concluded} === 8`, 'Kyle is an ancestor of Randy, Stan and Shelly too');
    await noError(page);
    const stated = (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(stated.includes('Kyle|isAncestorOf|Marvin'), 'her fact list states it');
    // Relationships: of the 42 pairs there could be, the nine that say something, and no more.
    await page.run(`document.querySelector('#tabs [data-tab="relationships"]').click()`);
    const listed = await page.run(`[...document.querySelectorAll('#relationships section.rel')].find((s) => s.querySelector('h3').textContent === 'Ancestries')?.querySelectorAll('.linkrow').length`);
    assert.equal(listed, 9);
    // The whole model: the 210 candidate paths are folded until they are opened.
    await page.run(`document.querySelector('#tabs [data-tab="model"]').click()`);
    assert.equal(await page.run(`document.querySelectorAll('table[data-table="AncestryPaths"] tbody tr').length`), 0);
    await page.run(`document.querySelector('details[data-grid="AncestryPaths"] summary').click()`);
    await page.until(`document.querySelectorAll('table[data-table="AncestryPaths"] tbody tr').length === 210`, 'the candidate paths, once opened');
    await noError(page);
  } finally {
    app.stop();
    await page.close();
  }
});

// Found while the page was being built (2026-11-28): choosing an engine that then failed left the
// page on that engine, so every later click failed too.
test('the town: an engine that fails is said, and the page stays on the one that works', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 7`);
    await page.run(`(() => {
      const real = window.fetch;
      window.fetch = (url, options) => (options?.headers?.['X-ERB-Backend'] === 'owl'
        ? Promise.resolve(new Response(JSON.stringify({ error: 'the engine fell over' }), { status: 400, headers: { 'content-type': 'application/json' } }))
        : real(url, options));
      const owl = document.querySelector('#engines [data-engine="owl"]');
      owl.disabled = false;
      owl.click();
    })()`);
    await page.until(`document.getElementById('message').textContent.includes('the engine fell over')`, 'what the engine said');
    assert.equal(await page.run(`document.querySelector('#engines [aria-pressed="true"]').dataset.engine`), 'typescript');
    // The next click works: it is still asked of the engine that answers.
    await page.run(`document.querySelector('#rules input[data-rule="ChainIsOn"]').click()`);
    await page.until(`document.querySelectorAll('#inferences li[data-light]').length === 2`, 'the two grandparents the Property chain rule concludes');
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-11-28: "I added favoriteColor as an attribute of person - but it doesn't show up on the
// 'everything we know' popup - or on their card. It seems like both of these facts should be showing
// up on the town model too." A property added in her ontology (here as the concept form adds a
// column) has no column in the model, so the model carries it as a row of its own, and the values
// stated with it as other facts: the card and Everything known show both, and a value stated on a
// card goes to her ontology.
test('the town: a property added in her ontology, and a value stated with it, show on the card and in Everything known', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  await app.api('POST', '/api/concepts/edit', [
    { op: 'addColumn', table: 'Person', name: 'favoriteColor', label: 'favorite color', datatype: 'string' },
    { op: 'patch', table: 'Person', key: 'Stan', values: { favoriteColor: 'Blue' } }]);
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  const lineOf = (who) => `[...document.querySelectorAll('.person[data-id="${who}"] .facts li')].find((li) => li.querySelector('.wording').textContent === 'favorite color')`;
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 7`);
    await noError(page);
    assert.equal(await page.run(`${lineOf('Stan')}?.querySelector('.chip').textContent.replace('×', '')`), 'Blue', 'Stan\'s card says his favorite color');
    assert.ok(await page.run(`!!${lineOf('Kyle')}?.querySelector('input[data-other="favoriteColor"]')`), 'and Kyle\'s card has a box to state his');
    await page.run(`document.querySelector('.person[data-id="Stan"] [data-details]').click()`);
    assert.match(await page.run(`document.getElementById('detail').textContent`), /favorite color\s*Blue/, 'Everything known lists it');
    await page.run(`document.getElementById('detail').close()`);
    // State Kyle's on his card: it is her fact.
    await page.run(`(() => { const box = ${lineOf('Kyle')}.querySelector('input'); box.value = 'Green'; box.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await page.until(`${lineOf('Kyle')}?.querySelector('.chip')?.textContent.startsWith('Green')`, 'Kyle\'s color, stated');
    await noError(page);
    const facts = (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(facts.includes('Kyle|favoriteColor|Green') && facts.includes('Stan|favoriteColor|Blue'), 'her page has both');
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-12-03: "Stan shows 2 friends, but only lists 1 of them ... the count and the UI need to go together.
// Stan doesn't have 2 friends if symmetry is not turned on - he only has 1." A card's count of a link is the number
// of those links its card lists: the facts that hold from this individual's side, stated or concluded by a rule that
// is on. (A friendship stated by the other person, or a parenthood read from the child's end, is not one of them
// until the Symmetric or the Inverse rule concludes it.) Held on every card, with each rule off and then on.
test('the town: a card counts exactly the links it lists, with each rule off and on', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  // Each count on a card, and the line of the card it counts.
  const LINES = { FriendCount: 'is friend of', SpouseCount: 'is spouse of', ChildCount: 'is parent of', ParentCount: 'is child of',
    SchoolCount: 'attends', GrandchildCount: 'is grandparent of', DescendantCount: 'is ancestor of' };
  const mismatches = () => page.run(`(() => {
    const LINES = ${JSON.stringify(LINES)}, out = [];
    for (const card of document.querySelectorAll('#cards .person')) {
      const tiles = {};
      for (const dd of card.querySelectorAll('dl.tiles dd')) {
        const cell = dd.querySelector('[data-er-dag]');   // the number, then the explainer's badge
        tiles[cell.dataset.erDag.split('.')[1]] = parseInt(cell.firstChild.textContent, 10);
      }
      for (const [field, wording] of Object.entries(LINES)) {
        const li = [...card.querySelectorAll('.facts li')].find((x) => x.querySelector('.wording')?.textContent === wording);
        const listed = li ? li.querySelectorAll('.chip').length : 0;
        const counted = tiles[field] ?? 0;
        if (listed !== counted) out.push(card.dataset.id + ': ' + field + ' says ' + counted + ', the card lists ' + listed + ' under "' + wording + '"');
      }
    }
    return out;
  })()`);
  const concluded = `document.querySelectorAll('#inferences li[data-light]').length`;
  const tick = async (rule) => {
    const before = await page.run(concluded);
    await page.run(`document.querySelector('#rules input[data-rule="${rule}"]').click()`);
    await page.until(`${concluded} !== ${before}`, `${rule} concludes something`);
    await noError(page);
  };
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 7`);
    assert.deepEqual(await mismatches(), [], 'every rule off');
    for (const rule of ['SymmetricIsOn', 'InverseIsOn', 'ChainIsOn', 'SubpropertyIsOn', 'TransitiveIsOn']) {
      await tick(rule);
      assert.deepEqual(await mismatches(), [], `after ${rule}`);
    }
  } finally {
    app.stop();
    await page.close();
  }
});
