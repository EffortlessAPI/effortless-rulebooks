// The admin page itself (app/public/admin.js) in a real browser: what a person does with the
// mouse, not just what the API accepts.
//
// Run: node --test testing/app/admin-page.test.mjs
// Nothing here writes the project's rulebook: the app runs on a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PROJECT, committedTown, startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const HUB = townHub();   // the tests' own town over the committed build (lib.mjs townHub), never the project's own file
function copyOfHub() {
  const dir = tempDir('southpark-admin-page-');
  const file = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(HUB, file);
  return file;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const idle = "document.getElementById('table-name').textContent && !document.body.classList.contains('busy')";

test('Add a row: open the new line, click into it, fill it in, add it', async () => {
  const port = 43284;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  try {
    await page.until(idle, 'the admin page, loaded');
    await page.run(`document.querySelector('#tables [data-table="Rules"]').click()`);
    await page.until(`document.getElementById('table-name').textContent === 'Rules' && !document.body.classList.contains('busy')`, 'the Rules table');

    await page.run(`document.getElementById('add-row').click()`);
    assert.ok(await page.run(`!!document.getElementById('new-row')`), 'Add a row opens a new line at the top of the grid');

    // A person clicks into each box of the new line to type in it. The line must stay.
    for (const field of ['RuleId', 'Label', 'IsEnabled']) {
      await page.run(`document.querySelector('#new-row [data-new="${field}"]').click()`);
      await sleep(300);
      await page.until(idle);
      assert.ok(await page.run(`!!document.getElementById('new-row')`), `the new line is still there after clicking into ${field}`);
    }
    await page.run(`(() => {
      const set = (f, v) => { const el = document.querySelector('#new-row [data-new="' + f + '"]'); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); };
      set('RuleId', 'page-test-rule'); set('Label', 'Added from the page'); set('SortOrder', '9');
    })()`);
    await page.run(`document.getElementById('new-row-add').click()`);
    await page.until(`[...document.querySelectorAll('#grid tbody code')].some((c) => c.textContent === 'page-test-rule')`, 'the added row in the grid');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad')`), false, 'no error is shown');

    const rules = (await app.api('GET', '/api/town-admin/tables/Rules')).rows;
    const added = rules.find((r) => r.RuleId === 'page-test-rule');
    assert.ok(added, 'the server has the new row');
    assert.equal(added.Label, 'Added from the page');
    assert.equal(added.SortOrder, 9);
  } finally {
    app.stop();
    await page.close();
  }
});

// The rulebook file saved from outside while there are unsaved changes here: the page offers the
// choice of which version to keep, and each button does what it says.
// Owner, 2026-12-09: a fact added in the ontology form asked for its id and its graph, and then was nowhere to be seen.
test('Add a row to Statements: the one graph is chosen, the id is made from the subject, the property and the object, and the fact is listed and stated', async () => {
  const port = 43284;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  const cell = (f) => `document.querySelector('#new-row [data-new="${f}"]')`;
  try {
    await page.until(idle, 'the admin page, loaded');
    await page.run(`document.querySelector('#tables [data-table="Statements"]').click()`);
    await page.until(`document.getElementById('table-name').textContent === 'Statements' && !document.body.classList.contains('busy')`, 'the Statements table');
    await page.run(`document.getElementById('add-row').click()`);
    assert.equal(await page.run(`${cell('Graph')}.value`), 'south-park', 'the one graph there is, is chosen');
    assert.deepEqual(await page.run(`[${cell('IsListed')}.checked, ${cell('IsStated')}.checked, ${cell('StatementId')}.readOnly, ${cell('StatementId')}.value]`), [true, true, true, ''], 'listed and stated to start with; the id is not typed');
    await page.run(`(() => { for (const [f, v] of [['Subject', 'Kyle'], ['Property', 'isFriendOf'], ['ObjectThing', 'Shelly']]) { const el = ${cell("' + f + '")}; el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); } })()`);
    assert.equal(await page.run(`${cell('StatementId')}.value`), 'Kyle|isFriendOf|Shelly', 'the id is made from the other three');
    await page.run(`document.getElementById('new-row-add').click()`);
    await page.until(`[...document.querySelectorAll('#grid tbody code')].some((c) => c.textContent === 'Kyle|isFriendOf|Shelly') || document.getElementById('message').classList.contains('bad')`, 'the added fact in the grid, as the grid opens (facts that hold)');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');
    const fact = (await app.api('GET', '/api/page')).facts.find((f) => f.statement_id === 'Kyle|isFriendOf|Shelly');
    assert.ok(fact && fact.is_in_effect, 'her page lists the fact, in effect');
    // Sent with no id at all (another client of the API): the server makes the same one, and says what is missing.
    const made = await app.api('POST', '/api/town-admin/tables/Statements/rows', { Graph: 'south-park', Subject: 'Kyle', Property: 'hasAge', ObjectValue: '9' });
    assert.equal(made.row.StatementId, 'Kyle|hasAge|9');
    await assert.rejects(app.api('POST', '/api/town-admin/tables/Statements/rows', { Graph: 'south-park', Subject: 'Shelly' }), /needs Subject, Property, ObjectThing or ObjectValue/);
    // A fact that has its row already, sent as a new row with its box cleared or not said: it is stated, as the next in the sequence.
    const seq = async (id) => (await app.api('GET', '/api/town-admin/tables/Statements')).rows.find((r) => r.StatementId === id);
    const before = await seq('Kyle|isFriendOf|Shelly');
    const again = await app.api('POST', '/api/town-admin/tables/Statements/rows', { Graph: 'south-park', Subject: 'Shelly', Property: 'isFriendOf', ObjectThing: 'Marvin' });
    assert.deepEqual([again.row.StatementId, again.row.IsStated, again.row.IsListed], ['Shelly|isFriendOf|Marvin', true, true], 'a candidate sent as a new row is stated, not refused');
    assert.ok(again.row.ActivationSeq > before.ActivationSeq, 'after the fact stated before it');
  } finally { await page.close(); app.stop(); }
});

test('A conflict: the page asks which version to keep, and keeps the one chosen', async () => {
  const port = 43294, hub = copyOfHub();
  const read = () => JSON.parse(fs.readFileSync(hub, 'utf8'));
  const editorSaves = (change) => { const d = read(); change(d); fs.writeFileSync(hub, JSON.stringify(d, null, 2)); };
  const label = (d, id) => d.Things.data.find((t) => t.ThingId === id).Label;
  const rule = (d, id) => d.Rules.data.find((r) => r.RuleId === id).IsEnabled;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub } });
  await app.api('POST', '/api/rules/chain/switch', { on: false });      // (every rule is on in version 1)
  editorSaves((d) => { d.Things.data.find((t) => t.ThingId === 'Randy').Label = 'Randy M.'; });
  const page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  const shown = "!document.getElementById('conflict').hidden && document.querySelectorAll('#conflict [data-keep]').length === 2";
  try {
    await page.until(idle, 'the admin page, loaded');
    await page.until(shown, 'the choice of which version to keep');
    assert.match(await page.run(`document.getElementById('conflict').textContent`), /changed on disk.*Which version do you want to keep\?/);

    // Keep this app's version.
    await page.run(`document.querySelector('#conflict [data-keep="mine"]').click()`);
    await page.until(`document.getElementById('conflict').hidden && /kept in its database/.test(document.getElementById('message').textContent)`, 'this app\'s version, kept');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad')`), false);
    assert.deepEqual([rule(read(), 'chain'), label(read(), 'Randy')], [true, 'Randy M.'], 'the file is not written: it is the editor\'s, and version 1');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).version, 2, 'this app\'s version is version 2');

    // Again, and keep the file's version: the page shows the file's rows.
    await app.api('POST', '/api/rules/domain/switch', { on: false });
    editorSaves((d) => { d.Things.data.find((t) => t.ThingId === 'Sharon').Label = 'Sharon M.'; });
    await page.until(shown, 'the choice, once the page has looked again');
    await page.run(`document.querySelector('#conflict [data-keep="file"]').click()`);
    await page.until(`document.getElementById('conflict').hidden && /Kept the file's version/.test(document.getElementById('message').textContent)`, 'the file\'s version, loaded');
    assert.equal(await page.run(`document.getElementById('unsaved').classList.contains('dirty')`), false, 'nothing is left unsaved');
    assert.deepEqual([rule(read(), 'domain'), label(read(), 'Sharon')], [true, 'Sharon M.'], 'the file is the editor\'s');
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-11-28: "I'm picturing the header being consistent across the whole UI/UX ... switching
// the runtime engine, changes/saving the changes (it does not need to go to a whole other page: we
// should be able to invoke it from anywhere anytime there are changes), export to/from excel, rulebook
// editor." Every page wears one header: the four tabs with Save and More, then the engine. A change
// made on one page is counted on every page, and Save on any of them keeps it as the next version.
test('One header on every page: a change made anywhere is saved from anywhere', async () => {
  const port = 43279, hub = copyOfHub();
  const read = () => JSON.parse(fs.readFileSync(hub, 'utf8'));
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub } });
  const barOf = `(() => ({ save: document.getElementById('save-label').textContent, badge: document.getElementById('save-badge').hidden ? '' : document.getElementById('save-badge').textContent, dirty: document.getElementById('unsaved').classList.contains('dirty'),
    disabled: document.getElementById('save').disabled, shown: !!document.getElementById('bar').offsetParent,
    form: document.getElementById('more-heading').textContent, engines: document.querySelectorAll('#engines [data-engine]').length }))()`;
  let page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  try {
    await page.until(idle, 'the admin page, loaded');
    assert.deepEqual(await page.run(barOf), { save: 'Saved', badge: '', dirty: false, disabled: true, shown: true, form: 'The ontology form: everything else', engines: 3 });
    // A change made on the model's page...
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/sdlaf.html`);
    await page.until(`document.querySelectorAll('#cards .person').length === 8`, 'the model\'s page');
    assert.equal((await page.run(barOf)).form, 'The town as a model: everything else', 'More acts on the model there');
    await page.run(`document.querySelector('#rules input[data-rule="InverseIsOn"]').click()`);
    await page.until(`document.getElementById('unsaved').classList.contains('dirty')`, 'the bar counts the change');
    const counted = await page.run(barOf);
    assert.match(counted.save, /^Save v\d+$/, 'the pill says which version Save makes');
    assert.match(counted.badge, /^\d+$/, 'and the badge counts the changes');
    // ...is counted in the bar of the concept form, and saved from there.
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/concepts.html`);
    await page.until(`document.getElementById('save-label').textContent === ${JSON.stringify(counted.save)} && document.getElementById('save-badge').textContent === ${JSON.stringify(counted.badge)}`, 'the same count on the concept form');
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"] .long').textContent`), '1 · The concept form');
    // Save opens the list of what is unsaved under the pill, with the name in focus; named and saved right there, with no navigation.
    await page.run(`document.getElementById('save-caret').click()`);
    await page.until(`!document.getElementById('save-pop').hidden && document.activeElement.id === 'save-name'`, 'the list opens and asks for a name');
    assert.equal(await page.run(`location.pathname`), '/concepts.html');
    assert.equal(await page.run(`document.getElementById('save-now').disabled`), true, 'a version needs a name');
    await page.run(`(() => { const n = document.getElementById('save-name'); n.value = 'The rule on'; n.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('save-now').click(); })()`);
    await page.until(`!document.getElementById('unsaved').classList.contains('dirty') && document.getElementById('save-label').textContent === 'Saved' && document.getElementById('save-pop').hidden`, 'saved, and still on the concept form');
    assert.equal(await page.run(`location.pathname`), '/concepts.html');
    assert.equal(read().Rules.data.find((r) => r.RuleId === 'inverse').IsEnabled, true, 'the file is not written (Save keeps a version in the app\'s database; every rule is on in version 1)');
    assert.equal((await app.api('GET', '/api/page')).rules.find((r) => r.rule_id === 'inverse').is_enabled, false, 'and the rows, version 2, have the rule off');
    // Her explainer, tab 1, wears the same header: a fact switched there is saved from there.
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/index.html`);
    await page.until(`document.body.dataset.engine && document.querySelectorAll('#facts input[data-fact]').length`, 'her explainer');
    assert.equal((await page.run(barOf)).shown, true, 'the engine row is on her explainer');
    await page.run(`document.querySelector('#facts input[data-fact]').click()`);
    await page.until(`/^Save v\\d+$/.test(document.getElementById('save-label').textContent) && !document.getElementById('save-badge').hidden`, 'tab 1 counts its change');
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-11-29: "We are looking at 4 different sides of the same coin ... We want to make it clear
// that we can change anything, and then switch to another tab, and see those changes. To some extent
// the original tab could even be a popover ... where we can popup the current visualization from any
// of the pages." A change marks the tabs that have not shown it yet, and her graph can stay open
// beside any other tab, drawn again whenever the rows change.
test('Four sides of one town: a change marks the other tabs, and her graph beside a tab redraws', async () => {
  const port = 43279;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  await app.api('POST', '/api/rules/inverse/switch', { on: false });      // (every rule is on in version 1: it is switched on below)
  await app.api('POST', '/api/town-admin/save', { name: 'Inverse off' });
  const dots = `[...document.querySelectorAll('#steps .step')].filter((t) => t.querySelector('.changed')).map((t) => t.className.match(/t(\\d)/)[1]).join(',')`;
  const frame = `document.getElementById('peek-frame').contentDocument`;
  const edges = `${frame}.querySelectorAll('#graph [data-edge]').length`;
  let page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  try {
    await page.until(idle, 'the ontology form, loaded');
    assert.equal(await page.run(dots), '', 'nothing has changed yet');
    await page.run(`document.getElementById('peek').click()`);
    await page.until(`document.getElementById('peek-redrawn')?.textContent && ${edges} > 0`, 'her graph, drawn beside the ontology form');
    const before = await page.run(edges);
    const drawn = await page.run(`document.getElementById('peek-redrawn').textContent`);

    // Somebody switches her Inverse rule on (another tab, an editor: the rows change under this page).
    await app.api('POST', '/api/rules/inverse/switch', { on: true });
    await page.until(`${edges} > ${before}`, 'her graph shows what the rule concludes');
    assert.notEqual(await page.run(`document.getElementById('peek-redrawn').textContent`), '', 'and says when it was drawn');
    assert.ok(drawn, 'drawn before');
    await page.until(`${JSON.stringify('1,4,3,5')} === ${dots}`, 'every other tab is marked: it has not shown this change');

    // Over to the concept form: the graph is still open there, and the ontology form is no longer marked.
    await page.run(`(window.before = true, document.querySelector('#steps a.t3').click())`);
    await page.until(`!window.before && document.getElementById('peek-frame') && ${edges} > ${before}`, 'her graph, still open, on the concept form');
    await page.until(`${JSON.stringify('1,4,5')} === ${dots}`, 'the two tabs seen since the change are not marked');
    // Escape closes it, and it stays closed.
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
    assert.equal(await page.run(`!!document.getElementById('peek-panel')`), false, 'closed');
    assert.equal(await page.run(`document.getElementById('peek').getAttribute('aria-pressed')`), 'false');
  } finally {
    app.stop();
    await page.close();
  }
});

test('The table list hides the meta tables, and Statements shows only linked facts until asked for more', async () => {
  const port = 43297;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  const names = `[...document.querySelectorAll('#tables [data-table]')].map((b) => b.dataset.table)`;
  const rows = `document.querySelectorAll('#grid tbody tr').length`;
  const pick = (selector, value) => page.run(`(() => { const el = document.querySelector('${selector}'); el.value = '${value}'; el.dispatchEvent(new Event('change', { bubbles: true })); })()`);
  try {
    await page.until(idle, 'the admin page, loaded');
    await page.until(`document.getElementById('table-name').textContent === 'Statements'`, 'Statements');
    const shown = await page.run(names);
    assert.ok(shown.includes('Statements') && shown.includes('Things'), 'the project\'s own tables are listed');
    assert.deepEqual(shown.filter((n) => n.startsWith('ERB') || n.startsWith('__')), [], 'no meta table is listed');

    // Facts that hold (stated or concluded) are the default; the candidates that do not are hidden.
    const total = (await app.api('GET', '/api/town-admin/tables/Statements')).rows.length;
    const linked = await page.run(rows);
    assert.ok(linked > 0 && linked < total, `only linked facts are shown (${linked} of ${total})`);
    await pick('#status', 'all');
    assert.equal(await page.run(rows), Math.min(total, 200), 'All shows every row');
    await pick('#status', 'unlinked');
    assert.equal(await page.run(rows), Math.min(total - linked, 200), 'Not linked shows the rest');

    // A pick on a field narrows the list.
    await pick('#status', 'all');
    await pick('[data-facet="Property"]', 'isParentOf');
    const parents = await page.run(`[...document.querySelectorAll('#grid tbody tr')].every((r) => r.textContent.includes('isParentOf')) ? ${rows} : -1`);
    assert.ok(parents > 0 && parents < total, 'a pick on Property narrows the list');

    // The meta tables are one switch away.
    await page.run(`document.getElementById('show-meta').click()`);
    await page.until(`${names}.some((n) => n.startsWith('ERB'))`, 'the meta tables, listed');
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-11-30: "group the ontology tables at the top - and then have a collapsable ... section with the rest of
// the infrastructure tables". Which tables are the ontology's own is a row of the rulebook (__meta__, ontology-tables).
test('The table list leads with the ontology: its tables first, the rest folded until asked for', async () => {
  const port = 43292;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  // (what a folded section holds is still laid out in Chrome, so a button is in view when Chrome says it is drawn)
  const inView = `[...document.querySelectorAll('#tables [data-table]')].filter((b) => b.checkVisibility({ contentVisibilityAuto: true, checkVisibilityCSS: true }) && !b.closest('details:not([open])')).map((b) => b.dataset.table)`;
  const section = `document.getElementById('other-tables')`;
  try {
    await page.until(idle, 'the admin page, loaded');
    const named = JSON.parse(JSON.parse(fs.readFileSync(HUB, 'utf8')).__meta__.data.find((m) => m.MetaKey === 'ontology-tables').JsonValue);
    assert.ok(named.includes('Things') && named.includes('Statements'), 'the rulebook names its ontology tables');
    assert.deepEqual(await page.run(inView), named, 'only the ontology\'s tables are in view, in the rulebook\'s order');
    assert.equal(await page.run(`${section}.open`), false, 'the tables behind the page are folded');

    // Asked for, the rest are listed under the ontology's.
    await page.run(`${section}.querySelector('summary').click()`);
    await page.until(`${section}.open`, 'the section, opened');
    const all = await page.run(inView);
    assert.deepEqual(all.slice(0, named.length), named, 'the ontology\'s tables still lead');
    assert.ok(all.includes('PageTexts') && all.includes('Scenarios'), 'the page\'s own tables are listed');
    assert.deepEqual(all.filter((n) => n.startsWith('ERB') || n.startsWith('__')), [], 'the meta tables stay behind their switch');

    // A table of that section opens, and the section is still open when the list is drawn again.
    await page.run(`document.querySelector('#tables [data-table="PageTexts"]').click()`);
    await page.until(`document.getElementById('table-name').textContent === 'PageTexts' && !document.body.classList.contains('busy')`, 'PageTexts');
    assert.equal(await page.run(`${section}.open`), true, 'the section stays open');
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-11-30: "the rulebook json ... should have like 10-15 fields at most - not the 50 we show right now".
// A rulebook's rows carry copies of every computed value; the page opens on what is stored.
test('The concept form\'s list leads with the concepts: what else its rulebook holds is folded until asked for', async () => {
  const port = 43283;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/concepts.html`);
  const inView = `[...document.querySelectorAll('#tables [data-table]')].filter((b) => b.checkVisibility({ contentVisibilityAuto: true, checkVisibilityCSS: true }) && !b.closest('details:not([open])')).map((b) => b.dataset.table)`;
  const section = `document.getElementById('other-tables')`;
  try {
    await page.until(`document.querySelectorAll('#tables [data-table]').length > 5 && !document.body.classList.contains('busy')`, 'the concept form, loaded');
    // what each table is comes from the mapping: the concepts are the individuals, the classes and the properties
    const view = await (await fetch(`http://127.0.0.1:${port}/api/concepts`, { headers: { 'X-ERB-Backend': 'typescript' } })).json();
    const concept = (t) => ['individuals', 'class', 'relationship', 'values'].includes(t.role);
    const concepts = view.description.tables.filter(concept).map((t) => t.name), rest = view.description.tables.filter((t) => !concept(t)).map((t) => t.name);
    assert.ok(concepts.includes('Things') && concepts.includes('isParentOf') && rest.includes('ERBTables') && rest.includes('__meta__'), 'the mapping says which tables are concepts');
    assert.deepEqual((await page.run(inView)).sort(), [...concepts].sort(), 'only the concept tables are in view');
    assert.equal(await page.run(`${section}.open`), false, 'the rest of the rulebook is folded');
    assert.match(await page.run(`${section}.querySelector('summary').textContent`), new RegExp(`\\b${rest.length}\\b`), 'the folded line says how many tables it holds');

    // Asked for, they are listed under the concepts, and the section stays open while one of them is shown.
    await page.run(`${section}.querySelector('summary').click()`);
    await page.until(`${section}.open`, 'the section, opened');
    assert.deepEqual((await page.run(inView)).sort(), [...concepts, ...rest].sort(), 'every table is listed');
    await page.run(`document.querySelector('#tables [data-table="ERBTables"]').click()`);
    await page.until(`document.getElementById('table-name').textContent === 'ERBTables'`, 'ERBTables');
    assert.equal(await page.run(`${section}.open`), true, 'the section stays open');
  } finally {
    app.stop();
    await page.close();
  }
});

test('The concept form answers an edit in its own words: it does not count candidate facts, which it never shows', async () => {
  const port = 43282;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/concepts.html`);
  try {
    await page.until(`document.querySelectorAll('#tables [data-table]').length > 5 && !document.body.classList.contains('busy')`, 'the concept form, loaded');
    const applied = JSON.parse(fs.readFileSync(HUB, 'utf8')).PageTexts.data.find((t) => t.PageTextId === 'concepts-applied').Text;
    // a new individual makes hundreds of candidate facts in the ontology form; that is not this form's news
    await page.run(`document.getElementById('add-row').click()`);
    await page.until(`!!document.getElementById('new-row')`, 'the new line');
    await page.run(`(() => { const set = (f, v) => { document.querySelector('#new-row [data-new="' + f + '"]').value = v; }; set('ThingId', 'Butters'); set('Label', 'Butters'); document.getElementById('new-row-add').click(); })()`);
    await page.until(`!!document.querySelector('#grid [data-key="Butters"]') && !document.body.classList.contains('busy')`, 'Butters, added');
    assert.equal(await page.run(`document.getElementById('message').textContent.trim()`), applied, 'the message is the form\'s own');
  } finally {
    app.stop();
    await page.close();
  }
});

test('The concept form keeps each table in one order, by its key: an edit or a new row never moves the rows already there', async () => {
  const port = 43281;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: copyOfHub() } });
  const page = await openPage(`http://127.0.0.1:${port}/concepts.html`);
  const edit = (ops) => fetch(`http://127.0.0.1:${port}/api/concepts/edit`, { method: 'POST', headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: JSON.stringify(ops) }).then((r) => r.json());
  const shown = `[...document.querySelectorAll('#grid tbody tr')].map((tr) => (tr.querySelector('code') || {}).textContent || '').filter(Boolean)`;
  const byKey = (keys) => [...keys].sort((a, b) => a.localeCompare(b));
  try {
    await page.until(`document.querySelectorAll('#tables [data-table]').length > 5 && !document.body.classList.contains('busy')`, 'the concept form, loaded');
    // two more ages, added the way the form adds them (each one a new statement, after the others)
    await edit([{ op: 'insert', table: 'Things', values: { ThingId: 'Kenny', Label: 'Kenny' } }]);
    await edit([{ op: 'insert', table: 'hasAge', values: { Subject: 'Kenny', Value: 9 } }]);
    await edit([{ op: 'insert', table: 'hasAge', values: { Subject: 'Kyle', Value: 10 } }]);
    await page.run(`location.reload()`);
    await page.until(`document.querySelectorAll('#tables [data-table]').length > 5 && !document.body.classList.contains('busy')`, 'the concept form, again');
    await page.run(`document.querySelector('#tables [data-table="hasAge"]').click()`);
    await page.until(`document.getElementById('table-name').textContent === 'hasAge' && document.querySelectorAll('#grid tbody tr').length === 3`, 'hasAge, three ages');
    const before = await page.run(shown);
    assert.deepEqual(before, byKey(before), 'the rows are in the order of their keys');

    // Stan's age changed in the grid itself: his row stays where it was
    await page.run(`(() => { const i = document.querySelector('#grid [data-key^="Stan|hasAge|"][data-field="Value"]'); i.value = '11'; i.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await page.until(`[...document.querySelectorAll('#grid tbody tr code')].some((c) => c.textContent === 'Stan|hasAge|11') && !document.body.classList.contains('busy')`, "Stan's new age");
    const after = await page.run(shown);
    assert.deepEqual(after.map((k) => k.split('|')[0]), before.map((k) => k.split('|')[0]), 'every row is where it was');
  } finally {
    app.stop();
    await page.close();
  }
});

test('The rulebook file page opens on what is stored, in the ontology\'s own tables: a fact has its stored fields only, and a table behind the page is one line, until asked for', async () => {
  const port = 43296;
  // This test is about a rulebook file as a build leaves it, every computed value baked in, so its app runs on the committed files (lib.mjs
  // committedTown), not on the tests' own town, whose file the app's own writer made (stored rows only). The file the page's link opens is the
  // project's own (the server serves its effortless-rulebook/ folder at /rulebook, whatever file the app was started on), which is version 1
  // too; the fact looked at is one that file states, whichever town version 1 is (until 2026-12-14 it was Marvin's, and Marvin left town).
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: committedTown() } });
  // (The file as it is saved, where computed values are baked in: the page shows the rows here unless it is asked for the file.)
  const page = await openPage(`http://127.0.0.1:${port}/file.html?form=ontology&saved`);
  let id = null;
  const fact = () => `[...document.querySelectorAll('#code .j-line code')].map((c) => c.textContent).find((t) => t.includes(${JSON.stringify(`"StatementId": ${JSON.stringify(id)}`)}))`;
  const keys = async () => Object.keys(JSON.parse((await page.run(fact())).trim().replace(/,$/, '')));
  try {
    await page.until(`document.querySelectorAll('#code .j-line').length > 100`, 'the file, shown');
    // what the page shows is the file its own link opens
    const file = JSON.parse(await (await fetch(await page.run(`document.getElementById('raw').href`))).text());
    const stored = file.Statements.schema.filter((f) => ['raw', 'relationship'].includes(f.type || 'raw')).map((f) => f.name);
    const row = file.Statements.data.find((r) => r.IsStated === true && r.ObjectThing);
    assert.ok(row, 'the file states a fact that links two things');
    id = row.StatementId;
    assert.ok(stored.length <= 15 && Object.keys(row).length > 40, `the file's row has ${Object.keys(row).length} values, ${stored.length} of them stored`);

    assert.deepEqual(await keys(), stored, 'the fact is shown by its stored fields, in the file\'s order');
    const computed = file.Statements.schema.length - stored.length;
    assert.ok(await page.run(`[...document.querySelectorAll('#code .j-fold')].some((l) => l.textContent.includes('${computed} computed'))`), 'the computed fields of Statements are one folded line');
    assert.equal(await page.run(`[...document.querySelectorAll('#code .j-line code')].some((c) => c.textContent.includes('"name": "SubjectLabel"'))`), false, 'a computed field\'s line is folded');

    // The tables that are not the ontology's own (the rulebook names which are) are one line each.
    const shows = (needle) => `[...document.querySelectorAll('#code .j-line:not(.j-closed) code')].some((c) => c.textContent.includes(${JSON.stringify(needle)}))`;
    const closed = `[...document.querySelectorAll('#code .j-closed')].map((l) => JSON.parse(l.textContent.match(/"[^"]+"/)[0]))`;
    const own = JSON.parse(file.__meta__.data.find((m) => m.MetaKey === 'ontology-tables').JsonValue);
    const tables = Object.keys(file).filter((k) => file[k] && Array.isArray(file[k].schema));
    assert.deepEqual(await page.run(closed), tables.filter((t) => !own.includes(t)), 'every table but the ontology\'s own is one line');
    assert.equal(await page.run(shows('"PageTextId": "admin-intro"')), false, 'a page text\'s row is not shown');
    assert.match(await page.run(`[...document.querySelectorAll('#code .j-closed')].find((l) => l.textContent.includes('"PageTexts"')).textContent`),
      new RegExp(`${file.PageTexts.schema.length} fields and ${file.PageTexts.data.length} rows`), 'the line says what the table holds');
    // Picking one under Go to opens it, and only it.
    await page.run(`(() => { const j = document.getElementById('jump'); j.value = [...j.options].find((o) => o.textContent === 'PageTexts').value; j.dispatchEvent(new Event('change', { bubbles: true })); })()`);
    await page.until(shows('"PageTextId": "admin-intro"'), 'PageTexts, opened from Go to');
    assert.deepEqual(await page.run(closed), tables.filter((t) => !own.includes(t) && t !== 'PageTexts'), 'the others stay one line');
    // Its switch shows them all.
    await page.run(`document.getElementById('tables-too').click()`);
    await page.until(shows('"FiringId"'), 'the tables behind the page, shown');
    assert.equal(await page.run(`document.querySelectorAll('#code .j-closed').length`), 0, 'no table is one line');

    // The switch shows the file's own lines whole.
    await page.run(`document.getElementById('computed').click()`);
    await page.until(`[...document.querySelectorAll('#code .j-line code')].some((c) => c.textContent.includes('"name": "SubjectLabel"'))`, 'the computed fields, shown');
    assert.deepEqual(await keys(), Object.keys(row), 'the fact\'s line is the file\'s own');
    assert.equal(await page.run(`document.querySelectorAll('#code .j-fold').length`), 0, 'nothing is folded');
  } finally {
    app.stop();
    await page.close();
  }
});

// The walk through the forms starts from nothing switched on. Start blank is in the header of every tab: it switches
// every fact and every rule off, deletes nothing, and leaves the result as unsaved changes (version 1 is still there).
test('Start blank, in the header of every tab: every fact and every rule is switched off, nothing is deleted, and it is not saved', async () => {
  const port = 43285, hub = copyOfHub();
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub } });
  let page = await openPage(`http://127.0.0.1:${port}/sdlaf.html`);
  try {
    await app.api('POST', '/api/rules/inverse/switch', { on: true });
    await app.api('POST', '/api/rules/transitive/switch', { on: true });
    const before = await app.api('GET', '/api/page');
    assert.ok(before.facts.some((f) => f.is_in_effect), 'the seed has facts stated');
    await page.until(`document.querySelectorAll('#cards .person').length === 8 && document.getElementById('blank')`, 'the model\'s page, with Start blank in its header');
    assert.equal(await page.run(`document.getElementById('blank').textContent`), 'Start blank');
    await page.run(`document.getElementById('blank').click()`);
    await page.until(`/switched off/.test(document.getElementById('message').textContent)`, 'the header says what it did');
    const after = await app.api('GET', '/api/page');
    assert.deepEqual(after.facts.filter((f) => f.is_in_effect).map((f) => f.statement_id), [], 'no fact is stated');
    assert.equal(after.edges.length, 0, 'so nothing holds, and the graph is empty');
    assert.deepEqual([...after.rules, ...after.addedRules].filter((r) => r.is_enabled).map((r) => r.rule_id), [], 'no rule is on, hers or ours');
    assert.equal(after.facts.length, before.facts.length, 'every fact is still listed');
    assert.equal(await page.run(`document.getElementById('unsaved').classList.contains('dirty')`), true, 'it is unsaved, so version 1 is one Discard away');
    // Her explainer wears the same header.
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/index.html`);
    await page.until(`document.body.dataset.engine && document.getElementById('blank')`, 'her explainer');
    assert.equal(await page.run(`document.querySelectorAll('#facts input[data-fact]:checked').length`), 0, 'her page shows no fact switched on');
  } finally {
    app.stop();
    await page.close();
  }
});
