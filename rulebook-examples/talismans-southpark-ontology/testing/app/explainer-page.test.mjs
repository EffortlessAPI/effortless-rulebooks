// The explainer page itself (app/public/app.js) in a real browser: which engine computes it.
//
// Run: node --test testing/app/explainer-page.test.mjs
// Nothing here writes the project's rulebooks or databases: the app runs on a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43279;
const env = { SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' };

// Owner, 2026-11-28: "Her explainer uses typescript." Talisman's page runs in the browser, so the
// first view is computed by the generated TypeScript, whatever engine was last picked in the tools.
test("Talisman's explainer is computed by TypeScript, even after another engine was picked in the tools", async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/?step=1`);
  try {
    await page.until(`document.body.dataset.engine`, 'the page names the engine computing it');
    assert.equal(await page.run(`document.body.dataset.engine`), 'typescript', 'a first visit: her explainer, on TypeScript');
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"] b').textContent`), "1 · Talisman's explainer");

    // In the tools, someone picks OWL, then goes back to her explainer.
    await page.run(`(localStorage.setItem('erb.backend', 'owl'), location.href = '/?step=2')`);
    await page.until(`document.body.dataset.mode === 'tools' && document.body.dataset.engine === 'owl'`, 'the tools on the engine picked there');
    await page.run(`location.href = '/?step=1'`);
    await page.until(`document.body.dataset.mode === 'original' && document.body.dataset.engine`, 'her explainer again');
    assert.equal(await page.run(`document.body.dataset.engine`), 'typescript', 'her explainer stays on TypeScript');
  } finally {
    app.stop();
    await page.close();
  }
});
