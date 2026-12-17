// HermiT against the rulebook, fact for fact, over random towns.
//
// The app writes the live ontology as OWL (the axioms of the rules that are switched on) and hands it to HermiT, a
// description-logic reasoner that knows nothing of this project; what HermiT entails is held against what the
// request's engine concluded (POST /api/owl/check, the platform's orchestration/owl_reasoner.py). This test walks
// random states: facts stated and switched, all seven rules on and off, and axioms the seed does not have (a
// property made symmetric or transitive, an inverse, a subproperty, a chain), added the way the ontology form adds
// a row. After every step the two must agree.
//
// Three things can stand between "the same facts" and a plain yes, and each is counted and, where it can be, proven:
//  - HermiT refuses a file that is outside OWL 2 DL (a disjoint pair on a property that is transitive or chained,
//    a chain that feeds itself). The rulebook has no such restriction and still concludes; there is no answer to
//    hold it against, and the step is counted as refused by HermiT.
//  - The rules concluded more than the rounds reach. The rulebook says so itself (Graphs.IsComplete), and every fact
//    HermiT has beyond it must be one the rulebook marks as pending.
//  - HermiT concludes a link from a thing to itself, which her page's reasoner never does, and then further facts from
//    it. The test states those self links in the rulebook (a stated one is read by the rules here too) and asks
//    again, until HermiT concludes no new one: the two must then agree exactly. So the only difference there ever is
//    is that one rule of her reasoner, and it is shown to be the only one. (The walk goes on from there, with those
//    links stated: one more town.)
//
// HermiT runs through ROBOT in Docker. Where that is not there the test is skipped with the reason, never passed.
//
// Run: node --test testing/app/owl-reasoner.test.mjs      (WALKS=6 STEPS=40 SEED=7 for a longer or another walk)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, herOpening, startApp, seeded } from '../her-app/lib.mjs';

const PORT = 43293;
const WALKS = Number(process.env.WALKS || 3), STEPS = Number(process.env.STEPS || 30), SEED = Number(process.env.SEED || 20261201);
const REPO = path.resolve(PROJECT, '../..');

function hermitHere() {
  try {
    const out = execFileSync('python3', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import owl_reasoner; print(json.dumps(owl_reasoner.available()))', path.join(REPO, 'orchestration')], { encoding: 'utf8' });
    const [ok, why] = JSON.parse(out);
    return ok ? null : why;
  } catch (e) { return e.message; }
}
// HermiT's own words for a file outside OWL 2 DL's restrictions on properties.
// Since 2026-12-03 the platform checks the OWL 2 DL profile before it asks HermiT (an irregular chain HermiT would
// answer incompletely), and says so in the profile check's words.
const NOT_DL = /outside OWL 2 DL|Non-simple property|cyclic dependency involving property/;

async function walk(app, engine, seed, tally, steps) {
  const { random, pick } = seeded(seed);
  const api = app.api;
  const log = [];
  const rows = async (table) => (await api('GET', `/api/town-admin/tables/${table}`)).rows;
  const check = async () => api('POST', '/api/owl/check');
  // Properties a fact can be stated with from the form: every object property, for this walk.
  for (const p of await rows('Properties')) {
    if (p.PropertyKind === 'object' && !p.IsUserAddable) await api('PATCH', `/api/town-admin/tables/Properties/rows/${encodeURIComponent(p.PropertyId)}`, { IsUserAddable: true });
  }
  let extra = 0;
  for (let step = 1; step <= steps; step++) {
    const properties = (await rows('Properties')).filter((p) => p.PropertyKind === 'object');
    const page = await api('GET', '/api/page');
    const people = [...page.things.filter((t) => t.kind === 'individual').map((t) => t.label), 'Kenny', 'Butters'];
    const kind = pick(['rule', 'rule', 'rule', 'fact', 'fact', 'fact', 'fact', 'toggle', 'axiom', 'axiom']);
    let action;
    try {
      if (kind === 'rule') {
        const all = [...page.rules, ...page.addedRules], r = pick(all);
        action = `${r.is_enabled ? 'switch off' : 'switch on'} ${r.label}`;
        await api('POST', `/api/rules/${r.rule_id}/switch`, { on: !r.is_enabled });
      } else if (kind === 'fact') {
        const p = pick(properties), s = pick(people), o = pick(people);
        action = `state ${s} ${p.Label} ${o}`;
        await api('POST', '/api/facts', { subject: s, property: p.PropertyId, object: o });
      } else if (kind === 'toggle' && page.facts.length) {
        const f = pick(page.facts);
        action = `${f.is_in_effect ? 'untick' : 'tick'} ${f.subject_label} ${f.property_label} ${f.object_text}`;
        await api('POST', `/api/facts/${encodeURIComponent(f.statement_id)}/switch`, { on: !f.is_in_effect });
      } else {
        const axioms = await rows('PropertyAxioms');
        const p = pick(properties), q = pick(properties), r = pick(properties);
        const what = pick(['symmetric', 'transitive', 'inverse', 'subproperty', 'chain', 'property']);
        if (what === 'property' && extra < 2) {
          extra++;
          const id = `isLinkedTo${extra}`;
          action = `add the property ${id}`;
          await api('POST', '/api/town-admin/tables/Properties/rows', { ...p, PropertyId: id, Label: `is linked ${extra} to`, IsSymmetric: false, IsTransitive: false, DomainClass: null, RangeClass: null,
            SortOrder: Math.max(...(await rows('Properties')).map((x) => x.SortOrder)) + 1, IsUserAddable: true });
        } else if (what === 'symmetric' || what === 'transitive') {
          const field = what === 'symmetric' ? 'IsSymmetric' : 'IsTransitive';
          action = `${p.PropertyId} ${p[field] ? 'no longer' : 'now'} ${what}`;
          await api('PATCH', `/api/town-admin/tables/Properties/rows/${encodeURIComponent(p.PropertyId)}`, { [field]: !p[field] });
        } else if (what === 'inverse' && !axioms.some((a) => a.PropertyAxiomId === `inverse:${p.PropertyId}`)) {
          action = `${p.PropertyId} inverse of ${q.PropertyId}`;
          await api('POST', '/api/town-admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `inverse:${p.PropertyId}`, Kind: 'inverse', Property: p.PropertyId, First: q.PropertyId, Second: null });
        } else if (what === 'subproperty' && p.PropertyId !== q.PropertyId && !axioms.some((a) => a.PropertyAxiomId === `subproperty:${p.PropertyId}~${q.PropertyId}`)) {
          action = `${p.PropertyId} subproperty of ${q.PropertyId}`;
          await api('POST', '/api/town-admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `subproperty:${p.PropertyId}~${q.PropertyId}`, Kind: 'subproperty', Property: p.PropertyId, First: q.PropertyId, Second: null });
        } else if (what === 'chain' && !axioms.some((a) => a.PropertyAxiomId === `chain:${p.PropertyId}`)) {
          action = `${p.PropertyId} from the chain ${q.PropertyId} then ${r.PropertyId}`;
          await api('POST', '/api/town-admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `chain:${p.PropertyId}`, Kind: 'chain', Property: p.PropertyId, First: q.PropertyId, Second: r.PropertyId });
        } else continue;
      }
    } catch (e) {
      // The page refuses some things in words (a fact from a thing to itself, a value that is no integer): no change, nothing to check.
      log.push(`${action} (refused: ${e.message.slice(0, 60)})`);
      continue;
    }
    if (!action) continue;
    log.push(action);
    const where = `${engine}, seed ${seed}, after: ${log.slice(-10).join(' > ')}`;
    let r = await check();
    tally.towns++;
    if (!r.ran) {
      assert.match(r.reason, NOT_DL, `HermiT could not be asked, and not because the file is outside OWL 2 DL: ${r.reason}\n${where}`);
      tally.refusedByHermit++;
      continue;
    }
    assert.ok(r.agree, `HermiT and the rulebook differ.\nonly HermiT: ${JSON.stringify(r.onlyReasoner)}\nonly here: ${JSON.stringify(r.onlyHere)}\nconsistent: HermiT ${r.consistent}, here ${r.here.consistent}\n${where}`);
    if (!r.consistent) { tally.contradictions++; continue; }
    if (r.pending.length) {
      tally.moreToConclude++;
      assert.equal(r.here.complete, false, `a fact is pending and the rulebook calls itself complete\n${where}`);
    } else if (!r.selfLinks.length) {
      assert.equal(r.here.complete, true, `HermiT has nothing more, and the rulebook says something is pending\n${where}`);
    }
    if (r.exact) { tally.sameFacts++; tally.facts += r.facts; continue; }
    if (!r.selfLinks.length) continue;
    // HermiT concluded links from a thing to itself. State them here, as a reader could, and ask again: with the same
    // self links on both sides the two must agree exactly.
    tally.selfLinks++;
    const stated = [];
    for (let round = 0; r.ran && r.consistent && r.selfLinks.length; round++) {
      assert.ok(round < 12, `stating HermiT's self links never settled\n${where}`);
      for (const [s, p, o] of r.selfLinks) {
        const id = `${s}|${p}|${o}`;
        assert.ok(!stated.includes(id), `${id} was stated and HermiT still lists it as only its own\n${where}`);
        stated.push(id);
        const all = await rows('Statements');
        const seq = Math.max(...all.map((x) => x.ActivationSeq)) + 1, sort = Math.max(...all.map((x) => x.SortOrder)) + 1;
        if (all.some((x) => x.StatementId === id)) await api('PATCH', `/api/town-admin/tables/Statements/rows/${encodeURIComponent(id)}`, { IsStated: true, ActivationSeq: seq });
        else await api('POST', '/api/town-admin/tables/Statements/rows', { StatementId: id, Graph: all[0].Graph, Subject: s, Property: p, ObjectThing: o, ObjectValue: null, IsListed: false, IsBuiltIn: false, IsDetail: false, IsStated: true, ActivationSeq: seq, SortOrder: sort });
      }
      r = await check();
    }
    log.push(`state the self links HermiT concluded (${stated.join(', ')})`);
    const then = `${engine}, seed ${seed}, after: ${log.slice(-10).join(' > ')}`;
    if (!r.ran) { assert.match(r.reason, NOT_DL, then); tally.refusedByHermit++; continue; }
    assert.ok(r.agree && !r.afterSelfLinks.length && !r.onlyReasoner.length && !r.onlyHere.length,
      `with HermiT's self links stated the two still differ.\nonly HermiT: ${JSON.stringify([...r.onlyReasoner, ...r.afterSelfLinks])}\nonly here: ${JSON.stringify(r.onlyHere)}\n${then}`);
    if (r.consistent && !r.pending.length) { tally.sameFactsOnceSelfLinksStated++; tally.facts += r.facts; }
  }
}

const why = hermitHere();
const skip = why ? `HermiT cannot be asked here: ${why}` : false;
// Every test here is told of her page as it opens: her ten facts, and every rule off until the test switches it on. The tests' own town opens with
// every rule on and twelve facts more, so each test presses her Reset button first (lib.mjs herOpening). Until 2026-12-13 version 1 was that state.

// The cases a random walk may never reach, each made on purpose.
test('a contradiction here is an inconsistency for HermiT, and only then', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    const check = () => api('POST', '/api/owl/check');
    await api('POST', '/api/rules/disjoint/switch', { on: true });
    let r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree], [true, true, true], 'her starting facts: no one is parent and spouse of the same person');
    // Sharon is parent of Randy, and Randy (not Sharon) is the one stated as spouse: no clash until the symmetric rule says Sharon is spouse of Randy.
    await api('POST', '/api/facts', { subject: 'Sharon', property: 'isParentOf', object: 'Randy' });
    r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree], [true, true, true], 'the spouse link runs the other way, and nothing turns it round');
    await api('POST', '/api/rules/symmetric/switch', { on: true });
    r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree], [false, false, true], 'a concluded spouse link clashes: both find it');
    assert.match(r.message, /finds it inconsistent: the contradiction this page shows/);
    assert.equal((await api('GET', '/api/page')).alarms.length, 1);
    // With the disjoint rule off the axiom is not in the file HermiT reads, and the page raises no alarm.
    await api('POST', '/api/rules/disjoint/switch', { on: false });
    r = await check();
    assert.deepEqual([r.consistent, r.here.consistent, r.agree, r.exact], [true, true, true, true]);
  } finally { app.stop(); }
});

test('a symmetric and transitive property: HermiT links each thing to itself, this page does not, and that is all that differs', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    await api('PATCH', '/api/town-admin/tables/Properties/rows/isFriendOf', { IsTransitive: true });
    await api('POST', '/api/rules/symmetric/switch', { on: true });
    await api('POST', '/api/rules/transitive/switch', { on: true });
    const r = await api('POST', '/api/owl/check');
    assert.deepEqual([r.agree, r.exact], [true, false]);
    assert.deepEqual(r.selfLinks, [['Kyle', 'isFriendOf', 'Kyle'], ['Stan', 'isFriendOf', 'Stan']]);
    assert.deepEqual([r.onlyHere, r.onlyReasoner, r.afterSelfLinks, r.pending], [[], [], [], []]);
    assert.match(r.message, /HermiT also concludes 2 links from a thing to itself \(Kyle isFriendOf Kyle; Stan isFriendOf Stan\)/);
  } finally { app.stop(); }
});

test('what OWL 2 DL forbids, HermiT refuses in its own words, and the page still concludes', { skip }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { api } = app;
    await herOpening(api);
    // isParentOf is disjoint with isSpouseOf; make isSpouseOf transitive and both rules on: a disjoint pair on a non-simple property.
    await api('PATCH', '/api/town-admin/tables/Properties/rows/isSpouseOf', { IsTransitive: true });
    await api('POST', '/api/rules/transitive/switch', { on: true });
    let r = await api('POST', '/api/owl/check');
    assert.equal(r.ran, true, 'with the disjoint rule off the axiom is not in the file, and HermiT reasons');
    await api('POST', '/api/rules/disjoint/switch', { on: true });
    r = await api('POST', '/api/owl/check');
    assert.equal(r.ran, false);
    assert.match(r.reason, NOT_DL);
    assert.match(r.message, /^HermiT could not be asked: The file is outside OWL 2 DL, so HermiT's answer would not be complete: Use of non-simple property/);
    const page = await api('GET', '/api/page');
    assert.equal(page.graph.is_consistent, true, 'the rulebook has no such restriction, and goes on computing');
  } finally { app.stop(); }
});

// Ontology loop 6: the competency questions (CompetencyQuestions, written from her explainer, not from the axioms),
// asked with her five rules on through each engine. HermiT gives the answer an ontologist expects to every one; each
// engine holds what holds and nothing that does not (open world: it never says FALSE, so "does not hold" is "not known").
for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`the competency questions, asked through ${engine} and HermiT`, { skip }, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      const { api } = app;
      await herOpening(api);
      let r = await api('POST', '/api/owl/ask');
      assert.deepEqual([r.ran, r.asked, r.skipped], [true, 0, 8], 'her seed starts with every rule off: no question is asked without its rules');
      for (const rule of ['inverse', 'symmetric', 'chain', 'domain', 'disjoint']) await api('POST', `/api/rules/${rule}/switch`, { on: true });
      r = await api('POST', '/api/owl/ask');
      assert.equal(r.asked, 8);
      assert.ok(r.agree, JSON.stringify(r.questions.filter((q) => !(q.hermitAgrees && q.engineAgrees))));
      const by = Object.fromEntries(r.questions.map((q) => [q.id, [q.expected, q.hermit, q.engine]]));
      assert.deepEqual(by['cq-04'], ['holds', 'holds', 'holds'], 'Marvin is grandparent of Stan');
      assert.deepEqual(by['cq-06'], ['does-not-hold', 'does-not-hold', 'not-known'], 'Randy is Stan\'s parent, so not his spouse');
      assert.deepEqual(by['cq-08'], ['not-known', 'not-known', 'not-known'], 'nothing says Sharon is or is not Stan\'s parent');
    } finally { app.stop(); }
  });
}

for (const engine of ['typescript', 'postgres', 'owl']) {
  // The slow engine takes one short walk: the three are held to each other, value for value, by Compare.
  const walks = engine === 'typescript' ? WALKS : 1, steps = engine === 'owl' ? Math.min(STEPS, 12) : STEPS;
  test(`${engine}: HermiT entails what the rulebook concludes, over ${walks} random walk${walks > 1 ? 's' : ''}`, { skip }, async () => {
    // towns: states compared. sameFacts: HermiT and the rulebook hold exactly the same facts (facts: how many, in all).
    // moreToConclude: the rulebook said its rounds were not enough, and HermiT's extra facts were the ones it named.
    // selfLinks: HermiT concluded links from a thing to itself; sameFactsOnceSelfLinksStated: of those, the towns that
    // then agreed exactly (the rest also had more to conclude, or became a contradiction).
    const tally = { towns: 0, sameFacts: 0, facts: 0, moreToConclude: 0, selfLinks: 0, sameFactsOnceSelfLinksStated: 0, contradictions: 0, refusedByHermit: 0 };
    for (let w = 0; w < walks; w++) {
      const app = await startApp({ engine, port: PORT });
      try { await herOpening(app.api); await walk(app, engine, SEED + w * 1000 + (engine === 'typescript' ? 0 : 17), tally, steps); } finally { app.stop(); }
    }
    console.log(`${engine}: ${JSON.stringify(tally)}`);
    assert.ok(tally.sameFacts > 0, 'no state was compared exactly');
  });
}
