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
import { PROJECT, startApp, seeded } from '../her-app/lib.mjs';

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
const NOT_DL = /Non-simple property|cyclic dependency involving property/;

async function walk(app, engine, seed, tally, steps) {
  const { random, pick } = seeded(seed);
  const api = app.api;
  const log = [];
  const rows = async (table) => (await api('GET', `/api/admin/tables/${table}`)).rows;
  const check = async () => api('POST', '/api/owl/check');
  // Properties a fact can be stated with from the form: every object property, for this walk.
  for (const p of await rows('Properties')) {
    if (p.PropertyKind === 'object' && !p.IsUserAddable) await api('PATCH', `/api/admin/tables/Properties/rows/${encodeURIComponent(p.PropertyId)}`, { IsUserAddable: true });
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
          await api('POST', '/api/admin/tables/Properties/rows', { ...p, PropertyId: id, Label: `is linked ${extra} to`, IsSymmetric: false, IsTransitive: false, DomainClass: null, RangeClass: null,
            SortOrder: Math.max(...(await rows('Properties')).map((x) => x.SortOrder)) + 1, IsUserAddable: true });
        } else if (what === 'symmetric' || what === 'transitive') {
          const field = what === 'symmetric' ? 'IsSymmetric' : 'IsTransitive';
          action = `${p.PropertyId} ${p[field] ? 'no longer' : 'now'} ${what}`;
          await api('PATCH', `/api/admin/tables/Properties/rows/${encodeURIComponent(p.PropertyId)}`, { [field]: !p[field] });
        } else if (what === 'inverse' && !axioms.some((a) => a.PropertyAxiomId === `inverse:${p.PropertyId}`)) {
          action = `${p.PropertyId} inverse of ${q.PropertyId}`;
          await api('POST', '/api/admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `inverse:${p.PropertyId}`, Kind: 'inverse', Property: p.PropertyId, First: q.PropertyId, Second: null });
        } else if (what === 'subproperty' && p.PropertyId !== q.PropertyId && !axioms.some((a) => a.PropertyAxiomId === `subproperty:${p.PropertyId}~${q.PropertyId}`)) {
          action = `${p.PropertyId} subproperty of ${q.PropertyId}`;
          await api('POST', '/api/admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `subproperty:${p.PropertyId}~${q.PropertyId}`, Kind: 'subproperty', Property: p.PropertyId, First: q.PropertyId, Second: null });
        } else if (what === 'chain' && !axioms.some((a) => a.PropertyAxiomId === `chain:${p.PropertyId}`)) {
          action = `${p.PropertyId} from the chain ${q.PropertyId} then ${r.PropertyId}`;
          await api('POST', '/api/admin/tables/PropertyAxioms/rows', { PropertyAxiomId: `chain:${p.PropertyId}`, Kind: 'chain', Property: p.PropertyId, First: q.PropertyId, Second: r.PropertyId });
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
    tally.checks++;
    if (!r.ran) {
      assert.match(r.reason, NOT_DL, `HermiT could not be asked, and not because the file is outside OWL 2 DL: ${r.reason}\n${where}`);
      tally.refusedByHermit++;
      continue;
    }
    assert.ok(r.agree, `HermiT and the rulebook differ.\nonly HermiT: ${JSON.stringify(r.onlyReasoner)}\nonly here: ${JSON.stringify(r.onlyHere)}\nconsistent: HermiT ${r.consistent}, here ${r.here.consistent}\n${where}`);
    if (!r.consistent) { tally.contradictions++; continue; }
    if (r.pending.length) {
      tally.pending++;
      assert.equal(r.here.complete, false, `a fact is pending and the rulebook calls itself complete\n${where}`);
    } else if (!r.selfLinks.length) {
      assert.equal(r.here.complete, true, `HermiT has nothing more, and the rulebook says something is pending\n${where}`);
    }
    if (r.exact) { tally.exact++; tally.facts += r.facts; continue; }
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
        if (all.some((x) => x.StatementId === id)) await api('PATCH', `/api/admin/tables/Statements/rows/${encodeURIComponent(id)}`, { IsStated: true, ActivationSeq: seq });
        else await api('POST', '/api/admin/tables/Statements/rows', { StatementId: id, Graph: all[0].Graph, Subject: s, Property: p, ObjectThing: o, ObjectValue: null, IsListed: false, IsBuiltIn: false, IsDetail: false, IsStated: true, ActivationSeq: seq, SortOrder: sort });
      }
      r = await check();
      tally.checks++;
    }
    log.push(`state the self links HermiT concluded (${stated.join(', ')})`);
    const then = `${engine}, seed ${seed}, after: ${log.slice(-10).join(' > ')}`;
    if (!r.ran) { assert.match(r.reason, NOT_DL, then); tally.refusedByHermit++; continue; }
    assert.ok(r.agree && !r.afterSelfLinks.length && !r.onlyReasoner.length && !r.onlyHere.length,
      `with HermiT's self links stated the two still differ.\nonly HermiT: ${JSON.stringify([...r.onlyReasoner, ...r.afterSelfLinks])}\nonly here: ${JSON.stringify(r.onlyHere)}\n${then}`);
    if (r.consistent && !r.pending.length) tally.exactOnceSelfLinksStated++;
  }
}

const why = hermitHere();
for (const engine of ['typescript', 'postgres', 'owl']) {
  // The slow engine takes one short walk: the three are held to each other, value for value, by Compare.
  const walks = engine === 'typescript' ? WALKS : 1, steps = engine === 'owl' ? Math.min(STEPS, 12) : STEPS;
  test(`${engine}: HermiT entails what the rulebook concludes, over ${walks} random walk${walks > 1 ? 's' : ''}`, { skip: why ? `HermiT cannot be asked here: ${why}` : false }, async () => {
    const tally = { checks: 0, exact: 0, facts: 0, pending: 0, selfLinks: 0, exactOnceSelfLinksStated: 0, contradictions: 0, refusedByHermit: 0 };
    for (let w = 0; w < walks; w++) {
      const app = await startApp({ engine, port: PORT });
      try { await walk(app, engine, SEED + w * 1000 + (engine === 'typescript' ? 0 : 17), tally, steps); } finally { app.stop(); }
    }
    console.log(`${engine}: ${JSON.stringify(tally)}`);
    assert.ok(tally.exact > 0, 'no state was compared exactly');
  });
}
