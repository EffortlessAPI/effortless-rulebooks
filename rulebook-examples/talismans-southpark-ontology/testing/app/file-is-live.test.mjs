// The rulebook page shows the rulebook of the rows here (owner, 2026-12-13: "the rulebook does NOT match the current town. It is like just the original
// default v1 version"): an individual added and not yet saved is in it, on the ontology's page and on the model's; the file as it is saved is one link away.
//
// Run: node --test testing/app/file-is-live.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43398;
const shows = (needle) => `[...document.querySelectorAll('#code .j-line code')].some((c) => c.textContent.includes(${JSON.stringify(needle)}))`;

test('the rulebook page shows the rows here, unsaved changes included; the saved file is one link away', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const world = (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].ReasoningId;
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: 'ZzNewcomer', Label: 'ZzNewcomer', SortOrder: 99, Reasoning: world } }] });
    for (const [form, needle] of [['sdlaf', '"IndividualId": "ZzNewcomer"'], ['ontology', '"ThingId": "ZzNewcomer"']]) {
      const page = await openPage(`http://127.0.0.1:${PORT}/file.html?form=${form}`);
      try {
        await page.until(`document.querySelectorAll('#code .j-line').length > 50`, `${form}: the rulebook, shown`);
        await page.run(`(() => { const t = document.getElementById('tables-too'); if (!t.checked) t.click(); return true; })()`);
        await page.until(shows(needle), `${form}: the new individual is in the rulebook shown`);
        assert.match(await page.run(`document.getElementById('other').textContent`), /saved/i, `${form}: the saved file is one link away`);
        assert.match(await page.run(`document.getElementById('other').getAttribute('href')`), /saved/, 'and it is a link to the file as saved');
      } finally { await page.close(); }
      const saved = await openPage(`http://127.0.0.1:${PORT}/file.html?form=${form}&saved`);
      try {
        await saved.until(`document.querySelectorAll('#code .j-line').length > 50`, `${form}: the saved file, shown`);
        await saved.run(`(() => { const t = document.getElementById('tables-too'); if (!t.checked) t.click(); return true; })()`);
        await new Promise((r) => setTimeout(r, 500));
        assert.equal(await saved.run(shows(needle)), false, `${form}: the file as saved has no newcomer`);
      } finally { await saved.close(); }
    }
  } finally { app.stop(); }
});
