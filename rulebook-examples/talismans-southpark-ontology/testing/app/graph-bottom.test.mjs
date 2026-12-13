// The town's graph beside a stop (owner, 2026-12-13, on a screenshot of his app: the legend, the rule switches and the settings at the foot
// of the page took "3 inches (and growing)" and left the graph short above them): "compress that bottom section so that it is just pinned at
// the bottom of that page, and the graph can take as much room as is left, after a scrolling right panel to describe the rules".
// So in a frame wider than tall the key, the rule switches and the settings are one small block against the bottom of the frame, the graph
// and what follows fill all the height above it, and the page does not scroll.
//
// Run: node --test testing/app/graph-bottom.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const boxes = `(() => { const r = (q) => { const b = document.querySelector(q).getBoundingClientRect(); return { t: b.top, b: b.bottom, h: b.height }; };
  const foot = ['.key', '#alarms', '.rulebox'].map((q) => document.querySelector(q)).filter(Boolean).map((e) => e.getBoundingClientRect()).filter((b) => b.height > 0);
  return { graph: r('#graph'), lists: r('.town-main'), rules: r('.rulebox'), footTop: Math.min(...foot.map((b) => b.top)), footBottom: Math.max(...foot.map((b) => b.bottom)),
    vh: innerHeight, scrolls: document.scrollingElement.scrollHeight > innerHeight + 1 }; })()`;

test('beside a stop the key, the rule switches and the settings are one small block at the bottom, and the graph takes the height that is left', async () => {
  const app = await startApp({ engine: 'typescript', port: 43319 });
  const page = await openPage('http://127.0.0.1:43319/v1/sdlaf.html?frame=graph');
  try {
    for (const [w, h] of [[1000, 800], [1000, 1000]]) {
      await page.size(w, h);
      await page.until(`document.querySelector('#graph [data-node="Stan"]') && document.querySelector('#inferences li') && document.querySelector('.rulebox li')`, 'the graph, what follows and the rules');
      await new Promise((r) => setTimeout(r, 600));
      const b = await page.run(boxes);
      assert.ok(!b.scrolls, `${w}x${h}: the page does not scroll: ${JSON.stringify(b)}`);
      assert.ok(b.footBottom >= b.vh - 14, `${w}x${h}: the block is pinned at the bottom of the frame: ${JSON.stringify(b)}`);
      assert.ok(b.footBottom - b.footTop <= 110, `${w}x${h}: the block is small (${Math.round(b.footBottom - b.footTop)} px): ${JSON.stringify(b)}`);
      assert.ok(b.graph.b >= b.footTop - 14, `${w}x${h}: the graph reaches down to the block: ${JSON.stringify(b)}`);
      assert.ok(b.lists.b >= b.footTop - 14, `${w}x${h}: and so does what follows, which scrolls on its own: ${JSON.stringify(b)}`);
    }
  } finally { await page.close(); app.stop(); }
});
