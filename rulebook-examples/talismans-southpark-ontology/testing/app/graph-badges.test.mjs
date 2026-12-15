// The town's graph beside a stop wears the street's markers, so every stop shows the same state as the street: a student a
// graduation cap, whoever goes to a big school a bus, a big school its BIG sign (owner, 2026-12-11: "These will be consistent
// markers so that we are always showing a consistent state, and will see those changes in real time"). Which class wears which
// badge is a column of FactPatterns (Badge), never a class or a table named in the page; tab 4 of the previous app is unchanged.
//
// Run: node --test testing/app/graph-badges.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const badgesOf = (id) => `[...document.querySelectorAll('#graph [data-node="${id}"] .node-badge')].map((b) => b.getAttribute('data-badge')).sort()`;

for (const [engine, port] of [['typescript', 43301], ['postgres', 43303]]) {
  test(`the graph beside a stop wears the street's badges and follows the town at once (${engine})`, async () => {
    const app = await startApp({ engine, port });
    const page = await openPage(`http://127.0.0.1:${port}/sdlaf.html?frame=graph`);
    try {
      await page.size(1300, 900);
      await page.until(`document.querySelector('#graph [data-node="Stan"]')`, 'the graph');
      await app.api('POST', '/api/engine', { id: engine });        // the engine is the app's own (nothing is kept in the browser): every page follows it
      await page.run(`location.reload()`);
      await new Promise((r) => setTimeout(r, 500));
      await page.until(`document.querySelector('#graph [data-node="Stan"]') && document.querySelector('#graph [data-node="SouthParkElementary"]')`, 'the graph, on its engine');
      // The seed: Stan attends South Park Elementary, so he is a student (Domain and range); one student is no big school.
      assert.deepEqual(await page.run(badgesOf('Stan')), ['student'], 'Stan is a student: a cap, and no bus yet');
      assert.deepEqual(await page.run(badgesOf('SouthParkElementary')), [], 'one student is no big school');
      assert.deepEqual(await page.run(badgesOf('Randy')), [], 'Randy is no student');

      const world = (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].ReasoningId;
      await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolMinSize: 1 } }] });
      await page.until(`${badgesOf('SouthParkElementary')}.join() === 'big'`, 'the school wears its BIG sign once one student makes a school big', 20000);
      assert.deepEqual(await page.run(badgesOf('Stan')), ['bus', 'student'], 'and Stan the bus beside his cap');

      await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolMinSize: 3 } }] });
      await page.until(`${badgesOf('SouthParkElementary')}.length === 0`, 'the sign goes when the school is small again', 20000);
      assert.deepEqual(await page.run(badgesOf('Stan')), ['student'], 'and the bus with it');
    } finally { await page.close(); app.stop(); }
  });
}

// An empty building (a school nobody attends) wears EMPTY, as the street hangs an EMPTY sign on it (owner, 2026-12-11: "Just like
// we get the BIG sign, we need an EMPTY sign and badge"); the sign goes as soon as somebody attends it.
test('a school nobody attends wears an EMPTY badge beside a stop, until somebody attends it', async () => {
  const app = await startApp({ engine: 'typescript', port: 43307 });
  const page = await openPage('http://127.0.0.1:43307/sdlaf.html?frame=graph');
  const NORTH = 'NorthParkElementary';
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelector('#graph [data-node="Stan"]')`, 'the graph');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: NORTH, Label: 'North Park Elementary', Reasoning: 'south-park', SortOrder: 9, IsAssertedSchool: true } }] });
    await page.until(`${badgesOf(NORTH)}.join() === 'empty'`, 'the school nobody attends wears EMPTY', 20000);
    assert.equal(await page.run(`document.querySelector('#graph [data-node="${NORTH}"] .node-badge[data-badge="empty"] text').textContent`), 'EMPTY');
    assert.deepEqual(await page.run(badgesOf('SouthParkElementary')), [], 'a school Stan attends is not empty');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `Kyle|attends|${NORTH}`, Reasoning: 'south-park', Student: 'Kyle', School: NORTH } }] });
    await page.until(`${badgesOf(NORTH)}.length === 0`, 'the EMPTY badge goes once Kyle attends it', 20000);
  } finally { await page.close(); app.stop(); }
});

test('tab 4 of the previous app is unchanged: its graph wears no badges', async () => {
  const app = await startApp({ engine: 'typescript', port: 43305 });
  const page = await openPage('http://127.0.0.1:43305/sdlaf.html');
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelector('#graph [data-node="Stan"]')`, 'the graph');
    assert.equal(await page.run(`document.querySelectorAll('#graph .node-badge').length`), 0);
  } finally { await page.close(); app.stop(); }
});
