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
    assert.equal(await page.run(`document.querySelector('#steps [aria-current="page"] .long').textContent`), "Talisman's explainer");
    // Owner, 2026-12-03: her explainer and the town are two sides of one coin, with Flip between them; the concept
    // form, the ontology form and the OWL and SHACL follow, down the line.
    assert.equal(await page.run(`document.querySelectorAll('#steps .coin-group .step').length`), 2, 'two faces of the coin');
    assert.equal(await page.run(`document.querySelector('#steps .coin-group .flip').getAttribute('href')`), '/sdlaf.html', 'Flip turns her explainer over to the town');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#steps .down-the-line .step')].map((t) => t.getAttribute('href'))`), ['/concepts.html', '/admin.html', '/owl.html'], 'then down the line');
    assert.equal(await page.run(`!!document.getElementById('bar').offsetParent && !!document.getElementById('save').offsetParent`), true, 'the engine and Save are on tab 1 too');
    assert.equal(await page.run(`document.querySelectorAll('#hood-line [data-er-dag]').length`), 4, 'the town in four answers (facts, conclusions, consistent, nothing left to conclude), each one you can hover');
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

// What this rebuild added to her ontology shows as ours, and with it switched off the page is hers.
// (2026-12-01: two rules her page does not have, Subproperty and Transitive, and the ancestor they conclude.)
test('Tab 1 lists the two added rules apart from her five, and marks what they conclude', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/index.html`);
  try {
    // Every rule is on in version 1 (the full town, 2026-12-13): this test starts where her page does, with every rule off.
    for (const rule of ['inverse', 'symmetric', 'chain', 'domain', 'disjoint', 'subproperty', 'transitive', 'subclass']) await app.api('POST', `/api/rules/${rule}/switch`, { on: false });
    await page.run(`location.reload()`);
    await page.until(`document.querySelectorAll('#rules input[data-rule]').length`, 'her rules');
    assert.equal(await page.run(`document.querySelectorAll('#rules input[data-rule]').length`), 5, 'her five rules, and no other, in her list');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#added-rules-list .rule-name')].map((e) => e.textContent)`), ['Subproperty', 'Transitive', 'Subclass']);
    assert.equal(await page.run(`!!document.querySelector('#added-rules.effortless-note .effortless-tag') && !document.getElementById('added-rules').hidden`), true, 'tagged as ours');
    assert.equal(await page.run(`[...document.querySelectorAll('#added-rules-list input')].some((i) => i.checked)`), false, 'switched off, like hers');
    assert.equal(await page.run(`document.getElementById('incomplete-note').hidden`), true, 'nothing is left to conclude, so nothing says otherwise');
    assert.match(await page.run(`document.getElementById('hood-line').textContent`), /nothing left to conclude/);

    // Switch both on, as a reader does: Marvin is an ancestor of his grandchildren, and the cards are marked.
    for (const rule of ['subproperty', 'transitive']) {
      await page.run(`document.querySelector('#added-rules-list input[data-rule="${rule}"]').click()`);
      await page.until(`document.querySelector('#added-rules-list input[data-rule="${rule}"]').checked`, `${rule} switched on`);
    }
    // A card: the fact (subject, property, object) and the line that says which rule concluded it from what.
    const read = `[...document.querySelectorAll('#inferred li')].map((li) => ({ fact: [...li.querySelectorAll('.triple b, .triple i')].map((e) => e.textContent).join(' '),
      why: li.querySelector('.why').textContent, ours: li.classList.contains('effortless-note') }))`;
    await page.until(`${read}.some((c) => c.fact === 'Marvin is ancestor of Stan')`, 'the ancestor conclusion');
    const cards = await page.run(read);
    assert.deepEqual(cards.map((c) => c.fact).sort(), ['Marvin is ancestor of Randy', 'Marvin is ancestor of Shelly', 'Marvin is ancestor of Stan', 'Randy is ancestor of Shelly', 'Randy is ancestor of Stan'],
      'three parents are ancestors, and Marvin of his two grandchildren');
    assert.ok(cards.every((c) => c.ours), 'each is marked as a conclusion of an added rule');
    assert.equal(cards.find((c) => c.fact === 'Marvin is ancestor of Stan').why, 'Worked out by the transitive rule from “Marvin is ancestor of Randy” and “Randy is ancestor of Stan”.');
    assert.equal(cards.find((c) => c.fact === 'Randy is ancestor of Stan').why, 'Worked out by the subproperty rule from “Randy is parent of Stan” and “isParentOf is a subproperty of isAncestorOf”.');
    assert.equal(await page.run(`document.querySelectorAll('#rules input[data-rule]:checked').length`), 0, 'her five are untouched');
  } finally {
    app.stop();
    await page.close();
  }
});

// The header's Ask HermiT, and the OWL file in and out, on tab 1 as on the editors.
test('The header asks HermiT and offers the ontology as OWL', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/index.html`, { timeoutMs: 120000 });
  try {
    // Every rule is on in version 1 (the full town, 2026-12-13): this test starts where her page does, with every rule off.
    for (const rule of ['inverse', 'symmetric', 'chain', 'domain', 'disjoint', 'subproperty', 'transitive', 'subclass']) await app.api('POST', `/api/rules/${rule}/switch`, { on: false });
    await page.run(`location.reload()`);
    await page.until(`document.getElementById('ask-reasoner') && document.getElementById('ask-reasoner').textContent && document.querySelector('#rules input[data-rule="inverse"]')`, 'the Ask HermiT button, and her rules');
    assert.equal(await page.run(`document.getElementById('ask-reasoner').textContent`), 'Ask HermiT');
    assert.equal(await page.run(`document.getElementById('owl-download').dataset.kind + ' ' + document.getElementById('owl-import-label').dataset.kind`), 'download upload', 'each says what kind of control it is');
    await page.run(`document.querySelector('#rules input[data-rule="inverse"]').click()`);
    await page.until(`document.querySelector('#rules input[data-rule="inverse"]').checked`, 'the inverse rule on');
    await page.run(`document.getElementById('ask-reasoner').click()`);
    const said = await page.until(`(() => { const t = document.getElementById('conformance').textContent; return t && !t.startsWith('Asking') ? t : ''; })()`, 'HermiT\'s answer');
    // Where HermiT can be asked it agrees (three child-of conclusions on top of the seven stated links); where it cannot, the page says why.
    assert.match(said, /HermiT, a description-logic reasoner, read this ontology as OWL and concludes what this page concludes: the same \d+ facts hold\.|HermiT could not be asked: /);
  } finally {
    app.stop();
    await page.close();
  }
});

// Owner, 2026-12-03: "'He and his one fact stand out' - that totally happens on the graph side of the page, but ALL of
// the facts are still highlighted in the list of facts on the right. Those should also disable/dim the facts that are
// not highlighted in the graph." Picking someone in the graph dims, in the list of facts, every fact the graph dims.
test('Tab 1: picking someone in the graph dims the facts about everyone else, in the list too', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/index.html`);
  const dimmed = `[...document.querySelectorAll('#facts input[data-fact]')].filter((b) => b.closest('li').classList.contains('dim')).map((b) => b.dataset.fact).sort()`;
  const pick = (who) => page.run(`document.querySelector('#graph [data-node="${who}"]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))`);
  try {
    await page.until(`document.querySelector('#graph [data-node="Marvin"]') && document.querySelectorAll('#facts input[data-fact]').length`, 'her graph and her list of facts');
    assert.deepEqual(await page.run(dimmed), [], 'nobody picked: nothing is dimmed');
    const { facts, edges } = await app.api('GET', '/api/page');
    const his = new Set(edges.filter((e) => e.subject_node_key === 'Marvin' || e.object_node_key === 'Marvin').map((e) => e.statement_id));
    const expected = facts.map((f) => f.statement_id).filter((id) => !his.has(id)).sort();
    assert.ok(expected.length && expected.length < facts.length, 'Marvin has a fact of his own, and the town has others');
    await pick('Marvin');
    await page.until(`document.querySelector('#graph [data-node="Marvin"]').classList.contains('sel')`, 'Marvin picked');
    assert.deepEqual(await page.run(dimmed), expected, 'every fact the graph dims is dimmed in the list');
    await pick('Marvin');
    await page.until(`!document.querySelector('#graph [data-node="Marvin"]').classList.contains('sel')`, 'Marvin let go');
    assert.deepEqual(await page.run(dimmed), [], 'and nothing is dimmed again');
  } finally {
    app.stop();
    await page.close();
  }
});

// Two links between the same two people (a stated "is parent of" and the "is child of" the Inverse rule concludes from it)
// are drawn as two curves; their words were put at the middle of each, and on a link that runs up and down the two labels
// sat on each other ("is child of" over "is parent of", the teaser film's whole-town graph, 2026-12-04). Each label now sits
// at its own point along the pair, so no two labels of one pair overlap, whichever way the pair runs.
test('Tab 1: the words on two links between the same two people never sit on each other', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env });
  const page = await openPage(`http://127.0.0.1:${PORT}/index.html`);
  try {
    for (const rule of ['inverse', 'symmetric', 'chain', 'domain']) await app.api('POST', `/api/rules/${rule}/switch`, { on: true });
    for (const rule of ['disjoint', 'subproperty', 'transitive', 'subclass']) await app.api('POST', `/api/rules/${rule}/switch`, { on: false });   // two links a pair, as in the film (every rule is on in version 1)
    // a family drawn as a tree: each parent straight above the child (the layout the teaser film used)
    const rows = new Map((await app.api('GET', '/api/town-admin/tables/NodeLayouts')).rows.map((r) => [r.NodeLayoutId, r]));
    for (const [key, x, y] of [['Marvin', 180, 40], ['Randy', 180, 150], ['Stan', 180, 270], ['Sharon', 320, 150]]) {
      const id = `default:${key}`;
      if (rows.has(id)) await app.api('PATCH', `/api/town-admin/tables/NodeLayouts/rows/${encodeURIComponent(id)}`, { X: x, Y: y });
      else await app.api('POST', '/api/town-admin/tables/NodeLayouts/rows', { NodeLayoutId: id, Layout: 'default', NodeKey: key, X: x, Y: y });
    }
    await page.run(`location.reload()`);
    await page.until(`document.querySelectorAll('#graph g[data-edge]').length > 8`, 'the graph with the rules on');
    const clashes = await page.run(`(() => {
      const pairs = {};
      for (const g of document.querySelectorAll('#graph g[data-edge]')) {
        const [s, , o] = g.getAttribute('data-edge').split('|'); const k = [s, o].sort().join(' ');
        (pairs[k] ||= []).push([g.getAttribute('data-edge'), g.querySelector('text').getBBox()]);
      }
      const hit = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
      const out = [];
      for (const list of Object.values(pairs)) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (hit(list[i][1], list[j][1])) out.push(list[i][0] + ' / ' + list[j][0]);
      return { out, pairs: Object.values(pairs).filter((l) => l.length > 1).length };
    })()`);
    assert.ok(clashes.pairs >= 2, 'the town has links both ways between the same two people');
    assert.deepEqual(clashes.out, [], 'and no two of their labels overlap');
  } finally {
    app.stop();
    await page.close();
  }
});
