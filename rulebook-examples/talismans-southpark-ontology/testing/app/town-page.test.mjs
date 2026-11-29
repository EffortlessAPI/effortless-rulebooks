// The town page itself (app/public/sdlaf.js) in a real browser: what a person does with the
// mouse on the third view, and that her page shows it.
//
// Run: node --test testing/app/town-page.test.mjs
// Nothing here writes the project's rulebooks or databases: the app runs on temporary copies,
// and every request names the TypeScript engine.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PROJECT, startApp, committedHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const HUB = committedHub();   // the rulebook as the repo commits it, never the project's own file
function copyOfHub() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-town-page-'));
  const file = path.join(dir, path.basename(HUB));
  fs.copyFileSync(HUB, file);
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
