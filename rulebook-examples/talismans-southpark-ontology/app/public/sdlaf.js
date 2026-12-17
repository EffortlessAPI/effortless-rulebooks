// The town: the same facts as the SDLAF model holds them.
//
// This page decides nothing about facts or rules. It draws the model's rows as the server gives
// them (every table, with the values the chosen engine computed), and what it shows of them is
// read from the model's own FactPatterns rows: which columns are attributes, which tables are
// links or records, which flags say "stated", "in effect", "concluded", "contradiction". A change
// made here is sent as an edit of the model's rows; the server states it as her facts, and every
// view of the town (her page, the ontology's tables, this one) then shows it its own way.
//
// What the page does itself is presentation: where a portrait stands in the graph, which line is
// solid or dashed, which facts sit together on a card, what is lit while you point at something.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = $('graph');
  let V = null;                                  // the view the server last gave
  let F = null;                                  // its facts, read off the rows through the patterns (readFacts)
  let G = null;                                  // the graph as last drawn: where everybody stands
  const TABS = ['people', 'relationships', 'model'];
  let tab = localStorage.getItem('southpark.town-tab') || 'people';
  if (!TABS.includes(tab)) tab = 'people';
  // Inside a stop of the line of stops (/v2/) this page is one of two things, and tab 4 of the previous app is
  // neither, so nothing below changes how that tab behaves:
  // ?frame=graph   the town's graph alone, on the right of every stop, where the town is edited by hand: a drag
  //                from one person to another draws the link to be, a menu says which link; a mark on each person
  //                opens their card; whoever no link names waits under the picture to be dragged in.
  // ?frame=tables  the whole model as the Postgres stop shows it: one table at a time, picked from a list, with
  //                the candidate rows nothing uses left out until asked for.
  const FRAMED = new URLSearchParams(location.search).get('frame');
  const GRAPH = FRAMED === 'graph', TABLES = FRAMED === 'tables', CARD = FRAMED === 'card';
  // ?frame=town: the Town panel alone (what the town runs, who is in it, which version it is), in a frame the stop's page puts over the street's side so the graph and
  // the facts beside it stay visible while a box is ticked (owner, 2026-12-13: "please move the town settings/versioning to the LEFT side of the screen").
  const TOWN = FRAMED === 'town', PANEL = GRAPH || TOWN;   // card: one individual's card, alone, in a frame of another page (the street's)
  if (TABLES) tab = 'model';
  let shownTable = window.RulebookAdmin.recall('town:@table') || null;                         // ?frame=tables: the table in view
  let onlyUsed = true;                           // ?frame=tables: candidate rows nothing uses are left out
  let popped = null;                             // ?frame=graph: the individual whose card is open over the graph
  // Beside a stop the key under the graph says what a hand does there (its own PageTexts row).
  if (GRAPH) for (const el of document.querySelectorAll('[data-text="key-help"]')) el.dataset.text = 'key-help-graph';
  let selected = null;                           // the individual picked in the graph or on a card
  const group = new Set();                       // the individuals gathered with Shift or Ctrl-click, or a box drawn on the canvas: dragged together (beside a stop)
  let lightKey = '';                             // what the pointer is on: 'rule:<id>', 'fact:<id>' or 'who:<id>'
  let drag = null;
  const moved = {};                              // individual -> [x, y], where a reader dragged it
  const drawn = new Set();                       // people and lines already shown once: a new one fades in
  let wore = new Set();                          // the badges the graph wore when it was last drawn

  // The header every page wears: the four tabs, Save, the engine, and More for the model (its own engines,
  // its workbook, its rulebook editor). ?backend= names an engine for one visit. An engine that cannot
  // compute the town says why, and the page stays with the one that can (load throws; the bar goes back).
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 4, form: 'sdlaf', engine: new URLSearchParams(location.search).get('backend'),
    onEngine: () => load(), reload: () => load(),
    quiet: () => !!drag || $('detail').open || !!document.getElementById('person-pop')?.open,
  });
  const T = (key, values = {}) => {
    if (V.texts[key] == null) throw new Error(`The SDLAF rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
    return V.texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  };
  // A name of the rulebook as the page says it: its own PageTexts row when it has one, the name itself otherwise.
  const worded = (key, name) => V.texts[key] ?? name;
  const words = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m, c) => ` ${c.toLowerCase()}`);
  // a count's words, for one or for many: the town's PageTexts row (`<key>`, and `<key>-one` for a count of one) when it
  // names the count, else the field's own name, its last word made singular for one ("1 stated marriage", never "1 schools")
  const ONE = { people: 'person', children: 'child' };
  const single = (w) => w.replace(/(\w+)$/, (m) => { const o = ONE[m.toLowerCase()]; return o ? (m[0] === m[0].toUpperCase() ? o[0].toUpperCase() + o.slice(1) : o) : m.replace(/ies$/, 'y').replace(/([^s])s$/, '$1'); });
  const countWords = (key, name, n) => (Number(n) === 1 ? V.texts[`${key}-one`] ?? single(worded(key, name)) : worded(key, name));
  // raw: a file's bytes, sent as they are (the Excel import).
  async function api(method, url, body, raw) {
    const headers = raw ? {} : { 'content-type': 'application/json' };
    headers['X-ERB-Backend'] = H.engine();
    const res = await fetch(url, { method, headers, body: raw || (body ? JSON.stringify(body) : undefined) });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = H.say;

  // ---- the model, as the patterns describe it
  const kind = (k) => V.patterns.filter((p) => p.Kind === k);
  const table = (name) => V.tables[name];
  const things = () => table(kind('things')[0].TableName);
  const worldTable = () => table(kind('switch')[0].TableName);
  const world = () => worldTable().rows[0];
  const worldKey = () => world()[worldTable().key];
  // A new row's link to the one world: the field of its table that points there.
  const worldLink = (t) => Object.fromEntries(t.fields.filter((f) => f.stored && f.relatedTo === worldTable().name).map((f) => [f.name, worldKey()]));
  const person = (id) => things().rows.find((r) => String(r[things().key]) === String(id));
  const nameOf = (id) => person(id)?.Label ?? id;
  const isBlank = (v) => v === null || v === undefined || v === '';
  const isNumber = (f) => ['integer', 'number'].includes(f.datatype);
  const factId = (s, p, o) => `${s}|${p}|${o}`;    // a fact's key, as her ontology gives it
  const classText = (p) => (isBlank(p.ObjectClass) ? p.Wording : `${p.Wording} ${p.ObjectClass}`);

  async function edit(edits) {
    say('');
    try {
      const r = await api('POST', '/api/sdlaf/edit', { edits });
      V = r.view;
      render();
      await H.refresh();   // the bar's count of what is unsaved
      if (TOWN) await loadVersions();      // and the panel's unsaved row
    } catch (e) { console.error(e); say(e.message, true); await load(); }
  }
  // A new property of the town, added on a card: her ontology's own way of adding one (the concept form's column, for a
  // person or for a school: the platform's mapping makes it), and every card can then state it.
  const camel = (text) => text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('');
  async function addProperty(form) {
    const label = form.querySelector('input[type="text"]').value.trim(), type = form.querySelector('input[type="radio"]:checked').value;
    const row = person(form.closest('.person').dataset.id), name = camel(label);
    if (!label) return;
    say('');
    try {
      if (!/^[a-z]/.test(name)) throw new Error(T('add-property-name'));
      const home = classesOf(row).some(({ c, state }) => c.ObjectClass === 'School' && state !== 'off') ? 'School' : 'Person';
      await api('POST', '/api/concepts/edit', [{ op: 'addColumn', table: home, name, label, ...(type === 'link' ? { object: 'Things' } : { datatype: type }) }]);
      await load();
      await H.refresh();
      say(T('add-property-done', { name: label }));
    } catch (e) { console.error(e); say(e.message, true); await load(); }
  }
  async function load() {
    V = await api('GET', '/api/sdlaf');
    render();
    if (TOWN && !load.versions) { load.versions = true; loadVersions(); }
  }

  // ---- which rule answers for a conclusion, and which count of the town rolls it up: both are
  // named on the conclusion's own FactPatterns row (Rule, CountField).
  const gates = (p) => kind('switch').filter((s) => s.Property === p.Rule);
  const rollup = (p) => worldTable().fields.find((f) => f.name === p.CountField);
  const ruleNames = (rules) => rules.map((r) => r.Wording).join(', ');
  // the rules behind a concluded chip or row, as the ids a rule switch lights (data-light="rule:<id>"): hovering a rule lights them
  const ruleAttr = (rules) => ` data-rules="${esc((rules || []).map((r) => r.Property).join(' '))}"`;
  const ruleIds = (rules) => rules.map((r) => r.Property).join(' ');

  // ---- the facts of the view: every stated link, every concluded one, every contradiction.
  // Each is a row whose flag the engine computed; the page only gathers them.
  function readFacts() {
    const rulesOf = new Map([...kind('conclusion'), ...kind('contradiction')].map((p) => [p.FactPatternId, gates(p)]));
    const clashes = [], clashing = new Set();
    for (const p of kind('contradiction')) {
      const [first, second] = String(p.Property).split('~');
      for (const r of table(p.TableName).rows) {
        if (r[p.FlagField] !== true) continue;
        const s = String(r[p.SubjectField]), o = String(r[p.ObjectField]);
        clashing.add(factId(s, first, o)).add(factId(s, second, o));
        clashes.push({ p, s, o, key: r[table(p.TableName).key], sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, rules: rulesOf.get(p.FactPatternId) });
      }
    }
    const facts = [];
    const links = new Map(otherLinks().map((l) => [l.Property, l]));
    const gather = (p, state) => {
      const t = table(p.TableName);
      for (const r of t.rows) {
        if (state === 'stated' ? !(isBlank(p.FlagField) || r[p.FlagField] === true) : r[p.FlagField] !== true) continue;
        if (isBlank(r[p.SubjectField]) || isBlank(r[p.ObjectField])) continue;
        // A table that holds the facts of several properties (the other facts): a link pattern is one property's rows; a conclusion
        // pattern reads the property from each row, and says it as that property does.
        let q = p;
        if (!isBlank(p.PropertyField)) {
          if (state === 'stated') { if (r[p.PropertyField] !== p.Property) continue; }
          else { const l = links.get(r[p.PropertyField]); if (!l) continue; q = { ...p, Property: l.Property, Wording: l.Wording, InverseWording: l.InverseWording }; }
        }
        // A relationship that is switched off is not in the town: what a rule would conclude about it is not drawn either (the pages check what is on).
        if (!isDefined(q.Property)) continue;
        const s = String(r[p.SubjectField]), o = String(r[p.ObjectField]), id = factId(s, q.Property, o);
        facts.push({ id, state, p: q, key: r[t.key], s, o, bad: clashing.has(id), rules: state === 'concluded' ? rulesOf.get(p.FactPatternId) : [] });
      }
    };
    for (const p of linkKinds()) gather(p, 'stated');
    for (const p of kind('conclusion')) if (isBlank(p.ObjectClass)) gather(p, 'concluded');
    return { facts, clashes, clashing, rulesOf, is: (id, state) => facts.some((f) => f.id === id && f.state === state) };
  }
  // What an individual is known to be: each class as stated, concluded or not known.
  const classesOf = (row) => [...kind('class').map((c) => {
    const conclusion = kind('conclusion').find((x) => x.Property === c.Property && x.ObjectClass === c.ObjectClass);
    const state = row[c.FlagField] === true ? 'stated' : (conclusion && row[conclusion.FlagField] === true ? 'concluded' : 'off');
    return { c, state, conclusion, rules: state === 'concluded' ? F.rulesOf.get(conclusion.FactPatternId) : [] };
  }),
  // A class the town defines (FactPatterns kind defined): concluded by its formula, never stated, and only shown while it holds.
  ...kind('defined').filter((c) => row[c.FlagField] === true && classOn(c)).map((c) => ({ c, state: 'defined', conclusion: c, rules: [] }))];
  // A class the town works out is computed from the facts whatever any switch says; the pages show it only while its switch (a field of the world row) is on.
  const classOn = (c) => isBlank(c.SwitchField) || world()?.[c.SwitchField] !== false;
  const className = (c) => worded(`class-name-${c.ObjectClass}`, c.ObjectClass);
  const clashesOf = (id) => F.clashes.filter((c) => c.s === id || c.o === id);

  // ---- her properties the model has no column for (FactPatterns kind properties: its ObjectField
  // words one, its FlagField says its values are individuals), and what is stated with them (kind
  // other: every stated fact the model has no home for, word for word).
  // Whether a property is part of the town's ontology now (FactPatterns kind definitions: a row per property a fact can be
  // stated with, its flag the switch). One that is not is offered nowhere; its facts are kept, none in effect.
  const definitions = () => kind('definitions').flatMap((p) => { const t = table(p.TableName); return t.rows.map((r) => ({ p, t, id: String(r[t.key]), label: r[p.ObjectField], on: r[p.FlagField] === true, sort: Number(r.SortOrder) || 0, group: r.PickGroup ?? null })); }).sort((a, b) => a.sort - b.sort);
  const isDefined = (property) => definitions().find((d) => d.id === property)?.on !== false;
  function otherProps() {
    return kind('properties').flatMap((p) => {
      const t = table(p.TableName);
      return t.rows.filter((r) => isDefined(String(r[t.key]))).map((r) => ({ id: String(r[t.key]), wording: r[p.ObjectField], individuals: r[p.FlagField] === true }));
    });
  }
  // A property of hers whose values are individuals (a sibling, a mentor) and that the model has no table for is a link like
  // any other: drawn on the graph, offered when one person is dropped on another, listed on the cards, stated and taken away
  // the same ways. It is stated as an other fact (kind other), so each is a link pattern made here from that row and its
  // property's: the same fields, with the property's own name.
  const otherLinks = () => otherProps().filter((op) => op.individuals).map((op) => {
    const o = kind('other')[0];
    return { FactPatternId: `other:${op.id}`, Kind: 'link', Property: op.id, Wording: op.wording, InverseWording: null, TableName: o.TableName, SubjectField: o.SubjectField, ObjectField: o.ObjectField,
      FlagField: null, PropertyField: o.PropertyField, SeqField: o.SeqField, IsAddition: false };
  });
  const linkKinds = () => [...kind('link').filter((p) => isDefined(p.Property)), ...otherLinks()];
  const patternById = (id) => [...V.patterns, ...otherLinks()].find((p) => p.FactPatternId === id);
  const otherFacts = (subject) => kind('other').flatMap((p) => {
    const t = table(p.TableName);
    return t.rows.filter((r) => String(r[p.SubjectField]) === subject).map((r) => ({ table: t.name, key: r[t.key], property: r[p.PropertyField], text: String(r[p.ObjectField]) }));
  });

  // ---- pictures: the linked image (the individual's lookups of its picture's row), with one crop for
  // everybody: as wide as the circle, from the top. Nothing is downloaded.
  function portraitOf(row) {
    if (isBlank(row.PortraitImage)) return null;
    return { DisplayName: row.PortraitName, Page: row.PortraitPage };
  }
  const initial = (row) => [...String(row.Label || row[things().key])][0].toUpperCase();
  function avatar(row, size = '') {
    if (!row) return '';
    if (!row.PortraitImage) return `<span class="avatar nopic ${size}" aria-hidden="true">${esc(initial(row))}</span>`;
    return `<span class="avatar ${size}" data-initial="${esc(initial(row))}" aria-hidden="true"><img src="${esc(row.PortraitImage)}" alt="" referrerpolicy="no-referrer" loading="lazy"></span>`;
  }
  // (the ids of the two ends, when they are individuals, ride on their names: data-who, which a page beside a stop is told of on hover)
  const who = (id) => (id == null ? '' : ` data-who="${esc(id)}"`);
  const triple = (s, wording, o, sid = null, oid = null) => `<span class="triple"><b${who(sid)}>${esc(s)}</b><i>${esc(wording)}</i><b${who(oid)}>${esc(o)}</b></span>`;
  // A derived value the explainer opens: hover it for its rule and the values it came from, down to what was stated.
  // The spec is the rulebook's own Table.Field and the row's key, as FactPatterns and the table's fields name them.
  const dag = (tableName, field, key, inner) => `<span data-er-dag="${esc(tableName)}.${esc(field)}" data-er-row="${esc(key)}">${inner}</span>`;
  // One of the town's own counts (a field of the one world row).
  const townCount = (fieldName, inner) => dag(worldTable().name, fieldName, worldKey(), inner);

  // =====================================================================================
  // The graph: everybody in town as a portrait, generations top to bottom. A stated link is
  // a solid line, a concluded one is dashed in the page's colour, a contradiction is red.
  // =====================================================================================
  // Beside the cards the graph is as wide as it is tall (a family tree); on a phone it stands taller, like hers.
  const twoColumns = window.matchMedia('(min-width: 981px)');
  const isWide = () => twoColumns.matches || $('stage').clientWidth >= 520;

  // Where each individual stands. Generations come from the links the model's lineage patterns name (a
  // parenthood: its subject stands a generation above its object, whichever end stated it and whatever
  // the rules say); everybody else stands with the first one a line joins them to.
  function layout(ids, edges, wide) {
    const order = new Map(ids.map((id, i) => [id, i]));
    const byOrder = (a, b) => order.get(a) - order.get(b);
    const lineages = kind('lineage');
    const above = new Map(), below = new Map();
    for (const p of lineages) {
      for (const r of table(p.TableName).rows) {
        const a = String(r[p.SubjectField]), b = String(r[p.ObjectField]);
        if (!order.has(a) || !order.has(b) || a === b) continue;
        above.set(b, [...new Set([...(above.get(b) || []), a])]);
        below.set(a, [...new Set([...(below.get(a) || []), b])]);
      }
    }
    const tier = new Map();
    const depth = (id, trail) => {
      if (tier.has(id)) return tier.get(id);
      if (trail.has(id)) return 0;                       // a circle of parents: stop here
      trail.add(id);
      const d = Math.max(-1, ...(above.get(id) || []).map((x) => depth(x, trail))) + 1;
      trail.delete(id);
      tier.set(id, d);
      return d;
    };
    const rooted = ids.filter((id) => above.has(id) || below.has(id));
    for (const id of rooted) depth(id, new Set());
    // Somebody with no parents here stands just above their own children (beside the other parent).
    for (const id of rooted) if (!above.has(id)) tier.set(id, Math.max(0, Math.min(...below.get(id).map((c) => tier.get(c))) - 1));

    const host = new Map(), placed = new Set(rooted);
    for (let grew = true; grew;) {
      grew = false;
      for (const e of edges) {
        const [a, b] = placed.has(e.s) && !placed.has(e.o) ? [e.s, e.o] : (placed.has(e.o) && !placed.has(e.s) ? [e.o, e.s] : []);
        if (!a) continue;
        host.set(b, a); placed.add(b); grew = true;
      }
    }
    const guests = (id) => ids.filter((g) => host.get(g) === id);
    // A place in each row: a parent stands over the middle of its children, a guest beside its host
    // (on a narrow screen, under a host that has nobody below it).
    const x = new Map(), row = new Map(), free = [];
    const put = (id, r, want) => { const at = Math.max(want, free[r] ?? -Infinity); x.set(id, at); row.set(id, r); free[r] = at + 1; };
    const settle = (id, beside) => {
      const mine = guests(id), r = row.get(id);
      mine.forEach((g, i) => {
        put(g, beside ? r : r + 1, beside ? x.get(id) + 1 + i : x.get(id) + i - (mine.length - 1) / 2);
        settle(g, true);
      });
    };
    const visit = (id) => {
      if (row.has(id)) return;
      const r = tier.get(id);
      row.set(id, r);                                       // met: a circle of parents stops here
      const children = (below.get(id) || []).slice().sort((a, b) => (guests(a).length - guests(b).length) || byOrder(a, b));
      for (const c of children) visit(c);
      const under = children.filter((c) => x.has(c) && row.get(c) > r).map((c) => x.get(c));
      put(id, r, under.length ? (Math.min(...under) + Math.max(...under)) / 2 : (free[r] ?? 0));
      settle(id, wide || children.length > 0);
    };
    for (const id of rooted.filter((n) => !above.has(n)).sort(byOrder)) visit(id);
    for (const id of rooted) visit(id);
    // Nobody links the rest to a family yet: they stand in rows of their own, underneath.
    const per = wide ? 6 : 3, left = Math.min(0, ...x.values()), last = Math.max(-1, ...row.values());
    ids.filter((id) => !x.has(id)).forEach((id, i) => { x.set(id, left + (i % per)); row.set(id, last + 1 + Math.floor(i / per)); });

    const gapX = wide ? 160 : 128, gapY = 154, top = 50;
    const from = Math.min(0, ...x.values()), span = Math.max(0, ...x.values()) - from;
    const W = Math.max(wide ? 600 : 360, span * gapX + 170);
    const H = top + Math.max(0, ...row.values()) * gapY + 86;
    const pos = {};
    for (const id of ids) pos[id] = [(W - span * gapX) / 2 + (x.get(id) - from) * gapX, top + row.get(id) * gapY];
    return { pos, W, H };
  }

  const twoLines = (name, x) => {
    const parts = name.split(' '), cut = Math.ceil(parts.length / 2);
    return `<tspan x="${x}">${esc(parts.slice(0, cut).join(' '))}</tspan><tspan x="${x}" dy="14">${esc(parts.slice(cut).join(' '))}</tspan>`;
  };
  // The street's markers, small, on a portrait (FactPatterns Badge): student, a graduation cap on blue at the lower left; bus, a white
  // bus on orange at the lower right (both as the street draws them); big, the big school's BIG sign across the bottom of its picture;
  // empty, an empty building's EMPTY sign in the same place (a school nobody attends is never big: the setting is at least one).
  const badgeSvg = (kind, x, y, r, title, fresh) => {
    const at = (dx) => `transform="translate(${(x + dx * r * 0.74).toFixed(1)} ${(y + r * 0.74).toFixed(1)}) scale(0.72)"`;
    if (kind === 'student') return `<g class="node-badge${fresh}" data-badge="student" ${at(-1)}>${title}<circle r="12.5" class="rim"/><circle r="10" fill="#1f4fd8"/>` +
      '<path d="M-4.5 0 V4 Q0 7 4.5 4 V0" fill="#fff"/><path d="M0 -6.5 L9 -2.2 L0 2 L-9 -2.2 Z" fill="#fff" stroke="#1f4fd8" stroke-width="0.6" stroke-linejoin="round"/>' +
      '<path d="M7.4 -1.4 V4.2" stroke="#ffc400" stroke-width="1.3" stroke-linecap="round"/><circle cx="7.4" cy="4.8" r="1.3" fill="#ffc400"/></g>';
    if (kind === 'bus') return `<g class="node-badge${fresh}" data-badge="bus" ${at(1)}>${title}<circle r="12.5" class="rim"/><circle r="10" fill="#ff6a00"/>` +
      '<rect x="-7.5" y="-5" width="15" height="9" rx="2.2" fill="#fff"/>' + [-5.5, -1.3, 2.9].map((wx) => `<rect x="${wx}" y="-3.4" width="3.2" height="3.2" rx="0.6" fill="#ff6a00"/>`).join('') +
      [-4.2, 4.2].map((wx) => `<circle cx="${wx}" cy="4.6" r="1.9" fill="#fff" stroke="#ff6a00" stroke-width="0.8"/>`).join('') + '</g>';
    if (kind === 'big') return `<g class="node-badge${fresh}" data-badge="big" transform="translate(${x} ${(y + r * 0.62).toFixed(1)})">${title}` +
      '<rect x="-16" y="-8.5" width="32" height="17" rx="4"/><text y="4.6" text-anchor="middle">BIG</text></g>';
    if (kind === 'empty') return `<g class="node-badge${fresh}" data-badge="empty" transform="translate(${x} ${(y + r * 0.62).toFixed(1)})">${title}` +
      '<rect x="-25" y="-8.5" width="50" height="17" rx="4"/><text y="4.6" text-anchor="middle">EMPTY</text></g>';
    return '';
  };
  const edgePoint = (c, r, toward) => {
    const dx = toward[0] - c[0], dy = toward[1] - c[1];
    if (!dx && !dy) return c.slice();
    const t = r / Math.hypot(dx, dy);
    return [c[0] + dx * t, c[1] + dy * t];
  };

  function drawGraph() {
    const t = things();
    const rows = t.rows.slice().sort((a, b) => (a.SortOrder ?? 0) - (b.SortOrder ?? 0));
    const people = rows.map((r) => String(r[t.key]));
    const said = new Set(people);
    const edges = F.facts.filter((f) => said.has(f.s) && said.has(f.o) && f.s !== f.o);
    // Beside a stop, what somebody is (stated, or concluded by Domain and range or Subclass) is drawn as on her
    // page: the class is a node of its own and "is a" a line to it, dashed while a rule concludes it.
    const classLabel = new Map();
    if (GRAPH) for (const row of rows.slice()) for (const k of classesOf(row)) {
      if (k.state !== 'stated' && k.state !== 'concluded') continue;
      const cid = `class:${k.c.ObjectClass}`;
      if (!classLabel.has(cid)) { classLabel.set(cid, k.c.ObjectClass); rows.push({ [t.key]: cid, Label: k.c.ObjectClass, isClass: true }); }
      edges.push({ id: `${row[t.key]}|${k.c.Property}|${k.c.ObjectClass}`, s: String(row[t.key]), o: cid, p: k.c, state: k.state, rules: k.rules, bad: false });
    }
    const ids = rows.map((r) => String(r[t.key]));
    const here = new Set(ids);
    if (selected && !here.has(selected)) selected = null;
    // Beside a stop, the picture holds whoever a link names; the others wait in a row under it, to be dragged in.
    const linked = new Set(edges.flatMap((e) => [e.s, e.o]));
    const waiting = GRAPH ? ids.filter((id) => !linked.has(id)) : [];
    const inPicture = GRAPH ? ids.filter((id) => linked.has(id)) : ids;
    const laid = inPicture.length ? layout(inPicture, edges, isWide()) : { pos: {}, W: isWide() ? 600 : 360, H: 60 };
    const pos = laid.pos, W = laid.W;
    let H = laid.H;
    const radius = Object.fromEntries(rows.map((r) => [String(r[t.key]), waiting.includes(String(r[t.key])) ? 20 : r.PortraitImage ? 31 : 25]));
    const benchTop = H;
    if (waiting.length) {
      const per = Math.max(1, Math.floor((W - 40) / 84));
      waiting.forEach((id, i) => { pos[id] = [42 + (i % per) * 84 + (W - 40 - Math.min(per, waiting.length) * 84) / 2, benchTop + 52 + Math.floor(i / per) * 84]; });
      H = benchTop + 30 + Math.ceil(waiting.length / per) * 84;
    }
    // The picture grows downward to hold whoever is dragged below it (and shrinks back when they are brought up again).
    for (const id of ids) if (moved[id]) H = Math.max(H, Math.min(2400, moved[id][1] + radius[id] + 36));
    for (const id of ids) {
      if (!moved[id]) continue;
      const r = radius[id];
      pos[id] = [Math.max(r + 4, Math.min(W - r - 4, moved[id][0])), Math.max(r + 4, Math.min(H - r - 36, moved[id][1]))];
    }
    G = { pos, radius, W, H, classes: new Set(classLabel.keys()) };
    const before = new Set(drawn);                 // what the last drawing showed: anything else fades in
    const woreBefore = wore; wore = new Set();     // the badges of the last drawing: one put on since pops in, every time
    drawn.clear();

    const near = new Set(selected ? [selected] : []);
    if (selected) for (const e of edges) { if (e.s === selected) near.add(e.o); if (e.o === selected) near.add(e.s); }
    const inClash = new Set(F.clashes.flatMap((c) => [c.s, c.o]));

    const marker = (id, size, colour) => `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="${size}" markerHeight="${size}" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${colour}"/></marker>`;
    const bench = waiting.length ? `<g class="bench"><line x1="16" y1="${benchTop + 4}" x2="${W - 16}" y2="${benchTop + 4}"/><text x="16" y="${benchTop + 22}">${esc(T('bench-title'))}</text></g>` : '';
    let out = `<defs>${marker('arrow-stated', 7, 'var(--ink)')}${marker('arrow-concluded', 6, 'var(--fx)')}${marker('arrow-bad', 5, 'var(--alarm)')}${marker('arrow-rubber', 6, 'var(--fx)')}` +
      ids.map((id, i) => `<clipPath id="face-${i}" clipPathUnits="userSpaceOnUse"><circle cx="${pos[id][0]}" cy="${pos[id][1]}" r="${radius[id] - 1}"/></clipPath>`).join('') + '</defs>';

    // A line's label looks for a place along its line that is clear of the people, their names and the labels before it.
    const taken = rows.flatMap((row) => {
      const id = String(row[t.key]), [x, y] = pos[id], r = radius[id], w = Math.min(row.Label.length, 14) * 7 + 10;
      return [[x - r - 4, y - r - 4, x + r + 4, y + r + 4], [x - w / 2, y + r + 3, x + w / 2, y + r + 32]];
    });
    const overlap = (b) => taken.reduce((n, o) => n + Math.max(0, Math.min(b[2], o[2]) - Math.max(b[0], o[0])) * Math.max(0, Math.min(b[3], o[3]) - Math.max(b[1], o[1])), 0);
    // The lines. Two people can be joined by several: they fan out, and a line that would run
    // through somebody standing between its ends bends round them.
    const pairs = new Map();
    for (const e of edges) { const k = e.s < e.o ? `${e.s}\n${e.o}` : `${e.o}\n${e.s}`; pairs.set(k, [...(pairs.get(k) || []), e]); }
    for (const [k, group] of pairs) {
      const [ka, kb] = k.split('\n'), A = pos[ka], B = pos[kb];
      const vx = B[0] - A[0], vy = B[1] - A[1], len = Math.hypot(vx, vy) || 1, px = -vy / len, py = vx / len;
      let bow = 0;
      for (const id of ids) {
        if (id === ka || id === kb) continue;
        const N = pos[id], along = ((N[0] - A[0]) * vx + (N[1] - A[1]) * vy) / (len * len);
        if (along < 0.08 || along > 0.92) continue;
        const side = (N[0] - A[0]) * px + (N[1] - A[1]) * py, room = radius[id] + 50 - Math.abs(side);
        if (room <= 0) continue;
        const away = side > 0.5 ? -1 : (side < -0.5 ? 1 : (py > 0 ? -1 : 1));    // somebody right on the line: go over them
        const need = away * room / (4 * along * (1 - along));
        if (Math.abs(need) > Math.abs(bow)) bow = need;
      }
      group.forEach((e, i) => {
        const fan = (i - (group.length - 1) / 2) * 32, off = bow + fan;
        const c = [(A[0] + B[0]) / 2 + px * off * 2, (A[1] + B[1]) / 2 + py * off * 2];
        const a = edgePoint(A, radius[ka], c), b = edgePoint(B, radius[kb], c);
        const [from, to] = e.s === ka ? [a, b] : [b, a];
        const at = group.length === 1 ? 0.5 : 0.5 + (i - (group.length - 1) / 2) * (0.36 / (group.length - 1));
        const lift = Math.sign(fan) * 7, half = e.p.Wording.length * 2.9 + 4;      // a label sits on the outer side of its own line
        let best = null;
        for (const step of [0, -0.13, 0.13, -0.25, 0.25]) {
          const u = Math.max(0.16, Math.min(0.84, at + step));
          const x = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u ** 2 * b[0] + px * lift, y = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u ** 2 * b[1] + py * lift;
          const box = [x - half, y - 8, x + half, y + 6], cost = overlap(box);
          if (!best || cost < best.cost) best = { x, y, box, cost };
          if (!cost) break;
        }
        taken.push(best.box);
        const lx = best.x, ly = best.y;
        const sentence = `${nameOf(e.s)} ${e.p.Wording} ${classLabel.get(e.o) ?? nameOf(e.o)}`;
        const why = e.state === 'stated' ? T('stated-tag') : T('concluded-by', { rule: ruleNames(e.rules) });
        const key = `${e.state} ${e.id}`;
        const cls = ['edge', e.state === 'concluded' ? 'con' : '', e.bad ? 'bad' : '', selected && e.s !== selected && e.o !== selected ? 'dim' : '', selected && (e.s === selected || e.o === selected) ? 'incident' : '', before.has(key) ? '' : 'fresh'].filter(Boolean).join(' ');
        drawn.add(key);
        const d = `M${from[0].toFixed(1)} ${from[1].toFixed(1)}Q${c[0].toFixed(1)} ${c[1].toFixed(1)} ${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
        out += `<g class="${cls}" data-edge="${esc(e.id)}" data-state="${e.state}" data-s="${esc(e.s)}" data-o="${esc(e.o)}" data-rules="${esc(ruleIds(e.rules))}">` +
          `<title>${esc(`${sentence} · ${why}`)}</title><path d="${d}" marker-end="url(#arrow-${e.bad ? 'bad' : e.state})"/><path class="hit" d="${d}"/>` +
          `<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle">${esc(e.p.Wording)}</text></g>`;
      });
    }

    // The people: the same portrait circles as her graph, with what each is known to be underneath.
    let valuesOf = '';
    rows.forEach((row, i) => {
      const id = String(row[t.key]), [x, y] = pos[id], r = radius[id];
      const classes = classesOf(row).filter((c) => c.state !== 'off');
      // What is said of them that is a value, not a link to somebody: an attribute of their own row, a record in effect.
      const values = [
        ...kind('attribute').filter((a) => !isBlank(row[a.ObjectField])).map((a) => [a.Wording, row[a.ObjectField]]),
        ...kind('record').flatMap((p) => table(p.TableName).rows.filter((x) => x[p.SubjectField] === id && x[p.InEffectField] === true).map((x) => [p.Wording, x[p.ObjectField]])),
      ];
      const known = [...classes.map((c) => (c.state === 'defined' ? `${c.c.Wording} ${className(c.c)}` : classText(c.c))), ...values.map((v) => v.join(' '))];
      // Beside a stop, whoever is picked shows their values beside them (her page draws each as a node of its own).
      if (GRAPH && selected === id && values.length) {
        const w = Math.max(...values.map(([p, v]) => `${p} ${v}`.length)) * 6.1 + 16, h = values.length * 15 + 8;
        const left = x + r + 12 + w > W ? x - r - 12 - w : x + r + 12, top = Math.max(4, Math.min(H - h - 4, y - h / 2));
        valuesOf = `<g class="node-values" data-values-of="${esc(id)}"><rect x="${left}" y="${top}" width="${w}" height="${h}" rx="7"/>` +
          values.map(([p, v], n) => `<text x="${left + 8}" y="${top + 16 + n * 15}">${esc(p)} <tspan>${esc(v)}</tspan></text>`).join('') + '</g>';
      }
      // Beside a stop: the ring round an individual, where a link to somebody is drawn from (the middle moves them),
      // and the mark that opens their card (their name, what they are, their facts) over the graph.
      const more = !GRAPH || row.isClass ? '' : `<circle class="ring" data-link-from="${esc(id)}" cx="${x}" cy="${y}" r="${r + 6}"><title>${esc(T('link-from', { name: row.Label }))}</title></circle><g class="node-edit" data-edit-person="${esc(id)}" role="button" aria-label="${esc(T('node-edit', { name: row.Label }))}"><title>${esc(T('node-edit', { name: row.Label }))}</title>` +
        `<circle cx="${x + r * 0.74}" cy="${y - r * 0.74}" r="9"/><path d="M${x + r * 0.74 - 4} ${y - r * 0.74 + 4}l1-3.4 5.2-5.2 2.4 2.4-5.2 5.2z"/></g>`;
      const cls = ['node', row.isClass ? 'class-node' : '', waiting.includes(id) ? 'waiting' : '', row.PortraitImage ? 'has-picture' : 'nopic', selected === id ? 'sel' : '', group.has(id) ? 'grouped' : '', selected && !near.has(id) ? 'dim' : '', selected && selected !== id && near.has(id) ? 'near' : '', inClash.has(id) ? 'bad' : '', classes.some((c) => c.state === 'defined' && kind('defined').find((d) => d === c.c)?.CountField) ? 'defined' : '', before.has(`who ${id}`) ? '' : 'fresh'].filter(Boolean).join(' ');
      drawn.add(`who ${id}`);
      const letter = `<text class="initial"${row.PortraitImage ? ' style="display:none"' : ''} x="${x}" y="${y + 7}" text-anchor="middle">${esc(initial(row))}</text>`;
      const face = !row.PortraitImage ? '' : `<circle class="picture-backdrop" cx="${x}" cy="${y}" r="${r}"/><g class="node-picture" clip-path="url(#face-${i})" aria-hidden="true">` +
        `<image href="${esc(row.PortraitImage)}" x="${x - r}" y="${y - r}" width="${r * 2}" height="${r * 2}" preserveAspectRatio="xMidYMin slice"/></g>`;
      const long = row.Label.split(' ').length > 2;
      const nameY = y + r + 15;
      const under = GRAPH ? classes.filter((c) => c.state === 'defined') : classes;   // beside a stop the other classes are nodes
      const kinds = under.length ? `<text class="kind" x="${x}" y="${nameY + (long ? 27 : 13)}" text-anchor="middle">` +
        under.map((c, n) => `${n ? '<tspan> · </tspan>' : ''}<tspan class="${c.state}">${esc(c.state === 'defined' ? className(c.c) : c.c.ObjectClass)}</tspan>`).join('') + '</text>' : '';
      // Beside a stop each individual wears the street's markers while their class holds (FactPatterns Badge): a cap, a bus, a big
      // school's BIG sign, so every stop shows the same state as the street, and a change shows on it at once.
      const marks = !GRAPH || row.isClass ? '' : classes.filter((c) => !isBlank(c.c.Badge)).map((c) => {
        const b = c.c.Badge, key = `${id} ${b}`, fresh = woreBefore.has(key) ? '' : ' fresh';
        wore.add(key);
        return badgeSvg(b, x, y, r, `<title>${esc(`${row.Label}: ${className(c.c)}`)}</title>`, fresh);
      }).join('');
      out += `<g class="${cls}" data-node="${esc(id)}" data-rules="${esc(ruleIds(classes.flatMap((c) => c.rules)))}" tabindex="0" role="button" aria-pressed="${selected === id}" aria-label="${esc(row.Label)}">` +
        `<title>${esc([row.Label, ...known].join(' · '))}</title>${face}<circle class="shape" cx="${x}" cy="${y}" r="${r}"/>${letter}` +
        `<text x="${x}" y="${nameY}" text-anchor="middle">${long ? twoLines(row.Label, x) : esc(row.Label)}</text>${kinds}${marks}${more}</g>`;
    });
    out += bench + valuesOf;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');       // the picture is at the top of its room, never centred in it
    svg.setAttribute('aria-label', T('aria-graph', { summary: world().Summary }));
    svg.innerHTML = out;
    applyLight();
  }

  // What the pointer is on lights its part of the graph: a rule's conclusions, one conclusion, one person.
  function applyLight() {
    const [what, ...rest] = lightKey.split(':'), value = rest.join(':');
    const lit = new Set();
    for (const g of svg.querySelectorAll('.edge, .node')) {
      const mine = what === 'rule' ? (g.getAttribute('data-rules') || '').split(' ').includes(value)
        : (what === 'fact' ? g.getAttribute('data-edge') === value : false);          // a stated fact lights its link as a concluded one does
      if (mine) lit.add(g);
    }
    const ends = new Set([...lit].flatMap((g) => [g.getAttribute('data-s'), g.getAttribute('data-o')]));
    if (what === 'fact') ends.add(value.split('|')[0]);
    if (lit.size || what === 'fact') for (const g of svg.querySelectorAll('.node')) if (ends.has(g.getAttribute('data-node'))) lit.add(g);
    svg.classList.toggle('lighting', lit.size > 0);
    for (const g of svg.querySelectorAll('.edge, .node')) {
      g.classList.toggle('lit', lit.has(g));
      g.classList.toggle('hot', what === 'who' && g.getAttribute('data-node') === value);
    }
    // A rule hovered lights what it concluded on the cards and in What follows, not only in the tree.
    const rule = what === 'rule' ? value : null;
    document.body.classList.toggle('rule-lighting', !!rule);
    for (const el of document.querySelectorAll('.chip[data-rules], #inferences li[data-rules]')) el.classList.toggle('rule-lit', !!rule && el.dataset.rules.split(' ').includes(rule));
    groupLit();
  }
  // Beside a stop the lines of What is stated, What follows and What is defined are lit two ways: by a rule pointed at
  // (rule-lit), and by what is picked there. A click on a name picks that individual, a click on the rest of a line (its
  // predicate) picks that one fact; a click on another picks that one instead, a Ctrl-click (or Command-click) adds it to what
  // is picked or takes it away, a click on the only one picked lets it go, and Escape lets everything go. What is picked stays
  // as though it were pointed at: its lines are lit here (an individual's: every line that names it, the ones that say what it is too) and the page on the other
  // side draws its links (tellBeside). Lit lines next to each other are one box: the first of a run has its top edge, the last
  // its bottom one (hl-first, hl-last; the box is v2/framed.css), so a film can point at several facts at once.
  const picks = new Set();                             // 'who:<id>' and 'fact:<id>'
  // The individuals and the facts picked here, with the person picked on the graph (select), as two sets.
  function picked() {
    const who = new Set([...picks].filter((k) => k.startsWith('who:')).map((k) => k.slice('who:'.length)));
    if (selected && !(G && G.classes.has(selected))) who.add(selected);
    return { who, facts: new Set([...picks].filter((k) => k.startsWith('fact:')).map((k) => k.slice('fact:'.length))) };
  }
  function groupLit() {
    const { who, facts } = picked();
    // A line is lit when it is a fact picked, or names an individual picked: as the subject or the object of a fact (its id is subject|property|object,
    // so "South Park Elementary is a School" names the school as well as "Stan attends South Park Elementary" does), or a line the town defines
    // for it (who:<id>: "South Park Elementary is a Big school").
    const isPicked = (li) => {
      const k = li.dataset.light || '';
      if (k.startsWith('who:')) return who.has(k.slice(4));
      if (!k.startsWith('fact:')) return false;
      const id = k.slice(5), [subject, , ...object] = id.split('|');
      return facts.has(id) || who.has(subject) || who.has(object.join('|'));
    };
    for (const name of document.querySelectorAll('.follows [data-who]')) name.classList.toggle('picked', who.has(name.dataset.who));
    for (const ul of document.querySelectorAll('.follows ul.inferred')) {
      const lines = [...ul.children], mine = lines.map(isPicked), on = lines.map((li, i) => li.classList.contains('rule-lit') || mine[i]);
      lines.forEach((li, i) => {
        li.classList.toggle('marked', mine[i]);
        li.classList.toggle('hl', on[i]);
        li.classList.toggle('hl-first', on[i] && !on[i - 1]);
        li.classList.toggle('hl-last', on[i] && !on[i + 1]);
      });
    }
    tellBeside();
  }

  // Picking somebody: the graph marks them and who they are linked to, and their card comes into view.
  function select(id, from) {
    selected = selected === id ? null : id;
    drawGraph();
    markSelected();
    // Beside a stop: the page on the other side finds whoever was picked (or lets go).
    if (GRAPH && from === 'graph') {
      const isClass = selected && G.classes.has(selected), name = isClass ? selected.slice('class:'.length) : selected;
      parent.postMessage({ type: 'erb-select', id: name, label: selected && !isClass ? nameOf(selected) : name }, location.origin);
    }
    if (!selected) return;
    const target = tab === 'people' ? document.querySelector(`.person[data-id="${CSS.escape(selected)}"]`) : document.querySelector('.linkrow.sel');
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (from === 'graph' && target) target.scrollIntoView({ behavior, block: 'nearest' });
    if (from === 'card' && $('stage').getBoundingClientRect().bottom < 80) $('stage').scrollIntoView({ behavior, block: 'start' });
  }
  function markSelected() {
    for (const el of document.querySelectorAll('.person')) {
      el.classList.toggle('sel', el.dataset.id === selected);
      el.querySelector('[data-select]')?.setAttribute('aria-pressed', String(el.dataset.id === selected));
    }
    for (const el of document.querySelectorAll('.linkrow')) el.classList.toggle('sel', !!selected && (el.dataset.s === selected || el.dataset.o === selected));
  }

  // ---- the town in numbers, her five rules, and what follows from them
  function renderWorld() {
    const w = world(), fields = worldTable().fields;
    const outcomes = [...kind('conclusion'), ...kind('contradiction')];
    const counted = new Map(outcomes.map((p) => [p.FactPatternId, rollup(p)]));
    const countName = (f) => words(f.name.replace(/^CountOf/, ''));
    // The headline: the town's totals, as its FactPatterns rows name them.
    $('headline').innerHTML = kind('total').map((p) => {
      const f = fields.find((x) => x.name === p.ObjectField);
      const cls = p.Property === 'concluded' ? 'concluded' : p.Property === 'contradiction' ? `clash${w[f.name] > 0 ? ' some' : ''}` : '';
      return `<div class="${cls}" title="${esc(f.description)}"><dt>${esc(p.Wording)}</dt><dd>${townCount(f.name, esc(w[f.name]))}</dd></div>`;
    }).join('');
    // Beside a stop the rule switches stay under the graph and what follows is a list beside it; the how-to is one
    // pop-up, opened from the question mark.
    if (GRAPH) { const bar = document.querySelector('.follows-bar'); if (bar) bar.title = T('follows-resize'); }
    if (GRAPH && !document.getElementById('graph-bar')) {
      const bar = document.createElement('div');
      bar.id = 'graph-bar'; bar.className = 'graph-bar';
      // The graph's bar, in the top right corner: a plus that brings up the portraits nobody wears yet (to add someone to the canvas), the gear (the
      // relationships and rules that can be used, as a thumbnail) and the how-to. The gear is beside the plus, like every other control of the experience
      // (owner, 2026-12-15: "Move the settings button up to the top right corner next to the add people"); until then it was alone in the bottom right
      // corner of the frame and opened upward. Its pop-up opens under the bar, as the plus's does.
      bar.innerHTML = `<span class="join-wrap"><button type="button" id="join-open" class="pop-open quiet plus" aria-expanded="false" aria-controls="join-pop" title="${esc(T('join-title'))}" aria-label="${esc(T('join-title'))}">+</button><div id="join-pop" class="join-pop" hidden></div></span>` +
        `<span class="join-wrap"><button type="button" id="props-open" class="pop-open quiet gear" aria-expanded="false" aria-controls="props-pop">⚙</button><div id="props-pop" class="join-pop props-pop" hidden></div></span>` +
        `<button type="button" class="pop-open quiet" data-pop="help" aria-expanded="false" title="${esc(T('pop-help'))}" aria-label="${esc(T('pop-help'))}">?</button>`;
      $('headline').after(bar);
    }
    // A contradiction is an alarm; so is a conclusion the rounds did not reach (a pending pattern's count), never passed over.
    $('alarms').innerHTML = F.clashes.map((c) => `<div class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</div>`).join('') +
      kind('pending').filter((p) => w[p.ObjectField] > 0).map((p) => `<div class="alarm pending">${townCount(p.ObjectField, esc(T('incomplete-note', { count: w[p.ObjectField], what: p.Wording })))}</div>`).join('');

    // Each rule is her checkbox, with what it concludes right now: one count per kind of conclusion it answers for.
    const effectsOf = (p) => outcomes.filter((o) => F.rulesOf.get(o.FactPatternId).includes(p)).map((o) => {
      const count = counted.get(o.FactPatternId), n = count ? w[count.name] : null;
      return `<span class="effect${o.Kind === 'contradiction' ? ' clash' : ''}${n > 0 ? ' some' : ''}" title="${esc(count ? count.description : '')}">${n === null ? '' : `<b>${townCount(count.name, esc(n))}</b> `}${esc(classText(o))}</span>`;
    }).join('');
    ruleEffectsOf = effectsOf;
    const ruleRow = (p) => {
      const f = fields.find((x) => x.name === p.ObjectField);
      const effects = effectsOf(p);
      // Its hover: what the rule does, and (beside a stop) the relationships it touches: the ERBTables rows where its AxiomColumn is set.
      const touches = PANEL && !isBlank(p.AxiomColumn) ? table('ERBTables').rows.filter((r) => String(p.AxiomColumn).split(/,\s*/).some((c) => !isBlank(r[c]) && r[c] !== false)).map((r) => r.OntologyLabel || r.TableName) : [];
      const hover = `${T('pick-kind-rule', { field: `${worldTable().name}.${p.ObjectField}` })} · ${f.description}${touches.length ? ` · ${T('town-reads', { what: touches.join(', ') })}` : ''}${templateLine('rule', p.Property)}`;
      return `<li data-light="rule:${esc(p.Property)}"><label class="row" title="${esc(PANEL ? hover : f.description)}"><input type="checkbox" data-rule="${esc(p.ObjectField)}" ${w[p.ObjectField] ? 'checked' : ''}>` +
        `<span><span class="rule-name">${esc(p.Wording)}</span><span class="rule-desc">${esc(f.description)}</span>` +
        `<span class="effects" aria-label="${esc(T('rule-effects', { rule: p.Wording }))}">${effects}</span></span></label></li>`;
    };
    ruleChipOf = ruleRow;      // the pop-up draws each rule's chip inside its group
    if (GRAPH) { renderPlus(); renderProps(); }
    if (TOWN) renderTownPop();
    // Her five rules, then the ones this rebuild added (the switch's own pattern row says which: IsAddition).
    const hers = kind('switch').filter((p) => p.IsAddition !== true), added = kind('switch').filter((p) => p.IsAddition === true);
    // The town's settings (FactPatterns kind setting: a stored value of the world row), each beside the classes it defines
    // and how many hold now. A setting is a value the rulebook reads, never a line of code.
    const settingRow = (p) => {
      const f = fields.find((x) => x.name === p.ObjectField);
      const effects = kind('defined').filter((d) => d.CountField && fields.some((x) => x.name === d.CountField)).map((d) =>
        `<span class="effect${w[d.CountField] > 0 ? ' some' : ''}"><b>${townCount(d.CountField, esc(w[d.CountField]))}</b> ${esc(className(d))}</span>`).join('');
      return `<li class="setting"><label class="row" title="${esc(f.description)}"><span><span class="rule-name">${esc(p.Wording)}</span>` +
        `<input type="number" min="0" class="setting-value" data-setting="${esc(p.ObjectField)}" value="${esc(w[p.ObjectField] ?? '')}" aria-label="${esc(p.Wording)}">` +
        `<span class="effects">${effects}</span></span></label></li>`;
    };
    $('rules').innerHTML = hers.map(ruleRow).join('') +
      (added.length ? `<li class="rules-added"><span>${esc(T('rules-added-title'))}</span></li>` + added.map(ruleRow).join('') : '') +
      (!PANEL && kind('setting').length ? `<li class="rules-added"><span>${esc(T('settings-title'))}</span></li>` + kind('setting').map(settingRow).join('') : '');

    // The lists are in alphabetical order, by the sentence each says, so a fact is where you look for it.
    const alpha = (a, b) => a.sort.localeCompare(b.sort, undefined, { sensitivity: 'base', numeric: true });
    const by = (rules) => (rules.length ? `<span class="by" title="${esc(T('concluded-by', { rule: ruleNames(rules) }))}">${esc(ruleNames(rules))}</span>` : '');
    const clashes = F.clashes.map((c) => `<li class="clash"><span>${dag(c.p.TableName, c.p.FlagField, c.key, esc(T('contradiction', { sentence: c.sentence })))}</span><span class="by">${esc(ruleNames(c.rules))}</span></li>`);
    const concluded = V.conclusions.map((id) => {
      const [s, p, o] = id.split('|');
      // The flag that says "concluded" on the row that holds the fact: a link's row, or the individual's own for a class.
      // Two rules can conclude one kind of fact (an ancestor: a parent, or an ancestor of an ancestor): the pattern is the one whose flag is set.
      const fact = F.facts.find((x) => x.id === id && x.state === 'concluded');
      const pattern = fact ? fact.p : kind('conclusion').find((x) => x.Property === p && (isBlank(x.ObjectClass) || x.ObjectClass === o));
      const rules = pattern ? F.rulesOf.get(pattern.FactPatternId) : [];
      const ofClass = pattern && !isBlank(pattern.ObjectClass);
      const sentence = triple(nameOf(s), pattern ? pattern.Wording : p, ofClass ? pattern.ObjectClass : nameOf(o), s, ofClass ? null : o);
      const key = fact ? fact.key : (pattern && !isBlank(pattern.ObjectClass) ? s : null);
      // Why: the rules that concluded it, each as the rulebook describes it (hover, after a pause).
      const why = [rules.length ? T('concluded-by', { rule: ruleNames(rules) }) : '', ...rules.map((r) => fields.find((f) => f.name === r.ObjectField)?.description)].filter(Boolean).join(' ');
      return { sort: `${nameOf(s)} ${pattern ? pattern.Wording : p} ${pattern && !isBlank(pattern.ObjectClass) ? pattern.ObjectClass : nameOf(o)}`, html: `<li data-light="fact:${esc(id)}"${ruleAttr(rules)} title="${esc(why)}">${key === null ? sentence : dag((fact ? fact.p : pattern).TableName, (fact ? fact.p : pattern).FlagField, key, sentence)}${by(rules)}</li>` };
    }).sort(alpha).map((x) => x.html);
    // The facts that are on, above what follows from them: each stated fact in effect, as a sentence (hover: it is stated).
    const stated = F.facts.filter((f) => f.state === 'stated').map((f) => {
      const sentence = triple(nameOf(f.s), f.p.Wording, !isBlank(f.p.ObjectClass) ? f.p.ObjectClass : nameOf(f.o), f.s, !isBlank(f.p.ObjectClass) ? null : f.o);
      return { sort: `${nameOf(f.s)} ${f.p.Wording} ${!isBlank(f.p.ObjectClass) ? f.p.ObjectClass : nameOf(f.o)}`, html: `<li data-light="fact:${esc(f.id)}" title="${esc(T('stated-tag'))}">${sentence}</li>` };
    });
    // And every other stated fact, not only the links (owner, 2026-12-13: Stan stated a Student was counted and not listed): a class stated of
    // somebody, a value of theirs (an age; a grade level or a role in effect), and a value of a property the model has no column for (the latest one).
    const said = (sid, wording, value, property) => stated.push({ sort: `${nameOf(sid)} ${wording} ${value}`, html: `<li data-light="fact:${esc(factId(sid, property, value))}" title="${esc(T('stated-tag'))}">${triple(nameOf(sid), wording, String(value), sid, null)}</li>` });
    for (const r of things().rows) {
      const sid = String(r[things().key]);
      for (const c of kind('class')) if (r[c.FlagField] === true) said(sid, c.Wording, c.ObjectClass, c.Property);
      for (const a of kind('attribute')) if (!isBlank(r[a.ObjectField])) said(sid, a.Wording, r[a.ObjectField], a.Property);
    }
    for (const p of kind('record')) for (const r of table(p.TableName).rows) if (r[p.InEffectField] === true) said(String(r[p.SubjectField]), p.Wording, r[p.ObjectField], p.Property);
    const values = new Map(otherProps().filter((op) => !op.individuals).map((op) => [op.id, op]));
    for (const o of kind('other')) {
      const latest = new Map();
      for (const r of table(o.TableName).rows) {
        if (!values.has(r[o.PropertyField])) continue;
        const k = `${r[o.SubjectField]}|${r[o.PropertyField]}`;
        if (!latest.has(k) || Number(r[o.SeqField]) >= Number(latest.get(k)[o.SeqField])) latest.set(k, r);
      }
      for (const r of latest.values()) said(String(r[o.SubjectField]), values.get(r[o.PropertyField]).wording, r[o.ObjectField], r[o.PropertyField]);
    }
    stated.sort(alpha);
    const statedHtml = stated.map((x) => x.html);
    $('stated-title').hidden = $('stated').hidden = !statedHtml.length;
    $('stated').innerHTML = statedHtml.join('');
    $('inferences').innerHTML = [...clashes, ...concluded].join('') || `<li class="none">${esc(T('none-concluded'))}</li>`;
    // What the town defines (FactPatterns kind defined: a class its own formulas decide, never stated and never concluded
    // by a rule): each individual that is one now, as a sentence of its own, under What follows.
    const defined = kind('defined').filter(classOn).flatMap((c) => things().rows.filter((r) => r[c.FlagField] === true).map((r) => {
      const id = String(r[things().key]);
      // How: the field the town's rulebook decides it by, as the rulebook describes it (hover, after a pause).
      const how = table(c.TableName).fields.find((f) => f.name === c.FlagField)?.description ?? '';
      return { sort: `${r.Label} ${c.Wording} ${className(c)}`, html: `<li data-light="who:${esc(id)}" title="${esc(how)}">${dag(c.TableName, c.FlagField, id, triple(esc(r.Label), c.Wording, className(c), id))}</li>` };
    })).sort(alpha).map((x) => x.html);
    $('defined-title').hidden = $('defined').hidden = !defined.length;
    $('defined').innerHTML = defined.join('');
    document.querySelector('.town-grid').classList.toggle('nothing-follows', !stated.length && !concluded.length && !clashes.length && !defined.length);

    // The rest of the town's counts (the ones a rule already shows are beside that rule).
    const shown = new Set([...counted.values()].filter(Boolean).map((f) => f.name));
    $('counts').innerHTML = fields.filter((f) => f.type === 'aggregation' && w[f.name] > 0 && !shown.has(f.name))
      .map((f) => `<li title="${esc(f.description)}"><b>${townCount(f.name, esc(w[f.name]))}</b> ${esc(countWords(`count-${f.name}`, countName(f).toLowerCase(), w[f.name]))}</li>`).join('');

    const credited = new Map(things().rows.map(portraitOf).filter((p) => p && p.Page).map((p) => [p.Page, p]));
    $('credits').innerHTML = [...credited.values()].map((p) => `<li><a href="${esc(p.Page)}" target="_blank" rel="noopener noreferrer" data-kind="newtab">${esc(p.DisplayName)}</a></li>`).join('');
  }

  // ---- the people: a profile each, drawn from the patterns
  // A card starts as small as a business card; its state-a-fact form and buttons are one fold, kept open across redraws.
  const openMore = new Set();
  const openChips = new Set();                  // a card's folds (its portrait picker, its new property), kept open across redraws: `<id>|portrait`
  // The portrait of an individual is a row of the portraits table (FactPatterns kind portraits) that the individual's row links to; a portrait
  // is an address of an image, linked and never downloaded.
  const portraitTable = () => table(kind('portraits')[0].TableName);
  const portraitLink = () => things().fields.find((f) => f.relatedTo === portraitTable().name).name;
  // The portraits nobody wears yet, in their own order: people who have not joined the town.
  function joinable() {
    const p = portraitTable(), link = portraitLink(), worn = new Set(things().rows.map((r) => r[link]).filter((v) => !isBlank(v)).map(String));
    return p.rows.filter((r) => !worn.has(String(r[p.key]))).sort((a, b) => (Number(a.SortOrder) || 0) - (Number(b.SortOrder) || 0));
  }
  // One of them joins: a new individual with that portrait, named as its id is (the cast's own labels are the ids of their portraits).
  let joinFrom = null, joinOpenedAt = 0;       // who an arrow was drawn from when the list was opened by dropping it on the canvas (so the new person is linked from them)
  function join(portraitId, from = null, at = null) {
    const p = portraitTable(), row = p.rows.find((r) => String(r[p.key]) === portraitId);
    if (!row) throw new Error(`There is no portrait ${portraitId}`);
    const label = portraitId.replace(/([a-z0-9])([A-Z])/g, '$1 $2'), edits = [];       // as the cast's own are (Randy, South Park Elementary)
    const id = named(label, edits);
    const made = edits.find((e) => e.op === 'insert' && e.table === things().name);
    if (!made) throw new Error(`${label} is in the town already`);
    made.values[portraitLink()] = portraitId;
    return edit(edits).then(() => { say(T('join-done', { name: label })); if (TOWN && from) parent.postMessage({ type: 'erb-person-added', id, from }, location.origin); else if (from && at) linkMenu(from, id, at); });
  }
  // ---- the one pop-up beside a stop: Town v<n> (owner, 2026-12-13: "combine the whole 'the town' functionality along with the versioning ...
  // fewer buttons - and the whole process should be more coherent"). Everything that says what the town IS is in it, top to bottom: the
  // town's one big setting (a slider), the versions (switch to one, save the unsaved rows as the next, pull facts from one, start again
  // from a template), the avatars (click one to add that person), the picks (defined classes, her rules and ours, the relationships and
  // values a fact can be stated with), and what the street draws. Every pick is a row of a rulebook, read here, never a list in code; every
  // chip's hover is its definition, built from the rows that define it (ERBTables axioms, ERBFields OWL definition, the formula).
  let versionsView = null, resets = null, townOpen = new Set(JSON.parse(localStorage.getItem('southpark.town.open') || '["rules","avatars","versions"]'));
  const panelWords = (key, values) => T(key, values);
  const pickText = (key, values) => (V.texts && V.texts[key] != null ? T(key, values) : null);
  // The ERBTables row of a town table, and the ERBFields row of a field: the OWL meaning of a relationship and of a defined class.
  const erbTable = (name) => table('ERBTables').rows.find((r) => r.TableName === name);
  const erbField = (tableName, field) => table('ERBFields').rows.find((r) => r.ERBTable === tableName && r.FieldName === field);
  const AXIOMS = ['IsSymmetric', 'IsTransitive', 'IsIrreflexive', 'IsAsymmetric', 'InverseLabel', 'SubPropertyOf', 'DisjointWith', 'ChainOf', 'DomainClass', 'RangeClass'];
  const axiomWords = (row) => AXIOMS.filter((a) => row && !isBlank(row[a]) && row[a] !== false).map((a) => T(`axiom-${a}`, { value: row[a] }));
  // The rules that touch a relationship: the switch rows whose AxiomColumn is a column set on its ERBTables row.
  const touchedBy = (row) => kind('switch').filter((s) => !isBlank(s.AxiomColumn) && String(s.AxiomColumn).split(/,\s*/).some((c) => row && !isBlank(row[c]) && row[c] !== false)).map((s) => s.Wording);
  function defineProperty(d) {
    const lines = [];
    const link = kind('link').find((p) => p.Property === d.id), record = kind('record').find((p) => p.Property === d.id), classes = kind('class').filter((p) => p.Property === d.id);
    const stated = F.facts.filter((f) => f.state === 'stated' && f.p.Property === d.id).length;
    if (link) {
      const row = erbTable(link.TableName);
      lines.push(T('pick-kind-relationship', { table: link.TableName, subject: link.SubjectField, object: link.ObjectField }), ...axiomWords(row));
      const by = touchedBy(row); if (by.length) lines.push(T('town-touched-by', { rules: by.join(', ') }));
      lines.push(T('town-now', { count: stated }));
    } else if (record) {
      lines.push(T('pick-kind-values', { table: record.TableName }));
      const by = touchedBy(erbTable(record.TableName)); if (by.length) lines.push(T('town-touched-by', { rules: by.join(', ') }));
    } else if (classes.length) {
      lines.push(`${T('town-relationships-title')}: ${classes.map((c) => c.ObjectClass).join(', ')}`);
      lines.push(T('town-now', { count: things().rows.filter((r) => classes.some((c) => r[c.FlagField] === true)).length }));
    } else {
      const op = table(kind('properties')[0].TableName).rows.find((r) => String(r[table(kind('properties')[0].TableName).key]) === d.id);
      lines.push(T('pick-kind-property'));
      if (op) { if (op.IsSymmetric) lines.push(T('axiom-IsSymmetric')); if (op.DomainClass) lines.push(T('axiom-DomainClass', { value: op.DomainClass })); if (op.Datatype) lines.push(op.Datatype); }
    }
    lines.push(T('town-off-means'));
    return `${d.label} — ${lines.join(' · ')}`;
  }
  function defineClass(p) {
    const f = erbField(p.TableName, p.FlagField), field = table(p.TableName).fields.find((x) => x.name === p.FlagField), w = world();
    const lines = [T('pick-kind-defined', { field: `${p.TableName}.${p.FlagField}`, switch: `${worldTable().name}.${p.SwitchField}` })];
    if (f && f.TypeOf) {
      const qual = f.MinCountFrom ? `min ${w[String(f.MinCountFrom).split('.').pop()]}` : f.SomeValuesFrom ? `some ${f.SomeValuesFrom}` : '';
      lines.push(`OWL: ${f.TypeOf} ≡ ${[f.IntersectionOf, f.OnProperty ? `(${f.OnInverse ? 'inverse ' : ''}${f.OnProperty} ${qual} ${f.OnClass || ''})`.replace(/\s+\)/, ')') : ''].filter(Boolean).join(' and ')}`);
    }
    if (field?.description) lines.push(field.description);
    if (field?.formula) lines.push(`Formula: ${field.formula}`);
    if (f?.OntologyNote) lines.push(f.OntologyNote);
    if (p.CountField) lines.push(T('town-now', { count: w[p.CountField] ?? 0 }));
    return `${className(p)} — ${lines.join(' · ')}`;
  }
  // What a relationship needs, from rows: the rules whose AxiomColumn is set on the relationship's axiom row (its ERBTables row; for a property with no table of its own,
  // its OtherProperties row) and that are IsRequired (Inverse for a child link, Symmetric for a friend link). A rule that only enriches is not needed.
  let ruleChipOf = null, ruleEffectsOf = null, resetsCache = null;
  const axiomRowOf = (d) => {
    const link = kind('link').find((p) => p.Property === d.id) || kind('record').find((p) => p.Property === d.id);
    if (link) return erbTable(link.TableName);
    // A relationship the town concludes and never states (is grandparent of): the ERBTables row named for it.
    const named = table('ERBTables').rows.find((r) => r.OntologyLabel === d.id);
    if (named) return named;
    // A property with no table of its own (an other fact): the town implements only its symmetry (its domain and range are her ontology's, not a rule the town runs on it).
    const op = kind('properties').length ? table(kind('properties')[0].TableName).rows.find((r) => String(r[table(kind('properties')[0].TableName).key]) === d.id) : null;
    return op ? { IsSymmetric: op.IsSymmetric } : null;
  };
  const rulesTouching = (row) => kind('switch').filter((s) => !isBlank(s.AxiomColumn) && String(s.AxiomColumn).split(/,\s*/).some((c) => row && !isBlank(row[c]) && row[c] !== false));
  // What a link needs, from rows (owner, 2026-12-13: "if we turn on parent of, that does not REQUIRE inverse - but child of does"): a required rule is needed by the link that
  // IS its other end (is child of is the inverse of is parent of: it cannot exist without the Inverse rule), and by a link whose axiom cell is simply true (a friend link,
  // Symmetric) or names a class (attends, Domain and range); the link a cell names as its OTHER end is not needed by it (is parent of works without Inverse).
  const needsOf = (d) => {
    const row = axiomRowOf(d);
    return kind('switch').filter((r) => {
      if (r.IsRequired !== true) return false;
      if (isPrimary(d)) {
        return axiomCols(r).some((c) => {
          if (!setCell(row, c)) return false;
          const v = row[c];
          return v === true || !String(v).split(/,\s*/).some((id) => definitions().some((x) => x.id === id));
        });
      }
      const primary = definitions().find((x) => isPrimary(x) && axiomRowOf(x) === row);
      return !!primary && otherEnds(r, primary).includes(d.id);
    });
  };
  // Which templates a pick is in (the ScenarioPicks rows and the template's PicksDefault, read with the resets): a hover line.
  const templatesOf = (pickKind, key) => (resetsCache || []).filter((r) => { const row = r.picks.find((x) => x.kind === pickKind && x.pick === key); return row ? row.on : r.picksDefault === true; }).map((r) => r.label);
  const templateLine = (pickKind, key) => { if (!resetsCache) return ''; const names = templatesOf(pickKind, key); return ` · ${names.length ? T('town-in-templates', { names: names.join(', ') }) : T('town-in-no-template')}`; };
  // ------------------------------------------------------------------------------------------------------------------------------------------
  // The picks are three kinds of thing that LOOK different and are CONNECTED (owner, 2026-12-13: "the RULES and properties and classes are all totally mixed together ...
  // Inverse is a parent of certain property. Symmetry of others. Transitive of others ... Big School and the subclass and its properties"): a LINK (a relationship: a round
  // pill), a RULE (a square tab with a glyph and one line naming the links it acts on) and a CLASS the town works out (a dashed equation). Every connection is read from rows,
  // never listed twice: a rule acts on the links whose axiom row (ERBTables, or the OtherProperties row of a property with no table) has the rule's AxiomColumn set, and the
  // other end of its line is the value in that cell; a class reads what its ERBFields OWL definition names; what no column can say is a PickLinks row.
  const AXIOM_WORD = { InverseLabel: 'inverse', SubPropertyOf: 'sub', DisjointWith: 'disjoint', ChainOf: 'chain' };
  const relPick = (id) => `rel:${id}`;
  const patternOf = (pickId) => [...kind('switch'), ...kind('defined')].find((x) => x.FactPatternId === pickId) || null;
  const fieldOfPattern = (p) => (p.Kind === 'switch' ? p.ObjectField : p.SwitchField);
  const axiomCols = (p) => String(p.AxiomColumn || '').split(/,\s*/).filter(Boolean);
  const setCell = (row, c) => row && !isBlank(row[c]) && row[c] !== false;
  const labelOfRel = (id) => definitions().find((d) => d.id === id)?.label ?? id;
  // A table that holds several links (Parenthoods: is parent of, is child of) has ONE axiom row, named for its first link (OntologyLabel): that link is what a rule acts
  // on, and the others (the inverse, the broader property, the one it is disjoint with, the links a chain is made of) are the other ends of its line.
  const isPrimary = (d) => { const row = axiomRowOf(d); return !row || isBlank(row.OntologyLabel) || row.OntologyLabel === d.id; };
  const governedBy = (p) => definitions().filter((d) => isPrimary(d) && axiomCols(p).some((c) => setCell(axiomRowOf(d), c)));
  const otherEnds = (p, d) => { const row = axiomRowOf(d), out = []; for (const c of axiomCols(p)) if (setCell(row, c) && typeof row[c] === 'string') for (const id of row[c].split(/,\s*/)) if (definitions().some((x) => x.id === id)) out.push(id); return out; };
  const touchesOf = (p) => { const ids = new Set(); for (const d of governedBy(p)) { ids.add(d.id); for (const id of otherEnds(p, d)) ids.add(id); } return ids; };
  const governingOf = (d) => kind('switch').filter((p) => touchesOf(p).has(d.id));
  const pickLinkRows = () => kind('pickLinks').flatMap((pl) => table(pl.TableName).rows.map((r) => ({ from: r[pl.SubjectField], to: r[pl.ObjectField], relation: r[pl.PropertyField], required: r.IsRequired === true })));
  // A pick named in a PickLinks row: a pattern id, a relationship id (the pick `rel:<id>`), or a class name (not a pick: null).
  const asPick = (x) => (patternOf(x) ? x : definitions().some((d) => d.id === x) ? relPick(x) : null);
  const isPickOn = (pickId) => { if (pickId.startsWith('rel:')) return !!definitions().find((d) => d.id === pickId.slice(4))?.on; const p = patternOf(pickId); return !!(p && world()[fieldOfPattern(p)]); };
  const pickLabel = (pickId) => (pickId.startsWith('rel:') ? labelOfRel(pickId.slice(4)) : patternOf(pickId) ? (patternOf(pickId).Kind === 'switch' ? patternOf(pickId).Wording : className(patternOf(pickId))) : pickId);
  // What a pick cannot work without (transitively): the required rule of a link (IsRequired on the rule), and the PickLinks that are required.
  function requiredOf(pickId, seen = new Set()) {
    if (seen.has(pickId)) return [];
    seen.add(pickId);
    const direct = [];
    if (pickId.startsWith('rel:')) { const d = definitions().find((x) => x.id === pickId.slice(4)); if (d) for (const r of needsOf(d)) direct.push(r.FactPatternId); }
    for (const r of pickLinkRows()) if (asPick(r.from) === pickId && r.required) { const t = asPick(r.to); if (t) direct.push(t); }
    const out = new Set();
    for (const t of direct) { out.add(t); for (const u of requiredOf(t, seen)) out.add(u); }
    return [...out];
  }
  const allPicks = () => [...definitions().map((d) => relPick(d.id)), ...kind('switch').map((p) => p.FactPatternId), ...kind('defined').filter((p) => !isBlank(p.SwitchField)).map((p) => p.FactPatternId)];
  // Who holds a pick on: the ticked picks that need it. A pick that is held cannot be switched off (it is locked, and says by whom).
  const heldBy = (pickId) => allPicks().filter((x) => x !== pickId && isPickOn(x) && requiredOf(x).includes(pickId));
  // What a pick is connected to, either way (the set that stays lit when it is pointed at).
  function relatedOf(pickId) {
    const out = new Set();
    const add = (x) => { if (x && x !== pickId) out.add(x); };
    if (pickId.startsWith('rel:')) {
      const d = definitions().find((x) => x.id === pickId.slice(4));
      for (const r of governingOf(d)) { add(r.FactPatternId); for (const id of touchesOf(r)) add(relPick(id)); }
    } else {
      const p = patternOf(pickId);
      if (p?.Kind === 'switch') for (const id of touchesOf(p)) add(relPick(id));
      if (p?.Kind === 'defined') {
        const f = erbField(p.TableName, p.FlagField);
        if (f?.OnProperty && definitions().some((x) => x.id === f.OnProperty)) add(relPick(f.OnProperty));
        if (f?.SomeValuesFrom) add(kind('defined').find((x) => x.ObjectClass === f.SomeValuesFrom)?.FactPatternId);
      }
    }
    for (const r of pickLinkRows()) { if (asPick(r.from) === pickId) add(asPick(r.to)); if (asPick(r.to) === pickId) add(asPick(r.from)); }
    return [...out];
  }
  // The line of a rule, built from the rows it acts on: "is parent of ⇄ is child of", "is friend of ↔", "is grandparent of = is parent of ∘ is parent of".
  function ruleSentence(p) {
    const glyph = p.RuleGlyph || '•', cols = axiomCols(p), links = governedBy(p);
    if (!links.length) {
      const col = cols[0], fields = col ? table('ERBFields').rows.filter((r) => setCell(r, col)) : [];
      return fields.map((r) => `${r.TypeOf} ${glyph} ${r[col]}`).join('; ');
    }
    return links.map((d) => {
      const row = axiomRowOf(d), first = cols.find((c) => setCell(row, c)), v = row[first];
      if (first === 'ChainOf') return `${d.label} = ${String(v).split(/,\s*/).map(labelOfRel).join(' ∘ ')}`;
      if (first === 'DomainClass' || first === 'RangeClass') return `${d.label} ${glyph} ${[row.DomainClass, row.RangeClass].filter((x) => !isBlank(x)).join(' → ')}`;
      return typeof v === 'string' ? `${d.label} ${glyph} ${String(v).split(/,\s*/).map(labelOfRel).join(', ')}` : `${d.label} ${glyph}`;
    }).join(' · ');
  }
  // The equation of a class the town works out, from its OWL definition (ERBFields) or, for a closed-world class with none, its note.
  function classFormula(p) {
    const f = erbField(p.TableName, p.FlagField);
    if (!f || !f.TypeOf) return erbField(p.TableName, p.FlagField)?.OntologyNote ?? (table(p.TableName).fields.find((x) => x.name === p.FlagField)?.description ?? '');
    const parts = [];
    if (f.IntersectionOf) parts.push(f.IntersectionOf);
    if (f.OnProperty) {
      const n = f.MinCountFrom ? world()[String(f.MinCountFrom).split('.').pop()] : null;
      parts.push(f.MinCountFrom ? `≥ ${n ?? ''} ${f.OnClass || ''} that ${labelOfRel(f.OnProperty)} it` : `${labelOfRel(f.OnProperty)} some ${f.SomeValuesFrom || ''}`);
    }
    return parts.join(' with ');
  }
  const heldNote = (pickId) => { const by = heldBy(pickId); return by.length ? T('pick-locked', { links: by.map(pickLabel).join(', ') }) : ''; };
  const heldAttr = (pickId) => { const by = heldBy(pickId); return by.length ? ` data-held-by="${esc(by.join(' '))}"` : ''; };
  // A locked pick, clicked (owner, 2026-12-15: "why can't I uncheck the attends predicate?"; the lock stays, explained better): it says under itself which
  // ticked picks hold it, and those light up for a moment, so it is clear what to switch off first.
  document.addEventListener('click', (e) => {
    const li = e.target.closest('li.held[data-held-by]');
    if (!li) return;
    const by = li.dataset.heldBy.split(' ').filter(Boolean);
    for (const id of by) {
      const el = document.querySelector(`[data-pick="${CSS.escape(id)}"]`);
      if (!el) continue;
      el.classList.remove('holds-it'); void el.offsetWidth; el.classList.add('holds-it');
      setTimeout(() => el.classList.remove('holds-it'), 2600);
    }
    document.querySelector(`[data-pick="${CSS.escape(by[0])}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    let note = li.querySelector('.held-note');
    if (!note) { note = document.createElement('span'); note.className = 'held-note'; note.setAttribute('role', 'status'); li.append(note); }
    note.textContent = heldNote(li.dataset.pick);
    clearTimeout(note.timer); note.timer = setTimeout(() => note.remove(), 4500);
  });
  function relationshipChip(d) {
    const pick = relPick(d.id), needed = needsOf(d), missing = d.on ? needed.filter((s) => !world()[s.ObjectField]) : [], rules = governingOf(d);
    const tag = missing.length ? `<small class="needs" title="${esc(T('town-needs-title', { rules: missing.map((s) => s.Wording).join(', '), what: d.label }))}">${esc(T('town-needs', { rules: missing.map((s) => s.Wording).join(', ') }))}</small>` : '';
    const badges = rules.map((r) => `<i class="rule-badge${world()[r.ObjectField] ? ' on' : ''}" data-badge="${esc(r.FactPatternId)}" title="${esc(r.Wording)}">${esc(r.RuleGlyph || '•')}</i>`).join('');
    const held = heldNote(pick);
    const hover = `${held ? `${held} · ` : ''}${defineProperty(d)}${needed.length ? ` · ${T('town-needs-hover', { rules: needed.map((s) => s.Wording).join(', ') })}` : ''}${templateLine('relationship', d.id)}`;
    return `<li class="link-pill${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="rel:${esc(d.id)}"><label class="row" title="${esc(hover)}"><input type="checkbox" data-define="${esc(d.id)}" ${d.on ? 'checked' : ''}${held ? ' disabled' : ''}><span><span class="rule-name">${esc(d.label)}</span>${badges ? `<span class="badges">${badges}</span>` : ''}${tag}</span></label></li>`;
  }
  // A rule's tab: its switch, its glyph, its name, and the line that names the links it acts on (the effects it has now beside it).
  function ruleTab(p, ghostOf = null) {
    const pick = p.FactPatternId, sentence = ruleSentence(p), held = heldNote(pick);
    if (ghostOf) return `<li class="rule-tab ghost" data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-goto="${esc(pick)}" title="${esc(T('pick-ghost', { rule: p.Wording, links: ghostOf.join(', '), group: groupLabel(p.PickGroup) }))}"><span class="glyph">${esc(p.RuleGlyph || '•')}</span><b>${esc(p.Wording)}</b><span class="sentence">${esc(ghostOf.join(', '))}</span></li>`;
    const f = worldTable().fields.find((x) => x.name === p.ObjectField);
    const touches = governedBy(p).map((d) => d.label);
    const hover = `${held ? `${held} · ` : ''}${T('pick-kind-rule', { field: `${worldTable().name}.${p.ObjectField}` })} · ${f.description}${touches.length ? ` · ${T('town-reads', { what: touches.join(', ') })}` : ''}${templateLine('rule', p.Property)}`;
    return `<li class="rule-tab${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="rule:${esc(p.Property)}" id="pick-${esc(pick.replace(/\W/g, '-'))}"><label class="row" title="${esc(hover)}"><input type="checkbox" data-rule="${esc(p.ObjectField)}" ${world()[p.ObjectField] ? 'checked' : ''}${held ? ' disabled' : ''}>` +
      `<span class="glyph">${esc(p.RuleGlyph || '•')}</span><span class="rule-main"><b class="rule-name">${esc(p.Wording)}</b><span class="sentence">${esc(sentence)}</span></span><span class="effects">${ruleEffectsOf ? ruleEffectsOf(p) : ''}</span></label></li>`;
  }
  // A class the town works out: a dashed equation, with the number a class reads (the big-school minimum) kept where it is read.
  function definedChip(p, w) {
    const pick = p.FactPatternId, f = erbField(p.TableName, p.FlagField), n = p.CountField ? w[p.CountField] : null, held = heldNote(pick);
    return `<li class="class-eq${held ? ' held' : ''}"${heldAttr(pick)} data-pick="${esc(pick)}" data-related="${esc(relatedOf(pick).join(' '))}" data-light="class:${esc(p.ObjectClass)}" id="pick-${esc(pick.replace(/\W/g, '-'))}"><label class="row" title="${esc((held ? `${held} · ` : '') + defineClass(p) + templateLine('defined', p.SwitchField))}"><input type="checkbox" data-rule="${esc(p.SwitchField)}" ${w[p.SwitchField] ? 'checked' : ''}${held ? ' disabled' : ''}>` +
      `<span class="glyph">≡</span><span class="rule-main"><b class="rule-name">${esc(className(p))}</b><span class="sentence">${esc(classFormula(p))}</span></span>${f?.OntologyNote && !f.TypeOf ? `<small class="town-only" title="${esc(T('town-defined-town-only-hint'))}">${esc(T('town-defined-town-only'))}</small>` : ''}` +
      `<span class="effects">${n === null ? '' : `<span class="effect${n > 0 ? ' some' : ''}"><b>${townCount(p.CountField, esc(n))}</b></span>`}</span></label></li>`;
  }
  const groupLabel = (id) => { const g = kind('groups').flatMap((p) => table(p.TableName).rows.map((r) => ({ id: String(r[table(p.TableName).key]), label: r[p.ObjectField] }))).find((x) => x.id === id); return g ? g.label : T('town-group-other'); };
  // Ticking or unticking a pick: ticking switches on everything it needs (a friend link brings Symmetric, Big school brings attends and Domain and range), in one change.
  // The edits that switch picks on or off (on: with everything they need), as one change; `also` names what came with them.
  function pickEdits(picks, on) {
    const edits = [], flags = {}, also = [], done = new Set();
    const apply = (id, value, mainly) => {
      if (done.has(id)) return;
      done.add(id);
      if (id.startsWith('rel:')) { const d = definitions().find((x) => x.id === id.slice(4)); if (d && d.on !== value) { edits.push({ op: 'patch', table: d.t.name, key: d.id, values: { [d.p.FlagField]: value } }); if (!mainly) also.push(d.label); } return; }
      const p = patternOf(id); if (!p) return;
      const field = fieldOfPattern(p);
      if (!!world()[field] !== value) { flags[field] = value; if (!mainly) also.push(pickLabel(id)); }
    };
    for (const id of picks) apply(id, on, true);
    if (on) for (const id of picks) for (const r of requiredOf(id)) apply(r, true, false);
    // Switched off, a rule they needed follows them off when nothing still ticked needs it (owner, 2026-12-15: "the rules follow along from their
    // properties, automatically"). Only rules: a relationship or a class stays as the reader left it.
    if (!on) {
      const leaving = new Set(picks), still = allPicks().filter((x) => !leaving.has(x) && isPickOn(x));
      for (const id of picks) for (const r of requiredOf(id)) {
        if (patternOf(r)?.Kind !== 'switch' || leaving.has(r)) continue;
        if (!still.some((x) => x !== r && requiredOf(x).includes(r))) apply(r, false, false);
      }
    }
    if (Object.keys(flags).length) edits.push({ op: 'patch', table: worldTable().name, key: worldKey(), values: flags });
    return { edits, also };
  }
  function togglePick(pickId, on) {
    const { edits, also } = pickEdits([pickId], on);
    return edit(edits).then(() => { if (also.length) say(T(on ? 'town-also-on' : 'town-also-off', { rules: also.join(', '), what: pickLabel(pickId) })); });
  }
  const says = (v) => T('town-says', { people: v.data.people.length, facts: v.data.facts, rules: v.rules.on.length, ruleCount: v.rules.count, props: v.rules.properties.length, propCount: v.rules.propertyCount, min: v.rules.bigSchoolMinSize ?? '' });
  async function loadVersions() {
    try { [versionsView, resets] = await Promise.all([api('GET', '/api/versions'), resets ? Promise.resolve({ resets }) : api('GET', '/api/town/resets')]).then(([v, r]) => [v, r.resets]); resetsCache = resets; }
    catch (e) { console.error(e); say(e.message, true); return; }
    renderTownPop();
  }
  const townSection = (id, title, summary, body, extra = '') => `<details class="town-sec" data-sec="${id}"${townOpen.has(id) ? ' open' : ''}><summary><b>${esc(title)}</b> <span class="sum">${summary}</span>${extra}</summary><div class="sec-body">${body}</div></details>`;
  // The town's one big setting as the numbers 1 to 5 (a value the rules read). Drawn in the Town panel and in the graph's relationships pop-up: one markup.
  function settingsHtml() {
    const w = world(), fields = worldTable().fields;
    return kind('setting').map((p) => {
      const f = fields.find((x) => x.name === p.ObjectField), value = Number(w[p.ObjectField] ?? 0);
      return `<div class="town-setting" title="${esc(T('town-setting-hint'))} ${esc(f.description)}"><span class="town-setting-label">${esc(T('town-setting-title', { count: value }))}</span>` +
        `<span class="town-setting-choices" role="radiogroup" aria-label="${esc(T('town-setting-title', { count: value }))}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="${n === value}" class="town-num${n === value ? ' on' : ''}" data-setting="${esc(p.ObjectField)}" data-value="${n}">${n}</button>`).join('')}</span></div>`;
    }).join('');
  }
  function renderTownPop() {
    let pop = document.getElementById('town-pop');
    if (!pop && TOWN) { pop = document.createElement('div'); pop.id = 'town-pop'; pop.className = 'town-pop panel-page'; document.body.append(pop); }
    if (!pop) return;
    const w = world(), fields = worldTable().fields, vv = versionsView;
    const number = vv ? vv.current : V.version ?? '';
    const total = vv ? vv.unsaved : 0;
    // The stop's page draws the Town button; this frame tells it what to say (the version, and how many changes are unsaved).
    const label = JSON.stringify([number, total, vv?.name ?? '']);
    if (renderTownPop.told !== label) { renderTownPop.told = label; parent.postMessage({ type: 'erb-town-label', version: number, unsaved: total, name: vv?.name ?? '', text: T('town-button', { number }), title: T('town-open-title', { number, name: vv?.name ? ` · ${vv.name}` : '' }) }, location.origin); }
    // ① the one big setting: a slider from 1 to 5 (a value the rules read; the street's own input is the same cell)
    const settings = settingsHtml();
    // ② versions: the unsaved row, the saved versions (each the button), the templates, and the footer
    let versions = '';
    if (vv) {
      const p = vv.pending, locked = p ? ' aria-disabled="true"' : '';
      const pending = p ? `<div class="vrow pending"><span class="vname"><b>${esc(T('town-unsaved-row', { count: vv.shown, number: p.number }))}</b></span>` +
        `<span class="vsays">${esc(says(p))}</span><span class="vact">${p.twin ? `<span class="off">${esc(H.T('versions-twin-pending', { number: p.twin }))}</span>` : `<input type="text" id="town-save-name" autocomplete="off" placeholder="${esc(H.T('versions-name-placeholder'))}" aria-label="${esc(H.T('versions-col-name'))}" title="${esc(T('town-save-hint', { number: p.number }))}">`}` +
        `<button type="button" class="small primary" id="town-save"${p.twin ? '' : ' disabled'}>${esc(H.T('versions-save-new', { number: p.number }))}</button><button type="button" class="small danger" id="town-discard">${esc(H.T('admin-discard'))}</button></span></div>` : '';
      const rows = [...vv.versions].reverse().map((v) => {
        const here = v.number === vv.current, name = [v.number === 1 ? H.T('versions-original') : '', v.name || ''].filter(Boolean).join(' · ');
        return `<div class="vrow${here ? ' here' : ''}" data-version="${v.number}">` +
          `<button type="button" class="vname" data-switch="${v.number}" title="${esc(T('town-go-version', { number: v.number }))}"${here ? ' disabled' : locked}><b>v${v.number}</b> ${esc(name)}${here ? ` <span class="here-mark">${esc(T('town-current'))}</span>` : ''}</button>` +
          `<span class="vsays" title="${esc(says(v))}">${esc(says(v))}</span>` +
          `<span class="vact">${here ? '' : `<button type="button" class="small" data-pull="${v.number}" title="${esc(H.T('versions-pull-hint'))}"${locked}>${esc(T('town-pull'))}</button>`}</span><div class="pull-slot"></div></div>`;
      }).join('');
      const templates = (resets || []).map((r) => `<div class="vrow template"><button type="button" class="vname" data-reset="${esc(r.id)}" title="${esc(T('town-go-template', { label: r.label }))} ${esc(r.note || '')}"${locked}>${esc(r.label)}</button><span class="vsays off">${esc(r.note || '')}</span></div>`).join('');
      versions = pending + rows + (templates ? `<div class="vhead">${esc(T('town-resets-title'))}</div>${templates}` : '') +
        `<div class="vfoot">${H.copy() ? '<span></span>' : `<a href="/v2/towns.html" target="_top" data-kind="page" id="town-through-time">${esc(H.T('towns-link'))}</a>`}` +
        `<span><button type="button" class="small" id="town-undo" title="${esc(H.T('bar-undo'))}">↶</button><button type="button" class="small" id="town-redo" title="${esc(H.T('bar-redo'))}">↷</button></span></div>`;
    } else versions = `<span class="off">…</span>`;
    const vsum = vv ? (vv.pending ? `<span class="dirty">${esc(T('town-unsaved-row', { count: vv.shown, number: vv.pending.number }))}</span>` : esc(T('town-versions-summary', { number: vv.current, name: vv.name || '' }))) : '';
    // ③ avatars: every portrait; the ones worn are in the town (disabled, ticked); the rest add that person on a click
    const pt = portraitTable(), link = portraitLink(), worn = new Map(things().rows.filter((r) => !isBlank(r[link])).map((r) => [String(r[link]), r]));
    const portraits = [...pt.rows].sort((a, b) => (Number(a.SortOrder) || 0) - (Number(b.SortOrder) || 0));
    const avatars = portraits.map((r) => {
      const id = String(r[pt.key]), who = worn.get(id), name = who ? who.Label : String(id).replace(/([a-z0-9])([A-Z])/g, '$1 $2');
      return `<button type="button" class="avatar-cell${who ? ' in' : ''}" data-join="${esc(id)}"${who ? ' disabled' : ''} title="${esc(who ? T('town-avatar-in', { name }) : T('town-avatar-add', { name: r.DisplayName || name }))}">` +
        `${r.Image ? `<img src="${esc(r.Image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="join-blank"></span>'}<span class="cap">${who ? '✓' : esc(T('town-avatar-add-cap'))}</span><span class="nm">${esc(name)}</span></button>`;
    }).join('');
    const asum = T('town-avatars-summary', { inTown: worn.size, count: portraits.length });
    // ④ picks, GROUPED by story (FactPatterns kind groups: the PickGroups rows): each group holds the relationships, the rules and the defined classes
    // that belong together (Family: parent, child, spouse, ancestor and what follows; Friends and siblings: friend, sibling and Symmetric; School...), with
    // what each needs (Inverse for a child link, Symmetric for a friend) read from rows, and the templates it is in on hover.
    const definedPatterns = kind('defined').filter((p) => !isBlank(p.SwitchField));
    const defs = definitions();
    const groups = kind('groups').flatMap((p) => { const t = table(p.TableName); return t.rows.map((r) => ({ id: String(r[t.key]), label: r[p.ObjectField], about: r[p.SubjectField], sort: Number(r.SortOrder) || 0 })); }).sort((a, b) => a.sort - b.sort);
    const known = new Set(groups.map((g) => g.id));
    const inGroup = (g, id) => (g.id === '' ? isBlank(id) || !known.has(id) : id === g.id);
    const needOther = [...defs.map((d) => d.group), ...kind('switch').map((p) => p.PickGroup), ...definedPatterns.map((p) => p.PickGroup)].some((x) => isBlank(x) || !known.has(x));
    if (needOther) groups.push({ id: '', label: T('town-group-other'), about: '', sort: 1e9 });
    // Every rule is ticked in ONE place (its own group); another group whose links it also acts on shows it as a ghost line that jumps to it.
    const picks = groups.map((g) => {
      const links = defs.filter((d) => inGroup(g, d.group)), rules = kind('switch').filter((p) => inGroup(g, p.PickGroup)), classes = definedPatterns.filter((p) => inGroup(g, p.PickGroup));
      const ghosts = kind('switch').filter((p) => !inGroup(g, p.PickGroup) && governedBy(p).some((d) => inGroup(g, d.group))).map((p) => ({ p, links: governedBy(p).filter((d) => inGroup(g, d.group)).map((d) => d.label) }));
      const count = links.length + rules.length + classes.length;
      if (!count) return '';
      const on = links.filter((d) => d.on).length + rules.filter((p) => w[p.ObjectField]).length + classes.filter((p) => w[p.SwitchField]).length;
      const band = (name, body) => (body ? `<div class="pick-band"><span class="pick-band-name">${esc(T(name))}</span>${body}</div>` : '');
      return `<section class="pick-group" data-group="${esc(g.id)}"><div class="pick-head"><h4 title="${esc(g.about)}">${esc(g.label)} <span class="sum">${esc(T('town-group-count', { on, count }))}</span></h4>` +
        `<span class="pick-bulk"><button type="button" class="linkish" data-group-all="${esc(g.id)}" title="${esc(T('town-group-all-title', { group: g.label }))}">${esc(T('town-group-all'))}</button><button type="button" class="linkish" data-group-none="${esc(g.id)}" title="${esc(T('town-group-none-title', { group: g.label }))}">${esc(T('town-group-none'))}</button></span></div>` +
        band('pick-band-links', links.length ? `<ul class="rules rows definitions pick-list link-list">${links.map((d) => relationshipChip(d)).join('')}</ul>` : '') +
        band('pick-band-rules', rules.length || ghosts.length ? `<ul class="pick-list rule-list">${rules.map((p) => ruleTab(p)).join('')}${ghosts.map((x) => ruleTab(x.p, x.links)).join('')}</ul>` : '') +
        band('pick-band-classes', classes.length ? `<ul class="pick-list class-list">${classes.map((p) => definedChip(p, w)).join('')}</ul>` : '') +
        `</section>`;
    }).join('');
    const rulesOn = kind('switch').filter((p) => w[p.ObjectField]).length;
    const rsum = T('town-rules-summary', { rulesOn, rules: kind('switch').length, propsOn: defs.filter((d) => d.on).length, props: defs.length, definedOn: definedPatterns.filter((p) => w[p.SwitchField]).length, defined: definedPatterns.length });
    const typed = document.getElementById('town-save-name')?.value ?? '', openPull = pop.querySelector('.pull-slot:not(:empty)')?.closest('[data-version]')?.dataset.version;
    pop.innerHTML = `<div class="town-head"><b>${esc(T('town-open', { number }))}</b><button type="button" class="x" id="town-close" aria-label="${esc(T('close'))}">×</button></div>` +
      settings +
      townSection('rules', T('town-rules-title'), esc(rsum), picks) +
      townSection('avatars', T('town-avatars-title'), esc(asum), `<div class="avatar-grid">${avatars}</div>`, `<a href="#" class="all-leave" id="leave-all" title="${esc(T('leave-all-title'))}">${esc(T('town-all-leave'))}</a>`) +
      townSection('versions', T('town-versions-title'), vsum, versions);
    const name = document.getElementById('town-save-name');
    if (name) { name.value = typed; const ready = () => { document.getElementById('town-save').disabled = !name.value.trim(); }; ready(); name.addEventListener('input', ready); name.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !document.getElementById('town-save').disabled) document.getElementById('town-save').click(); }); }
    if (openPull) openPullChooser(Number(openPull));
    for (const d of pop.querySelectorAll('details.town-sec')) d.addEventListener('toggle', () => { if (d.open) townOpen.add(d.dataset.sec); else townOpen.delete(d.dataset.sec); localStorage.setItem('southpark.town.open', JSON.stringify([...townOpen])); });
  }
  function openPullChooser(n) {
    const row = document.querySelector(`#town-pop [data-version="${n}"]`), v = versionsView?.versions.find((x) => x.number === n);
    if (!row || !v) return;
    const slot = row.querySelector('.pull-slot');
    if (slot.childElementCount) { slot.innerHTML = ''; return; }
    window.RulebookAdmin.pullChooser({ mount: slot, version: v, T: H.T, api, onDone: async (r) => { slot.innerHTML = ''; await load(); await loadVersions(); await H.refresh(); say(r.message); } });
  }
  // The panel is the whole page of its frame: the stop's page shows and hides the frame, and tells it which section to scroll to (and who an arrow was drawn from).
  function showSection(section) {
    const pop = document.getElementById('town-pop');
    if (!pop) return;
    loadVersions();
    if (section) { townOpen.add(section); const d = pop.querySelector(`details[data-sec="${section}"]`); if (d) { d.open = true; d.scrollIntoView({ block: 'start' }); } }
  }
  const closePanel = () => { joinFrom = null; parent.postMessage({ type: 'erb-town-close' }, location.origin); };
  // Pointing at (or focusing) a pick keeps it and what it is connected to at full strength and puts the rest of the panel back.
  if (TOWN) {
    const lit = (el) => {
      const pop = document.getElementById('town-pop');
      if (!pop) return;
      const mine = el?.closest('[data-pick]');
      const set = mine ? new Set([mine.dataset.pick, ...(mine.dataset.related || '').split(' ').filter(Boolean)]) : null;
      pop.classList.toggle('lighting', !!set);
      for (const li of pop.querySelectorAll('[data-pick]')) li.classList.toggle('connected', !!set && set.has(li.dataset.pick));
    };
    document.addEventListener('pointerover', (e) => lit(e.target));
    document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) lit(null); });
    document.addEventListener('focusin', (e) => lit(e.target));
    document.addEventListener('focusout', () => lit(null));
    document.addEventListener('click', (e) => {
      const go = e.target.closest?.('[data-goto]');
      if (!go) return;
      const target = document.getElementById(`pick-${go.dataset.goto.replace(/\W/g, '-')}`);
      if (target) { target.scrollIntoView({ block: 'center' }); target.classList.add('flash'); setTimeout(() => target.classList.remove('flash'), 900); }
    });
  }
  if (TOWN) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin) return;
    if (e.data?.type === 'erb-town-open') { joinFrom = e.data.from ?? null; showSection(e.data.section ?? null); }
  });
  // All or None for a group: every relationship, rule and defined class of it, in one change (All also switches on what the relationships need).
  function switchGroup(id, on) {
    const known = new Set(kind('groups').flatMap((p) => table(p.TableName).rows.map((r) => String(r[table(p.TableName).key]))));
    const here = (g) => (id === '' ? isBlank(g) || !known.has(g) : g === id);
    const edits = [], flags = {};
    for (const d of definitions().filter((x) => here(x.group))) {
      if (d.on !== on) edits.push({ op: 'patch', table: d.t.name, key: d.id, values: { [d.p.FlagField]: on } });
      if (on) for (const s of needsOf(d)) flags[s.ObjectField] = true;
    }
    for (const p of kind('switch').filter((x) => here(x.PickGroup))) flags[p.ObjectField] = on;
    for (const p of kind('defined').filter((x) => !isBlank(x.SwitchField) && here(x.PickGroup))) flags[p.SwitchField] = on;
    const now = world(), changed = Object.fromEntries(Object.entries(flags).filter(([f, v]) => !!now[f] !== v));
    if (Object.keys(changed).length) edits.push({ op: 'patch', table: worldTable().name, key: worldKey(), values: changed });
    return edits.length ? edit(edits) : null;
  }
  async function townAct(fn) {
    say('');
    try { const r = await fn(); await load(); await loadVersions(); await H.refresh(); if (r?.message) say(r.message); } catch (e) { console.error(e); say(e.message, true); await load(); await loadVersions(); }
  }
  // The gear on the graph's bar: a THUMBNAIL of the town's configuration (owner, 2026-12-13): only the relationships and values that can be used, small, grouped, with the rules
  // they need switched on with them (is parent of needs nothing; is child of brings Inverse; a friend link brings Symmetric). The whole configuration is the Town panel's.
  // (a property with no table of its own counts whether or not it is switched on: the quick list must offer it to be switched on)
  const usableRel = (d) => kind('class').some((p) => p.Property === d.id) || kind('link').some((p) => p.Property === d.id) || kind('record').some((p) => p.Property === d.id) || kind('attribute').some((p) => p.Property === d.id) || kind('conclusion').some((p) => p.Property === d.id) || kind('properties').some((p) => table(p.TableName).rows.some((r) => String(r[table(p.TableName).key]) === d.id));
  const gearPicks = () => [...definitions().filter(usableRel).map((d) => relPick(d.id)), ...kind('defined').filter((p) => !isBlank(p.SwitchField)).map((p) => p.FactPatternId)];
  function renderProps() {
    const list = document.getElementById('props-pop'), open = document.getElementById('props-open');
    if (!list || !open) return;
    const all = definitions().filter(usableRel), classes = kind('defined').filter((p) => !isBlank(p.SwitchField)), on = all.filter((d) => d.on).length + classes.filter((p) => world()[p.SwitchField]).length, total = all.length + classes.length;
    open.title = open.ariaLabel = `${T('town-relationships-title')} (${on} of ${total})`;
    const groups = kind('groups').flatMap((p) => { const t = table(p.TableName); return t.rows.map((r) => ({ id: String(r[t.key]), label: r[p.ObjectField], sort: Number(r.SortOrder) || 0 })); }).sort((a, b) => a.sort - b.sort);
    const known = new Set(groups.map((g) => g.id));
    const sections = [...groups, ...(all.some((d) => isBlank(d.group) || !known.has(d.group)) ? [{ id: '', label: T('town-group-other') }] : [])]
      .map((g) => ({ ...g, items: all.filter((d) => (g.id === '' ? isBlank(d.group) || !known.has(d.group) : d.group === g.id)), works: classes.filter((p) => (g.id === '' ? isBlank(p.PickGroup) || !known.has(p.PickGroup) : p.PickGroup === g.id)) })).filter((g) => g.items.length || g.works.length);
    list.innerHTML = `<h3>${esc(T('town-relationships-title').replace(/\s*\(.*\)\s*$/, ''))} <span class="sum">${on} of ${total}</span>` +
      `<span class="pick-bulk"><button type="button" class="linkish" data-props-all title="${esc(T('props-all-title'))}">${esc(T('town-group-all'))}</button><button type="button" class="linkish" data-props-none title="${esc(T('props-none-title'))}">${esc(T('town-group-none'))}</button></span></h3>` + settingsHtml() + sections.map((g) =>
      `<div class="props-group"><span class="props-name">${esc(g.label)}</span>${g.items.map((d) => `<label class="props-chip${d.on ? ' on' : ''}" title="${esc(defineProperty(d))}"><input type="checkbox" data-prop="${esc(d.id)}" ${d.on ? 'checked' : ''}>${esc(d.label)}</label>`).join('')}${g.works.map((p) => `<label class="props-chip works${world()[p.SwitchField] ? ' on' : ''}" title="${esc(defineClass(p))}"><input type="checkbox" data-prop-pick="${esc(p.FactPatternId)}" ${world()[p.SwitchField] ? 'checked' : ''}>≡ ${esc(className(p))}</label>`).join('')}</div>`).join('');
  }
  if (GRAPH) {
    document.addEventListener('click', (e) => {
      const list = document.getElementById('props-pop'), open = document.getElementById('props-open');
      if (!list || !open) return;
      if (e.target.closest('#props-open')) {
        list.hidden = !list.hidden; open.setAttribute('aria-expanded', String(!list.hidden));
        if (!list.hidden) placeGear(list, open);
        return;
      }
      if (gearDragged) { gearDragged = false; return; }
      if (!list.hidden && !e.target.closest('#props-pop')) { list.hidden = true; open.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', (e) => { const list = document.getElementById('props-pop'); if (e.key === 'Escape' && list && !list.hidden) { list.hidden = true; document.getElementById('props-open')?.setAttribute('aria-expanded', 'false'); } });
  }
  // The gear's box is dragged by its title anywhere in the frame, and opens where it was left (owner, 2026-12-15: "remember it in local storage on that device",
  // "based on my screen size"). Where a box sits is the person's layout of the screen, never the town's: kept in this browser, one place per window size.
  const gearKey = () => `southpark.gear.${innerWidth}x${innerHeight}`;
  let gearDragged = false;
  function placeGear(list, open) {
    let at = null;
    try { at = JSON.parse(localStorage.getItem(gearKey()) || 'null'); } catch { at = null; }
    if (at && Number.isFinite(at.left) && Number.isFinite(at.top)) {
      list.style.right = 'auto';
      list.style.left = `${Math.max(0, Math.min(innerWidth - 60, at.left))}px`;
      list.style.top = `${Math.max(0, Math.min(innerHeight - 40, at.top))}px`;
    } else { list.style.left = ''; list.style.right = ''; list.style.top = `${Math.round(open.closest('.graph-bar').getBoundingClientRect().bottom + 6)}px`; }
  }
  if (GRAPH) document.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest?.('#props-pop h3');
    if (!handle || e.target.closest('button, input, label') || e.button !== 0) return;
    const list = document.getElementById('props-pop'), r = list.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    let moved = false;
    e.preventDefault();
    const move = (m) => {
      if (!moved && Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 3) return;
      moved = true;
      list.style.right = 'auto';
      list.style.left = `${Math.max(0, Math.min(innerWidth - 60, m.clientX - dx))}px`;
      list.style.top = `${Math.max(0, Math.min(innerHeight - 40, m.clientY - dy))}px`;
    };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up);
      if (!moved) return;
      gearDragged = true; setTimeout(() => { gearDragged = false; }, 0);
      const b = list.getBoundingClientRect();
      localStorage.setItem(gearKey(), JSON.stringify({ left: Math.round(b.left), top: Math.round(b.top) }));
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up);
  });
  // The plus on the graph's bar (owner, 2026-12-13): JUST the list of the portraits nobody wears yet, to add someone to the canvas; one click adds that person and the list goes.
  // Its foot (owner, 2026-12-15): Everyone leaves town, asked twice: the first click asks "are you sure" in place, and only Yes takes everybody out (Undo brings them back).
  let leaveArmed = false;
  function renderPlus() {
    const list = document.getElementById('join-pop'), open = document.getElementById('join-open');
    if (!list || !open) return;
    const waiting = joinable(), key = portraitTable().key, here = things().rows.length;
    open.hidden = !waiting.length && !here;
    if (open.hidden) list.hidden = true;
    if (list.hidden || !here) leaveArmed = false;
    open.setAttribute('aria-expanded', String(!list.hidden));
    open.title = open.ariaLabel = `${T('join-title')} (${waiting.length})`;
    const foot = !here ? '' : leaveArmed
      ? `<div class="join-foot armed"><span>${esc(T('leave-all-confirm', { count: here }))}</span><button type="button" class="small danger" id="join-leave-yes">${esc(T('leave-all-yes'))}</button><button type="button" class="small" id="join-leave-no">${esc(T('leave-all-cancel'))}</button></div>`
      : `<div class="join-foot"><a href="#" class="all-leave" id="join-leave-all" title="${esc(T('leave-all-title'))}">${esc(T('leave-all'))}</a></div>`;
    list.innerHTML = `<h3>${esc(T(waiting.length ? 'join-title' : 'join-none'))}</h3>` + (waiting.length ? `<div class="join-grid">` + waiting.map((r) => `<button type="button" class="join-item" data-plus-join="${esc(r[key])}" title="${esc(T('join-add', { name: r.DisplayName }))}">` +
      `${r.Image ? `<img src="${esc(r.Image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '<span class="join-blank"></span>'}<span>${esc(String(r[key]).replace(/([a-z0-9])([A-Z])/g, '$1 $2'))}</span></button>`).join('') + '</div>' : '') + foot;
  }
  if (GRAPH) {
    document.addEventListener('click', (e) => {
      const list = document.getElementById('join-pop'), open = document.getElementById('join-open');
      if (!list || !open) return;
      if (e.target.closest('#join-leave-all')) { e.preventDefault(); leaveArmed = true; renderPlus(); return; }
      if (e.target.closest('#join-leave-no')) { leaveArmed = false; renderPlus(); return; }
      if (e.target.closest('#join-leave-yes')) { leaveArmed = false; pendingJoin = null; list.hidden = true; open.setAttribute('aria-expanded', 'false'); everyoneLeaves(); return; }
      if (e.target.closest('#join-open')) { pendingJoin = null; leaveArmed = false; renderPlus(); list.style.left = ''; list.style.right = '10px'; list.style.top = `${Math.round(open.closest('.graph-bar').getBoundingClientRect().bottom + 6)}px`; list.hidden = !list.hidden; open.setAttribute('aria-expanded', String(!list.hidden)); return; }
      const item = e.target.closest('[data-plus-join]');
      if (item) { const pj = pendingJoin; pendingJoin = null; list.hidden = true; open.setAttribute('aria-expanded', 'false'); join(item.dataset.plusJoin, pj?.from ?? null, pj?.at ?? null); return; }
      if (!list.hidden && !e.target.closest('#join-pop') && performance.now() - joinOpenedAt > 400) { pendingJoin = null; list.hidden = true; open.setAttribute('aria-expanded', 'false'); }
    });
    document.addEventListener('keydown', (e) => { const list = document.getElementById('join-pop'); if (e.key === 'Escape' && list && !list.hidden) { pendingJoin = null; list.hidden = true; document.getElementById('join-open')?.setAttribute('aria-expanded', 'false'); } });
  }
  // An arrow dropped on the empty canvas (owner, 2026-12-13: "it should popup the people list like it does with the plus - not the one with the whole town"): the plus's list opens
  // where the arrow was dropped, and the one picked joins and is asked which link it is from where the arrow was drawn.
  let pendingJoin = null;
  function offerJoin(from, e) {
    if (!joinable().length) return say(T('join-none'));
    const list = document.getElementById('join-pop');
    if (!list) return null;
    pendingJoin = { from, at: e };
    renderPlus();
    list.hidden = false;
    list.style.right = 'auto';
    list.style.left = `${Math.max(8, Math.min(window.innerWidth - list.offsetWidth - 8, e.clientX - 20))}px`;
    list.style.top = `${Math.max(8, Math.min(window.innerHeight * 0.4, e.clientY - 10))}px`;
    document.getElementById('join-open')?.setAttribute('aria-expanded', 'true');
    joinOpenedAt = performance.now();
    return null;
  }
  function everyoneLeaves() {
    const t = things();
    if (!t.rows.length) return null;
    return edit(t.rows.map((r) => ({ op: 'remove', table: t.name, key: String(r[t.key]) }))).then(() => say(T('leave-all-done')));
  }
  document.addEventListener('click', (e) => {
    const t = e.target, pop = document.getElementById('town-pop');
    const bigNum = GRAPH && t.closest('#props-pop .town-num');
    // All and None on the gear: everything it lists (All with what each needs), in one change.
    const bulkProps = GRAPH && t.closest('#props-pop [data-props-all], #props-pop [data-props-none]');
    if (bulkProps) { const { edits } = pickEdits(gearPicks(), bulkProps.hasAttribute('data-props-all')); return edits.length ? edit(edits) : null; }
    if (bigNum) return edit([{ op: 'patch', table: worldTable().name, key: worldKey(), values: { [bigNum.dataset.setting]: Number(bigNum.dataset.value) } }]);
    if (!pop || !TOWN) return null;
    if (t.closest('#town-close')) { closePanel(); return null; }
    if (t.closest('#leave-all')) { e.preventDefault(); return everyoneLeaves(); }
    const sw = t.closest('[data-switch]'); if (sw && !sw.disabled) return townAct(() => api('POST', `/api/versions/${sw.dataset.switch}/switch`));
    const rs = t.closest('[data-reset]'); if (rs) return townAct(() => api('POST', `/api/town/reset/${encodeURIComponent(rs.dataset.reset)}`));
    const pl = t.closest('[data-pull]'); if (pl) { openPullChooser(Number(pl.dataset.pull)); return null; }
    if (t.closest('#town-save')) { const name = document.getElementById('town-save-name'); return townAct(() => api('POST', '/api/town-admin/save', { name: name ? name.value : '' })); }
    if (t.closest('#town-discard')) return townAct(() => api('POST', '/api/town-admin/discard'));
    if (t.closest('#town-undo')) return townAct(() => api('POST', '/api/edits/undo'));
    if (t.closest('#town-redo')) return townAct(() => api('POST', '/api/edits/redo'));
    const num = t.closest('.town-num');
    if (num) return edit([{ op: 'patch', table: worldTable().name, key: worldKey(), values: { [num.dataset.setting]: Number(num.dataset.value) } }]);
    const bulk = t.closest('[data-group-all], [data-group-none]');
    if (bulk) { e.preventDefault(); return switchGroup(bulk.dataset.groupAll ?? bulk.dataset.groupNone, bulk.dataset.groupAll !== undefined); }
    const item = t.closest('[data-join]');
    if (item && !item.disabled) { const from = joinFrom; joinFrom = null; return join(item.getAttribute('data-join'), from, e); }
    return null;
  });
  document.addEventListener('keydown', (e) => { if (TOWN && e.key === 'Escape') closePanel(); });
  function changePortrait(form) {
    const url = form.querySelector('input[type="text"]').value.trim();
    if (!url) return null;
    if (!/^https?:\/\/\S+$/i.test(url)) throw new Error(T('portrait-bad-address'));
    const who = form.closest('.person').dataset.id, p = portraitTable(), key = `${who}-picture`, edits = [];
    if (p.rows.some((r) => String(r[p.key]) === key)) edits.push({ op: 'patch', table: p.name, key, values: { Image: url } });
    else edits.push({ op: 'insert', table: p.name, values: { [p.key]: key, DisplayName: nameOf(who), Page: null, Image: url, SortOrder: Math.max(0, ...p.rows.map((r) => Number(r.SortOrder) || 0)) + 1 } });
    edits.push({ op: 'patch', table: things().name, key: who, values: { [portraitLink()]: key } });
    return edits;
  }
  function card(row) {
    const t = things(), id = String(row[t.key]);
    const classes = classesOf(row).map(({ c, state, conclusion }) => (state === 'defined'
      ? `<span class="chip defined" title="${esc(T('class-defined'))}" data-defined="${esc(c.ObjectClass)}">${dag(c.TableName, c.FlagField, id, esc(className(c)))}<small>${esc(T('defined-tag'))}</small></span>`
      : `<button type="button" class="chip ${state}" data-flag="${esc(c.FlagField)}" data-on="${state === 'stated' ? '0' : '1'}" title="${esc(T(`class-${state}`))}"${state === 'concluded' ? ruleAttr(F.rulesOf.get(conclusion.FactPatternId)) : ''}>${state === 'concluded' ? dag(conclusion.TableName, conclusion.FlagField, id, esc(c.ObjectClass)) : esc(c.ObjectClass)}` +
      (state === 'off' ? '' : `<small>${esc(T(state === 'stated' ? 'stated-tag' : 'concluded-tag'))}</small>`) + '</button>')).join('');
    const wording = [...new Set(kind('class').map((c) => c.Wording))].join(' / ');

    // The facts about this individual, grouped the way the page words each table (Family, Friends, School...).
    // Every card keeps the same order: the groups and their lines as the patterns list them, links first.
    const groups = new Map();
    const lineIn = (tableName, wording) => {
      const g = worded(`group-${tableName}`, words(tableName));
      if (!groups.has(g)) groups.set(g, new Map());
      if (!groups.get(g).has(wording)) groups.get(g).set(wording, []);
      return groups.get(g).get(wording);
    };
    const line = (p) => lineIn(p.TableName, p.Wording);
    for (const p of [...linkKinds(), ...kind('conclusion').filter((c) => isBlank(c.ObjectClass)), ...kind('record'), ...kind('attribute')]) line(p);
    const put = (p, html) => line(p).push(html);
    for (const f of F.facts) {
      if (f.s !== id) continue;
      const bad = f.bad ? ' bad' : '';
      put(f.p, f.state === 'stated'
        ? `<span class="chip stated${bad}" title="${esc(T('stated-tag'))}">${avatar(person(f.o), 'mini')}${esc(nameOf(f.o))}<button type="button" class="x" data-unstate="${esc(f.p.FactPatternId)}" data-key="${esc(f.key)}" aria-label="${esc(T('remove'))}">×</button></span>`
        : `<span class="chip concluded${bad}" title="${esc(T('concluded-by', { rule: ruleNames(f.rules) }))}" data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)}>${avatar(person(f.o), 'mini')}${dag(f.p.TableName, f.p.FlagField, f.key, esc(nameOf(f.o)))}<small>${esc(T('concluded-tag'))}</small></span>`);
    }
    // A fact read from its object's side (FactPatterns InverseWording): the school lists who attends it, a grandchild
    // its grandparents, so a card's count is always of what it lists.
    for (const f of F.facts) {
      if (f.o !== id || isBlank(f.p.InverseWording)) continue;
      const bad = f.bad ? ' bad' : '';
      lineIn(f.p.TableName, f.p.InverseWording).push(f.state === 'stated'
        ? `<span class="chip stated${bad}" title="${esc(T('stated-tag'))}">${avatar(person(f.s), 'mini')}${esc(nameOf(f.s))}</span>`
        : `<span class="chip concluded${bad}" title="${esc(T('concluded-by', { rule: ruleNames(f.rules) }))}" data-light="fact:${esc(f.id)}"${ruleAttr(f.rules)}>${avatar(person(f.s), 'mini')}${dag(f.p.TableName, f.p.FlagField, f.key, esc(nameOf(f.s)))}<small>${esc(T('concluded-tag'))}</small></span>`);
    }
    for (const p of kind('record')) {
      const tt = table(p.TableName);
      for (const r of tt.rows) {
        if (r[p.SubjectField] !== id) continue;
        const current = r[p.InEffectField] === true, on = r[p.FlagField] === true;
        put(p, `<span class="chip ${current ? 'stated' : 'off'}" title="${esc(T(current ? 'record-current' : on ? 'record-replaced' : 'record-off'))}">` +
          `<button type="button" class="x value" data-record-switch="${esc(p.TableName)}" data-key="${esc(r[tt.key])}" data-flag="${esc(p.FlagField)}" data-on="${on ? '0' : '1'}">${esc(r[p.ObjectField])}</button>` +
          `<button type="button" class="x" data-remove="${esc(p.TableName)}" data-key="${esc(r[tt.key])}" aria-label="${esc(T('remove'))}">×</button></span>`);
      }
    }
    for (const a of kind('attribute').filter((x) => isDefined(x.Property))) put(a, `<input type="text" data-attr="${esc(a.ObjectField)}" value="${esc(row[a.ObjectField] ?? '')}" aria-label="${esc(`${row.Label} ${a.Wording}`)}">`);
    // Her properties with no column here: a value one sits with the attributes (a box to state it
    // while nothing is stated), an individual one with the other facts. Each stated fact is a chip.
    const mine = otherFacts(id);
    for (const op of otherProps().filter((x) => !x.individuals)) {      // (a property whose values are individuals is a link: its facts are above)
      const chips = lineIn(t.name, op.wording);
      const stated = mine.filter((f) => f.property === op.id);
      for (const f of stated) {
        chips.push(`<span class="chip stated" title="${esc(T('stated-tag'))}">${op.individuals ? avatar(person(f.text), 'mini') + esc(nameOf(f.text)) : esc(f.text)}` +
          `<button type="button" class="x" data-remove="${esc(f.table)}" data-key="${esc(f.key)}" aria-label="${esc(T('remove'))}">×</button></span>`);
      }
      if (!op.individuals && !stated.length) chips.push(`<input type="text" data-other="${esc(op.id)}" aria-label="${esc(`${row.Label} ${op.wording}`)}">`);
    }
    const facts = [...groups].map(([name, lines]) => [name, [...lines].filter(([, chips]) => chips.length)]).filter(([, lines]) => lines.length)
      .map(([name, lines]) => `<section class="group"><h4>${esc(name)}</h4><ul class="facts">` +
        lines.map(([said, chips]) => `<li><span class="wording">${esc(said)}</span>${chips.join('')}</li>`).join('') + '</ul></section>').join('');

    // The headline counts (ChildCount, FriendCount...); the counts behind them are under Everything known.
    const stats = t.fields.filter((f) => !f.stored && isNumber(f) && row[f.name] > 0 && /^[A-Z][a-z]+Count$/.test(f.name))
      .map((f) => `<div title="${esc(f.description)}"><dt>${esc(countWords(`stat-${f.name}`, words(f.name.replace(/Count$/, '')), row[f.name]))}</dt><dd>${dag(t.name, f.name, id, esc(row[f.name]))}</dd></div>`).join('');
    const clashes = clashesOf(id).map((c) => `<p class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</p>`).join('');
    const choices = [...kind('link'), ...kind('record')].filter((p) => isDefined(p.Property)).map((p) => `<option value="${esc(p.FactPatternId)}">${esc(p.Wording)}</option>`).join('') +
      otherProps().map((op) => `<option value="other:${esc(op.id)}">${esc(op.wording)}</option>`).join('');
    return `<article class="person card${id === selected ? ' sel' : ''}${clashes ? ' clash' : ''}" data-id="${esc(id)}" data-light="who:${esc(id)}">
      <div class="person-top">
        <button type="button" class="face" data-select="${esc(id)}" aria-pressed="${id === selected}" title="${esc(T('show-in-graph', { name: row.Label }))}" aria-label="${esc(T('show-in-graph', { name: row.Label }))}">${avatar(row)}</button>
        <div class="who">
          <input type="text" class="name" data-attr="Label" value="${esc(row.Label)}" aria-label="${esc(T('name-label'))}">
          ${isDefined('isA') ? `<div class="classes"><span class="wording">${esc(wording)}</span>${classes}</div>` : ''}
        </div>
      </div>
      ${clashes}
      ${stats ? `<dl class="tiles">${stats}</dl>` : ''}
      ${facts}
      <details class="person-more" data-more="${esc(id)}"${openMore.has(id) ? ' open' : ''}>
        <summary>${esc(T('add-fact-title'))}</summary>
        <form class="composer" data-add>
          <select aria-label="${esc(T('add-fact-what'))}">${choices}</select>
          <input type="text" list="names" placeholder="${esc(T('add-fact-placeholder'))}" aria-label="${esc(T('add-fact-placeholder'))}">
          <button type="submit" class="go" title="${esc(T('add-fact-button'))}" aria-label="${esc(T('add-fact-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
        </form>
        <div class="chips">
          <details class="chip-pop" data-chip="${esc(id)}|portrait"${openChips.has(`${id}|portrait`) ? ' open' : ''}>
            <summary title="${esc(T('portrait-title'))}">${row.PortraitImage ? `<img src="${esc(row.PortraitImage)}" alt="">` : '<span class="chip-blank"></span>'}<span>${esc(T('portrait-title'))}</span></summary>
            <div class="chip-panel">
              <div class="portrait-grid" role="group" aria-label="${esc(T('portrait-title'))}">
                <button type="button" class="pick none${row[portraitLink()] ? '' : ' on'}" data-portrait-pick="" title="${esc(T('portrait-none'))}" aria-pressed="${!row[portraitLink()]}">&#8709;</button>
                ${portraitTable().rows.map((r) => { const key = String(r[portraitTable().key]); return `<button type="button" class="pick${key === String(row[portraitLink()]) ? ' on' : ''}" data-portrait-pick="${esc(key)}" title="${esc(r.DisplayName)}" aria-pressed="${key === String(row[portraitLink()])}"><img src="${esc(r.Image)}" alt="${esc(r.DisplayName)}" loading="lazy"></button>`; }).join('')}
              </div>
              <form class="composer" data-portrait>
                <input type="text" placeholder="${esc(T('portrait-address'))}" aria-label="${esc(T('portrait-address'))}">
                <button type="submit" class="go" title="${esc(T('portrait-button'))}" aria-label="${esc(T('portrait-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
              </form>
            </div>
          </details>
          <details class="chip-pop" data-chip="${esc(id)}|property"${openChips.has(`${id}|property`) ? ' open' : ''}>
            <summary title="${esc(T('add-property-title'))}"><span class="plus">+</span><span>${esc(T('add-property-title'))}</span></summary>
            <form class="chip-panel composer" data-add-property>
              <input type="text" placeholder="${esc(T('add-property-name'))}" aria-label="${esc(T('add-property-title'))}">
              <span class="seg" role="radiogroup" aria-label="${esc(T('add-property-title'))}">
                ${[['string', 'add-property-text'], ['integer', 'add-property-number'], ['link', 'add-property-person']].map(([v, k], i) => `<label><input type="radio" name="ptype-${esc(id)}" value="${v}"${i ? '' : ' checked'}><span>${esc(T(k))}</span></label>`).join('')}
              </span>
              <button type="submit" class="go" title="${esc(T('add-property-button'))}" aria-label="${esc(T('add-property-button'))}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></button>
            </form>
          </details>
          <button type="button" class="small" data-details>${esc(T('details-button'))}</button>
          <button type="button" class="small danger leave" data-remove-person>${esc(T('remove-person'))}</button>
        </div>
      </details>
    </article>`;
  }
  function renderPeople() {
    $('cards').innerHTML = `<datalist id="names">${nameOptions()}</datalist>` + things().rows.map(card).join('');
  }

  // The portraits nobody wears yet are people who could be named: a name that is theirs (as the cast writes it, Cartman, or the portrait's own name)
  // is that individual, wearing the portrait (owner, 2026-12-13: "the dropdown when setting an object should assume that it is an individual if it
  // matches one of the named portraits in the rulebook"), and the suggestions under every field that takes an object offer them.
  const portraitLabel = (row) => String(row[portraitTable().key]).replace(/([a-z0-9])([A-Z])/g, '$1 $2');
  const namedPortrait = (typed) => { const k = String(typed).trim().toLowerCase(); return k ? joinable().find((r) => portraitLabel(r).toLowerCase() === k || String(r.DisplayName || '').toLowerCase() === k) : undefined; };
  const nameOptions = (skip = []) => [...things().rows.filter((r) => !skip.includes(String(r[things().key]))).map((r) => r.Label), ...joinable().map(portraitLabel)].map((n) => `<option value="${esc(n)}">`).join('');
  // A name a reader typed: the individual it is, or the edits that make a new one.
  function named(typed, edits) {
    const t = things();
    const found = t.rows.find((r) => r.Label === typed);
    if (found) return String(found[t.key]);
    const portrait = namedPortrait(typed), label = portrait ? portraitLabel(portrait) : typed;
    const there = portrait && t.rows.find((r) => r.Label === label);
    if (there) return String(there[t.key]);
    const base = label.replace(/[^A-Za-z0-9]+/g, '') || 'Thing';
    let id = base;
    for (let n = 2; t.rows.some((r) => String(r[t.key]) === id) || edits.some((e) => e.values?.[t.key] === id); n++) id = `${base}-${n}`;
    const last = Math.max(0, ...t.rows.map((r) => r.SortOrder || 0), ...edits.map((e) => e.values?.SortOrder || 0));
    edits.push({ op: 'insert', table: t.name, values: { [t.key]: id, Label: label, SortOrder: last + 1, ...worldLink(t), ...(portrait ? { [portraitLink()]: String(portrait[portraitTable().key]) } : {}) } });
    return id;
  }
  // The edits that state one link of a pattern between two individuals.
  function stateLink(pattern, subject, object, edits) {
    const tt = table(pattern.TableName);
    if (object === subject) throw new Error(T('same-person'));
    const ofProperty = (r) => isBlank(pattern.PropertyField) || r[pattern.PropertyField] === pattern.Property;
    const there = tt.rows.find((r) => r[pattern.SubjectField] === subject && r[pattern.ObjectField] === object && ofProperty(r));
    if (there && !isBlank(pattern.FlagField)) edits.push({ op: 'patch', table: tt.name, key: there[tt.key], values: { [pattern.FlagField]: true } });
    else if (!there) edits.push({ op: 'insert', table: tt.name, values: { [tt.key]: `${subject}|${pattern.Property}|${object}`, ...worldLink(tt),
      [pattern.SubjectField]: subject, [pattern.ObjectField]: object, ...(isBlank(pattern.FlagField) ? {} : { [pattern.FlagField]: true }),
      ...(isBlank(pattern.PropertyField) ? {} : { [pattern.PropertyField]: pattern.Property, [pattern.SeqField]: nextSeq(kind('other')[0]) }) } });
  }
  // The number the next other fact is stated with: after every other fact and every record.
  const nextSeq = (o) => Math.max(0, ...table(o.TableName).rows.map((r) => r[o.SeqField]), ...kind('record').flatMap((p) => table(p.TableName).rows.map((r) => r[p.SeqField]))) + 1;
  // The edits that state a fact with one of her properties the model has no column for: an other fact.
  function stateOther(propertyId, subject, text, edits) {
    const op = otherProps().find((x) => x.id === propertyId);
    const o = kind('other')[0], tt = table(o.TableName);
    const object = op.individuals ? named(text, edits) : text;
    if (op.individuals && object === subject) throw new Error(T('same-person'));
    edits.push({ op: 'insert', table: tt.name, values: { [tt.key]: factId(subject, propertyId, object), ...worldLink(tt),
      [o.SubjectField]: subject, [o.PropertyField]: propertyId, [o.ObjectField]: object, [o.SeqField]: nextSeq(o) } });
  }
  // The edits that state one fact of a pattern about a subject, from what a reader typed.
  function stating(pattern, subject, text, edits) {
    if (pattern.Kind !== 'record') return stateLink(pattern, subject, named(text, edits), edits);
    const tt = table(pattern.TableName);
    const f = tt.fields.find((x) => x.name === pattern.ObjectField);
    const value = isNumber(f) ? Number(text) : text;
    if (Number.isNaN(value)) throw new Error(T('not-a-number', { value: text, field: pattern.Wording }));
    const seq = Math.max(0, ...kind('record').flatMap((p) => table(p.TableName).rows.map((r) => r[p.SeqField]))) + 1;
    edits.push({ op: 'insert', table: tt.name, values: { [tt.key]: `${subject}|${pattern.Property}|${seq}`, ...worldLink(tt),
      [pattern.SubjectField]: subject, [pattern.ObjectField]: value, [pattern.SeqField]: seq, [pattern.FlagField]: true } });
    return null;
  }

  // =====================================================================================
  // Relationships: every link as the state it is in. Each row of a link table can hold a fact
  // from either end; a fact is stated (a box to tick), concluded by a rule, or neither.
  // =====================================================================================
  const tagged = (rules) => `<span class="tag concluded">${esc(T('concluded-by', { rule: ruleNames(rules) }))}</span>`;
  const sectionHead = (name) => `<div class="tablehead"><h3>${esc(words(name))}</h3><p>${esc(table(name).description)}</p></div>`;
  const whoOptions = () => things().rows.map((r) => `<option value="${esc(r[things().key])}">${esc(r.Label)}</option>`).join('');
  const none = () => `<li class="none">${esc(T('no-rows'))}</li>`;

  function linkSection(name) {
    const t = table(name);
    const links = kind('link').filter((p) => p.TableName === name);
    const conclusions = kind('conclusion').filter((p) => p.TableName === name && isBlank(p.ObjectClass));
    const lanes = [];                                    // one per fact a row can hold: a property read from one end to the other
    for (const p of [...links, ...conclusions]) {
      let lane = lanes.find((x) => x.Property === p.Property && x.SubjectField === p.SubjectField && x.ObjectField === p.ObjectField);
      if (!lane) lanes.push(lane = { Property: p.Property, SubjectField: p.SubjectField, ObjectField: p.ObjectField, Wording: p.Wording, conclusions: [] });
      if (p.Kind === 'link') lane.link = p; else lane.conclusions.push(p);
    }
    // Candidate rows (a pairs pattern fills the table) are every pair there could be: only the ones that say something are listed.
    const candidates = kind('pairs').some((p) => p.TableName === name);
    const says = (r) => lanes.some((lane) => { const id = factId(String(r[lane.SubjectField]), lane.Property, String(r[lane.ObjectField])); return F.is(id, 'stated') || F.is(id, 'concluded'); });
    const rows = t.rows.filter((r) => !candidates || says(r)).map((r) => {
      const key = r[t.key], a = String(r[links[0].SubjectField]), b = String(r[links[0].ObjectField]);
      const body = lanes.map((source) => {
        // The conclusion pattern whose flag is set on this row (two rules can conclude the same kind of fact).
        const lane = { ...source, conclusion: source.conclusions.find((c) => r[c.FlagField] === true) };
        const s = String(r[lane.SubjectField]), o = String(r[lane.ObjectField]), id = factId(s, lane.Property, o);
        const stated = F.is(id, 'stated'), concluded = F.is(id, 'concluded'), bad = F.clashing.has(id) && (stated || concluded);
        const own = lane.link && !isBlank(lane.link.FlagField);
        const again = links.find((p) => p.Property === lane.Property);           // the pattern that would state it from this end
        const say = own ? `<label class="tick"><input type="checkbox" data-flag-cell="${esc(lane.link.FlagField)}" data-table="${esc(name)}" data-key="${esc(key)}" ${r[lane.link.FlagField] === true ? 'checked' : ''}>${esc(T('stated-tag'))}</label>`
          : (stated ? `<span class="tag stated">${esc(T('stated-tag'))}</span>`
            : (again ? `<button type="button" class="small" data-state-link="${esc(again.FactPatternId)}" data-s="${esc(s)}" data-o="${esc(o)}">${esc(T('add-fact-button'))}</button>` : ''));
        return `<div class="lane ${stated ? 'stated' : (concluded ? 'concluded' : 'unknown')}${bad ? ' bad' : ''}"${concluded ? ` data-light="fact:${esc(id)}"` : ''}>` +
          `${concluded && lane.conclusion ? dag(lane.conclusion.TableName, lane.conclusion.FlagField, key, triple(nameOf(s), lane.Wording, nameOf(o))) : triple(nameOf(s), lane.Wording, nameOf(o))}<span class="marks">${concluded && lane.conclusion ? tagged(F.rulesOf.get(lane.conclusion.FactPatternId)) : ''}${say}</span></div>`;
      }).join('');
      const clashes = F.clashes.filter((c) => c.p.TableName === name && c.key === key).map((c) => `<p class="alarm">${esc(T('contradiction', { sentence: c.sentence }))}</p>`).join('');
      return `<li class="linkrow${clashes ? ' bad' : ''}${selected && (a === selected || b === selected) ? ' sel' : ''}" data-s="${esc(a)}" data-o="${esc(b)}">` +
        `<div class="pair">${avatar(person(a), 'mid')}<span>${esc(nameOf(a))}</span><span class="tie"></span>${avatar(person(b), 'mid')}<span>${esc(nameOf(b))}</span>` +
        (candidates ? '' : `<button type="button" class="x" data-remove="${esc(name)}" data-key="${esc(key)}" aria-label="${esc(T('remove'))}">×</button>`) + `</div>${body}${clashes}</li>`;
    }).join('');
    const pick = links.length > 1 ? `<select name="pattern" aria-label="${esc(T('add-fact-what'))}">${links.map((p) => `<option value="${esc(p.FactPatternId)}">${esc(p.Wording)}</option>`).join('')}</select>`
      : `<input type="hidden" name="pattern" value="${esc(links[0].FactPatternId)}"><span class="wording">${esc(links[0].Wording)}</span>`;
    return `<section class="rel">${sectionHead(name)}<ul class="linkrows">${rows || none()}</ul>
      <form class="adder" data-add-link><select name="subject" aria-label="${esc(T('add-fact-who'))}">${whoOptions()}</select>${pick}
      <input type="text" name="object" list="names" autocomplete="off" placeholder="${esc(T('add-fact-placeholder'))}" aria-label="${esc(T('add-fact-whom'))}"><button type="submit" class="small">${esc(T('add-fact-button'))}</button></form></section>`;
  }
  // Candidate rows (every ordered pair of another table's rows): the ones a rule concludes from, then the rest in the model's own words.
  function pairsSection(p) {
    const t = table(p.TableName), source = table(p.SourceTable);
    const conclusions = kind('conclusion').filter((c) => c.TableName === p.TableName);
    const from = (key) => source.rows.find((r) => String(r[source.key]) === String(key))?.Name ?? key;
    const held = [], rest = [];
    for (const r of t.rows) {
      const c = conclusions.find((x) => r[x.FlagField] === true);
      if (!c) { rest.push(`<li>${esc(r.Name)}</li>`); continue; }
      const s = String(r[c.SubjectField]), o = String(r[c.ObjectField]);
      held.push(`<li class="linkrow${selected && (s === selected || o === selected) ? ' sel' : ''}" data-s="${esc(s)}" data-o="${esc(o)}" data-light="fact:${esc(factId(s, c.Property, o))}">` +
        `<div class="pair">${avatar(person(s), 'mid')}<span>${esc(nameOf(s))}</span><span class="tie con"></span>${avatar(person(o), 'mid')}<span>${esc(nameOf(o))}</span></div>` +
        `<div class="lane concluded">${dag(c.TableName, c.FlagField, r[t.key], triple(nameOf(s), c.Wording, nameOf(o)))}<span class="marks">${tagged(F.rulesOf.get(c.FactPatternId))}</span></div>` +
        `<p class="because">${esc(T('pair-from', { upper: from(r[p.SubjectField]), lower: from(r[p.ObjectField]) }))}</p></li>`);
    }
    return `<section class="rel">${sectionHead(p.TableName)}<ul class="linkrows">${held.join('')}</ul>` +
      (rest.length ? `<details class="candidates"><summary>${esc(T('pairs-none'))}</summary><ul>${rest.join('')}</ul></details>` : '') + '</section>';
  }
  // A property with one current value: every statement ever made, and which one is in effect.
  function recordSection(p) {
    const t = table(p.TableName);
    const f = t.fields.find((x) => x.name === p.ObjectField);
    const rows = t.rows.slice().sort((a, b) => (b[p.SeqField] ?? 0) - (a[p.SeqField] ?? 0)).map((r) => {
      const s = String(r[p.SubjectField]), current = r[p.InEffectField] === true, on = r[p.FlagField] === true;
      const state = current ? 'current' : (on ? 'replaced' : 'off');
      return `<li class="linkrow${selected === s ? ' sel' : ''}" data-s="${esc(s)}" data-o="">` +
        `<div class="lane ${current ? 'stated' : 'unknown'}">${avatar(person(s), 'mid')}${triple(nameOf(s), p.Wording, r[p.ObjectField])}<span class="marks">` +
        `<span class="tag ${current ? 'stated' : 'off'}" title="${esc(T(`record-${state}`))}">${esc(T(`record-tag-${state}`))}</span>` +
        `<label class="tick"><input type="checkbox" data-flag-cell="${esc(p.FlagField)}" data-table="${esc(t.name)}" data-key="${esc(r[t.key])}" ${on ? 'checked' : ''}>${esc(T('record-on'))}</label>` +
        `<button type="button" class="x" data-remove="${esc(t.name)}" data-key="${esc(r[t.key])}" aria-label="${esc(T('remove'))}">×</button></span></div></li>`;
    }).join('');
    return `<section class="rel">${sectionHead(t.name)}<ul class="linkrows">${rows || none()}</ul>
      <form class="adder" data-add-link><select name="subject" aria-label="${esc(T('add-fact-who'))}">${whoOptions()}</select>
      <input type="hidden" name="pattern" value="${esc(p.FactPatternId)}"><span class="wording">${esc(p.Wording)}</span>
      <input type="${isNumber(f) ? 'number' : 'text'}" name="value" aria-label="${esc(T('add-fact-value'))}"><button type="submit" class="small">${esc(T('add-fact-button'))}</button></form></section>`;
  }
  // Stated facts the model has no table for, word for word.
  function otherSection(p) {
    const t = table(p.TableName);
    if (!t.rows.length) return '';
    return `<section class="rel">${sectionHead(t.name)}<ul class="linkrows">` + t.rows.map((r) =>
      `<li class="linkrow" data-s="" data-o=""><div class="lane stated"><span>${esc(r.Name)}</span><span class="marks"><span class="tag stated">${esc(T('stated-tag'))}</span>` +
      `<button type="button" class="x" data-remove="${esc(t.name)}" data-key="${esc(r[t.key])}" aria-label="${esc(T('remove'))}">×</button></span></div></li>`).join('') + '</ul></section>';
  }
  function renderRelationships() {
    $('relationships').innerHTML = [...new Set(kind('link').map((p) => p.TableName))].map(linkSection).join('') +
      kind('pairs').filter((p) => !kind('link').some((l) => l.TableName === p.TableName) && kind('conclusion').some((c) => c.TableName === p.TableName)).map(pairsSection).join('') +
      kind('record').map(recordSection).join('') + kind('other').map(otherSection).join('');
  }

  // ---- every table of the model, as a grid: stored cells are edited in place, computed ones are shown
  function control(f, v, at) {
    if (f.datatype === 'boolean') return `<input type="checkbox" ${at} ${v === true ? 'checked' : ''}>`;
    if (f.relatedTo && V.tables[f.relatedTo]) {
      const rt = V.tables[f.relatedTo];
      const options = rt.rows.map((r) => `<option value="${esc(r[rt.key])}" ${String(r[rt.key]) === String(v) ? 'selected' : ''}>${esc(r.Name ?? r.Label ?? r[rt.key])}</option>`).join('');
      return `<select ${at}>${f.nullable ? '<option value=""></option>' : ''}${options}</select>`;
    }
    return `<input type="${isNumber(f) ? 'number' : 'text'}" ${at} value="${esc(v ?? '')}">`;
  }
  function cell(t, f, row, editable) {
    const v = row[f.name];
    if (f.stored && editable && f.name !== t.key) return `<td>${control(f, v, `data-cell="${esc(f.name)}"`)}</td>`;
    const text = f.datatype === 'boolean' ? (v === true ? '✓' : v === false ? T('value-no') : '') : (v ?? '');
    return `<td class="${f.stored ? '' : 'computed'}" title="${esc(f.formula || '')}">${f.stored ? esc(text) : dag(t.name, f.name, row[t.key], esc(text))}</td>`;
  }
  // A long table of candidate rows (hundreds: every two ancestries that meet) is drawn when a reader opens it.
  const LONG = 30, openGrids = new Set();
  function grid(name) {
    const t = table(name);
    const generated = kind('pairs').some((p) => p.TableName === name);     // candidate rows are made, not typed
    if (TABLES) return tableView(name, t, generated);
    const folded = generated && t.rows.length > LONG;
    if (folded && !openGrids.has(name)) {
      return `<div class="tablehead" id="table-${esc(name)}"><h3>${esc(name)}</h3><p>${esc(t.description)}</p></div>` +
        `<details class="candidates" data-grid="${esc(name)}"><summary>${esc(T('grid-candidates', { count: t.rows.length }))}</summary></details>`;
    }
    const head = t.fields.map((f) => `<th class="${f.stored ? '' : 'computed'}" title="${esc(f.description)}">${esc(f.name)}<span class="kind">${esc(T(`kind-${f.type}`))}</span></th>`).join('');
    const body = t.rows.map((row) => `<tr data-key="${esc(row[t.key])}">${t.fields.map((f) => cell(t, f, row, !generated)).join('')}` +
      `<td>${generated ? '' : `<button type="button" class="x" data-remove="${esc(name)}" data-key="${esc(row[t.key])}" aria-label="${esc(T('remove'))}">×</button>`}</td></tr>`).join('');
    const adder = generated ? '' : `<tr class="new">${t.fields.map((f) => (f.stored
      ? `<td>${control(f, f.relatedTo === worldTable().name ? worldKey() : null, `data-new-cell="${esc(f.name)}" placeholder="${esc(f.name)}" aria-label="${esc(f.name)}"`)}</td>` : '<td></td>')).join('')}` +
      `<td><button type="button" class="small" data-insert="${esc(name)}">${esc(T('add-row'))}</button></td></tr>`;
    const rowsHtml = `<div class="gridwrap" data-scroll-key="town:${esc(name)}"><table class="rows" data-table="${esc(name)}"><thead><tr>${head}<th></th></tr></thead><tbody>${body}${adder}</tbody></table></div>`;
    return `<div class="tablehead" id="table-${esc(name)}"><h3>${esc(name)}</h3><p>${esc(t.description)}</p></div>` +
      (folded ? `<details class="candidates" data-grid="${esc(name)}" open><summary>${esc(T('grid-candidates', { count: t.rows.length }))}</summary>${rowsHtml}</details>` : rowsHtml);
  }
  // ?frame=tables. A candidate row is in use when a fact pattern of its table marks it: it is stated, or concluded.
  function tableView(name, t, generated) {
    const flags = V.patterns.filter((p) => p.TableName === name && ['link', 'conclusion', 'contradiction'].includes(p.Kind) && !isBlank(p.FlagField)).map((p) => p.FlagField);
    const rows = generated && onlyUsed ? t.rows.filter((row) => flags.some((f) => row[f] === true)) : t.rows;
    const head = t.fields.map((f) => `<th class="${f.stored ? '' : 'computed'}" title="${esc(f.description)}">${esc(f.name)}<span class="kind">${esc(T(`kind-${f.type}`))}</span></th>`).join('');
    const body = rows.map((row) => `<tr data-key="${esc(row[t.key])}">${t.fields.map((f) => cell(t, f, row, !generated)).join('')}` +
      `<td>${generated ? '' : `<button type="button" class="x" data-remove="${esc(name)}" data-key="${esc(row[t.key])}" aria-label="${esc(T('remove'))}">×</button>`}</td></tr>`).join('');
    const adder = generated ? '' : `<tr class="new">${t.fields.map((f) => (f.stored
      ? `<td>${control(f, f.relatedTo === worldTable().name ? worldKey() : null, `data-new-cell="${esc(f.name)}" placeholder="${esc(f.name)}" aria-label="${esc(f.name)}"`)}</td>` : '<td></td>')).join('')}` +
      `<td><button type="button" class="small" data-insert="${esc(name)}">${esc(T('add-row'))}</button></td></tr>`;
    const left = t.rows.length - rows.length;
    return `<div class="tablehead" id="table-${esc(name)}"><h3>${esc(name)}</h3><p>${esc(t.description)}</p>` +
      `<p class="table-count">${esc(T('tables-rows', { count: rows.length }))}${left ? ` · ${esc(T('tables-hidden', { count: left }))}` : ''}</p></div>` +
      `<div class="gridwrap" data-scroll-key="town:${esc(name)}"><table class="rows" data-table="${esc(name)}"><thead><tr>${head}<th></th></tr></thead><tbody>${body}${adder}</tbody></table></div>`;
  }
  function renderGrids() {
    const names = Object.keys(V.tables);
    if (TABLES) {
      // The tables the town's facts live in (the ones a fact pattern names) lead; the rest are behind the page.
      const named = new Set(V.patterns.map((p) => p.TableName).filter((n) => !isBlank(n)));
      const own = names.filter((n) => named.has(n)), rest = names.filter((n) => !named.has(n));
      if (!names.includes(shownTable)) shownTable = own[0] ?? names[0];
      const item = (n) => `<button type="button" data-show-table="${esc(n)}" aria-pressed="${n === shownTable}"><span>${esc(n)}</span><small>${V.tables[n].rows.length}</small></button>`;
      $('model-index').innerHTML = `<label class="only-used"><input type="checkbox" data-only-used ${onlyUsed ? 'checked' : ''}> ${esc(T('tables-filter'))}</label>` +
        `<span class="list-title">${esc(T('tables-own'))}</span>${own.map(item).join('')}<span class="list-title">${esc(T('tables-other'))}</span>${rest.map(item).join('')}`;
      window.RulebookAdmin.remember('town:@table', shownTable);
      $('model').innerHTML = grid(shownTable);
      window.RulebookAdmin.restoreScroll($('model'));
      return;
    }
    $('model-index').innerHTML = `<span>${esc(T('model-index'))}</span>` + names.map((n) => `<a href="#table-${esc(n)}">${esc(n)}</a>`).join('');
    $('model').innerHTML = names.map(grid).join('');
    window.RulebookAdmin.restoreScroll($('model'));
  }

  // ---- everything the model knows about one individual, by how it is known
  function details(id) {
    const t = things(), row = person(id);
    // A computed no or 0 says nothing is known (the model is open world), so it is not listed.
    const group = (type) => t.fields.filter((f) => f.type === type && f.name !== t.key && !isBlank(row[f.name]) && (f.stored || (row[f.name] !== false && row[f.name] !== 0)))
      .map((f) => `<dt>${esc(words(f.name))}</dt><dd>${esc(row[f.name] === true ? T('value-yes') : row[f.name] === false ? T('value-no') : row[f.name])}</dd><dd class="rule">${esc(f.description)}</dd>`).join('');
    const sections = ['raw', 'relationship', 'lookup', 'aggregation', 'calculated'].map((type) => {
      const body = group(type);
      return body ? `<h3>${esc(T(`detail-${type}`))}</h3><dl>${body}</dl>` : '';
    }).join('');
    // And what is stated about them that the model has no column for, word for word.
    const props = otherProps();
    const others = otherFacts(id).map((f) => {
      const op = props.find((x) => x.id === f.property);
      return `<dt>${esc(op ? op.wording : f.property)}</dt><dd>${esc(op && op.individuals ? nameOf(f.text) : f.text)}</dd><dd class="rule">${esc(T('detail-other-rule', { property: f.property }))}</dd>`;
    }).join('');
    $('detail').innerHTML = `<div class="detail-top">${avatar(row)}<div><h2>${esc(T('details-title', { name: row.Label }))}</h2><p class="hint">${esc(T('details-hint'))}</p></div></div>` +
      `${sections}${others ? `<h3>${esc(T('detail-other'))}</h3><dl>${others}</dl>` : ''}<form method="dialog"><button>${esc(T('close'))}</button></form>`;
    $('detail').showModal();
    $('detail').scrollTop = 0;                     // the dialog opens at its top, not at its Close button
  }

  function render() {
    F = readFacts();
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', T(el.dataset.label));
    document.title = T('title');
    document.body.dataset.tab = tab;
    H.timing(V.ms);
    $('tabs').innerHTML = TABS.map((k) => `<button type="button" data-tab="${k}" aria-pressed="${k === tab}">${esc(T(`tab-${k}`))}</button>`).join('');
    for (const k of TABS) $(`tab-${k}`).hidden = k !== tab;
    renderWorld();
    drawGraph();
    renderPeople();
    renderRelationships();
    renderGrids();
    fillPop();
    explain().catch((e) => { console.error(e); say(e.message, true); });
  }

  // The explainer opens every value marked data-er-dag, computing its witness from the model's own rows (the ones
  // on this page, not the rulebook file's) with the model's own generated TypeScript.
  let explainerReady = false;
  async function explain() {
    const X = window.EffortlessExplainer;
    if (!X) throw new Error("The model's explainer did not load (/sdlaf-model/explainer/rulebook-explainer-dag/): build the project talismans-southpark-sdlaf");
    if (!explainerReady) { X.init({ mode: 'modal', corner: 'bottom-right' }); explainerReady = true; } else X.enhanceCells(document);
    X.setRows(await api('GET', '/api/sdlaf/rows'));
  }

  // ---- what a reader does
  const typedValue = (el) => (el.type === 'checkbox' ? el.checked : el.value === '' ? null : el.type === 'number' ? Number(el.value) : el.value);
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.type === 'range' && el.dataset.setting) { const lab = el.closest('.town-setting')?.querySelector('label'); if (lab) lab.textContent = T('town-setting-title', { count: Number(el.value) }); }
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset.onlyUsed !== undefined) { onlyUsed = el.checked; renderGrids(); return explain().catch((err) => { console.error(err); say(err.message, true); }); }
    // The thumbnail's relationship: ticking it switches on the rules it needs, in the same change.
    if (GRAPH && el.dataset.prop) return togglePick(relPick(el.dataset.prop), el.checked);
    if (GRAPH && el.dataset.propPick) return togglePick(el.dataset.propPick, el.checked);
    // Ticking a pick of the Town panel (a link, a rule or a class) switches on what it needs, in the same change.
    if (TOWN && (el.dataset.define || el.dataset.rule) && el.closest('[data-pick]')) return togglePick(el.closest('[data-pick]').dataset.pick, el.checked);
    if (el.dataset.rule) return edit([{ op: 'patch', table: worldTable().name, key: worldKey(), values: { [el.dataset.rule]: el.checked } }]);
    if (el.dataset.setting) return edit([{ op: 'patch', table: worldTable().name, key: worldKey(), values: { [el.dataset.setting]: Number(el.value) } }]);
    if (el.dataset.flagCell) return edit([{ op: 'patch', table: el.dataset.table, key: el.dataset.key, values: { [el.dataset.flagCell]: el.checked } }]);
    const personCard = el.closest('.person');
    if (personCard && el.dataset.attr) {
      const f = things().fields.find((x) => x.name === el.dataset.attr);
      const value = el.value === '' ? null : isNumber(f) ? Number(el.value) : el.value;
      if (Number.isNaN(value)) { say(T('not-a-number', { value: el.value, field: words(f.name) }), true); return load(); }
      return edit([{ op: 'patch', table: things().name, key: personCard.dataset.id, values: { [el.dataset.attr]: value } }]);
    }
    if (personCard && el.dataset.other && el.value.trim()) {
      const edits = [];
      try { stateOther(el.dataset.other, personCard.dataset.id, el.value.trim(), edits); } catch (err) { return say(err.message, true); }
      return edit(edits);
    }
    const tr = el.closest('tr[data-key]');
    if (tr && el.dataset.cell) return edit([{ op: 'patch', table: el.closest('table').dataset.table, key: tr.dataset.key, values: { [el.dataset.cell]: typedValue(el) } }]);
    return null;
  });
  document.addEventListener('submit', (e) => {
    if (e.target.method === 'dialog') return;
    e.preventDefault();
    try {
      const edits = [];
      if (e.target.id === 'new-person') {
        const label = $('new-name').value.trim();
        if (!label) return;
        named(label, edits);
        if (!edits.length) throw new Error(T('already-here', { name: label }));
        $('new-name').value = '';
      } else if (e.target.dataset.add !== undefined) {
        const [select, input] = e.target.querySelectorAll('select, input[type="text"]');
        const text = input.value.trim();
        if (!text) return;
        const subject = e.target.closest('.person').dataset.id;
        if (select.value.startsWith('other:')) stateOther(select.value.slice(6), subject, text, edits);
        else stating(V.patterns.find((p) => p.FactPatternId === select.value), subject, text, edits);
      } else if (e.target.dataset.addProperty !== undefined) {
        addProperty(e.target);
        return;
      } else if (e.target.dataset.portrait !== undefined) {
        edits.push(...(changePortrait(e.target) ?? []));
      } else if (e.target.dataset.addLink !== undefined) {
        const form = e.target.elements, pattern = V.patterns.find((p) => p.FactPatternId === form.pattern.value);
        if (form.object) { if (form.object.value.trim()) stateLink(pattern, form.subject.value, named(form.object.value.trim(), edits), edits); }
        else if (form.value.value.trim()) stating(pattern, form.subject.value, form.value.value.trim(), edits);
      }
      if (edits.length) edit(edits);
    } catch (err) { say(err.message, true); }
  });
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b || b.closest('#app-header')) return;   // the header's own controls are the header's
    const d = b.dataset, personCard = b.closest('.person');
    if (d.tab) { tab = d.tab; localStorage.setItem('southpark.town-tab', tab); return render(); }
    if (d.showTable) { shownTable = d.showTable; renderGrids(); return explain().catch((err) => { console.error(err); say(err.message, true); }); }
    if (d.select) return select(d.select, 'card');
    if (personCard && d.flag && d.on !== undefined && !d.recordSwitch) return edit([{ op: 'patch', table: things().name, key: personCard.dataset.id, values: { [d.flag]: d.on === '1' } }]);
    if (d.recordSwitch) return edit([{ op: 'patch', table: d.recordSwitch, key: d.key, values: { [d.flag]: d.on === '1' } }]);
    if (d.unstate) {
      const p = patternById(d.unstate);
      return edit([isBlank(p.FlagField) ? { op: 'remove', table: p.TableName, key: d.key } : { op: 'patch', table: p.TableName, key: d.key, values: { [p.FlagField]: false } }]);
    }
    if (d.stateLink) {
      const edits = [];
      try { stateLink(patternById(d.stateLink), d.s, d.o, edits); } catch (err) { return say(err.message, true); }
      return edits.length ? edit(edits) : null;
    }
    if (d.remove) return edit([{ op: 'remove', table: d.remove, key: d.key }]);
    if (personCard && d.portraitPick !== undefined) return edit([{ op: 'patch', table: things().name, key: personCard.dataset.id, values: { [portraitLink()]: d.portraitPick || null } }]);
    if (d.removePerson !== undefined) return edit([{ op: 'remove', table: things().name, key: personCard.dataset.id }]);
    if (d.details !== undefined) return details(personCard.dataset.id);
    if (d.insert) {
      const values = {};
      for (const el of b.closest('tr').querySelectorAll('[data-new-cell]')) values[el.dataset.newCell] = typedValue(el);
      return edit([{ op: 'insert', table: d.insert, values }]);
    }
    return null;
  });

  // ---- the graph under the pointer: tap somebody to pick them, drag to move them (as on her page)
  function svgPoint(e) {
    const m = svg.getScreenCTM();
    return m ? [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d] : [0, 0];
  }
  // Beside a stop: the link about to be stated, an arrow from the edge of the one it starts at to the pointer; at
  // the edge of somebody else it ends on their edge, and they are the one it would name.
  function rubber(to) {
    let line = svg.querySelector('#rubber');
    for (const g of svg.querySelectorAll('.node.target')) g.classList.remove('target');
    if (!to) { if (line) line.remove(); return null; }
    if (!line) { line = document.createElementNS('http://www.w3.org/2000/svg', 'line'); line.id = 'rubber'; line.setAttribute('marker-end', 'url(#arrow-rubber)'); svg.appendChild(line); }
    const onto = Object.keys(G.pos).find((other) => other !== drag.id && !G.classes.has(other) && Math.hypot(G.pos[other][0] - to[0], G.pos[other][1] - to[1]) <= G.radius[other] + 10);
    const end = onto ? edgePoint(G.pos[onto], G.radius[onto] + 3, G.pos[drag.id]) : to;
    const start = edgePoint(G.pos[drag.id], G.radius[drag.id], end);
    for (const [k, v] of Object.entries({ x1: start[0], y1: start[1], x2: end[0], y2: end[1] })) line.setAttribute(k, v);
    if (onto) svg.querySelector(`[data-node="${CSS.escape(onto)}"]`)?.classList.add('target');
    return onto;
  }
  // The pencil pointed at: after a moment, that individual's card opens beside them.
  let hover = null;
  svg.addEventListener('pointerover', (e) => {
    const pencil = e.target.closest('[data-edit-person]');
    if (!pencil || drag) return;
    const id = pencil.getAttribute('data-edit-person'), at = pencil.getBoundingClientRect();
    clearTimeout(hover);
    hover = setTimeout(() => popPerson(id, at), 220);
  });
  svg.addEventListener('pointerout', (e) => { if (e.target.closest('[data-edit-person]')) clearTimeout(hover); });
  svg.addEventListener('pointerdown', (e) => {
    const pencil = e.target.closest('[data-edit-person]');
    if (pencil) { e.preventDefault(); clearTimeout(hover); return popPerson(pencil.getAttribute('data-edit-person'), pencil.getBoundingClientRect()); }
    const g = e.target.closest('[data-node]');
    if (!g) {
      // Beside a stop, a box drawn on the canvas gathers whoever it holds; a click on it lets go.
      if (GRAPH && e.pointerType !== 'touch' && !e.target.closest('[data-edge]')) {
        const at = svgPoint(e);
        box = { x0: at[0], y0: at[1], sx: e.clientX, sy: e.clientY, el: null };
        try { svg.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
        e.preventDefault();
      } else if (selected) select(null, 'graph');
      return;
    }
    const id = g.getAttribute('data-node'), pt = svgPoint(e);
    const ring = !!e.target.closest('[data-link-from]');
    // Shift, Ctrl or Command with a click on somebody adds them to the group, or lets them go.
    if (GRAPH && !ring && (e.shiftKey || e.ctrlKey || e.metaKey) && !G.classes.has(id)) {
      group.has(id) ? group.delete(id) : group.add(id);
      e.preventDefault();
      return drawGraph();
    }
    // From the ring a link is drawn; from the middle the person is moved (or, with no drag, picked); somebody in the group takes the group with them.
    const mates = GRAPH && !ring && group.has(id) ? [...group].filter((m) => m !== id && G.pos[m]).map((m) => [m, G.pos[m][0], G.pos[m][1]]) : [];
    drag = { id, link: ring, dx: G.pos[id][0] - pt[0], dy: G.pos[id][1] - pt[1], ox: G.pos[id][0], oy: G.pos[id][1], mates, sx: e.clientX, sy: e.clientY, moved: false };
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
    e.preventDefault();
  });
  let box = null;                                   // the box being drawn on the canvas: where it began, and its outline
  svg.addEventListener('pointermove', (e) => {
    if (box) {
      if (!box.el && Math.abs(e.clientX - box.sx) + Math.abs(e.clientY - box.sy) < 5) return;
      const at = svgPoint(e);
      if (!box.el) { box.el = document.createElementNS('http://www.w3.org/2000/svg', 'rect'); box.el.setAttribute('class', 'marquee'); svg.appendChild(box.el); }
      for (const [k, v] of Object.entries({ x: Math.min(box.x0, at[0]), y: Math.min(box.y0, at[1]), width: Math.abs(at[0] - box.x0), height: Math.abs(at[1] - box.y0) })) box.el.setAttribute(k, v);
      return;
    }
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) < 5) return;
    drag.moved = true;
    const pt = svgPoint(e);
    if (drag.link) { rubber(pt); return; }
    moved[drag.id] = [Math.round(pt[0] + drag.dx), Math.round(pt[1] + drag.dy)];
    for (const [m, x, y] of drag.mates) moved[m] = [Math.round(x + moved[drag.id][0] - drag.ox), Math.round(y + moved[drag.id][1] - drag.oy)];
    drawGraph();
  });
  svg.addEventListener('pointerup', (e) => {
    if (box) {
      const done = box; box = null;
      done.el?.remove();
      if (!done.el) { group.clear(); if (selected) select(null, 'graph'); else drawGraph(); return; }       // no box was drawn: a click on the canvas lets go
      const at = svgPoint(e), x0 = Math.min(done.x0, at[0]), x1 = Math.max(done.x0, at[0]), y0 = Math.min(done.y0, at[1]), y1 = Math.max(done.y0, at[1]);
      if (!(e.shiftKey || e.ctrlKey || e.metaKey)) group.clear();
      for (const [id, [x, y]] of Object.entries(G.pos)) if (!G.classes.has(id) && x >= x0 && x <= x1 && y >= y0 && y <= y1) group.add(id);
      return drawGraph();
    }
    if (!drag) return;
    const { id, moved: wasMoved, link } = drag;
    if (link && wasMoved) {
      const onto = rubber(svgPoint(e));
      rubber(null);
      drag = null;
      return onto ? linkMenu(id, onto, e) : (GRAPH ? offerJoin(id, e) : null);
    }
    drag = null;
    if (!wasMoved) return select(id, 'graph');
    if (GRAPH) return null;                        // beside a stop a person moved stays where they were put: links are drawn from the ring
    // Dropped onto somebody else: link the two (the person goes back to where they stood).
    const [px, py] = svgPoint(e);
    const onto = Object.keys(G.pos).find((other) => other !== id && Math.hypot(G.pos[other][0] - px, G.pos[other][1] - py) <= G.radius[other] + 6);
    if (!onto) return;
    delete moved[id];
    drawGraph();
    linkMenu(id, onto, e);
  });
  // Beside a stop an edge may be drawn with the right button: the browser asks for its own menu the moment that button goes down, and its menu
  // would take the mouse until it was dismissed (the menu of the link was not seen until the mouse moved). The graph's pointer is the page's.
  if (GRAPH) svg.addEventListener('contextmenu', (e) => e.preventDefault());
  // A link clicked: change what it is, or take it away.
  svg.addEventListener('click', (e) => {
    const g = e.target.closest('[data-edge]');
    if (!g || g.dataset.state !== 'stated') return;
    const fact = F.facts.find((f) => f.id === g.dataset.edge && f.state === 'stated');
    if (fact) linkMenu(fact.s, fact.o, e, fact);
  });

  // ---- the menu a drop or a click opens: every kind of link the town has (FactPatterns kind link), from
  // the first to the second; for a link already stated, the others it can become, and taking it away.
  function linkMenu(s, o, e, fact = null) {
    let menu = document.getElementById('link-menu');
    if (!menu) {
      menu = document.createElement('div');
      menu.id = 'link-menu';
      menu.className = 'link-menu card';
      document.body.appendChild(menu);
    }
    // In the same order every time: by what each says (is ancestor of, is child of, is friend of, ...), whichever link opened the menu.
    const options = linkKinds().filter((p) => !fact || p.FactPatternId !== fact.p.FactPatternId).sort((a, b) => a.Wording.localeCompare(b.Wording, undefined, { sensitivity: 'base' }));
    // Beside a stop it is a small menu: an x to leave it, a bin to take the link away, and for a link already
    // there, the others it could point at.
    menu.classList.toggle('compact', GRAPH);
    const others = !GRAPH || !fact ? '' : `<label class="menu-retarget"><span>${esc(T('link-retarget', { start: `${nameOf(s)} ${fact.p.Wording}` }))}</span><input type="text" data-link-to list="link-names" autocomplete="off" placeholder="${esc(T('add-fact-placeholder'))}">` +
      `<datalist id="link-names">${nameOptions([s, o])}</datalist></label>`;
    const icon = (d) => `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="${d}"/></svg>`;
    if (GRAPH) menu.innerHTML = `<p class="menu-title"><span>${esc(fact ? `${nameOf(s)} ${fact.p.Wording} ${nameOf(o)}` : T('link-menu-title', { s: nameOf(s), o: nameOf(o) }))}</span>` +
      (fact ? `<button type="button" class="icon danger" data-link-remove="1" title="${esc(T('link-remove'))}" aria-label="${esc(T('link-remove'))}">${icon('M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M6.8 7v4M9.2 7v4')}</button>` : '') +
      `<button type="button" class="icon" data-link-cancel="1" title="${esc(T('link-cancel'))}" aria-label="${esc(T('link-cancel'))}">${icon('M4 4l8 8M12 4l-8 8')}</button></p>` +
      options.map((p) => `<button type="button" data-link-as="${esc(p.FactPatternId)}">${esc(fact ? p.Wording : `${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') +
      (fact ? '' : options.flatMap((p) => F.facts.filter((f) => f.state === 'stated' && f.p === p && f.s === s && f.o !== o).sort((x, y) => nameOf(x.o).localeCompare(nameOf(y.o))).map((f) =>
        `<button type="button" data-link-as="${esc(p.FactPatternId)}" data-link-instead="${esc(f.key)}">${esc(T('link-instead', { sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, old: nameOf(f.o) }))}</button>`)).join('')) + others;
    else menu.innerHTML = `<p class="menu-title">${esc(fact ? T('link-change-title', { sentence: `${nameOf(s)} ${fact.p.Wording} ${nameOf(o)}` }) : T('link-menu-title', { s: nameOf(s), o: nameOf(o) }))}</p>` +
      options.map((p) => `<button type="button" data-link-as="${esc(p.FactPatternId)}">${esc(`${nameOf(s)} ${p.Wording} ${nameOf(o)}`)}</button>`).join('') +
      // Moving: the same kind of link, taken from where it points now (Kenny attends North Park, instead of South Park).
      (fact ? '' : options.flatMap((p) => F.facts.filter((f) => f.state === 'stated' && f.p === p && f.s === s && f.o !== o).sort((x, y) => nameOf(x.o).localeCompare(nameOf(y.o))).map((f) =>
        `<button type="button" data-link-as="${esc(p.FactPatternId)}" data-link-instead="${esc(f.key)}">${esc(T('link-instead', { sentence: `${nameOf(s)} ${p.Wording} ${nameOf(o)}`, old: nameOf(f.o) }))}</button>`)).join('')) +
      (fact ? `<button type="button" class="danger" data-link-remove="1">${esc(T('link-remove'))}</button>` : '') +
      `<button type="button" data-link-cancel="1">${esc(T('link-cancel'))}</button>`;
    menu.style.left = `${Math.max(4, Math.min(window.innerWidth - 280, e.clientX + 8)) + window.scrollX}px`;
    menu.style.top = `${e.clientY + 8 + window.scrollY}px`;
    menu.hidden = false;
    // It fades in: a menu that has just appeared in a frame inside a frame is painted at once (it was only seen after the pointer moved).
    menu.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], { duration: 120, easing: 'ease-out' });
    // The same link pointed at somebody else: the one there is taken away and the new one stated, in one edit.
    menu.onchange = (ev) => {
      // Typed: a name that is somebody's is them; a name nobody has is a new thing, made here and then linked to, like any other.
      const typed = ev.target.closest('[data-link-to]')?.value.trim();
      if (!typed || !fact) return null;
      menu.hidden = true;
      const edits = [isBlank(fact.p.FlagField) ? { op: 'remove', table: fact.p.TableName, key: fact.key } : { op: 'patch', table: fact.p.TableName, key: fact.key, values: { [fact.p.FlagField]: false } }];
      try { stateLink(fact.p, s, named(typed, edits), edits); } catch (err) { return say(err.message, true); }
      return edit(edits);
    };
    menu.onclick = (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      menu.hidden = true;
      if (b.dataset.linkCancel) return null;
      const edits = [];
      const unstate = (f) => edits.push(isBlank(f.p.FlagField) ? { op: 'remove', table: f.p.TableName, key: f.key }
        : { op: 'patch', table: f.p.TableName, key: f.key, values: { [f.p.FlagField]: false } });
      if (fact) unstate(fact);
      if (b.dataset.linkInstead) unstate(F.facts.find((f) => f.state === 'stated' && String(f.key) === b.dataset.linkInstead));
      if (b.dataset.linkAs) {
        try { stateLink(linkKinds().find((p) => p.FactPatternId === b.dataset.linkAs), s, o, edits); } catch (err) { return say(err.message, true); }
      }
      return edits.length ? edit(edits) : null;
    };
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const m = document.getElementById('link-menu'); if (m) m.hidden = true; if (group.size) { group.clear(); drawGraph(); } } });
  // Beside a stop the menu goes when a click lands anywhere else (the click that opens it is on the graph, and
  // comes before the menu is shown).
  // Beside a stop: one pop-up at a time (the rules, what follows, how to edit), opened from the bar over the graph;
  // a click outside it or Escape closes it. A rule ticked in it stays open, so several can be set.
  if (GRAPH) {
    const pop = (name) => { document.body.dataset.popOpen = name; for (const b of document.querySelectorAll('button[data-pop]')) b.setAttribute('aria-expanded', String(b.dataset.pop === name)); };
    document.addEventListener('click', (e) => {
      const opener = e.target.closest('button[data-pop]');
      const open = document.body.dataset.popOpen || '';
      if (opener) return pop(open === opener.dataset.pop ? '' : opener.dataset.pop);
      if (open && !e.target.closest('.key')) pop('');
      return null;
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.dataset.popOpen) pop(''); });
  }
  // Beside a stop: the bar down the edge of What follows is dragged to give it more or less room; kept in this browser.
  if (GRAPH) {
    const KEPT = 'southpark.follows', grid = document.querySelector('.town-grid'), main = document.querySelector('.town-main');
    const put = (px) => { if (px) grid.style.setProperty('--follows', `${Math.round(Math.max(160, Math.min(grid.getBoundingClientRect().width - 260, px)))}px`); };
    try { put(Number(localStorage.getItem(KEPT)) || 0); } catch { /* a private window: not kept */ }
    const bar = document.createElement('div');
    bar.className = 'follows-bar';
    bar.setAttribute('role', 'separator');
    main.prepend(bar);
    const drag = (e) => put(grid.getBoundingClientRect().right - 10 - e.clientX);
    bar.addEventListener('pointerdown', (e) => { e.preventDefault(); try { bar.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ } document.body.classList.add('resizing-follows'); bar.addEventListener('pointermove', drag); });
    bar.addEventListener('pointerup', () => {
      bar.removeEventListener('pointermove', drag);
      document.body.classList.remove('resizing-follows');
      try { localStorage.setItem(KEPT, String(parseInt(getComputedStyle(main).width, 10))); } catch { /* not kept */ }
    });
    bar.addEventListener('dblclick', () => { grid.style.removeProperty('--follows'); try { localStorage.removeItem(KEPT); } catch { /* not kept */ } });
  }
  if (GRAPH) document.addEventListener('pointerdown', (e) => {
    const m = document.getElementById('link-menu');
    if (m && !m.hidden && !m.contains(e.target)) m.hidden = true;
  }, true);

  // ---- beside a stop: one individual's card over the graph (the card of the People tab, with its own controls:
  // the name, what they are, each fact with its x, State a fact, everything known, remove). Escape or a click
  // outside closes it; every edit made in it redraws the graph under it and the card itself.
  function popPerson(id, at = null) {
    let pop = document.getElementById('person-pop');
    if (!pop) {
      pop = document.createElement('dialog');
      pop.id = 'person-pop';
      pop.className = 'person-pop';
      document.body.appendChild(pop);
      pop.addEventListener('close', () => { popped = null; if (CARD) parent.postMessage({ type: 'erb-card-close' }, location.origin); });
    }
    popped = id;
    openMore.add(id);                              // its State a fact form is open: that is what it was opened for
    fillPop();
    if (!pop.open) pop.show();
    // Beside what opened it, wherever there is room for it.
    const w = pop.offsetWidth, h = pop.offsetHeight, a = at || { left: innerWidth / 2, right: innerWidth / 2, top: 40 };
    pop.style.left = `${Math.max(8, a.right + 10 + w <= innerWidth ? a.right + 10 : Math.min(innerWidth - w - 8, a.left - 10 - w))}px`;
    pop.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, a.top - 20))}px`;
  }
  // ?frame=card: this page is only one individual's card, in a frame the page that shows it (the street) puts beside the avatar. It is
  // asked which individual by a message, so the frame stays loaded and the next card is at once.
  window.addEventListener('message', (e) => {
    if (!CARD || e.origin !== location.origin || e.data?.type !== 'erb-card') return;
    if (V && person(e.data.id)) popPerson(e.data.id);
  });
  // It goes with its Close, with Escape, or with a click anywhere outside it.
  document.addEventListener('pointerdown', (e) => {
    const pop = document.getElementById('person-pop');
    if (pop && pop.open && !pop.contains(e.target) && !e.target.closest('[data-edit-person], #link-menu, #detail')) pop.close();
  }, true);
  document.addEventListener('keydown', (e) => { const pop = document.getElementById('person-pop'); if (e.key === 'Escape' && pop && pop.open) pop.close(); });
  function fillPop() {
    const pop = document.getElementById('person-pop');
    if (!pop || popped === null) return;
    const row = person(popped);
    if (!row) { pop.close(); return; }
    pop.innerHTML = `<form method="dialog" class="pop-close"><button class="x" title="${esc(T('close'))}" aria-label="${esc(T('close'))}">×</button></form>${card(row)}`;
  }
  svg.addEventListener('pointercancel', () => { if (drag && drag.link) rubber(null); drag = null; });
  svg.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-node]');
    if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); select(g.getAttribute('data-node'), 'graph'); }
  });
  // A portrait that fails to load falls back to the name's first letter, in the graph and on a card.
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (el.matches?.('#graph image')) {
      const node = el.closest('[data-node]');
      node.querySelector('.node-picture').style.display = 'none';
      node.querySelector('.initial').style.display = '';
    } else if (el.matches?.('.avatar img')) {
      const holder = el.parentElement;
      holder.classList.add('nopic');
      holder.textContent = holder.dataset.initial;
    }
  }, true);
  // Opening a folded table of candidates draws it (toggle does not bubble: it is caught on the way down).
  document.addEventListener('toggle', (e) => {
    const more = e.target.dataset?.more;
    if (more !== undefined) { if (e.target.open) openMore.add(more); else openMore.delete(more); return; }
    const chip = e.target.dataset?.chip;
    if (chip !== undefined) { if (e.target.open) openChips.add(chip); else openChips.delete(chip); return; }
    const name = e.target.dataset?.grid;
    if (!name || e.target.open === openGrids.has(name)) return;
    if (e.target.open) openGrids.add(name); else openGrids.delete(name);
    renderGrids();
    explain().catch((err) => { console.error(err); say(err.message, true); });
  }, true);
  document.addEventListener('pointerover', (e) => {
    if (GRAPH) { pointedAt = drag ? null : pointerTarget(e.target); tellBeside(); }
    const key = e.target.closest?.('[data-light]')?.dataset.light || '';
    if (key === lightKey) return;
    lightKey = key;
    // The Town panel is over the street's side: what it points at (a rule) is lit on the graph and in its lists, in the graph's frame.
    if (TOWN) parent.postMessage({ type: 'erb-lit', key }, location.origin);
    applyLight();
  });
  if (GRAPH) window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data?.type !== 'erb-lit') return;
    lightKey = String(e.data.key || '');
    applyLight();
  });
  // Beside a stop: the page on the other side may draw links between the individuals (the street does), and is told which
  // (erb-links; the stop's page passes it on): while a name is pointed at (in What is stated, What follows or What is defined, or a
  // person or place on the graph), every link of that individual; while the rest of a line (its predicate) or a link on the graph
  // is pointed at, that one link; and always the links of what is picked (picks, and the person picked on the graph), as though
  // it were pointed at. Each as the facts here say it: the page on the other side works none of them out, and draws nothing while
  // nothing is pointed at or picked.
  let pointedAt = null, toldBeside = '';               // { who } or { fact }
  function pointerTarget(el) {
    const name = el.closest?.('[data-who]');
    if (name) return { who: name.dataset.who };
    const line = el.closest?.('.follows li[data-light^="fact:"]');
    if (line) return { fact: line.dataset.light.slice('fact:'.length) };
    const edge = el.closest?.('#graph .edge[data-edge]');
    if (edge) return { fact: edge.getAttribute('data-edge') };
    const node = el.closest?.('#graph [data-node]');
    return node && G && !G.classes.has(node.getAttribute('data-node')) ? { who: node.getAttribute('data-node') } : null;
  }
  function tellBeside() {
    if (!GRAPH || !F || parent === window) return;
    const { who, facts } = picked();
    if (pointedAt?.who) who.add(pointedAt.who);
    if (pointedAt?.fact) facts.add(pointedAt.fact);
    const links = F.facts.filter((f) => facts.has(f.id) || who.has(f.s) || who.has(f.o)).map((f) => ({ id: f.id, s: f.s, o: f.o, words: f.p.Wording, state: f.state, bad: !!f.bad }));
    // What the graph marks (the person picked and who they are linked to; the rest step back) is marked the same way on the other side.
    const focus = selected && !(G && G.classes.has(selected)) ? [...new Set([selected, ...F.facts.filter((f) => f.s === selected || f.o === selected).flatMap((f) => [f.s, f.o])])] : null;
    const said = JSON.stringify([links, focus]);
    if (said === toldBeside) return;
    toldBeside = said;
    parent.postMessage({ type: 'erb-links', links, focus }, location.origin);
  }
  if (GRAPH) document.addEventListener('pointerout', (e) => { if (!e.relatedTarget) { pointedAt = null; tellBeside(); } });       // the pointer left this side
  if (GRAPH) {
    // What a click in the lists picks: a name, or the fact of the line (a link in a line still opens where it goes).
    const pickOf = (e) => {
      if (e.target.closest?.('a')) return null;
      const name = e.target.closest?.('.follows [data-who]');
      if (name) return `who:${name.dataset.who}`;
      return e.target.closest?.('.follows li[data-light^="fact:"]')?.dataset.light ?? null;
    };
    const pick = (key, more) => {
      if (more) { if (picks.has(key)) picks.delete(key); else picks.add(key); }
      else if (picks.size === 1 && picks.has(key)) picks.clear();
      else { picks.clear(); picks.add(key); }
      groupLit();
    };
    // On a Mac, Ctrl-click is the context menu's click: it comes as contextmenu, and a click of the same press after it is not a second one.
    let byMenu = null;
    document.addEventListener('contextmenu', (e) => { const key = e.ctrlKey && pickOf(e); if (key) { e.preventDefault(); pick(key, true); byMenu = { key, at: e.timeStamp }; } });
    document.addEventListener('click', (e) => {
      const key = pickOf(e);
      if (!key) return;
      e.preventDefault();
      if (e.ctrlKey && byMenu && byMenu.key === key && e.timeStamp - byMenu.at < 500) { byMenu = null; return; }
      pick(key, e.ctrlKey || e.metaKey);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && picks.size && !document.body.dataset.popOpen) { picks.clear(); groupLit(); } });
  }
  let wasWide = null;
  window.addEventListener('resize', () => { if (V && isWide() !== wasWide) { wasWide = isWide(); drawGraph(); } });

  (async () => {
    await H.ready;
    await load();
    wasWide = isWide();
    if (CARD) parent.postMessage({ type: 'erb-card-ready' }, location.origin);
  })().catch((e) => { console.error(e); document.getElementById('message').textContent = e.message; });
})();
