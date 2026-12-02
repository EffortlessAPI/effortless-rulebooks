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
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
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
    assert.deepEqual(O.reading.closed.map((v) => v.path), ['explainer:attends'], 'closed world: South Park Elementary is not STATED to be a school');
    assert.deepEqual(O.reading.closed_after_reasoning, [], 'open world: the range of attends makes it one');

    const ask = (c) => app.api('POST', '/api/sdlaf/ontology/case', { case: c });
    const grades = await ask('two-grades');
    assert.ok(grades.closed.added.some((v) => v.path === 'explainer:hasGradeLevel'), 'two grades on: the one-current-value check fails');
    assert.ok(grades.reading.consistent, 'and OWL is not told it is functional, so nothing is inconsistent');
    const more = await ask('adding-never-retracts');
    assert.ok(more.concluded.added.length > 0 && more.concluded.gone.length === 0, 'adding a fact only adds conclusions');
    const contradiction = await ask('disjoint-contradiction');
    assert.equal(contradiction.reading.consistent, false, 'a parent who is also a spouse: the disjoint pair is a contradiction');
    const after = await app.api('GET', '/api/sdlaf/ontology');
    assert.equal(after.reading.concluded_count, O.reading.concluded_count, 'a case is asked of a copy: the town itself is unchanged');
  } finally {
    app.stop();
  }
});

test('the town as an ontology, in the page: the tab draws the properties and a case asks both worlds', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: env() });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.querySelectorAll('#cards .person').length === 7`, 'the town page has loaded');
    await page.run(`document.querySelector('#tabs [data-tab="ontology"]').click()`);
    await page.until(`document.querySelectorAll('#ontology-terms li').length >= 10`, 'a line per property');
    assert.match(await page.run(`document.querySelector('#ontology-terms').textContent`), /inverse of/);
    assert.match(await page.run(`document.querySelector('#ontology-worlds').textContent`), /attends/);
    await page.run(`document.querySelector('[data-ask-case="disjoint-contradiction"]').click()`);
    await page.until(`/Inconsistent/.test(document.querySelector('[data-case-id="disjoint-contradiction"] .case-answer').textContent)`, 'the case says the town would be inconsistent');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', 'no error is shown');
  } finally {
    app.stop();
    await page.close();
  }
});
