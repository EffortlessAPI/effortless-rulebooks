// What a reader opens with the explainer, on the two tabs that draw the town: her page (tab 1) and the model's (tab 4).
//
// A value the explainer opens is marked data-er-dag="Table.Field" data-er-row="<key>". Two things go wrong
// without a word, so each is held here:
//   - a mark that names a field or a row the explainer does not have: the hover opens nothing, or the
//     wrong thing (found 2026-11-30 when the model's page had no explainer at all);
//   - a conclusion that opens onto the sentence that words it instead of the rule behind it: the film that
//     drilled into "Marvin is grandparent of Stan" spent its time on how a sentence is spelled (the card's
//     CardText, then the Words of two statements, then their labels), not on the chain rule.
//
// Run: node --test testing/app/explainer-opens.test.mjs
// Nothing here writes the project's rulebooks or databases: each app runs on a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const env = { SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };

// Fields that only word a fact for a reader: a name, a sentence, a label, the card's text.
const WORDING = /^(Name|Words|CardText|Source|.*(Label|Sentence|Text))$/;

// In the page: every mark on it, as { spec, row }.
const marks = `[...document.querySelectorAll('[data-er-dag]')].map((el) => ({ spec: el.dataset.erDag, row: el.dataset.erRow }))`;

// In the page: the whole reasoning behind one value, every cell the witness opens from it (a cell is opened once).
const drill = (spec, row) => `(async () => {
  await window.EffortlessExplainer.witnessReady();
  const W = window.EffortlessWitness, seen = new Map();
  const walk = (table, field, id) => {
    const key = table + '.' + field + '#' + id;
    if (seen.has(key)) return;
    const node = W.witness(table, field, id);
    if (!node) throw new Error('the witness opened nothing for ' + key);
    if (node.missing) throw new Error(node.missing);
    seen.set(key, { table, field, type: node.type, value: node.value });
    for (const c of node.children || []) walk(c.table, c.field, c.rowId);
    for (const c of node.counted || []) if (c.field) walk(c.table, c.field, c.id);
  };
  const [table, field] = ${JSON.stringify(spec)}.split('.');
  walk(table, field, ${JSON.stringify(row)});
  return [...seen.values()];
})()`;

// Every mark names a field of the rulebook the explainer was built from, and a row that is there.
async function everyMarkOpens(page, rows) {
  const found = await page.run(marks);
  assert.ok(found.length > 0, 'the page has marks');
  const bad = [];
  for (const { spec, row } of found) {
    const [table, field] = spec.split('.');
    const known = await page.run(`(() => { const g = window.__EFFORTLESS_EXPLAINER__.rulebook[${JSON.stringify(table)}]; return !!g && g.schema.some((f) => f.name === ${JSON.stringify(field)}); })()`);
    if (!known) bad.push(`${spec} is not a field of the explainer's rulebook`);
    else if (!(rows[table] || []).some((r) => Object.values(r).some((v) => String(v) === String(row)))) bad.push(`${spec} names row ${row}, which ${table} does not have`);
  }
  assert.deepEqual([...new Set(bad)], [], 'every mark opens onto a real field and a real row');
  return found;
}

const wording = (cells) => cells.filter((c) => WORDING.test(c.field)).map((c) => `${c.table}.${c.field}`);

test('tab 1: a conclusion opens onto the rule behind it, not the words of its card', async () => {
  const PORT = 43281;
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/index.html`);
  try {
    await app.api('POST', '/api/rules/chain/switch', { on: true });
    await page.until(`document.body.dataset.engine && document.querySelector('#steps [aria-current="page"]')`, 'her page');
    await page.run(`location.reload()`);
    await page.until(`[...document.querySelectorAll('#inferred li')].some((li) => li.textContent.includes('Marvin') && li.textContent.includes('Stan'))`, 'Marvin is grandparent of Stan');

    const found = await everyMarkOpens(page, await app.api('GET', '/api/rows'));
    // The conclusion's own words are the mark; the card under it, which words how it was worked out, is not one.
    const conclusion = await page.run(`(() => { const li = [...document.querySelectorAll('#inferred li')].find((x) => x.textContent.includes('Marvin') && x.textContent.includes('Stan')); const m = li.querySelector('[data-er-dag]'); return { spec: m.dataset.erDag, row: m.dataset.erRow, onTheTriple: !!m.querySelector('.triple') || m.classList.contains('triple'), marksInCard: li.querySelectorAll('.why [data-er-dag]').length }; })()`);
    assert.equal(conclusion.spec, 'Statements.Holds', 'the conclusion opens as the fact that holds');
    assert.equal(conclusion.row, 'Marvin|isGrandparentOf|Stan');
    assert.equal(conclusion.marksInCard, 0, 'the card that words how it was worked out opens nothing');
    assert.ok(found.every((m) => m.spec !== 'Firings.CardText'), 'nothing on the page opens a card\'s sentence');

    const cells = await page.run(drill(conclusion.spec, conclusion.row));
    assert.deepEqual(wording(cells), [], 'nothing behind a conclusion is a field that only words a fact');
    // The chain rule is on, and the two parent facts it needs hold: they are in what opens.
    assert.ok(cells.some((c) => c.table === 'Rules' && c.field === 'IsEnabled' && c.value === true), 'the rule that is switched on');
    assert.ok(cells.some((c) => c.table === 'Statements' && c.field === 'IsStated' && c.value === true), 'and what somebody stated');
  } finally {
    app.stop();
    await page.close();
  }
});

test('tab 4: the model opens every derived value, and a conclusion opens onto the parenthoods that meet', async () => {
  const PORT = 43282;
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  for (const rule of ['inverse', 'symmetric', 'chain', 'domain', 'disjoint', 'subproperty', 'transitive', 'subclass']) await app.api('POST', `/api/rules/${rule}/switch`, { on: false });   // (every rule is on in version 1: the chain is switched on below)
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 8`, 'the town');
    await page.run(`document.querySelector('#rules input[data-rule="ChainIsOn"]').click()`);
    await page.until(`[...document.querySelectorAll('#inferences li[data-light]')].some((li) => li.textContent.includes('Stan'))`, 'the chain rule concludes a grandparent of Stan');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');
    await page.until(`document.querySelectorAll('[data-er-dag]').length > 50`, 'the page marks its derived values');

    const found = await everyMarkOpens(page, await app.api('GET', '/api/sdlaf/rows'));
    const specs = new Set(found.map((m) => m.spec));
    for (const spec of ['Grandparenthoods.IsConcluded', 'Reasoning.CountOfConclusions', 'Individuals.GrandchildCount']) assert.ok(specs.has(spec), `the page opens ${spec}`);

    const conclusion = await page.run(`(() => { const li = [...document.querySelectorAll('#inferences li[data-light]')].find((x) => x.textContent.includes('Marvin') && x.textContent.includes('Stan')); const m = li.querySelector('[data-er-dag]'); return { spec: m.dataset.erDag, row: m.dataset.erRow }; })()`);
    assert.equal(conclusion.spec, 'Grandparenthoods.IsConcluded', 'the conclusion opens as the model\'s own flag');
    const cells = await page.run(drill(conclusion.spec, conclusion.row));
    assert.deepEqual(wording(cells), [], 'nothing behind it is a field that only words a fact');
    // Marvin is parent of Randy, Randy is parent of Stan, and the two meet at Randy: the rule in three cells.
    const has = (table, field) => cells.some((c) => c.table === table && c.field === field);
    for (const [table, field] of [['Grandparenthoods', 'Links'], ['Grandparenthoods', 'UpperHolds'], ['Grandparenthoods', 'LowerHolds'], ['Parenthoods', 'IsStatedAsParentOf'], ['Reasoning', 'ChainIsOn']]) assert.ok(has(table, field), `${table}.${field} is behind it`);
  } finally {
    app.stop();
    await page.close();
  }
});
