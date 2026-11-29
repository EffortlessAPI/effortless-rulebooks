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
import { PROJECT, startApp, committedHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const HUB = committedHub();   // the rulebook as the repo commits it, never the project's own file
function copyOfHub() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-admin-page-'));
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

    const rules = (await app.api('GET', '/api/admin/tables/Rules')).rows;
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
test('A conflict: the page asks which version to keep, and keeps the one chosen', async () => {
  const port = 43294, hub = copyOfHub();
  const read = () => JSON.parse(fs.readFileSync(hub, 'utf8'));
  const editorSaves = (change) => { const d = read(); change(d); fs.writeFileSync(hub, JSON.stringify(d, null, 2)); };
  const label = (d, id) => d.Things.data.find((t) => t.ThingId === id).Label;
  const rule = (d, id) => d.Rules.data.find((r) => r.RuleId === id).IsEnabled;
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub } });
  await app.api('POST', '/api/rules/chain/switch', { on: true });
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
    assert.deepEqual([rule(read(), 'chain'), label(read(), 'Randy')], [false, 'Randy M.'], 'the file is not written: it is the editor\'s, and version 1');
    assert.equal((await app.api('GET', '/api/admin/changes')).version, 2, 'this app\'s version is version 2');

    // Again, and keep the file's version: the page shows the file's rows.
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    editorSaves((d) => { d.Things.data.find((t) => t.ThingId === 'Sharon').Label = 'Sharon M.'; });
    await page.until(shown, 'the choice, once the page has looked again');
    await page.run(`document.querySelector('#conflict [data-keep="file"]').click()`);
    await page.until(`document.getElementById('conflict').hidden && /Kept the file's version/.test(document.getElementById('message').textContent)`, 'the file\'s version, loaded');
    assert.equal(await page.run(`document.getElementById('unsaved').classList.contains('dirty')`), false, 'nothing is left unsaved');
    assert.deepEqual([rule(read(), 'domain'), label(read(), 'Sharon')], [false, 'Sharon M.'], 'the file is the editor\'s');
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
  const barOf = `(() => ({ save: document.getElementById('save').textContent, dirty: document.getElementById('unsaved').classList.contains('dirty'),
    disabled: document.getElementById('save').disabled, shown: !!document.getElementById('bar').offsetParent,
    form: document.getElementById('more-heading').textContent, engines: document.querySelectorAll('#engines [data-engine]').length }))()`;
  let page = await openPage(`http://127.0.0.1:${port}/admin.html`);
  try {
    await page.until(idle, 'the admin page, loaded');
    assert.deepEqual(await page.run(barOf), { save: 'Saved', dirty: false, disabled: true, shown: true, form: 'The ontology form: everything else', engines: 3 });
    // A change made on the model's page...
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/sdlaf.html`);
    await page.until(`document.querySelectorAll('#cards .person').length === 7`, 'the model\'s page');
    assert.equal((await page.run(barOf)).form, 'The town as a model: everything else', 'More acts on the model there');
    await page.run(`document.querySelector('#rules input[data-rule="InverseIsOn"]').click()`);
    await page.until(`document.getElementById('unsaved').classList.contains('dirty')`, 'the bar counts the change');
    const counted = (await page.run(barOf)).save;
    assert.match(counted, /^Save \d+ changes?$/);
    // ...is counted in the bar of the concept form, and saved from there.
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/concepts.html`);
    await page.until(`document.getElementById('save').textContent === ${JSON.stringify(counted)}`, 'the same count on the concept form');
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"] .long').textContent`), '3 · The concept form');
    await page.run(`document.getElementById('save').click()`);
    await page.until(`!document.getElementById('unsaved').classList.contains('dirty') && /Saved/.test(document.getElementById('message').textContent)`, 'saved');
    assert.equal(read().Rules.data.find((r) => r.RuleId === 'inverse').IsEnabled, false, 'the file is not written (Save keeps a version in the app\'s database)');
    assert.equal((await app.api('GET', '/api/page')).rules.find((r) => r.rule_id === 'inverse').is_enabled, true, 'and the rows, version 2, have the rule on');
    // Her explainer, tab 1, wears the same header: a fact switched there is saved from there.
    await page.close();
    page = await openPage(`http://127.0.0.1:${port}/`);
    await page.until(`document.body.dataset.engine && document.querySelectorAll('#facts input[data-fact]').length`, 'her explainer');
    assert.equal((await page.run(barOf)).shown, true, 'the engine row is on her explainer');
    await page.run(`document.querySelector('#facts input[data-fact]').click()`);
    await page.until(`/^Save \\d+ changes?$/.test(document.getElementById('save').textContent)`, 'tab 1 counts its change');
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
    await page.until(`${JSON.stringify('1,3,4')} === ${dots}`, 'every other tab is marked: it has not shown this change');

    // Over to the concept form: the graph is still open there, and the ontology form is no longer marked.
    await page.run(`(window.before = true, document.querySelector('#steps a.t3').click())`);
    await page.until(`!window.before && document.getElementById('peek-frame') && ${edges} > ${before}`, 'her graph, still open, on the concept form');
    await page.until(`${JSON.stringify('1,4')} === ${dots}`, 'the two tabs seen since the change are not marked');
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
    const total = (await app.api('GET', '/api/admin/tables/Statements')).rows.length;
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
