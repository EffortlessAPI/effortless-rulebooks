// The town's graph in a frame taller than wide (a phone, or the vertical shorts: owner, 2026-12-12, "put the graph at the
// top of the page, and the rules at the bottom, so that everything gets highlighted when we hover over the 3 parts of each
// relevant triple"): the graph across the top, what is stated and what follows under it, the rule switches at the bottom.
// A frame wider than tall keeps what follows to the right of the graph, as every stop has it.
//
// Run: node --test testing/app/graph-portrait.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const boxes = `(() => { const r = (q) => { const b = document.querySelector(q).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }; };
  return { graph: r('#graph'), lists: r('.town-main'), rules: r('.rulebox'), vw: innerWidth }; })()`;

test('a tall frame puts the graph on top, the lists under it and the rules at the bottom; a wide one keeps them side by side', async () => {
  const app = await startApp({ engine: 'typescript', port: 43309 });
  const page = await openPage('http://127.0.0.1:43309/v1/sdlaf.html?frame=graph');
  try {
    await page.size(760, 1180);
    await page.until(`document.querySelector('#graph [data-node="Stan"]') && document.querySelector('#inferences li')`, 'the graph and what follows');
    const tall = await page.run(boxes);
    assert.ok(tall.graph.b <= tall.lists.t + 1, `the graph is above the lists: ${JSON.stringify(tall)}`);
    assert.ok(tall.lists.b <= tall.rules.t + 1, `the rules are under the lists: ${JSON.stringify(tall)}`);
    assert.ok(tall.graph.w >= 0.9 * tall.vw && tall.lists.w >= 0.85 * tall.vw, `both take the frame's width: ${JSON.stringify(tall)}`);
    assert.ok(tall.graph.h >= 300 && tall.lists.h >= 200, `each has room: ${JSON.stringify(tall)}`);

    await page.size(1100, 760);
    await new Promise((r) => setTimeout(r, 600));
    const wide = await page.run(boxes);
    assert.ok(wide.lists.l >= wide.graph.r - 1, `wide, what follows is to the right of the graph: ${JSON.stringify(wide)}`);
  } finally { await page.close(); app.stop(); }
});
