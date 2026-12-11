// Hovering a stated fact in the graph's "What is stated" lights that link and its two people (and dims the rest), as hovering a conclusion in
// "What follows" does. It used to dim everything but the subject: only a concluded link was found.
//
// Run: node --test testing/app/light-stated.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('a stated fact hovered lights its link and both its people; the rest steps back', async () => {
  const app = await startApp({ engine: 'typescript', port: 43281 });
  const page = await openPage('http://127.0.0.1:43281/sdlaf.html?frame=graph');
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelectorAll('#stated li[data-light]').length > 0 && document.querySelector('#graph [data-node="Stan"]')`, 'the graph and the stated facts');
    const li = await page.run(`(() => { const l = [...document.querySelectorAll('#stated li[data-light]')].find((x) => x.dataset.light === 'fact:Randy|isParentOf|Stan'); return l ? l.dataset.light : null; })()`);
    assert.equal(li, 'fact:Randy|isParentOf|Stan', 'Randy is parent of Stan is stated');
    await page.run(`document.querySelector('#stated li[data-light="fact:Randy|isParentOf|Stan"]').dispatchEvent(new PointerEvent('pointerover', { bubbles: true }))`);
    const lit = await page.run(`({ lighting: document.getElementById('graph').classList.contains('lighting'), edges: [...document.querySelectorAll('#graph .edge.lit')].map((e) => e.getAttribute('data-edge')), nodes: [...document.querySelectorAll('#graph .node.lit')].map((n) => n.getAttribute('data-node')).sort() })`);
    assert.deepEqual(lit.edges, ['Randy|isParentOf|Stan'], 'the link is lit');
    assert.deepEqual(lit.nodes, ['Randy', 'Stan'], 'and the two people');
    assert.ok(lit.lighting, 'the rest steps back');
  } finally { await page.close(); app.stop(); }
});

test('a line of the graph\'s lists wraps and never clips, so its provenance badge is always whole; the hover card has its grip in a pane of this width', async () => {
  const app = await startApp({ engine: 'typescript', port: 43285 });
  const page = await openPage('http://127.0.0.1:43285/sdlaf.html?frame=graph');
  try {
    await page.size(700, 900);
    await page.until(`document.querySelectorAll('#stated li').length > 0 && window.EffortlessExplainer`, 'the lists and the explainer');
    assert.deepEqual(await page.run(`(() => { const s = getComputedStyle(document.querySelector('#stated li')); return [s.overflow, s.whiteSpace]; })()`), ['visible', 'normal'], 'a long line wraps; nothing is cut off');
    assert.equal(await page.run(`window.EffortlessExplainer.cardSizeApplies()`), true, 'the hover card can be resized in a pane of 700px (the grip)');
  } finally { await page.close(); app.stop(); }
});

test('What is stated, What follows and What is defined are in alphabetical order', async () => {
  const app = await startApp({ engine: 'typescript', port: 43287 });
  for (const rule of ['inverse', 'symmetric', 'domain', 'subclass']) await app.api('POST', `/api/rules/${rule}/switch`, { on: true });          // so there is a good deal that follows
  const page = await openPage('http://127.0.0.1:43287/sdlaf.html?frame=graph');
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelectorAll('#stated li').length > 3 && document.querySelectorAll('#inferences li:not(.none)').length > 3`, 'the lists');
    for (const id of ['stated', 'inferences', 'defined']) {
      const lines = await page.run(`[...document.querySelectorAll('#${id} li:not(.none)')].map((li) => li.textContent.replace(/\\s+/g, ' ').trim())`);
      const sorted = [...lines].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true }));
      assert.deepEqual(lines, sorted, `${id} is in order: ${lines.join(' | ')}`);
    }
  } finally { await page.close(); app.stop(); }
});
