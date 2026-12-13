// A portrait nobody wears yet can join the town (owner, 2026-12-13: "a list of portraits and then add a new individual with that portrait pre-selected if they
// have not joined the town yet"): under the town's graph the portraits that no individual has wait in a row, and one click adds a new individual who wears it.
// The portraits are rows of the portraits table (FactPatterns kind portraits) and the person a row of the individuals', stated back as her fact; nothing is
// named in the page.
//
// Run: node --test testing/app/graph-join.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43392;

test('portraits nobody wears wait under the graph, and one click adds a new individual wearing it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('#graph [data-node="Randy"]')`, 'the graph');
    const waiting = await page.run(`[...document.querySelectorAll('#graph [data-join]')].map((g) => g.dataset.join)`);
    const view = await app.api('GET', '/api/sdlaf');
    const worn = new Set(view.tables.Individuals.rows.map((r) => r.Portrait).filter(Boolean));
    const unworn = view.tables.Portraits.rows.filter((r) => !worn.has(r.PortraitId)).map((r) => r.PortraitId);
    assert.ok(unworn.length >= 2, 'the seed has portraits nobody wears');
    assert.deepEqual(waiting, unworn, 'every portrait nobody wears waits, in its own order, and no other');
    assert.ok(!waiting.includes('Randy'), 'a portrait somebody wears does not');
    assert.ok((await page.run(`document.querySelector('#graph [data-join="${waiting[0]}"] title').textContent`)).startsWith('Add '), 'each says what a click does');

    const first = waiting[0], name = view.tables.Portraits.rows.find((r) => r.PortraitId === first).DisplayName.split(' ')[0];
    const [x, y] = await page.run(`(() => { const r = document.querySelector('#graph [data-join="${first}"] .rim').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await page.click(x, y);
    await page.until(`document.querySelector('#graph [data-node="${name}"]') && !document.querySelector('#graph [data-join="${first}"]')`, `${name} joins and leaves the row`);
    assert.equal(await page.run(`document.querySelectorAll('#graph [data-join]').length`), unworn.length - 1, 'one fewer waits');
    // The person is the town's, wearing that portrait, and is the ontology's too (stated back as her fact).
    const after = await app.api('GET', '/api/sdlaf');
    const made = after.tables.Individuals.rows.find((r) => r.Label === name);
    assert.ok(made && made.Portrait === first, `${name} wears ${first}`);
    const things = await app.api('GET', '/api/admin/tables/Things');
    assert.ok(things.rows.some((r) => r.Label === name && r.Portrait === first), 'and so does the ontology\'s individual');
  } finally { await page.close(); app.stop(); }
});
