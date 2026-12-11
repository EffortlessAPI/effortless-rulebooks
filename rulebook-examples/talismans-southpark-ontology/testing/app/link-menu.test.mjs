// The menu a drop from one individual onto another opens (beside a stop, on the graph): it is there when the pointer is let go, and its kinds of link
// are always in the same order (by what they say), whichever way the menu was opened.
//
// Run: node --test testing/app/link-menu.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('a drop onto another individual opens the menu at once, and its links are in order', async () => {
  const app = await startApp({ engine: 'typescript', port: 43283 });
  const page = await openPage('http://127.0.0.1:43283/sdlaf.html?frame=graph');
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelector('#graph [data-node="Marvin"]') && document.querySelector('#graph [data-node="Kyle"]')`, 'the graph');
    const ring = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Marvin"] .ring').getBoundingClientRect(); return [r.right - 2, r.y + r.height / 2]; })()`);
    const to = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Kyle"] .shape').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.drag(ring[0], ring[1], to[0], to[1]);
    // Straight away: no further movement of the pointer.
    const menu = await page.run(`(() => { const m = document.getElementById('link-menu'); return m && !m.hidden ? [...m.querySelectorAll('[data-link-as]:not([data-link-instead])')].map((b) => b.textContent.replace(/^Marvin | Kyle$/g, '')) : null; })()`);
    assert.ok(menu && menu.length > 3, `the menu is up when the pointer is let go: ${menu}`);
    const sorted = [...menu].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    assert.deepEqual(menu, sorted, `in the same order every time: ${menu}`);
  } finally { await page.close(); app.stop(); }
});
