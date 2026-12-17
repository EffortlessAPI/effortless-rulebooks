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
// The street's day is told with one school, South Park Elementary, the seed also has North Park High, an empty school, which these tests take out of the town first
// (the street's own rules for an empty school are held in 'a school nobody attends' below, on rows made for the purpose).
async function startOneSchool(options) {
  const app = await startApp(options);
  const world = (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].ReasoningId;
  // ... and with a school that is big from three students: these days are told with that setting (the seed's own is 2).
  // ... and with physical addresses and juggling out of the town's ontology (version 1 says both; the facts are kept, none in effect): the houses
  // and the afternoons are the street's own. A test that is about one of them puts it back.
  await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'remove', table: 'Individuals', key: 'NorthParkHigh' }, { op: 'patch', table: 'Reasoning', key: world, values: { BigSchoolMinSize: 3 } },
    ...['hasAddress', 'isJuggler'].map((id) => ({ op: 'patch', table: 'PropertyDefinitions', key: id, values: { IsDefined: false } }))] });
  return app;
}

// A town as the model answers it, with only the columns the street reads.
function town({ people, schools = [], parents = [], spouses = [], attends = [], big = [], bare = [], said = [], friends = [] }) {
  const ind = [...people, ...schools].map((id, i) => ({ IndividualId: id, Label: id, SortOrder: i, IsSchool: schools.includes(id) ? true : null, IsBigSchool: big.includes(id) ? true : null, StatedFactCount: schools.includes(id) || bare.includes(id) ? 0 : 1, BigSchoolMinSize: 3, IsStudent: attends.some(([a]) => a === id) ? true : null, AttendsBigSchool: attends.some(([who, school]) => who === id && big.includes(school)) ? true : null }));
  return { tables: { Individuals: { rows: ind },
    Parenthoods: { rows: parents.map(([parent, child]) => ({ Parent: parent, Child: child, ParentOfHolds: true })) },
    Marriages: { rows: spouses.map(([a, b]) => ({ PartnerA: a, PartnerB: b })) },
    Friendships: { rows: friends.map(([a, b, mirrored = false]) => ({ FriendA: a, FriendB: b, MirrorIsConcluded: mirrored ? true : null })) },
    Enrollments: { rows: attends.map(([student, school]) => ({ Student: student, School: school })) },
    // what somebody says about themselves, as [who, property, text]: a favorite color, a physical address
    OtherFacts: { rows: said.map(([who, property, text], i) => ({ Subject: who, Property: property, ObjectText: text, StatedSeq: i + 1 })) } } };
}
const homes = (p) => p.households.map((h) => [...h.members].sort().join('+')).sort();

// Found while watching the film of a day in South Park as an ontologist (2026-12-13): with Marvin's own address taken away, the street's note on
// Marvin said "no parent, child or spouse in town: a house of their own", while the graph beside it says Marvin is parent of Randy. Randy says an
// address of his own (Marsh Farm), so the grandparent's note was never made, and Marvin was left with a note about nobody being related to him.
test('a grandparent whose child says an address of their own is not told they have nobody in town', () => {
  const p = plan(town({ people: ['Marvin', 'Randy', 'Stan'], parents: [['Marvin', 'Randy'], ['Randy', 'Stan']], said: [['Randy', 'hasAddress', 'Marsh Farm']] }));
  assert.deepEqual(homes(p), ['Marvin', 'Randy+Stan']);
  assert.doesNotMatch(p.why.Marvin.join(' '), /no parent, child or spouse in town/, 'Randy is Marvin\'s child, and is in town');
  assert.match(p.why.Marvin.join(' '), /Randy, a child, says they live at Marsh Farm/);
});

test('the rules of the street: spouses live together, every child lives with their parents; everybody else has a house of their own', () => {
  const p = plan(town({ people: ['Marvin', 'Randy', 'Sharon', 'Stan', 'Shelly', 'Kyle'], schools: ['School'],
    parents: [['Marvin', 'Randy'], ['Randy', 'Stan'], ['Randy', 'Shelly']], spouses: [['Randy', 'Sharon']], attends: [['Stan', 'School']] }));
  assert.deepEqual(homes(p), ['Kyle', 'Marvin', 'Randy+Sharon+Shelly+Stan'], 'every child lives with their parents, at school or not (Shelly does not go to one); a grandparent and the child with no parent in town live alone');
  assert.match(p.why.Marvin[0], /Randy has a family of their own: a grandparent lives alone/);
  assert.match(p.why.Randy[0], /spouse of Sharon: they live together/);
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
  // Spouses ALWAYS live together (owner, 2026-12-13): nothing takes one out of the house, and the children are in it, never at one house or the other.
  const marriedPair = town({ people: ['Randy', 'Sharon', 'Stan'], parents: [['Randy', 'Stan']], spouses: [['Randy', 'Sharon']] });
  assert.deepEqual(homes(plan(marriedPair, { apart: ['Sharon'] })), ['Randy+Sharon+Stan'], 'there is no way for the street to keep spouses apart');
  assert.deepEqual(plan(marriedPair).shared, {});
  // A child whose parents are not married and live in two houses is in one or the other, their first parent's first.
  const unmarried = plan(town({ people: ['Randy', 'Sharon', 'Stan'], parents: [['Randy', 'Stan'], ['Sharon', 'Stan']] }));
  assert.deepEqual(homes(unmarried), ['Randy+Stan', 'Sharon']);
  assert.deepEqual(unmarried.shared, { Stan: [unmarried.homeOf.Stan, unmarried.homeOf.Sharon] }, 'Stan may be at either house, his own first');
  assert.match(unmarried.why.Stan.join(' '), /their parents live in two houses/);
  // Grandparents live alone: somebody who is a child and a parent lives with their own family.
  const g = plan(town({ people: ['G', 'P', 'Q', 'C'], parents: [['G', 'P'], ['P', 'C']], spouses: [['P', 'Q']] }));
  assert.deepEqual(homes(g), ['C+P+Q', 'G']);
  // An individual with nothing about it is no person: it is an empty building, drawn and listed as one (a thing typed in is one).
  const e = plan(town({ people: ['A', 'Annex'], bare: ['Annex'] }));
  assert.deepEqual(e.people.map((x) => x.id), ['A']);
  assert.deepEqual(e.empty.map((x) => x.id), ['Annex']);
  assert.deepEqual(e.structures.map((x) => [x.id, x.kind, x.empty]), [['Annex', 'building', true]]);
  // A child at a big school carries the badge (the model's own AttendsBigSchool); a child at a small one, or at none, does not.
  const b = plan(town({ people: ['A', 'B', 'C'], schools: ['Big', 'Small'], attends: [['A', 'Big'], ['B', 'Small']], big: ['Big'] }));
  assert.deepEqual(b.people.map((x) => [x.id, x.bigSchool]), [['A', true], ['B', false], ['C', false]]);
  // A student (the model's own IsStudent) is marked too, whatever school they are at; somebody who attends nowhere is not.
  assert.deepEqual(b.people.map((x) => [x.id, x.student]), [['A', true], ['B', true], ['C', false]]);
  // A child who attends a place nothing says is a school yet is nobody's schoolchild, and the place is no house; the child still lives with the parent.
  const s = town({ people: ['A', 'B', 'Place'], parents: [['A', 'B']], attends: [['B', 'Place']] });
  assert.deepEqual(homes(plan(s)), ['A+B']);
  assert.deepEqual(plan(s).unknown.map((x) => x.id), ['Place']);
  // A parent whose link does not hold (a rule that is off) is not a parent.
  const t = town({ people: ['A', 'B'], schools: ['S'], parents: [['A', 'B']], attends: [['B', 'S']] });
  t.tables.Parenthoods.rows[0].ParentOfHolds = null;
  assert.deepEqual(homes(plan(t)), ['A', 'B']);
});

// Somebody nothing is known about is in no house (owner, 2026-12-17: "When we know nothing about an individual there should be list of unknowns over on the
// right side. don't put them in a house."): a person added from the avatars, with a face and nothing said about them, waits in the list of unknowns until
// something is said (a link, a school, an address, a color, an age). Without a face it is still the empty building (above).
test('somebody nothing is known about is in the list of unknowns, not in a house; anything said about them moves them in', () => {
  const v = town({ people: ['Randy', 'Stan', 'Butters', 'Wendy'], parents: [['Randy', 'Stan']], bare: ['Butters', 'Wendy'], said: [['Wendy', 'hasFavoriteColor', 'red']] });
  for (const r of v.tables.Individuals.rows) if (r.IndividualId === 'Butters' || r.IndividualId === 'Wendy') r.PortraitImage = `https://example.org/${r.IndividualId}.png`;
  const p = plan(v);
  assert.deepEqual(p.unknowns.map((x) => [x.id, x.label, x.image]), [['Butters', 'Butters', 'https://example.org/Butters.png']], 'Butters: a face and nothing else');
  assert.deepEqual(homes(p), ['Randy+Stan', 'Wendy'], 'nobody nothing is known about has a house; a favorite color is something known');
  assert.ok(!p.people.some((x) => x.id === 'Butters') && !p.structures.some((x) => x.id === 'Butters') && !p.empty.some((x) => x.id === 'Butters'), 'and is neither a person on the street nor a building');
  // A link is something known: Butters, a friend of Stan's, moves in.
  const f = town({ people: ['Randy', 'Stan', 'Butters'], parents: [['Randy', 'Stan']], bare: ['Butters'], friends: [['Butters', 'Stan', true]] });
  f.tables.Individuals.rows.find((r) => r.IndividualId === 'Butters').PortraitImage = 'x.png';
  f.tables.Individuals.rows.find((r) => r.IndividualId === 'Butters').FriendCount = 1;
  assert.deepEqual(plan(f).unknowns, []);
  assert.deepEqual(homes(plan(f)), ['Butters', 'Randy+Stan']);
});

// Every house has a number (owner, 2026-12-13: "The addresses should be 101, 102, 103, etc main st. So we put together a house for '101 main st' for anyone with a
// specific house number attribute. And everyone else just gets the next number assigned after any predefined numbers. And the house NUMBER overrides everything else.
// No house numbers then get matched with the same housing arrangements that currently drive the town. But it means that we can put anyone in the same house by just
// explicitly setting their address."). A person's favorite color colours the outside of their picture.
test('every house has a number: an address somebody says is the house and overrides spouses and parents; the others live as they always did and are numbered after the stated ones', () => {
  const people = ['Marvin', 'Randy', 'Sharon', 'Stan', 'Kyle', 'Gerald'], parents = [['Marvin', 'Randy'], ['Randy', 'Stan']], spouses = [['Randy', 'Sharon']];
  // Nobody says an address: the houses are what they always were, and every one has a number, from 101, in the cast's order.
  const none = plan(town({ people, parents, spouses }));
  assert.deepEqual(homes(none), ['Gerald', 'Kyle', 'Marvin', 'Randy+Sharon+Stan']);
  assert.deepEqual(none.households.map((h) => [h.members.join('+'), h.address]), [['Marvin', '101 Main St'], ['Randy+Sharon+Stan', '102 Main St'], ['Kyle', '103 Main St'], ['Gerald', '104 Main St']]);
  assert.ok(none.people.every((x) => x.address === null && x.color === null), 'nobody says an address or a color: a person has none of their own');
  // The same words are the same house, whatever their case and spacing; the people who say it live in it; the others are numbered after the stated ones (102 is the highest).
  const at = plan(town({ people, parents, spouses, said: [['Kyle', 'hasAddress', '101 Main St'], ['Gerald', 'hasAddress', ' 101  main st '], ['Marvin', 'hasAddress', '102 Main St']] }));
  assert.deepEqual(homes(at), ['Gerald+Kyle', 'Marvin', 'Randy+Sharon+Stan']);
  assert.equal(at.households.find((h) => h.members.includes('Kyle')).address, '101 Main St');
  assert.equal(at.households.find((h) => h.members.includes('Marvin')).address, '102 Main St');
  assert.equal(at.households.find((h) => h.members.includes('Randy')).address, '103 Main St', 'a house nobody gave an address is numbered after the stated ones');
  assert.match(at.why.Kyle[0], /lives at 101 Main St/);
  // A child who says an address lives there, not with their parents; one who says none still lives with them, in the parent's house.
  const child = plan(town({ people: ['Randy', 'Stan', 'Kyle'], parents: [['Randy', 'Stan'], ['Randy', 'Kyle']], said: [['Randy', 'hasAddress', '7 Elm St'], ['Kyle', 'hasAddress', '9 Oak St']] }));
  assert.deepEqual(homes(child), ['Kyle', 'Randy+Stan']);
  assert.equal(child.households.find((h) => h.members.includes('Stan')).address, '7 Elm St', 'the child with no address of their own is at the parent\'s, and the house has its address');
  assert.match(child.why.Kyle.join(' '), /says they live at 9 Oak St/);
  // The number comes before a marriage: two addresses for a married couple are two houses, and it is said why.
  const spouses2 = plan(town({ people: ['Randy', 'Sharon', 'Stan'], parents: [['Randy', 'Stan']], spouses: [['Randy', 'Sharon']], said: [['Randy', 'hasAddress', '1 A St'], ['Sharon', 'hasAddress', '2 B St']] }));
  assert.deepEqual(homes(spouses2), ['Randy+Stan', 'Sharon'], 'each lives at the address they say');
  assert.deepEqual(spouses2.households.map((h) => h.address), ['1 A St', '2 B St']);
  assert.match(spouses2.why.Sharon.join(' '), /spouse of Randy, but they say different addresses/);
  // A spouse with no address of their own lives at the address of the one who has it; the same address puts anybody in one house, married or not.
  const one = plan(town({ people: ['Randy', 'Sharon'], spouses: [['Randy', 'Sharon']], said: [['Sharon', 'hasAddress', '3 C St']] }));
  assert.deepEqual(one.households.map((h) => [h.members.join('+'), h.address]), [['Randy+Sharon', '3 C St']]);
  const sameHouse = plan(town({ people: ['Randy', 'Kyle', 'Gerald'], said: [['Randy', 'hasAddress', '5 D St'], ['Kyle', 'hasAddress', '5 D St']] }));
  assert.deepEqual(sameHouse.households.map((h) => [h.members.join('+'), h.address]), [['Randy+Kyle', '5 D St'], ['Gerald', '101 Main St']]);
  // The latest thing somebody says about a favorite color is the current one; a color is on the person's row, and a blank says none.
  const colour = plan(town({ people: ['Stan', 'Kyle'], said: [['Stan', 'hasFavoriteColor', 'blue'], ['Stan', 'hasFavoriteColor', 'teal'], ['Kyle', 'hasFavoriteColor', '   ']] }));
  assert.deepEqual(colour.people.map((x) => [x.id, x.color]), [['Stan', 'teal'], ['Kyle', null]]);
});

// After school the friends who go to a school go to the park, to the right of the houses, and play there; the rest go home (owner, 2026-12-13).
test('friends are friends both ways or by the Symmetric rule, and nobody else', () => {
  const both = plan(town({ people: ['A', 'B', 'C'], friends: [['A', 'B'], ['B', 'A']] }));
  assert.deepEqual(both.friends, { A: ['B'], B: ['A'], C: [] });
  const mirrored = plan(town({ people: ['A', 'B'], friends: [['A', 'B', true]] }));
  assert.deepEqual(mirrored.friends, { A: ['B'], B: ['A'] }, 'a link the Symmetric rule mirrors is both ways');
  const oneWay = plan(town({ people: ['A', 'B'], friends: [['A', 'B']] }));
  assert.deepEqual(oneWay.friends, { A: [], B: [] }, 'with the rule off a one-sided link is no friendship');
});

// Siblings fight each night; friends play at the park every afternoon, at school or not; the juggler goes beside the park, in a clown hat, and ignores them
// (owner, 2026-12-13); a school or any building has the pencil a person has; and the rules are switched under the street as under the town's graph.
test('siblings (is sibling of, said from either end: a parent in common is not enough) and jugglers are in the plan', () => {
  const p = plan(town({ people: ['Randy', 'Stan', 'Shelly', 'Kyle'], parents: [['Randy', 'Stan'], ['Randy', 'Shelly']], said: [['Kyle', 'isJuggler', 'true'], ['Stan', 'isJuggler', 'false']] }));
  assert.deepEqual(p.siblings, { Randy: [], Stan: [], Shelly: [], Kyle: [] }, 'a parent in common says nothing of siblings: only is sibling of does');
  const q = plan(town({ people: ['Randy', 'Stan', 'Shelly', 'Kyle'], parents: [['Randy', 'Stan']], said: [['Shelly', 'isSiblingOf', 'Stan']] }));
  assert.deepEqual(q.siblings, { Randy: [], Stan: ['Shelly'], Shelly: ['Stan'], Kyle: [] });
  assert.deepEqual(p.people.map((x) => [x.id, x.juggler]), [['Randy', false], ['Stan', false], ['Shelly', false], ['Kyle', true]]);
});

test('every afternoon the friends play at the park and the juggler juggles beside it, siblings fight at night, a school has a pencil, and the rules are switched under the street', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43264 });
  const page = await openPage('http://127.0.0.1:43264/sdlaf-model/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Stan and Kyle are friends and neither goes to a school here: both still go to the park. Shelly is a juggler, and Randy's friend.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: 'isJuggler', values: { IsDefined: true } }, { op: 'insert', table: 'Friendships', values: { FriendshipId: 'Shelly|isFriendOf|Randy', Reasoning: 'south-park', FriendA: 'Shelly', FriendB: 'Randy' } }] });
    await page.until(`window.street && street.layout().players.size >= 3`, 'the ones who go to the park');
    const players = await page.run(`[...street.layout().players].map(([id, g]) => [id, g.juggle]).sort()`);
    assert.deepEqual(players, [['Kyle', false], ['Shelly', true], ['Stan', false]], 'Stan and Kyle are friends; Shelly juggles, and Randy (her friend) does not go: she ignores her friends, and he has no friend left to play with');
    const park = await page.run(`street.layout().park`);
    const mid = (g) => (0.55 + g.t1 + (0.735 - g.t2)) / 2;
    const gOf = (id) => page.run(`(() => { const g = street.layout().players.get(${JSON.stringify(id)}); return { t1: g.t1, t2: g.t2 }; })()`);
    const stan = await at('Stan', mid(await gOf('Stan')));
    assert.equal(stan.mode, 'park');
    assert.ok(stan.x >= park.x0 - 5 && stan.x <= park.x0 + park.w + 5, 'Stan plays in the park, school or not');
    const shelly = await at('Shelly', mid(await gOf('Shelly')));
    assert.equal(shelly.mode, 'juggle');
    assert.ok(shelly.x > park.x0 + park.w, `the juggler is just to the right of the playground (${shelly.x} > ${park.x0 + park.w})`);
    // Drawn there: a clown hat and balls on the juggler and on nobody else.
    await page.run(`street.setTime(${mid(await gOf('Shelly'))})`);
    await page.until(`document.querySelector('.person[data-person="Shelly"] .clown')?.getAttribute('display') === 'inline'`, 'the clown hat is on');
    assert.equal(await page.run(`document.querySelectorAll('.person .clown[display="inline"]').length`), 1, 'on one only');
    assert.equal(await page.run(`document.querySelector('.person[data-person="Shelly"] .balls').getAttribute('display')`), 'inline', 'and the balls');
    // Siblings fight at night: Stan and Shelly (version 1 says Stan is sibling of Shelly) are at home and fighting, and not in the day.
    await page.run(`street.setTime(0.95)`);
    await page.until(`street.fights().length === 1`, 'a fight at night');
    assert.deepEqual(await page.run(`street.fights()`), ['Shelly|Stan']);
    assert.ok(await page.run(`!!document.querySelector('.fight .star')`), 'the cloud is drawn');
    await page.run(`street.setTime(0.4)`);
    await page.until(`street.fights().length === 0`, 'and none by day');
    // A school has the pencil a person has: it opens that individual's card.
    assert.equal(await page.run(`document.querySelectorAll('.school .pencil').length`), 1, 'the school has a pencil');
    await page.run(`document.querySelector('.school .pencil').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))`);
    await page.until(`document.getElementById('card-pop') && !document.getElementById('card-pop').hidden`, 'the school\'s card opens');
    // The rules are not drawn under the street any more (owner, 2026-12-13): they are in the Town panel, with the rest of what the town runs.
    assert.equal(await page.run(`document.getElementById('rules')`), null, 'no rules under the street');
    assert.equal(await page.run(`document.getElementById('big-school-min-size')`), null, 'and no school size in the street: the Town panel has it');
  } finally { await page.close(); app.stop(); }
});

test('after school the friends who go to a school walk to the park, to the right of the houses, play there and walk home; the others go home', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43265 });
  const page = await openPage('http://127.0.0.1:43265/sdlaf-model/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Stan and Kyle are friends; both go to South Park Elementary (Kyle is enrolled here), Shelly goes too and has no friend.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: 'Kyle|attends|SouthParkElementary', Reasoning: 'south-park', Student: 'Kyle', School: SPE } }, { op: 'insert', table: 'Enrollments', values: { EnrollmentId: 'Shelly|attends|SouthParkElementary', Reasoning: 'south-park', Student: 'Shelly', School: SPE } }] });
    await page.until(`window.street && street.plan()?.attends.Kyle && street.layout().players.size`, 'the friends who go to a school are players');
    assert.deepEqual([...(await page.run(`[...street.layout().players.keys()].sort()`))], ['Kyle', 'Stan'], 'Stan and Kyle are friends and at school; Shelly has no friend');
    const park = await page.run(`street.layout().park`);
    const houses = await page.run(`street.layout().houses.map((h) => h.x + h.w)`);
    assert.ok(park.x0 > Math.max(...houses), 'the park is to the right of the houses');
    assert.ok(await page.run(`document.querySelectorAll('.playground.park').length === 1`), 'and it is drawn');
    // At school until the bell, then the walk, then play in the park, then home; Shelly rides or walks home from school as always.
    assert.equal((await at('Stan', 0.5)).mode, 'school');
    assert.equal((await at('Stan', 0.56)).mode, 'walk', 'after the bell they walk to the park');
    for (const who of ['Stan', 'Kyle']) {
      const g = await page.run(`(() => { const g = street.layout().players.get(${JSON.stringify(who)}); return { t1: g.t1, t2: g.t2 }; })()`);
      assert.ok(0.55 + g.t1 + g.t2 < 0.735 - 0.05, `${who} has time to play: ${JSON.stringify(g)}`);
      const p = await at(who, (0.55 + g.t1 + (0.735 - g.t2)) / 2);
      assert.equal(p.mode, 'park', `${who} plays in the park`);
      assert.ok(p.x >= park.x0 - 5 && p.x <= park.x0 + park.w + 5, `${who} is at the park (${p.x})`);
      assert.equal((await at(who, 0.735 - g.t2 / 2)).mode, 'walk', `${who} walks home from it`);
      assert.equal((await at(who, 0.78)).mode, 'home', `${who} is home by the evening`);
    }
    assert.notEqual((await at('Shelly', 0.65)).mode, 'park', 'a child with no friend at school does not go');
  } finally { await page.close(); app.stop(); }
});

test('the day on the street, on the real model: on foot to a small school, by bus to a big one, back home in the afternoon; the street follows the town', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43267 });
  const page = await openPage('http://127.0.0.1:43267/sdlaf-model/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    // her seed with every teaching fact in effect and the Domain and range rule on: Stan attends South Park Elementary, so it is a school
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: false });     // (it is on to begin with)
    // Until the rule that concludes it is on, the place Stan attends is a building: drawn, with no playground and no neon.
    await page.until(`window.street && street.plan()?.structures.length === 1 && document.querySelector('.building[data-building="SouthParkElementary"]')`, 'the place Stan attends, as a building');
    assert.equal(await page.run(`document.querySelectorAll('.school, .playground:not(.park)').length`), 0, 'a building has no playground');
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a street with a school');
    assert.ok(await page.run(`!!document.querySelector('.school[data-school="SouthParkElementary"] .playground') && !document.querySelector('.building')`), 'once it is a school it has a playground, and is no plain building');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school > rect').getBoundingClientRect(), p = document.querySelector('.playground:not(.park)').getBoundingClientRect(); return p.x >= s.right - 20 && p.width > 60; })()`), 'beside the building');
    const yard = `(() => { const st = document.querySelector('#street'); return document.querySelector('.playground:not(.park)').getBoundingClientRect().width / (st.getBoundingClientRect().width / st.viewBox.baseVal.width); })()`;
    const small = await page.run(yard);
    // A thing with nothing about it is an empty building, drawn and listed; a school is listed with how many students it has.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: 'Annex', Label: 'Annex', Reasoning: 'south-park', SortOrder: 20 } }] });
    await page.until(`document.querySelector('.building[data-building="Annex"]')`, 'the new thing, as a building');
    assert.match(await page.run(`document.getElementById('schools').textContent`), /Annex\s*empty building/);
    assert.match(await page.run(`document.getElementById('schools').textContent`), /South Park Elementary\s*on foot\s*1 student: Stan/);
    assert.ok(!(await page.run(`document.getElementById('lives').textContent`)).includes('Annex'), 'and it is no household');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'remove', table: 'Individuals', key: 'Annex' }] });
    await page.until(`!document.querySelector('.building[data-building="Annex"]')`, 'and gone again');
    // Somebody with a face and nothing known about them is in the list of unknowns at the right side, in no house; a click opens their card.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: 'Butters', Label: 'Butters', Portrait: 'Butters', Reasoning: 'south-park', SortOrder: 21 } }] });
    await page.until(`document.querySelector('#unknowns:not([hidden]) [data-unknown="Butters"] img')`, 'Butters in the list of unknowns');
    assert.ok(await page.run(`(() => { const u = document.getElementById('unknowns').getBoundingClientRect(), s = document.getElementById('street').getBoundingClientRect(); return u.right > s.left + s.width * 0.75; })()`), 'at the right side of the street');
    assert.ok(!(await page.run(`document.getElementById('lives').textContent`)).includes('Butters') && !(await page.run(`street.plan().people.some((p) => p.id === 'Butters')`)), 'and in no house');
    const [bx, by] = await page.run(`(() => { const r = document.querySelector('[data-unknown="Butters"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(bx, by);
    await page.until(`!document.getElementById('card-pop')?.hidden`, 'his card, to say something about him');
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'remove', table: 'Individuals', key: 'Butters' }] });
    await page.until(`document.getElementById('unknowns').hidden`, 'no unknowns, no list');
    await page.run(`street.setTime(0.05)`);
    const p = await page.run(`street.plan()`);
    assert.deepEqual(homes(p), ['Kyle', 'Marvin', 'Randy+Sharon+Shelly+Stan'], 'Randy and Sharon are married and their children live with them (Stan goes to school, Shelly does not); Marvin, a grandparent, lives alone');
    assert.equal(p.schools[0].big, false);
    // The day has no line of controls over it (owner, 2026-12-13): a small clock in the corner tells the time, and pressing it slows the day down.
    assert.equal(await page.run(`document.querySelectorAll('.controls, #play, #ff, #clock, #when').length`), 0, 'no line of controls');
    const speedOf = () => page.run(`[street.speed(), document.getElementById('wall-clock').dataset.speed].join()`);
    const press = () => page.run(`document.getElementById('wall-clock').click()`);
    const badge = () => page.run(`(() => { const e = document.getElementById('clock-speed'); return e.hidden ? '' : e.textContent; })()`);
    assert.equal(await speedOf(), '2,2', 'it starts at 2x (owner, 2026-12-16: "the speed should be 2x by default")');
    assert.equal(await badge(), '2x', 'and says so beside the clock');
    await press();
    assert.equal(await speedOf(), '4,4', 'a press goes faster: 4x');
    await press();
    assert.equal(await speedOf(), '10,10', 'then 10x');
    await press();
    assert.equal(await speedOf(), '1,1', 'after the fastest it is back to 1x');
    assert.equal(await badge(), '', 'with nothing shown');
    await press();
    assert.equal(await speedOf(), '2,2', 'and then 2x again');
    assert.equal(await page.run(`document.getElementById('speed')`), null, 'there is no other speed to choose');
    // The hands are the time of the day, and the pace is the town's (Reasoning.StreetSpeed): another visit runs at the speed the town says.
    const townSpeed = async (n) => { for (let i = 0; i < 80; i++) { if ((await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].StreetSpeed === n) return; await new Promise((r) => setTimeout(r, 100)); } assert.fail(`the town never said the day goes by at ${n}x`); };
    await townSpeed(2);
    await page.run(`street.setTime(0.3)`);                                      // 8:30
    await page.until(`document.getElementById('wall-clock').dataset.time?.includes('08:30')`, 'the clock says half past eight');
    assert.deepEqual(await page.run(`['hour-hand', 'minute-hand'].map((id) => document.getElementById(id).getAttribute('transform'))`), ['rotate(255)', 'rotate(180)'], 'the hour hand between eight and nine, the minute hand at the half hour');
    await press();                                                              // 4x
    await page.run(`window.__before = true; location.reload()`);
    await page.until(`!window.__before && typeof window.street?.speed === 'function' && street.plan()`, 'the street again');
    await townSpeed(4);
    await page.until(`street.speed() === 4`, 'another visit runs at 4x: the town says so');
    await press(); await press(); await press();                                // 10x, 1x and back to 2x
    assert.equal(await speedOf(), '2,2');
    await townSpeed(2);
    assert.equal(await page.run(`document.querySelectorAll('.neon').length`), 0, 'a school that is not big has no neon sign');
    // One student: he walks. At home at dawn, on the sidewalk on the way, at school during the day, on the sidewalk again, and home.
    assert.equal((await at('Stan', 0.05)).mode, 'home');
    const out = await at('Stan', 0.2);
    assert.equal(out.mode, 'walk');
    assert.ok(out.y >= 250, 'on the way: the sidewalk, the crossing or the alley');
    const school = await page.run(`street.layout().schools[0].cx`);
    assert.equal((await at('Stan', 0.4)).mode, 'school');
    assert.ok(Math.abs((await at('Stan', 0.4)).x - school) < 40, 'at the school');
    assert.equal((await at('Stan', 0.6)).mode, 'walk');
    assert.equal((await at('Stan', 0.9)).mode, 'home');
    // Everybody who does not go to school stays at home all day.
    for (const who of ['Marvin', 'Sharon', 'Shelly']) for (const t of [0.05, 0.2, 0.4, 0.6, 0.9]) assert.equal((await at(who, t)).mode, 'home', `${who} is at home at ${t}`);
    // Kyle goes to no school and is at home all day, except that he is Stan's friend: friends go to the park every afternoon, school or not.
    for (const t of [0.05, 0.2, 0.4, 0.9]) assert.equal((await at('Kyle', t)).mode, 'home', `Kyle is at home at ${t}`);
    const kyle = await page.run(`(() => { const g = street.layout().players.get('Kyle'); return (0.55 + g.t1 + (0.735 - g.t2)) / 2; })()`);
    assert.equal((await at('Kyle', kyle)).mode, 'park', 'and in the park in the afternoon');

    // Three more students make it a big school (the model says so: at least 3): a bus takes all of them.
    for (const who of ['Kyle', 'Shelly', 'Randy']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    await page.until(`street.plan().schools[0]?.big === true`, 'the street follows the town: a big school');
    // BIG is a neon sign in the middle of the building, and it flickers on as the school becomes big.
    // In order: the building has grown (it is growing now, with no sign yet), and only then does the neon sign flicker on.
    assert.ok(await page.run(`!!document.querySelector('.school.big.grow') && document.querySelectorAll('.neon').length === 0`), 'the building grows first, with no sign');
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
    assert.ok(await page.run(yard) > small * 1.3, 'the big school\'s playground is bigger than the small school\'s was');
    const wall = await page.run(`(() => { const r = document.querySelector('.school > rect'); return [r.width.baseVal.value, r.height.baseVal.value]; })()`);
    assert.equal(await page.run(`document.querySelector('.school.big > rect').getAttribute('fill')`), '#a8412f', 'a big school is brick red');
    assert.ok(wall[0] >= 340 && wall[1] >= 120, `a big school is bigger than a small one: ${wall}`);
    const lot = await page.run(`(() => { const l = document.querySelector('.parking-lot rect').getBoundingClientRect(), w = document.querySelector('.school > rect').getBoundingClientRect(), d = document.querySelector('.school rect[fill="#7a4a2b"]').getBoundingClientRect(); return [l.right, d.left, l.top, w.bottom, l.left, w.left]; })()`);
    assert.ok(lot[0] <= lot[1] + 2 && lot[2] >= lot[3] - 8 && lot[4] >= lot[5] - 40, `the bus's place is in front of the school, to the left of the front door: ${lot}`);
    const park = await page.run(`(() => { const b = street.layout().buses.values().next().value; return [street.busAt(b, 0.02), street.busAt(b, 0.4), street.busAt(b, 0.2), street.busAt(b, 0.9), b.park]; })()`);
    const xy = (p) => [p.x, p.y];
    assert.deepEqual([park[0], park[1], park[3]].map(xy), [park[4], park[4], park[4]].map(xy), 'the bus is in its place at dawn, in the middle of the school day and in the evening, facing the same way');
    assert.ok([park[0], park[1], park[3]].every((p) => p.hx === -1 && p.hy === 0), 'its nose west');
    const U = await page.run(`[street.layout().RX, street.layout().DY]`);
    assert.ok(park[2].y >= 300 && park[2].y <= 352 + U[1] && park[2].x <= U[0] + 26, `and on the street (the U round the right side) when it is carrying children: ${JSON.stringify(park[2])}`);
    // The school was big from its third student, so the street may have looked at the town between the third enrollment and the fourth (Randy's):
    // the day below is told of all four, once the street has all four. (On 2026-12-14 a run found Randy at home while the other three rode.)
    await page.until(`street.plan().schools[0].students.length === 4`, 'the street has all four students');
    await page.run(`street.setTime(0.05)`);
    assert.deepEqual(homes(await page.run(`street.plan()`)), ['Kyle', 'Marvin', 'Randy+Sharon+Shelly+Stan'], 'every child lives with their parents, so going to school or not changes nothing about who lives where');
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
    assert.ok(ride && ride.y > 300, 'a rider is on the street');
    // Two students leaving take the school below three again (the model's own line): the sign flickers out.
    await app.api('POST', '/api/sdlaf/edit', { edits: ['Randy', 'Kyle'].map((who) => ({ op: 'remove', table: 'Enrollments', key: `${who}|attends|${SPE}` })) });
    await page.until(`street.plan().schools[0]?.big === false && document.querySelector('.school .neon.flicker-off[data-neon="off"]')`, 'the neon sign flickers out');
    // The page says why somebody lives where they do, in the model's own words.
    assert.match((await page.run(`street.plan().why.Kyle.join(' ')`)), /no parent/);
  } finally { await page.close(); app.stop(); }
});

test('children at school are dragged from one school to another: the town changes at once and what is big is worked out again; a child at a big school wears a bus', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43268 });
  const page = await openPage('http://127.0.0.1:43268/sdlaf-model/street/');
  const NORTH = 'NorthParkElementary';
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const attends = async () => (await app.api('GET', '/api/sdlaf')).tables.Enrollments.rows.map((r) => `${r.Student}>${r.School}`).sort();
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Kyle', 'Shelly']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    // A second school, stated as one.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: NORTH, Label: 'North Park Elementary', Reasoning: 'south-park', SortOrder: 9, IsAssertedSchool: true } }] });
    await page.until(`window.street && street.plan()?.schools.length === 2`, 'two schools');
    await page.run(`street.setTime(0.31)`);
    await page.until(`street.plan().schools.find((s) => s.id === '${SPE}').big === true`, 'South Park Elementary is big with three students');
    assert.deepEqual(await page.run(`street.plan().people.filter((p) => p.bigSchool).map((p) => p.id).sort()`), ['Kyle', 'Shelly', 'Stan'], 'the three at the big school are marked');
    await page.until(`document.querySelectorAll('.person .badge').length === 3`, 'each wears the bus');
    assert.equal(await page.run(`document.querySelector('.person[data-person="Marvin"] .badge')`), null, 'and nobody else does');
    await page.until(`document.querySelectorAll('.person .student-badge').length === 3`, 'each student wears the graduation cap');
    assert.equal(await page.run(`document.querySelector('.person[data-person="Marvin"] .student-badge')`), null, 'and nobody who is no student does');
    await page.run(`for (const p of document.querySelectorAll('.person')) p.dataset.mode`);
    await page.until(`document.querySelector('.person[data-person="Kyle"]')?.dataset.mode === 'school'`, 'Kyle at school');
    await new Promise((r) => setTimeout(r, 800));
    // Drag Kyle onto the other school with the mouse: the town has the change, and the big school is no longer big.
    const [kx, ky] = await centre('.person[data-person="Kyle"] .ring');
    const [nx, ny] = await centre(`.school[data-school="${NORTH}"] > rect`);
    await page.drag(kx, ky, nx, ny);
    await page.until(`street.plan().schools.find((s) => s.id === '${SPE}').students.length === 2`, 'two students left');
    assert.deepEqual((await attends()).filter((r) => r.startsWith('Kyle')), [`Kyle>${NORTH}`], 'the town says Kyle attends the other school, and no longer this one');
    const after = await page.run(`street.plan().schools.map((s) => [s.id, s.students.length, s.big])`);
    assert.deepEqual(after.sort(), [[NORTH, 1, false], [SPE, 2, false]].sort(), 'neither is big now');
    assert.equal(await page.run(`document.querySelectorAll('.person .badge').length`), 0, 'so nobody wears the bus');
    // In order: the sign flickers out first, over a building that is still big; only then is the building small.
    assert.ok(await page.run(`!!document.querySelector('.school.big') && !!document.querySelector('.school.big .parking-lot')`), 'the building is still big while the sign goes');
    assert.ok(await page.run(`[...document.querySelectorAll('.neon')].length === 1 && [...document.querySelectorAll('.neon')].every((n) => n.dataset.neon === 'off' && n.classList.contains('flicker-off'))`), 'and the sign flickers out');
    await page.until(`!document.querySelector('.school.big') && document.querySelectorAll('.parking-lot').length === 0 && document.querySelectorAll('.neon').length === 0`, 'then the building is small, the lot gone');
    await new Promise((r) => setTimeout(r, 900));          // Kyle walks to his new school before he is picked up again
    // And back: the first school has three again, the sign flickers on, the three wear the bus.
    const [bx, by] = await centre('.person[data-person="Kyle"] .ring');
    const [sx, sy] = await centre(`.school[data-school="${SPE}"] > rect`);
    await page.drag(bx, by, sx, sy);
    await page.until(`street.plan().schools.find((s) => s.id === '${SPE}').big === true && document.querySelectorAll('.person .badge').length === 3`, 'big again, three badges');
    // In order: the building grows first, with no sign; only then does the neon sign flicker on.
    assert.ok(await page.run(`!!document.querySelector('.school.big')`), 'the building is big');
    await page.until(`!!document.querySelector('.school .neon.flicker-on')`, 'the sign flickers on, after the building has grown');
    // Dropped on nothing, a child goes back and nothing changes.
    const before = await attends();
    const [ax, ay] = await centre('.person[data-person="Stan"] .ring');
    await page.drag(ax, ay, 60, 120);
    await new Promise((r) => setTimeout(r, 600));
    assert.deepEqual(await attends(), before, 'a drop on the sky changes nothing');
    // Anybody can be dragged onto a school, whether or not they were at one: Marvin, who lives alone and goes nowhere, goes to the other school.
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 900));
    const [mx, my] = await centre('.person[data-person="Marvin"] .ring');
    const [nx2, ny2] = await centre(`.school[data-school="${NORTH}"] > rect`);
    await page.drag(mx, my, nx2, ny2);
    await page.until(`street.plan().attends.Marvin === '${NORTH}'`, 'Marvin attends the other school');
    assert.ok((await attends()).includes(`Marvin>${NORTH}`));
    // And onto a plain building too: with the rule that makes a place a school off, the first school is only a building, and dragging
    // Marvin onto it makes him attend that one instead.
    await app.api('POST', '/api/rules/domain/switch', { on: false });
    await page.until(`document.querySelector('.building[data-building="${SPE}"]')`, 'the first school as a plain building');
    await new Promise((r) => setTimeout(r, 900));
    const [m2x, m2y] = await centre('.person[data-person="Marvin"] .ring');
    const [bx2, by2] = await centre(`.building[data-building="${SPE}"] > rect`);
    await page.drag(m2x, m2y, bx2, by2);
    await page.until(`street.plan().unknown.length === 1`, 'the street looks again');
    const after2 = await attends();
    assert.ok(after2.includes(`Marvin>${SPE}`) && !after2.includes(`Marvin>${NORTH}`), `Marvin moved to the building: ${after2}`);
    // Dropped on the place they already attend (a building, so it is no school of theirs yet): nothing to change, and no complaint.
    await new Promise((r) => setTimeout(r, 900));
    const [k2x, k2y] = await centre('.person[data-person="Kyle"] .ring');
    const [bx3, by3] = await centre(`.building[data-building="${SPE}"] > rect`);
    await page.drag(k2x, k2y, bx3, by3);
    await new Promise((r) => setTimeout(r, 800));
    assert.equal(await page.run(`document.getElementById('message').textContent`), '', 'no error');
    assert.deepEqual(await attends(), after2, 'and nothing changed');
  } finally { await page.close(); app.stop(); }
});

test('a school nobody attends is the empty building, shuttered on the street, and whoever is dropped on it attends it', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43273 });
  const page = await openPage('http://127.0.0.1:43273/sdlaf-model/street/');
  const NORTH = 'NorthParkElementary';
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Individuals', values: { IndividualId: NORTH, Label: 'North Park Elementary', Reasoning: 'south-park', SortOrder: 9, IsAssertedSchool: true } }] });
    await page.until(`document.querySelector('.school.empty[data-school="${NORTH}"]')`, 'the empty building is drawn shuttered');
    // Like the BIG sign of a big school, an empty building carries an EMPTY neon sign on its front (owner, 2026-12-11), lit, in the
    // middle of the building; the first drawing shows it as it is, with no flicker.
    const sign = `.school[data-school="${NORTH}"] .empty-neon`;
    assert.equal(await page.run(`document.querySelector('${sign}')?.dataset.emptyNeon`), 'on', 'the EMPTY sign is lit');
    assert.equal(await page.run(`document.querySelector('${sign} text').textContent`), 'EMPTY');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school[data-school="${NORTH}"] > rect').getBoundingClientRect(), n = document.querySelector('${sign}').getBoundingClientRect(); return Math.abs((n.x + n.width / 2) - (s.x + s.width / 2)) < 3 && n.y > s.y && n.bottom < s.bottom; })()`), 'in the middle of the building');
    assert.equal(await page.run(`document.querySelectorAll('.neon').length`), 0, 'and it is no BIG sign');
    assert.equal(await page.run(`document.querySelectorAll('.school:not(.empty) .empty-neon').length`), 0, 'a school somebody attends has none');
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 900));
    const [mx, my] = await centre('.person[data-person="Marvin"] .ring');
    const [nx, ny] = await centre(`.school[data-school="${NORTH}"] > rect`);
    await page.drag(mx, my, nx, ny);
    await page.until(`street.plan().attends.Marvin === '${NORTH}'`, 'Marvin attends it');
    await page.until(`!document.querySelector('.school.empty[data-school="${NORTH}"]')`, 'and it is no longer empty');
    // The sign flickers out as somebody attends it, as the BIG sign does when a school stops being big, and is gone afterwards.
    await page.until(`document.querySelector('${sign}.flicker-off[data-empty-neon="off"]')`, 'the EMPTY sign flickers out');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('${sign}')).animationDuration`), '1.5s', 'a flicker of 1500 ms, not a blink');
    await page.until(`!document.querySelector('${sign}')`, 'and then it is gone', 6000);
    // And it flickers on again when the school is empty again.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'remove', table: 'Enrollments', key: `Marvin|attends|${NORTH}` }] });
    await page.until(`document.querySelector('${sign}.flicker-on[data-empty-neon="on"]')`, 'the EMPTY sign flickers on when nobody attends it again');
  } finally { await page.close(); app.stop(); }
});

test('nobody walks a child to school: a parent stays at home all day, and a school\'s name is in blue under it while a house has no name', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43269 });
  const page = await openPage('http://127.0.0.1:43269/sdlaf-model/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a street with a small school');
    const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
    // Stan walks to school and back; his parents and everybody else stay at home all day.
    assert.equal((await at('Stan', 0.28)).mode, 'walk', 'Stan walks to school');
    for (const t of [0.1, 0.2, 0.28, 0.4, 0.55, 0.6, 0.9]) for (const who of ['Randy', 'Sharon', 'Shelly', 'Marvin']) assert.equal((await at(who, t)).mode, 'home', `${who} at ${t}`);
    assert.equal(await page.run(`street.layout().escort`), undefined, 'there is no escort at all');
    // The school's name: white and bold, on the dark bar across the top of its building. The houses carry no name. A small school is a small
    // kind of building (lower and narrower, another colour than a big one), not only a smaller copy.
    const name = await page.run(`(() => { const g = document.querySelector('.school'), t = g.querySelector('.school-name'), s = getComputedStyle(t), bar = g.querySelectorAll(':scope > rect')[1], tb = t.getBoundingClientRect(), bb = bar.getBoundingClientRect(); return { fill: s.fill, weight: s.fontWeight, bar: bar.getAttribute('fill'), inside: tb.x >= bb.x && tb.right <= bb.right && tb.y >= bb.y && tb.bottom <= bb.bottom, wall: g.querySelector(':scope > rect').getAttribute('fill'), height: g.querySelector(':scope > rect').height.baseVal.value }; })()`);
    assert.equal(name.fill, 'rgb(255, 255, 255)'); assert.ok(Number(name.weight) >= 700); assert.equal(name.bar, '#1c2a3a'); assert.ok(name.inside, 'the name is on the dark bar');
    assert.ok(name.height < 84, `a small school is a low building: ${name.height}`);
    assert.notEqual(name.wall, '#a8412f', 'a small school is not the big school\'s colour');
    assert.equal(await page.run(`document.querySelectorAll('.house .sign').length`), 0, 'a house has no name on it');
  } finally { await page.close(); app.stop(); }
});

test('a spouse dragged out of the house is no longer married, and with nothing else known about her waits in the list of unknowns; dragged from it onto her husband\'s house, they are spouses again', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43298 });
  const page = await openPage('http://127.0.0.1:43298/sdlaf-model/street/');
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const homes = () => page.run(`street.plan().households.map((h) => [...h.members].sort().join('+')).sort()`);
  const married = async () => (await app.api('GET', '/api/sdlaf')).tables.Marriages.rows.map((r) => [r.PartnerA, r.PartnerB].sort().join('+'));
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'the street');
    await page.run(`street.setTime(0.05)`);
    await page.until(`document.querySelector('.person[data-person="Sharon"]')?.dataset.mode === 'home'`, 'Sharon at home');
    await new Promise((r) => setTimeout(r, 900));
    assert.deepEqual(await homes(), ['Kyle', 'Marvin', 'Randy+Sharon+Shelly+Stan'], 'a grandparent lives alone, the married couple with their children');
    assert.deepEqual(await married(), ['Randy+Sharon']);
    // Out of the house, into the sky: the marriage is gone, and nothing else is known about Sharon (owner, 2026-12-17: somebody nothing is known about is in
    // no house), so she waits in the list of unknowns at the right side.
    const [sx, sy] = await centre('.person[data-person="Sharon"] .ring');
    const sky = await page.run(`(() => { const r = document.getElementById('street').getBoundingClientRect(); return [r.x + 30, r.y + 30]; })()`);
    await page.drag(sx, sy, sky[0], sky[1]);
    await page.until(`street.plan().unknowns.some((p) => p.id === 'Sharon') && document.querySelector('#unknowns [data-unknown="Sharon"]')`, 'Sharon in the list of unknowns');
    assert.deepEqual(await homes(), ['Kyle', 'Marvin', 'Randy+Shelly+Stan']);
    assert.deepEqual(await married(), [], 'the town says they are not married: it is a fact, not a mark of the street');
    // It is the town's: loaded again, she is still in her own house.
    await page.run(`window.__before = true; location.reload()`);
    await page.until(`!window.__before && typeof window.street?.plan === 'function' && street.plan()?.unknowns.some((p) => p.id === 'Sharon')`, 'still unknown after a reload');
    // Dragged from the list onto Randy's house, they are married again and live together.
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 900));
    const [ax, ay] = await centre('#unknowns [data-unknown="Sharon"]');
    const randy = await page.run(`street.layout().home.get('Randy').i`);
    const [hx, hy] = await centre(`.house[data-house="${randy}"] > rect`);
    await page.drag(ax, ay, hx, hy);
    await page.until(`street.plan().households.some((h) => [...h.members].sort().join('+') === 'Randy+Sharon+Shelly+Stan')`, 'together again');
    assert.deepEqual(await married(), ['Randy+Sharon']);
    // Somebody who lives alone cannot be dragged out of a house they share with nobody.
    const [mx, my] = await centre('.person[data-person="Marvin"] .ring');
    await page.drag(mx, my, sky[0], sky[1]);
    assert.deepEqual(await married(), ['Randy+Sharon'], 'Marvin has no spouse to leave');
  } finally { await page.close(); app.stop(); }
});

test('an avatar has the town\'s pencil and opens the same card on the graph beside it', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43273 });
  const street = await openPage('http://127.0.0.1:43273/v2/?stop=southpark');
  const inStreet = (expression) => `(() => { const w = document.getElementById('stop-editor').contentWindow, d = w && w.document; return d && d.readyState === 'complete' && w.street && w.street.plan() ? (${expression}) : null; })()`;
  const inGraph = (expression) => `(() => { const d = document.getElementById('stop-town').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
  try {
    await street.size(1500, 900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await street.until(inStreet(`w.street.plan().schools.length === 1`), 'a street with a school');
    // What it takes to be a big school is the town's own setting (in the Town panel, not here): the street follows it.
    assert.equal(await street.run(inStreet(`w.street.plan().schools[0].big`)), false, 'one student is not a big school');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: (await app.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].ReasoningId, values: { BigSchoolMinSize: 1 } }] });
    await street.until(inStreet(`w.street.plan().schools[0].big === true`), 'with a minimum of one it is');
    // The pencil on an avatar: pointed at, that person's card opens right there beside them, in the street itself, and not on the graph.
    await street.until(inGraph(`!!d.querySelector('#graph [data-node="Kyle"]')`), 'the graph');
    await street.run(inStreet(`d.querySelector('.person[data-person="Kyle"] .pencil').dispatchEvent(new PointerEvent('pointerenter', { bubbles: false }))`));
    await street.until(inStreet(`(() => { const pop = d.getElementById('card-pop'); const c = pop && !pop.hidden && pop.querySelector('iframe').contentDocument; return c && c.getElementById('person-pop')?.open && c.querySelector('#person-pop input.name')?.value === 'Kyle'; })()`), 'Kyle\'s card, in the street');
    assert.equal(await street.run(inGraph(`!!d.getElementById('person-pop')?.open`)), false, 'and not on the graph');
    // It is beside the avatar (not over somebody else's) and goes with Escape.
    assert.ok(await street.run(inStreet(`(() => { const a = d.querySelector('.person[data-person="Kyle"] .ring').getBoundingClientRect(), c = d.getElementById('card-pop').getBoundingClientRect(); return c.left >= a.right - 2 || c.right <= a.left + 2; })()`)), 'beside, not over');
    // It keeps up with the town: a fact stated elsewhere (here by the API) shows on the card that is open, without leaving the stop.
    await app.api('POST', '/api/facts', { subject: 'Marvin', property: 'isFriendOf', object: 'Kyle' });
    await street.until(inStreet(`(() => { const c = d.getElementById('card-pop').querySelector('iframe').contentDocument; return /friend of\\s*Marvin|Marvin/.test([...c.querySelectorAll('#person-pop .facts li')].map((li) => li.textContent).join(' ')); })()`), 'Kyle\'s open card shows Marvin as his friend');
    await street.run(inStreet(`d.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`));
    await street.until(inStreet(`d.getElementById('card-pop').hidden`), 'gone with Escape');
  } finally { await street.close(); app.stop(); }
});

test('at school the children play in the playground, not in front of it', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43277 });
  const page = await openPage('http://127.0.0.1:43277/sdlaf-model/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Kyle', 'Shelly']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    await page.until(`window.street && street.plan()?.schools[0]?.students.length === 3`, 'three students');
    await page.run(`street.setTime(0.4)`);
    const where = () => page.run(`(() => { const yard = street.layout().schools[0]; const x0 = yard.x + yard.w + 10; return Object.fromEntries(['Stan', 'Kyle', 'Shelly'].map((id) => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(document.querySelector('.person[data-person="' + id + '"]').getAttribute('transform')); return [id, [Number(m[1]) - x0, Number(m[2])]]; })); })()`);
    await new Promise((r) => setTimeout(r, 2500));
    const a = await where();
    for (const [id, [x]] of Object.entries(a)) assert.ok(x > -5 && x < 160, `${id} is in the playground: ${x}`);
    await new Promise((r) => setTimeout(r, 900));
    const b = await where();
    assert.notDeepEqual(a, b, 'and they move: they play');
  } finally { await page.close(); app.stop(); }
});

// 2026-12-10, found filming: a child still inside the house when the day is moved into play time (the clock's slider, or a page
// opened at midday) was drawn at no size in the picture's top corner until the page was loaded again. On the way to the door
// they have no play spot yet, and the size was read off one: scale(NaN), which the test above cannot see (it reads the
// attribute's translate; the browser throws the whole transform away).
test('a child who is at home when the day is moved to school time is still drawn: nobody has a size that is not a number', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43277 });
  const page = await openPage('http://127.0.0.1:43277/sdlaf-model/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Kyle', 'Shelly']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    await page.until(`window.street && street.plan()?.schools[0]?.students.length === 3`, 'three students');
    const sizes = () => page.run(`Object.fromEntries([...document.querySelectorAll('[data-person]')].map((g) => [g.dataset.person, (/scale\\(([^)]*)\\)/.exec(g.getAttribute('transform') || '') || [])[1]]))`);
    // the day is moved the way the clock's hand would be: nobody is put back where they were
    const slide = (to) => page.run(`street.jump(${to})`);
    await slide(0.02);                                          // everybody at home, inside
    await new Promise((r) => setTimeout(r, 900));
    await slide(0.4);                                           // and the day is moved to the middle of school
    for (const wait of [200, 1200, 2500]) {
      await new Promise((r) => setTimeout(r, wait));
      const now = await sizes();
      for (const [id, size] of Object.entries(now)) assert.ok(Number.isFinite(Number(size)) && Number(size) > 0, `${id} is drawn at a size (scale(${size})) ${wait} ms on`);
    }
  } finally { await page.close(); app.stop(); }
});

test('the bus turns: down the right side nose on and tail on, round the end of the street, and backs into its place side on', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43279 });
  const page = await openPage('http://127.0.0.1:43279/sdlaf-model/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Kyle', 'Shelly']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    await page.until(`window.street && street.plan()?.schools[0]?.big === true`, 'a big school');
    const trace = await page.run(`(() => { const b = street.layout().buses.values().next().value; const out = []; for (let t = 0.10; t <= 0.285; t += 0.002) out.push(street.busAt(b, t)); return out; })()`);
    const dirs = new Set(trace.map((p) => `${Math.round(p.hx)},${Math.round(p.hy)}`));
    for (const d of ['-1,0', '1,0', '0,1', '0,-1']) assert.ok(dirs.has(d), `the bus points ${d} at some time of the morning: ${[...dirs]}`);
    // The end of the street: it goes west on one lane and comes back east on the other (it turns round, it does not reverse out).
    assert.ok(trace.some((p, i) => i && p.hx < -0.9 && trace[i - 1].hx < -0.9 && p.x < trace[i - 1].x) && trace.some((p, i) => i && p.hx > 0.9 && p.x > trace[i - 1].x), 'it drives west and drives east, nose first both ways');
    // Backing into its place: it moves east with its nose west.
    const back = await page.run(`(() => { const b = street.layout().buses.values().next().value; const out = []; for (let t = 0.299; t <= 0.319; t += 0.002) out.push(street.busAt(b, t)); return out; })()`);
    assert.ok(back.some((p, i) => i && p.x > back[i - 1].x + 0.2 && p.hx < 0), 'it reverses into its place: moving east, nose west');
    const last = back.at(-1), park = await page.run(`street.layout().buses.values().next().value.park`);
    assert.ok(Math.abs(last.x - park.x) < 3 && Math.abs(last.y - park.y) < 3, 'and ends in its place');
    // It is drawn for the angle it has, through every angle on the way round (a box with a side, a corner, a front, a rear): not four views swapped.
    const angles = new Set();
    for (let k = 0; k < 40; k++) { await page.run(`street.setTime(${0.1 + k * 0.0047})`); await new Promise((r) => setTimeout(r, 110)); angles.add(Math.round(Number(await page.run(`document.querySelector('.bus').dataset.heading`)) / 15)); }
    assert.ok(angles.size >= 10, `many different angles: ${[...angles].sort((a, b) => a - b).map((a) => a * 15)}`);
    assert.ok(await page.run(`document.querySelectorAll('.bus .bus-body polygon').length > 8`), 'with faces and windows drawn');
  } finally { await page.close(); app.stop(); }
});

test('at school the children stand at the front, go in through the front door, show at the windows behind the wall, play in the playground, and come back the same way', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43280 });
  const page = await openPage('http://127.0.0.1:43280/sdlaf-model/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a school');
    const at = async (t, wait = 1400) => { await page.run(`street.setTime(${t})`); await new Promise((r) => setTimeout(r, wait)); return page.run(`(() => { const s = street.layout().schools[0], p = document.querySelector('.person[data-person="Stan"]'), w = p.parentNode, m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { x: Number(m[1]), y: Number(m[2]), clipped: w.hasAttribute('clip-path'), side: s.x + s.w, front: 252 + street.layout().DY, cx: s.cx }; })()`); };
    const T = { arrive: 0.285, stand: 0.067, transit: 0.035, bell: 0.55 };
    // Just arrived: outside at the front, to the right of the door, to be seen (and moved).
    const front = await at(T.arrive + T.stand / 2);
    assert.ok(!front.clipped && Math.abs(front.y - front.front) < 8 && front.x > front.cx, 'standing in front of the school, to the right of the door');
    // Going in: the door, then behind the wall: clipped to the windows.
    const seen = [];
    for (let k = 0; k < 8; k++) { const p = await at(T.arrive + T.stand + (T.transit * (k + 0.5)) / 8, 350); seen.push(p); }
    assert.ok(seen.some((p) => p.clipped), 'on the way in they are behind the wall');
    assert.ok(seen.some((p) => p.clipped && p.y < front.front - 20), 'up inside the school, at window height');
    // Playing: in the playground, to the right of the school, not in front of it.
    const play = await at((T.arrive + T.stand + T.transit + T.bell - T.stand - T.transit) / 2, 1500);
    assert.ok(!play.clipped && play.x > play.side, `playing in the playground: ${play.x} > ${play.side}`);
    // And back: behind the wall again, then in front.
    const out = [];
    for (let k = 0; k < 8; k++) out.push(await at(T.bell - T.stand - T.transit + (T.transit * (k + 0.5)) / 8, 350));
    assert.ok(out.some((p) => p.clipped), 'on the way back they are behind the wall again');
    const home = await at(T.bell - T.stand / 2);
    assert.ok(!home.clipped && Math.abs(home.y - home.front) < 8, 'and standing at the front again before they go home');
  } finally { await page.close(); app.stop(); }
});

test('the ground goes dark at night, and small trees and shrubs fill the yard, never the alley, a building or the playground', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43284 });
  const page = await openPage('http://127.0.0.1:43284/sdlaf-model/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a school');
    const lawn = async (t) => { await page.run(`street.setTime(${t})`); await new Promise((r) => setTimeout(r, 500)); return page.run(`(() => { const m = /rgb\\((\\d+),(\\d+),(\\d+)\\)|#(..)(..)(..)/.exec(document.getElementById('lawn').getAttribute('fill')); return m[1] ? [m[1], m[2], m[3]].map(Number) : [m[4], m[5], m[6]].map((h) => parseInt(h, 16)); })()`); };
    const day = await lawn(0.4), night = await lawn(0.93);
    assert.ok(day.reduce((a, b) => a + b) > 600 && night.reduce((a, b) => a + b) < 200, `the ground is light by day and dark at night: ${day} / ${night}`);
    assert.equal(await page.run(`getComputedStyle(document.getElementById('mountains')).filter.startsWith('brightness')`), true, 'and the mountains dim');
    const plants = await page.run(`(() => { const L = street.layout(), s = L.schools[0]; const spots = [...document.querySelectorAll('#plants > g')].map((g) => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(g.getAttribute('transform')); return [Number(m[1]), Number(m[2])]; }); return { n: spots.length, alley: spots.filter(([x, y]) => Math.abs(x - s.zx) < 20 && y > 340).length, front: spots.filter(([x, y]) => x > s.x - 12 && x < s.x + s.w + s.play + 14 && y > 252 + L.DY - 60).length }; })()`);
    assert.ok(plants.n > 15, `the yard has trees and shrubs: ${plants.n}`);
    assert.equal(plants.alley, 0, 'none in the alley the children walk down');
    assert.equal(plants.front, 0, 'none in front of the school or in its playground');
  } finally { await page.close(); app.stop(); }
});

test('the children ride in the bus, not behind it: at its windows, clipped to them, carried with it all the way round', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43286 });
  const page = await openPage('http://127.0.0.1:43286/sdlaf-model/street/');
  try {
    await page.size(900, 1100);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Kyle', 'Shelly']) await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${SPE}`, Reasoning: 'south-park', Student: who, School: SPE } }] });
    await page.until(`window.street && street.plan()?.schools[0]?.big === true`, 'a big school');
    // The times the three are on the bus, and how far each is from it (at the same instant, in the street's own coordinates).
    const trace = [];
    for (const t of [0.255, 0.262, 0.27, 0.277, 0.283]) {
      await page.run(`street.setTime(${t})`);
      await new Promise((r) => setTimeout(r, 900));
      trace.push(await page.run(`(() => { const b = document.querySelector('.bus'), m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(b.getAttribute('transform')), riders = ['Stan', 'Kyle', 'Shelly'].map((id) => { const p = document.querySelector('.person[data-person="' + id + '"]'), q = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { mode: p.dataset.mode, d: Math.hypot(Number(q[1]) - Number(m[1]), Number(q[2]) - Number(m[2])), clipped: p.parentNode.getAttribute('clip-path') || '' }; }); return riders; })()`));
    }
    const riding = trace.flat().filter((r) => r.mode === 'ride');
    assert.ok(riding.length >= 6, `the children are on the bus at those times: ${riding.length}`);
    assert.ok(riding.every((r) => r.d < 50), `each is within the bus (not trailing it): ${riding.map((r) => Math.round(r.d))}`);
    assert.ok(riding.every((r) => /bus-clip/.test(r.clipped)), 'and shows only at its windows');
    // And while it is moving, fast: nobody is towed along behind it.
    await page.run(`street.setTime(0.2); street.setPace(10); street.resume()`);       // (10x, and the day goes on)
    const moving = [];
    for (let i = 0; i < 16; i++) {
      await new Promise((r) => setTimeout(r, 130));
      moving.push(...(await page.run(`(() => { const b = document.querySelector('.bus'), m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(b.getAttribute('transform')); return ['Stan', 'Kyle', 'Shelly'].map((id) => { const p = document.querySelector('.person[data-person="' + id + '"]'), q = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { mode: p.dataset.mode, boarded: p.parentNode.hasAttribute('clip-path'), d: Math.hypot(Number(q[1]) - Number(m[1]), Number(q[2]) - Number(m[2])) }; }); })()`)));
    }
    const carried = moving.filter((r) => r.mode === 'ride' && r.boarded);        // (not the instant they are stepping on)
    assert.ok(carried.length > 2, `they ride while it moves: ${carried.length}`);
    assert.ok(carried.every((r) => r.d < 50), `none trails the moving bus: ${carried.map((r) => Math.round(r.d)).join(' ')}`);
  } finally { await page.close(); app.stop(); }
});

// On the real model (owner, 2026-12-13): a favorite color colours the outside of a picture, and a physical address adds a house with that address, which
// whoever says it lives in; with nobody saying either the street is what it always was.
test('a favorite color colours the outside of a picture, and a house is added for an address somebody says', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43266 });
  const page = await openPage('http://127.0.0.1:43266/sdlaf-model/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Version 1 says colours and addresses for the cast: they are taken back first, so the street starts as it is with nobody saying either.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'PropertyDefinitions', key: 'hasAddress', values: { IsDefined: true } }] });
    const others = (await app.api('GET', '/api/sdlaf')).tables.OtherFacts.rows.filter((r) => ['hasFavoriteColor', 'hasAddress'].includes(r.Property));
    await app.api('POST', '/api/sdlaf/edit', { edits: others.map((r) => ({ op: 'remove', table: 'OtherFacts', key: r.OtherFactId })) });
    await page.until(`window.street && street.plan()?.households.length >= 3 && document.querySelectorAll('.address-plate').length >= 3 && !document.querySelector('.person.has-color') && [...document.querySelectorAll('text.address')].every((t) => /^10[123] Main St$/.test(t.textContent))`, 'the street, with nobody saying a color or an address');
    assert.equal(await page.run(`document.querySelectorAll('.person.has-color').length`), 0, 'nobody says a color: no picture is coloured');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('text.address')].map((t) => t.textContent)`), ['101 Main St', '102 Main St', '103 Main St'], 'nobody says an address: every house is numbered, from 101, in the cast\'s order');
    const before = homes(await page.run('street.plan()'));
    const said = (who, property, text, seq) => ({ op: 'insert', table: 'OtherFacts', values: { OtherFactId: `${who}|${property}|${text}`, Reasoning: 'south-park', Subject: who, Property: property, ObjectText: text, StatedSeq: seq } });
    // Stan's favorite color is teal; Kyle and Marvin both say 101 Main St (the same house, and nobody else's) and Stan says nothing of an address.
    await app.api('POST', '/api/sdlaf/edit', { edits: [said('Stan', 'hasFavoriteColor', 'teal', 1), said('Kyle', 'hasAddress', '101 Main St', 2), said('Marvin', 'hasAddress', '101 Main St', 3)] });
    await page.until(`[...document.querySelectorAll('text.address')].some((t) => t.textContent === '101 Main St') && document.querySelector('.person.has-color')`, 'the house with an address, and the color');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.person[data-person="Stan"] .fav')).stroke`), 'rgb(0, 128, 128)', 'the outside of Stan\'s picture is teal');
    assert.equal(await page.run(`document.querySelectorAll('.person.has-color').length`), 1, 'and nobody else\'s');
    assert.equal(await page.run(`document.querySelector('text.address').textContent`), '101 Main St');
    const p = await page.run('street.plan()');
    assert.deepEqual(homes(p), ['Kyle+Marvin', 'Randy+Sharon+Shelly+Stan'], 'Kyle and Marvin live at the address, the family is as it was');
    assert.equal(p.households.find((h) => h.members.includes('Kyle')).address, '101 Main St');
    assert.equal(before.length, 3, 'before, Kyle and Marvin had a house each');
    assert.equal(p.households.find((h) => h.members.includes('Randy')).address, '102 Main St', 'and the family\'s house is numbered after the stated one');
    assert.match(await page.run(`document.getElementById('lives').textContent`), /Marvin & Kyle\s*101 Main St/, 'the list of who lives where says it');
    // A color the browser does not know is said, and not drawn.
    await app.api('POST', '/api/sdlaf/edit', { edits: [said('Shelly', 'hasFavoriteColor', 'not-a-color', 4)] });
    await page.until(`document.querySelector('.person[data-person="Shelly"] title')?.textContent.includes('not a color')`, 'a color it does not know is said');
    assert.equal(await page.run(`document.querySelectorAll('.person.has-color').length`), 1, 'and not drawn');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-13: "If a building is empty, the playground should have its playground equipment removed." An empty school's yard is the sand
// and the fence only; once somebody attends it, the swings, the slide and the seesaw are back.
test('an empty school\'s playground has no equipment; somebody attending it brings the equipment back', async () => {
  const app = await startApp({ engine: 'typescript', port: 43278 });
  const page = await openPage('http://127.0.0.1:43278/sdlaf-model/street/');
  const kit = (id) => page.run(`document.querySelectorAll('.school[data-school="${id}"] .playground polyline, .school[data-school="${id}"] .playground polygon').length`);
  try {
    await page.until(`document.querySelector('.school[data-school="NorthParkHigh"] .playground') && document.querySelector('.school[data-school="SouthParkElementary"] .playground')`, 'both schools, each with its yard');
    assert.equal(await kit('NorthParkHigh'), 0, 'North Park High is empty: no swings, slide or seesaw');
    assert.ok(await kit('SouthParkElementary') > 0, 'South Park Elementary has its equipment');
    assert.equal(await page.run(`document.querySelectorAll('.school[data-school="NorthParkHigh"] .playground line').length > 0`), true, 'the fence is still there');
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: 'Kyle|attends|NorthParkHigh', Reasoning: 'south-park', Student: 'Kyle', School: 'NorthParkHigh' } }] });
    await page.until(`document.querySelectorAll('.school[data-school="NorthParkHigh"] .playground polyline').length > 0`, 'Kyle attends it: the equipment is back');
  } finally { await page.close(); app.stop(); }
});

// What the street can draw (owner, 2026-12-13): "The UI just shows what it is given ... But has no understanding of what gives someone a sibling, or what makes someone
// a juggler, or a bus rider." Each drawing the street can do is a feature of the town's StreetFeatures catalog (key); which are off is the town's (a field of
// its world row each; the street's gear writes them): plan(view, { off }) takes the ids. An off feature is not drawn and has no effect on the plan, while the fact is still in the model.
const FEATURES = ['friendsPlay', 'juggler', 'siblingFights', 'favoriteColor', 'address', 'studentCap', 'goToSchool', 'bigSchool', 'schoolBus', 'emptySchool'];
function featureTown() {
  const view = town({ people: ['Randy', 'Stan', 'Shelly', 'Kyle', 'Gerald'], schools: ['Elementary', 'NorthPark'], parents: [['Randy', 'Stan'], ['Randy', 'Shelly']],
    attends: [['Stan', 'Elementary'], ['Shelly', 'Elementary'], ['Kyle', 'Elementary']], big: ['Elementary'], friends: [['Stan', 'Kyle'], ['Kyle', 'Stan']],
    said: [['Shelly', 'isJuggler', 'true'], ['Stan', 'isSiblingOf', 'Shelly'], ['Stan', 'hasFavoriteColor', 'teal'], ['Gerald', 'hasAddress', '1 A St']] });
  view.tables.Individuals.rows.find((r) => r.IndividualId === 'NorthPark').IsEmptyBuilding = true;
  return view;
}
test('a street feature that is switched off is not drawn and has no effect on the plan; with nothing off, everything is drawn', () => {
  const on = plan(featureTown());
  assert.deepEqual(on.friends.Stan, ['Kyle'], 'friends');
  assert.deepEqual(on.people.filter((x) => x.juggler).map((x) => x.id), ['Shelly'], 'the juggler');
  assert.deepEqual(on.siblings.Stan, ['Shelly'], 'siblings');
  assert.equal(on.people.find((x) => x.id === 'Stan').color, 'teal', 'a colour');
  assert.equal(on.people.find((x) => x.id === 'Gerald').address, '1 A St', 'an address');
  assert.equal(on.households.find((h) => h.members.includes('Gerald')).address, '1 A St');
  assert.ok(on.people.find((x) => x.id === 'Stan').student, 'a student');
  const el = on.schools.find((s) => s.id === 'Elementary'), np = on.schools.find((s) => s.id === 'NorthPark');
  assert.deepEqual([el.big, el.bus, np.empty], [true, true, true], 'a big school with a bus, and an empty one');
  assert.ok(on.people.find((x) => x.id === 'Stan').bigSchool, 'the bus badge');
  // Nothing off, or an id the street does not have, changes nothing.
  assert.deepEqual(plan(featureTown(), { off: new Set() }), on, 'nothing off: everything is drawn');
  assert.deepEqual(plan(featureTown(), { off: new Set(['noSuchFeature']) }), on, 'a drawing the street does not have changes nothing');

  const off = (...ids) => plan(featureTown(), { off: new Set(ids) });
  assert.deepEqual(off('friendsPlay').friends, { Randy: [], Stan: [], Shelly: [], Kyle: [], Gerald: [] });
  assert.deepEqual(off('juggler').people.filter((x) => x.juggler), [], 'a juggler is a person like any other');
  assert.deepEqual(off('siblingFights').siblings, { Randy: [], Stan: [], Shelly: [], Kyle: [], Gerald: [] });
  assert.ok(off('favoriteColor').people.every((x) => x.color === null));
  const noAddress = off('address');
  assert.ok(noAddress.people.every((x) => x.address === null) && noAddress.households.every((h) => h.address === null), 'no plate');
  assert.ok(!noAddress.why.Gerald.join(' ').includes('1 A St'), 'and nothing says it');
  assert.ok(off('studentCap').people.every((x) => !x.student));
  const small = off('bigSchool');
  assert.deepEqual([small.schools[0].big, small.schools[0].bus, small.people.find((x) => x.id === 'Stan').bigSchool], [false, false, false], 'no BIG sign means no bus: the bus is the big school\'s');
  const walk = off('schoolBus');
  assert.deepEqual([walk.schools[0].big, walk.schools[0].bus, walk.people.find((x) => x.id === 'Stan').bigSchool], [true, false, false], 'a big school, with no bus and no badge');
  assert.deepEqual([off('emptySchool').schools.find((s) => s.id === 'NorthPark').empty], [false], 'no EMPTY sign');
  // Going to school off (owner, 2026-12-16: "Going to school should be an option on the UI settings. I should be able to disable it."): nobody goes to school, so
  // nobody walks or rides there and no bus runs; the schools stay, as big or as empty as the town says, and the students are still students.
  const home = off('goToSchool');
  assert.deepEqual(home.attends, {}, 'nobody goes to school');
  assert.ok(home.schools.every((s) => s.students.length === 0 && s.bus === false), 'no school has anybody coming, and no bus runs');
  assert.deepEqual([home.schools.find((s) => s.id === 'Elementary').big, home.schools.find((s) => s.id === 'NorthPark').empty], [true, true], 'the schools are as the town says');
  assert.ok(home.people.every((x) => !x.bigSchool), 'nobody wears the bus badge');
  assert.ok(home.people.find((x) => x.id === 'Stan').student, 'a student is still a student');
  // Each switch is its own: with one off, every other thing the plan says is as it was.
  for (const id of FEATURES) {
    const rest = JSON.parse(JSON.stringify(off(id))), was = JSON.parse(JSON.stringify(on));
    assert.deepEqual(rest.households.map((h) => h.members), was.households.map((h) => h.members), `${id}: the houses are the same`);
  }
});

// Owner, 2026-12-13: "We should be able to drag the profile pictures around. It can forget when they go away - but we need to be able to move them out of the way if they are blocking
// something." A drop on bare ground (where it changes nothing in the town) sets somebody aside there; the street forgets it when they go on to something else.
test('somebody dragged onto bare ground stays where they were put, and the street forgets it when they go', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43279 });
  const page = await openPage('http://127.0.0.1:43279/sdlaf-model/street/');
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'the street');
    await page.run(`street.setTime(0.05)`);
    await page.until(`document.querySelector('.person[data-person="Kyle"]')?.dataset.mode === 'home'`, 'Kyle at home');
    await new Promise((r) => setTimeout(r, 900));
    const [kx, ky] = await centre('.person[data-person="Kyle"] .ring');
    const spot = await page.run(`(() => { const r = document.getElementById('street').getBoundingClientRect(); return [r.x + r.width * 0.55, r.y + r.height * 0.5]; })()`);
    const was = (await app.api('GET', '/api/sdlaf')).tables;
    await page.drag(kx, ky, spot[0], spot[1]);
    await page.until(`street.asides().some((a) => a.id === 'Kyle')`, 'Kyle is set aside');
    const [px, py] = await centre('.person[data-person="Kyle"]');
    assert.ok(Math.abs(px - spot[0]) < 40 && Math.abs(py - spot[1]) < 60, `Kyle stays where he was put (${px},${py} vs ${spot})`);
    await new Promise((r) => setTimeout(r, 600));
    const [qx, qy] = await centre('.person[data-person="Kyle"]');
    assert.ok(Math.abs(qx - px) < 3 && Math.abs(qy - py) < 3, 'and does not drift back');
    const now = (await app.api('GET', '/api/sdlaf')).tables;
    assert.equal(JSON.stringify(now.Enrollments.rows) + JSON.stringify(now.Marriages.rows), JSON.stringify(was.Enrollments.rows) + JSON.stringify(was.Marriages.rows), 'the town is as it was: nothing was changed by moving him');
    // the street forgets it when he goes on to something else
    await page.run(`street.setTime(0.6)`);
    await page.until(`street.asides().length === 0 || document.querySelector('.person[data-person="Kyle"]')?.dataset.mode !== 'home'`, 'he has gone on to something else');
    await page.run(`street.resume(); street.jump(0.62)`);
    await page.until(`street.asides().every((a) => a.id !== 'Kyle')`, 'and the street forgot');
  } finally { await page.close(); app.stop(); }
});
