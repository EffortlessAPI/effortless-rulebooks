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
import { PROJECT, herOpening, startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const HUB = townHub();   // the tests' own town over the committed build (lib.mjs townHub), never the project's own file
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
  await herOpening(app.api);   // her ten facts and every rule off: what this test's counts are of (the tests' town opens with every rule on)
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8`, 'a card for each of the eight individuals');
    assert.equal(await page.run(`document.querySelectorAll('#graph image').length`), 8, 'and a portrait for each in the graph');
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

// Hovering a rule lights what it concluded everywhere on the page, not only in the tree (owner, 2026-12-04: "hover over
// each rule and it can highlight those rows"): the cards' concluded chips and the rows of What follows.
test('the town: hovering a rule lights its conclusions on the cards and in What follows, and only its own', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  await herOpening(app.api);   // her ten facts and every rule off: what this test's counts are of (the tests' town opens with every rule on)
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8`);
    await page.run(`document.querySelector('#rules input[data-rule="InverseIsOn"]').click()`);
    await page.until(`document.querySelectorAll('#inferences li[data-light]').length === 3`);
    await page.run(`document.querySelector('#rules input[data-rule="SymmetricIsOn"]').click()`);
    await page.until(`document.querySelectorAll('#inferences li[data-light]').length === 5`, 'three child links and two mirrored links');
    const hover = (sel) => page.run(`document.querySelector(${JSON.stringify(sel)}).dispatchEvent(new PointerEvent('pointerover', { bubbles: true }))`);
    const lit = () => page.run(`({ rows: [...document.querySelectorAll('#inferences li.rule-lit')].map((li) => li.dataset.rules), chips: [...document.querySelectorAll('#cards .chip.concluded.rule-lit')].map((c) => c.dataset.rules), dimmed: document.body.classList.contains('rule-lighting') })`);
    await hover('#rules li[data-light="rule:symmetric"]');
    let l = await lit();
    assert.equal(l.dimmed, true, 'the page steps back while a rule is hovered');
    assert.equal(l.rows.length, 2, 'the two rows the Symmetric rule concluded');
    assert.ok(l.rows.every((r) => r.split(' ').includes('symmetric')) && l.chips.every((r) => r.split(' ').includes('symmetric')), 'and nothing it did not conclude');
    assert.ok(l.chips.length >= 1, 'its chips on the cards light too');
    await hover('#rules li[data-light="rule:inverse"]');
    l = await lit();
    assert.equal(l.rows.length, 3, 'the Inverse rule lights its own three');
    await hover('.town-title h1');
    l = await lit();
    assert.equal(l.dimmed, false, 'and nothing is lit once the pointer leaves the rules');
    assert.equal(l.rows.length + l.chips.length, 0);
  } finally {
    app.stop();
    await page.close();
  }
});

// A count of one is said in the singular (the teaser film showed "1 Parents", "1 schools" on every profile, 2026-12-04),
// and a count of the class Person says it counts the class, not every human in town ("2 people" beside seven of them).
test('the town: a count of one reads in the singular, on the profiles and in the town in numbers', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8`);
    const tiles = (id) => page.run(`Object.fromEntries([...document.querySelectorAll('.person[data-id="${id}"] .tiles > div')].map((d) => [d.querySelector('dd [data-er-dag]').dataset.erDag.split('.')[1], [parseInt(d.querySelector('dd').textContent, 10), d.querySelector('dt').textContent]]))`);
    assert.deepEqual((await tiles('Marvin')).ChildCount, [1, 'Child'], 'one child');
    assert.deepEqual((await tiles('Randy')).ChildCount, [2, 'Children'], 'two children');
    const counts = await page.run(`[...document.querySelectorAll('#counts li')].map((li) => [li.querySelector('[data-er-dag]').dataset.erDag.split('.')[1], parseInt(li.querySelector('b').textContent, 10), li.textContent.replace(/^\\s*\\d+\\s*/, '').trim()])`);
    assert.ok(counts.length > 3, 'the town counts several things');
    for (const [field, n, words] of counts) if (n === 1) assert.doesNotMatch(words, /(s|people|children)$/i, `${field}: "1 ${words}"`);
    const people = counts.find(([field]) => field === 'CountOfPeople');
    assert.ok(people, 'the town counts the class Person');
    assert.match(people[2], /class Person/, 'and says it counts the class');
  } finally {
    app.stop();
    await page.close();
  }
});

// The two rules this rebuild added (2026-12-01): listed apart from her five, and what they conclude is on the
// cards, in the list of what follows, on the Relationships tab and on her page.
test('the town: the two added rules stand apart from her five, and the ancestors they conclude show here and on her page', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  await herOpening(app.api);   // her ten facts and every rule off: what this test's counts are of (the tests' town opens with every rule on)
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  const concluded = `document.querySelectorAll('#inferences li[data-light]').length`;
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8`);
    // Her five switches, a line saying whose the next ones are, then the three (Subclass since 2026-12-04: a Student is a kind of Person),
    // and the town's settings, which are values the rules read (2026-12-03). Which they are is known here; the order they stand in is the order
    // of the model's own pattern rows (FactPatterns: the page is drawn from them), never an order kept here.
    const patterns = (await app.api('GET', '/api/sdlaf')).tables.FactPatterns.rows;
    const inOrder = (kind, added) => patterns.filter((r) => r.Kind === kind && (added === undefined || (r.IsAddition === true) === added)).map((r) => r.ObjectField);
    assert.deepEqual([inOrder('switch', false).slice().sort(), inOrder('switch', true).slice().sort(), inOrder('setting')],
      [['ChainIsOn', 'DisjointIsOn', 'DomainRangeIsOn', 'InverseIsOn', 'SymmetricIsOn'], ['SubclassIsOn', 'SubpropertyIsOn', 'TransitiveIsOn'], ['BigSchoolMinSize']], 'her five, this rebuild\'s three, and the one setting');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#rules > li')].map((li) => li.querySelector('input')?.dataset.rule ?? li.querySelector('input')?.dataset.setting ?? li.textContent.trim())`),
      [...inOrder('switch', false), 'Three more rules, added by this rebuild', ...inOrder('switch', true),
        "The town's settings: values the rules read, never lines of code", ...inOrder('setting')]);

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
    // The town switches the two that were clicked; Subclass (a switch of the town's too since 2026-12-04) stays off.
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
    // Relationships: of the pairs there could be (56 among the town's eight), the nine that say something, and no more.
    await page.run(`document.querySelector('#tabs [data-tab="relationships"]').click()`);
    const listed = await page.run(`[...document.querySelectorAll('#relationships section.rel')].find((s) => s.querySelector('h3').textContent === 'Ancestries')?.querySelectorAll('.linkrow').length`);
    assert.equal(listed, 9);
    // The whole model: the candidate paths (one for each way through a third individual: 8 x 7 x 6 = 336 in a town of eight; 210 when the
    // town had seven, before North Park High) are folded until they are opened.
    const cast = (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.length;
    assert.equal(cast, 8, 'the town of this test has eight individuals');
    await page.run(`document.querySelector('#tabs [data-tab="model"]').click()`);
    assert.equal(await page.run(`document.querySelectorAll('table[data-table="AncestryPaths"] tbody tr').length`), 0);
    await page.run(`document.querySelector('details[data-grid="AncestryPaths"] summary').click()`);
    await page.until(`document.querySelectorAll('table[data-table="AncestryPaths"] tbody tr').length === ${cast * (cast - 1) * (cast - 2)}`, 'the candidate paths, once opened');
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
  await herOpening(app.api);   // her ten facts and every rule off: what this test's counts are of (the tests' town opens with every rule on)
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8`);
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
    await page.until(`document.querySelectorAll('#cards .person').length === 8`);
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

// Owner, 2026-12-10: "the town editor should be able to handle some basic changes to the rulebook, such as additional
// properties that a person or a school might have; the profile card should be able to show them." A card adds one
// (the concept form's column, made by the platform's mapping), for a person or, from a school's card, for a school.
test('the town: a property added from a card, for a person or for a school, is on every card and can be stated there', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  await app.api('POST', '/api/rules/domain/switch', { on: true });          // Stan attends South Park Elementary: a school, by the rule
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  const lineOf = (who, wording) => `[...document.querySelectorAll('.person[data-id="${who}"] .facts li')].find((li) => li.querySelector('.wording').textContent === '${wording}')`;
  const add = (who, name, type) => page.run(`(() => { const form = document.querySelector('.person[data-id="${who}"] form[data-add-property]'); form.closest('details').open = true;
    form.querySelector('input').value = ${JSON.stringify(name)}; form.querySelector('input[type="radio"][value="${type}"]').checked = true; form.requestSubmit(); return true; })()`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8 && document.querySelector('.person[data-id="SouthParkElementary"] form[data-add-property]')`, 'the cards, each with its form to add a property');
    await add('Stan', 'favorite color', 'string');
    await page.until(`!!${lineOf('Kyle', 'favorite color')}?.querySelector('input[data-other="favoriteColor"]')`, 'the new property on another card');
    await noError(page);
    assert.equal(await page.run(`!!${lineOf('SouthParkElementary', 'favorite color')}`), true, 'and on the school\'s');
    // State it on Stan's card: it is her fact.
    await page.run(`(() => { const box = ${lineOf('Stan', 'favorite color')}.querySelector('input'); box.value = 'Blue'; box.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await page.until(`${lineOf('Stan', 'favorite color')}?.querySelector('.chip')?.textContent.startsWith('Blue')`, 'Stan\'s color, stated');
    // A property of schools, added from the school's card.
    await add('SouthParkElementary', 'students allowed', 'integer');
    await page.until(`!!${lineOf('SouthParkElementary', 'students allowed')}?.querySelector('input[data-other="studentsAllowed"]')`, 'a number property on the school\'s card');
    await noError(page);
    const properties = (await app.api('GET', '/api/town-admin/tables/Properties')).rows;
    assert.equal(properties.find((p) => p.PropertyId === 'favoriteColor').DomainClass, 'Person', 'a person\'s property is about Person');
    assert.equal(properties.find((p) => p.PropertyId === 'studentsAllowed').DomainClass, 'School', 'and the school\'s about School');
    const facts = (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    assert.ok(facts.includes('Stan|favoriteColor|Blue'), 'her page has the value');
    // A name nothing can be made of is said, and a name already taken is refused in words.
    await add('Kyle', '!!', 'string');
    await page.until(`document.getElementById('message').classList.contains('bad')`, 'a name that is no name is said');
    await add('Kyle', 'favorite color', 'string');
    await page.until(`/already/i.test(document.getElementById('message').textContent)`, 'a property that is already there is refused');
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
  await herOpening(app.api);   // her ten facts and every rule off: what this test's counts are of (the tests' town opens with every rule on)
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
    await page.until(`document.querySelectorAll('#cards .person').length === 8`);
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

// Owner, 2026-12-03: the town goes further than her explainer. A big school is a school with more students than a
// setting of the town (FactPatterns kind setting and kind defined; the formula is Individuals.IsBigSchool): it is
// marked on the school and on everyone who attends it, the setting is a number on the page, a student moved to a new
// place takes the mark away, and the school's card lists who attends it, so its count is of what it lists.
test('the town goes further: a big school, its setting, a student moved, and who attends listed', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const edit = (edits) => app.api('POST', '/api/sdlaf/edit', { edits });
  const person = (id) => ({ op: 'insert', table: 'Individuals', values: { IndividualId: id, Label: id, Reasoning: 'south-park', IsAssertedPerson: true } });
  const enrol = (s, school = 'SouthParkElementary') => ({ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${s}|attends|${school}`, Reasoning: 'south-park', Student: s, School: school } });
  // Her range rule says what a school is; Stan already attends South Park Elementary.
  // (This day is told with a school that is big from three students: the seed's own setting is 2.)
  await edit([{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { DomainRangeIsOn: true, BigSchoolMinSize: 3 } }]);
  await edit([person('Kenny')]);
  await edit([person('Butters')]);
  await edit([{ op: 'insert', table: 'Individuals', values: { IndividualId: 'NorthParkElementary', Label: 'North Park Elementary', Reasoning: 'south-park' } }]);
  await edit([enrol('Kyle')]);
  await edit([enrol('Kenny')]);
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  const defined = `[...document.querySelectorAll('.chip.defined')].map((c) => c.closest('.person').dataset.id + ':' + c.dataset.defined).sort().join(',')`;
  const centre = (id) => `(() => { const r = document.querySelector('#graph [data-node="${id}"] circle.shape').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;
  const fire = (type, at, target) => `(() => { const [x, y] = ${at}; document.querySelector('${target}').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: x, clientY: y, pointerId: 1, button: 0 })); })()`;
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 11`, 'the town with Kenny, Butters and North Park Elementary');
    assert.equal(await page.run(`document.querySelector('[data-setting="BigSchoolMinSize"]').value`), '3', 'the setting is on the page');

    // Three students are enough: a big school has at least the setting's number.
    await page.run(`document.querySelector('#steps .step.here') && window.dispatchEvent(new Event('focus'))`);
    await page.until(`/SouthParkElementary:BigSchool(,|$)/.test(${defined})`, 'three students: South Park Elementary is a big school');
    for (const s of ['Kenny', 'Kyle', 'Stan']) assert.match(await page.run(defined), new RegExp(`${s}:BigSchoolStudent`), `${s} attends a big school`);
    assert.ok(await page.run(`document.querySelector('#graph [data-node="SouthParkElementary"]').classList.contains('defined')`), 'the graph marks the big school');
    // The school's card lists who attends it: its count is of what it lists.
    const attending = await page.run(`[...document.querySelector('.person[data-id="SouthParkElementary"]').querySelectorAll('.facts li')].find((li) => li.querySelector('.wording').textContent === 'is attended by').querySelectorAll('.chip').length`);
    assert.equal(attending, 3, 'the school card lists its three students');

    // Kenny moves to North Park Elementary: dropped onto it, "instead of South Park Elementary".
    const kenny = centre('Kenny'), north = centre('NorthParkElementary');
    await page.run(fire('pointerdown', kenny, '#graph [data-node="Kenny"] circle.shape'));
    await page.run(fire('pointermove', `(() => { const [x, y] = ${kenny}; return [x + 30, y + 30]; })()`, '#graph'));
    await page.run(fire('pointermove', north, '#graph'));
    await page.run(fire('pointerup', north, '#graph'));
    await page.until(`!document.getElementById('link-menu')?.hidden && /instead of South Park Elementary/.test(document.getElementById('link-menu').textContent)`, 'the menu offers the move');
    await page.run(`[...document.querySelectorAll('#link-menu button')].find((b) => /attends North Park Elementary, instead of South Park Elementary/.test(b.textContent)).click()`);
    await page.until(`!/SouthParkElementary:BigSchool(,|$)/.test(${defined})`, 'two left: no longer a big school');
    assert.doesNotMatch(await page.run(defined), /BigSchoolStudent/, 'and nobody attends a big school');
    const w = (await app.api('GET', '/api/sdlaf')).tables;
    assert.equal(w.Individuals.rows.find((r) => r.IndividualId === 'NorthParkElementary').IsSchool, true, 'her range rule: the place Kenny attends is a school');

    // The setting is a value the rules read: two is enough now.
    await page.run(`(() => { const i = document.querySelector('[data-setting="BigSchoolMinSize"]'); i.value = '2'; i.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await page.until(`/SouthParkElementary:BigSchool(,|$)/.test(${defined})`, 'at least two: a big school again');
    await noError(page);
  } finally {
    app.stop();
    await page.close();
  }
});
