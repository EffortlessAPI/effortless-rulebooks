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

  const { ago, exactly, dayOf, houseSvg, ICON, WALLS, nameOf, whenOf, savedLine, saysLines, engineSwitch: drawSwitch, drawMix } = window.Houses({ T, esc, texts: () => texts });
  const engineSwitch = (current, attrs, options) => drawSwitch(V.engines, current, attrs, options);
  function houseCard(v) {
    const here = v.number === V.current && !V.pending, locked = !!V.pending, off = locked ? ' disabled' : '';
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
            <button type="button" class="small" data-pull="${v.number}" title="${esc(T('versions-pull-hint'))}"${here ? ' disabled' : off}>${esc(T('versions-pull'))}</button>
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
      newestFirst.map((v) => `<button type="button" class="moment${v.number === V.current && !V.pending ? ' here' : ''}" data-goto="${v.number}" title="${esc(`v${v.number} ${nameOf(v)}${v.savedAt ? ` · ${exactly(v.savedAt)}` : ''}`)}"><span class="dot" style="background:${WALLS[v.number % WALLS.length]}"></span>${esc(whenOf(v))}</button>`).join('');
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
    drawMix({ bar: $('mix'), mix, find: (n) => V.versions.find((o) => o.number === n), engines: V.engines, engine: mix.engine ?? V.engine, ready: !V.pending, empty: () => T('towns-mix-now') });
  }

  // In the line of stops an opened town is seen on its first stop, the street.
  async function toTheTown() { const { stops } = await api('GET', '/api/stops'); location.href = `/v2/?stop=${encodeURIComponent(stops[0].StopId)}`; }
  async function load() { V = await api('GET', '/api/versions'); for (const part of ['rules', 'facts']) if (mix[part] !== null && !V.versions.some((v) => v.number === mix[part])) mix[part] = null; render(); }

  document.addEventListener('click', async (e) => {
    const t = e.target;
    try {
      const open = t.closest('[data-open]');
      const run = t.closest('[data-run]');
      if (run && !run.disabled) { picked.set(Number(run.dataset.of), run.dataset.run); return render(); }
      const runNow = t.closest('[data-run-now]');
      if (runNow && !runNow.disabled) { await api('POST', '/api/engine', { id: runNow.dataset.runNow }); await H.refresh(); return await load(); }
      const mixEngine = t.closest('[data-mix-engine]');
      if (mixEngine && !mixEngine.disabled) { mix.engine = mixEngine.dataset.mixEngine; return render(); }
      if (open && !open.disabled) { open.disabled = true; const n = Number(open.dataset.open); await api('POST', `/api/versions/${n}/switch`, picked.has(n) ? { engine: picked.get(n) } : undefined); await H.refresh(); return await toTheTown(); }
      const take = t.closest('[data-take]');
      if (take && !take.disabled) { const part = take.dataset.take, n = Number(take.dataset.of); mix[part] = mix[part] === n ? null : n; return render(); }
      const moment = t.closest('[data-goto]');
      if (moment) { const card = document.querySelector(`.house-card[data-version="${moment.dataset.goto}"]`); if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); } return undefined; }
      if (t.closest('#to-town')) return await toTheTown();
      if (t.closest('#add-town')) { const m = $('models'); m.hidden = !m.hidden; t.closest('#add-town').setAttribute('aria-expanded', String(!m.hidden)); if (!m.hidden) m.scrollIntoView({ behavior: 'smooth', block: 'center' }); return undefined; }
      const drop = t.closest('[data-drop]');
      if (drop) { mix[drop.dataset.drop] = null; return render(); }
      if (t.closest('#mix-clear')) { mix = { rules: null, facts: null, engine: null }; return render(); }
      if (t.closest('#mix-go')) {
        t.closest('#mix-go').disabled = true;
        const r = await api('POST', '/api/versions/mix', { rules: mix.rules, facts: mix.facts, engine: mix.engine });
        mix = { rules: null, facts: null, engine: null };
        await H.refresh();
        if (!r.changed) { V = r; render(); return say(r.message); }
        return await toTheTown();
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
      if (t.closest('#discard-town')) { await api('POST', '/api/admin/discard'); await H.refresh(); return await load(); }
      const model = t.closest('[data-model]');
      if (model && !model.disabled) { model.disabled = true; await api('POST', `/api/town/reset/${encodeURIComponent(model.dataset.model)}`); await H.refresh(); return await toTheTown(); }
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
