// Four small things a film of the first stop found (2026-12-14): a card offers only what is ticked; a ring at the top of the "not linked yet" row can be
// grabbed; the Town panel's header and message never cover the row scrolled under them.
//
// Run: node --test testing/app/card-and-panel-fixes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43691;

test('a card offers "has age" only while it is ticked; a ring at the top of the not-linked-yet row is grabbable', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const graph = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?frame=graph&backend=typescript`);
  const cards = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await graph.size(1300, 1000);
    await app.api('POST', '/api/town/reset/empty-town');
    await graph.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await graph.until(`document.getElementById('join-open') && !document.getElementById('join-open').hidden`, 'the plus');
    for (const who of ['Randy', 'Stan']) {
      await graph.run(`document.getElementById('join-open').click()`);
      await graph.until(`document.querySelector('[data-plus-join="${who}"]')`, `${who} in the plus`);
      await graph.run(`document.querySelector('[data-plus-join="${who}"]').click()`);
      await graph.until(`document.querySelector('#graph [data-node="${who}"]')`, `${who} on the graph`);
    }
    // 3. the ring's top is the ring, not the caption over it
    const hit = await graph.run(`(() => { const r = document.querySelector('#graph [data-node="Randy"] .ring').getBoundingClientRect();
      const el = document.elementFromPoint(r.left + r.width / 2, r.top + 2); return !!(el && el.closest('.ring')); })()`);
    assert.equal(hit, true, 'the top of Randy\'s ring takes the pointer');
    // 1. the card: nothing about age while has age is off
    const age = (await app.api('GET', '/api/sdlaf')).tables.PropertyDefinitions.rows.find((r) => r.PropertyDefinitionId === 'hasAge');
    assert.equal(age.IsDefined, false, 'the empty town has has-age switched off');
    await cards.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await cards.until(`document.querySelectorAll('#cards .person').length > 0`, 'the cards');
    assert.equal(await cards.run(`document.querySelectorAll('#cards .person [data-attr]:not([data-attr="Label"])').length`), 0, 'no attribute box on a card while its property is off');
  } finally { await graph.close(); await cards.close(); app.stop(); }
});

test('the Town panel\'s header does not cover what is scrolled to the top of it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf.html?frame=town&backend=typescript`);
  try {
    await page.size(640, 764);
    await app.api('POST', '/api/town/reset/empty-town');
    await page.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await page.until(`document.getElementById('town-save-name')`, 'the unsaved row');
    // a saved version puts a message in the header; it is that message that covered the row scrolled under it
    await page.run(`(() => { const n = document.getElementById('town-save-name'); n.value = 'a name'; n.dispatchEvent(new Event('input')); document.getElementById('town-save').click(); })()`);
    await page.until(`(document.getElementById('message')?.textContent || '').trim().length > 0`, 'the message after Save');
    const hits = await page.run(`(() => [...document.querySelectorAll('#town-pop [data-rule], #town-pop [data-define]')].slice(0, 6).map((el) => { const li = el.closest('li') || el;
      li.scrollIntoView({ block: 'start' }); const r = li.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + 6, r.top + r.height / 2); return !!hit && li.contains(hit); }))()`);
    assert.ok(hits.length > 0 && hits.every(Boolean), `each pick scrolled to the top is what a click lands on (${hits})`);
  } finally { await page.close(); app.stop(); }
});
