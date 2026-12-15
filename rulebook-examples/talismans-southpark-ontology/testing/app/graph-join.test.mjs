// The graph beside a stop has three buttons (owner, 2026-12-13): Clear graph (her page's own button: every fact off), Everyone leaves town, and Move to town, which
// opens the list of the portraits nobody wears yet (big, and not there until it is asked for); one click on a portrait adds a new individual wearing it. The
// portraits are rows of the portraits table (FactPatterns kind portraits) and the person a row of the individuals', stated back as her fact.
//
// Run: node --test testing/app/graph-join.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43392;
const visible = (selector) => `(() => { const e = document.querySelector('${selector}'); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; })()`;
const centre = (selector) => `(() => { const r = document.querySelector('${selector}').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;

// An arrow drawn from somebody's ring and dropped on the empty canvas offers the people who could join the town (owner, 2026-12-13): the one picked joins, and the
// menu of what links the two comes next, as for an arrow dropped on somebody who is there.
test('an arrow dropped on the empty canvas pops up the people list, as the plus does (not the whole town), and the one picked is linked from where it was drawn', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('#graph [data-node="Randy"]')`, 'the graph');
    const view = await app.api('GET', '/api/sdlaf');
    const worn = new Set(view.tables.Individuals.rows.map((r) => r.Portrait).filter(Boolean));
    const unworn = view.tables.Portraits.rows.filter((r) => !worn.has(r.PortraitId)).sort((a, b) => a.SortOrder - b.SortOrder).map((r) => r.PortraitId);
    const first = unworn[0], name = first.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
    const [rx, ry] = await page.run(`(() => { const r = document.querySelector('#graph [data-link-from="Randy"]').getBoundingClientRect(); return [r.left + 1, r.top + r.height / 2]; })()`);
    const [tx, ty] = await page.run(`(() => { const r = document.getElementById('graph').getBoundingClientRect(); return [r.right - 30, r.top + 30]; })()`);
    assert.equal(await page.run(`document.elementFromPoint(${tx}, ${ty}).closest('[data-node]')`), null, 'the place it is dropped on is empty canvas');
    await page.drag(rx, ry, tx, ty);
    await page.until(`!document.getElementById('join-pop').hidden`, 'the people list pops up');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#join-pop [data-plus-join]')].map((b) => b.dataset.plusJoin)`), unworn, 'the portraits nobody wears, as the plus lists them');
    const box = await page.run(`(() => { const r = document.getElementById('join-pop').getBoundingClientRect(); return [r.left, r.right, window.innerWidth]; })()`);
    assert.ok(box[0] >= 0 && box[1] <= box[2] + 1, `the list lies inside the frame (left ${box[0]}, right ${box[1]}, frame ${box[2]})`);
    const [px, py] = await page.run(`(() => { const r = document.querySelector('#join-pop [data-plus-join="${first}"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await page.click(px, py);
    await page.until(`document.querySelector('#graph [data-node="${first}"]')`, `${name} joins`);
    await page.until(`(() => { const m = document.getElementById('link-menu'); return m && !m.hidden && m.textContent.includes('${name}') && m.textContent.includes('Randy'); })()`, 'and the menu of what links Randy and them comes next');
    assert.equal(await page.run(`document.getElementById('join-pop').hidden`), true, 'the list goes: it was for this one person');
  } finally { await page.close(); app.stop(); }
});

// The plus on the graph's bar (owner, 2026-12-13: "a plus in the top right corner that JUST brings up the list of remaining portraits to add someone to the canvas").
test('the plus on the graph bar lists the portraits nobody wears, and one click adds that person', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4 });
  const page = await openPage(`http://127.0.0.1:${PORT + 4}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('join-open')`, 'the graph and its plus');
    const view = await app.api('GET', '/api/sdlaf');
    const worn = new Set(view.tables.Individuals.rows.map((r) => r.Portrait).filter(Boolean));
    const unworn = view.tables.Portraits.rows.filter((r) => !worn.has(r.PortraitId)).sort((a, b) => a.SortOrder - b.SortOrder).map((r) => r.PortraitId);
    assert.equal(await page.run(`document.getElementById('join-pop').hidden`), true, 'closed until asked for');
    assert.equal(await page.run(`document.querySelector('#graph-bar').lastElementChild.dataset.pop`), 'help');
    await page.run(`document.getElementById('join-open').click()`);
    await page.until(`!document.getElementById('join-pop').hidden`, 'the list');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#join-pop [data-plus-join]')].map((b) => b.dataset.plusJoin)`), unworn, 'exactly the portraits nobody wears, and no other');
    const first = unworn[0];
    await page.run(`document.querySelector('#join-pop [data-plus-join="${first}"]').click()`);
    await page.until(`document.querySelector('#graph [data-node="${first}"]') && document.getElementById('join-pop').hidden`, 'added, and the list goes');
    assert.ok((await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.some((r) => r.Portrait === first));
    assert.ok(!(await page.run(`[...document.querySelectorAll('#join-pop [data-plus-join]')].some((b) => b.dataset.plusJoin === '${first}')`)), 'and is no longer on the list');
  } finally { await page.close(); app.stop(); }
});

// An edge drawn with the right button (owner, 2026-12-13: "When right clicking to add a new edge, when dropping it does not immediately show the menu ...
// not until at least 1 mouse move after that"): the browser asks the page for its own context menu as soon as the right button goes down, and a page that
// leaves it alone gets the browser's menu, which takes the mouse until it is dismissed, so the menu of the link to be made was not seen until the mouse moved.
// The graph's own pointer is the page's: the browser's menu is never wanted over it.
test('an edge drawn with the right button leaves the browser\'s own menu out of it, and its menu is there at the drop', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('#graph [data-node="Randy"]')`, 'the graph');
    await page.run(`window.__contextmenu = []; document.addEventListener('contextmenu', (e) => window.__contextmenu.push(e.defaultPrevented)); true`);
    const [rx, ry] = await page.run(`(() => { const r = document.querySelector('#graph [data-link-from="Randy"]').getBoundingClientRect(); return [r.left + 1, r.top + r.height / 2]; })()`);
    const [tx, ty] = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Marvin"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await page.drag(rx, ry, tx, ty, { button: 'right' });
    assert.equal(await page.run(visible('#link-menu')), true, 'the menu of the link is there when the button is let go');
    const asked = await page.run('window.__contextmenu');
    assert.ok(asked.length > 0 && asked.every(Boolean), `the browser's own menu was asked for (${asked.length} time(s)) and every time refused (${JSON.stringify(asked)})`);
  } finally { await page.close(); app.stop(); }
});

// The object of a fact stated on a card (owner, 2026-12-13: "the dropdown when setting an object should assume that it is an individual if it matches one of
// the named portraits in the rulebook"): the suggestions offer the portraits nobody wears, and a name that is one of them is that individual, wearing it.
test('a name typed as the object of a fact that is a portrait nobody wears is that individual, wearing the portrait', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/sdlaf.html?backend=typescript`);
  try {
    await page.size(1300, 1100);
    await page.until(`document.querySelector('.person[data-id="Randy"] form[data-add]')`, 'Randy\'s card');
    const view = await app.api('GET', '/api/sdlaf');
    const worn = new Set(view.tables.Individuals.rows.map((r) => r.Portrait).filter(Boolean));
    const waiting = view.tables.Portraits.rows.filter((r) => !worn.has(r.PortraitId)).map((r) => r.PortraitId.replace(/([a-z0-9])([A-Z])/g, '$1 $2'));
    assert.ok(waiting.includes('Cartman'), 'the seed has a portrait nobody wears: Cartman');
    const offered = await page.run(`[...document.querySelectorAll('#names option')].map((o) => o.value)`);
    for (const w of waiting) assert.ok(offered.includes(w), `${w} is offered as an object`);
    await page.run(`(() => { const f = document.querySelector('.person[data-id="Randy"] form[data-add]'); f.querySelector('select').value = 'isFriendOf'; f.querySelector('input[type="text"]').value = 'cartman'; f.requestSubmit(); return true; })()`);
    await page.until(`document.querySelector('#graph [data-node="Cartman"]') || document.querySelector('.person[data-id="Cartman"]')`, 'Cartman is in town');
    const after = await app.api('GET', '/api/sdlaf');
    const cartman = after.tables.Individuals.rows.find((r) => r.Label === 'Cartman');
    assert.ok(cartman, 'Cartman is an individual of the town');
    assert.equal(cartman.Portrait, 'Cartman', 'wearing his portrait');
    assert.ok(after.tables.Friendships.rows.some((r) => [r.FriendA, r.FriendB].includes(cartman.IndividualId) && [r.FriendA, r.FriendB].includes('Randy')), 'and Randy is his friend');
  } finally { await page.close(); app.stop(); }
});

// Everyone leaves town, from the plus's list (owner, 2026-12-15: "This popup should have a link to make everyone leave town (and should confirm that action
// before completing it)"): the first click only asks, Cancel leaves the town as it was, and Yes takes everybody out.
test('the plus\'s list ends with Everyone leaves town, which asks first and only Yes empties the town', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 5 });
  const page = await openPage(`http://127.0.0.1:${PORT + 5}/sdlaf.html?frame=graph&backend=typescript`);
  const people = async () => (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.length;
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('join-open')`, 'the graph and its plus');
    const before = await people();
    assert.ok(before > 0);
    await page.run(`document.getElementById('join-open').click()`);
    await page.until(`!document.getElementById('join-pop').hidden && document.getElementById('join-leave-all')`, 'the list, with Everyone leaves town at its foot');
    await page.run(`document.getElementById('join-leave-all').click()`);
    await page.until(`document.getElementById('join-leave-yes') && document.getElementById('join-leave-no')`, 'it asks first');
    assert.equal(await page.run(`document.getElementById('join-pop').hidden`), false, 'the list stays open while it asks');
    assert.equal(await people(), before, 'asking takes nobody out');
    await page.run(`document.getElementById('join-leave-no').click()`);
    await page.until(`document.getElementById('join-leave-all') && !document.getElementById('join-leave-yes')`, 'Cancel goes back to the link');
    assert.equal(await people(), before, 'Cancel takes nobody out');
    await page.run(`document.getElementById('join-leave-all').click()`);
    await page.until(`document.getElementById('join-leave-yes')`, 'asked again');
    await page.run(`document.getElementById('join-leave-yes').click()`);
    const until = Date.now() + 15000;
    while (await people() && Date.now() < until) await new Promise((r) => setTimeout(r, 200));
    assert.equal(await people(), 0, 'Yes takes everybody out of town');
    await page.until(`document.getElementById('join-pop').hidden`, 'and the list goes');
  } finally { await page.close(); app.stop(); }
});
