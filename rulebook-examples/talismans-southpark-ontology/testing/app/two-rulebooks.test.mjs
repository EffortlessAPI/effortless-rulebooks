// The two rulebooks say the same thing.
//
// The ontology rulebook holds her world as statements and a rule engine made of formulas;
// the SDLAF rulebook (talismans-southpark-sdlaf/) holds it as people, parenthoods,
// marriages and enrollments, with each rule a field. app/lib/sdlaf.mjs moves the fact
// pattern between them. These tests walk both through hundreds of states (her own clicks on
// one side, a modeller's edits on the other) and hold them to each other after every step:
// the same facts in effect, the same conclusions, the same contradictions, the same counts.
// Each rulebook is computed by its own generated TypeScript, in this process.
//
// Run: node --test testing/app/two-rulebooks.test.mjs   (both projects built)
// Nothing here writes a rulebook file or a database.
// The rulebooks are the ones the repo commits. SOUTHPARK_HUB and SOUTHPARK_SDLAF name other copies (the files
// being worked on, before they are committed):
//   SOUTHPARK_SDLAF=talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json node --test testing/app/two-rulebooks.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Workspace } from '../../app/lib/workspace.mjs';
import { createEngines } from '../../app/lib/engines.mjs';
import { createExplainer } from '../../app/lib/explainer.mjs';
import { syncCandidates } from '../../app/lib/candidates.mjs';
import { project, stated, state, outcome, createSdlaf, patterns } from '../../app/lib/sdlaf.mjs';
import { spawnSync, execFileSync } from 'node:child_process';
import { PROJECT, herOpening, startApp, tempDir, townHub, townModel } from '../her-app/lib.mjs';

const REPO = path.resolve(PROJECT, '../..');
const SDLAF_DIR = path.join(PROJECT, 'talismans-southpark-sdlaf');
const HUB = process.env.SOUTHPARK_HUB ? path.resolve(process.env.SOUTHPARK_HUB) : townHub();
const SDLAF = process.env.SOUTHPARK_SDLAF ? path.resolve(process.env.SOUTHPARK_SDLAF) : townModel();
// A folder with a copy of the ontology rulebook for an app to run on. The app copies the committed model beside it
// by itself; a model named by SOUTHPARK_SDLAF is put there first, so the app runs on that one.
function appFolder(name) {
  const dir = tempDir(name);
  const hubFile = path.join(dir, path.basename(HUB)), modelFile = path.join(dir, path.basename(SDLAF));
  fs.copyFileSync(HUB, hubFile);
  if (process.env.SOUTHPARK_SDLAF) fs.copyFileSync(SDLAF, modelFile);
  return { dir, hubFile, modelFile };
}

// Both rulebooks as temporary copies, each with its own generated TypeScript as the engine.
function world() {
  const dir = tempDir('southpark-two-');
  const copy = (file) => { const to = path.join(dir, path.basename(file)); fs.copyFileSync(file, to); return to; };
  const hub = new Workspace(copy(HUB)), sdlaf = new Workspace(copy(SDLAF));
  const explainer = createExplainer({ ws: hub });
  const hers = createEngines({ ws: hub, projectDir: PROJECT, repoRoot: REPO, databaseUrl: 'unused' }).get('typescript');
  const model = createEngines({ ws: sdlaf, projectDir: SDLAF_DIR, repoRoot: REPO, databaseUrl: 'unused', engineRows: () => hub.rows('Engines') }).get('typescript');
  const both = createSdlaf({ hub, sdlaf, explainer, syncCandidates });
  return { hub, sdlaf, explainer, hers, model, both };
}

// What her ontology says right now: its own engine's answer, as sets of fact keys.
async function hersNow({ hub, hers }) {
  const statements = await hers.read('Statements', ['StatementId', 'IsInEffect', 'IsConclusion']);
  const [graph] = await hers.read('Graphs', ['CountOfStatedFacts', 'CountOfConclusions', 'CountOfViolations', 'CountOfPendingConclusions']);
  return {
    inEffect: statements.filter((r) => r.IsInEffect === true).map((r) => r.StatementId).sort(),
    conclusions: statements.filter((r) => r.IsConclusion === true).map((r) => r.StatementId).sort(),
    contradictions: (await hers.read('DisjointChecks', ['DisjointCheckId'], { ViolationUnit: 1 })).map((r) => r.DisjointCheckId).sort(),
    counts: [graph.CountOfStatedFacts, graph.CountOfConclusions, graph.CountOfViolations],
    pending: Number(graph.CountOfPendingConclusions),
    cast: hub.rows('Things').filter((t) => t.Kind === 'individual').map((t) => `${t.ThingId}=${t.Label}`).sort(),
  };
}
// What the SDLAF model says right now: its own engine's answer, named as her facts.
async function modelNow({ sdlaf, model, both }) {
  both.level();
  const rows = await model.answers();
  const said = outcome(sdlaf, rows);
  const [r] = rows.Reasoning;
  return {
    inEffect: [...said.inEffect].sort(), conclusions: [...said.conclusions].sort(), contradictions: [...said.contradictions].sort(),
    counts: [Number(r.CountOfStatedFacts), Number(r.CountOfConclusions), Number(r.CountOfContradictions)],
    cast: stated(sdlaf).individuals.map((i) => `${i.id}=${i.label}`).sort(),
  };
}
// The two say the same whenever her ontology finishes. Its three rounds (tools/set-rounds.py) reach a line of four
// parents, and a random walk can state longer lines and loops; the town's three rounds reach further (its parent links
// need no round of their own). A walk therefore passes `mayBeIncomplete`: in a state her ontology did not finish, it
// must say so (Graphs.CountOfPendingConclusions), the facts, the cast and the contradictions are still the same, and
// every conclusion it reached, the town reached too. Every other test holds the two to exactly the same answer.
async function agree(w, when, { mayBeIncomplete = false } = {}) {
  const [hers, model] = [await hersNow(w), await modelNow(w)];
  if (mayBeIncomplete && hers.pending > 0) {
    for (const what of ['cast', 'inEffect', 'contradictions']) assert.deepEqual(model[what], hers[what], `${what} ${when}`);
    assert.deepEqual(hers.conclusions.filter((id) => !model.conclusions.includes(id)), [], `what her ontology concluded ${when}, and the town did not`);
    assert.deepEqual([model.counts[0], model.counts[2]], [hers.counts[0], hers.counts[2]], `stated facts and contradictions ${when}`);
    return { ...hers, incomplete: true };
  }
  for (const what of ['cast', 'inEffect', 'conclusions', 'contradictions', 'counts']) assert.deepEqual(model[what], hers[what], `${what} ${when}`);
  return hers;
}

// A repeatable source of choices (mulberry32).
function chooser(seed) {
  let a = seed >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (list) => list[Math.floor(next() * list.length)];
  return { next, pick, chance: (p) => next() < p };
}
const NAMES = ['Marvin', 'Randy', 'Sharon', 'Stan', 'Shelly', 'Kyle', 'South Park Elementary', 'Kenny', 'Butters', 'Wendy'];
const VALUES = { hasAge: ['8', '9', '10', '41'], hasGradeLevel: ['3', '4', '5'], hasRole: ['Student', 'Teacher', 'Geologist'] };

test('her original facts are the model\'s rows, and stating the model back changes nothing', async () => {
  const w = world();
  await w.explainer.runScenario(w.hers, 'reset-original');
  const now = await agree(w, 'as her page starts');
  assert.equal(now.counts[0], 10, 'her ten stated facts');
  assert.deepEqual((await state(w.hub, w.sdlaf, { explainer: w.explainer, engine: w.hers, syncCandidates })).wrote, 0);
  // Each of her ten facts has a home of its own in the model: nothing is carried word for word.
  assert.deepEqual(w.sdlaf.rows('OtherFacts'), []);
  assert.deepEqual(w.sdlaf.rows('Parenthoods').map((r) => r.ParenthoodId), ['Marvin|isParentOf|Randy', 'Randy|isParentOf|Stan', 'Randy|isParentOf|Shelly']);
  assert.equal(w.sdlaf.get('Individuals', 'Stan').Age, 10);
});

test('every rule, on its own and all together, concludes the same in both', async () => {
  const w = world();
  await w.explainer.runScenario(w.hers, 'reset-original');
  const rules = w.hub.rows('Rules').map((r) => r.RuleId);
  // Her five, and the two this rebuild added: a parent is an ancestor (three parents), and an ancestor of an ancestor
  // is an ancestor (alone it has nothing to start from).
  // Domain and range concludes Stan a Student (this rebuild's swap: her page concludes Person, which Stan is stated to
  // be, owner 2026-12-04) and South Park Elementary a School. Subclass alone concludes nothing: nobody is a Student
  // until the Domain and range rule says so, and Stan, the one Student then, is stated a Person.
  const expected = { inverse: 3, symmetric: 2, chain: 2, domain: 2, disjoint: 0, subproperty: 3, transitive: 0, subclass: 0 };
  assert.deepEqual(rules.slice().sort(), Object.keys(expected).sort(), 'the rules her ontology has');
  for (const rule of rules) {
    for (const r of rules) w.explainer.switchRule(r, r === rule);
    const now = await agree(w, `with only ${rule} on`);
    assert.equal(now.counts[1], expected[rule], `${rule} alone`);
  }
  for (const r of rules) w.explainer.switchRule(r, !w.hub.need('Rules', r).IsAddition);
  assert.deepEqual((await agree(w, 'with her five rules on')).counts, [10, 9, 0]);
  for (const r of rules) w.explainer.switchRule(r, true);
  // Three parents and Marvin's two grandchildren are ancestors too.
  assert.deepEqual((await agree(w, 'with every rule on')).counts, [10, 14, 0]);
  // A Student nobody said was a Person: Shelly attends the school, so the Domain and range rule makes her a Student,
  // and the Subclass rule a Person. Both rulebooks say so.
  await w.explainer.addFact(w.hers, { subject: 'Shelly', property: 'attends', object: 'South Park Elementary' });
  const shelly = await agree(w, 'after Shelly attends the school, with every rule on');
  assert.ok(shelly.conclusions.includes('Shelly|isA|Student') && shelly.conclusions.includes('Shelly|isA|Person'), 'Shelly is a Student, and so a Person');
  w.explainer.switchRule('subclass', false);
  const noSubclass = await agree(w, 'with the Subclass rule off');
  assert.ok(noSubclass.conclusions.includes('Shelly|isA|Student') && !noSubclass.conclusions.includes('Shelly|isA|Person'), 'a Student, and Person is not known');
});

// The two rules this rebuild added. A closure cannot be the Transitive RULE in the model (its workbook cannot close
// over a computed column, and the rule's edges are computed), so, like her ontology, it applies the rule in rounds over
// candidate rows: this is where the two are held to each other on it, with what the answer must be worked out here a
// third way. (The model's own closure, the family tree as recorded, asks no rule and is no pattern's.)
// Her ontology's three rounds reach a line of three parents when its last link is stated from the child's end (the
// Inverse rule takes a round, the Subproperty rule another, and two Transitive rounds join the line); the town's three
// reach eight links. rounds.test.mjs holds what her ontology does past its reach: it says a conclusion is missing.
test('a line of three parents: Subproperty, Transitive and Inverse in every combination, and ancestors stated outright', async () => {
  const w = world();
  await w.explainer.runScenario(w.hers, 'reset-original');
  // Marvin > Randy > Stan is hers. Stan > Kenny makes it a line of three parents; that link is stated from the
  // child's end, so it is a parent link only while the Inverse rule is on.
  await w.explainer.addFact(w.hers, { subject: 'Kenny', property: 'isChildOf', object: 'Stan' });
  const parents = [['Marvin', 'Randy'], ['Randy', 'Stan'], ['Randy', 'Shelly']];
  const fromChild = [['Stan', 'Kenny']];
  // What follows, worked out here: the parent links that hold, and with the Transitive rule everything they lead to.
  const mustBe = ({ inverse, subproperty, transitive }, stated = []) => {
    const base = [...stated, ...(subproperty ? [...parents, ...(inverse ? fromChild : [])] : [])];
    const reach = new Map();
    for (const [a, b] of base) reach.set(a, new Set([...(reach.get(a) || []), b]));
    if (transitive) {
      for (let grew = true; grew;) {
        grew = false;
        for (const [a, below] of reach) for (const b of [...below]) for (const c of reach.get(b) || []) if (c !== a && !below.has(c)) { below.add(c); grew = true; }
      }
    }
    const said = new Set(stated.map(([a, b]) => `${a}|isAncestorOf|${b}`));
    return [...reach].flatMap(([a, below]) => [...below].map((b) => `${a}|isAncestorOf|${b}`)).filter((id) => !said.has(id)).sort();
  };
  const ancestors = (now) => now.conclusions.filter((id) => id.includes('|isAncestorOf|'));
  for (const inverse of [false, true]) for (const subproperty of [false, true]) for (const transitive of [false, true]) {
    for (const [rule, on] of Object.entries({ inverse, subproperty, transitive })) w.explainer.switchRule(rule, on);
    const now = await agree(w, `with inverse ${inverse}, subproperty ${subproperty}, transitive ${transitive}`);
    assert.deepEqual(ancestors(now), mustBe({ inverse, subproperty, transitive }), `the ancestors with inverse ${inverse}, subproperty ${subproperty}, transitive ${transitive}`);
  }
  // Everything on: six pairs along the line of four, and Shelly under Randy and Marvin.
  const all = ancestors(await agree(w, 'with the three rules on'));
  assert.equal(all.length, 8);
  assert.ok(all.includes('Marvin|isAncestorOf|Kenny'), 'the far end of the line, three parents away');
  const P = patterns(w.sdlaf);
  for (const pending of P.of('pending')) {
    const [row] = await w.model.read(pending.TableName, [pending.ObjectField]);
    assert.equal(Number(row[pending.ObjectField]), 0, 'the model says nothing is left to conclude');
  }
  // Both tell the conclusions apart by rule the same way: a parent (Subproperty) or an ancestor of an ancestor (Transitive).
  const rows = await w.model.answers();
  const byRule = Object.fromEntries(P.of('conclusion').filter((x) => x.Property === 'isAncestorOf').map((x) => [x.Rule, rows[x.TableName].filter((r) => r[x.FlagField] === true).length]));
  assert.deepEqual(byRule, { subproperty: 4, transitive: 4 });

  // An ancestor stated outright, from the model's side: it is her fact, and the Transitive rule reads it.
  const home = P.of('link').find((x) => x.Property === 'isAncestorOf');
  const flag = (a, b, on) => ({ op: 'patch', table: home.TableName, key: `${a}|isAncestorOf|${b}`, values: { [home.FlagField]: on } });
  await w.both.edit(w.hers, [flag('Kyle', 'Randy', true)]);
  let now = await agree(w, 'after the model stated that Kyle is an ancestor of Randy');
  assert.ok(now.inEffect.includes('Kyle|isAncestorOf|Randy'), 'her ontology states it');
  assert.equal(w.hub.need('Statements', 'Kyle|isAncestorOf|Randy').IsStated, true);
  assert.deepEqual(ancestors(now), mustBe({ inverse: true, subproperty: true, transitive: true }, [['Kyle', 'Randy']]));
  assert.ok(ancestors(now).includes('Kyle|isAncestorOf|Kenny'), 'and Kyle is an ancestor of the line below Randy, to its end');
  // And one from her side (the ontology form can state it; her own form does not offer the property).
  const next = await w.explainer.nextNumbers(w.hers);
  w.explainer.stateFact(next, 'Sharon', w.hub.need('Properties', 'isAncestorOf'), 'Shelly', null);
  now = await agree(w, 'after her ontology stated that Sharon is an ancestor of Shelly');
  assert.equal(w.both.level().get(home.TableName, 'Sharon|isAncestorOf|Shelly')[home.FlagField], true, 'the model has it as a stated ancestry');
  assert.deepEqual(ancestors(now), mustBe({ inverse: true, subproperty: true, transitive: true }, [['Kyle', 'Randy'], ['Sharon', 'Shelly']]));
  assert.deepEqual(w.sdlaf.rows('OtherFacts'), [], 'nothing is carried word for word: a stated ancestor has a home');
  assert.equal((await state(w.hub, w.sdlaf, { explainer: w.explainer, engine: w.hers, syncCandidates })).wrote, 0, 'stating the model back changes nothing');
  // With only the Transitive rule, the stated ancestors are all it has: nothing follows from two that do not meet.
  w.explainer.switchRule('subproperty', false);
  now = await agree(w, 'with the Subproperty rule off');
  assert.deepEqual(ancestors(now), []);
  // Taken back from the model's side, it is taken back in her ontology.
  w.explainer.switchRule('subproperty', true);
  await w.both.edit(w.hers, [flag('Kyle', 'Randy', false), flag('Sharon', 'Shelly', false)]);
  now = await agree(w, 'after both were taken back');
  assert.equal(w.hub.need('Statements', 'Kyle|isAncestorOf|Randy').IsStated, false);
  assert.equal(ancestors(now).length, 8);
});

test('her own clicks, in any order: the model follows every one', async () => {
  const w = world();
  await w.explainer.runScenario(w.hers, 'reset-original');
  const c = chooser(20261128);
  const properties = w.hub.rows('Properties').filter((p) => p.IsUserAddable);
  let most = 0, unfinished = 0;
  for (let step = 1; step <= 140; step++) {
    const roll = c.next();
    let did;
    if (roll < 0.45) {
      const p = c.pick(properties);
      const fact = { subject: c.pick(NAMES), property: p.PropertyId, object: p.PropertyKind === 'datatype' ? c.pick(VALUES[p.PropertyId]) : c.pick(NAMES) };
      await w.explainer.addFact(w.hers, fact); did = `add ${Object.values(fact).join(' ')}`;
    } else if (roll < 0.75) {
      const listed = w.hub.rows('Statements').filter((r) => r.IsListed);
      const row = c.pick(listed);
      await w.explainer.switchFact(w.hers, row.StatementId, !row.IsStated); did = `switch ${row.StatementId} ${row.IsStated ? 'on' : 'off'}`;
    } else if (roll < 0.92) {
      const rule = c.pick(w.hub.rows('Rules'));
      w.explainer.switchRule(rule.RuleId, !rule.IsEnabled); did = `rule ${rule.RuleId}`;
    } else if (roll < 0.96) {
      // An ancestor stated outright, as the ontology form states it (her own form does not offer the property).
      const cast = w.hub.rows('Things').filter((t) => t.Kind === 'individual').map((t) => t.ThingId);
      const [a, b] = [c.pick(cast), c.pick(cast)];
      if (a === b) continue;
      w.explainer.stateFact(await w.explainer.nextNumbers(w.hers), a, w.hub.need('Properties', 'isAncestorOf'), b, null); did = `state ${a} isAncestorOf ${b}`;
    } else {
      const id = c.pick(['stan-grade-five', 'stan-leaves-school', 'all']);
      await w.explainer.runScenario(w.hers, id); did = `scenario ${id}`;
    }
    const now = await agree(w, `after step ${step} (${did})`, { mayBeIncomplete: true });
    if (now.incomplete) unfinished++;
    most = Math.max(most, now.counts[1]);
    // The model's rows, stated back, are exactly what the ontology already says.
    if (step % 10 === 0) assert.equal((await state(w.hub, w.sdlaf, { explainer: w.explainer, engine: w.hers, syncCandidates })).wrote, 0, `stating back after step ${step}`);
  }
  assert.ok(most >= 12, `the walk reached states with many conclusions (most: ${most})`);
  assert.ok(unfinished < 70, `most states are ones her ontology finishes, held to exactly the same answer (${unfinished} of 140 were not)`);
});

test('a modeller\'s edits, in any order: her ontology follows every one', async () => {
  const w = world();
  await w.explainer.runScenario(w.hers, 'reset-original');
  const c = chooser(7);
  const edit = (edits) => w.both.edit(w.hers, edits);
  const people = () => w.both.level().rows('Individuals').map((r) => r.IndividualId);
  const P = patterns(w.sdlaf);
  const links = P.of('link');
  for (let step = 1; step <= 90; step++) {
    const roll = c.next();
    let did;
    if (roll < 0.12) {
      const id = c.pick(people()), age = c.pick([null, 7, 9, 10, 42]);
      await edit([{ op: 'patch', table: 'Individuals', key: id, values: { Age: age } }]); did = `${id}.Age = ${age}`;
    } else if (roll < 0.22) {
      const id = c.pick(people()), field = c.pick(['IsAssertedPerson', 'IsAssertedSchool']);
      const on = !w.sdlaf.get('Individuals', id)[field];
      await edit([{ op: 'patch', table: 'Individuals', key: id, values: { [field]: on } }]); did = `${id}.${field} = ${on}`;
    } else if (roll < 0.55) {
      const p = c.pick(links), [a, b] = [c.pick(people()), c.pick(people())];
      if (a === b) continue;
      const values = { [p.SubjectField]: a, [p.ObjectField]: b };
      const t = w.sdlaf.tables[p.TableName];
      const there = w.sdlaf.rows(p.TableName).find((r) => r[p.SubjectField] === a && r[p.ObjectField] === b);
      if (there && p.FlagField) await edit([{ op: 'patch', table: p.TableName, key: there[t.key], values: { [p.FlagField]: !there[p.FlagField] } }]);
      else if (there) await edit([{ op: 'remove', table: p.TableName, key: there[t.key] }]);
      else await edit([{ op: 'insert', table: p.TableName, values: { [t.key]: `new-${step}`, Reasoning: 'south-park', ...values, ...(p.FlagField ? { [p.FlagField]: true } : {}) } }]);
      did = `${p.Property} ${a} ${b}`;
    } else if (roll < 0.7) {
      const p = c.pick(P.of('record')), id = c.pick(people());
      const t = w.sdlaf.tables[p.TableName];
      const value = p.Property === 'hasRole' ? c.pick(VALUES.hasRole) : Number(c.pick(VALUES.hasGradeLevel));
      const seq = Math.max(0, ...P.of('record').flatMap((x) => w.sdlaf.rows(x.TableName).map((r) => r[x.SeqField]))) + 1;
      await edit([{ op: 'insert', table: p.TableName, values: { [t.key]: `new-${step}`, Reasoning: 'south-park', [p.SubjectField]: id, [p.ObjectField]: value, [p.SeqField]: seq, [p.FlagField]: true } }]);
      did = `${id} ${p.Property} ${value}`;
      assert.ok((await hersNow(w)).inEffect.includes(`${id}|${p.Property}|${value}`), `${did} is in effect in her ontology`);
    } else if (roll < 0.8) {
      const p = c.pick(P.of('record'));
      const rows = w.sdlaf.rows(p.TableName);
      if (!rows.length) continue;
      const row = c.pick(rows);
      await edit([{ op: 'remove', table: p.TableName, key: row[w.sdlaf.tables[p.TableName].key] }]); did = `remove ${row[w.sdlaf.tables[p.TableName].key]}`;
    } else if (roll < 0.95) {
      const field = c.pick(P.of('switch')).ObjectField;
      const on = !w.sdlaf.rows('Reasoning')[0][field];
      await edit([{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { [field]: on } }]); did = `${field} = ${on}`;
    } else {
      const id = `Resident${step}`;
      await edit([{ op: 'insert', table: 'Individuals', values: { IndividualId: id, Label: `Resident ${step}`, SortOrder: 100 + step, Reasoning: 'south-park', IsAssertedPerson: true, IsAssertedSchool: false } }]);
      did = `new individual ${id}`;
    }
    await agree(w, `after step ${step} (${did})`, { mayBeIncomplete: true });
  }
});

test('what the model has no place for is carried word for word, and still counted', async () => {
  const w = world();
  await w.explainer.runScenario(w.hers, 'reset-original');
  await w.explainer.addFact(w.hers, { subject: 'Stan', property: 'hasAge', object: '11' });   // a second age: both are in effect in her ontology
  await agree(w, 'with two ages');
  assert.equal(w.sdlaf.get('Individuals', 'Stan').Age, 11, 'the column holds the latest');
  assert.deepEqual(w.sdlaf.rows('OtherFacts').map((r) => r.OtherFactId), ['Stan|hasAge|10']);
  // A property nobody has modelled: her ontology takes it, the model carries it.
  w.hub.insert('Properties', { PropertyId: 'enjoys', Label: 'enjoys', PropertyKind: 'datatype', Datatype: 'xsd:string', IsUserAddable: true, HasOneCurrentValue: false, IsSymmetric: false, SortOrder: 11, InputName: 'pastime' });
  await w.explainer.addFact(w.hers, { subject: 'Kyle', property: 'enjoys', object: 'baseball' });
  await agree(w, 'with a property the model does not know');
  assert.ok(w.sdlaf.get('OtherFacts', 'Kyle|enjoys|baseball'));
  // Changing the column says the age is that one: the earlier ages stay stated only while the model carries them.
  await w.both.edit(w.hers, [{ op: 'patch', table: 'Individuals', key: 'Stan', values: { Age: 12 } }, { op: 'remove', table: 'OtherFacts', key: 'Stan|hasAge|10' }]);
  const now = await agree(w, 'after the model set one age');
  assert.deepEqual(now.inEffect.filter((id) => id.startsWith('Stan|hasAge|')), ['Stan|hasAge|12']);
});

test('the model refuses what her ontology cannot say', async () => {
  const w = world();
  w.both.level();
  await assert.rejects(() => w.both.edit(w.hers, [{ op: 'insert', table: 'OtherFacts', values: { OtherFactId: 'x', Reasoning: 'south-park', Subject: 'Stan', Property: 'ownsDog', ObjectText: 'Sparky', StatedSeq: 99 } }]),
    /The ontology has no property ownsDog/);
  await assert.rejects(() => w.both.edit(w.hers, [{ op: 'patch', table: 'Individuals', key: 'Stan', values: { IsPerson: true } }]), /IsPerson is computed/);
});

test('the SDLAF rulebook file holds her facts as the ontology rulebook file states them', () => {
  const hub = new Workspace(HUB), sdlaf = new Workspace(SDLAF);
  const rows = project(hub, sdlaf);
  for (const name of Object.keys(sdlaf.tables)) assert.deepEqual(sdlaf.rows(name), rows[name], `${name}: run node talismans-southpark-sdlaf/tools/ontology-to-sdlaf.mjs`);
});

// ---------------------------------------------------------------------------
// The running app: three views of one town
// ---------------------------------------------------------------------------
test('a change made in any view of the app shows in the others, Save keeps it as one version, and Make v1 writes both rulebooks', async () => {
  const { hubFile, modelFile } = appFolder('southpark-views-');
  // The model's own database is never opened here: every request names the TypeScript engine.
  const app = await startApp({ port: 43299, engine: 'typescript', env: { RULEBOOK_PATH: hubFile, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  const world = (town) => town.tables.Reasoning.rows[0];
  const keys = (town, table) => town.tables[table].rows.map((r) => r[town.tables[table].key]);
  try {
    // Her page as it opens (her Reset button): her ten facts and every rule off, which is what the counts below are of. The tests' own town
    // opens with every rule on and twelve facts more.
    await herOpening(app.api);
    let town = await app.api('GET', '/api/sdlaf');
    assert.equal(world(town).Summary, '10 stated facts, 0 conclusions, 0 contradictions');
    assert.ok(fs.existsSync(modelFile), 'the model has a copy of its own beside the copy of the ontology');

    // Her page: a rule is ticked and a fact is added, with a name the rulebook has never seen.
    await app.api('POST', '/api/rules/inverse/switch', { on: true });
    await app.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    town = await app.api('GET', '/api/sdlaf');
    assert.equal(world(town).InverseIsOn, true);
    assert.ok(keys(town, 'Individuals').includes('Kenny'));
    assert.ok(keys(town, 'Friendships').includes('Kenny|isFriendOf|Stan'));
    assert.deepEqual(town.conclusions, ['Randy|isChildOf|Marvin', 'Shelly|isChildOf|Randy', 'Stan|isChildOf|Randy']);
    assert.equal(world(town).Summary, '11 stated facts, 3 conclusions, 0 contradictions');

    // The town: Kenny gets an age and a parent, and the chain rule is switched on.
    const edited = await app.api('POST', '/api/sdlaf/edit', { edits: [
      { op: 'patch', table: 'Individuals', key: 'Kenny', values: { Age: 9 } },
      { op: 'insert', table: 'Parenthoods', values: { ParenthoodId: 'new', Reasoning: 'south-park', Parent: 'Shelly', Child: 'Kenny', IsStatedAsParentOf: true, IsStatedAsChildOf: false } },
      { op: 'patch', table: 'Reasoning', key: 'south-park', values: { ChainIsOn: true } },
    ] });
    assert.ok(keys(edited.view, 'Parenthoods').includes('Shelly|isParentOf|Kenny'), 'the new row takes the key her ontology gives the fact');
    assert.equal(edited.view.tables.Individuals.rows.find((r) => r.IndividualId === 'Randy').GrandchildCount, 1);

    // Her page again: the same facts, her way.
    const page = await app.api('GET', '/api/page');
    const listed = page.facts.filter((f) => f.is_in_effect).map((f) => f.statement_id);
    for (const id of ['Kenny|hasAge|9', 'Shelly|isParentOf|Kenny', 'Kenny|isFriendOf|Stan']) assert.ok(listed.includes(id), `${id} is in her fact list`);
    assert.ok(page.rules.find((r) => r.rule_id === 'chain').is_enabled);
    assert.ok(page.edges.some((e) => e.statement_id === 'Randy|isGrandparentOf|Kenny' && e.is_conclusion), 'her graph draws the grandparent the chain rule concludes');
    assert.equal(page.graph.count_of_conclusions, edited.view.tables.Reasoning.rows[0].CountOfConclusions);
    // And the ontology's own tables.
    const statements = await app.api('GET', '/api/town-admin/tables/Statements');
    assert.equal(statements.rows.find((r) => r.StatementId === 'Kenny|hasAge|9').IsStated, true);

    // The two rules this rebuild added, switched on in the town: her page has them ticked (apart from her five), and
    // draws the ancestors they conclude.
    const added = await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { SubpropertyIsOn: true, TransitiveIsOn: true } }] });
    assert.ok(added.view.conclusions.includes('Marvin|isAncestorOf|Kenny'), 'Marvin > Randy > Shelly > Kenny: the town concludes the ancestor three parents away');
    const withAncestors = await app.api('GET', '/api/page');
    assert.deepEqual(withAncestors.addedRules.map((r) => [r.rule_id, r.is_enabled]), [['subproperty', true], ['transitive', true], ['subclass', false]]);
    assert.ok(withAncestors.edges.some((e) => e.statement_id === 'Marvin|isAncestorOf|Kenny' && e.is_conclusion), 'and so does her graph');
    assert.equal(withAncestors.graph.count_of_conclusions, added.view.tables.Reasoning.rows[0].CountOfConclusions);

    // An edit her ontology cannot take changes nothing anywhere.
    await assert.rejects(() => app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Individuals', key: 'Kenny', values: { Age: 10 } },
      { op: 'insert', table: 'OtherFacts', values: { OtherFactId: 'x', Reasoning: 'south-park', Subject: 'Kenny', Property: 'ownsDog', ObjectText: 'Sparky', StatedSeq: 99 } }] }), /no property ownsDog/);
    assert.equal((await app.api('GET', '/api/sdlaf')).tables.Individuals.rows.find((r) => r.IndividualId === 'Kenny').Age, 9);

    // Save: one town, one version of both (in the app's database); Make v1 writes it into the two files, and they say the same.
    const before = (await app.api('GET', '/api/town-admin/changes'));
    assert.ok(before.changes.total > 0 && before.model.changes > 0);
    const saved = await app.api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.ok(saved.rows > 0 && saved.model.rows > 0, saved.message);
    assert.equal(saved.model.version, saved.version, 'the model is the same version as the rulebook');
    const after = await app.api('GET', '/api/town-admin/changes');
    assert.deepEqual([after.changes.total, after.model.changes], [0, 0]);
    await app.api('POST', `/api/versions/${saved.version}/make-first`);
    for (const tool of ['ontology-to-sdlaf.mjs', 'sdlaf-to-ontology.mjs']) {
      const run = spawnSync(process.execPath, [path.join(SDLAF_DIR, 'tools', tool), '--ontology', hubFile, '--sdlaf', modelFile, '--check'], { encoding: 'utf8' });
      assert.equal(run.status, 0, `${tool} --check: ${run.stdout}${run.stderr}`);
    }
    assert.ok(JSON.parse(fs.readFileSync(modelFile, 'utf8')).Individuals.data.some((r) => r.IndividualId === 'Kenny' && r.Age === 9));
  } finally {
    app.stop();
  }
});

// The model's own database for these tests, loaded the way its build loads the project's
// (never the project's own: a running app keeps that one level with its live rows).
const MODEL_TEST_DB = 'erb_talismans_southpark_sdlaf_test';
const MODEL_TEST_DATABASE_URL = `postgresql://postgres@localhost:5432/${MODEL_TEST_DB}`;
function ensureModelTestDatabase() {
  const exists = execFileSync('psql', ['-X', '-At', '-d', 'postgres', '-c', `select 1 from pg_database where datname = '${MODEL_TEST_DB}'`], { encoding: 'utf8' }).trim() === '1';
  if (exists) execFileSync('psql', ['-X', '-q', '-d', 'postgres', '-c', `drop database ${MODEL_TEST_DB}`]);
  execFileSync('psql', ['-X', '-q', '-d', 'postgres', '-c', `create database ${MODEL_TEST_DB}`]);
  execFileSync('bash', [path.join(SDLAF_DIR, 'postgres-bootstrap', 'reset-rulebook-db.sh'), MODEL_TEST_DATABASE_URL], { cwd: SDLAF_DIR, stdio: 'ignore' });
}

// The model on its own database, as the app reads it. (The model keeps a closure of the parenthood rows, the family
// tree as recorded, which is how the app's Postgres engine learned that a closure is a view of its own and no column,
// 2026-11-28. Its descendant and ancestor counts are what the Subproperty and Transitive rules conclude, in rounds, as
// in her ontology: a closure's edges would have to be the parenthoods that hold, which is computed.)
test('the model on Postgres: the app reads it, and its engines agree on every value, the two added rules and a line of three parents included', async () => {
  ensureModelTestDatabase();
  const { hubFile } = appFolder('southpark-model-pg-');
  const app = await startApp({ port: 43299, engine: 'postgres', env: { RULEBOOK_PATH: hubFile, SDLAF_DATABASE_URL: MODEL_TEST_DATABASE_URL } });
  const parenthood = (parent, child, fromParent = true) => ({ op: 'insert', table: 'Parenthoods', values: { ParenthoodId: `new-${parent}-${child}`, Reasoning: 'south-park', Parent: parent, Child: child, IsStatedAsParentOf: fromParent, IsStatedAsChildOf: !fromParent } });
  try {
    await herOpening(app.api);   // her ten facts and every rule off: what the counts below are of (the tests' town opens with every rule on)
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { InverseIsOn: true, SymmetricIsOn: true, ChainIsOn: true, DomainRangeIsOn: true, DisjointIsOn: true } },
      { op: 'insert', table: 'Marriages', values: { MarriageId: 'new', Reasoning: 'south-park', PartnerA: 'Stan', PartnerB: 'Randy' } }] });
    let town = await app.api('GET', '/api/sdlaf');
    assert.equal(town.engine, 'postgres');
    assert.equal(town.tables.Reasoning.rows[0].Summary, '11 stated facts, 10 conclusions, 1 contradictions');
    assert.deepEqual(town.contradictions, ['Randy|isParentOf|Stan~isSpouseOf']);
    let marvin = town.tables.Individuals.rows.find((r) => r.IndividualId === 'Marvin');
    assert.deepEqual([marvin.DescendantCount, marvin.GrandchildCount, marvin.Age], [0, 2, null], 'no descendants until the two added rules are on, and a blank age stays blank');

    // The two added rules, and one more parent: Marvin > Randy > Stan > Kyle, the last link stated from the child's end
    // (as far as her ontology's three rounds reach with it).
    const edited = await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { SubpropertyIsOn: true, TransitiveIsOn: true } },
      parenthood('Stan', 'Kyle', false)] });
    town = edited.view;
    marvin = town.tables.Individuals.rows.find((r) => r.IndividualId === 'Marvin');
    assert.equal(marvin.DescendantCount, 4, 'everybody down the line, and Shelly');
    assert.equal(town.tables.Individuals.rows.find((r) => r.IndividualId === 'Kyle').AncestorCount, 3);
    assert.ok(town.conclusions.includes('Marvin|isAncestorOf|Kyle'));
    assert.equal(town.tables.Reasoning.rows[0].IsComplete, true);
    // Her ontology, on its own engine, concludes the same number.
    assert.equal((await app.api('GET', '/api/page')).graph.count_of_conclusions, town.tables.Reasoning.rows[0].CountOfConclusions);

    const compared = await app.api('POST', '/api/sdlaf/conformance');
    const ids = compared.engines.map((e) => e.id);
    assert.ok(ids.includes('postgres') && ids.includes('typescript'), `compared ${ids.join(', ')}`);
    assert.ok(compared.cells > 5000, `${compared.cells} values compared`);
    assert.equal(compared.missingRowCount, 0);
    // All three agree on every value.
    assert.ok(ids.includes('owl'), `compared ${ids.join(', ')}; skipped ${JSON.stringify(compared.skipped)}`);
    assert.deepEqual(compared.differing, []);
  } finally {
    app.stop();
  }
});

// ---------------------------------------------------------------------------
// The model in Excel and back, through the catalog's own tools
// ---------------------------------------------------------------------------
// One text of the workbook changed where it is stored (its shared strings), as a person typing over a cell does.
const EDIT_ONE_TEXT = `
import sys, zipfile
src, dst, old, new = sys.argv[1:5]
zin = zipfile.ZipFile(src)
hits = 0
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
    for info in zin.infolist():
        data = zin.read(info.filename)
        if info.filename == 'xl/sharedStrings.xml':
            text = data.decode('utf-8')
            hits = text.count('>' + old + '<')
            data = text.replace('>' + old + '<', '>' + new + '<').encode('utf-8')
        zout.writestr(info, data)
if hits != 1:
    sys.exit(f'expected the text once in the workbook, found it {hits} times')
`;
async function job(base, kind, body) {
  const answer = await fetch(`${base}/api/town-admin/jobs/${kind}`, { method: 'POST', ...(body ? { body, headers: { 'X-ERB-Backend': 'typescript' } } : { headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' } }) });
  const started = await answer.json();
  assert.equal(answer.status, 200, started.error);
  for (;;) {
    const now = await (await fetch(`${base}/api/town-admin/jobs/${kind}`)).json();
    if (!now.running) return now;
    await new Promise((r) => setTimeout(r, 250));
  }
}

test('the model goes to Excel and comes back: a cell changed there is a fact changed on her page', async () => {
  const { dir, hubFile } = appFolder('southpark-model-xlsx-');
  const port = 43299, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubFile, XLSX_IMPORT_TIMEOUT_MS: '90000', SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    const statedBefore = (await app.api('GET', '/api/page')).graph.count_of_stated_facts;
    // A fact whose words are nowhere else in the workbook, so that typing over it changes one cell.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'hasRole', object: 'Goalkeeper' });
    const exported = await job(base, 'model-export');
    assert.equal(exported.ok, true, exported.error);
    const download = await fetch(`${base}/api/town-admin/jobs/model-export/download`);
    assert.equal(download.status, 200, 'the finished export downloads');
    const original = path.join(dir, 'model.xlsx'), edited = path.join(dir, 'edited.xlsx');
    fs.writeFileSync(original, Buffer.from(await download.arrayBuffer()));
    // Kyle's role, typed over in the workbook's RoleRecords sheet.
    const typed = spawnSync('python3', ['-c', EDIT_ONE_TEXT, original, edited, 'Goalkeeper', 'Striker'], { encoding: 'utf8' });
    assert.equal(typed.status, 0, typed.stderr);
    const bytes = (file) => { const b = fs.readFileSync(file); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
    const rolesOnHerPage = async () => (await app.api('GET', '/api/page')).facts.filter((f) => f.property === 'hasRole' && f.is_in_effect).map((f) => f.statement_id).sort();

    const imported = await job(base, 'model-import', bytes(edited));
    assert.equal(imported.ok, true, imported.error);
    assert.deepEqual(imported.result.schemaDiffers, []);
    assert.ok(imported.result.wrote > 0);
    const town = await app.api('GET', '/api/sdlaf');
    assert.equal(town.tables.Individuals.rows.find((r) => r.IndividualId === 'Kyle').Role, 'Striker');
    assert.deepEqual(await rolesOnHerPage(), ['Kyle|hasRole|Striker', 'Stan|hasRole|Student'], 'her page states the role the workbook gave');
    assert.equal((await app.api('GET', '/api/page')).graph.count_of_stated_facts, statedBefore + 1, 'one fact more than the town had: the role, whichever it now is');

    // The workbook as it was exported puts the first role back; read a second time it changes nothing.
    const back = await job(base, 'model-import', bytes(original));
    assert.equal(back.ok, true, back.error);
    assert.deepEqual(await rolesOnHerPage(), ['Kyle|hasRole|Goalkeeper', 'Stan|hasRole|Student']);
    const same = await job(base, 'model-import', bytes(original));
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.wrote, 0);

    // A workbook that breaks the model's own contract is refused whole, and says where.
    const broken = path.join(dir, 'broken.xlsx');
    assert.equal(spawnSync('python3', ['-c', EDIT_ONE_TEXT, original, broken, 'IsStatedAsParentOf', 'NoSuchField'], { encoding: 'utf8' }).status, 0);
    const refused = await job(base, 'model-import', bytes(broken));
    assert.equal(refused.ok, false);
    assert.match(refused.error, /FactPatterns isParentOf names Parenthoods\.NoSuchField/);
    assert.deepEqual(await rolesOnHerPage(), ['Kyle|hasRole|Goalkeeper', 'Stan|hasRole|Student'], 'nothing changed');
  } finally {
    app.stop();
  }
});
