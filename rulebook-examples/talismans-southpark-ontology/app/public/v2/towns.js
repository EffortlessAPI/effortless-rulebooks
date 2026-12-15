// The town through time (towns.html): every saved version of the town is a house on a street, newest first, with who was in town
// at its windows. A house is opened (the town goes back to exactly that version), or its rules or its facts are put in the mix: the
// rules of one house with the facts of another, opened as a town that is not saved yet.
//
// The page decides nothing about the town. What each house says (who is in it, how many facts are stated and follow, which rules are
// on, what changed since the version it was saved from) is the server's answer to GET /api/versions; opening is POST
// /api/versions/<n>/switch, the mix is POST /api/versions/mix, a save is POST /api/admin/save. What the page does is draw, tell the
// time since a save in words, and remember (for this page only, never in the browser) which two houses are in the mix.
(function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: 'ontology', reload: () => load(), quiet: () => !!document.getElementById('town-name')?.value });
  const T = (key, values) => H.T(key, values);
  const say = H.say;
  let V = null, models = [], mix = { rules: null, facts: null, engine: null }, fresh = null, texts = {};
  const picked = new Map();          // version -> the engine picked on its house for the next opening (until then: the one it was saved with)

  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }

  // ------------------------------------------------------------------ the time since a save, in words
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const daysAgo = (iso) => Math.round((startOfDay(new Date()) - startOfDay(new Date(iso))) / 86400000);
  function ago(iso) {
    const minutes = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
    if (minutes < 1) return T('towns-ago-now');
    if (minutes < 60) return T('towns-ago-minutes', { n: minutes });
    if (daysAgo(iso) === 0 || minutes < 60 * 12) return T('towns-ago-hours', { n: Math.floor(minutes / 60) });
    if (daysAgo(iso) === 1) return T('towns-ago-yesterday');
    return T('towns-ago-days', { n: daysAgo(iso) });
  }
  const exactly = (iso) => new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
  function dayOf(v) {
    if (!v.savedAt || v.isOriginal) return T('towns-day-start');
    const n = daysAgo(v.savedAt);
    if (n === 0) return T('towns-day-today');
    if (n === 1) return T('towns-day-yesterday');
    return new Date(v.savedAt).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
  }

  // ------------------------------------------------------------------ a house
  // Drawn as the street draws one (a coloured wall, a brown roof, a white gable with its number): four windows, and whoever was in
  // town at them. With more people than windows the last window says how many more. The house the town is on has its lights on.
  const WALLS = ['#f2b8a2', '#a9d3ff', '#c9e4a3', '#f7e08a', '#d9b8f0', '#9fe0d6'];
  // Four windows; a town of five or more has a fifth, over the door.
  const FOUR = [[40, 92], [164, 92], [40, 136], [164, 136]], FIVE = [[40, 92], [102, 92], [164, 92], [40, 136], [164, 136]];
  function houseSvg(v, { pending = false, model = false } = {}) {
    const people = (v.data?.people || []).filter((p) => p.kind !== 'place'), WINDOWS = people.length > 4 ? FIVE : FOUR;
    const shown = people.length > WINDOWS.length ? people.slice(0, WINDOWS.length - 1) : people;
    const more = people.length - shown.length;
    const id = `h${String(v.number ?? v.id).replace(/[^a-zA-Z0-9]/g, '')}${pending ? 'p' : ''}`;
    const wall = model ? '#eef3f8' : WALLS[(Number(v.number) || 0) % WALLS.length];
    const windows = WINDOWS.map(([x, y], i) => {
      const who = shown[i], clip = `${id}w${i}`;
      const inside = who
        ? (who.image ? `<clipPath id="${clip}"><rect x="${x}" y="${y}" width="36" height="34" rx="3"/></clipPath><image href="${esc(who.image)}" x="${x}" y="${y}" width="36" height="34" preserveAspectRatio="xMidYMin slice" clip-path="url(#${clip})"/>`
          : `<text class="initial" x="${x + 18}" y="${y + 23}">${esc(who.label.slice(0, 1))}</text>`)
        : (i === WINDOWS.length - 1 && more ? `<text class="more-count" x="${x + 18}" y="${y + 22}">+${more}</text>` : '');
      const title = who ? who.label : (i === WINDOWS.length - 1 && more ? T('towns-more-people', { count: more }) : T('towns-empty-window'));
      return `<g class="window${who || (i === WINDOWS.length - 1 && more) ? ' lit' : ''}"><title>${esc(title)}</title><rect class="pane" x="${x}" y="${y}" width="36" height="34" rx="3"/>${inside}<rect class="frame" x="${x}" y="${y}" width="36" height="34" rx="3"/></g>`;
    }).join('');
    const plate = v.number ? `v${v.number}` : '';
    return `<svg class="house" viewBox="0 0 240 190" role="img" aria-hidden="true">
      <rect class="lawn" x="0" y="172" width="240" height="18"/>
      <g class="chimney"><rect x="166" y="30" width="18" height="34"/><circle class="puff p1" cx="175" cy="22" r="6"/><circle class="puff p2" cx="181" cy="10" r="8"/></g>
      <rect class="wall" x="28" y="78" width="184" height="96" fill="${wall}"/>
      <line class="floor" x1="28" x2="212" y1="130" y2="130"/>
      <polygon class="roof" points="14,82 120,16 226,82"/>
      <polygon class="gable" points="92,62 120,28 148,62"/>
      ${plate ? `<rect class="plate" x="${120 - (plate.length * 4.2 + 8)}" y="48" width="${plate.length * 8.4 + 16}" height="18" rx="4"/><text class="plate-text" x="120" y="61.5">${esc(plate)}</text>` : ''}
      <rect class="door" x="107" y="134" width="26" height="40"/><circle class="knob" cx="127" cy="155" r="1.8"/>
      ${windows}
      ${pending ? '<g class="scaffold"><line x1="20" x2="20" y1="70" y2="174"/><line x1="220" x2="220" y1="70" y2="174"/><line x1="20" x2="220" y1="104" y2="104"/><line x1="20" x2="220" y1="146" y2="146"/></g>' : ''}
    </svg>`;
  }

  const ICON = {
    rules: '<svg class="take-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 12.5V3.2c0-.7.5-1.2 1.2-1.2h7.8v9H4.7c-.7 0-1.2.6-1.2 1.3s.5 1.2 1.2 1.2h7.8M6.2 5h3.8M6.2 7.2h3.8"/></svg>',
    facts: '<svg class="take-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><ellipse cx="8" cy="3.6" rx="5" ry="2"/><path d="M3 3.6v8.8c0 1.1 2.2 2 5 2s5-.9 5-2V3.6M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/></svg>',
  };
  // The engine a house runs on: the one it was saved with, or the one picked on the house. On the house the town is on, it is the engine it runs on now,
  // and a press changes it at once (POST /api/engine). Drawn as a switch: one of the rulebook's engines.
  const engineLabel = (e) => texts[`engine-short-${e.id}`] ?? e.label;
  function engineSwitch(current, attrs, { off = false } = {}) {
    return `<div class="runs-on" title="${esc(T('towns-engine-hint'))}"><span class="runs-label">${esc(T('towns-engine'))}</span><span class="switch engine-pick" role="radiogroup" aria-label="${esc(T('towns-engine'))}">${V.engines.map((e) =>
      `<button type="button" role="radio" aria-checked="${e.id === current}" aria-pressed="${e.id === current}" ${attrs}="${esc(e.id)}"${e.ok && !off ? '' : ' disabled'} title="${esc(e.ok ? `${e.label}: ${e.description}` : `${e.label}: ${e.reason}`)}">${esc(engineLabel(e))}</button>`).join('')}</span></div>`;
  }
  const nameOf = (v) => v.name || (v.isOriginal ? T('towns-original') : T('towns-unnamed'));
  const whenOf = (v) => (v.savedAt ? ago(v.savedAt) : T('towns-original'));
  // A house's first line: its number and how long ago it was saved (owner's sketch: "[ v2 - saved just now ] [ v1 - saved 10m ago ]").
  const savedLine = (v) => `v${v.number} · ${v.savedAt ? T('towns-saved', { ago: ago(v.savedAt) }) : T('towns-original')}`;
  // What a house says, in a line each: who and how much, the rules, and what changed since the version it was saved from.
  function saysLines(v) {
    const people = v.data.people.filter((p) => p.kind !== 'place').length;
    const who = people === 0 ? T('towns-people-none') : people === 1 ? T('towns-people-one') : T('towns-people', { count: people });
    const stated = v.data.facts === 1 ? T('towns-facts-one') : T('towns-facts', { stated: v.data.facts });
    const follow = v.data.concluded == null ? '' : v.data.concluded === 1 ? T('towns-follow-one') : T('towns-follow', { count: v.data.concluded });
    const rules = [T('towns-rules', { on: v.rules.on.length, count: v.rules.count }), v.rules.bigSchoolMinSize == null ? '' : T('towns-big', { count: v.rules.bigSchoolMinSize })].filter(Boolean).join(' · ');
    const rulesHover = v.rules.all.map((r) => `${r.on ? '✓' : '–'} ${r.label}`).join('\n');
    const factsHover = v.data.kinds.map((k) => `${k.count} × ${k.label}`).join('\n');
    let since = '';
    if (v.since && !v.mix) {              // (a mix says what it is a mix of, which is more than what it changed)
      const s = v.since, list = (names) => names.join(', ');
      const parts = [
        s.came.length ? T('towns-since-came', { names: list(s.came) }) : '', s.left.length ? T('towns-since-left', { names: list(s.left) }) : '',
        s.rulesOn.length ? T('towns-since-rules-on', { names: list(s.rulesOn) }) : '', s.rulesOff.length ? T('towns-since-rules-off', { names: list(s.rulesOff) }) : '',
        s.facts > 0 ? T('towns-since-facts-more', { count: s.facts }) : s.facts < 0 ? T('towns-since-facts-fewer', { count: -s.facts }) : '',
        s.bigSchoolMinSize != null ? T('towns-since-big', { count: s.bigSchoolMinSize }) : '',
      ].filter(Boolean);
      since = `<p class="since"><b>${esc(T('towns-since', { number: s.number }))}</b> ${esc(parts.length ? parts.join(' · ') : T('towns-since-quiet'))}</p>`;
    }
    return `<p class="says" title="${esc(factsHover)}">${esc([who, stated, follow].filter(Boolean).join(' · '))}</p><p class="says rules-line" title="${esc(rulesHover)}">${esc(rules)}</p>${since}`;
  }

  function houseCard(v) {
    const here = !V.copies && v.number === V.current && !V.pending, locked = !!V.pending, off = locked ? ' disabled' : '';
    const inRules = mix.rules === v.number, inFacts = mix.facts === v.number;
    return `<article class="house-card${here ? ' here' : ''}${v.number === fresh ? ' fresh' : ''}${inRules || inFacts ? ' in-mix' : ''}" data-version="${v.number}">
      <button type="button" class="house-open" data-open="${v.number}" title="${esc(here ? T('towns-here-hint') : T('towns-open-hint'))}" aria-label="${esc(`${T('towns-open')} v${v.number} ${nameOf(v)}`)}"${here ? ' disabled' : off}>${houseSvg(v)}</button>
      <div class="house-body">
        <h3 class="house-name"><span class="when" title="${esc(v.savedAt ? exactly(v.savedAt) : T('towns-original'))}">${esc(savedLine(v))}</span>${esc(v.name || (v.isOriginal ? T('towns-original') : T('towns-unnamed')))}</h3>
        ${here ? `<p class="here-mark">${esc(T('towns-here'))}</p>` : ''}
        ${saysLines(v)}
        ${here ? engineSwitch(V.engine, 'data-run-now') : engineSwitch(picked.get(v.number) ?? v.engine, `data-of="${v.number}" data-run`, { off: locked })}
        <div class="house-actions">
          ${here ? '' : `<button type="button" class="primary small" data-open="${v.number}"${off}>${esc(T('towns-open'))}</button>`}
          <button type="button" class="take small${inRules ? ' on' : ''}" data-take="rules" data-of="${v.number}" aria-pressed="${inRules}" title="${esc(T('towns-take-rules-hint'))}"${off}>${ICON.rules}${esc(T('towns-take-rules'))}</button>
          <button type="button" class="take small${inFacts ? ' on' : ''}" data-take="facts" data-of="${v.number}" aria-pressed="${inFacts}" title="${esc(T('towns-take-facts-hint'))}"${off}>${ICON.facts}${esc(T('towns-take-facts'))}</button>
          <details class="house-more"><summary aria-label="${esc(T('towns-more'))}" title="${esc(T('towns-more'))}">⋯</summary><div class="house-more-body">
            ${V.copies ? '' : `<button type="button" class="small" data-pull="${v.number}" title="${esc(T('versions-pull-hint'))}"${here ? ' disabled' : off}>${esc(T('versions-pull'))}</button>`}
            ${v.number === 1 ? '' : `<button type="button" class="small" data-first="${v.number}"${off}>${esc(T('versions-make-first'))}</button>`}
          </div></details>
        </div>
        <div class="pull-slot"></div>
      </div>
    </article>`;
  }

  // The town as it is now when it is not saved: a house still being built, first on the street, with the name it needs to be saved under.
  function pendingCard() {
    const p = V.pending, typed = $('town-name')?.value ?? '';
    const naming = p.twin ? `<p class="says">${esc(T('versions-twin-pending', { number: p.twin }))}</p>`
      : `<input type="text" id="town-name" required autocomplete="off" value="${esc(typed)}" placeholder="${esc(T('versions-name-placeholder'))}" aria-label="${esc(T('versions-col-name'))}">`;
    return `<article class="house-card pending here" data-version="pending">
      <div class="house-open still">${houseSvg({ ...p, number: p.number }, { pending: true })}</div>
      <div class="house-body">
        <h3 class="house-name"><span class="when">${esc(T('towns-pending-title'))}</span></h3>
        <p class="here-mark">${esc(T('towns-here'))}</p>
        ${p.mix ? `<p class="mixed">${ICON.rules}${ICON.facts}${esc(p.mix.rules != null && p.mix.facts != null ? T('towns-mix-of', { rules: p.mix.rules, facts: p.mix.facts }) : p.mix.rules != null ? T('towns-mix-of-rules', { rules: p.mix.rules }) : T('towns-mix-of-facts', { facts: p.mix.facts }))}</p>` : ''}
        <p class="says">${esc(T('towns-pending-hint', { count: V.shown, number: p.baseNumber }))}</p>
        ${saysLines(p)}
        ${engineSwitch(V.engine, 'data-run-now')}
        ${naming}
        <div class="house-actions"><button type="button" class="primary small" id="save-town"${p.twin ? '' : ' disabled'}>${esc(T('versions-save-new', { number: p.number }))}</button>
          <button type="button" class="danger small" id="discard-town">${esc(T('admin-discard'))}</button></div>
      </div>
    </article>`;
  }

  // ------------------------------------------------------------------ the street
  function render() {
    document.title = T('towns-title', { town: V.town || '' });
    $('title').textContent = T('towns-title', { town: V.town || '' });
    $('count').textContent = V.versions.length === 1 ? T('towns-count-one') : T('towns-count', { count: V.versions.length });
    $('to-town').hidden = !!V.copies;
    $('copies-hint').hidden = !V.copies;
    $('locked').hidden = !V.pending;
    $('locked').textContent = V.pending ? T('towns-locked') : '';
    // Newest first is highest number first: a version's number is given when it is first saved, and version 1 is where the town started, whenever its file was last written.
    const newestFirst = [...V.versions].sort((a, b) => b.number - a.number);
    // One street: the houses in a row that wraps, newest first, with a street sign where each day begins.
    // (the sign and the first house of its day are one piece, so a sign never ends a row by itself)
    const signed = (d, card) => `<div class="with-sign"><h2 class="day-sign"><span class="plate">${esc(d)}</span><span class="pole" aria-hidden="true"></span></h2>${card}</div>`;
    let html = V.pending ? signed(T('towns-day-today'), pendingCard()) : '', day = V.pending ? T('towns-day-today') : null;
    for (const v of newestFirst) {
      const d = dayOf(v);
      html += d !== day ? signed(d, houseCard(v)) : houseCard(v);
      day = d;
    }
    // The last card on the street: a new town, from a template (the model towns under the street).
    html += `<button type="button" class="add-town" id="add-town" aria-expanded="${!$('models').hidden}" aria-controls="models"${models.length ? '' : ' hidden'}><span class="plus" aria-hidden="true">+</span><span>${esc(T('towns-add'))}</span></button>`;
    $('street').innerHTML = html;
    // The rail: the same houses as a line of moments, newest first. A press goes to the house.
    $('rail').innerHTML = (V.pending ? `<button type="button" class="moment pending here" data-goto="pending"><span class="dot"></span>${esc(T('towns-pending-title'))}</button>` : '') +
      newestFirst.map((v) => `<button type="button" class="moment${!V.copies && v.number === V.current && !V.pending ? ' here' : ''}" data-goto="${v.number}" title="${esc(`v${v.number} ${nameOf(v)}${v.savedAt ? ` · ${exactly(v.savedAt)}` : ''}`)}"><span class="dot" style="background:${WALLS[v.number % WALLS.length]}"></span>${esc(whenOf(v))}</button>`).join('');
    const name = $('town-name');
    if (name) {
      const ready = () => { $('save-town').disabled = !name.value.trim(); };
      ready();
      name.addEventListener('input', ready);
      name.addEventListener('keydown', (e) => { if (e.key === 'Enter' && name.value.trim()) $('save-town').click(); });
    }
    $('model-list').innerHTML = models.map((m) => `<article class="model-card"><div class="house-open still">${houseSvg({ id: m.id, data: { people: [] } }, { model: true })}</div>
      <h3>${esc(m.label)}</h3>${m.note ? `<p class="says">${esc(m.note)}</p>` : ''}
      <button type="button" class="small" data-model="${esc(m.id)}"${V.pending ? ' disabled' : ''}>${esc(T('towns-model-go'))}</button></article>`).join('');
    renderMix();
  }

  // The mix: which house gives the rules and which the facts. A part nobody picked stays as the town is now.
  function renderMix() {
    const bar = $('mix'), any = mix.rules !== null || mix.facts !== null;
    bar.hidden = !any;
    document.body.classList.toggle('mixing', any);
    document.body.classList.toggle('mix-wants-facts', mix.rules !== null && mix.facts === null);
    document.body.classList.toggle('mix-wants-rules', mix.facts !== null && mix.rules === null);
    if (!any) return;
    const brings = { rules: (v) => T('towns-rules', { on: v.rules.on.length, count: v.rules.count }), facts: (v) => { const n = v.data.people.filter((x) => x.kind !== 'place').length; return `${n === 1 ? T('towns-people-one') : n ? T('towns-people', { count: n }) : T('towns-people-none')}, ${v.data.facts === 1 ? T('towns-facts-one') : T('towns-facts', { stated: v.data.facts })}`; } };
    const slot = (part, label) => {
      const v = V.versions.find((o) => o.number === mix[part]);
      return `<span class="mix-slot${v ? ' filled' : ''}">${ICON[part]}<span class="mix-label">${esc(label)}</span> ${v
        ? `<b>v${v.number}</b> ${esc(nameOf(v))} <span class="when">${esc(whenOf(v))} · ${esc(brings[part](v))}</span><button type="button" class="mix-drop" data-drop="${part}" aria-label="${esc(T('towns-mix-clear'))}">×</button>`
        : `<i>${esc(V.copies && part === 'facts' ? T('towns-take-facts-hint') : T('towns-mix-now'))}</i>`}</span>`;
    };
    bar.innerHTML = `<b class="mix-title">${esc(T('towns-mix-title'))}</b>${slot('rules', T('towns-mix-rules-slot'))}<span class="mix-plus" aria-hidden="true">+</span>${slot('facts', T('towns-mix-facts-slot'))}
      ${engineSwitch(mix.engine ?? V.engine, 'data-mix-engine')}
      <span class="mix-actions"><button type="button" class="primary" id="mix-go"${V.pending || (V.copies && mix.facts === null) ? ' disabled' : ''}>${esc(T('towns-mix-go'))}</button><button type="button" class="linkish" id="mix-clear">${esc(T('towns-mix-clear'))}</button></span>
      <p class="mix-hint">${esc(T('towns-mix-hint'))}</p>`;
  }

  // In the line of stops an opened town is seen on its first stop, the street.
  async function toTheTown() { const { stops } = await api('GET', '/api/stops'); location.href = `/v2/?stop=${encodeURIComponent(stops[0].StopId)}`; }
  // A house opened in a copy of its own (the front, SAAS-PLAN.md): the copy is started and handed its town, then shown by town.html.
  async function openInCopy(what, words) {
    const veil = document.createElement('div');
    veil.className = 'opening-veil'; veil.setAttribute('role', 'status'); veil.textContent = words;
    document.body.append(veil);
    try { const r = await api('POST', '/api/houses/open', what); location.href = `/v2/town.html#${encodeURIComponent(JSON.stringify(r))}`; }
    catch (e) { veil.remove(); throw e; }
  }
  async function load() { V = await api('GET', '/api/versions'); if (V.copies) V.pending = null; for (const part of ['rules', 'facts']) if (mix[part] !== null && !V.versions.some((v) => v.number === mix[part])) mix[part] = null; render(); }

  document.addEventListener('click', async (e) => {
    const t = e.target;
    try {
      const open = t.closest('[data-open]');
      const run = t.closest('[data-run]');
      if (run && !run.disabled) { picked.set(Number(run.dataset.of), run.dataset.run); return render(); }
      const runNow = t.closest('[data-run-now]');
      if (runNow && !runNow.disabled) { await api('POST', '/api/engine', { id: runNow.dataset.runNow }); await H.refresh(); return load(); }
      const mixEngine = t.closest('[data-mix-engine]');
      if (mixEngine && !mixEngine.disabled) { mix.engine = mixEngine.dataset.mixEngine; return render(); }
      if (open && !open.disabled && V.copies) { const n = Number(open.dataset.open); return openInCopy({ facts: n, engine: picked.get(n) }, T('towns-opening', { number: n })); }
      if (open && !open.disabled) { open.disabled = true; const n = Number(open.dataset.open); await api('POST', `/api/versions/${n}/switch`, picked.has(n) ? { engine: picked.get(n) } : undefined); await H.refresh(); return toTheTown(); }
      const take = t.closest('[data-take]');
      if (take && !take.disabled) { const part = take.dataset.take, n = Number(take.dataset.of); mix[part] = mix[part] === n ? null : n; return render(); }
      const moment = t.closest('[data-goto]');
      if (moment) { const card = document.querySelector(`.house-card[data-version="${moment.dataset.goto}"]`); if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); } return undefined; }
      if (t.closest('#to-town')) return toTheTown();
      if (t.closest('#add-town')) { const m = $('models'); m.hidden = !m.hidden; t.closest('#add-town').setAttribute('aria-expanded', String(!m.hidden)); if (!m.hidden) m.scrollIntoView({ behavior: 'smooth', block: 'center' }); return undefined; }
      const drop = t.closest('[data-drop]');
      if (drop) { mix[drop.dataset.drop] = null; return render(); }
      if (t.closest('#mix-clear')) { mix = { rules: null, facts: null, engine: null }; return render(); }
      if (t.closest('#mix-go') && V.copies) return openInCopy({ facts: mix.facts, rules: mix.rules, engine: mix.engine }, T('towns-opening-mix'));
      if (t.closest('#mix-go')) {
        t.closest('#mix-go').disabled = true;
        const r = await api('POST', '/api/versions/mix', { rules: mix.rules, facts: mix.facts, engine: mix.engine });
        mix = { rules: null, facts: null, engine: null };
        await H.refresh();
        if (!r.changed) { V = r; render(); return say(r.message); }
        return toTheTown();
      }
      if (t.closest('#save-town')) {
        const name = $('town-name');
        if (name && !name.value.trim()) { say(T('versions-name-required'), true); return name.focus(); }
        const r = await api('POST', '/api/admin/save', { name: name ? name.value : '' });
        if (name) name.value = '';
        await H.refresh();
        fresh = r.version ?? null;
        await load();
        return say(r.message);
      }
      if (t.closest('#discard-town')) { await api('POST', '/api/admin/discard'); await H.refresh(); return load(); }
      const model = t.closest('[data-model]');
      if (model && !model.disabled && V.copies) return openInCopy({ facts: 1, template: model.dataset.model }, T('towns-opening-template', { label: models.find((m) => m.id === model.dataset.model).label }));
      if (model && !model.disabled) { model.disabled = true; await api('POST', `/api/town/reset/${encodeURIComponent(model.dataset.model)}`); await H.refresh(); return toTheTown(); }
      const first = t.closest('[data-first]');
      if (first && !first.disabled) {
        if (!window.confirm(T('versions-make-first-confirm', { number: first.dataset.first }))) return undefined;
        const r = await api('POST', `/api/versions/${first.dataset.first}/make-first`); V = r; render(); await H.refresh(); return say(r.message);
      }
      const pull = t.closest('[data-pull]');
      if (pull && !pull.disabled) {
        const slot = pull.closest('.house-card').querySelector('.pull-slot'), v = V.versions.find((x) => x.number === Number(pull.dataset.pull));
        if (slot.childElementCount) { slot.innerHTML = ''; return undefined; }
        return window.RulebookAdmin.pullChooser({ mount: slot, version: v, T, api, onDone: async (r) => { V = r; render(); await H.refresh(); say(r.message); } });
      }
    } catch (err) { console.error(err); say(err.message, true); await load().catch(() => {}); }
    return undefined;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (mix.rules !== null || mix.facts !== null) && !e.target.closest('input')) { mix = { rules: null, facts: null, engine: null }; render(); } });

  (async () => {
    ({ texts } = await H.ready);
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    models = (await api('GET', '/api/town/resets')).resets;
    await load();
    setInterval(() => { if (!document.hidden && !document.querySelector('.pull-slot > *, details.house-more[open]') && document.activeElement?.id !== 'town-name') render(); }, 30000);      // "42m ago" stays true
  })().catch((e) => { console.error(e); say(e.message, true); });
})();
