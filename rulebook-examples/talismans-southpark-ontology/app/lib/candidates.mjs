// Candidate rows. A formula can decide whether a fact holds, but only for a fact
// that is a row. So every fact a rule could conclude over the cast is a row of
// Statements, every way a rule could conclude it is a row of Firings, and every
// pair the disjoint rule watches is a row of DisjointChecks. This module is the
// ONE place those rows come from: the rulebook file's own candidates are what it
// produces for the seed cast (testing/app/app.test.mjs proves it), and the
// app calls it whenever a thing, a property, its wiring or a literal value is
// added or removed.
//
// It reads only stored rows (Things and their SubClassOf, Properties, PropertyAxioms, FiringKinds,
// Graphs, Statements) and decides nothing about which facts hold: a rule
// application is a row whether or not its premises hold, and the rulebook's
// formulas say in which round it fires.

// A fact's key is what it says: its subject, its property and its object (a thing, or else a value). The admin's
// new row shows the key made from those parts, and a row sent with no key is given it (keyFor).
export const KEY_PARTS = { Statements: { parts: [['Subject'], ['Property'], ['ObjectThing', 'ObjectValue']], separator: '|' } };
const statementId = (s, p, o) => [s, p, o].join(KEY_PARTS.Statements.separator);
// How the admin's new row of a table starts: a fact typed in there is one somebody is stating, so it is listed and
// stated unless its boxes are cleared (unlisted and switched off it is in no list, and looked as if it was not added).
export const NEW_ROW = { Statements: { IsListed: true, IsStated: true } };
// A changed row that the reader did not make: a candidate the rules read (a rule application, a disjointness check),
// or a candidate fact added or taken away with a thing, a property or an axiom. Undo and Redo describe a change by
// the rows that are not these.
export const DERIVED_TABLES = new Set(['Firings', 'DisjointChecks']);
export const isDerivedEntry = (e) => DERIVED_TABLES.has(e.table)
  || (e.table === 'Statements' && (e.before === null || e.after === null) && !(e.before ?? e.after).IsStated && !(e.before ?? e.after).IsListed);
// The key of a row of a table whose key is made from its parts; null when a part is still blank.
export function keyFor(table, values) {
  const made = KEY_PARTS[table];
  if (!made) return null;
  const said = made.parts.map((names) => names.map((n) => values[n]).find((v) => v != null && String(v) !== ''));
  return said.some((v) => v === undefined) ? null : said.join(made.separator);
}

export function expectedCandidates(ws) {
  const things = ws.rows('Things');
  const individuals = things.filter((t) => t.Kind === 'individual').map((t) => t.ThingId);
  const classes = things.filter((t) => t.Kind === 'class').map((t) => t.ThingId);
  const thingIds = new Set(things.map((t) => t.ThingId));
  const properties = ws.rows('Properties');
  const prop = new Map(properties.map((p) => [p.PropertyId, p]));
  const kinds = new Map(ws.rows('FiringKinds').map((k) => [k.FiringKindId, k]));
  const graph = ws.rows('Graphs')[0].GraphId;
  const typeProperties = properties.filter((p) => p.PropertyKind === 'type');
  if (typeProperties.length !== 1) throw new Error(`Expected exactly one property of kind 'type' (class membership), found ${typeProperties.length}`);
  const isA = typeProperties[0].PropertyId;
  const axioms = ws.rows('PropertyAxioms').filter((a) => prop.has(a.Property) && prop.has(a.First) && (a.Second == null || prop.has(a.Second)));
  const axiomsOf = (kind) => axioms.filter((a) => a.Kind === kind);

  // --- Statements: structural candidates, plus every stored fact whose parts still exist.
  const statements = new Map();
  const add = (s, p, o, value) => {
    const id = statementId(s, p, o ?? value);
    if (!statements.has(id)) statements.set(id, { StatementId: id, Graph: graph, Subject: s, Property: p, ObjectThing: o ?? null, ObjectValue: o == null ? value : null });
  };
  for (const p of properties.filter((x) => x.PropertyKind === 'object')) {
    for (const s of individuals) for (const o of individuals) if (s !== o) add(s, p.PropertyId, o);
  }
  for (const s of individuals) for (const c of classes) add(s, isA, c);
  for (const row of ws.rows('Statements')) {
    // A literal fact, or a fact a reader stated outside the structural set (say, about a class).
    const alive = prop.has(row.Property) && thingIds.has(row.Subject) && (row.ObjectThing == null || thingIds.has(row.ObjectThing));
    if (alive) add(row.Subject, row.Property, row.ObjectThing, row.ObjectValue);
  }

  // --- Firings: every way the Properties wiring lets a rule conclude a candidate.
  const firings = new Map();
  const fire = (kind, target, first, second) => {
    if (!statements.has(target) || !statements.has(first) || (second && !statements.has(second))) return;
    const k = kinds.get(kind);
    if (!k) throw new Error(`FiringKinds has no row ${kind}`);
    const id = second ? `${kind}:${first}+${second}>${target}` : `${kind}:${first}>${target}`;
    firings.set(id, { FiringId: id, Kind: kind, Rule: k.Rule, Target: target, First: first, Second: second ?? null });
  };
  // An axiom that reads one fact of a property and concludes one of another: the inverse (the same pair, turned
  // round) and the subproperty (the same pair, of the broader property).
  const others = (kind) => {
    const map = new Map();
    for (const a of axiomsOf(kind)) (map.get(a.Property) || map.set(a.Property, []).get(a.Property)).push(a.First);
    return map;
  };
  const inverseOf = others('inverse'), broaderOf = others('subproperty');
  // A class's broader class (Things.SubClassOf): the subclass rule reads "x is a C" and concludes "x is a D".
  const broaderClass = new Map(things.filter((t) => t.Kind === 'class' && t.SubClassOf && thingIds.has(t.SubClassOf)).map((t) => [t.ThingId, t.SubClassOf]));
  for (const r of statements.values()) {
    const p = prop.get(r.Property);
    const s = r.Subject, o = r.ObjectThing;
    if (o) for (const inverse of inverseOf.get(p.PropertyId) || []) fire('inverse', statementId(o, inverse, s), r.StatementId);
    if (p.IsSymmetric && o) fire('symmetric', statementId(o, p.PropertyId, s), r.StatementId);
    if (o) for (const broader of broaderOf.get(p.PropertyId) || []) fire('subproperty', statementId(s, broader, o), r.StatementId);
    if (p.DomainClass) fire('domain', statementId(s, isA, p.DomainClass), r.StatementId);
    if (p.RangeClass && o) fire('range', statementId(o, isA, p.RangeClass), r.StatementId);
    if (p.PropertyId === isA && o && broaderClass.has(o)) fire('subclass', statementId(s, isA, broaderClass.get(o)), r.StatementId);
  }
  // A rule that reads two facts that meet in the middle: a chain of two properties, and a transitive property,
  // which is the chain of itself with itself. No rule concludes that a thing is linked to itself (her page's
  // reasoner refuses those), so the two ends differ. The middle may be one of the ends: her reasoner does read
  // a link from a thing to itself when a reader stated one, and such a fact is a row only then (fire() skips
  // an application whose premise is no row).
  const twoLinks = [
    ...axiomsOf('chain').filter((x) => x.Second != null).map((g) => ({ kind: 'chain', target: g.Property, first: g.First, second: g.Second })),
    ...properties.filter((p) => p.IsTransitive && p.PropertyKind === 'object').map((p) => ({ kind: 'transitive', target: p.PropertyId, first: p.PropertyId, second: p.PropertyId })),
  ];
  for (const g of twoLinks) {
    for (const a of individuals) for (const b of individuals) for (const c of individuals) {
      if (a !== c) fire(g.kind, statementId(a, g.target, c), statementId(a, g.first, b), statementId(b, g.second, c));
    }
  }

  // --- DisjointChecks: one per disjoint axiom and ordered pair, in the axiom's direction.
  const checks = new Map();
  for (const a of axiomsOf('disjoint')) {
    const rule = kinds.get('disjoint');
    if (!rule) throw new Error('FiringKinds has no row disjoint (the rule the disjointness checks answer to)');
    for (const s of individuals) for (const o of individuals) {
      if (s === o) continue;
      const first = statementId(s, a.Property, o);
      const id = `${first}~${a.First}`;
      checks.set(id, { DisjointCheckId: id, Graph: graph, Rule: rule.Rule, First: first, Second: statementId(s, a.First, o) });
    }
  }
  return { Statements: statements, Firings: firings, DisjointChecks: checks };
}

// Makes the three tables hold exactly the expected candidates: missing rows are
// added (a new fact starts unlisted and switched off, at the sort order given),
// rows whose things, properties or wiring are gone are removed.
export function syncCandidates(ws, nextSortOrder) {
  if (!Number.isInteger(nextSortOrder)) throw new Error('syncCandidates needs the sort order the next candidate fact takes (Graphs.NextCandidateSortOrder)');
  const expected = expectedCandidates(ws);
  // A stated fact whose subject, property or object is no longer there has no candidate row to stand on: it is removed with the
  // rest, and named here so that whoever laid other rows in (a version's rules over these facts) can refuse instead of losing it.
  const lostStated = ws.rows('Statements').filter((row) => row.IsStated && !expected.Statements.has(row.StatementId)).map((row) => row.StatementId);
  const result = { added: 0, removed: 0, nextSortOrder, lostStated };
  const keyOf = { Statements: 'StatementId', Firings: 'FiringId', DisjointChecks: 'DisjointCheckId' };
  // Dependents first when removing, dependencies first when adding.
  for (const name of ['Firings', 'DisjointChecks', 'Statements']) {
    const gone = ws.rows(name).map((row) => row[keyOf[name]]).filter((id) => !expected[name].has(id));
    result.removed += ws.removeMany(name, gone);
  }
  for (const name of ['Statements', 'Firings', 'DisjointChecks']) {
    const fresh = [...expected[name].values()].filter((row) => !ws.get(name, row[keyOf[name]]));
    const rows = name === 'Statements'
      ? fresh.map((row) => ({ ...row, IsListed: false, IsBuiltIn: false, IsDetail: false, IsStated: false, ActivationSeq: 0, SortOrder: result.nextSortOrder++ }))
      : fresh;
    result.added += ws.insertMany(name, rows);
  }
  return result;
}
