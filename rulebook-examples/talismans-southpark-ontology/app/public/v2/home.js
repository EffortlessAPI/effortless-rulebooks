// Home, on the front (SAAS-PLAN.md): the towns of whoever is signed in. Each town is a street of houses, a house for every version saved in it,
// newest first; the last card starts a new town from a template. A house is opened in a copy of the site of its own (the server starts it,
// town.html shows it), or its rules or its facts go into a mix. Sign-in is the platform's sign-in seed's own gate (<ml-gate>): on this machine it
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
        ${h.isTemplate ? `<p class="here-mark template-mark">${esc(T('home-is-template'))}</p>` : ''}
        ${draw.saysLines(h)}
        ${draw.engineSwitch(HOME.engines, picked.get(h.key) ?? h.engine ?? HOME.defaultEngine, `data-of="${esc(h.key)}" data-run`)}
        <div class="house-actions">
          <button type="button" class="primary small" data-open="${esc(h.key)}">${esc(T('towns-open'))}</button>
          <button type="button" class="take small${inRules ? ' on' : ''}" data-take="rules" data-of="${esc(h.key)}" aria-pressed="${inRules}" title="${esc(T('towns-take-rules-hint'))}">${draw.ICON.rules}${esc(T('towns-take-rules'))}</button>
          <button type="button" class="take small${inFacts ? ' on' : ''}" data-take="facts" data-of="${esc(h.key)}" aria-pressed="${inFacts}" title="${esc(T('towns-take-facts-hint'))}">${draw.ICON.facts}${esc(T('towns-take-facts'))}</button>
          ${HOME.who.admin ? `<details class="house-more"><summary aria-label="${esc(T('towns-more'))}" title="${esc(T('towns-more'))}">⋯</summary><div class="house-more-body">
            <button type="button" class="small" data-template="${esc(h.key)}" data-on="${!h.isTemplate}" title="${esc(T('home-template-mark-hint'))}">${esc(h.isTemplate ? T('home-template-unmark') : T('home-template-mark'))}</button></div></details>` : ''}
        </div>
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
  function render() {
    $('street').className = 'towns-of-person';
    $('street').innerHTML = HOME.towns.map((t) => `<section class="town" data-town="${esc(t.id)}">
        <h2 class="town-name">${esc(t.label)}<span class="towns-count">${esc(t.houses.length === 1 ? T('towns-count-one') : T('towns-count', { count: t.houses.length }))}</span></h2>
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
    for (const part of ['rules', 'facts']) if (mix[part] !== null && !find(mix[part])) mix[part] = null;
    render();
  }
  // A house opened: the copy is started and handed its town, then town.html shows it.
  async function open(what, words) {
    const veil = document.createElement('div');
    veil.className = 'opening-veil'; veil.setAttribute('role', 'status'); veil.textContent = words;
    document.body.append(veil);
    try { const r = await api('POST', '/api/houses/open', what); location.href = `/v2/town.html#${encodeURIComponent(JSON.stringify(r))}`; } catch (e) { veil.remove(); throw e; }
  }

  document.addEventListener('click', async (e) => {
    const t = e.target;
    try {
      const run = t.closest('[data-run]');
      if (run && !run.disabled) { picked.set(run.dataset.of, run.dataset.run); return render(); }
      const mixEngine = t.closest('[data-mix-engine]');
      if (mixEngine && !mixEngine.disabled) { mix.engine = mixEngine.dataset.mixEngine; return render(); }
      const opened = t.closest('[data-open]');
      if (opened) { const h = find(opened.dataset.open); return open({ facts: h.key, engine: picked.get(h.key) }, T('towns-opening', { number: h.number })); }
      const take = t.closest('[data-take]');
      if (take) { const part = take.dataset.take, key = take.dataset.of; mix[part] = mix[part] === key ? null : key; return render(); }
      const drop = t.closest('[data-drop]');
      if (drop) { mix[drop.dataset.drop] = null; return render(); }
      if (t.closest('#mix-clear')) { mix = { rules: null, facts: null, engine: null }; return render(); }
      if (t.closest('#mix-go')) return open({ facts: mix.facts, rules: mix.rules, engine: mix.engine }, T('towns-opening-mix'));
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
      const template = t.closest('[data-template]');
      if (template) { await api('POST', `/api/versions/${encodeURIComponent(template.dataset.template)}/template`, { on: template.dataset.on === 'true' }); return load(); }
    } catch (err) { console.error(err); say(err.message, true); await load().catch(() => {}); }
    return undefined;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (mix.rules !== null || mix.facts !== null) && !e.target.closest('input')) { mix = { rules: null, facts: null, engine: null }; render(); } });
  await load();
  setInterval(() => { if (!document.hidden && !document.querySelector('details.house-more[open]') && !document.activeElement?.matches('input')) render(); }, 30000);      // "42m ago" stays true
})().catch((e) => { console.error(e); const el = document.getElementById('locked'); el.hidden = false; el.textContent = e.message; });
