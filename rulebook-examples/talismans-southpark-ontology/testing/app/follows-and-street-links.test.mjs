// The town's graph beside a stop, and the street beside it (owner, 2026-12-12):
//
//  * "When we highlight one or more (w/ ctrl+click) facts/inferences on the right - they should highlight in groups if they are
//    right next to each other ... Right now if there are 2 selected items next to each other, the bottom of the 1st box bleeds into
//    the top of the 2nd box." Lit lines of What is stated, What follows and What is defined (a rule pointed at lights what it
//    concluded; Ctrl-click, or Command-click, marks a line) are one box per run of lines next to each other, drawn inside the lines.
//  * "if we hover over a name in the right side, it could turn on all the immediate relationships from that one individual to the
//    other related items - but like IN the app. move out and the lines go away." A name pointed at beside the street has the street
//    draw that individual's links (a sibling too: a property of hers the model has no table for), and only while it is pointed at.
//
// Run: node --test testing/app/follows-and-street-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43311;
const CTRL = 2;

// Every lit line of the lists, in order, with how it is boxed: its classes, its place, and whether any of its shadow is drawn outside it.
const LINES = `[...document.querySelectorAll('.follows ul.inferred > li')].map((li) => { const r = li.getBoundingClientRect(), cs = getComputedStyle(li);
  return { light: li.dataset.light || '', list: li.parentElement.id, hl: li.classList.contains('hl'), first: li.classList.contains('hl-first'), last: li.classList.contains('hl-last'),
    marked: li.classList.contains('marked'), top: r.top, bottom: r.bottom, x: r.right - 12, y: r.top + r.height / 2,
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

test('lit lines next to each other are one box: by a rule pointed at, and by Ctrl-click or Command-click', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await app.api('POST', '/api/rules/chain/switch', { on: true });
  const page = await openPage(`http://127.0.0.1:${PORT}/v1/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1200, 800);
    await page.until(`document.querySelectorAll('#stated li[data-light]').length >= 4 && document.querySelector('#rules li[data-light="rule:chain"]')`, 'the lists and the rules');
    // The Property chain rule pointed at lights its two conclusions (Marvin is grandparent of Shelly, and of Stan), which are next to each other.
    const rule = await page.run(`(() => { const r = document.querySelector('#rules li[data-light="rule:chain"]').getBoundingClientRect(); return [r.x + 20, r.y + r.height / 2]; })()`);
    await page.hover(rule[0], rule[1]);
    await page.until(`document.querySelectorAll('#inferences li.rule-lit').length >= 2`, 'the chain\'s conclusions lit');
    let lines = await page.run(LINES);
    const chained = lines.filter((l) => l.hl);
    assert.equal(chained.length, 2, 'the two grandparent conclusions are lit, as one run');
    assert.ok(chained[0].bottom <= chained[1].top + 0.5 && lines.indexOf(chained[1]) - lines.indexOf(chained[0]) === 1, 'and they are next to each other');
    assertOneBoxPerRun(lines, 'a rule pointed at');
    await page.hover(5, 5);
    await page.until(`!document.querySelector('.follows li.hl')`, 'nothing lit once the pointer has gone');

    // Ctrl-click marks a line, and the next line too: one box. The pointer goes away and they stay marked.
    lines = await page.run(LINES);
    const stated = lines.filter((l) => l.list === 'stated');
    await page.click(stated[1].x, stated[1].y, { modifiers: CTRL });
    await page.click(stated[2].x, stated[2].y, { modifiers: CTRL });
    await page.hover(5, 5);
    lines = await page.run(LINES);
    assert.deepEqual(lines.filter((l) => l.marked).map((l) => l.light), [stated[1].light, stated[2].light], 'the two lines are marked');
    assertOneBoxPerRun(lines, 'two lines Ctrl-clicked');
    // A third one away from them is a box of its own.
    await page.click(stated[0].x, stated[0].y, { modifiers: 4 });                     // Command-click, on a Mac
    lines = await page.run(LINES);
    assert.equal(lines.filter((l) => l.marked).length, 3, 'Command-click marks too');
    assertOneBoxPerRun(lines, 'three lines next to each other');
    // Ctrl-clicked again, a line is no longer marked, and the box closes round what is left.
    await page.click(stated[1].x, stated[1].y, { modifiers: CTRL });
    lines = await page.run(LINES);
    assert.deepEqual(lines.filter((l) => l.marked).map((l) => l.light), [stated[0].light, stated[2].light], 'the middle line is unmarked');
    assertOneBoxPerRun(lines, 'two lines apart');
    // On a Mac, Ctrl-click comes as the context menu's click: it marks the line and the menu does not open.
    const opened = await page.run(`(() => { const li = document.querySelectorAll('#stated li')[3]; const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, ctrlKey: true }); li.dispatchEvent(e); return !e.defaultPrevented; })()`);
    assert.equal(opened, false, 'the context menu does not open');
    assert.equal((await page.run(LINES)).filter((l) => l.marked).length, 3, 'and the line is marked');
    // Escape takes every mark off.
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })) || true`);
    assert.equal((await page.run(LINES)).filter((l) => l.hl).length, 0, 'Escape takes every mark off');
  } finally { await page.close(); app.stop(); }
});

test('a name pointed at beside the street draws that individual\'s links on the street, a sibling too, until the pointer moves away', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  // A sibling: a property of hers the town model has no table for (the owner's own example).
  await app.api('POST', '/api/concepts/edit', [{ op: 'addProperty', name: 'isSiblingOf', label: 'is sibling of' }]);
  await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'OtherFacts', values: { OtherFactId: 'Stan|isSiblingOf|Shelly', Reasoning: 'south-park', Subject: 'Stan', Property: 'isSiblingOf', ObjectText: 'Shelly', StatedSeq: 1 } }] });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=southpark`, { timeoutMs: 40000 });
  const town = `document.getElementById('stop-town').contentDocument`, street = `document.getElementById('stop-editor').contentWindow`;
  // Where something of the town's frame is, in the page's own coordinates (where the mouse is moved).
  const at = (selector) => page.run(`(() => { const f = document.getElementById('stop-town').getBoundingClientRect(), el = ${town}.querySelector(${JSON.stringify(selector)}); if (!el) return null; const r = el.getBoundingClientRect(); return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`);
  const drawn = () => page.run(`${street}.street.related()`);
  const onStreet = () => page.run(`${street}.document.querySelectorAll('#layer-links .relation path.line').length`);
  try {
    await page.size(1600, 900);
    await page.until(`${town}?.querySelector('#stated [data-who="Stan"]') && ${town}.querySelector('#graph [data-node="Stan"]') && ${street}.street?.plan()?.people.length`, 'the street and the town\'s graph');
    assert.deepEqual(await drawn(), [], 'nothing is drawn between the people until a name is pointed at');

    // Stan's name in What is stated.
    const stan = await at('#stated [data-who="Stan"]');
    await page.hover(stan[0], stan[1]);
    await page.until(`${street}.street.related().length`, 'Stan\'s links on the street');
    const links = await drawn();
    const says = links.map((l) => `${l.s} ${l.words} ${l.o}`);
    for (const fact of ['Stan is sibling of Shelly', 'Randy is parent of Stan', 'Stan is friend of Kyle']) assert.ok(says.includes(fact), `${fact} is drawn (${says.join('; ')})`);
    assert.ok(links.every((l) => l.s === 'Stan' || l.o === 'Stan'), 'only Stan\'s own links');
    assert.ok(links.filter((l) => l.o !== 'South Park Elementary' && l.s !== 'South Park Elementary').every((l) => /^M[\d.-]+ [\d.-]+ Q/.test(l.d)), 'each one a line between two people on the street');
    assert.equal(await onStreet(), links.length, 'and every one is on the street');
    assert.equal(await page.run(`${street}.document.querySelector('.person[data-person="Shelly"]').classList.contains('related')`), true, 'Shelly is marked as one of them');

    // Moved off the name, the lines go.
    const empty = await page.run(`(() => { const f = document.getElementById('stop-town').getBoundingClientRect(); return [f.x + 40, f.y + f.height - 140]; })()`);
    await page.hover(empty[0], empty[1]);
    await page.until(`!${street}.street.related().length`, 'the lines gone');
    assert.equal(await onStreet(), 0, 'nothing left on the street');
    assert.equal(await page.run(`${street}.document.querySelectorAll('.person.related').length`), 0, 'nobody marked');

    // A person on the graph is a name too.
    const shelly = await at('#graph [data-node="Shelly"] circle.shape');
    await page.hover(shelly[0], shelly[1]);
    await page.until(`${street}.street.related().some((l) => l.s === 'Stan' && l.o === 'Shelly' && l.words === 'is sibling of')`, 'Shelly\'s sibling on the street, from the graph');
    await page.hover(empty[0], empty[1]);
    await page.until(`!${street}.street.related().length`, 'gone again');
  } finally { await page.close(); app.stop(); }
});
