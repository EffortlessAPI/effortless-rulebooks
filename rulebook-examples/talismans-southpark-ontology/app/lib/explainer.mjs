// The explainer page's data and its clicks, on whichever engine the request names.
// Reads go to the engine (computed values) or the workspace (stored values);
// writes go to the workspace. No rule lives here: a conclusion, card, alert,
// count, button state or next number is always a field some engine computed.
import { syncCandidates } from './candidates.mjs';

const snake = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
const snakeRow = (row) => Object.fromEntries(Object.entries(row).map(([k, v]) => [snake(k), v]));
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => {
  if (!(k in values)) throw new Error(`Page text ${JSON.stringify(template)} names {${k}} but no value was given`);
  return values[k];
});
const bySort = (a, b) => a.SortOrder - b.SortOrder;

const FACT_FIELDS = ['StatementId', 'Subject', 'Property', 'SubjectLabel', 'PropertyLabel', 'ObjectText', 'ObjectLabel', 'IsLiteral',
  'PropertyDatatype', 'IsInEffect', 'IsBuiltIn', 'Source', 'SortOrder'];
const EDGE_FIELDS = ['StatementId', 'SubjectNodeKey', 'ObjectNodeKey', 'SubjectLabel', 'PropertyLabel', 'ObjectText', 'IsLiteral', 'Property',
  'PropertyDatatype', 'ObjectNodeKind', 'ObjectValueNodeLabel', 'IsConclusion', 'IsInContradiction', 'Source', 'SortOrder', 'FirstFiredOrderKey'];
const THING_FIELDS = ['ThingId', 'Label', 'Kind', 'NodeKey', 'NodeKind', 'IsInGraph', 'CountOfChildren', 'CountOfGrandchildren', 'CountOfDescendants',
  'PortraitName', 'PortraitPage', 'PortraitImage', 'SortOrder'];
const CONCLUSION_FIELDS = ['FiringId', 'Rule', 'Target', 'TargetSubjectLabel', 'TargetPropertyLabel', 'TargetObjectText', 'TargetSubjectNodeKey',
  'TargetObjectNodeKey', 'CardText', 'OrderKey'];

export function createExplainer({ ws, definedSwitches = () => [] }) {
  const texts = () => Object.fromEntries(ws.rows('PageTexts').map((r) => [r.PageTextId, r.Text]));

  // The tools of one form of the rulebook (ontology or concept), in the panel's order. The
  // two forms are the same facts, so each has the same tools, made from its own rulebook.
  function tools(form) {
    const all = ws.rows('RulebookTools');
    const mine = all.filter((t) => t.Form === form);
    if (!mine.length) throw new Error(`The rulebook has no form ${JSON.stringify(form)}: its tools are listed for ${[...new Set(all.map((t) => t.Form))].join(' and ')}`);
    return mine.sort(bySort).map(snakeRow);
  }
  const text = (key) => {
    const row = ws.get('PageTexts', key);
    if (!row) throw new Error(`The rulebook has no page text "${key}"`);
    return row.Text;
  };

  // The current-record summary under the Stan buttons, from the listed facts in effect.
  function recordSummary(facts) {
    // The record's subject can leave town like anybody (Leave town on a card, Everyone leaves town): nothing is stated about him then,
    // and the summary says exactly that, in the same words as when he is here with nothing stated. Until 2026-12-13 this threw
    // ("Page text record-subject names "Stan", which is no thing's label"), so with Stan gone her page had nothing to show and the
    // conversation could not look at the town (describe_town reads this page): an assistant asked to build a town from nothing was
    // told of an error about Stan, and said so in its answer.
    const subject = ws.rows('Things').find((thing) => thing.Label === text('record-subject'));
    const kindOf = Object.fromEntries(ws.rows('Properties').map((p) => [p.PropertyId, p.PropertyKind]));
    const mine = subject ? facts.filter((f) => f.Subject === subject.ThingId && f.IsInEffect) : [];
    const isPerson = mine.some((f) => kindOf[f.Property] === 'type' && f.ObjectLabel === text('record-class'));
    const sentences = [isPerson ? text('record-person-yes') : text('record-person-no')];
    for (const p of ws.rows('Properties').filter((x) => x.RecordKind).sort((a, b) => a.RecordOrder - b.RecordOrder)) {
      const values = mine.filter((f) => f.Property === p.PropertyId).map((f) => f.ObjectText);
      sentences.push(values.length ? fill(text('record-value'), { kind: p.RecordKind, values: values.join(', ') }) : fill(text('record-none'), { kind: p.RecordKind }));
    }
    return sentences.join(' ');
  }

  async function page(engine) {
    const started = Date.now();
    const [graph] = await engine.read('Graphs', ['GraphId', 'CountOfStatedFacts', 'CountOfConclusions', 'CountOfViolations', 'IsConsistent', 'CountOfPendingConclusions', 'IsComplete', 'Rounds', 'ConclusionsMessage', 'HasFactsToAdd']);
    const scenarios = (await engine.read('Scenarios', ['ScenarioId', 'Label', 'ButtonGroup', 'IsPrimary', 'IsAvailable', 'SortOrder'])).sort(bySort);
    const things = (await engine.read('Things', THING_FIELDS)).sort(bySort);
    const facts = (await engine.read('Statements', FACT_FIELDS, { IsListed: true })).sort(bySort);
    const edges = (await engine.read('Statements', EDGE_FIELDS, { Holds: true }))
      .sort((a, b) => (a.IsConclusion - b.IsConclusion) || (a.IsConclusion ? a.FirstFiredOrderKey - b.FirstFiredOrderKey : a.SortOrder - b.SortOrder));
    const conclusions = (await engine.read('Firings', CONCLUSION_FIELDS, { IsChosen: true })).sort((a, b) => a.OrderKey - b.OrderKey);
    const alarms = (await engine.read('DisjointChecks', ['DisjointCheckId', 'AlarmText'], { ViolationUnit: 1 }))
      .sort((a, b) => a.DisjointCheckId.localeCompare(b.DisjointCheckId));
    const layouts = {};
    // Her page has five rules; a rule this rebuild added (Rules.IsAddition) is listed apart, so her list stays hers.
    const rules = [...ws.rows('Rules')].sort(bySort);
    for (const r of ws.rows('NodeLayouts')) (layouts[r.Layout] ||= {})[r.NodeKey] = [r.X, r.Y];
    return {
      texts: texts(),
      graph: snakeRow(graph),
      rules: rules.filter((r) => !r.IsAddition).map(snakeRow),
      addedRules: rules.filter((r) => r.IsAddition).map(snakeRow),
      scenarios: scenarios.map(snakeRow),
      properties: ws.rows('Properties').filter((p) => p.IsUserAddable).sort(bySort).map(snakeRow),
      things: things.map(snakeRow),
      facts: facts.map(snakeRow),
      edges: edges.map(snakeRow),
      // by_added_rule: the conclusion comes from a rule this rebuild added, so the page draws it as ours.
      conclusions: conclusions.map((c) => ({ ...snakeRow(c), by_added_rule: !!ws.need('Rules', c.Rule).IsAddition })),
      alarms: alarms.map(snakeRow),
      layouts,
      slots: [...ws.rows('LayoutSlots')].sort(bySort).map((r) => [r.X, r.Y]),
      names: [...new Set([...things.map((thing) => thing.Label), ...[...ws.rows('Portraits')].sort(bySort).map((p) => p.PortraitId)])],
      tools: tools('ontology'),
      record: recordSummary(facts),
      unsaved: ws.changes().total,
      version: ws.rulebookVersion(),
      pageMs: engine.tookMs(started),   // the engine's own time to compute these rows, not the time of a read it answered from memory
    };
  }

  // The numbers the next write needs, read once before anything changes. groups: each statement's
  // SubjectPropertyKey, whether its property keeps one current value, and IsInEffectWhenStated.
  async function nextNumbers(engine) {
    const [g] = await engine.read('Graphs', ['NextActivationSeq', 'NextListedSortOrder', 'NextCandidateSortOrder']);
    const groups = new Map((await engine.read('Statements', ['StatementId', 'SubjectPropertyKey', 'PropertyHasOneCurrentValue', 'IsInEffectWhenStated'])).map((r) => [r.StatementId, r]));
    return { seq: g.NextActivationSeq, listed: g.NextListedSortOrder, candidate: g.NextCandidateSortOrder, groups };
  }
  const listedRow = (id) => {
    const row = ws.need('Statements', id);
    if (!row.IsListed) throw new Error(`${id} is not in the fact list`);
    return row;
  };
  // Switching a fact on puts it in effect: with the number it has when that does
  // (Statements.IsInEffectWhenStated), so a fact switched off and back on is the rows it was, and
  // the rulebook the version it was; else with a new activation number. A number given in this
  // write, for a property with one current value, ends that for the rest of its group; one given
  // to a statement the read before did not know (just added) ends it for every statement.
  const setFact = (id, on, next) => {
    listedRow(id);
    if (!on) return ws.patch('Statements', id, { IsStated: false });
    const known = next.groups.get(id);
    if (known?.IsInEffectWhenStated && ws.get('Statements', id).ActivationSeq > 0) return ws.patch('Statements', id, { IsStated: true });
    ws.patch('Statements', id, { IsStated: true, ActivationSeq: next.seq++ });
    if (!known) for (const [other, r] of next.groups) next.groups.set(other, { ...r, IsInEffectWhenStated: false });
    else if (known.PropertyHasOneCurrentValue) for (const [other, r] of next.groups) if (r.SubjectPropertyKey === known.SubjectPropertyKey) next.groups.set(other, { ...r, IsInEffectWhenStated: other === id });
  };

  const addToList = (id, next) => { if (!ws.need('Statements', id).IsListed) ws.patch('Statements', id, { IsListed: true, SortOrder: next.listed++ }); };

  async function switchFact(engine, id, on) { setFact(id, on, on ? await nextNumbers(engine) : null); }

  function switchRule(id, on) { ws.patch('Rules', id, { IsEnabled: !!on }); }

  async function removeFact(engine, id) {
    const row = listedRow(id);
    if (row.IsBuiltIn) throw new Error(`${id} is one of the page's teaching facts and cannot be removed`);
    ws.patch('Statements', id, { IsListed: false, IsStated: false, SortOrder: (await nextNumbers(engine)).candidate });
  }

  // A button: its fact baseline, then its explicit changes, then its rule settings.
  async function runScenario(engine, id) {
    const sc = ws.need('Scenarios', id);
    const next = await nextNumbers(engine);
    const listed = () => ws.rows('Statements').filter((r) => r.IsListed).sort(bySort);
    switch (sc.FactBaseline) {
      case 'keep': break;
      case 'built-in': for (const r of listed()) setFact(r.StatementId, !!r.IsBuiltIn, next); break;
      case 'built-in-detail': for (const r of listed()) setFact(r.StatementId, !!(r.IsBuiltIn && r.IsDetail), next); break;
      case 'all-off': for (const r of listed()) setFact(r.StatementId, false, next); break;
      case 'activate-all': for (const r of listed()) setFact(r.StatementId, true, next); break;
      case 'next': for (const r of await engine.read('Statements', ['StatementId'], { IsNextToAdd: true })) setFact(r.StatementId, true, next); break;
      default: throw new Error(`Scenario ${id} has an unknown fact baseline: ${sc.FactBaseline}`);
    }
    for (const c of ws.rows('ScenarioFactChanges').filter((x) => x.Scenario === id).sort(bySort)) {
      const exact = c.ObjectKey == null ? null : `${c.Subject}|${c.Property}|${c.ObjectKey}`;
      if (exact && c.AddsToList) addToList(exact, next);
      const matched = listed().filter((r) => r.Subject === c.Subject && r.Property === c.Property && (!exact || r.StatementId === exact));
      for (const r of matched) setFact(r.StatementId, c.Action === 'on', next);
    }
    for (const r of ws.rows('ScenarioRuleSettings').filter((x) => x.Scenario === id)) ws.patch('Rules', r.Rule, { IsEnabled: r.IsEnabled });
    // The picks of a template (ButtonGroup reset): every relationship (its Properties row: out of the ontology or in; the facts are kept),
    // every rule and every defined class (a switch field of the Graphs row) is on or off by the template's PicksDefault, and each ScenarioPicks
    // row of it says otherwise. A pick added later (a property an AI made) follows the default with nobody editing the template. A template
    // with no PicksDefault leaves the picks as they are.
    if (sc.PicksDefault === true || sc.PicksDefault === false) {
      const world = ws.rows('Graphs')[0], mine = ws.rows('ScenarioPicks').filter((x) => x.Scenario === id);
      const said = (kind, pick) => { const r = mine.find((x) => x.PickKind === kind && x.Pick === pick); return r ? !!r.IsOn : sc.PicksDefault; };
      for (const r of mine) {
        const known = r.PickKind === 'relationship' ? ws.get('Properties', r.Pick) : r.PickKind === 'rule' ? ws.get('Rules', r.Pick) : r.PickKind === 'defined' ? (r.Pick in world) : null;
        if (!known) throw new Error(`ScenarioPicks ${r.ScenarioPickId} names a ${r.PickKind} ${r.Pick}, which the rulebook does not have`);
      }
      for (const row of ws.rows('Properties')) ws.patch('Properties', row.PropertyId, { IsOutOfOntology: !said('relationship', row.PropertyId) });
      for (const row of ws.rows('Rules')) ws.patch('Rules', row.RuleId, { IsEnabled: said('rule', row.RuleId) });
      for (const field of definedSwitches()) ws.patch('Graphs', world.GraphId, { [field]: said('defined', field) });
    }
    // Who leaves the town: everybody, or the ones the template names.
    const leaving = sc.EveryoneLeaves ? ws.rows('Things').filter((t) => t.Kind === 'individual').map((t) => t.ThingId)
      : ws.rows('ScenarioDepartures').filter((x) => x.Scenario === id && ws.get('Things', x.Thing)).map((x) => x.Thing);
    if (leaving.length) { removeThings(leaving); syncCandidates(ws, (await nextNumbers(engine)).candidate); }
    return { note: sc.Note || '', layout: sc.Layout, clearsSelection: !!sc.ClearsSelection, clearsFormMessage: !!sc.ClearsFormMessage };
  }

  // Individuals leave the town: with them go the rows that name them elsewhere (a competency question about them, a link of
  // theirs to another vocabulary), as the ontology editor's delete of the row does. The caller then runs syncCandidates, which
  // takes their facts and candidate rows. Returns how many rows it removed.
  function removeThings(ids) {
    let removed = 0;
    for (const id of ids) {
      const thing = ws.need('Things', id);
      if (thing.Kind !== 'individual') throw new Error(`${id} is a ${thing.Kind}, not an individual who can leave the town`);
      for (const [name, t] of Object.entries(ws.tables)) {
        if (['Statements', 'Firings', 'DisjointChecks'].includes(name)) continue;     // candidate rows follow the cast
        for (const f of t.fields.filter((x) => x.relatedTo === 'Things')) {
          for (const user of ws.rows(name).filter((r) => r[f.name] === id)) { ws.remove(name, user[t.key]); removed++; }
        }
      }
      ws.remove('Things', id); removed++;
    }
    return removed;
  }

  function integerValue(value) {   // the original page's own input check, unchanged
    if (!/^[+-]?\d+$/.test(value)) return null;
    const negative = value.charAt(0) === '-';
    const digits = value.replace(/^[+-]/, '').replace(/^0+(?=\d)/, '');
    return (negative && digits !== '0' ? '-' : '') + digits;
  }

  // A thing by the name a reader typed; a new name becomes a new individual,
  // with a portrait when the name is one a portrait answers to.
  function thingNamed(label) {
    const found = ws.rows('Things').find((thing) => thing.Label === label);
    if (found) return { thing: found, created: false };
    const base = label.replace(/[^A-Za-z0-9]+/g, '') || 'Thing';
    let id = base;
    for (let n = 2; ws.get('Things', id); n++) id = `${base}-${n}`;
    const alias = ws.get('PortraitAliases', label.toLowerCase().split(/\s+/).filter(Boolean).join(' '));
    const things = ws.rows('Things');
    const thing = ws.insert('Things', { ThingId: id, Label: label, Kind: 'individual', SortOrder: (things[things.length - 1]?.SortOrder ?? 0) + 1, Portrait: alias ? alias.Portrait : null });
    return { thing, created: true };
  }

  // A fact stated by its keys (a subject, a property, and a thing or a value): what the rulebook
  // has no row for yet gets its rows, the fact joins the list and is switched on. next is
  // nextNumbers(), read before anything changed; it is moved on, so several facts can follow.
  function stateFact(next, subjectId, prop, objectId, value) {
    const id = `${subjectId}|${prop.PropertyId}|${objectId ?? value}`;
    let candidates = null;
    if (!ws.get('Statements', id)) {
      // No row for this fact yet: a new name, a new literal value, or a link the structural candidates do not cover.
      const first = syncCandidates(ws, next.candidate);          // a new thing's structural candidates
      next.candidate = first.nextSortOrder;
      candidates = { added: first.added, removed: first.removed };
      if (!ws.get('Statements', id)) {
        ws.insert('Statements', { StatementId: id, Graph: ws.rows('Graphs')[0].GraphId, Subject: subjectId, Property: prop.PropertyId,
          ObjectThing: objectId ?? null, ObjectValue: objectId == null ? value : null, IsListed: false, IsBuiltIn: false, IsDetail: false,
          IsStated: false, ActivationSeq: 0, SortOrder: next.candidate++ });
        const more = syncCandidates(ws, next.candidate);          // and the ways a rule can read this fact
        next.candidate = more.nextSortOrder;
        candidates = { added: candidates.added + more.added + 1, removed: candidates.removed + more.removed };
      }
    }
    addToList(id, next);
    setFact(id, true, next);
    return { id, candidates };
  }

  // The Add fact form. Any name and any value: what the rulebook has no row for yet gets its rows.
  // `anyProperty`: the conversation (app/lib/discuss.mjs) states facts with every property the ontology has, not only the ones
  // her form offers.
  async function addFact(engine, { subject, property, object }, { anyProperty = false } = {}) {
    const s = String(subject ?? '').trim(), o0 = String(object ?? '').trim();
    const prop = ws.get('Properties', property);
    if (!prop || (!prop.IsUserAddable && !anyProperty)) throw new Error(`Not a property the form offers: ${property}`);
    const literal = prop.PropertyKind === 'datatype';
    if (!s || !o0 || (s === o0 && !literal)) return { added: false, message: null };
    let o = o0;
    if (prop.Datatype === 'xsd:integer') {
      o = integerValue(o0);
      if (o === null) return { added: false, message: fill(text('integer-error'), { field: prop.InputName }) };
    }
    const next = await nextNumbers(engine);
    const subj = thingNamed(s);
    const obj = literal ? null : thingNamed(o);
    const { candidates } = stateFact(next, subj.thing.ThingId, prop, literal ? null : obj.thing.ThingId, literal ? o : null);
    const message = prop.CurrentValueWording ? fill(text('form-replaced'), { subject: s, kind: prop.CurrentValueWording, value: o }) : '';
    return { added: true, message, candidates };
  }

  // An individual with no facts yet, by the name a reader gave it (the same one the Add fact form makes, with its candidates).
  async function addThing(engine, label) {
    const name = String(label ?? '').trim();
    if (!name) throw new Error('An individual needs a name');
    const next = await nextNumbers(engine);
    const { thing, created } = thingNamed(name);
    if (created) syncCandidates(ws, next.candidate);
    return { id: thing.ThingId, created };
  }

  return { page, tools, switchFact, switchRule, removeFact, removeThings, runScenario, addFact, addThing, stateFact, nextNumbers, text };
}
