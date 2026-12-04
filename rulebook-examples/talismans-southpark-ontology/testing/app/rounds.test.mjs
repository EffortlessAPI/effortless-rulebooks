// The reasoning, beyond what her page wires. Every rule is applied to everything known, six times over
// (Statements.HoldsAfterRound1..6), the way her page's own reasoner loops, and Graphs.IsComplete counts the
// rule applications whose premises hold and whose conclusion does not. Until 2026-12-01 the rules ran in three
// fixed strata (inverse and symmetric, then the chain, then domain and range), and wiring that fed an earlier
// stratum gave a wrong answer without a word: each test below is one such wiring, on every engine.
//
// Run: node --test testing/app/rounds.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];
const PORT = 43291;

// A property like an existing one, added the way the ontology form adds a row.
async function addProperty(app, id, like, changes = {}) {
  const { rows } = await app.api('GET', '/api/admin/tables/Properties');
  const template = rows.find((r) => r.PropertyId === like);
  const sortOrder = Math.max(...rows.map((r) => r.SortOrder)) + 1;
  await app.api('POST', '/api/admin/tables/Properties/rows', { ...template, PropertyId: id, Label: id, SortOrder: sortOrder, ...changes });
}
const addAxiom = (app, kind, property, first, second = null) => app.api('POST', '/api/admin/tables/PropertyAxioms/rows',
  { PropertyAxiomId: kind === 'inverse' || kind === 'chain' ? `${kind}:${property}` : `${kind}:${property}~${first}`, Kind: kind, Property: property, First: first, Second: second });
const rules = async (app, ...ids) => { for (const id of ids) await app.api('POST', `/api/rules/${id}/switch`, { on: true }); };
const statements = async (app) => Object.fromEntries((await app.api('GET', '/api/admin/tables/Statements?computed=1')).rows.map((r) => [r.StatementId, r]));
const graph = async (app) => (await app.api('GET', '/api/page')).graph;

for (const engine of ENGINES) {
  test(`${engine}: a rule reads what another rule concluded, whichever rule that was`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // isSpouseOf is symmetric; give it an inverse. Randy is spouse of Sharon is the one stated fact.
      await addProperty(app, 'isPartnerOf', 'isChildOf', { Label: 'is partner of', IsUserAddable: false });
      await addAxiom(app, 'inverse', 'isSpouseOf', 'isPartnerOf');
      await rules(app, 'symmetric', 'inverse');
      const s = await statements(app);
      assert.equal(s['Sharon|isSpouseOf|Randy'].Holds, true, 'the symmetric rule, from the stated fact');
      assert.equal(s['Sharon|isPartnerOf|Randy'].Holds, true, 'the inverse rule, from the stated fact');
      // The inverse of what the symmetric rule concluded: a second round. The three strata never reached it.
      assert.equal(s['Randy|isPartnerOf|Sharon'].Holds, true, 'the inverse rule, from the symmetric rule\'s conclusion');
      assert.equal(s['Randy|isPartnerOf|Sharon'].ConcludedRound, 2);
      assert.equal(s['Sharon|isPartnerOf|Randy'].ConcludedRound, 1);
      const g = await graph(app);
      assert.equal(g.is_complete, true, 'nothing is left to conclude');
      assert.equal(g.count_of_pending_conclusions, 0);
    } finally { app.stop(); }
  });

  test(`${engine}: an ancestor is an ancestor however many parents away`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // Marvin > Randy > Stan is her page's; three more generations make a line of six.
      for (const [parent, child] of [['Stan', 'Kenny'], ['Kenny', 'Butters'], ['Butters', 'Token']]) {
        await app.api('POST', '/api/facts', { subject: parent, property: 'isParentOf', object: child });
      }
      await rules(app, 'subproperty', 'transitive');
      const page = await app.api('GET', '/api/page');
      const ancestors = page.edges.filter((e) => e.property === 'isAncestorOf').map((e) => `${e.subject_label} > ${e.object_text}`).sort();
      const line = ['Marvin', 'Randy', 'Stan', 'Kenny', 'Butters', 'Token'];
      const expected = [];
      line.forEach((a, i) => line.slice(i + 1).forEach((d) => expected.push(`${a} > ${d}`)));
      expected.push('Marvin > Shelly', 'Randy > Shelly');
      assert.deepEqual(ancestors, expected.sort(), 'every pair along the line, and no other');
      assert.ok(page.edges.every((e) => e.property !== 'isAncestorOf' || e.is_conclusion), 'each is a conclusion: nobody stated an ancestor');
      const marvin = page.things.find((t) => t.label === 'Marvin');
      assert.equal(marvin.count_of_descendants, 6);
      assert.equal(page.graph.is_complete, true, 'five links need four rounds; six are applied');
      // The card names the rule and the two facts it read.
      const far = page.conclusions.find((c) => c.target_subject_label === 'Marvin' && c.target_property_label === 'is ancestor of' && c.target_object_text === 'Token');
      assert.match(far.card_text, /^Worked out by the transitive rule from “Marvin is ancestor of \w+” and “\w+ is ancestor of Token”\.$/);
      assert.equal(far.by_added_rule, true, 'and the page marks it as a rule this rebuild added');
      // With the transitive rule off, a parent is still an ancestor and nothing further.
      await app.api('POST', '/api/rules/transitive/switch', { on: false });
      const direct = (await app.api('GET', '/api/page')).edges.filter((e) => e.property === 'isAncestorOf').length;
      assert.equal(direct, 6, 'one per parent link');
    } finally { app.stop(); }
  });

  test(`${engine}: what six rounds do not reach is counted and said, never passed over`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // q1 is a kind of q2, q2 of q3 ... q7 of q8: seven steps from one stated fact, one more than the rounds.
      for (let i = 1; i <= 8; i++) await addProperty(app, `q${i}`, 'isChildOf', { Label: `q${i}`, IsUserAddable: i === 1 });
      for (let i = 1; i <= 7; i++) await addAxiom(app, 'subproperty', `q${i}`, `q${i + 1}`);
      await app.api('POST', '/api/facts', { subject: 'Marvin', property: 'q1', object: 'Randy' });
      await rules(app, 'subproperty');
      const s = await statements(app);
      for (let i = 2; i <= 7; i++) {
        assert.equal(s[`Marvin|q${i}|Randy`].Holds, true, `q${i} follows`);
        assert.equal(s[`Marvin|q${i}|Randy`].ConcludedRound, i - 1);
      }
      assert.equal(s['Marvin|q8|Randy'].Holds, null, 'q8 follows too, and six rounds do not reach it: not known here');
      assert.equal(s['Marvin|q8|Randy'].PendingUnit, 1, 'and the rulebook knows it is missing');
      const g = await graph(app);
      assert.equal(g.is_complete, false);
      assert.equal(g.count_of_pending_conclusions, 1, 'exactly the one fact');
    } finally { app.stop(); }
  });
}

// Subclass (2026-12-02): a class a reader adds, here a kind of Student, which is a kind of her Person (the seed's own
// Student, 2026-12-04); a member of it is concluded to be a Student and then a Person, on every engine. With the rule
// off, nothing is concluded.
for (const engine of ENGINES) {
  test(`${engine}: the subclass rule concludes membership of the broader class`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      const { rows } = await app.api('GET', '/api/admin/tables/Things');
      assert.equal(rows.find((r) => r.ThingId === 'Student')?.SubClassOf, 'Person', 'the seed\'s Student is a kind of Person');
      const sortOrder = Math.max(...rows.map((r) => r.SortOrder)) + 1;
      await app.api('POST', '/api/admin/tables/Things/rows', { ThingId: 'FourthGrader', Label: 'Fourth grader', Kind: 'class', SortOrder: sortOrder, SubClassOf: 'Student' });
      // Her form offers no class to state, so the candidate fact the class brought is stated in the admin, as tab 2 does.
      await app.api('PATCH', `/api/admin/tables/Statements/rows/${encodeURIComponent('Kyle|isA|FourthGrader')}`, { IsStated: true, IsListed: true, ActivationSeq: 99 });
      let s = await statements(app);
      assert.notEqual(s['Kyle|isA|Student']?.Holds, true, 'with the rule off, Kyle is a fourth grader and nothing more');
      assert.notEqual(s['Kyle|isA|Person']?.Holds, true);
      await rules(app, 'subclass');
      s = await statements(app);
      assert.equal(s['Kyle|isA|Student'].Holds, true, 'a fourth grader is a kind of Student');
      assert.equal(s['Kyle|isA|Person'].Holds, true, 'and a Student a kind of Person');
      assert.equal(s['Kyle|isA|Person'].IsConclusion, true, 'and it is a conclusion, not a stated fact');
      assert.equal((await graph(app)).is_complete, true, 'nothing left to conclude');
    } finally {
      app.stop();
    }
  });
}
