// A property taken out of the town's ontology concludes nothing either (owner, 2026-12-15: "This needs to be able to turn off grandpa", with
// "is ancestor of" unticked on the graph's gear and Marvin still "ancestor of" everybody under it). Until this date a property out of the ontology
// only kept its STATED facts out of effect: her ontology's Firings and the town's Grandparenthoods and Ancestries went on concluding it, so
// the two properties nobody states (grandparent, ancestor) could not be switched off at all, and the gear did not even list grandparent.
// Now a rule application whose conclusion is of a property out of the ontology does not fire (Firings.Applies), and the town's two
// concluded properties read their PropertyDefinitions row (Reasoning.GrandparentIsDefined, AncestorIsDefined). The gear lists every
// relationship that can be switched, and has All and None.
//
// Run: node --test testing/app/concluded-property-off.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const copy = () => { const dir = tempDir('southpark-concluded-off-'), file = path.join(dir, path.basename(townHub())); fs.copyFileSync(townHub(), file); return file; };
const env = () => ({ RULEBOOK_PATH: copy() });

const define = (app, id, on) => app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: id, values: { IsDefined: on } }] });
const holding = async (app, property) => (await app.api('GET', '/api/town-admin/tables/Statements?computed=1')).rows.filter((r) => r.Property === property && r.Holds === true).length;
const town = (app) => app.api('GET', '/api/sdlaf');
// (a click on the page changes its own box at once; the server's answer comes after it)
async function soon(read, ok, what) {
  for (let i = 0; i < 50; i++) { const v = await read(); if (ok(v)) return v; await new Promise((r) => setTimeout(r, 200)); }
  throw new Error(`Never: ${what} (last ${JSON.stringify(await read())})`);
}
const townCount = async (app, table, flag) => (await town(app)).tables[table].rows.filter((r) => r[flag] === true).length;

for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`${engine}: grandparent and ancestor switched off conclude nothing, in her ontology and in the town; switched on they come back`, async () => {
    const app = await startApp({ engine, port: 43281, env: env() });
    try {
      assert.ok(await holding(app, 'isGrandparentOf') > 0, 'the full town concludes grandparents');
      assert.ok(await holding(app, 'isAncestorOf') > 0, 'and ancestors');
      assert.ok(await townCount(app, 'Grandparenthoods', 'IsConcluded') > 0, 'so does the town');

      await define(app, 'isGrandparentOf', false);
      assert.equal(await holding(app, 'isGrandparentOf'), 0, 'grandparent is off: no grandparent holds in her ontology');
      assert.equal(await townCount(app, 'Grandparenthoods', 'IsConcluded'), 0, 'nor in the town');
      assert.ok(await holding(app, 'isAncestorOf') > 0, 'ancestors are untouched');
      const g = (await town(app)).tables.Reasoning.rows[0];
      assert.equal(g.IsComplete, true, 'what is off is not counted as missed');

      await define(app, 'isAncestorOf', false);
      assert.equal(await holding(app, 'isAncestorOf'), 0, 'ancestor is off: no ancestor holds');
      assert.equal(await townCount(app, 'Ancestries', 'Holds'), 0, 'nor in the town');

      await define(app, 'isGrandparentOf', true);
      await define(app, 'isAncestorOf', true);
      assert.ok(await holding(app, 'isGrandparentOf') > 0 && await holding(app, 'isAncestorOf') > 0, 'switched on, both come back');
    } finally { app.stop(); }
  });
}

test('the graph gear lists grandparent, unticking it takes grandparents off the graph, and All and None switch everything it lists', async () => {
  const app = await startApp({ engine: 'typescript', port: 43282, env: env() });
  const page = await openPage('http://127.0.0.1:43282/sdlaf.html?frame=graph&backend=typescript');
  const boxes = `[...document.querySelectorAll('#props-pop input[type=checkbox]')]`;
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Randy"]') && document.getElementById('props-open')`, 'the graph and its gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden && document.querySelector('#props-pop input[data-prop="isGrandparentOf"]')`, 'the gear lists grandparent');
    await page.run(`document.querySelector('#props-pop input[data-prop="isGrandparentOf"]').click()`);
    await page.until(`!document.querySelector('#props-pop input[data-prop="isGrandparentOf"]').checked`, 'grandparent unticked');
    await soon(() => holding(app, 'isGrandparentOf'), (n) => n === 0, 'unticked on the gear: no grandparent');

    await page.run(`document.querySelector('#props-pop [data-props-none]').click()`);
    await page.until(`${boxes}.every((i) => !i.checked)`, 'None unticks everything the gear lists');
    await soon(async () => (await town(app)).tables.PropertyDefinitions.rows.filter((r) => r.IsDefined).length, (n) => n === 0, 'None: every relationship is out');

    await page.run(`document.querySelector('#props-pop [data-props-all]').click()`);
    await page.until(`${boxes}.every((i) => i.checked)`, 'All ticks everything the gear lists');
    await soon(() => holding(app, 'isGrandparentOf'), (n) => n > 0, 'All: grandparents are back (the chain rule with them)');
  } finally { await page.close(); app.stop(); }
});

// (owner, 2026-12-15: "Same with ancestor. I can turn it on, but the sub-property and transitive properties don't follow along ... Turning them off should
// disable that function if the rule in question is the last one that uses it ... the rules follow along from their properties, automatically.")
test('a rule follows its relationships on the gear: ticked, a relationship brings the rules it needs; unticked, a rule nothing ticked needs any more goes off', async () => {
  const app = await startApp({ engine: 'typescript', port: 43283, env: env() });
  const page = await openPage('http://127.0.0.1:43283/sdlaf.html?frame=graph&backend=typescript');
  const rules = async () => (await town(app)).tables.Reasoning.rows[0];
  const click = (id) => page.run(`document.querySelector('#props-pop input[data-prop="${id}"]').click()`);
  const on = (fields) => soon(rules, (w) => fields.every(([f, v]) => !!w[f] === v), JSON.stringify(fields));
  try {
    await page.size(1300, 1000);
    await app.api('POST', '/api/town/reset/empty-town');
    await page.run(`location.reload()`);
    await page.until(`document.getElementById('props-open') && document.querySelectorAll('#props-pop input[data-prop]').length > 5`, 'the gear on the empty town');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden`, 'the gear open');
    await on([['SubpropertyIsOn', false], ['TransitiveIsOn', false], ['SymmetricIsOn', false], ['InverseIsOn', false]]);

    await click('isAncestorOf');
    await on([['SubpropertyIsOn', true], ['TransitiveIsOn', true]]);
    await click('isAncestorOf');
    await on([['SubpropertyIsOn', false], ['TransitiveIsOn', false]]);

    await click('isChildOf');
    await on([['InverseIsOn', true]]);
    await click('isChildOf');
    await on([['InverseIsOn', false]]);

    await click('isFriendOf');
    await on([['SymmetricIsOn', true]]);
    await click('isSiblingOf');
    await soon(async () => (await town(app)).tables.PropertyDefinitions.rows.find((r) => r.PropertyDefinitionId === 'isSiblingOf').IsDefined, Boolean, 'sibling ticked');
    await new Promise((r) => setTimeout(r, 1500));              // (the page has the answer before the next click, as it does for a person)
    await click('isFriendOf');
    await new Promise((r) => setTimeout(r, 1500));
    assert.equal((await rules()).SymmetricIsOn, true, 'is sibling of still needs Symmetric: it stays on');
    await click('isSiblingOf');
    await on([['SymmetricIsOn', false]]);
  } finally { await page.close(); app.stop(); }
});

// (owner, 2026-12-15: "I need to be able to drag/drop the settings box anywhere on the page and have it remember that (based on my screen size) so it should
// remember it in local storage on that device.") The layout of the screen is the person's, never the town's: it is kept in the browser, per window size.
test('the gear\'s box is dragged by its title anywhere in the frame, and opens there again at the same window size', async () => {
  const app = await startApp({ engine: 'typescript', port: 43284, env: env() });
  const page = await openPage('http://127.0.0.1:43284/sdlaf.html?frame=graph&backend=typescript');
  const where = `(() => { const r = document.getElementById('props-pop').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)]; })()`;
  try {
    await page.size(1300, 1000);
    await page.until(`document.getElementById('props-open')`, 'the gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden`, 'the box open');
    const [x, y] = await page.run(`(() => { const r = document.querySelector('#props-pop h3').getBoundingClientRect(); return [r.left + 20, r.top + 8]; })()`);
    await page.drag(x, y, 200, 300);
    const moved = await page.run(where);
    assert.ok(moved[0] < 400 && moved[1] > 250, `dragged to the left, lower (${moved})`);
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`document.getElementById('props-pop').hidden`, 'closed');
    await page.run(`location.reload()`);
    await page.until(`document.getElementById('props-open')`, 'the gear again');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden`, 'the box open again');
    assert.deepEqual(await page.run(where), moved, 'it opens where it was left');
    assert.ok(await page.run(`Object.keys(localStorage).some((k) => k.startsWith('southpark.gear.'))`), 'kept in this browser');
  } finally { await page.close(); app.stop(); }
});
