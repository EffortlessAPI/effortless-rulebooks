// The explainer page itself (app/public/app.js) in a real browser: tab 1 of the four.
//
// Run: node --test testing/app/explainer-page.test.mjs
// Nothing here writes the project's rulebooks or databases: the app runs on a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43279;
const env = { SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };

// Owner, 2026-11-29: "There don't really need to be any differences between the original app page
// (tab 1) and the 'This page' tab ... It FEELS very duplicate." Tab 1 is one page: her layout, the
// header every page wears, and the rulebook's numbers you can hover. A first visit starts on the
// rulebook's default engine (TypeScript: her page runs in the browser); the header's engine then
// computes it, as it computes every other tab. The old links (?step=1, ?step=2) land on it.
test('Tab 1 is one page: her explainer, with the header, on the engine picked there', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/?step=2`);
  try {
    await page.until(`document.body.dataset.engine && document.querySelector('#steps [aria-current="page"]')`, 'the page names the engine computing it');
    assert.equal(await page.run(`location.pathname + location.search`), '/', 'an old link lands on tab 1');
    assert.equal(await page.run(`document.body.dataset.engine`), 'typescript', 'a first visit: TypeScript');
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"] .long').textContent`), "1 · Talisman's explainer");
    assert.equal(await page.run(`document.querySelectorAll('#steps .step').length`), 4, 'four tabs');
    assert.equal(await page.run(`!!document.getElementById('bar').offsetParent && !!document.getElementById('save').offsetParent`), true, 'the engine and Save are on tab 1 too');
    assert.equal(await page.run(`document.querySelectorAll('#hood-line [data-er-dag]').length`), 3, 'the town in three numbers, each one you can hover');
    assert.equal(await page.run(`!!document.querySelector('[data-mode], .tools-only, #hood-counts')`), false, 'no second mode of the page');

    // Pick OWL in the header: tab 1 is computed by it, and stays on it after a reload.
    await page.run(`document.querySelector('#engines [data-engine="owl"]').click()`);
    await page.until(`document.body.dataset.engine === 'owl'`, 'tab 1 on OWL');
    await page.run(`(window.before = true, location.href = '/?step=1')`);
    await page.until(`!window.before && document.body.dataset.engine && location.search === ''`, 'tab 1 again');
    assert.equal(await page.run(`document.body.dataset.engine`), 'owl', 'the engine picked is kept');
  } finally {
    app.stop();
    await page.close();
  }
});
