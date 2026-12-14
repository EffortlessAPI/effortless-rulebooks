// The town's graph beside a stop (owner, 2026-12-13: "organize the graph at (or near) the top of the page ... we can expand the graph down ... multi-select
// items and drag them around as a group ... a lot of wasted space"): the picture is at the top of its room and as tall as it is, the rules come up under
// it, it grows down when somebody is dragged below it, and a group (Shift or Ctrl-click, or a box drawn on the canvas) is dragged together.
//
// Run: node --test testing/app/graph-group.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43391;
const centre = (id) => `(() => { const r = document.querySelector('#graph [data-node="${id}"] .shape').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;
const viewBox = `document.getElementById('graph').viewBox.baseVal.height`;
const escape = `document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`;

test('the graph is at the top of its room; it grows down; a group is dragged together', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.querySelector('#graph [data-node="Sharon"]')`, 'the graph');
    // The picture is at the top of its room, never centred in it, and starts right under the totals. (How tall the room is, and where the rule switches
    // are, is the frame's own layout: framed.css.)
    const room = await page.run(`(() => { const s = document.getElementById('graph'); return [Math.round(s.getBoundingClientRect().top - document.querySelector('.headline').getBoundingClientRect().bottom), s.getAttribute('preserveAspectRatio')]; })()`);
    assert.ok(room[0] <= 24, `the picture starts right under the totals (${room[0]}px under them)`);
    assert.equal(room[1], 'xMidYMin meet', 'and at the top of what room it has');

    // A group: Shift-click two, drag one, and the other goes the same way.
    const [rx, ry] = await page.run(centre('Randy')), [sx, sy] = await page.run(centre('Sharon'));
    await page.click(rx, ry, { modifiers: 8 });
    await page.click(sx, sy, { modifiers: 8 });
    assert.equal(await page.run(`document.querySelectorAll('#graph .node.grouped').length`), 2, 'Randy and Sharon are a group');
    await page.drag(rx, ry, rx + 40, ry + 90);
    const [rx2, ry2] = await page.run(centre('Randy')), [sx2, sy2] = await page.run(centre('Sharon'));
    assert.ok(Math.abs(rx2 - rx - 40) <= 3 && Math.abs(ry2 - ry - 90) <= 3, `Randy went where he was dragged (${rx2 - rx}, ${ry2 - ry})`);
    assert.ok(Math.abs(sx2 - sx - (rx2 - rx)) <= 3 && Math.abs(sy2 - sy - (ry2 - ry)) <= 3, `and Sharon went with him (${sx2 - sx}, ${sy2 - sy})`);
    await page.run(escape);
    assert.equal(await page.run(`document.querySelectorAll('#graph .node.grouped').length`), 0, 'Escape lets the group go');

    // Dragged below the picture, somebody makes it grow.
    const before = await page.run(viewBox);
    const [mx, my] = await page.run(centre('Marvin'));   // Randy was dragged onto Stan above: Marvin is clear of everybody
    const bottom = await page.run(`Math.min(document.getElementById('graph').getBoundingClientRect().bottom + 160, innerHeight - 4)`);
    await page.drag(mx, my, mx, bottom);
    const after = await page.run(viewBox);
    assert.ok(after > before + 10, `the picture grows down to hold him (${before} -> ${after})`);

    // A box drawn on the canvas gathers everybody in it, and a click on the canvas lets them go.
    await page.run(escape);
    const frame = await page.run(`(() => { const r = document.getElementById('graph').getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; })()`);
    await page.drag(frame[0] + 3, frame[1] + 3, frame[2] - 3, frame[3] - 3);
    const all = await page.run(`document.querySelectorAll('#graph .node:not(.class-node)').length`);
    assert.equal(await page.run(`document.querySelectorAll('#graph .node.grouped').length`), all, 'a box over the whole picture gathers everybody in it');
    await page.click(frame[0] + 3, frame[1] + 3);
    assert.equal(await page.run(`document.querySelectorAll('#graph .node.grouped').length`), 0, 'and a click on the canvas lets them go');
  } finally { await page.close(); app.stop(); }
});
