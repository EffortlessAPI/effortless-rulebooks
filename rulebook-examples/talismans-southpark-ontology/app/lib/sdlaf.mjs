// The two rulebooks of this project, kept level.
//
// The ontology rulebook (the hub) holds her world as things, properties and statements.
// The SDLAF rulebook (talismans-southpark-sdlaf/) holds the same world as an ordinary
// model: people, parenthoods, marriages, enrollments, with her rules as formulas. What
// goes back and forth is the FACT PATTERN: which individuals there are, which facts are
// stated, and which rules are switched on. Where each kind of fact lives in the SDLAF
// model is the model's own FactPatterns table; this module reads those rows and decides
// nothing about what a fact means.
//
//   project(hub, sdlaf)   her stated facts, as the SDLAF model's rows
//   state(hub, sdlaf, …)  the SDLAF model's rows, stated as her facts
//   outcome(sdlaf, rows)  what the SDLAF model computes, named as her facts
//
// Nothing here computes a conclusion: project and state move stored rows, and outcome
// reads the flags an engine computed.

const NUMERIC = new Set(['integer', 'number', 'decimal', 'float']);
const blank = (v) => v === null || v === undefined || v === '';
const factId = (s, p, o) => `${s}|${p}|${o}`;
// A setting of the town is a field of the ontology's Graphs row (its one world) with the same name as the model's field
// of Reasoning, its one world: a typed column either rulebook's editor changes.
const WORLD = 'Graphs';
const worldRow = (hub) => { const rows = hub.rows(WORLD); if (rows.length !== 1) throw new Error(`The ontology's ${WORLD} table holds ${rows.length} rows; it describes exactly one world`); return rows[0]; };

// The FactPatterns rows, by kind. A pattern that names a table or field the model lacks is
// refused here, so a model edited out from under its contract says so at once.
export function patterns(sdlaf) {
  const rows = [...sdlaf.rows('FactPatterns')].sort((a, b) => a.SortOrder - b.SortOrder);
  for (const p of rows) {
    const t = sdlaf.tables[p.TableName];
    if (!t) throw new Error(`FactPatterns ${p.FactPatternId} names the table ${p.TableName}, which the SDLAF rulebook does not have`);
    for (const f of ['SubjectField', 'ObjectField', 'FlagField', 'InEffectField', 'SeqField', 'PropertyField', 'WholeField']) {
      if (!blank(p[f]) && !t.byName[p[f]]) throw new Error(`FactPatterns ${p.FactPatternId} names ${p.TableName}.${p[f]}, which the SDLAF rulebook does not have`);
    }
    // Pairs of rows that meet: where a row starts and ends are fields of the table whose rows are paired.
    const meets = ['StartField', 'EndField'].filter((f) => !blank(p[f]));
    if (meets.length === 1 || (!blank(p.WholeField) && !meets.length)) throw new Error(`FactPatterns ${p.FactPatternId}: rows that meet need both a StartField and an EndField`);
    const source = meets.length ? sdlaf.tables[p.SourceTable] : null;
    if (meets.length && !source) throw new Error(`FactPatterns ${p.FactPatternId} names the source table ${p.SourceTable}, which the SDLAF rulebook does not have`);
    for (const f of meets) if (!source.byName[p[f]]) throw new Error(`FactPatterns ${p.FactPatternId} names ${p.SourceTable}.${p[f]}, which the SDLAF rulebook does not have`);
  }
  const of = (kind) => rows.filter((p) => p.Kind === kind);
  // A link whose table a pairs pattern fills: the rows are candidates, and only its flag can say which is stated.
  const candidates = new Set(of('pairs').map((p) => p.TableName));
  for (const p of of('link')) if (candidates.has(p.TableName) && blank(p.FlagField)) throw new Error(`FactPatterns ${p.FactPatternId}: ${p.TableName} holds candidate rows, so a stated fact there needs a FlagField`);
  const one = (kind) => {
    const found = of(kind);
    if (found.length !== 1) throw new Error(`FactPatterns needs exactly one row of kind ${kind}; it has ${found.length}`);
    return found[0];
  };
  return { rows, of, one, things: one('things'), other: one('other'), candidates };
}

// The street's own settings, each a field of the one world row: the switch every row of a features table names (its
// FlagField says which column holds the name), and the fields the patterns of kind street name.
// How a street setting of the ontology's world row reads. A version saved before the street's settings were rows says nothing of them: a feature is off only
// when a row says so, the note is closed only when one says so, and a speed nobody said stays unsaid.
const streetReading = (kind, v) => (kind === 'feature' ? v !== false : kind === 'boolean' ? v === true : v ?? null);
function streetFields(P, sdlaf) {
  return [...P.of('features').filter((p) => !blank(p.FlagField)).flatMap((p) => sdlaf.rows(p.TableName).map((r) => [r[p.FlagField], 'feature'])),
    ...P.of('street').map((p) => [p.ObjectField, sdlaf.tables[p.TableName].byName[p.ObjectField].datatype])];
}

// A stated value as the model's column holds it; undefined when it does not fit the column
// (the fact is then carried word for word, never bent).
function typed(field, text) {
  if (field.datatype === 'boolean') return text === 'true' ? true : text === 'false' ? false : undefined;
  if (NUMERIC.has(field.datatype)) {
    if (!/^-?\d+(\.\d+)?$/.test(String(text))) return undefined;
    const n = Number(text);
    return field.datatype === 'integer' && !Number.isInteger(n) ? undefined : n;
  }
  return String(text);
}
const spoken = (value) => String(value);   // a column's value as her page writes it: 10, true, Student

// ---------------------------------------------------------------------------
// project: her stated facts, as the SDLAF model's rows
// ---------------------------------------------------------------------------
// Returns the rows of every SDLAF table. A table no pattern names (FactPatterns itself, the
// page texts, anything a modeller adds) keeps its rows; a column no pattern names keeps the
// value its row already had.
export function project(hub, sdlaf) {
  const P = patterns(sdlaf);
  const worlds = sdlaf.rows('Reasoning');
  if (worlds.length !== 1) throw new Error(`The SDLAF rulebook's Reasoning table holds ${worlds.length} rows; it describes exactly one world`);
  const world = worlds[0].ReasoningId;
  const out = Object.fromEntries(Object.keys(sdlaf.tables).map((name) => [name, sdlaf.rows(name).map((r) => ({ ...r }))]));

  // A row of a pattern's table: the fields given, and for the rest the row's own earlier value.
  const make = (tableName, key, values) => {
    const t = sdlaf.tables[tableName];
    const was = sdlaf.get(tableName, key);
    const row = {};
    for (const f of t.fields.filter((x) => x.stored)) {
      if (f.name === t.key) row[f.name] = key;
      else if (f.name in values) row[f.name] = values[f.name];
      else if (was) row[f.name] = was[f.name];
      else if (f.relatedTo === 'Reasoning') row[f.name] = world;
      else row[f.name] = f.datatype === 'boolean' && !f.nullable ? false : null;
    }
    return row;
  };

  const things = hub.rows('Things');
  const individuals = things.filter((t) => t.Kind === 'individual').sort((a, b) => a.SortOrder - b.SortOrder);
  const isIndividual = new Set(individuals.map((t) => t.ThingId));
  // A property taken out of the town's ontology (Properties.IsOutOfOntology: blank, as a property added anywhere is, means it is in) keeps its facts in her ontology, none of them in
  // effect: the town holds none of them, so no rule of the town reads them and no page shows them.
  const defined = (property) => hub.get('Properties', property)?.IsOutOfOntology !== true;
  const stated = hub.rows('Statements').filter((r) => r.IsStated && defined(r.Property)).sort((a, b) => (a.ActivationSeq - b.ActivationSeq) || (a.SortOrder - b.SortOrder));
  const claimed = new Set();
  const about = (subject, property) => stated.filter((r) => r.Subject === subject && r.Property === property);

  // The individuals, with the classes asserted of each and the values stated of each.
  const T = P.things.TableName, tThings = sdlaf.tables[T];
  out[T] = individuals.map((thing) => {
    const values = { Label: thing.Label, SortOrder: thing.SortOrder, Portrait: thing.Portrait ?? null };
    for (const p of P.of('class').filter((x) => x.TableName === T)) {
      const id = factId(thing.ThingId, p.Property, p.ObjectClass);
      values[p.FlagField] = stated.some((r) => r.StatementId === id);
      if (values[p.FlagField]) claimed.add(id);
    }
    for (const p of P.of('attribute').filter((x) => x.TableName === T)) {
      const field = tThings.byName[p.ObjectField];
      values[p.ObjectField] = null;
      for (const r of about(thing.ThingId, p.Property).reverse()) {      // the latest stated value that fits the column
        const v = r.ObjectThing == null ? typed(field, r.ObjectValue) : undefined;
        if (v === undefined) continue;
        values[p.ObjectField] = v;
        claimed.add(r.StatementId);
        break;
      }
    }
    return make(T, thing.ThingId, values);
  });

  // A link between two individuals is a row; two properties that share a table (a parenthood
  // stated from either end) are one row with a flag each. (A table of candidate rows is made
  // further down: there a link is a flag on the candidate.)
  const linkTables = [...new Set(P.of('link').map((p) => p.TableName))].filter((name) => !P.candidates.has(name));
  for (const tableName of linkTables) {
    const mine = P.of('link').filter((p) => p.TableName === tableName);
    const first = mine[0];
    const rows = new Map();
    for (const r of stated) {
      const p = mine.find((x) => x.Property === r.Property);
      if (!p || !isIndividual.has(r.Subject) || !isIndividual.has(r.ObjectThing)) continue;
      const values = { [p.SubjectField]: r.Subject, [p.ObjectField]: r.ObjectThing };
      const key = factId(values[first.SubjectField], first.Property, values[first.ObjectField]);
      if (!rows.has(key)) rows.set(key, { ...values, ...Object.fromEntries(mine.filter((x) => !blank(x.FlagField)).map((x) => [x.FlagField, false])) });
      if (!blank(p.FlagField)) rows.get(key)[p.FlagField] = true;
      claimed.add(r.StatementId);
    }
    out[tableName] = [...rows].map(([key, values]) => make(tableName, key, values));
  }

  // A property with one current value: every statement ever made is a row, switched on or off,
  // and when it was made says which is the latest. (In her ontology the latest one made is the
  // only one that can be in effect: switching it off does not bring an earlier one back.)
  for (const p of P.of('record')) {
    const field = sdlaf.tables[p.TableName].byName[p.ObjectField];
    out[p.TableName] = [];
    if (!defined(p.Property)) continue;
    const made = hub.rows('Statements').filter((x) => x.Property === p.Property && x.ObjectThing == null && isIndividual.has(x.Subject) && (x.IsStated || x.ActivationSeq > 0))
      .sort((a, b) => a.ActivationSeq - b.ActivationSeq);
    for (const r of made) {
      const v = typed(field, r.ObjectValue);
      if (v === undefined) continue;
      out[p.TableName].push(make(p.TableName, factId(r.Subject, p.Property, r.ActivationSeq),
        { [p.SubjectField]: r.Subject, [p.ObjectField]: v, [p.SeqField]: r.ActivationSeq, [p.FlagField]: !!r.IsStated }));
      claimed.add(r.StatementId);
    }
  }

  // Candidate rows: every ordered pair of another table's rows (a formula cannot add a row). With a
  // start and an end, only two rows that meet (the first one's end is the second one's start); with a
  // whole, only where the source has the row from the first one's start to the second one's end, which
  // the candidate links to. A fact a candidate table homes (a link pattern on it) is a flag on the
  // candidate, and the candidate takes the key her ontology gives that fact.
  for (const p of P.of('pairs')) {
    const sourceTable = sdlaf.tables[p.SourceTable];
    const source = out[p.SourceTable];
    const keyOf = (r) => r[sourceTable.key];
    const meet = !blank(p.StartField);
    const wholes = blank(p.WholeField) ? null : new Map(source.map((r) => [`${r[p.StartField]}\n${r[p.EndField]}`, keyOf(r)]));
    const links = P.of('link').filter((x) => x.TableName === p.TableName);
    out[p.TableName] = [];
    source.forEach((upper, i) => source.forEach((lower, j) => {
      if (i === j || (meet && upper[p.EndField] !== lower[p.StartField])) return;
      const values = { [p.SubjectField]: keyOf(upper), [p.ObjectField]: keyOf(lower), [p.SeqField]: i * source.length + j + 1 };
      if (wholes) {
        const whole = wholes.get(`${upper[p.StartField]}\n${lower[p.EndField]}`);
        if (whole === undefined) return;
        values[p.WholeField] = whole;
      }
      for (const link of links) {
        const id = factId(values[link.SubjectField], link.Property, values[link.ObjectField]);
        values[link.FlagField] = stated.some((r) => r.StatementId === id);
        if (values[link.FlagField]) claimed.add(id);
      }
      const key = links.length ? factId(values[links[0].SubjectField], links[0].Property, values[links[0].ObjectField]) : `${keyOf(upper)} then ${keyOf(lower)}`;
      out[p.TableName].push(make(p.TableName, key, values));
    }));
  }

  // Whatever is stated and has no home in the model is carried word for word.
  const o = P.other;
  out[o.TableName] = stated.filter((r) => !claimed.has(r.StatementId)).map((r) => make(o.TableName, r.StatementId,
    { [o.SubjectField]: r.Subject, [o.PropertyField]: r.Property, [o.ObjectField]: r.ObjectThing ?? r.ObjectValue, [o.SeqField]: r.ActivationSeq }));

  // Her rules' switches, and the pictures.
  const switches = {};
  for (const p of P.of('switch')) switches[p.ObjectField] = !!hub.need('Rules', p.Property).IsEnabled;
  // The town's settings (a value the rules read) are a field of the ontology's Graphs row each, so a changed setting is
  // a change to the rulebook: it counts as unsaved, is in the version a Save makes, and comes back with a Switch.
  for (const p of P.of('setting')) {
    if (!hub.tables[WORLD].byName[p.ObjectField]) throw new Error(`The ontology's ${WORLD} table has no field ${p.ObjectField}, which the town's setting ${p.Property} is held in`);
    switches[p.ObjectField] = worldRow(hub)[p.ObjectField] ?? null;
  }
  // A defined class's switch (FactPatterns SwitchField on a defined row) is a field of the Graphs row too, carried the same way.
  for (const p of P.of('defined').filter((x) => !blank(x.SwitchField))) {
    if (!hub.tables[WORLD].byName[p.SwitchField]) throw new Error(`The ontology's ${WORLD} table has no field ${p.SwitchField}, which switches the town's class ${p.ObjectClass}`);
    switches[p.SwitchField] = !!worldRow(hub)[p.SwitchField];
  }
  // What the street draws, how fast its day goes and whether its note is closed are the town's too (owner, 2026-12-14: a town is a
  // complete snapshot, the street's settings included, and nothing is remembered in the browser): a field of the Graphs row each.
  for (const [field, kind] of streetFields(P, sdlaf)) {
    if (!hub.tables[WORLD].byName[field]) throw new Error(`The ontology's ${WORLD} table has no field ${field}, which the town's street keeps a setting in`);
    const v = worldRow(hub)[field];
    switches[field] = streetReading(kind, v);
  }
  out.Reasoning = [make('Reasoning', world, switches)];
  // Which of her properties are part of the town's ontology now (her Properties.IsOutOfOntology, the other way round): every one,
  // the ones rules conclude (is grandparent of, is ancestor of, is a) included (owner, 2026-12-13: leaving them out was special pleading).
  for (const p of P.of('definitions')) {
    out[p.TableName] = hub.rows('Properties').sort((a, b) => a.SortOrder - b.SortOrder)
      .map((r) => make(p.TableName, r.PropertyId, { [p.ObjectField]: r.Label, [p.FlagField]: r.IsOutOfOntology !== true, SortOrder: r.SortOrder, PickGroup: r.PickGroup ?? null }));
  }
  for (const p of P.of('portraits')) {
    const t = sdlaf.tables[p.TableName];
    out[p.TableName] = hub.rows('Portraits').map((r) => Object.fromEntries(t.stored.map((f) => [f, r[f] ?? null])));
  }
  // Her properties no pattern names (one added in her ontology or its concept form): a row each,
  // as her Properties table has it, so the model says whatever her ontology can. Their stated
  // values are the other facts above.
  for (const p of P.of('properties')) {
    const homed = homedProperties(P);
    out[p.TableName] = hub.rows('Properties').filter((r) => !homed.has(r.PropertyId)).sort((a, b) => a.SortOrder - b.SortOrder)
      .map((r) => make(p.TableName, r.PropertyId, propertyValues(sdlaf.tables[p.TableName], r)));
  }
  return out;
}
// The properties a pattern gives a table or a column of their own.
const homedProperties = (P) => new Set(P.rows.filter((p) => !['switch', 'total', 'other', 'properties', 'definitions', 'features', 'lineage', 'pending', 'setting', 'street'].includes(p.Kind) && !blank(p.Property)).map((p) => p.Property));
// A row of her Properties table as the model's row of it: the fields the two share by name.
const propertyValues = (t, r) => Object.fromEntries(t.fields.filter((f) => f.stored && f.name !== t.key && f.relatedTo !== 'Reasoning' && f.name in r).map((f) => [f.name, r[f.name] ?? null]));

// ---------------------------------------------------------------------------
// stated: what the SDLAF model's rows say, in her fact pattern
// ---------------------------------------------------------------------------
export function stated(sdlaf) {
  const P = patterns(sdlaf);
  const T = P.things.TableName, tThings = sdlaf.tables[T];
  const individuals = sdlaf.rows(T).map((r) => ({ id: String(r[tThings.key]), label: r.Label, sortOrder: r.SortOrder, portrait: r.Portrait ?? null }));
  const facts = [];
  const add = (pattern, subject, object, value, seq, on = true) => {
    if (blank(subject) || (blank(object) && blank(value))) return;
    facts.push({ pattern: pattern.FactPatternId, kind: pattern.Kind, property: pattern.Property, subject: String(subject), object: blank(object) ? null : String(object), value: blank(value) ? null : spoken(value), seq: seq ?? null, on });
  };
  for (const p of P.of('class')) for (const r of sdlaf.rows(p.TableName)) if (r[p.FlagField] === true) add(p, r[sdlaf.tables[p.TableName].key], p.ObjectClass);
  for (const p of P.of('attribute')) for (const r of sdlaf.rows(p.TableName)) add(p, r[sdlaf.tables[p.TableName].key], null, r[p.ObjectField]);
  for (const p of P.of('link')) for (const r of sdlaf.rows(p.TableName)) if (blank(p.FlagField) || r[p.FlagField] === true) add(p, r[p.SubjectField], r[p.ObjectField]);
  for (const p of P.of('record')) for (const r of sdlaf.rows(p.TableName)) add(p, r[p.SubjectField], null, r[p.ObjectField], r[p.SeqField], r[p.FlagField] === true);
  const o = P.other;
  const others = sdlaf.rows(o.TableName).map((r) => ({ pattern: o.FactPatternId, property: r[o.PropertyField], subject: r[o.SubjectField], text: r[o.ObjectField], seq: r[o.SeqField] }));
  const rules = Object.fromEntries(P.of('switch').map((p) => [p.Property, !!sdlaf.rows(p.TableName)[0][p.ObjectField]]));
  const settings = Object.fromEntries([...P.of('setting').map((p) => [p.ObjectField, sdlaf.rows(p.TableName)[0][p.ObjectField]]),
    ...P.of('defined').filter((p) => !blank(p.SwitchField)).map((p) => [p.SwitchField, sdlaf.rows('Reasoning')[0][p.SwitchField] === true]),
    ...streetFields(P, sdlaf).map(([field]) => [field, sdlaf.rows('Reasoning')[0][field]])]);
  const portraits = P.of('portraits').flatMap((p) => sdlaf.rows(p.TableName));
  const definitions = Object.fromEntries(P.of('definitions').flatMap((p) => sdlaf.rows(p.TableName).map((r) => [String(r[sdlaf.tables[p.TableName].key]), r[p.FlagField] === true])));
  const properties = P.of('properties').flatMap((p) => sdlaf.rows(p.TableName).map((r) => ({ id: String(r[sdlaf.tables[p.TableName].key]), values: propertyValues(sdlaf.tables[p.TableName], r) })));
  return { individuals, facts, others, rules, settings, portraits, properties, definitions };
}

// ---------------------------------------------------------------------------
// state: the SDLAF model's rows, stated as her facts
// ---------------------------------------------------------------------------
// Brings the ontology's rows level with what the SDLAF rows say: individuals added, renamed
// or removed, facts switched on and off, rules switched. A fact is switched on the way her
// own Add fact form does it (explainer.stateFact), so it gets the same rows and numbers.
// Rows that already agree are not written. Returns how many rows it wrote.
export async function state(hub, sdlaf, { explainer, engine, syncCandidates }) {
  const want = stated(sdlaf);
  const next = await explainer.nextNumbers(engine);        // read before anything changes
  let wrote = 0;
  const patch = (table, key, values) => {
    const row = hub.need(table, key);
    const changed = Object.fromEntries(Object.entries(values).filter(([f, v]) => (row[f] ?? null) !== (v ?? null)));
    if (Object.keys(changed).length) { hub.patch(table, key, changed); wrote++; }
  };

  // Pictures first (an individual may point at a new one); a picture is never removed from here.
  for (const p of want.portraits) {
    const t = hub.table('Portraits');
    const values = Object.fromEntries(t.stored.filter((f) => f in p).map((f) => [f, p[f]]));
    if (hub.get('Portraits', p.PortraitId)) patch('Portraits', p.PortraitId, values);
    else { hub.insert('Portraits', values); wrote++; }
  }

  // Her properties come from her ontology, which is where one is added, renamed or removed: a model
  // that says otherwise (a workbook, its rulebook editor) is refused, not quietly put back.
  const P = patterns(sdlaf), homed = homedProperties(P);
  if (P.of('properties').length) {
    const theirs = new Map(hub.rows('Properties').filter((r) => !homed.has(r.PropertyId)).map((r) => [r.PropertyId, r]));
    const differs = want.properties.filter((x) => !theirs.has(x.id) || Object.entries(x.values).some(([f, v]) => (theirs.get(x.id)[f] ?? null) !== (v ?? null)));
    const missing = [...theirs.keys()].filter((id) => !want.properties.some((x) => x.id === id));
    if (differs.length || missing.length) throw new Error(`The model's ${P.of('properties')[0].TableName} must say what her ontology's Properties say (${[...differs.map((x) => x.id), ...missing].join(', ')}): add, rename or remove a property in the ontology form or the concept form`);
  }

  // The cast.
  const wanted = new Set(want.individuals.map((i) => i.id));
  let castChanged = false;
  for (const i of want.individuals) {
    const thing = hub.get('Things', i.id);
    if (thing && thing.Kind !== 'individual') throw new Error(`${i.id} is a ${thing.Kind} in the ontology; an individual cannot take its name`);
    if (thing) patch('Things', i.id, { Label: i.label, SortOrder: i.sortOrder, Portrait: i.portrait });
    else { hub.insert('Things', { ThingId: i.id, Label: i.label, Kind: 'individual', SortOrder: i.sortOrder, Portrait: i.portrait }); wrote++; castChanged = true; }
  }
  // An individual who leaves takes with them the rows that name them elsewhere (a competency question about them, a link of
  // theirs to another vocabulary), as the ontology editor's delete of the row and the ontology form's own mapping do. Until
  // 2026-12-11 this refused ("Marvin cannot be removed: CompetencyQuestions cq-04 names it"), so Leave town on a card could not
  // take Marvin out of the story while the ontology editor's bin could. Undo brings the rows back with them.
  const leaving = new Set(hub.rows('Things').filter((t) => t.Kind === 'individual' && !wanted.has(t.ThingId)).map((t) => t.ThingId));
  if (leaving.size) { wrote += explainer.removeThings([...leaving]); castChanged = true; }
  if (castChanged) { const c = syncCandidates(hub, next.candidate); next.candidate = c.nextSortOrder; wrote += c.added + c.removed; }

  // The rules.
  for (const [rule, on] of Object.entries(want.rules)) patch('Rules', rule, { IsEnabled: on });

  // The settings and the defined classes' switches: a field of the one Graphs row each.
  // A street setting the ontology's row does not say (a version from before they were rows) is left unsaid while the town's value is only its reading: an edit
  // of something else must not write values nobody changed.
  const unsaid = new Map(streetFields(P, sdlaf));
  for (const [field, kind] of unsaid) if (field in want.settings && blank(worldRow(hub)[field]) && streetReading(kind, null) === want.settings[field]) delete want.settings[field];
  if (Object.keys(want.settings).length) patch(WORLD, worldRow(hub)[hub.tables[WORLD].key], want.settings);
  // The facts: each one's key in her ontology.
  const desired = new Map();
  const property = (id) => {
    const prop = hub.get('Properties', id);
    if (!prop) throw new Error(`The ontology has no property ${id}; add it to its Properties before stating a fact with it`);
    return prop;
  };
  const thing = (id) => {
    if (!hub.get('Things', id)) throw new Error(`The ontology has no thing ${id}`);
    return id;
  };
  // Which properties are part of the town's ontology. The facts of one that is not are kept as her ontology has them: the
  // model holds none of them, and that is not a reason to switch them off.
  // One put back in this change: the model could not hold its facts yet, so they are left as they are too.
  const wasUndefined = new Set(hub.rows('Properties').filter((r) => r.IsOutOfOntology === true).map((r) => r.PropertyId));
  for (const [id, on] of Object.entries(want.definitions)) patch('Properties', property(id).PropertyId, { IsOutOfOntology: !on });
  const undefinedProperty = (id) => wasUndefined.has(id) || hub.get('Properties', id)?.IsOutOfOntology === true;
  // A fact about somebody who has just left goes with them (a name the ontology never had is still refused, below).
  const gone = (f, object) => leaving.has(f.subject) || leaving.has(object);
  for (const f of want.facts) {
    if (gone(f, f.object)) continue;
    const prop = property(f.property);
    const literal = prop.PropertyKind === 'datatype';
    if (literal !== (f.object == null)) throw new Error(`${f.pattern}: ${f.property} is a ${prop.PropertyKind} property in the ontology, which does not fit this pattern`);
    const id = factId(thing(f.subject), prop.PropertyId, literal ? f.value : thing(f.object));
    desired.set(id, { ...f, id, prop });
  }
  for (const f of want.others) {
    if (gone(f, f.text)) continue;
    const prop = property(f.property);
    const literal = prop.PropertyKind === 'datatype';
    const id = factId(thing(f.subject), prop.PropertyId, literal ? f.text : thing(f.text));
    desired.set(id, { ...f, id, prop, object: literal ? null : f.text, value: literal ? f.text : null });
  }

  const isOn = (id) => desired.has(id) && desired.get(id).on !== false;
  for (const row of hub.rows('Statements').filter((r) => r.IsStated && !isOn(r.StatementId) && !undefinedProperty(r.Property))) patch('Statements', row.StatementId, { IsStated: false });
  const order = [...desired.values()].sort((a, b) => (a.seq ?? Infinity) - (b.seq ?? Infinity));
  for (const f of order.filter((x) => x.on !== false)) {
    const row = hub.get('Statements', f.id);
    if (row && row.IsStated) continue;
    explainer.stateFact(next, f.subject, f.prop, f.object, f.value); wrote++;
  }
  // One current value. In the ontology the statement made last is the only one that can be in
  // effect, switched on or not. So a statement the model no longer holds was never made (its
  // number goes back to 0), and the model's latest record is the ontology's latest statement.
  const records = order.filter((x) => x.kind === 'record');
  const kept = new Set(records.map((f) => f.id));
  const recordProperties = new Set(patterns(sdlaf).of('record').map((p) => p.Property));
  for (const row of hub.rows('Statements').filter((r) => recordProperties.has(r.Property) && r.ActivationSeq > 0 && !kept.has(r.StatementId) && !undefinedProperty(r.Property))) patch('Statements', row.StatementId, { ActivationSeq: 0 });
  const latest = new Map();
  for (const f of records) latest.set(`${f.subject}|${f.property}`, f);      // order is by seq: the last one wins
  for (const f of latest.values()) {
    const made = hub.rows('Statements').filter((r) => r.Subject === f.subject && r.Property === f.property && (r.IsStated || r.ActivationSeq > 0));
    const last = made.reduce((a, b) => (b.ActivationSeq > a.ActivationSeq ? b : a), made[0]);
    if (last && last.StatementId !== f.id) {
      if (!hub.get('Statements', f.id)) throw new Error(`${f.id} is the model's latest record but was never stated in the ontology; switch it on first`);
      hub.patch('Statements', f.id, { ActivationSeq: next.seq++ }); wrote++;
    }
  }
  return { wrote };
}

// ---------------------------------------------------------------------------
// outcome: what the SDLAF model computes, named as her facts
// ---------------------------------------------------------------------------
// rows: every SDLAF table as an engine computed it (all fields). Gives the facts in effect,
// the conclusions and the contradictions as the keys her ontology gives the same things, so
// the two rulebooks can be held to each other fact for fact.
export function outcome(sdlaf, rows) {
  const P = patterns(sdlaf);
  const on = (v) => v === true || v === 'true';
  const inEffect = new Set(), conclusions = new Set(), contradictions = new Set();
  // Stated facts are stored rows; of a property with one current value, the one an engine says is current.
  const said = stated(sdlaf);
  for (const f of said.facts) if (f.kind !== 'record') inEffect.add(factId(f.subject, f.property, f.object ?? f.value));
  for (const f of said.others) inEffect.add(factId(f.subject, f.property, f.text));
  for (const p of P.of('record')) for (const r of rows[p.TableName]) if (on(r[p.InEffectField])) inEffect.add(factId(r[p.SubjectField], p.Property, spoken(r[p.ObjectField])));
  for (const p of P.of('conclusion')) for (const r of rows[p.TableName]) if (on(r[p.FlagField])) conclusions.add(factId(r[p.SubjectField], blank(p.PropertyField) ? p.Property : r[p.PropertyField], blank(p.ObjectClass) ? r[p.ObjectField] : p.ObjectClass));
  for (const p of P.of('contradiction')) {
    const [first, second] = String(p.Property).split('~');
    for (const r of rows[p.TableName]) if (on(r[p.FlagField])) contradictions.add(`${factId(r[p.SubjectField], first, r[p.ObjectField])}~${second}`);
  }
  return { inEffect, conclusions, contradictions };
}

// The two rulebooks of a running app, kept level: the SDLAF rows are her facts as of the hub's
// last change (level), and an edit made to the SDLAF rows is stated back as her facts (edit).
export function createSdlaf({ hub, sdlaf, explainer, syncCandidates }) {
  let levelWith = null;
  function level() {
    if (levelWith !== hub.version) {
      sdlaf.replaceAll(project(hub, sdlaf));
      levelWith = hub.version;
    }
    return sdlaf;
  }
  // A change to the model's rows, stated back as her facts. One her ontology refuses changes neither rulebook.
  async function change(engine, apply) {
    level();
    const before = { hub: hub.snapshot(), sdlaf: sdlaf.snapshot() };
    try {
      apply();
      const result = await state(hub, sdlaf, { explainer, engine, syncCandidates });
      levelWith = null;                 // what the ontology now says is what the model shows
      level();
      return result;
    } catch (e) {
      hub.restore(before.hub);
      sdlaf.restore(before.sdlaf);
      levelWith = null;
      throw e;
    }
  }
  return {
    level,
    forget() { levelWith = null; },
    // edits: [{ op: 'patch' | 'insert' | 'remove', table, key, values }] on the SDLAF tables.
    edit(engine, edits) {
      if (!Array.isArray(edits) || !edits.length) throw new Error('Send the edits as a list of { op, table, ... }');
      return change(engine, () => {
        for (const e of edits) {
          sdlaf.table(e.table);
          if (e.op === 'patch') sdlaf.patch(e.table, e.key, e.values);
          else if (e.op === 'insert') sdlaf.insert(e.table, e.values);
          else if (e.op === 'remove') sdlaf.remove(e.table, e.key);
          else throw new Error(`Unknown edit ${JSON.stringify(e.op)}: it is patch, insert or remove`);
        }
      });
    },
    // Every table's rows from elsewhere (a workbook, the model's rulebook editor), in place of the model's.
    lay(engine, rows) { return change(engine, () => sdlaf.replaceAll(rows)); },
  };
}
