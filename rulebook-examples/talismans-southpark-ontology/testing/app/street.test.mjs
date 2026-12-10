// South Park Street, the South Park stop (talismans-southpark-sdlaf/street/, served at /sdlaf-model/street/): who lives with
// whom and who goes to which school on foot or by bus is worked out in the page from the town model's rows. Held here:
// the rules of the street on rows made for the purpose (plan.js, in Node), and the day in a real browser on the real
// model: who is where at which time, who walks and who rides, and the street rearranging itself when the town changes.
//
// Run: node --test testing/app/street.test.mjs   (needs the town model built: its generated TypeScript)
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const { plan } = createRequire(import.meta.url)(path.join(PROJECT, 'talismans-southpark-sdlaf/street/plan.js'));
const SPE = 'SouthParkElementary';

// A town as the model answers it, with only the columns the street reads.
function town({ people, schools = [], parents = [], spouses = [], attends = [], big = [] }) {
  const ind = [...people, ...schools].map((id, i) => ({ IndividualId: id, Label: id, SortOrder: i, IsSchool: schools.includes(id) ? true : null, IsBigSchool: big.includes(id) ? true : null, BigSchoolAtLeast: 3 }));
  return { tables: { Individuals: { rows: ind },
    Parenthoods: { rows: parents.map(([parent, child]) => ({ Parent: parent, Child: child, ParentOfHolds: true })) },
    Marriages: { rows: spouses.map(([a, b]) => ({ PartnerA: a, PartnerB: b })) },
    Enrollments: { rows: attends.map(([student, school]) => ({ Student: student, School: school })) } } };
}
const homes = (p) => p.households.map((h) => [...h.members].sort().join('+')).sort();

test('the rules of the street: spouses live together, every child lives with their parents; everybody else has a house of their own', () => {
  const p = plan(town({ people: ['Marvin', 'Randy', 'Sharon', 'Stan', 'Shelly', 'Kyle'], schools: ['School'],
    parents: [['Marvin', 'Randy'], ['Randy', 'Stan'], ['Randy', 'Shelly']], spouses: [['Randy', 'Sharon']], attends: [['Stan', 'School']] }));
  assert.deepEqual(homes(p), ['Kyle', 'Marvin+Randy+Sharon+Shelly+Stan'], 'every child lives with their parents, at school or not (Shelly does not go to one); only the child with no parent in town lives alone');
  assert.match(p.why.Marvin[0], /Randy, a child, lives here/);
  assert.match(p.why.Shelly[0], /child of Randy: lives at home/);
  assert.match(p.why.Stan[0], /child of Randy and goes to School: lives at home/);
  assert.match(p.why.Kyle[0], /no parent/);
  assert.deepEqual(p.schools.map((s) => [s.id, s.students, s.big]), [['School', ['Stan'], false]]);
  // A child joins their parent whether or not the parent is married; the spouse of a child comes along.
  const q = plan(town({ people: ['A', 'B', 'C', 'D'], schools: ['S'], parents: [['A', 'B']], spouses: [['B', 'C']], attends: [['B', 'S']] }));
  assert.deepEqual(homes(q), ['A+B+C', 'D']);
  // Every thing that is not a person is a structure, in the cast's order: a school, or a plain building until something says it is a school.
  assert.deepEqual(p.structures.map((x) => [x.id, x.kind]), [['School', 'school']]);
  const w = plan(town({ people: ['A', 'B', 'Place', 'Hall'], schools: ['School'], attends: [['B', 'Place'], ['A', 'School']] }));
  assert.deepEqual(w.structures.map((x) => [x.id, x.kind]), [['Place', 'building'], ['School', 'school']], 'a place somebody attends is a building, and stays one until it is a school');
  // A child who attends a place nothing says is a school yet is nobody's schoolchild, and the place is no house; the child still lives with the parent.
  const s = town({ people: ['A', 'B', 'Place'], parents: [['A', 'B']], attends: [['B', 'Place']] });
  assert.deepEqual(homes(plan(s)), ['A+B']);
  assert.deepEqual(plan(s).unknown.map((x) => x.id), ['Place']);
  // A parent whose link does not hold (a rule that is off) is not a parent.
  const t = town({ people: ['A', 'B'], schools: ['S'], parents: [['A', 'B']], attends: [['B', 'S']] });
  t.tables.Parenthoods.rows[0].ParentOfHolds = null;
  assert.deepEqual(homes(plan(t)), ['A', 'B']);
});

test('the day on the street, on the real model: on foot to a small school, by bus to a big one, back home in the afternoon; the street follows the town', async () => {
  const app = await startApp({ engine: 'typescript', port: 43267 });
  const page = await openPage('http://127.0.0.1:43267/sdlaf-model/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    // her seed with every teaching fact in effect and the Domain and range rule on: Stan attends South Park Elementary, so it is a school
    await app.api('POST', '/api/scenarios/all/run', {});
    // Until the rule that concludes it is on, the place Stan attends is a building: drawn, with no playground and no neon.
    await page.until(`window.street && street.plan()?.structures.length === 1 && document.querySelector('.building[data-building="SouthParkElementary"]')`, 'the place Stan attends, as a building');
    assert.equal(await page.run(`document.querySelectorAll('.school, .playground').length`), 0, 'a building has no playground');
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a street with a school');
    assert.ok(await page.run(`!!document.querySelector('.school[data-school="SouthParkElementary"] .playground') && !document.querySelector('.building')`), 'once it is a school it has a playground, and is no plain building');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school > rect').getBoundingClientRect(), p = document.querySelector('.playground').getBoundingClientRect(); return p.x >= s.right - 20 && p.width > 100; })()`), 'beside the building');
    await page.run(`street.setTime(0.05)`);
    const p = await page.run(`street.plan()`);
    assert.deepEqual(homes(p), ['Kyle', 'Marvin+Randy+Sharon+Shelly+Stan'], 'Randy and Sharon are married, their children live with them (Stan goes to school, Shelly does not) and Randy lives with his parent');
    assert.equal(p.schools[0].big, false);
    // The day runs at 4x to begin with; FF makes it 10x and pressing it again gives the chosen speed back.
    const speedOf = () => page.run(`[street.speed(), document.getElementById('ff').getAttribute('aria-pressed')].join()`);
    assert.equal(await speedOf(), '4,false', 'it starts on 4x');
    await page.run(`document.getElementById('ff').click()`);
    assert.equal(await speedOf(), '10,true', 'FF is 10x');
    await page.run(`document.getElementById('ff').click()`);
    assert.equal(await speedOf(), '4,false', 'and back');
    assert.equal(await page.run(`document.querySelectorAll('.neon').length`), 0, 'a school that is not big has no neon sign');
    // One student: he walks. At home at dawn, on the sidewalk on the way, at school during the day, on the sidewalk again, and home.
    assert.equal((await at('Stan', 0.05)).mode, 'home');
    const out = await at('Stan', 0.2);
    assert.equal(out.mode, 'walk');
    assert.equal(out.y, 292, 'on the sidewalk');
    const school = await page.run(`street.layout().schools[0].cx`);
    assert.equal((await at('Stan', 0.4)).mode, 'school');
    assert.ok(Math.abs((await at('Stan', 0.4)).x - school) < 40, 'at the school');
    assert.equal((await at('Stan', 0.6)).mode, 'walk');
    assert.equal((await at('Stan', 0.9)).mode, 'home');
    // Everybody who does not go to school stays at home all day.
    for (const who of ['Marvin', 'Sharon', 'Shelly', 'Kyle']) for (const t of [0.05, 0.2, 0.4, 0.6, 0.9]) assert.equal((await at(who, t)).mode, 'home', `${who} is at home at ${t}`);

    // Three more students make it a big school (the model says so: at least 3): a bus takes all of them.
    for (const who of ['Kyle', 'Shelly', 'Randy']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    await page.until(`street.plan().schools[0]?.big === true`, 'the street follows the town: a big school');
    // BIG is a neon sign in the middle of the building, and it flickers on as the school becomes big.
    await page.until(`document.querySelector('.school .neon.flicker-on[data-neon="on"]')`, 'the neon sign flickers on');
    assert.equal(await page.run(`document.querySelector('.school .neon text').textContent`), 'BIG');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school > rect').getBoundingClientRect(), n = document.querySelector('.school .neon').getBoundingClientRect(); return Math.abs((n.x + n.width / 2) - (s.x + s.width / 2)) < 3 && n.y > s.y && n.bottom < s.bottom; })()`), 'in the middle of the building');
    assert.ok(!(await page.run(`document.querySelector('.school .sign').textContent`)).includes('BIG'), 'and no longer in the school\'s name line');
    assert.notEqual(await page.run(`getComputedStyle(document.querySelector('.school .neon')).animationName`), 'none', 'a flicker is playing');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.school .neon')).animationDuration`), '1.5s', 'a flicker of 1500 ms, not a blink');
    // A drawing of the street while it goes on (anything else changing) joins it part way: it is not cut short.
    await page.run(`street.redraw()`);
    assert.match(await page.run(`document.querySelector('.school .neon.flicker-on')?.style.animationDelay || 'none'`), /^-\d+ms$/, 'the redrawn sign carries on from where it was');
    // A big school is bigger than a small one, and has a parking lot in front of its playground, where the bus waits when it is not in use.
    assert.equal(await page.run(`document.querySelectorAll('.school.big .parking-lot').length`), 1, 'a big school has a lot');
    const wall = await page.run(`(() => { const r = document.querySelector('.school > rect'); return [r.width.baseVal.value, r.height.baseVal.value]; })()`);
    assert.ok(wall[0] >= 340 && wall[1] >= 120, `a big school is bigger than the 230 x 84 of a small one: ${wall}`);
    const lot = await page.run(`(() => { const l = document.querySelector('.parking-lot rect').getBoundingClientRect(), p = document.querySelector('.playground rect').getBoundingClientRect(); return [l.x, l.right, p.x, p.right, l.y, p.bottom]; })()`);
    assert.ok(Math.abs(lot[0] - lot[2]) < 2 && Math.abs(lot[1] - lot[3]) < 2 && lot[4] >= lot[5] - 6, `the lot is in front of the playground (under it): ${lot}`);
    const park = await page.run(`(() => { const b = street.layout().buses.values().next().value; return [street.busAt(b, 0.02), street.busAt(b, 0.4), street.busAt(b, 0.2), street.busAt(b, 0.9), b.park]; })()`);
    assert.deepEqual([park[0], park[1], park[3]], [park[4], park[4], park[4]], 'the bus is in the lot at dawn, in the middle of the school day and in the evening');
    assert.equal(park[2].y, 330, 'and on the road when it is carrying children');
    await page.run(`street.setTime(0.05)`);
    assert.deepEqual(homes(await page.run(`street.plan()`)), ['Kyle', 'Marvin+Randy+Sharon+Shelly+Stan'], 'every child lives with their parents, so going to school or not changes nothing about who lives where');
    const modes = async (t) => Object.fromEntries(await Promise.all(['Stan', 'Kyle', 'Shelly', 'Randy', 'Marvin'].map(async (w) => [w, (await at(w, t)).mode])));
    assert.deepEqual(await modes(0.05), { Stan: 'home', Kyle: 'home', Shelly: 'home', Randy: 'home', Marvin: 'home' });
    const morning = await modes(0.25);
    assert.ok(['Stan', 'Kyle', 'Shelly', 'Randy'].every((w) => morning[w] === 'ride' || morning[w] === 'walk') && ['Stan', 'Kyle', 'Shelly', 'Randy'].some((w) => morning[w] === 'ride'), `the students are on the bus: ${JSON.stringify(morning)}`);
    assert.equal(morning.Marvin, 'home', 'and the one who does not go to school stays');
    assert.deepEqual(await modes(0.4), { Stan: 'school', Kyle: 'school', Shelly: 'school', Randy: 'school', Marvin: 'home' });
    const back = await modes(0.65);
    assert.ok(['Stan', 'Kyle', 'Shelly', 'Randy'].some((w) => back[w] === 'ride'), `and home again on the bus: ${JSON.stringify(back)}`);
    assert.deepEqual(await modes(0.9), { Stan: 'home', Kyle: 'home', Shelly: 'home', Randy: 'home', Marvin: 'home' });
    // The bus is on the road, and nobody who rides is on the sidewalk.
    const ride = await page.run(`(() => { for (const t of [0.2, 0.25, 0.65]) for (const id of ['Stan', 'Kyle', 'Shelly', 'Randy']) { const w = street.where(id, t); if (w.mode === 'ride') return w; } return null; })()`);
    assert.ok(ride && ride.y > 300 && ride.y < 352, 'a rider is on the road');
    // Two students leaving take the school below three again (the model's own line): the sign flickers out.
    await app.api('POST', '/api/sdlaf/edit', { edits: ['Randy', 'Kyle'].map((who) => ({ op: 'remove', table: 'Enrollments', key: `${who}|attends|${SPE}` })) });
    await page.until(`street.plan().schools[0]?.big === false && document.querySelector('.school .neon.flicker-off[data-neon="off"]')`, 'the neon sign flickers out');
    // The page says why somebody lives where they do, in the model's own words.
    assert.match((await page.run(`street.plan().why.Kyle.join(' ')`)), /no parent/);
  } finally { await page.close(); app.stop(); }
});
