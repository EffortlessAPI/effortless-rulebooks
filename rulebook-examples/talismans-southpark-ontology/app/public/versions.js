// The rulebook's versions (server: /api/versions). This page decides nothing: the list, the
// hashes and which version the rulebook is on are the server's; a button asks it to save,
// switch or reset, and the page shows what it then says.
(function () {
  const $ = (id) => document.getElementById(id);
  const { esc, steps, showConflict } = window.RulebookAdmin;
  let texts = {}, V = null;
  const T = (key, values) => {
    if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}"`);
    return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key];
  };
  async function api(method, url, body) {
    const res = await fetch(url, { method, headers: { 'content-type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = (message, bad) => { $('message').textContent = message || ''; $('message').classList.toggle('bad', !!bad); };
  const short = (hash) => hash.slice(0, 12);

  function render() {
    $('current').textContent = [T('versions-current', { number: V.current, hash: short(V.hash) }), V.unsaved ? T('versions-unsaved', { count: V.unsaved }) : ''].filter(Boolean).join(' ');
    $('save').disabled = !V.unsaved;
    $('discard').hidden = !V.unsaved;
    showConflict($('conflict'), V.conflict, { api, say, done: load });
    $('list').innerHTML = [...V.versions].reverse().map((v) => {
      const here = v.number === V.current;
      const twin = [...V.versions].find((o) => o.hash === v.hash && o.number < v.number);
      const name = [v.isOriginal ? T('versions-original') : '', v.name || '', twin ? T('versions-same-as', { number: twin.number }) : ''].filter(Boolean).join(' · ');
      const when = v.savedAt ? new Date(v.savedAt).toLocaleString() : '';
      const action = here ? `<span class="off">${esc(T('versions-here'))}</span>` : `<button type="button" data-switch="${v.number}">${esc(T('versions-switch'))}</button>`;
      return `<tr class="${here ? 'here' : ''}"><td><b>v${esc(v.number)}</b></td><td>${esc(name)}</td><td><code title="${esc(v.hash)}">${esc(short(v.hash))}</code></td><td>${esc(when)}</td><td>${action}</td></tr>`;
    }).join('');
  }
  async function load() { V = await api('GET', '/api/versions'); render(); }

  $('save-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const r = await api('POST', '/api/admin/save', { name: $('version-name').value });
      $('version-name').value = '';
      await load();
      say(T('versions-saved', { number: V.current, hash: short(V.hash) }) + (r.model?.error ? ` ${r.model.error}` : ''));
    } catch (err) { say(err.message, true); }
  });
  $('discard').addEventListener('click', async () => {
    try { const r = await api('POST', '/api/admin/discard'); await load(); say(r.message); } catch (err) { say(err.message, true); }
  });
  $('reset').addEventListener('click', async () => {
    if (!window.confirm(T('versions-reset-confirm'))) return;
    try { const r = await api('POST', '/api/versions/reset'); V = r; render(); say(r.message); } catch (err) { say(err.message, true); }
  });
  $('list').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-switch]');
    if (!b) return;
    b.disabled = true;
    try { const r = await api('POST', `/api/versions/${b.dataset.switch}/switch`); V = r; render(); say(r.message); } catch (err) { say(err.message, true); b.disabled = false; }
  });

  (async () => {
    const live = await api('GET', '/api/rows');
    texts = Object.fromEntries(live.PageTexts.map((x) => [x.PageTextId, x.Text]));
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    document.title = T('versions-title');
    steps($('steps'), texts, 0);
    window.RulebookAdmin.nameKinds(T, texts);
    await load();
  })().catch((e) => { console.error(e); say(e.message, true); });
})();
