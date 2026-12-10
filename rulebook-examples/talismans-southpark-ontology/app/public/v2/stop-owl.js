// The left side of the stop OWL and SHACL (stop-owl.html). The Turtle is the server's (GET /api/owl/ontology.ttl:
// the live rows through the platform's one writer); Apply the text hands it back the way an uploaded file is
// handed back (POST /api/owl/import: the platform's one reader), so nothing about OWL is decided here. The SHACL
// is what the build writes from the town's model (GET /api/sdlaf/shapes.ttl) and is only read.
(function () {
  const $ = (id) => document.getElementById(id);
  let fromServer = '';                 // the Turtle as last read
  let tab = 'owl';
  const owl = window.CodeView.edit($('owl-text'), 'turtle'), shacl = window.CodeView.read($('shacl-text'), 'turtle');
  // Whoever the town's graph picked: the line of the text that is about them.
  window.erbReveal = ({ id, label }) => (tab === 'owl' ? owl : shacl).reveal(id ? [id, label] : null);
  const edited = () => $('owl-text').value !== fromServer;
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: 'ontology',
    onEngine: () => load(), reload: () => load(),
    quiet: () => edited(),             // a text being edited is never replaced under the reader
  });
  async function read(url) {
    const res = await fetch(url, { headers: { 'X-ERB-Backend': H.engine() } });
    const text = await res.text();
    if (res.ok) return text;
    let said = text;
    try { said = JSON.parse(text).error || text; } catch { /* the server's own words, as text */ }
    throw new Error(said || `${url} answered ${res.status}`);
  }
  const lines = (text) => text.replace(/\n+$/, '').split('\n').length;
  function mark() {
    $('owl-text').classList.toggle('edited', edited());
    $('apply').disabled = $('undo').disabled = !edited();
    const shown = tab === 'owl' ? $('owl-text').value : shacl.text();
    $('lines').textContent = shown ? H.T('stop-owl-lines', { count: lines(shown) }) : '';
  }
  async function load() {
    if (!edited()) { fromServer = await read('/api/owl/ontology.ttl?view=1'); owl.set(fromServer); }
    if (tab === 'shacl') shacl.set(await read('/api/sdlaf/shapes.ttl'));
    mark();
  }
  const act = async (fn) => { try { await fn(); } catch (e) { console.error(e); H.say(e.message, true); } };
  $('tabs').addEventListener('click', (e) => act(async () => {
    const b = e.target.closest('[data-tab]');
    if (!b) return;
    tab = b.dataset.tab;
    for (const x of $('tabs').querySelectorAll('[data-tab]')) x.setAttribute('aria-pressed', String(x === b));
    $('tab-owl').hidden = tab !== 'owl';
    $('tab-shacl').hidden = tab !== 'shacl';
    await load();
  }));
  // Save (Ctrl or Command S, or the header's Save) takes in the text that is typed here and not applied yet; the next
  // Save goes on to the Versions page.
  window.erbSave = () => { if (!edited()) return false; $('apply').click(); return true; };
  $('owl-text').addEventListener('input', mark);
  $('undo').addEventListener('click', () => { owl.set(fromServer); mark(); });
  $('apply').addEventListener('click', () => act(async () => {
    const res = await fetch('/api/owl/import', { method: 'POST', headers: { 'content-type': 'text/turtle', 'X-ERB-Backend': H.engine() }, body: $('owl-text').value });
    const r = await res.json();
    if (!res.ok) throw new Error(r.error);
    fromServer = $('owl-text').value;  // taken: what the server now writes replaces it
    await load();
    await H.refresh();
    H.say(r.message);
  }));
  (async () => {
    await H.ready;
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = H.T(el.dataset.text);
    await load();
  })().catch((e) => { console.error(e); H.say(e.message, true); });
})();
