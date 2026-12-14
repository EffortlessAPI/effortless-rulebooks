// The town's graph beside a stop, and the street beside it (owner, 2026-12-12):
//
//  * "When we highlight one or more (w/ ctrl+click) facts/inferences on the right - they should highlight in groups if they are
//    right next to each other ... Right now if there are 2 selected items next to each other, the bottom of the 1st box bleeds into
//    the top of the 2nd box." Lit lines of What is stated, What follows and What is defined are one box per run of lines next to
//    each other, drawn inside the lines.
//  * "click should select - and that then stays as though it is always hovered. The rest of the hover behavior stays in tact.
//    Click another one and it selects that persistently. Ctrl+ click selects multiple items."
//  * "if we hover over a name in the right side, it could turn on all the immediate relationships from that one individual to the
//    other related items - but like IN the app. move out and the lines go away." "the left name and right name highlight those (and
//    all related connections) if we hover over the predicate it should focus on that ONE specific line (or multi-selected values)."
//    "they should mirror the town graph": straight, thin, fanned only when two people share several links.
//
// Run: node --test testing/app/follows-and-street-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43311;
const CTRL = 2, CMD = 4;

// Every line of the lists, in order, with how it is boxed: its classes, its place, whether any of its shadow is drawn outside it,
// and where its predicate is (a click there picks the line's fact; a click on a name picks the individual).
const LINES = `[...document.querySelectorAll('.follows ul.inferred > li')].map((li) => { const r = li.getBoundingClientRect(), cs = getComputedStyle(li), p = li.querySelector('.triple i')?.getBoundingClientRect();
  return { light: li.dataset.light || '', list: li.parentElement.id, hl: li.classList.contains('hl'), first: li.classList.contains('hl-first'), last: li.classList.contains('hl-last'),
    picked: li.classList.contains('marked'), top: r.top, bottom: r.bottom, x: p ? p.x + p.width / 2 : 0, y: p ? p.y + p.height / 2 : 0,
    outside: cs.boxShadow !== 'none' && cs.boxShadow.split(/,(?![^(]*\\))/).some((s) => !/inset/.test(s)) }; })`;

// Each run of lit lines next to each other is one box: its top on the first line only, its bottom on the last only, nothing drawn
// outside a line (so nothing spills onto the line next to it), and the lines themselves do not overlap.
function assertOneBoxPerRun(lines, what) {
  const lit = lines.filter((l) => l.hl);
  assert.ok(lit.length, `${what}: something is lit`);
  lines.forEach((l, i) => {
    if (!l.hl) return;
    const before = lines[i - 1], after = lines[i + 1];
    const joinedBefore = before && before.list === l.list && before.hl, joinedAfter = after && after.list === l.list && after.hl;
    assert.equal(l.first, !joinedBefore, `${what}: ${l.light} has a top edge only when it starts a run`);
    assert.equal(l.last, !joinedAfter, `${what}: ${l.light} has a bottom edge only when it ends a run`);
    assert.equal(l.outside, false, `${what}: ${l.light} draws nothing outside itself`);
    if (joinedAfter) assert.ok(l.bottom <= after.top + 0.5, `${what}: ${l.light} does not overlap the line under it`);
  });
}
const pickedLines = (lines) => lines.filter((l) => l.picked).map((l) => l.light);

test('lit lines next to each other are one box; a click picks one line, a click on another picks it instead, Ctrl-click picks several', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await app.api('POST', '/api/rules/chain/switch', { on: true });
  const page = await openPage(`http://127.0.0.1:${PORT}/v1/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1200, 800);
    await page.until(`document.querySelectorAll('#stated li[data-light]').length >= 4`, 'the lists');
    // The rules are in the Town panel, over the street's side (since 2026-12-13): pointing at one there lights its conclusions here, by a message (erb-lit).
    await page.run(`window.postMessage({ type: 'erb-lit', key: 'rule:chain' }, location.origin); true`);
    await page.until(`document.querySelectorAll('#inferences li.rule-lit').length >= 2`, 'the chain\'s conclusions lit');
    let lines = await page.run(LINES);
    const chained = lines.filter((l) => l.hl);
    assert.equal(chained.length, 2, 'the two grandparent conclusions are lit, as one run');
    assert.ok(chained[0].bottom <= chained[1].top + 0.5 && lines.indexOf(chained[1]) - lines.indexOf(chained[0]) === 1, 'and they are next to each other');
    assertOneBoxPerRun(lines, 'a rule pointed at');
    await page.run(`window.postMessage({ type: 'erb-lit', key: '' }, location.origin); true`);
    await page.until(`!document.querySelector('.follows li.hl')`, 'nothing lit once the pointer has gone');

    // A click on a line's predicate picks that line, and it stays lit when the pointer goes; a click on another picks that one instead.
    lines = await page.run(LINES);
    const stated = lines.filter((l) => l.list === 'stated');
    await page.click(stated[1].x, stated[1].y);
    await page.hover(5, 5);
    assert.deepEqual(pickedLines(await page.run(LINES)), [stated[1].light], 'a click picks the line');
    await page.click(stated[3].x, stated[3].y);
    await page.hover(5, 5);
    assert.deepEqual(pickedLines(await page.run(LINES)), [stated[3].light], 'a click on another picks that one instead');
    // Ctrl-click adds the line next to it: one box.
    await page.click(stated[2].x, stated[2].y, { modifiers: CTRL });
    lines = await page.run(LINES);
    assert.deepEqual(pickedLines(lines), [stated[2].light, stated[3].light], 'Ctrl-click picks a second line');
    assertOneBoxPerRun(lines, 'two lines picked');
    // Command-click, on a Mac, adds one that is not next to them: a box of its own.
    await page.click(stated[0].x, stated[0].y, { modifiers: CMD });
    lines = await page.run(LINES);
    assert.deepEqual(pickedLines(lines), [stated[0].light, stated[2].light, stated[3].light], 'Command-click picks too');
    assertOneBoxPerRun(lines, 'two runs');
    // Ctrl-clicked again, a line is let go, and the box closes round what is left.
    await page.click(stated[2].x, stated[2].y, { modifiers: CTRL });
    lines = await page.run(LINES);
    assert.deepEqual(pickedLines(lines), [stated[0].light, stated[3].light], 'Ctrl-click lets a line go');
    assertOneBoxPerRun(lines, 'two lines apart');
    // On a Mac, Ctrl-click comes as the context menu's click: it picks the line and the menu does not open.
    const opened = await page.run(`(() => { const i = document.querySelectorAll('#stated li .triple i')[2]; const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, ctrlKey: true }); i.dispatchEvent(e); return !e.defaultPrevented; })()`);
    assert.equal(opened, false, 'the context menu does not open');
    assert.equal(pickedLines(await page.run(LINES)).length, 3, 'and the line is picked');
    // A plain click on one of several picks that one alone; a click on the only one picked lets it go.
    await page.click(stated[0].x, stated[0].y);
    assert.deepEqual(pickedLines(await page.run(LINES)), [stated[0].light], 'a plain click picks that one alone');
    await page.click(stated[0].x, stated[0].y);
    assert.deepEqual(pickedLines(await page.run(LINES)), [], 'clicked again, it is let go');
    // A name clicked picks the individual: every line of their links is lit, and the name is marked.
    const stan = await page.run(`(() => { const b = document.querySelector('#stated [data-who="Stan"]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`);
    await page.click(stan[0], stan[1]);
    await page.hover(5, 5);
    lines = await page.run(LINES);
    assert.ok(pickedLines(lines).length >= 3 && pickedLines(lines).every((k) => k.split('|')[0] === 'fact:Stan' || k.endsWith('|Stan')), `Stan's lines are lit (${pickedLines(lines)})`);
    assertOneBoxPerRun(lines, 'an individual picked');
    assert.ok(await page.run(`[...document.querySelectorAll('.follows [data-who="Stan"]')].every((b) => b.classList.contains('picked'))`), 'and the name is marked');
    // Escape lets everything go.
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) || true`);
    assert.equal((await page.run(LINES)).filter((l) => l.hl).length, 0, 'Escape lets everything go');
  } finally { await page.close(); app.stop(); }
});

test('beside the street: a name pointed at draws all its links, a predicate its one link, as the graph draws them; what is picked stays drawn', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  // A sibling: a property of hers the town model has no table for (the owner's own example).
  // (version 1 says Stan is sibling of Shelly, since 2026-12-13; is sibling of is symmetric there, so the Symmetric rule is switched off: one link a line)
  await app.api('POST', '/api/rules/symmetric/switch', { on: false });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=southpark`, { timeoutMs: 40000 });
  const town = `document.getElementById('stop-town').contentDocument`, street = `document.getElementById('stop-editor').contentWindow`;
  // Where something of the town's frame is, in the page's own coordinates (where the mouse is moved), scrolled into view first (the list of what is stated is long).
  const at = (selector, n = 0) => page.run(`(() => { const el = ${town}.querySelectorAll(${JSON.stringify(selector)})[${n}]; if (!el) return null; el.scrollIntoView({ block: 'nearest' }); const f = document.getElementById('stop-town').getBoundingClientRect(), r = el.getBoundingClientRect(); return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`);
  const drawn = () => page.run(`${street}.street.related()`);
  const says = async () => (await drawn()).map((l) => `${l.s} ${l.words} ${l.o}`).sort();
  const onStreet = () => page.run(`${street}.document.querySelectorAll('#layer-links .relation path.line').length`);
  const predicate = (fact) => at(`#stated li[data-light="fact:${fact}"] .triple i`);
  try {
    await page.size(1600, 900);
    await page.until(`${town}?.querySelector('#stated [data-who="Stan"]') && ${town}.querySelector('#graph [data-node="Stan"]') && ${street}.street?.plan()?.people.length`, 'the street and the town\'s graph');
    assert.deepEqual(await drawn(), [], 'nothing is drawn between the people until something is pointed at');
    // (a place with nothing to point at: the key's line under the graph, which sits against the bottom of the frame since 2026-12-13; the graph's own empty room is not empty to the pointer)
    const empty = await page.run(`(() => { const f = document.getElementById('stop-town').getBoundingClientRect(), k = ${town}.querySelector('.key').getBoundingClientRect(); return [f.x + k.left + 60, f.y + k.top + k.height / 2]; })()`);

    // Stan's name in What is stated: every link of Stan's.
    const stan = await at('#stated [data-who="Stan"]');
    await page.hover(stan[0], stan[1]);
    await page.until(`${street}.street.related().length`, 'Stan\'s links on the street');
    const links = await drawn(), all = await says();
    for (const fact of ['Stan is sibling of Shelly', 'Randy is parent of Stan', 'Stan is friend of Kyle']) assert.ok(all.includes(fact), `${fact} is drawn (${all.join('; ')})`);
    assert.ok(links.every((l) => l.s === 'Stan' || l.o === 'Stan'), 'only Stan\'s own links');
    assert.equal(await onStreet(), links.length, 'and every one is on the street');
    assert.equal(await page.run(`${street}.document.querySelector('.person[data-person="Shelly"]').classList.contains('related')`), true, 'Shelly is marked as one of them');
    // As the graph draws them: a link that is the only one between its two people is straight (its bend is on the line itself).
    const pairs = new Map();
    for (const l of links) { const k = [l.s, l.o].sort().join('|'); pairs.set(k, (pairs.get(k) || 0) + 1); }
    for (const l of links.filter((x) => pairs.get([x.s, x.o].sort().join('|')) === 1)) {
      const [x0, y0, cx, cy, x1, y1] = l.d.match(/-?[\d.]+/g).map(Number), off = Math.abs((x1 - x0) * (cy - y0) - (y1 - y0) * (cx - x0)) / (Math.hypot(x1 - x0, y1 - y0) || 1);
      assert.ok(off < 1, `${l.s} ${l.words} ${l.o} is straight (${off.toFixed(1)} off the line)`);
    }
    // and as thin as the graph's: a stated link the width of a stated edge, a concluded one of a concluded edge.
    const width = (doc, selector) => page.run(`(() => { const el = ${doc}.querySelector(${JSON.stringify(selector)}); return el ? getComputedStyle(el).strokeWidth : null; })()`);
    for (const [kind, edge] of [['stated', '#graph .edge:not(.con):not(.bad):not(.lit):not(.incident) path:not(.hit)'], ['concluded', '#graph .edge.con:not(.lit):not(.incident) path:not(.hit)']]) {
      const onGraph = await width(town, edge);
      assert.ok(onGraph, `the graph has a ${kind} edge to compare with`);
      assert.equal(await width(`${street}.document`, `.relation.${kind} path.line`), onGraph, `a ${kind} link is as thin as on the graph`);
    }

    // Moved off the name, the lines go.
    await page.hover(empty[0], empty[1]);
    await page.until(`!${street}.street.related().length`, 'the lines gone');
    assert.equal(await onStreet(), 0, 'nothing left on the street');
    assert.equal(await page.run(`${street}.document.querySelectorAll('.person.related').length`), 0, 'nobody marked');

    // The predicate of a line: that one link.
    const sibling = await predicate('Stan|isSiblingOf|Shelly');
    await page.hover(sibling[0], sibling[1]);
    await page.until(`${street}.street.related().length === 1`, 'one link on the street');
    assert.deepEqual(await says(), ['Stan is sibling of Shelly'], 'the predicate pointed at draws that one link');

    // A person on the graph is a name too.
    const shelly = await at('#graph [data-node="Shelly"] circle.shape');
    await page.hover(shelly[0], shelly[1]);
    await page.until(`${street}.street.related().length > 1 && ${street}.street.related().every((l) => l.s === 'Shelly' || l.o === 'Shelly')`, 'Shelly\'s links, from the graph');
    await page.hover(empty[0], empty[1]);
    await page.until(`!${street}.street.related().length`, 'gone again');

    // A click on the predicate picks the link: it stays drawn when the pointer goes, as though it were pointed at.
    await page.click(sibling[0], sibling[1]);
    await page.hover(empty[0], empty[1]);
    await page.until(`${street}.street.related().length === 1`, 'the link picked stays');
    assert.deepEqual(await says(), ['Stan is sibling of Shelly']);
    // Pointing at something else draws it too, on top of what is picked; moved away, what is picked stays.
    const kyle = await at('#stated li[data-light="fact:Stan|isFriendOf|Kyle"] [data-who="Kyle"]');
    await page.hover(kyle[0], kyle[1]);
    await page.until(`${street}.street.related().some((l) => l.s === 'Kyle' || l.o === 'Kyle')`, 'Kyle\'s links as well');
    assert.ok((await says()).includes('Stan is sibling of Shelly'), 'with the link picked');
    await page.hover(empty[0], empty[1]);
    await page.until(`${street}.street.related().length === 1`, 'back to the link picked');
    // A click on another picks it instead; Ctrl-click picks several.
    const friend = await predicate('Stan|isFriendOf|Kyle');
    await page.click(friend[0], friend[1]);
    await page.hover(empty[0], empty[1]);
    await page.until(`${street}.street.related().length === 1 && ${street}.street.related()[0].o === 'Kyle'`, 'the friendship instead');
    await page.click(sibling[0], sibling[1], { modifiers: CTRL });
    await page.hover(empty[0], empty[1]);
    await page.until(`${street}.street.related().length === 2`, 'both');
    assert.deepEqual(await says(), ['Stan is friend of Kyle', 'Stan is sibling of Shelly'], 'the two links picked');
    // A name clicked picks all of that individual's links.
    const randy = await at('#stated li[data-light="fact:Randy|isParentOf|Stan"] [data-who="Randy"]');
    await page.click(randy[0], randy[1]);
    await page.hover(empty[0], empty[1]);
    await page.until(`${street}.street.related().length > 1 && ${street}.street.related().every((l) => l.s === 'Randy' || l.o === 'Randy')`, 'Randy\'s links, picked');
    // Escape lets everything go.
    await page.run(`${town}.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) || true`);
    await page.until(`!${street}.street.related().length`, 'nothing drawn');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-12: "Why aren't all of the South Park Elementary rows highlighted?" Picking an individual lit only the lines of its LINKS
// (the stated ones it is an end of), not the lines that say what it is: "South Park Elementary is a School" (concluded) and "South Park
// Elementary is a Big School" (defined by the town) stayed dark. Every line that names the individual is lit.
test('picking an individual lights every line that names it, the lines that say what it is among them', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await app.api('POST', '/api/rules/domain/switch', { on: true });
  await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { BigSchoolMinSize: 1 } }] });
  const page = await openPage(`http://127.0.0.1:${PORT}/v1/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1200, 800);
    await page.until(`document.querySelector('#stated [data-who="SouthParkElementary"]') && document.querySelectorAll('#inferences li[data-light]').length && document.querySelectorAll('#defined li').length`, 'the three lists, the school in each');
    const name = await page.run(`(() => { const r = document.querySelector('#stated [data-who="SouthParkElementary"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(name[0], name[1]);
    await page.until(`document.querySelector('.follows li.marked')`, 'something is lit');
    const lines = await page.run(`[...document.querySelectorAll('.follows ul.inferred > li')].filter((li) => li.dataset.light).map((li) => ({ text: li.textContent.replace(/\\s+/g, ' ').trim(), marked: li.classList.contains('marked'), list: li.parentElement.id }))`);
    const naming = lines.filter((l) => /South Park Elementary/.test(l.text));
    assert.ok(naming.some((l) => l.list === 'stated') && naming.some((l) => l.list === 'inferences') && naming.some((l) => l.list === 'defined'), `the school is named in each list: ${JSON.stringify(naming)}`);
    assert.deepEqual(lines.filter((l) => l.marked).map((l) => l.text).sort(), naming.map((l) => l.text).sort(), 'every line that names the school is lit, and no other');
  } finally {
    await page.close();
    app.stop();
  }
});

// Owner, 2026-12-13: "If we click on a user in the graph - it should also underline the object or subject in the list of facts on the
// right." A person picked on the graph lit their lines already, but only a name picked in the lists was underlined (`picked`).
test('a person picked on the graph is underlined by name in the lists, as a name picked there is; letting go takes it away', async () => {
  const app = await startApp({ engine: 'typescript', port: 43312 });
  const page = await openPage(`http://127.0.0.1:43312/v1/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1200, 800);
    await page.until(`document.querySelector('#stated [data-who="Stan"]') && document.querySelector('.graph [data-node="Stan"], [data-node="Stan"]')`, 'the lists and Stan on the graph');
    const at = await page.run(`(() => { const r = document.querySelector('[data-node="Stan"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(at[0], at[1]);
    await page.until(`document.querySelector('[data-node="Stan"].sel')`, 'Stan is picked on the graph');
    const names = () => page.run(`[...document.querySelectorAll('.follows [data-who]')].map((b) => ({ who: b.dataset.who, picked: b.classList.contains('picked') }))`);
    let all = await names();
    assert.ok(all.some((n) => n.who === 'Stan'), 'Stan is named in the lists');
    assert.deepEqual(all.filter((n) => n.who === 'Stan' && !n.picked), [], 'every place Stan is named is underlined');
    assert.deepEqual(all.filter((n) => n.who !== 'Stan' && n.picked), [], 'and nobody else is');
    await page.click(at[0], at[1]);
    await page.until(`!document.querySelector('[data-node].sel')`, 'Stan let go');
    all = await names();
    assert.deepEqual(all.filter((n) => n.picked), [], 'nobody is underlined when nobody is picked');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-13: "when selecting a node on the graph - it needs to mirror the same selection of nodes and edges in the street view as in the graph itself" and "Why are the
// childof links showing up when the child of feature is turned off?": the one picked and whoever they are linked to stay in view on the street, the rest step back as they do on the
// graph; and what a rule would conclude about a relationship that is switched off is drawn on neither side.
test('a person picked on the graph is picked on the street too (the rest step back), and a relationship that is off has no links, concluded or stated', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  await app.api('POST', '/api/rules/inverse/switch', { on: true });
  await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: 'isChildOf', values: { IsDefined: false } }] });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/?stop=southpark`, { timeoutMs: 40000 });
  const town = `document.getElementById('stop-town').contentDocument`, street = `document.getElementById('stop-editor').contentWindow`;
  const at = (selector) => page.run(`(() => { const el = ${town}.querySelector(${JSON.stringify(selector)}); const f = document.getElementById('stop-town').getBoundingClientRect(), r = el.getBoundingClientRect(); return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`);
  try {
    await page.size(1600, 900);
    await page.until(`${town}?.querySelector('#graph [data-node="Shelly"]') && ${street}.street?.plan()?.people.length`, 'the graph and the street');
    assert.equal(await page.run(`[...${town}.querySelectorAll('#graph .edge-label, #graph text')].some((t) => /is child of/.test(t.textContent))`), false, 'no "is child of" on the graph while that relationship is off');
    const shelly = await at('#graph [data-node="Shelly"] circle.shape');
    await page.click(shelly[0], shelly[1]);
    await page.until(`${street}.document.querySelectorAll('.person.stepback').length > 0`, 'the others step back on the street');
    assert.equal(await page.run(`${street}.document.querySelector('.person[data-person="Shelly"]').classList.contains('stepback')`), false, 'the one picked stays in view');
    const linked = await page.run(`${street}.street.related().flatMap((l) => [l.s, l.o])`);
    for (const id of linked) assert.equal(await page.run(`${street}.document.querySelector('.person[data-person="${id}"]')?.classList.contains('stepback') ?? false`), false, `${id} is linked to Shelly, so stays in view`);
    await page.click(shelly[0], shelly[1]);
    await page.until(`${street}.document.querySelectorAll('.person.stepback').length === 0`, 'let go: everybody is back');
  } finally { await page.close(); app.stop(); }
});
