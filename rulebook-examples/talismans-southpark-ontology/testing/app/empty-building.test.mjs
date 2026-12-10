// "Empty building" (owner, 2026-12-10): a school nobody attends is an empty building, a class the town defines from what is stated
// (Individuals.IsEmptyBuilding, never stated), shown beside School on its card. It follows the students, on every engine.
//
// Run: node --test testing/app/empty-building.test.mjs   (needs the town model built)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const NORTH = 'NorthParkElementary', SPE = 'SouthParkElementary';
const emptyOf = async (app, id) => (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.find((r) => r.IndividualId === id)?.IsEmptyBuilding;

for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`${engine}: a school nobody attends is an empty building, and is not once somebody does`, async () => {
    const app = await startApp({ engine, port: 43271 });
    try {
      await app.api('POST', '/api/scenarios/all/run', {});
      await app.api('POST', '/api/rules/domain/switch', { on: true });
      await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: NORTH, Label: 'North Park Elementary', Reasoning: 'south-park', SortOrder: 9, IsAssertedSchool: true } }] });
      assert.equal(await emptyOf(app, NORTH), true, 'a school with no students is an empty building');
      assert.ok(!(await emptyOf(app, SPE)), 'a school Stan attends is not');
      assert.ok(!(await emptyOf(app, 'Kyle')), 'and a person never is');
      await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `Kyle|attends|${NORTH}`, Reasoning: 'south-park', Student: 'Kyle', School: NORTH } }] });
      assert.ok(!(await emptyOf(app, NORTH)), 'with a student it is a school like any other');
    } finally { app.stop(); }
  });
}

test('the card says it beside School, and the chip goes when somebody attends', async () => {
  const { openPage } = await import('./browser.mjs');
  const app = await startApp({ engine: 'typescript', port: 43272 });
  const page = await openPage('http://127.0.0.1:43272/sdlaf.html?backend=typescript');
  const card = `(document.querySelector('.person[data-id="${NORTH}"]')?.textContent || '')`;
  try {
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: NORTH, Label: 'North Park Elementary', Reasoning: 'south-park', SortOrder: 9, IsAssertedSchool: true } }] });
    await page.run('location.reload()');
    await page.until(`${card}.includes('Empty building')`, 'the chip');
    assert.match(await page.run(card), /School.*Empty building|Empty building.*School/s);
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `Kyle|attends|${NORTH}`, Reasoning: 'south-park', Student: 'Kyle', School: NORTH } }] });
    await page.run('location.reload()');
    await page.until(`document.querySelector('.person[data-id="${NORTH}"]') && !${card}.includes('Empty building')`, 'the chip gone');
  } finally { await page.close(); app.stop(); }
});
