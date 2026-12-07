// The school office (talismans-southpark-sdlaf/office/, served at /sdlaf-model/office/): a page of the model's own,
// made from one sentence ("each school, its students by grade, and a way to enroll someone"). It holds no rules, so
// what it shows is held here to what the engine computes, in a real browser, before and after its Enroll.
//
// Run: node --test testing/app/office.test.mjs   (needs the town model built: its explainer and generated TypeScript)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43287;
const SPE = 'SouthParkElementary';

test('the school office shows what the model computes, and its Enroll is one enrollment of the town', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  let page;
  try {
    // her seed with every teaching fact in effect and the Domain and range rule on: Stan attends South Park Elementary,
    // so it is concluded a school
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    const school = async () => (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.find((r) => r.IndividualId === SPE);
    const before = await school();
    assert.equal(before.IsSchool, true, 'the model concludes that South Park Elementary is a school');
    page = await openPage(`http://127.0.0.1:${PORT}/sdlaf-model/office/`);
    await page.until(`document.querySelector('[data-school="${SPE}"] .count')`);
    // (the count is read as the number itself: the explainer adds its badge after it, inside the mark)
    const shown = () => page.run(`(() => { const s = document.querySelector('[data-school="${SPE}"]'); return {
      count: s.querySelector('.count [data-er-dag]').firstChild.textContent.trim(), students: [...s.querySelectorAll('[data-student]')].map((x) => x.dataset.student),
      big: !!s.querySelector('[data-big]'), marks: [...s.querySelectorAll('[data-er-dag]')].map((x) => x.dataset.erDag) }; })()`);
    let s = await shown();
    assert.equal(s.count, String(before.StudentCount), "the count is the model's StudentCount, not a count made in the page");
    assert.deepEqual(s.students, ['Stan']);
    assert.equal(s.big, before.IsBigSchool === true);
    assert.ok(s.marks.includes('Individuals.StudentCount') && s.marks.includes('Individuals.IsStudentConcluded'), 'each derived value is marked for the explainer');
    // every table and field the page marks is one the model has
    const tables = (await app.api('GET', '/api/sdlaf')).tables;
    for (const m of s.marks) { const [t, f] = m.split('.'); assert.ok(tables[t] && tables[t].fields.some((x) => x.name === f), `${m} is a field of the model`); }

    // Enroll Kyle with the page's own control
    await page.run(`(() => { const f = document.querySelector('form[data-enroll="${SPE}"]'); f.elements.who.value = 'Kyle'; f.requestSubmit(); })()`);
    await page.until(`document.querySelector('[data-school="${SPE}"] [data-student="Kyle"]')`);
    const after = await school();
    s = await shown();
    assert.equal(after.StudentCount, before.StudentCount + 1, 'the town has one more enrollment');
    assert.equal(s.count, String(after.StudentCount));
    const facts = (await app.api('GET', '/api/page')).facts;
    assert.ok(facts.some((f) => f.statement_id === `Kyle|attends|${SPE}` && f.is_in_effect), "and it is a fact on Talisman's explainer too");
  } finally {
    if (page) await page.close();
    app.stop();
  }
});

// owner, 2026-12-06: a student who attends a big school carries a badge, drawn on the person. The model works it out
// (Individuals.AttendsBigSchool: the enrollments whose school is big, counted); the page only draws it.
test('the school office marks each student of a big school with the model\'s own AttendsBigSchool', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  let page;
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Kyle', 'Shelly', 'Butters']) await app.api('POST', '/api/facts', { subject: who, property: 'attends', object: 'South Park Elementary' });
    const rows = (await app.api('GET', '/api/sdlaf')).tables.Individuals.rows;
    assert.equal(rows.find((r) => r.IndividualId === SPE).IsBigSchool, true, 'four students: the model says South Park Elementary is a big school');
    page = await openPage(`http://127.0.0.1:${PORT + 1}/sdlaf-model/office/`);
    await page.until(`document.querySelector('[data-school="${SPE}"] [data-student="Butters"]')`);
    const badges = await page.run(`[...document.querySelectorAll('[data-student]')].map((x) => ({ id: x.dataset.student, badge: !!x.querySelector('[data-big-student] [data-er-dag="Individuals.AttendsBigSchool"]') }))`);
    assert.equal(badges.length, 4);
    for (const b of badges) assert.equal(b.badge, rows.find((r) => r.IndividualId === b.id).AttendsBigSchool === true, `${b.id}: the badge is the model's AttendsBigSchool`);
    assert.ok(badges.every((b) => b.badge), 'every student of a big school carries it');
  } finally {
    if (page) await page.close();
    app.stop();
  }
});
