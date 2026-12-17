// The rulebook's versions (server: /api/versions; version 1 is the rulebook file, the later ones are
// kept in the app's database). This page decides nothing: the list, the hashes and which version the
// rows are on are the server's; a button asks it to save,
// switch or reset, and the page shows what it then says.
(function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  // The header every page wears: the four tabs, Save, the engine, and More for the ontology form. Its
  // Save (with a name for the version) and Discard are this page's too.
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: 'ontology', reload: () => load(), quiet: () => !!document.getElementById('version-name')?.value });
  let texts = {}, V = null;
  const T = (key, values) => {
    if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
    return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key];
  };
  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = H.say;
  const short = (hash) => hash.slice(0, 12);

  // Where a Save came from, and where it goes back to: the page you were on (a path of this app, never another site).
  const asked = new URLSearchParams(location.search).get('return');
  const goBack = /^\/(?!\/)/.test(asked || '') ? asked : null;
  // Just Data is the facts (a database), Just Rules the rules (a rulebook): an icon before each word (owner, 2026-12-11).
  const TAKE_ICON = {
    data: '<svg class="take-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><ellipse cx="8" cy="3.6" rx="5" ry="2"/><path d="M3 3.6v8.8c0 1.1 2.2 2 5 2s5-.9 5-2V3.6M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/></svg>',
    rules: '<svg class="take-icon" viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3.5 12.5V3.2c0-.7.5-1.2 1.2-1.2h7.8v9H4.7c-.7 0-1.2.6-1.2 1.3s.5 1.2 1.2 1.2h7.8M6.2 5h3.8M6.2 7.2h3.8"/></svg>',
  };
  // What a version says about its schools, read from the server (it computes them from the version's own rows): its rules, how many
  // students make a school big, and its data, each school somebody attends with how many attend it (owner, 2026-12-12: "the setting
  // part of the rules, and the count as part of the data side"). The cells are the version's: the page counts nothing.
  const rulesCell = (v) => `<td class="says says-rules">${v.rules.bigSchoolMinSize == null ? '' : esc(T('versions-rules-big', { count: v.rules.bigSchoolMinSize }))}</td>`;
  const dataCell = (v) => `<td class="says says-data">${v.data.schools.length
    ? v.data.schools.map((s) => `<div data-school="${esc(s.id)}">${esc(s.students === 1 ? T('versions-data-school-one', { name: s.name }) : T('versions-data-school', { name: s.name, count: s.students }))}</div>`).join('')
    : `<span class="off">${esc(T('versions-data-none'))}</span>`}</td>`;
  function render() {
    $('current').textContent = [T('versions-current', { number: V.current, hash: short(V.hash) }), V.unsaved ? T('versions-unsaved', { count: V.shown }) : ''].filter(Boolean).join(' ');
    // Unsaved changes are the next version, as a row of its own at the top: named (it must be) and saved, or discarded.
    // Nothing else here works until it is one or the other.
    const p = V.pending, typed = $('version-name')?.value ?? '';
    $('locked').hidden = !p;
    if (p) $('locked').textContent = T('versions-locked', { number: p.number });
    const pending = !p ? '' : `<tr class="pending"><td><b>v${esc(p.number)}</b></td>` +
      `<td>${p.twin ? esc(T('versions-twin-pending', { number: p.twin })) : `<input type="text" id="version-name" required autocomplete="off" placeholder="${esc(T('versions-name-placeholder'))}" aria-label="${esc(T('versions-col-name'))}">`}</td>` +
      rulesCell(p) + dataCell(p) + `<td></td><td>${esc(T('versions-pending', { count: V.shown }))}</td>` +
      `<td><button type="button" class="primary" id="save-new"${p.twin ? '' : ' disabled'}>${esc(T('versions-save-new', { number: p.number }))}</button> <button type="button" class="danger" id="discard-new">${esc(T('admin-discard'))}</button></td></tr>`;
    $('list').innerHTML = pending + [...V.versions].reverse().map((v) => {
      const here = v.number === V.current;
      const twin = [...V.versions].find((o) => o.hash === v.hash && o.number < v.number);
      const name = [v.number === 1 ? T('versions-original') : '', v.name || '', twin ? T('versions-same-as', { number: twin.number }) : ''].filter(Boolean).join(' · ');
      const when = v.savedAt ? new Date(v.savedAt).toLocaleString() : '';
      const off = p ? ' disabled' : '';
      const first = v.number === 1
        ? ` <button type="button" class="held" tabindex="-1" aria-hidden="true" disabled>${esc(T('versions-make-first'))}</button>`
        : ` <button type="button" data-first="${v.number}"${off}>${esc(T('versions-make-first'))}</button>`;
      // Every row has the same buttons in the same places, so a row is as tall and as wide whichever version is current, and the rows
      // under it stay where they are when another becomes current (owner, 2026-12-11: version 1 moved up the page as the row above it
      // changed from "current" to Switch). On the current row they are held in place, unseen and inert, and "current" sits on Switch's.
      // Just Rules and Just Data are gone (owner, 2026-12-13): Switch is exactly that version, and Pull facts takes only the kinds of facts ticked.
      const take = here
        ? ` <button type="button" class="held" tabindex="-1" aria-hidden="true" disabled>${esc(T('versions-pull'))}</button>`
        : ` <button type="button" data-pull="${v.number}" title="${esc(T('versions-pull-hint'))}"${off}>${esc(T('versions-pull'))}</button>`;
      const action = (here
        ? `<span class="here-slot"><button type="button" class="held" tabindex="-1" aria-hidden="true" disabled>${esc(T('versions-switch'))}</button><span class="off here-mark">${esc(T('versions-here'))}</span></span>`
        : `<button type="button" data-switch="${v.number}"${off}>${esc(T('versions-switch'))}</button>`) + take + first;
      return `<tr class="${here ? 'here' : ''}" data-version="${v.number}"><td><b>v${esc(v.number)}</b></td><td>${esc(name)}</td>${rulesCell(v)}${dataCell(v)}<td><code title="${esc(v.hash)}">${esc(short(v.hash))}</code></td><td>${esc(when)}</td><td>${action}<div class="pull-slot"></div></td></tr>`;
    }).join('');
    $('reset').disabled = !!p;
    const name = $('version-name');
    if (name) {
      name.value = typed;
      const ready = () => { $('save-new').disabled = !name.value.trim(); };
      ready();
      name.addEventListener('input', ready);
      name.addEventListener('keydown', (e) => { if (e.key === 'Enter' && name.value.trim()) $('save-new').click(); });
      if (new URLSearchParams(location.search).has('save') || name === document.activeElement) name.focus();
    }
  }
  async function load() { V = await api('GET', '/api/versions'); render(); }

  // Saving names the version (it is required) and goes back to the page the Save came from, on the new version.
  async function save() {
    const name = $('version-name'), button = $('save-new');
    if (name && !name.value.trim()) { say(T('versions-name-required'), true); name.focus(); return; }
    button.disabled = true;
    try {
      const r = await api('POST', '/api/town-admin/save', { name: name ? name.value : '' });
      await H.refresh();
      if (goBack) { location.href = goBack; return; }
      await load();
      say(r.message);
    } catch (err) { say(err.message, true); button.disabled = false; }
  }
  $('list').addEventListener('click', async (e) => {
    if (e.target.closest('#save-new')) return save();
    if (e.target.closest('#discard-new')) {
      try { await api('POST', '/api/town-admin/discard'); await H.refresh(); await load(); } catch (err) { say(err.message, true); }
    }
    return null;
  });
  $('reset').addEventListener('click', async () => {
    if (!window.confirm(T('versions-reset-confirm'))) return;
    try { const r = await api('POST', '/api/versions/reset'); V = r; render(); await H.refresh(); say(r.message); } catch (err) { say(err.message, true); }
  });
  $('list').addEventListener('click', async (e) => {
    const f = e.target.closest('[data-first]');
    if (f) {
      if (!window.confirm(T('versions-make-first-confirm', { number: f.dataset.first }))) return;
      f.disabled = true;
      try { const r = await api('POST', `/api/versions/${f.dataset.first}/make-first`); V = r; render(); await H.refresh(); say(r.message); } catch (err) { say(err.message, true); f.disabled = false; }
      return;
    }
    const t = e.target.closest('[data-pull]');
    if (t) {
      const row = t.closest('tr'), slot = row.querySelector('.pull-slot'), v = V.versions.find((x) => x.number === Number(t.dataset.pull));
      if (slot.childElementCount) { slot.innerHTML = ''; return; }
      window.RulebookAdmin.pullChooser({ mount: slot, version: v, T, api, onDone: async (r) => { V = r; render(); await H.refresh(); say(r.message); } });
      return;
    }
    const b = e.target.closest('[data-switch]');
    if (!b) return;
    b.disabled = true;
    // The line above the list says which version the rows are at, so a switch that worked says nothing more: a message in the
    // header's tray would push the whole list down the page, and back up when it goes (owner, 2026-12-11).
    try {
      const r = await api('POST', `/api/versions/${b.dataset.switch}/switch`);
      V = r;
      await H.refresh();
      // In the line of stops a switch goes back to the first stop, the street: the town as that version says it (owner, 2026-12-13). The previous app's page stays.
      if ($('app-header').dataset.app === 'v2') { const { stops } = await api('GET', '/api/stops'); location.href = `/v2/?stop=${encodeURIComponent(stops[0].StopId)}`; return; }
      render();
    } catch (err) { say(err.message, true); b.disabled = false; }
  });

  (async () => {
    await H.ready;
    const live = await api('GET', '/api/rows');
    texts = Object.fromEntries(live.PageTexts.map((x) => [x.PageTextId, x.Text]));
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    // The two columns of what a version says: its rules (the icon of a rulebook) and its data (a database).
    for (const part of ['rules', 'data']) {
      const th = $(`col-${part}`);
      th.innerHTML = `${TAKE_ICON[part]}${esc(T(`versions-col-${part}`))}`;
      th.title = T(`versions-col-${part}-hint`);
    }
    document.title = T('versions-title');
    window.RulebookAdmin.nameKinds(T, texts);
    await load();
  })().catch((e) => { console.error(e); say(e.message, true); });
})();
