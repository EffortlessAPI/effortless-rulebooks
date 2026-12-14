// Tab 4's "The town as an ontology": the town model read by rulebook-to-ontology (its runtime, from the town's
// build) over the LIVE rows, in the open world (OWL 2 RL) and in the closed world (SHACL over the rows in hand),
// and the cases that show the two apart, in a real browser.
//
// Run: node --test testing/app/town-ontology.test.mjs   (needs the town model built: talismans-southpark-sdlaf/ontology/runtime)
// The app runs on temporary copies, as in town-page.test.mjs; SOUTHPARK_SDLAF names another copy of the model's rulebook.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43281;
const HUB = committedHub();
function copyOfHub() {
  const dir = tempDir('southpark-town-ontology-');
  const file = path.join(dir, path.basename(HUB));
  fs.copyFileSync(HUB, file);
  if (process.env.SOUTHPARK_SDLAF) fs.copyFileSync(path.resolve(process.env.SOUTHPARK_SDLAF), path.join(dir, path.basename(process.env.SOUTHPARK_SDLAF)));
  return file;
}
const env = () => ({ RULEBOOK_PATH: copyOfHub(), SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' });

test('the town as an ontology: her property kinds come from the town, and the two worlds read it differently', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  try {
    const O = await app.api('GET', '/api/sdlaf/ontology');
    const p = Object.fromEntries(O.properties.map((x) => [x.PropertyId, x]));
    assert.ok(p.isSpouseOf.IsSymmetric && p.isFriendOf.IsSymmetric, 'symmetric, from the relationship tables');
    assert.ok(p.isAncestorOf.IsTransitive, 'transitive');
    assert.ok(O.axioms.some((a) => a.Kind === 'inverse' && a.Property === 'isParentOf' && a.First === 'isChildOf'), 'the inverse pair');
    assert.ok(O.axioms.some((a) => a.Kind === 'chain' && a.Property === 'isGrandparentOf'), 'the grandparent chain');
    assert.ok(p.hasAge.HasOneCurrentValue && !p.hasAge.RecordKind, 'one Age cell: functional');
    assert.ok(O.reading.consistent);
    // The domain of attends is Student (this rebuild's swap: her page's is Person, owner 2026-12-04), and the shape that
    // checks what is attended targets the domain: in the town as it is nobody is STATED to be a Student, so it checks nobody.
    assert.deepEqual(O.reading.closed, [], 'closed world: nobody is stated to be a Student, so the range check has nobody to look at');
    assert.ok(O.reading.concluded.some((c) => /:Stan$/.test(c.subject) && c.property === 'rdf:type' && /:Student$/.test(c.object)), 'open world: the domain of attends makes Stan a Student');

    const ask = (c) => app.api('POST', '/api/sdlaf/ontology/case', { case: c });
    // The case "A school nobody said was a school" says Stan is a Student first.
    const range = await ask('school-by-range');
    assert.deepEqual(range.reading.closed.map((v) => v.path), ['explainer:attends'], 'closed world: South Park Elementary is not STATED to be a school');
    assert.deepEqual(range.reading.closed_after_reasoning, [], 'open world: the range of attends makes it one');
    assert.match(`${range.reading.closed[0].value}: ${range.reading.closed[0].message}`, /SouthParkElementary: what attends links to must be a School$/, 'the check names the value and says what it expected, in words');
    const grades = await ask('two-grades');
    assert.deepEqual(grades.closed.added, [], 'a new grade replaces the old one (CurrentBy): one current grade, so the check passes');
    assert.ok(grades.reading.consistent, 'and OWL is not told it is functional, so nothing is inconsistent');
    const kind = await ask('a-student-is-a-person');
    assert.ok(kind.concluded.added.some((c) => /Butters$/.test(c.subject) && c.property === 'rdf:type' && /:Student$/.test(c.object)), 'whoever has a role is a Student: the domain of hasRole');
    assert.ok(kind.concluded.added.some((c) => /Butters$/.test(c.subject) && c.property === 'rdf:type' && /:Person$/.test(c.object)), 'a Student is a kind of Person: somebody new who is a Student is concluded to be a Person');
    const more = await ask('adding-never-retracts');
    assert.ok(more.concluded.added.length > 0 && more.concluded.gone.length === 0, 'adding a fact only adds conclusions');
    const contradiction = await ask('disjoint-contradiction');
    assert.equal(contradiction.reading.consistent, false, 'a parent who is also a spouse: the disjoint pair is a contradiction');
    const after = await app.api('GET', '/api/sdlaf/ontology');
    assert.equal(after.reading.concluded_count, O.reading.concluded_count, 'a case is asked of a copy: the town itself is unchanged');

    // A grade that was replaced is not a fact (2026-12-02): after Move Stan to grade five, the town keeps both grade
    // records, the four switched on but no longer current. Read through StatedField alone, the town stated both, and the
    // closed world reported that Stan has two current grades, which the town itself does not say.
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/scenarios/stan-grade-five/run', {});
    const moved = await app.api('GET', '/api/sdlaf/ontology');
    assert.deepEqual(moved.reading.closed.filter((v) => v.path === 'explainer:hasGradeLevel'), [], 'one current grade: no violation');
    const ttl = await (await fetch(`http://127.0.0.1:${PORT}/api/sdlaf/ontology.ttl`)).text();
    assert.ok(/hasGradeLevel 5\b|hasGradeLevel "5"/.test(ttl) && !/hasGradeLevel 4\b|hasGradeLevel "4"/.test(ttl), 'the town states grade five, not the four it replaced');
  } finally {
    app.stop();
  }
});

test('the town as an ontology, at the end of the line (tab 5): the properties, and a case asks both worlds', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/owl.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#ontology-terms li').length >= 10`, 'a line per property');
    assert.match(await page.run(`document.querySelector('#ontology-terms').textContent`), /inverse of/);
    // .fx is the explainer's class for a formula (monospace): a chip of ours named so was drawn as code (2026-12-02)
    assert.equal(await page.run(`document.querySelectorAll('#owl-page .fx').length`), 0, 'no chip carries the explainer\'s .fx class');
    assert.match(await page.run(`getComputedStyle(document.querySelector('#ontology-terms .chip.functional')).fontFamily`), /^(?!.*mono)/i, 'the functional chip is in the page\'s own type');
    await page.run(`document.querySelector('[data-ask-case="school-by-range"]').click()`);
    await page.until(`/attends/.test(document.querySelector('[data-case-id="school-by-range"] .case-answer').textContent)`, 'the case finds what Stan attends unchecked as stated');
    // Owner, 2026-12-03: "remove the ERBTables from the owl presentation - and instead, frame it as just
    // 'Parenthoods' - because for a person that's what it is." Where a property lives in the model, in its own words.
    const fromOf = (property) => page.run(`[...document.querySelectorAll('#ontology-terms li')].find((li) => li.querySelector('b').textContent === '${property}')?.querySelector('.hint')?.textContent`);
    assert.equal(await fromOf('isParentOf'), 'From: Parenthoods');
    assert.equal(await fromOf('attends'), 'From: Enrollments');
    assert.doesNotMatch(await page.run(`document.querySelector('#ontology-terms').textContent`), /ERBTables|ERBFields|relationship table/, 'no word about how the rulebook stores it');
    await page.run(`document.querySelector('[data-ask-case="disjoint-contradiction"]').click()`);
    await page.until(`/Inconsistent/.test(document.querySelector('[data-case-id="disjoint-contradiction"] .case-answer').textContent)`, 'the case says the town would be inconsistent');
    // Owner, 2026-12-03: the closed world is a choice of the engine that reads the facts, never of the rulebook ("Not 'So a
    // database would simply store the row' ... the rulebook itself doesn't make that choice"), and the tab frames the town
    // in its own words, not in the names of the tables that store it.
    const tab = await page.run(`document.querySelector('#owl-page').textContent`);
    assert.doesNotMatch(tab, /ERBTables|ERBFields/, 'the tab never names the tables that store the model');
    assert.doesNotMatch(tab, /a database would store/, 'the closed world is not said to be what a database is');
    assert.match(await page.run(`document.querySelector('[data-case-id="disjoint-contradiction"] .case-answer').textContent`), /the rulebook itself does not make that choice/);
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');
    // The files themselves are on the page: the OWL a reasoner reads and the SHACL that checks the rows.
    await page.until(`/owl:Ontology/.test(document.getElementById('owl-text').textContent)`, 'the OWL file is shown');
    await page.until(`/sh:NodeShape|sh:property/.test(document.getElementById('shapes-text').textContent)`, 'the SHACL file is shown');
  } finally {
    app.stop();
    await page.close();
  }
});

// The town model is the whole truth (owner, 2026-12-02): a fact the town's file states and her ontology's file does
// not is a fact of her page when the app starts, stated by the town.
test('the town is the model: a fact only the town file states is on her page', async () => {
  const dir = tempDir('southpark-town-first-');
  const hub = path.join(dir, path.basename(HUB));
  fs.copyFileSync(HUB, hub);
  const source = process.env.SOUTHPARK_SDLAF ? path.resolve(process.env.SOUTHPARK_SDLAF)
    : path.join(PROJECT, 'talismans-southpark-sdlaf', 'effortless-rulebook', 'talismans-southpark-sdlaf-rulebook.json');
  const town = JSON.parse(fs.readFileSync(source, 'utf8'));
  town.Friendships.data.push({ FriendshipId: 'Kyle|isFriendOf|Shelly', Reasoning: 'south-park', FriendA: 'Kyle', FriendB: 'Shelly' });
  fs.writeFileSync(path.join(dir, path.basename(source)), JSON.stringify(town, null, 1));
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    const page = await app.api('GET', '/api/page');
    assert.ok(page.facts.some((f) => f.statement_id === 'Kyle|isFriendOf|Shelly' && f.is_in_effect), 'her page states what the town states');
    const changes = await app.api('GET', '/api/admin/changes');
    assert.equal(changes.unsavedTotal, 0, 'and it is version 1, not an unsaved change');
  } finally {
    app.stop();
  }
});

// Drag and drop on the town's graph (owner, 2026-12-02): drop one person on another and pick what links them; click
// a stated link to change it or take it away. Each is an edit of the town's rows, stated as her facts.
test('the town graph: drag a person onto another to link them, click the link to change it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  const centre = (id) => `(() => { const r = document.querySelector('#graph [data-node="${id}"] circle.shape').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;
  const fire = (type, at, target) => `(() => { const [x, y] = ${at}; document.querySelector('${target}').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: x, clientY: y, pointerId: 1, button: 0 })); })()`;
  try {
    await page.until(`document.querySelectorAll('#graph [data-node]').length === 8`, 'the graph has its eight individuals');
    const kyle = centre('Kyle'), shelly = centre('Shelly');
    await page.run(fire('pointerdown', kyle, '#graph [data-node="Kyle"] circle.shape'));
    await page.run(fire('pointermove', `(() => { const [x, y] = ${kyle}; return [x + 30, y + 30]; })()`, '#graph'));
    await page.run(fire('pointermove', shelly, '#graph'));
    await page.run(fire('pointerup', shelly, '#graph'));
    await page.until(`!document.getElementById('link-menu')?.hidden && /What is Kyle to Shelly/.test(document.getElementById('link-menu').textContent)`, 'the menu asks what Kyle is to Shelly');
    await page.run(`[...document.querySelectorAll('#link-menu button')].find((b) => /is friend of/.test(b.textContent)).click()`);
    await page.until(`!!document.querySelector('#graph [data-edge="Kyle|isFriendOf|Shelly"][data-state="stated"]')`, 'a stated link from Kyle to Shelly');
    assert.ok((await app.api('GET', '/api/page')).facts.some((f) => f.statement_id === 'Kyle|isFriendOf|Shelly' && f.is_in_effect), 'her page states it');

    await page.run(`document.querySelector('#graph [data-edge="Kyle|isFriendOf|Shelly"] path.hit').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
    await page.until(`!document.getElementById('link-menu').hidden && /change it to/.test(document.getElementById('link-menu').textContent)`, 'the menu offers what it can become');
    await page.run(`[...document.querySelectorAll('#link-menu button')].find((b) => /is spouse of/.test(b.textContent)).click()`);
    await page.until(`!!document.querySelector('#graph [data-edge="Kyle|isSpouseOf|Shelly"][data-state="stated"]') && !document.querySelector('#graph [data-edge="Kyle|isFriendOf|Shelly"][data-state="stated"]')`, 'the friendship is now a marriage');
    const facts = (await app.api('GET', '/api/page')).facts;
    assert.ok(facts.some((f) => f.statement_id === 'Kyle|isSpouseOf|Shelly' && f.is_in_effect));
    assert.ok(!facts.some((f) => f.statement_id === 'Kyle|isFriendOf|Shelly' && f.is_in_effect));
  } finally {
    app.stop();
    await page.close();
  }
});
