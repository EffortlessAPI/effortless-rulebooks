// The end of the line (tab 5): the town as the OWL 2 and SHACL the build writes from its rulebook, and their two
// readings. Everything shown is the tool's (rulebook-to-ontology over the live rows, app/lib/town-ontology.mjs):
// the properties and their axioms (from what ERBTables and ERBFields say), what OWL 2 RL concludes, what the SHACL
// checks find over the rows in hand, and the town's WorldCases asked of both. Its words are the town's PageTexts.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let V = null;
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 5, form: 'sdlaf', engine: new URLSearchParams(location.search).get('backend'),
    onEngine: () => load(), reload: () => load(),
  });
  const T = (key, values = {}) => {
    if (V.texts[key] == null) throw new Error(`The SDLAF rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
    return V.texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]);
  };
  const words = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m, c) => ` ${c.toLowerCase()}`);
  async function api(method, url, body) {
    const headers = { 'content-type': 'application/json', 'X-ERB-Backend': H.engine() };
    const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = H.say;
  async function text(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GET ${url} answered ${res.status}`);
    return res.text();
  }

  // ---- the town as an ontology (tab "ontology"): rulebook-to-ontology over the live rows, and its two readings.
  // Everything shown is the tool's: the properties and their axioms (from what ERBTables and ERBFields say), where
  // each came from, what OWL 2 RL concludes, and what the SHACL checks find over the rows in hand.
  const chip = (text, kind = '') => `<span class="chip ${kind}">${esc(text)}</span>`;
  async function renderOntology() {
    const O = await api('GET', '/api/sdlaf/ontology');
    const label = (id) => (O.properties.find((p) => p.PropertyId === id) || {}).Label || id;
    const axiomsOf = (id) => O.axioms.filter((a) => a.Property === id);
    const props = O.properties.filter((p) => p.PropertyKind !== 'type');
    $('ontology-terms').innerHTML = `<ul class="rows terms">${props.map((p) => {
      const chips = [chip(T(p.PropertyKind === 'object' ? 'onto-links' : 'onto-holds'))];
      if (p.HasOneCurrentValue && !p.RecordKind) chips.push(chip(T('onto-functional'), 'functional'));
      if (p.HasOneCurrentValue && p.RecordKind) chips.push(chip(T('onto-one-current'), 'check'));
      if (p.IsSymmetric) chips.push(chip(T('onto-symmetric')));
      if (p.IsTransitive) chips.push(chip(T('onto-transitive')));
      for (const a of axiomsOf(p.PropertyId)) chips.push(chip(T(`onto-${a.Kind}`, { first: label(a.First), second: label(a.Second) })));
      if (p.DomainClass) chips.push(chip(T('onto-domain', { class: p.DomainClass })));
      if (p.RangeClass) chips.push(chip(T('onto-range', { class: p.RangeClass })));
      // Where the model holds it, in the model's own words (Parenthoods), from the patterns: the tool's own note says
      // which ERBTables row it read, which is how the rulebook stores it, not what it is (owner, 2026-12-03).
      const from = [...new Set(V.patterns.filter((f) => f.Property === p.PropertyId && ['link', 'record', 'attribute', 'conclusion'].includes(f.Kind))
        .map((f) => (f.Kind === 'attribute' ? `${words(f.TableName)}: ${words(f.ObjectField).toLowerCase()}` : words(f.TableName))))];
      return `<li><b>${esc(p.PropertyId)}</b> ${chips.join(' ')}${from.length ? `<div class="hint">${esc(T('onto-from', { from: from.join('; ') }))}</div>` : ''}</li>`;
    }).join('')}</ul><p class="hint">${esc(T('onto-edit-hint'))}</p>`;
    const r = O.reading;
    const fact = (c) => `<li>${esc(c.subject)} <i>${esc(c.property)}</i> ${esc(c.object)}</li>`;
    const violation = (v) => `<li class="bad">${esc(v.focus)} <i>${esc(v.path)}</i>${v.value ? ` ${esc(v.value)}` : ''}: ${esc(v.message)}</li>`;
    $('ontology-worlds').innerHTML =
      `<h3>${esc(T('world-open'))}</h3><p>${esc(T(r.consistent ? 'world-consistent' : 'world-inconsistent', { count: r.concluded_count }))}</p>` +
      (r.contradictions.length ? `<ul class="rows">${r.contradictions.map((c) => `<li class="bad">${esc(c)}</li>`).join('')}</ul>` : '') +
      `<details><summary>${esc(T('world-concluded', { count: r.concluded_count }))}</summary><ul class="rows">${r.concluded.map(fact).join('')}</ul></details>` +
      `<h3>${esc(T('world-closed'))}</h3>${r.closed.length ? `<ul class="rows">${r.closed.map(violation).join('')}</ul>` : `<p>${esc(T('world-no-violations'))}</p>`}` +
      `<h3>${esc(T('world-closed-after'))}</h3>${r.closed_after_reasoning.length ? `<ul class="rows">${r.closed_after_reasoning.map(violation).join('')}</ul>` : `<p>${esc(T('world-no-violations'))}</p>`}`;
    const cases = V.tables.WorldCases ? [...V.tables.WorldCases.rows].sort((a, b) => (a.SortOrder ?? 0) - (b.SortOrder ?? 0)) : [];
    $('world-cases').innerHTML = cases.map((c) => `<article class="world-case" data-case-id="${esc(c.WorldCaseId)}">
      <h3>${esc(c.Title)}</h3><p class="question">${esc(c.Question)}</p>
      <button type="button" data-ask-case="${esc(c.WorldCaseId)}">${esc(T('case-ask'))}</button>
      <div class="case-answer" hidden></div></article>`).join('');
  }
  async function askCase(id) {
    const box = document.querySelector(`[data-case-id="${CSS.escape(id)}"] .case-answer`);
    box.hidden = false;
    box.textContent = T('case-asking');
    const A = await api('POST', '/api/sdlaf/ontology/case', { case: id });
    const list = (items, show) => (items.length ? `<ul class="rows">${items.map((x) => `<li>${esc(show(x))}</li>`).join('')}</ul>` : `<p class="hint">${esc(T('case-nothing'))}</p>`);
    const fact = (c) => `${c.subject} ${c.property} ${c.object}`;
    const violation = (v) => `${v.focus} ${v.path}${v.value ? ` ${v.value}` : ''}: ${v.message}`;
    box.innerHTML =
      (A.edits.length ? `<p class="hint">${esc(T('case-edits', { count: A.edits.length }))}</p><pre>${esc(JSON.stringify(A.edits, null, 1))}</pre>` : `<p class="hint">${esc(T('case-as-is'))}</p>`) +
      `<div class="two-worlds"><section><h4>${esc(T('world-open'))}</h4><p>${esc(A.case.OpenWorldSays)}</p>` +
      `<p class="hint">${esc(T(A.reading.consistent ? 'world-consistent' : 'world-inconsistent', { count: A.reading.concluded_count }))}</p>` +
      (A.reading.contradictions.length ? `<ul class="rows">${A.reading.contradictions.map((c) => `<li class="bad">${esc(c)}</li>`).join('')}</ul>` : '') +
      `<h5>${esc(T('case-added'))}</h5>${list(A.concluded.added, fact)}<h5>${esc(T('case-gone'))}</h5>${list(A.concluded.gone, fact)}</section>` +
      `<section><h4>${esc(T('world-closed'))}</h4><p>${esc(A.case.ClosedWorldSays)}</p>` +
      `<h5>${esc(T('case-violations-now'))}</h5>${list(A.reading.closed, violation)}` +
      `<h5>${esc(T('world-closed-after'))}</h5>${list(A.reading.closed_after_reasoning, violation)}</section></div>` +
      `<p class="lesson">${esc(A.case.Lesson)}</p>`;
  }

  async function load() {
    V = await api('GET', '/api/sdlaf');
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    document.title = T('owl-title');
    await renderOntology();
    $('owl-text').textContent = await text('/api/sdlaf/ontology.ttl');
    $('shapes-text').textContent = await text('/api/sdlaf/shapes.ttl');
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ask-case]');
    if (b) askCase(b.dataset.askCase).catch((err) => say(err.message, true));
  });
  H.ready.then(load).catch((e) => { console.error(e); say(e.message, true); });
})();
