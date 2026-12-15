// Home, on the front (SAAS-PLAN.md): the towns of whoever is signed in. Each town is a street of houses, a house for every version saved in it,
// newest first; the last card starts a new town from a template. A house is opened in the person's town engine, a copy of the site that is theirs (the
// server starts it as soon as they are home, and town.html shows it), or its rules or its facts go into a mix. Sign-in is the platform's sign-in seed's own gate (<ml-gate>): on this machine it
// is "pick who you are", on a published site an emailed code; somebody new types their email and is given a town.
//
// The page decides nothing about a town or about who may see it: GET /api/home is the signed-in person's towns, houses and the templates, with
// what each house says; the houses are drawn by houses.js, the same as the site's own list of versions (towns.js).
(async function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  let texts = {}, HOME = null, mix = { rules: null, facts: null, engine: null }, fresh = null, adding = false;
  const picked = new Map();          // a house -> the engine picked on it for the next opening
  const T = (key, values) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}"`); return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key]; };
  const draw = window.Houses({ T, esc, texts: () => texts });
  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (res.status === 401) { location.reload(); throw new Error('Sign in first'); }
    if (!res.ok) throw new Error(json.message || json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = (text, bad) => { const el = $('locked'); el.hidden = !text; el.textContent = text || ''; el.classList.toggle('bad', !!bad); };

  // ------------------------------------------------------------------ the door
  const { door } = await (await fetch('/api/health')).json();
  texts = door.words;
  document.body.classList.add('front');
  $('app-header').hidden = true;
  $('front').hidden = false;
  $('front-name').textContent = T('brand');
  $('front-sub').textContent = T('brand-v2');
  for (const id of ['title', 'count', 'to-town', 'rail', 'copies-hint']) $(id).hidden = true;
  document.querySelector('.towns-intro').hidden = true;
  // Somebody new, on this machine: their email makes them a person, and the gate's list then has them. (On a published site the gate's own email
  // form does it: an address that asks for a code is made a person first.)
  $('join-title').textContent = T('home-join-title'); $('join-hint').textContent = T('home-join-hint'); $('join-go').textContent = T('home-join-go');
  $('join').addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await api('POST', '/api/join', { email: $('join-email').value }); location.reload(); } catch (err) { $('join-said').textContent = err.message; }
  });
  const signedIn = new Promise((resolve) => {
    document.addEventListener('ml-session', (e) => { const s = e.detail; $('join').hidden = s.signedIn || s.mode !== 'dev'; if (s.signedIn) resolve(s); });
  });
  const ui = document.createElement('script');
  ui.type = 'module'; ui.src = '/api/magic-links/ui/magic-links-ui.js';
  document.head.append(ui);
  await signedIn;
  texts = (await api('GET', '/api/frame?form=ontology')).texts;
  document.title = T('home-your-towns');
  $('title').hidden = false; $('title').textContent = T('home-your-towns');
  const intro = document.querySelector('.towns-intro'); intro.hidden = false; intro.textContent = T('home-intro');
  $('copies-hint').hidden = false; $('copies-hint').textContent = T('towns-copies-hint');

  // ------------------------------------------------------------------ the person's town engine
  // One for each person (the server's lib/copies.mjs): it starts when they are home, from any browser, and every house they open is put in it. While it
  // starts, the bottom of the page lists what it is putting in place, as the engine itself reports each step; then one line. Asking how it is (GET
  // /api/copies/mine) is also how this page says it is in view: the engine is switched off thirty minutes after no page of the site was.
  let ENGINE = null, showSteps = false;
  const inEngine = (h) => ENGINE?.state === 'ready' && ENGINE.of && ENGINE.of.town === h.town && ENGINE.of.number === h.number;
  const parkedIn = (h) => !!ENGINE?.parked?.includes(`${h.town}#${h.number}`);
  const MARK = { waiting: '○', working: '◐', done: '✓', failed: '✗' };
  function drawEngine() {
    const el = $('engine-status');
    if (!HOME) { el.hidden = true; return; }
    el.hidden = false;
    // Off (stopped by hand, or after thirty minutes): one line and Start. An admin's: the site itself, nothing to start or stop.
    if (!ENGINE) { el.classList.remove('failed'); el.innerHTML = `<div class="es-head"><span>${esc(T('boot-off'))}</span><button type="button" class="small" data-engine="start">${esc(T('boot-start'))}</button></div>`; return; }
    if (ENGINE.site) { el.classList.remove('failed'); el.innerHTML = `<div class="es-head"><span title="${esc(T('boot-site-hint'))}">${esc(T('boot-site'))}</span></div>`; return; }
    el.classList.toggle('failed', ENGINE.state === 'failed');
    const head = ENGINE.state === 'ready' ? T('boot-ready') : ENGINE.state === 'failed' ? T('boot-failed', { reason: ENGINE.error ?? '' }) : T('boot-title');
    const open = ENGINE.state !== 'ready' || showSteps;
    const buttons = ENGINE.state === 'starting' ? '' : `${ENGINE.state === 'ready' ? `<button type="button" class="small" id="engine-steps">${esc(T(showSteps ? 'boot-hide' : 'boot-show'))}</button>` : ''}
      <button type="button" class="small" data-engine="restart" title="${esc(T('boot-restart-hint'))}">${esc(T('boot-restart'))}</button>${ENGINE.state === 'ready' ? `<button type="button" class="small" data-engine="stop" title="${esc(T('boot-stop-hint'))}">${esc(T('boot-stop'))}</button>` : ''}`;
    const line = (x, cls = '') => `<li class="${x.state} ${cls}" data-step="${esc(x.id)}"><span class="mark" aria-hidden="true">${MARK[x.state] ?? '○'}</span><span>${esc(T(`boot-step-${x.id}`))}${x.note ? `<span class="note">${esc(x.note)}</span>` : ''}</span></li>`;
    const first = ENGINE.steps.filter((x) => x.id === 'moving-in'), rest = ENGINE.steps.filter((x) => x.id !== 'moving-in');
    const groupState = rest.some((x) => x.state === 'failed') ? 'failed' : rest.length && rest.every((x) => x.state === 'done') ? 'done' : rest.some((x) => x.state !== 'waiting') ? 'working' : 'waiting';
    const list = `<ul>${first.map((x) => line(x)).join('')}${rest.length ? `<li class="${groupState} group"><span class="mark" aria-hidden="true">${MARK[groupState]}</span><span>${esc(T('boot-group-ontologies'))}</span></li>${rest.map((x) => line(x, 'sub')).join('')}` : ''}</ul>`;
    el.innerHTML = `<div class="es-head"><span>${esc(head)}</span><span class="es-buttons">${buttons}</span></div>${open ? list : ''}`;
    // a house waiting for the engine shows the same steps in its veil
    const veil = document.querySelector('.opening-veil .veil-steps');
    if (veil) veil.innerHTML = ENGINE.state === 'ready' ? '' : `<div class="es-head"><span>${esc(head)}</span></div>${list}`;
  }
  let engineTimer = null;
  async function lookAtEngine() {
    clearTimeout(engineTimer);
    if (!document.hidden) {
      const was = ENGINE?.state, wasAt = JSON.stringify(ENGINE?.of ?? null);
      try { ENGINE = (await api('GET', '/api/copies/mine')).engine; } catch (e) { console.error(e); }
      drawEngine();
      if (HOME && (ENGINE?.state !== was || JSON.stringify(ENGINE?.of ?? null) !== wasAt)) render();
    }
    engineTimer = setTimeout(lookAtEngine, ENGINE?.state === 'starting' ? 1500 : 60000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) lookAtEngine(); });

  // ------------------------------------------------------------------ the towns
  const all = () => [...HOME.towns.flatMap((t) => t.houses), ...HOME.templates];
  const find = (key) => all().find((h) => h.key === key);
  const mine = (key) => HOME.towns.some((t) => t.houses.some((h) => h.key === key));
  function houseCard(h) {
    const inRules = mix.rules === h.key, inFacts = mix.facts === h.key;
    return `<article class="house-card${h.key === fresh ? ' fresh' : ''}${inRules || inFacts ? ' in-mix' : ''}" data-house="${esc(h.key)}" data-version="${h.number}">
      <button type="button" class="house-open" data-open="${esc(h.key)}" title="${esc(T('towns-open-hint'))}" aria-label="${esc(`${T('towns-open')} v${h.number} ${draw.nameOf(h)}`)}">${draw.houseSvg(h)}</button>
      <div class="house-body">
        <h3 class="house-name"><span class="when" title="${esc(h.savedAt ? draw.exactly(h.savedAt) : '')}">${esc(draw.savedLine(h))}</span>${esc(h.name || T('towns-unnamed'))}</h3>
        ${inEngine(h) ? `<p class="engine-mark">${esc(T('home-in-engine'))}</p>` : ''}${parkedIn(h) ? `<p class="engine-mark parked">${esc(T('home-in-engine-unsaved'))}</p>` : ''}
        ${draw.saysLines(h)}
        <div class="house-actions">
          <button type="button" class="primary small" data-open="${esc(h.key)}">${esc(T('towns-open'))}</button>
          <button type="button" class="take small${inRules ? ' on' : ''}" data-take="rules" data-of="${esc(h.key)}" aria-pressed="${inRules}" title="${esc(T('towns-take-rules-hint'))}">${draw.ICON.rules}${esc(T('towns-take-rules'))}</button>
          <button type="button" class="take small${inFacts ? ' on' : ''}" data-take="facts" data-of="${esc(h.key)}" aria-pressed="${inFacts}" title="${esc(T('towns-take-facts-hint'))}">${draw.ICON.facts}${esc(T('towns-take-facts'))}</button>
        </div>
        ${draw.engineSwitch(HOME.engines, picked.get(h.key) ?? h.engine ?? HOME.defaultEngine, `data-of="${esc(h.key)}" data-run`)}
      </div>
    </article>`;
  }
  // A template: a house nobody lives in yet, with the name the new town will have and the button that makes it.
  function templateCard(t, i) {
    const inRules = mix.rules === t.key;
    return `<article class="model-card" data-house="${esc(t.key)}"><div class="house-open still">${draw.houseSvg({ ...t, number: 0 }, { model: true })}</div>
      <h3>${esc(t.name || T('towns-unnamed'))}</h3>${t.by ? `<p class="says">${esc(T('home-template-by', { name: t.by }))}</p>` : ''}
      <div class="template-says">${draw.saysLines(t)}</div>
      <input type="text" class="new-town-name" data-name-for="${esc(t.key)}" autocomplete="off" value="${esc(T('home-town-new-name', { name: HOME.who.name, number: HOME.towns.length + 1 }))}" aria-label="${esc(T('home-new-town'))}">
      <div class="house-actions"><button type="button" class="primary small" data-start="${esc(t.key)}">${esc(T('towns-model-go'))}</button>
        ${t.builtIn ? '' : `<button type="button" class="take small${inRules ? ' on' : ''}" data-take="rules" data-of="${esc(t.key)}" aria-pressed="${inRules}" title="${esc(T('towns-take-rules-hint'))}">${draw.ICON.rules}${esc(T('towns-take-rules'))}</button>`}</div></article>`;
  }
  // The town changed last is first, so the house top left is always the one saved most recently (owner, 2026-12-15).
  const lastSaved = (t) => Math.max(0, ...t.houses.map((h) => (h.savedAt ? Date.parse(h.savedAt) : 0)), t.createdAt ? Date.parse(t.createdAt) : 0);
  function render() {
    $('street').className = 'towns-of-person';
    $('street').innerHTML = [...HOME.towns].sort((a, b) => lastSaved(b) - lastSaved(a)).map((t) => `<section class="town" data-town="${esc(t.id)}">
        <h2 class="town-name">${esc(t.label)}<span class="towns-count">${esc(t.houses.length === 1 ? T('towns-count-one') : T('towns-count', { count: t.houses.length }))}</span>
          <button type="button" class="town-delete" data-delete-town="${esc(t.id)}" title="${esc(T('home-town-delete'))}" aria-label="${esc(T('home-town-delete'))} ${esc(t.label)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4h10M6 4V2.5h4V4M4.5 4l.7 9.5h5.6l.7-9.5M7 6.5v5M9 6.5v5"/></svg></button></h2>
        <div class="street-of-houses">${[...t.houses].sort((a, b) => b.number - a.number).map(houseCard).join('')}</div></section>`).join('') +
      `<button type="button" class="add-town" id="add-town" aria-expanded="${adding}" aria-controls="models"><span class="plus" aria-hidden="true">+</span><span>${esc(T('home-new-town'))}</span></button>`;
    $('models').hidden = !adding;
    $('models').querySelector('h2').textContent = T('home-templates-title');
    $('models').querySelector('.hint').hidden = true;
    $('model-list').innerHTML = HOME.templates.map(templateCard).join('');
    // The mix: the facts are a house of one's own (the town it is saved into); the rules may be a template's.
    draw.drawMix({ bar: $('mix'), mix, find, engines: HOME.engines, engine: mix.engine ?? (find(mix.rules ?? mix.facts)?.engine ?? HOME.defaultEngine), ready: mix.facts !== null, empty: (part) => (part === 'facts' ? T('towns-take-facts-hint') : T('towns-mix-now')) });
  }
  async function load() {
    HOME = await api('GET', '/api/home');
    ENGINE = HOME.engine; drawEngine();
    for (const part of ['rules', 'facts']) if (mix[part] !== null && !find(mix[part])) mix[part] = null;
    render();
  }
  // A house opened: the copy is started and handed its town, then town.html shows it.
  async function open(what, words) {
    const veil = document.createElement('div');
    veil.className = 'opening-veil'; veil.setAttribute('role', 'status');
    veil.innerHTML = `<div class="veil-box"><b>${esc(words)}</b><div class="veil-steps"></div></div>`;
    document.body.append(veil);
    drawEngine();
    // (an admin's towns run in this site itself: the town is this site's own pages, not a frame of another)
    try { const r = await api('POST', '/api/houses/open', what); location.href = r.site ? r.url : `/v2/town.html#${encodeURIComponent(JSON.stringify(r))}`; } catch (e) { veil.remove(); throw e; }
  }

  document.addEventListener('click', async (e) => {
    const t = e.target;
    try {          // (a promise is waited for HERE, never returned bare: a failure returned from inside a try is not caught by it, and the page said nothing)
      if (t.closest('#engine-steps')) { showSteps = !showSteps; return drawEngine(); }
      const by = t.closest('[data-engine]');
      if (by) { by.disabled = true; ENGINE = (await api('POST', `/api/copies/mine/${by.dataset.engine}`)).engine; drawEngine(); render(); return lookAtEngine(); }
      const gone = t.closest('[data-delete-town]');
      if (gone) {
        const town = HOME.towns.find((x) => x.id === gone.dataset.deleteTown);
        if (!window.confirm(T('home-town-delete-confirm', { label: town.label, count: town.houses.length }))) return undefined;
        await api('DELETE', `/api/towns/${encodeURIComponent(town.id)}`);
        await load();
        return say(T('home-town-deleted', { label: town.label }));
      }
      const run = t.closest('[data-run]');
      if (run && !run.disabled) { picked.set(run.dataset.of, run.dataset.run); return render(); }
      const mixEngine = t.closest('[data-mix-engine]');
      if (mixEngine && !mixEngine.disabled) { mix.engine = mixEngine.dataset.mixEngine; return render(); }
      const opened = t.closest('[data-open]');
      if (opened) { const h = find(opened.dataset.open); return await open({ facts: h.key, engine: picked.get(h.key) }, T('towns-opening', { number: h.number })); }
      const take = t.closest('[data-take]');
      if (take) { const part = take.dataset.take, key = take.dataset.of; mix[part] = mix[part] === key ? null : key; return render(); }
      const drop = t.closest('[data-drop]');
      if (drop) { mix[drop.dataset.drop] = null; return render(); }
      if (t.closest('#mix-clear')) { mix = { rules: null, facts: null, engine: null }; return render(); }
      if (t.closest('#mix-go')) return await open({ facts: mix.facts, rules: mix.rules, engine: mix.engine }, T('towns-opening-mix'));
      if (t.closest('#add-town')) { adding = !adding; render(); if (adding) $('models').scrollIntoView({ behavior: 'smooth', block: 'center' }); return undefined; }
      const start = t.closest('[data-start]');
      if (start) {
        const name = document.querySelector(`[data-name-for="${CSS.escape(start.dataset.start)}"]`).value.trim();
        start.disabled = true;
        const { town } = await api('POST', '/api/towns', { from: start.dataset.start, label: name });
        adding = false;
        await load();
        const made = HOME.towns.find((x) => x.id === town);
        fresh = made.houses[0]?.key ?? null;
        render();
        document.querySelector(`.town[data-town="${CSS.escape(town)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return say(T('home-town-made', { label: made.label }));
      }
    } catch (err) { console.error(err); say(err.message, true); await load().catch(() => {}); }
    return undefined;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (mix.rules !== null || mix.facts !== null) && !e.target.closest('input')) { mix = { rules: null, facts: null, engine: null }; render(); } });
  await load();
  lookAtEngine();
  setInterval(() => { if (!document.hidden && !document.querySelector('details.house-more[open]') && !document.activeElement?.matches('input')) render(); }, 30000);      // "42m ago" stays true
})().catch((e) => { console.error(e); const el = document.getElementById('locked'); el.hidden = false; el.textContent = e.message; });
