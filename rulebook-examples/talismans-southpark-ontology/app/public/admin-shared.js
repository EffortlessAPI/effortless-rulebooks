// What the pages share (her explainer and the page in app.js, the ontology form in admin.js, the
// concept form in concepts.js, the model in sdlaf.js, versions, a file, starting an editor): the one
// header every page wears, escaping, what each kind of control does, the list of unsaved changes,
// Compare the engines, and watching a server job.
window.RulebookAdmin = (function () {
  // The app has two sets of pages. /v2/ is the line of stops, where the app opens (app/public/v2/). /v1/ is the
  // previous app, the four tabs: the pages of this folder, which also answer at the addresses they always had (/,
  // /admin.html ...). A reader who came in under /v1/ stays there: every link this header draws to a page of the
  // previous app wears the prefix the page itself was opened with.
  const V1 = location.pathname.startsWith('/v1/') ? '/v1' : '';
  // The topmost window of THIS site. A copy of the site that runs one town is shown inside a page of another site (SAAS-PLAN.md): its pages must
  // never reach for window.top, which is that other site's page.
  const ROOT = (() => { let w = window; for (;;) { try { if (w.parent === w || w.parent.location.origin !== location.origin) return w; } catch { return w; } w = w.parent; } })();
  // A page shown inside a stop of the line (/v2/ puts it in a frame and adds ?frame=editor, or ?frame=graph
  // for the town's graph alone): it is the same page with the same header at work (its words, its engine, its
  // look at how things stand), but the header's own rows are not drawn there, since the stop's page has them.
  // What changes for a framed page is in framed.css; a link in it opens in the whole window.
  const FRAME = new URLSearchParams(location.search).get('frame');
  if (FRAME) {
    document.documentElement.classList.add('framed', `framed-${FRAME}`);
    document.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="/v2/framed.css"><base target="_top">');
  }
  // A grid inside a stop: what is done to a row (take it away; Add, on the new line) is at the END of the row, and
  // taking away is a bin. Anywhere else it leads the row, in words. lead: the cell's html; cells: the row's others.
  const rowOf = (lead, cells) => (FRAME ? cells + lead : lead + cells);
  // The first data column of a grid stays in view when the grid is scrolled sideways: the cells of the key (or, where the key
  // column is not shown, of the next one) carry these classes (style.css, framed.css).
  const pin = (i) => (i === 0 ? ' pin' : i === 1 ? ' pin-next' : '');
  // Where each grid was scrolled, and which table was open, kept in this browser (F5, another stop and back). A scroller names
  // itself with data-scroll-key; restoreScroll() puts each one back where it was left, and a scroll saves its place.
  const MEMORY = 'southpark.grids';
  const memory = () => { try { return JSON.parse(localStorage.getItem(MEMORY) || '{}'); } catch { return {}; } };
  const remember = (key, value) => { const m = memory(); m[key] = value; try { localStorage.setItem(MEMORY, JSON.stringify(m)); } catch { /* a private window: not kept */ } };
  const recall = (key) => memory()[key];
  const saving = new Map();
  document.addEventListener('scroll', (e) => {
    const el = e.target, key = el.dataset?.scrollKey;
    if (!key) return;
    if (el._restored && el.scrollLeft === el._restored.x && el.scrollTop === el._restored.y) { el._restored = null; return; }   // the scroll that restoring made is not a reader's
    clearTimeout(saving.get(el));
    saving.set(el, setTimeout(() => remember(key, { x: Math.round(el.scrollLeft), y: Math.round(el.scrollTop) }), 120));
  }, true);
  function restoreScroll(root = document) {
    for (const el of root.querySelectorAll('[data-scroll-key]')) {
      const at = recall(el.dataset.scrollKey) || { x: 0, y: 0 };
      el.scrollLeft = at.x; el.scrollTop = at.y;
      el._restored = { x: el.scrollLeft, y: el.scrollTop };
    }
  }
  const binCell = (key, words) => (FRAME
    ? `<td class="row-end"><button type="button" class="x bin" data-delete="${esc(key)}" title="${esc(words)}" aria-label="${esc(words)}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M6.8 7v4M9.2 7v4"/></svg></button></td>`
    : `<td><button type="button" class="x" data-delete="${esc(key)}">${esc(words)}</button></td>`);
  // An editor of tables inside a stop (the ontology form, the concept form) keeps its room for the rows: three small
  // switches lead its toolbar, kept in this browser. The list of tables beside the grid can be put away; what the
  // table is (the concept form's card) opens when asked; the key column shows when asked (and while a row is added).
  // Each switch is named by what it switches: the list's own label, the card's, and the key field's name.
  function compactEditor() {
    const tools = document.querySelector('.table-tools'), list = document.getElementById('tables'), about = document.getElementById('about');
    if (FRAME !== 'editor' || !tools || !list) return;
    const KEPT = 'southpark.editor';
    let kept = {};
    try { kept = JSON.parse(localStorage.getItem(KEPT) || '{}'); } catch { /* a private window: not kept */ }
    const box = document.createElement('span'), shows = [];
    box.className = 'editor-switches';
    const add = (cls, glyph, name, on) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'small'; b.textContent = glyph; b.dataset.switch = cls;
      const show = () => { document.documentElement.classList.toggle(cls, !!kept[cls]); b.setAttribute('aria-pressed', String(on ? !kept[cls] : !!kept[cls])); b.title = name(); b.setAttribute('aria-label', b.title); };
      b.addEventListener('click', () => { kept[cls] = !kept[cls]; try { localStorage.setItem(KEPT, JSON.stringify(kept)); } catch { /* not kept */ } show(); });
      shows.push(show);
      show();
      box.append(b);
    };
    add('hide-nav', '\u2630', () => list.getAttribute('aria-label') || '', true);
    if (about) add('show-about', '\u24D8', () => about.getAttribute('aria-label') || '');
    add('show-id', '#', () => document.querySelector('#grid thead th:not(.row-end)')?.firstChild?.textContent || '');
    tools.prepend(box);
    // The key field's name comes with the grid: the switches are named again whenever it is drawn.
    const grid = document.getElementById('grid');
    if (grid) new MutationObserver(() => shows.forEach((show) => show())).observe(grid, { childList: true });
    // What the table is, in words: on its name's hover, not a paragraph over the grid.
    const name = document.getElementById('table-name'), said = document.getElementById('table-description');
    if (name && said) new MutationObserver(() => { name.title = said.textContent; }).observe(said, { childList: true, characterData: true, subtree: true });
  }
  compactEditor();
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fillIn = (text, values) => (values ? text.replace(/\{(\w+)\}/g, (_, k) => values[k]) : text);
  // The ERB* tables and __meta__ are the rulebook's bookkeeping, not the town: every list of tables keeps them apart.
  const isMeta = (name) => name.startsWith('ERB') || name.startsWith('__');

  // The rulebook file's version. With unsaved changes the page is no longer that version, and the label says so.
  function showVersion(el, T, version, unsaved) {
    el.textContent = T(unsaved ? 'version-label-unsaved' : 'version-label', { number: version });
    el.title = T('version-hint', { number: version });
    el.classList.toggle('dirty', unsaved > 0);
  }

  // The tabs. Two faces of one coin, her explainer (1) and the town as a rulebook (4), with Flip between them;
  // then, down the line, the same facts in the concept form (3), the ontology form (2) and the OWL and SHACL the
  // build writes (5). Each acts on one form of the rulebook (her page is computed from the ontology). current 0:
  // a page that is no tab (versions, a file, starting an editor); related is then the tab it belongs to, drawn
  // with a thin line. changed: the tabs whose rows changed since this reader last looked at them (a dot).
  const TABS = { 1: { href: `${V1}/index.html`, form: 'ontology' }, 2: { href: `${V1}/admin.html`, form: 'ontology' }, 3: { href: `${V1}/concepts.html`, form: 'concept' },
    4: { href: `${V1}/sdlaf.html`, form: 'sdlaf' }, 5: { href: `${V1}/owl.html`, form: 'sdlaf' } };
  const COIN = [1, 4];
  const DOWN_THE_LINE = [3, 2, 5];
  const ALL_TABS = [...COIN, ...DOWN_THE_LINE];
  const FORM_TAB = { ontology: 2, concept: 3, sdlaf: 4 };
  function steps(el, texts, current, related = 0, changed = new Set()) {
    const S = (key) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`); return texts[key]; };
    const item = (n) => {
      const dot = changed.has(n) ? `<i class="changed" title="${esc(S('step-changed'))}" aria-label="${esc(S('step-changed'))}"></i>` : '';
      const words = `<b><span class="long">${esc(S(`step-${n}`))}</span><span class="short">${esc(S(`step-${n}-short`))}</span></b>${dot}`;
      return n === current
        ? `<span class="step here t${n}" aria-current="page" title="${esc(S(`step-${n}-hint`))}">${words}</span>`
        : `<a class="step t${n}${n === related ? ' related' : ''}" href="${TABS[n].href}" data-step="${n}" title="${esc(S(`step-${n}-hint`))}">${words}</a>`;
    };
    // Flip: from either face to the other; on any other page, to the face this page is nearest.
    const other = current === 1 ? 4 : 1;
    const flip = `<a class="flip" id="flip" href="${TABS[other].href}" data-step="${other}" title="${esc(S('flip-hint'))}"><span class="coin" aria-hidden="true"></span><span class="long">${esc(S('flip'))}</span></a>`;
    el.setAttribute('aria-label', S('step-label'));
    el.innerHTML = `<span class="coin-group">${item(COIN[0])}${flip}${item(COIN[1])}</span>` +
      `<span class="down-the-line"><span class="steps-label">${esc(S('step-down-label'))}</span>${DOWN_THE_LINE.map(item).join('')}</span>`;
  }

  // The line of stops (the rulebook's Stops rows, in order): where the app opens. here: the stop this page shows.
  // Each stop's hover is its whole name and then what it shows: when the band narrows a stop is only its number.
  // The chat button ends the row; it is kept from one drawing to the next (the conversation is a frame in it).
  function line(el, texts, stops, here) {
    const S = (key) => { if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`); return texts[key]; };
    // The line's looks are /v2/stops.css. The stop page links it; a page that is no stop (the versions, a file, starting an
    // editor) wears the line too and links only the shared sheet, so whoever draws the line brings its looks with it.
    if (!document.querySelector('link[href="/v2/stops.css"]')) {
      const sheet = document.createElement('link'); sheet.rel = 'stylesheet'; sheet.href = '/v2/stops.css'; document.head.appendChild(sheet);
    }
    el.classList.add('line');
    el.setAttribute('aria-label', S('line-label'));
    let list = el.querySelector('.line-stops');
    if (!list) { list = document.createElement('span'); list.className = 'line-stops'; el.prepend(list); }
    list.innerHTML = stops.map((s) => {
      const words = `<b><span class="n">${esc(s.Number)}</span> <span class="long">${esc(s.ChipLabel)}</span></b>`;
      const hover = esc(`${s.Label}: ${s.Shows}`);
      return s.StopId === here
        ? `<span class="step here" aria-current="page" data-stop="${esc(s.StopId)}" title="${hover}">${words}</span>`
        : `<a class="step" href="/v2/?stop=${encodeURIComponent(s.StopId)}" data-stop="${esc(s.StopId)}" title="${hover}" aria-label="${esc(s.Label)}">${words}</a>`;
    }).join('');
    if (!FRAME && !el.querySelector('.chat-wrap')) chatButton(el, S);
  }

  // The conversation that changes the town: a button at the right end of the line and, under it, a small panel holding the
  // chat page (/v2/stop-discuss.html, in a frame). The panel goes as soon as anything else is clicked (a click in another
  // frame is the window losing its focus), and comes back as it was: the page stays loaded, hidden, and keeps its words.
  function chatButton(el, S) {
    const wrap = document.createElement('span');
    wrap.className = 'chat-wrap';
    wrap.innerHTML = `<button type="button" class="chat-open" aria-haspopup="dialog" aria-expanded="false" title="${esc(S('chat-hint'))}" aria-label="${esc(S('chat-open'))}">` +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 3h12v8H7l-3 3v-3H2z"/></svg>' +
      `<span class="long">${esc(S('chat-open'))}</span></button><div class="chat-pop" role="dialog" aria-label="${esc(S('chat-open'))}" hidden></div>`;
    el.append(wrap);
    const button = wrap.querySelector('button'), pop = wrap.querySelector('.chat-pop');
    let frame = null;
    const open = (on) => {
      if (on && !frame) {
        frame = document.createElement('iframe');
        frame.title = S('chat-open');
        frame.src = '/v2/stop-discuss.html?frame=editor';
        pop.append(frame);
      }
      pop.hidden = !on;
      button.setAttribute('aria-expanded', String(on));
      wrap.classList.toggle('open', on);
      if (on) frame.contentWindow?.postMessage({ type: 'erb-focus' }, location.origin);
    };
    button.addEventListener('click', () => open(pop.hidden));
    document.addEventListener('pointerdown', (e) => { if (!pop.hidden && !wrap.contains(e.target)) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) { open(false); button.focus(); } });
    // Focus moved into another frame (the graph, a stop's editor): that is a click away from the panel.
    window.addEventListener('blur', () => setTimeout(() => { if (!pop.hidden && document.activeElement !== frame) open(false); }, 0));
    window.addEventListener('message', (e) => {
      if (e.origin === location.origin && e.data?.type === 'erb-pointer' && !pop.hidden && (!frame || e.source !== frame.contentWindow)) open(false);
      if (e.origin !== location.origin || !frame || e.source !== frame.contentWindow) return;
      if (e.data?.type === 'erb-chat-close') { open(false); button.focus(); }
      if (e.data?.type === 'erb-chat-busy') wrap.classList.toggle('working', !!e.data.busy);
    });
  }

  // Inside a stop: whoever the town's graph picked is found on this page, brought into view and marked ({ id, label };
  // no id: the mark goes). A page that shows text has its own way (window.erbReveal); any other page is searched for
  // the first thing that names them: a node of a graph, a card, a cell, a box holding that value.
  function reveal({ id, label }) {
    for (const el of document.querySelectorAll('.erb-found')) el.classList.remove('erb-found');
    if (!id) return null;
    const names = new Set([String(id), String(label ?? id)]);
    const seen = (el) => el.getClientRects().length > 0 && !el.closest('#app-header, [hidden]');
    const says = (el) => (el.matches('input, select, textarea') ? el.value : el.childElementCount ? null : el.textContent.trim());
    const all = [...document.querySelectorAll('body *:not(script):not(style):not(option)')].filter(seen);
    const found = all.find((el) => el.dataset && (el.dataset.node === String(id) || el.dataset.id === String(id)))
      || all.find((el) => names.has(says(el)))
      || all.find((el) => (says(el) || '').startsWith(`${id}|`));
    if (!found) return null;
    const whole = found.closest('g.node, tr, li, .person') || found;
    whole.classList.add('erb-found');
    whole.scrollIntoView({ block: 'center', inline: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return whole;
  }

  // Each control says what kind it is (data-kind: page, newtab, download, upload); the
  // stylesheet draws the kind's mark and this gives it the kind's words on hover.
  function nameKinds(T, texts, root = document) {
    for (const el of root.querySelectorAll('[data-kind]')) if (texts[`kind-${el.dataset.kind}`] != null) el.title = T(`kind-${el.dataset.kind}`);
  }

  // A form's rulebook editor (the generated editor, in a container of its own) is always a
  // link: straight to the editor when it is running, otherwise to the page of this app that
  // starts it and goes there when it answers.
  // A running editor is linked to directly, except one that follows the town: that is made level when it is opened, which its page does.
  const editorHref = (editor) => (editor.state === 'running' && !editor.follows ? editor.url : `/editor.html?form=${encodeURIComponent(editor.form)}`);
  const editorNote = (editor, T) => (editor.state === 'running' ? '' : T('editor-starts'));

  // A conflict: the rulebook file changed on disk and was not taken in by itself (the server's
  // conflict(), in every state a page loads). The reader chooses which version to keep, this app's
  // or the file's, and the server does it. The words are the server's, so every page says the same.
  //   box: the header's #conflict; conflict: the state's conflict (null: none); done(): load the page again.
  function showConflict(box, conflict, { api, done, say }) {
    box.hidden = !conflict;
    box.innerHTML = conflict ? `<p>${esc(conflict.message)}</p><div class="conflict-choices">` +
      `<button type="button" data-keep="mine">${esc(conflict.keepMine)}</button>` +
      `<button type="button" data-keep="file">${esc(conflict.keepFile)}</button></div>` : '';
    box.onclick = async (e) => {
      const b = e.target.closest('[data-keep]');
      if (!b) return;
      const buttons = [...box.querySelectorAll('button')];
      for (const x of buttons) x.disabled = true;
      try {
        const r = await api('POST', '/api/town-admin/conflict', { keep: b.dataset.keep });
        await done();
        say(r.message);
      } catch (err) {
        say(err.message, true);
        for (const x of buttons) x.disabled = false;
      }
    };
  }

  // A form's tools: what each tool adds, and its link. 'editor' is the form's rulebook
  // editor; a page of this app opens here, anything else (a generated page, a file) opens beside it.
  function toolList(tools, { T, editor }) {
    return tools.map((t) => {
      let link = '';
      if (t.href === 'editor') {
        link = `<a href="${esc(editorHref(editor))}" target="_blank" rel="noopener" data-kind="newtab">${esc(t.link_text)}</a><span class="off">${esc(editorNote(editor, T))}</span>`;
      } else if (t.href) {
        link = /^\/(admin|concepts|sdlaf|file)\.html/.test(t.href) ? `<a href="${esc(V1 + t.href)}" data-kind="page">${esc(t.link_text)}</a>`
                                                           : `<a href="${esc(t.href)}" target="_blank" rel="noopener" data-kind="newtab">${esc(t.link_text)}</a>`;
      }
      return `<li data-tool="${esc(t.rulebook_tool_id)}"><b>${esc(t.label)}</b><span>${esc(t.adds)}</span>${link}</li>`;
    }).join('');
  }

  // Ask HermiT: the ontology as OWL, read by a description-logic reasoner, and its conclusions held against
  // this page's. The server says it in the rulebook's words; here it is only shown.
  async function askReasoner({ api, T, box }) {
    box.className = 'conformance';
    box.textContent = T('owl-check-running');
    try {
      const r = await api('POST', '/api/owl/check');
      const good = r.ran && r.agree;
      box.className = 'conformance' + (good ? '' : ' differ');
      box.innerHTML = `<button type="button" class="x close" data-close-conformance aria-label="${esc(T('bar-close'))}">×</button>` + esc(r.message) +
        (r.ran ? `<div class="muted">${esc(r.reasoner)}</div>` : '');
    } catch (e) {
      box.className = 'conformance differ';
      box.textContent = e.message;
    }
  }

  // Compare the engines on the current facts, and say in the conformance box how they agree.
  // url: the form's own comparison (the model compares its own engines).
  async function compareEngines({ api, T, box, show = 12, url = '/api/conformance' }) {
    box.className = 'conformance';
    box.textContent = T('conformance-running');
    try {
      const r = await api('POST', url);
      const agree = r.differingCount === 0 && r.missingRowCount === 0;
      box.className = 'conformance' + (agree ? '' : ' differ');
      box.innerHTML = `<button type="button" class="x close" data-close-conformance aria-label="${esc(T('bar-close'))}">×</button>` +
        esc(agree ? T('conformance-agree', { engines: r.engines.length, cells: r.cells })
                  : T('conformance-differ', { count: r.differingCount + r.missingRowCount, cells: r.cells })) +
        `<div class="muted">${esc(r.engines.map((e) => `${e.label} ${e.ms} ms`).join(' · '))}</div>` +
        (r.skipped.length ? `<div class="muted">${r.skipped.map((s) => esc(T('engine-unavailable', { engine: s.label, reason: s.reason }))).join('<br>')}</div>` : '') +
        (agree ? '' : '<ul>' + r.differing.slice(0, show).map((d) =>
          `<li>${esc(d.table)}.${esc(d.field)} of ${esc(d.key)}: ${Object.entries(d.values).map(([k, v]) => `${esc(k)} = ${esc(JSON.stringify(v))}`).join(', ')}</li>`).join('') + '</ul>');
    } catch (e) {
      box.className = 'conformance differ';
      box.textContent = e.message;
    }
  }

  // The unsaved changes as list items: what differs from the rulebook file, a few per table. The rows the reader changed
  // are listed; the candidates the rules read, which the app added or took away to match (a table's derived keys), are one
  // line at the end: listed, a sibling property read "Statements + Marvin|isSiblingOf|SouthParkElementary" (2026-12-11).
  function changeLines(changes, T) {
    const lines = [];
    let derived = 0;
    for (const [name, c] of Object.entries(changes.tables)) {
      const skip = new Set(c.derived ?? []);
      derived += skip.size;
      const added = c.added.filter((k) => !skip.has(k)), removed = c.removed.filter((k) => !skip.has(k)), changed = c.changed.filter((ch) => !skip.has(ch.key));
      for (const k of added.slice(0, 15)) lines.push(`<li><b>${esc(name)}</b> + ${esc(k)}</li>`);
      if (added.length > 15) lines.push(`<li><b>${esc(name)}</b> + ${added.length - 15} more rows</li>`);
      for (const k of removed.slice(0, 15)) lines.push(`<li><b>${esc(name)}</b> − ${esc(k)}</li>`);
      if (removed.length > 15) lines.push(`<li><b>${esc(name)}</b> − ${removed.length - 15} more rows</li>`);
      for (const ch of changed.slice(0, 30)) {
        lines.push(`<li><b>${esc(name)}</b> ${esc(ch.key)}: ${Object.entries(ch.fields).map(([f, [a, b]]) => `${esc(f)} ${esc(JSON.stringify(a))} → ${esc(JSON.stringify(b))}`).join(', ')}</li>`);
      }
      if (changed.length > 30) lines.push(`<li><b>${esc(name)}</b> ${changed.length - 30} more changed rows</li>`);
    }
    if (derived && T) lines.push(`<li class="derived">${esc(T('bar-save-list-derived', { count: derived }))}</li>`);
    return lines;
  }

  // The long actions run on the server as jobs: the page starts one, then polls it, so it
  // stays usable meanwhile. The job's button shows how long it has been running.
  // kinds: { <kind>: { control, text, label, running, render?(job), started?(), done(job), failed(job) } }
  function jobs({ api, say, T, $, kinds }) {
    function render(kind, job) {
      const j = kinds[kind];
      $(j.control).disabled = job.running;
      $(j.text).closest('.buttonish')?.classList.toggle('off', job.running);
      $(j.text).textContent = job.running ? T(j.running, { seconds: job.seconds }) : T(j.label);
      if (j.render) j.render(job);
    }
    // announce: this page started (or saw running) the job, so it reports how it ended.
    async function watch(kind, announce) {
      const job = await api('GET', `/api/town-admin/jobs/${kind}`);
      render(kind, job);
      if (job.running) { setTimeout(() => watch(kind, true).catch((e) => say(e.message, true)), 1000); return; }
      if (announce && job.finishedAt) job.ok ? await kinds[kind].done(job) : say(kinds[kind].failed(job), true);
    }
    // asked: the job's kind, with anything the request adds after it (?name=data.json says what an upload is).
    async function start(asked, body) {
      const kind = asked.split('?')[0];
      say('');
      try {
        await api('POST', `/api/town-admin/jobs/${asked}`, null, body);
        if (kinds[kind].started) kinds[kind].started();
        await watch(kind, true);
      } catch (e) { console.error(e); say(e.message, true); }
    }
    return { watch, start };
  }

  // ---------------------------------------------------------------- the header every page wears
  // One header on every page. Row 1: the four tabs, then the picture of her page (beside tabs 2-4),
  // the version, Save with what is unsaved, and More (the form's Excel, its rulebook editor, its
  // documentation, explainer and file, the versions). Row 2: which engine computes, and Compare.
  // Under them, one tray for what there is to say. Save keeps every form's rows at once, as the next
  // version in the app's database (no file is written), so one Save serves every tab; More is each form's own.
  //
  // The header asks the server how things stand every few seconds (a rulebook editor's Save,
  // another tab's edit) and has the page load what it shows again when that changed.
  //   el: the page's #app-header. step: 1-5, or 0 for a page that is no tab.
  //   form: 'ontology' | 'concept' | 'sdlaf': whose engines, Excel, editor and tools.
  //   engine: an engine named for this visit. onEngine(id): the page computes on it; if it throws,
  //   the header goes back to the engine before. reload(): the page loads what it shows again.
  //   quiet(): true while the page must not be reloaded under the reader (a drag, an open dialog).
  // Returns { ready, engine(), defaultId(), T, say, refresh(), timing(ms) }; ready resolves once
  // the words, the engines and the state have come.
  // Each form's jobs: Excel out and in, LinkML out and in.
  const FORM_JOBS = Object.fromEntries(Object.entries({ ontology: '', concept: 'concept-', sdlaf: 'model-' })
    .map(([form, jobs]) => [form, ['export', 'import', 'linkml-export', 'linkml-import'].map((job) => jobs + job)]));
  const FORM_NAME = { ontology: 'form-switch-ontology', concept: 'form-switch-concepts', sdlaf: 'form-switch-sdlaf' };
  // What this reader last saw on each tab (the rows' revision and the file's version), for the
  // session: a tab whose rows changed since is marked.
  const SEEN = 'southpark.seen';
  const readSeen = () => { try { return JSON.parse(sessionStorage.getItem(SEEN) || '{}'); } catch { return {}; } };
  const writeSeen = (seen) => { try { sessionStorage.setItem(SEEN, JSON.stringify(seen)); } catch { /* a private window: no dots */ } };
  const PEEK = 'southpark.peek';
  const AT = 'southpark.at';
  // The header is one Effortless band on every page of both apps: the mark and the app's name, the engine, the
  // version with Save, and More; under them the app's own way round (the line of stops, or the four tabs). The two
  // apps wear it in two colours (data-app). More is the same in both: its first two cards are the two apps, each a
  // link to the other, and Start blank is there.
  // stops: the page is one of the line of stops: the band's second row is the line, with `stop` the one shown,
  // in place of the tabs of the previous app, and the picture has no button (the town's graph is on the page).
  const MARK = '<svg class="brand-mark" viewBox="0 0 28 28" aria-hidden="true"><rect x="1" y="1" width="26" height="26" rx="7" fill="currentColor"/><path d="M9 8h11M9 14h8M9 20h11" stroke="var(--band)" stroke-width="3" stroke-linecap="round"/></svg>';
  // The two apps, as small pictures: a line of stops over two panes, and a coin with the forms down the line.
  const PICTURE = {
    v2: '<svg viewBox="0 0 96 54" aria-hidden="true"><path d="M8 9h80" stroke="currentColor" stroke-width="1.5"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<circle cx="${8 + i * 8.9}" cy="9" r="3.2" fill="${i === 2 ? 'currentColor' : 'var(--panel)'}" stroke="currentColor" stroke-width="1.5"/>`).join('') +
      '<rect x="4" y="19" width="54" height="31" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 27h30M10 33h40M10 39h22" stroke="currentColor" stroke-width="1.5" opacity=".55"/>' +
      '<rect x="62" y="19" width="30" height="31" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M77 27v8M77 35l-7 8M77 35l7 8" stroke="currentColor" stroke-width="1.3"/><circle cx="77" cy="26" r="3" fill="currentColor"/><circle cx="77" cy="35" r="3" fill="currentColor"/><circle cx="70" cy="44" r="3" fill="currentColor"/><circle cx="84" cy="44" r="3" fill="currentColor"/></svg>',
    v1: '<svg viewBox="0 0 96 54" aria-hidden="true"><rect x="4" y="4" width="34" height="11" rx="5.5" fill="currentColor"/><circle cx="46" cy="9.5" r="5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M46 4.5a5 5 0 0 1 0 10z" fill="currentColor"/><rect x="54" y="4" width="38" height="11" rx="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<rect x="4" y="21" width="88" height="29" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="24" cy="31" r="4" fill="currentColor"/><circle cx="48" cy="40" r="4" fill="currentColor"/><circle cx="72" cy="31" r="4" fill="currentColor"/><path d="M27 33l18 6M52 39l17-7" stroke="currentColor" stroke-width="1.3"/></svg>',
  };
  function header({ el, step, form = 'ontology', engine: asked = null, onEngine = async () => {}, reload = async () => {}, quiet = () => false, stops = null, stop = null }) {
    const $ = (id) => document.getElementById(id);
    let texts = {}, engines = [], defaultId = null, engineId = asked, copy = null, savedVersion = null, state = null, shown = '', told = 0, saving = false;
    const from = Number(new URLSearchParams(location.search).get('from'));
    const related = step ? 0 : (TABS[from] ? from : FORM_TAB[form]);
    const withFrom = (href) => (/^\/(file|editor|versions)\.html/.test(href) ? `${V1}${href}${href.includes('?') ? '&' : '?'}from=${step || related}` : href);
    const T = (key, values) => {
      if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
      return fillIn(texts[key], values);
    };
    async function api(method, url, body, raw) {
      const headers = raw ? {} : { 'content-type': 'application/json' };
      if (engineId) headers['X-ERB-Backend'] = engineId;
      const res = await fetch(url, { method, headers, body: raw || (body ? JSON.stringify(body) : undefined) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
      return json;
    }

    // The frame, at once, so the page's own script finds every id; the words follow with the state.
    el.className = 'app-header';
    el.dataset.step = String(step);
    el.dataset.form = form;
    // Which of the two apps this page is in. A stop is the line of stops; a tab, or any page under /v1/, is the
    // previous app. A page that is neither (the versions, a file, starting an editor) belongs to the app the reader
    // came from, remembered for this browser tab; with nothing remembered it is the line of stops, where the app opens.
    const lone = !stops && !step;
    let at = null;
    try { at = JSON.parse(sessionStorage.getItem(AT) || 'null'); } catch { /* a private window: nothing remembered */ }
    const app = stops ? 'v2' : step || V1 ? 'v1' : (at?.app === 'v1' ? 'v1' : 'v2');
    if (!lone && !FRAME) { try { sessionStorage.setItem(AT, JSON.stringify({ app, stop })); } catch { /* not kept */ } }
    el.dataset.app = app;
    el.setAttribute('role', 'banner');
    const card = (which, href) => `<a class="app-card" data-app="${which}" href="${href}"${which === app ? ' aria-current="page"' : ' data-kind="page"'}>${PICTURE[which]}
                  <b data-h="brand-${which}"></b><span data-h="app-${which}-text"></span><i data-h="${which === app ? 'app-here' : 'app-open'}"></i></a>`;
    el.innerHTML = `<div class="band"><div class="hdr-in">
        <a class="brand" id="brand" href="${app === 'v2' ? '/v2/towns.html' : `${V1}/index.html`}">${MARK}<span class="brand-name" data-h="brand"></span><span class="brand-app" id="brand-app"></span></a>${app === 'v2' ? '' : `
        <a class="to-v2" id="to-v2" href="/v2/" data-kind="page"></a>`}
        <div class="hdr-actions">
          ${step > 1 ? '<button type="button" id="peek" class="peek-button" aria-pressed="false" aria-controls="peek-panel"><span class="peek-icon" aria-hidden="true"></span><span class="long" data-h="peek-button"></span></button>' : ''}
          <span class="undoredo" id="undoredo">
            <button type="button" id="undo" class="small icon" disabled><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M6 3L2.5 6.5 6 10M3 6.5h6.5a3.5 3.5 0 0 1 0 7H7"/></svg></button>
            <button type="button" id="redo" class="small icon" disabled><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M10 3l3.5 3.5L10 10M13 6.5H6.5a3.5 3.5 0 0 0 0 7H9"/></svg></button>
          </span>
          <span id="unsaved" class="savegroup">
            <a class="version" id="version" href="${app === 'v2' ? '/v2/towns.html' : withFrom('/versions.html')}" data-kind="page"></a>
            <span class="save-wrap">
              <button type="button" class="primary" id="save"><span id="save-label"></span></button>
              <button type="button" class="primary caret" id="save-caret" aria-expanded="false" aria-controls="save-pop"><span class="caret-mark" aria-hidden="true"></span><span id="save-badge" class="badge" hidden></span></button>
              <div class="pop-body save-pop" id="save-pop" hidden>
                <h3 data-h="admin-changes-heading"></h3>
                <p id="nothing-unsaved" class="hint" data-h="bar-nothing-unsaved"></p>
                <ul id="change-list"></ul>
                <p id="model-rows" class="hint"></p>
                <label class="pop-field" id="save-name-field"><span data-h="versions-col-name"></span>
                  <input type="text" id="save-name" required autocomplete="off"></label>
                <p id="save-twin" class="hint" hidden></p>
                <div class="pop-actions"><button type="button" class="primary" id="save-now" disabled></button>
                  <button type="button" class="danger" id="discard" data-h="admin-discard"></button>
                  <a href="${withFrom('/versions.html')}" data-kind="page" data-h="bar-versions-link"></a></div>
              </div>
            </span>
          </span>
          <details class="pop" id="more-menu" data-app="${app}"><summary data-h="bar-more"></summary>
            <div class="pop-body wide">
              <section class="apps" id="apps">
                <h3 data-h="apps-heading"></h3>
                <div class="app-cards">${card('v2', '/v2/')}${card('v1', '/v1/')}</div>
              </section>
              <section class="more-engine" id="more-engine">
                <h3 data-h="towns-engine-now"></h3>
                <div class="bar-settings" id="bar">
                  <span id="engines" class="engine-choices switch"></span>
                  <button type="button" id="compare" class="small" data-h="bar-compare"></button>${form === 'sdlaf' ? '' : `
                  <button type="button" id="ask-reasoner" class="small" data-h="bar-reasoner"></button>`}
                </div>
                <p class="hint" data-h="settings-engine-hint"></p>
              </section>
              <p class="more-blank"><button type="button" id="blank" data-h="bar-blank"></button><span data-h="bar-blank-hint"></span></p>
              <h3 id="more-heading"></h3>
              <section class="more-quick" id="excel-menu">
                <div class="pop-actions">
                  <button type="button" id="export" data-kind="download"></button>
                  <label class="buttonish" id="import-label" data-kind="upload"><span id="import-text"></span><input type="file" id="import" accept=".xlsx" hidden></label>
                  <a class="link" id="editor" target="_blank" rel="noopener" data-kind="newtab" data-h="bar-editor"></a>
                </div>${form === 'sdlaf' ? '' : `
                <div class="pop-actions" id="owl-menu">
                  <button type="button" id="owl-download" data-kind="download" data-h="owl-download"></button>
                  <label class="buttonish" id="owl-import-label" data-kind="upload"><span data-h="owl-import"></span><input type="file" id="owl-import" accept=".ttl,.owl,.n3,text/turtle" hidden></label>
                </div>`}
                <div class="pop-actions" id="linkml-menu">
                  <button type="button" id="linkml-schema" data-kind="download"></button>
                  <button type="button" id="linkml-data" data-kind="download"></button>
                  <label class="buttonish" id="linkml-import-label" data-kind="upload"><span id="linkml-import-text"></span><input type="file" id="linkml-import" accept=".json,.yaml,.yml" hidden></label>
                </div>
              </section>
              <ul class="tool-list" id="tools"></ul>
              <div class="pop-actions" id="form-actions">${
                form === 'ontology' ? '<button type="button" id="rebuild" data-h="admin-rebuild"></button>'
                : form === 'concept' ? '<button type="button" id="load-file" data-h="concepts-load-file"></button>' : ''}
                ${app === 'v2' ? '<a href="/v2/towns.html" id="to-towns" data-kind="page" data-h="towns-link"></a>' : ''}
                <a href="${withFrom('/versions.html')}" data-kind="page" data-h="bar-versions-link"></a></div>
              <p class="kinds-key" aria-hidden="true"><span data-kind-key="page" data-h="kind-page"></span><span data-kind-key="newtab" data-h="kind-newtab"></span><span data-kind-key="download" data-h="kind-download"></span><span data-kind-key="upload" data-h="kind-upload"></span></p>
            </div>
          </details>
        </div>
        <nav class="steps" id="steps"></nav>
      </div></div>
      <div class="tray" id="tray">
        <div id="message" class="form-message" role="status" aria-live="polite"></div>
        <div id="conflict" class="conflict effortless-note" role="alert" hidden></div>
        <div id="conformance" role="status" aria-live="polite"></div>
        <p id="file-note" class="file-note" hidden><span id="file-note-text"></span> <button type="button" id="write-file" data-h="concepts-write-file"></button></p>
        <pre id="buildlog" hidden></pre>
      </div>`;
    // The page's own content starts below the header while it stays in view.
    new ResizeObserver(() => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`)).observe(el);

    // What there is to say: an error stays until the next action; anything else goes after a while.
    let fade = null;
    function say(message, bad) {
      const m = $('message');
      m.textContent = message || '';
      m.classList.toggle('bad', !!bad);
      clearTimeout(fade);
      if (message && !bad) fade = setTimeout(() => { if (m.textContent === message) m.textContent = ''; }, 12000);
    }

    // The switch names each engine in a word or two (PageTexts engine-short-<id>; its whole name and what it is are
    // its hover), and the engine that computed the page wears how long it took.
    let took = null;
    function renderEngines() {
      $('engines').innerHTML = engines.map((e) =>
        `<button type="button" data-engine="${esc(e.id)}" aria-pressed="${e.id === engineId}"${e.ok ? '' : ' disabled'} title="${esc(e.ok ? `${e.label}: ${e.description}` : T('engine-unavailable', { engine: e.label, reason: e.reason }))}">` +
        `${esc(texts[`engine-short-${e.id}`] ?? e.label)}${e.id === engineId && took != null ? ` <small class="ms">${esc(T('engine-timing', { ms: took }))}</small>` : ''}</button>`).join('');
    }

    // ---- the picture: her page, beside any other tab, redrawn whenever the rows change
    let peek = null;
    function peekOpen(open) {
      if (!$('peek')) return;
      $('peek').setAttribute('aria-pressed', String(open));
      try { localStorage.setItem(PEEK, open ? '1' : ''); } catch { /* not kept */ }
      if (!open) { if (peek) { peek.remove(); peek = null; } return; }
      if (peek) return;
      peek = document.createElement('aside');
      peek.id = 'peek-panel';
      peek.className = 'peek-panel';
      peek.setAttribute('aria-label', T('peek-button'));
      peek.innerHTML = `<div class="peek-head"><b id="peek-title"></b><span id="peek-redrawn" class="peek-redrawn"></span>
          <a href="${V1}/index.html" data-kind="page" data-h="peek-open-tab"></a><button type="button" class="x" id="peek-close" aria-label="${esc(T('bar-close'))}">×</button></div>
        <iframe id="peek-frame" title="${esc(T('peek-button'))}" src="/?embed=1&engine=${encodeURIComponent(peekEngine())}"></iframe>`;
      for (const x of peek.querySelectorAll('[data-h]')) x.textContent = T(x.dataset.h);
      nameKinds(T, texts, peek);
      document.body.append(peek);
      peek.querySelector('#peek-close').addEventListener('click', () => peekOpen(false));
      peekTitle();
    }
    // Her page is computed from the ontology; on the model's tab the engine of the same name.
    const peekEngine = () => engineId;
    function peekTitle() {
      if (!peek) return;
      const e = engines.find((x) => x.id === peekEngine());
      peek.querySelector('#peek-title').textContent = T('peek-title', { engine: e ? e.label : peekEngine() });
    }
    // Her page in the frame draws the rows again (no reload, so where you put the people stays).
    function peekRedraw() {
      if (!peek) return;
      const frame = peek.querySelector('#peek-frame');
      frame.contentWindow?.postMessage({ type: 'erb-peek', engine: peekEngine() }, location.origin);
      peekTitle();
    }
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || !peek || e.data?.type !== 'erb-peek-drawn') return;
      peek.querySelector('#peek-redrawn').textContent = T('peek-redrawn', { time: new Date().toLocaleTimeString() });
      peek.classList.remove('pulse');
      void peek.offsetWidth;
      peek.classList.add('pulse');
    });

    // How things stand: the count to save, the version, a conflict, the concept file.
    const mark = (s) => [s.news?.id ?? 0, s.revision, s.version, s.model.version, s.hubChangedOnDisk, s.file.changedOnDisk, s.file.why].join('|');
    const rowsMark = (s) => `${s.revision}|${s.version}`;
    function show(s) {
      const before = state && rowsMark(state);
      state = s;
      shown = mark(s);
      const total = s.unsavedTotal;
      const save = $('save'), next = s.pending?.number ?? s.version + 1, twin = s.pending?.twin;
      // The pill says which version Save makes and carries the count as a badge (10+ past ten).
      $('save-label').textContent = saving ? T('bar-saving') : s.conflict ? T('bar-conflict') : total ? T('versions-save-new', { number: next }) : T('bar-saved');
      $('save-badge').hidden = !total || saving || !!s.conflict;
      $('save-badge').textContent = total > 10 ? T('bar-badge-more') : String(total);
      $('save-caret').setAttribute('aria-label', total ? (total === 1 ? T('bar-save-one') : T('bar-save-count', { count: total })) : $('save-label').textContent);
      save.disabled = $('save-caret').disabled = saving || !total || !!s.conflict;
      if (save.disabled) saveOpen(false);
      $('unsaved').classList.toggle('dirty', total > 0);
      $('unsaved').classList.toggle('conflicted', !!s.conflict);
      $('discard').disabled = saving || (!total && !s.hubChangedOnDisk);
      $('nothing-unsaved').hidden = total > 0;
      $('change-list').innerHTML = changeLines(s.changes, T).join('');
      $('model-rows').textContent = s.model.changes ? T('bar-model-rows', { count: s.model.changes }) : '';
      // Naming the version: a version that says what an earlier one says needs no name (the same rule as the versions page).
      $('save-name-field').hidden = !!twin;
      $('save-twin').hidden = !twin;
      $('save-twin').textContent = twin ? T('versions-twin-pending', { number: twin }) : '';
      $('save-now').textContent = T('versions-save-new', { number: next });
      $('save-now').disabled = saving || !total || !!s.conflict || (!twin && !$('save-name').value.trim());
      // The version, short (the dashed edge says it has unsaved changes; hovering says so in words).
      $('version').innerHTML = `<span class="long">${esc(T('version-label', { number: s.version }))}</span><span class="short">${esc(T('version-label-short', { number: s.version }))}</span>`;
      $('version').title = T(total ? 'version-label-unsaved' : 'version-hint', { number: s.version });
      $('version').classList.toggle('dirty', total > 0);
      showConflict($('conflict'), s.conflict, { api, say, done: again });
      if (form === 'concept') {
        $('load-file').disabled = !s.file.exists;
        $('load-file').classList.toggle('primary', s.file.changedOnDisk);
        $('more-menu').classList.toggle('news', s.file.changedOnDisk);
        $('file-note').hidden = !s.file.changedOnDisk;
        $('file-note-text').textContent = s.file.changedOnDisk ? [T('concepts-file-changed', { file: s.file.file }), s.file.why].filter(Boolean).join(' ') : '';
      }
      // Each tab remembers the rows it last showed; a tab that has not seen these rows is marked.
      const now = rowsMark(s), seen = readSeen();
      for (const n of ALL_TABS) if (!(n in seen) || n === step) seen[n] = now;
      writeSeen(seen);
      if (app === 'v2') line($('steps'), texts, stops, stop);
      else steps($('steps'), texts, step, related, new Set(ALL_TABS.filter((n) => seen[n] !== now)));
      if (!before || before !== now) loadEdits();
      if (before && before !== now) peekRedraw();
      // Inside a stop, the stop's page hears that the rows moved on, and has the pages beside this one look at once.
      if (before && before !== now && FRAME) parent.postMessage({ type: 'erb-changed' }, location.origin);
    }
    async function refresh() { show(await api('GET', '/api/town-admin/changes')); }
    // The page and the bar, loaded again.
    async function again() { await reload(); await refresh(); }
    const act = async (fn) => {
      try { await fn(); } catch (e) { console.error(e); say(e.message, true); }
    };

    // ---- the controls
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-engine]');
      if (b && b.dataset.engine !== engineId) choose(b.dataset.engine);
      if (e.target.closest('[data-close-conformance]')) { $('conformance').className = ''; $('conformance').textContent = ''; }
      if (e.target.closest('#peek')) peekOpen(!peek);
    });
    // told: the app already runs on it (another page chose it); otherwise the app is told, so every page and the next visit follow.
    async function choose(id, { told = false } = {}) {
      const was = engineId;
      engineId = id;
      took = null;
      renderEngines();
      $('conformance').className = ''; $('conformance').textContent = '';
      say('');
      try { if (!told && !asked) await api('POST', '/api/engine', { id }); await onEngine(id); peekRedraw(); }
      catch (e) { console.error(e); engineId = was; renderEngines(); say(e.message, true); }
    }
    $('compare').addEventListener('click', () => compareEngines({ api, T, box: $('conformance'), show: 25, url: form === 'sdlaf' ? '/api/sdlaf/conformance' : '/api/conformance' }));
    // The ontology as OWL: a reasoner's reading of it beside this page's, the file itself, and a file taken in.
    if ($('ask-reasoner')) {
      $('ask-reasoner').addEventListener('click', () => askReasoner({ api, T, box: $('conformance') }));
      // Fetched, then saved: a link the browser follows saves a refusal (JSON) as a file of its own, "ontology.json".
      $('owl-download').addEventListener('click', () => act(async () => {
        $('more-menu').open = false;
        const res = await fetch(`/api/owl/ontology.ttl?backend=${encodeURIComponent(engineId)}`);
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `The download failed (${res.status})`);
        const name = /filename="([^"]+)"/.exec(res.headers.get('content-disposition') || '')?.[1] || 'ontology.ttl';
        const url = URL.createObjectURL(await res.blob());
        const a = document.createElement('a');
        a.href = url; a.download = name;
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      }));
      $('owl-import').addEventListener('change', (e) => act(async () => {
        const file = e.target.files[0];
        if (!file) return;
        const body = await file.text();
        e.target.value = '';
        $('more-menu').open = false;
        const res = await fetch('/api/owl/import', { method: 'POST', headers: { 'content-type': 'text/turtle', 'X-ERB-Backend': engineId }, body });
        const r = await res.json();
        if (!res.ok) throw new Error(r.error);
        await again();
        say(r.message);
      }));
    }
    // Save: what is typed into a text of this page that is not taken in yet is taken in first (the stop's Apply, which
    // is what Save means for a text); then the main part of the button goes to the Versions page, where the next version
    // is a row of its own to name (the page you were on is where you come back to). The little arrow on its right opens
    // the list of what is unsaved under the pill, with the name, Save, Discard and the link to the versions, and the
    // version is named and kept right there. Ctrl or Command S is the main part.
    const pages = () => [window, ...[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentWindow; } catch { return null; } })].filter(Boolean);
    const saveText = () => pages().some((w) => { try { return typeof w.erbSave === 'function' && w.erbSave() === true; } catch { return false; } });
    function saveOpen(open) {
      const pop = $('save-pop');
      if (pop.hidden === !open) return;
      pop.hidden = !open;
      $('save-caret').setAttribute('aria-expanded', String(open));
      if (!open) return;
      pop.classList.toggle('from-left', $('save').getBoundingClientRect().left + $('save').offsetWidth / 2 < window.innerWidth / 2);
      for (const o of el.querySelectorAll('details.pop[open]')) o.open = false;
      const name = $('save-name');
      (name.closest('[hidden]') ? $('save-now') : name).focus();
    }
    function goSave() {
      if (saveText()) return;
      if (!state?.unsavedTotal) return say(T('admin-nothing-to-save'));
      if (copy) return saveOpen(true);            // a copy has no page of versions: the version is named right here
      const here = ROOT.location;
      if (here.pathname === '/versions.html') { ROOT.document.getElementById('version-name')?.focus(); return; }
      ROOT.location.href = `${withFrom('/versions.html')}${withFrom('/versions.html').includes('?') ? '&' : '?'}save=1&return=${encodeURIComponent(here.pathname + here.search)}`;
    }
    $('save').addEventListener('click', goSave);
    $('save-caret').addEventListener('click', () => { if (!state?.unsavedTotal) return say(T('admin-nothing-to-save')); saveOpen($('save-pop').hidden); });
    $('save-name').addEventListener('input', () => { $('save-now').disabled = saving || !state?.unsavedTotal || !!state?.conflict || (!state?.pending?.twin && !$('save-name').value.trim()); });
    $('save-name').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !$('save-now').disabled) $('save-now').click(); });
    $('save-now').addEventListener('click', () => act(async () => {
      const twin = state?.pending?.twin, name = $('save-name');
      if (!twin && !name.value.trim()) { say(T('versions-name-required'), true); name.focus(); return; }
      saving = true; show(state);
      try {
        const r = await api('POST', '/api/town-admin/save', { name: twin ? '' : name.value });
        name.value = '';
        saving = false;
        saveOpen(false);
        await again();
        say(r.message);
      } finally { if (saving) { saving = false; show(state); } }
    }));
    // Undo and Redo: the change last made is taken back, or done again, as one (the server's RulebookEdits record).
    let edits = { undo: null, redo: null };
    const editWords = (d) => {
      if (!d) return '';
      const what = d.shown.map((e) => T(`edit-${e.op}`, { key: e.key, table: e.table, fields: e.fields.join(', ') })).join('; ');
      return !what ? T('edit-derived', { count: d.total }) : d.more ? T('edit-more', { what, count: d.more }) : what;
    };
    async function loadEdits() {
      try { edits = await api('GET', '/api/edits'); } catch (e) { console.error(e); return; }
      for (const way of ['undo', 'redo']) {
        const b = $(way), d = edits[way];
        b.disabled = !d || saving;
        b.title = d ? T(`${way}-hint`, { what: editWords(d) }) : T(`${way}-none`);
        b.setAttribute('aria-label', b.title);
      }
    }
    const stepEdit = (way) => act(async () => {
      if (!edits[way]) return;
      const r = await api('POST', `/api/edits/${way}`);
      await again();
      say(T(`${way}-done`, { what: editWords(r.what) }));
    });
    $('undo').addEventListener('click', () => stepEdit('undo'));
    $('redo').addEventListener('click', () => stepEdit('redo'));
    document.addEventListener('keydown', (e) => {
      if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === 's') { e.preventDefault(); goSave(); return; }
      // A text being typed in keeps its own undo.
      const t = e.target, typed = t.isContentEditable || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || (t.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'submit'].includes(t.type));
      if ((key === 'z' || key === 'y') && !typed) { e.preventDefault(); stepEdit(key === 'y' || e.shiftKey ? 'redo' : 'undo'); }
    });
    // Start blank: the rulebook's own "blank" button (a Scenarios row: every fact off, every rule off). Nothing is
    // removed and nothing is saved, so version 1 is one Discard away.
    $('blank').addEventListener('click', () => act(async () => {
      $('more-menu').open = false;
      await api('POST', '/api/scenarios/blank/run');
      await again();
      say(T('bar-blank-done'));
    }));
    $('discard').addEventListener('click', () => act(async () => {
      const r = await api('POST', '/api/town-admin/discard');
      saveOpen(false);
      await again();
      say(r.message);
    }));
    // A click in a frame of the page (another document) closes the list of what is unsaved too.
    window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-pointer') saveOpen(false); });
    // One menu open at a time; a click outside or Escape closes it (and the picture).
    document.addEventListener('click', (e) => {
      for (const d of el.querySelectorAll('details.pop[open]')) if (!d.contains(e.target)) d.open = false;
      if (!$('save-pop').hidden && !e.target.closest('.save-wrap')) saveOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = el.querySelectorAll('details.pop[open]'), saveWasOpen = !$('save-pop').hidden;
      for (const d of open) d.open = false;
      saveOpen(false);
      if (!open.length && !saveWasOpen && peek) peekOpen(false);
    });
    // A menu opens under its button, toward the middle of the page, so it never runs off the screen.
    for (const d of el.querySelectorAll('details.pop')) {
      d.addEventListener('toggle', () => {
        if (!d.open) return;
        for (const o of el.querySelectorAll('details.pop[open]')) if (o !== d) o.open = false;
        saveOpen(false);
        const body = d.querySelector('.pop-body');
        body.classList.toggle('from-left', d.getBoundingClientRect().left + d.offsetWidth / 2 < window.innerWidth / 2);
      });
    }

    // Excel and LinkML, both ways, for this form; and the form's own actions (rebuild, take the concept file in).
    const [exportKind, importKind, linkmlExportKind, linkmlImportKind] = FORM_JOBS[form];
    // LinkML out is one job with two files (the schema, the data): the button pressed is the one that shows the
    // job running and whose file is downloaded when it is done.
    let linkmlWanted = 'schema';
    const linkmlButton = (which) => ({ control: `linkml-${which}`, text: `linkml-${which}`, label: `linkml-${which}` });
    const JOBS = {
      [linkmlExportKind]: {
        ...linkmlButton('schema'), running: 'linkml-export-running',
        render(job) { for (const which of ['schema', 'data']) { $(`linkml-${which}`).disabled = job.running; if (which !== linkmlWanted || !job.running) $(`linkml-${which}`).textContent = T(`linkml-${which}`); } },
        async done(job) { say(T('linkml-exported', { file: job.result.files[linkmlWanted] })); location.href = `/api/town-admin/jobs/${linkmlExportKind}/download?file=${linkmlWanted}`; },
        failed: (job) => job.error,
      },
      [linkmlImportKind]: {
        control: 'linkml-import', text: 'linkml-import-text', label: 'linkml-import', running: 'linkml-import-running',
        async done(job) { await again(); say(job.result.message); },
        failed: (job) => job.error,
      },
      [exportKind]: {
        control: 'export', text: 'export', label: 'admin-export', running: 'admin-export-running',
        async done(job) { say(T('admin-exported', { file: job.result.file })); location.href = `/api/town-admin/jobs/${exportKind}/download`; },
        failed: (job) => job.error,
      },
      [importKind]: {
        control: 'import', text: 'import-text', label: 'admin-import', running: 'admin-import-running',
        async done(job) {
          const r = job.result;
          await again();
          say(r.message + (r.schemaDiffers?.length ? ' ' + T('admin-import-schema', { count: r.schemaDiffers.length, examples: r.schemaDiffers.slice(0, 3).join('; ') }) : ''));
        },
        failed: (job) => job.error,
      },
    };
    if (form === 'ontology') {
      JOBS.rebuild = {
        control: 'rebuild', text: 'rebuild', label: 'admin-rebuild', running: 'admin-rebuild-running',
        render(job) { $('buildlog').hidden = !job.running; $('buildlog').textContent = (job.tail || []).join('\n'); },
        started() { say(T('admin-build-running')); },
        async done() { await again(); say(T('admin-build-done')); },
        failed: () => T('admin-build-failed'),
      };
    }
    const jobsHere = jobs({ api, say, T, $, kinds: JOBS });
    $('export').addEventListener('click', () => { $('more-menu').open = false; jobsHere.start(exportKind); });
    $('import').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const body = await file.arrayBuffer();
      e.target.value = '';
      $('more-menu').open = false;
      jobsHere.start(importKind, body);
    });
    for (const which of ['schema', 'data']) {
      $(`linkml-${which}`).addEventListener('click', () => {
        $('more-menu').open = false;
        linkmlWanted = which;
        Object.assign(JOBS[linkmlExportKind], linkmlButton(which));
        jobsHere.start(linkmlExportKind);
      });
    }
    $('linkml-import').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const body = await file.arrayBuffer();
      e.target.value = '';
      $('more-menu').open = false;
      jobsHere.start(`${linkmlImportKind}?name=${encodeURIComponent(file.name)}`, body);
    });
    if (form === 'ontology') $('rebuild').addEventListener('click', () => { $('more-menu').open = false; jobsHere.start('rebuild'); });
    for (const [id, url] of [['load-file', '/api/concepts/load-file'], ['write-file', '/api/concepts/write-file']]) {
      if ($(id)) $(id).addEventListener('click', () => act(async () => { $('more-menu').open = false; const r = await api('POST', url); await again(); say(r.message); }));
    }

    // ---- the words, the engines and how things stand
    const ready = (async () => {
      const f = await fetch(`/api/frame?form=${encodeURIComponent(form)}`).then(async (res) => {
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || `/api/frame answered ${res.status}`);
        return json;
      });
      if (app === 'v2' && !stops) {
        const res = await fetch('/api/stops'), body = await res.json();
        if (!res.ok) throw new Error(body.error || `/api/stops answered ${res.status}`);
        stops = body.stops;
      }
      texts = f.texts;
      engines = f.engines;
      defaultId = f.defaultId;
      // A copy of the site that runs one town, inside a page of the site that started it: there are no versions to go to here (the houses are that
      // page's), the logo asks that page to show them, and that page is told when a version is saved (it then keeps it in the person's own list).
      copy = f.copy;
      if (copy) {
        for (const a of el.querySelectorAll('a[href*="versions.html"], a[href="/v2/towns.html"]:not(#brand)')) (a.id === 'version' ? a.removeAttribute('href') : a.remove());
        // (an admin's towns run in the front itself, at the top of the browser: its logo keeps what was saved and goes home, here)
        $('brand').addEventListener('click', async (e) => {
          e.preventDefault();
          if (!copy.site) return ROOT.parent.postMessage({ type: 'town-home' }, copy.front);
          try { await fetch('/api/copies/site/pull', { method: 'POST' }); } finally { ROOT.location.href = '/v2/towns.html'; }
        });
        savedVersion = f.version;
        // What its person does in the town (a click, a key, a scroll, in this page or any frame of this site inside it: the street, the graph, an
        // editor) is what holds the engine (owner, 2026-12-16): the page around it is told, at most every fifteen seconds, and tells the front.
        if (!copy.site && window === ROOT) {
          let said = 0;
          const tell = () => { if (Date.now() - said < 15000) return; said = Date.now(); ROOT.parent.postMessage({ type: 'town-active' }, copy.front); };
          const watch = (w) => {
            let doc;
            try { doc = w.document; } catch { return; }          // a frame of another site (an editor on a port of its own): its clicks are its own
            if (!doc || w.erbActiveWatched) return;
            w.erbActiveWatched = true;
            for (const kind of ['pointerdown', 'keydown', 'wheel', 'touchstart']) doc.addEventListener(kind, tell, { capture: true, passive: true });
            const frames = () => { for (const fr of doc.querySelectorAll('iframe')) { if (!fr.erbActiveWatched) { fr.erbActiveWatched = true; fr.addEventListener('load', () => watch(fr.contentWindow)); } watch(fr.contentWindow); } };
            frames();
            new w.MutationObserver(frames).observe(doc, { childList: true, subtree: true });
          };
          watch(window);
        }
      }
      // The engine is the one the town runs on (the app's own; a version is opened on the one it was saved with), unless this visit names one.
      engineId ??= f.engine;
      const mine = engines.find((e) => e.id === engineId && e.ok) || engines.find((e) => e.id === defaultId && e.ok) || engines.find((e) => e.ok);
      if (!mine) throw new Error(engines.map((e) => `${e.label}: ${e.reason}`).join(' | '));
      engineId = mine.id;
      for (const x of el.querySelectorAll('[data-h]')) x.textContent = T(x.dataset.h);
      $('save').title = T('bar-save-hint');
      $('save-caret').title = T('bar-save-list-hint');
      $('undo').title = T('undo-none'); $('redo').title = T('redo-none');
      $('brand-app').textContent = T(`brand-${app}`);
      $('brand').title = app === 'v2' ? T('brand-home-towns') : T('brand-home-hint', { app: T(`brand-${app}`) });
      if ($('to-v2')) { $('to-v2').textContent = T('brand-to-v2', { app: T('brand-v2') }); }
      $('compare').title = T('conformance-button');
      if ($('ask-reasoner')) $('ask-reasoner').title = T('reasoner-button');
      if ($('peek')) $('peek').title = T('peek-hint');
      $('more-heading').textContent = step === 1 ? T('bar-more-heading-explainer') : T('bar-more-heading', { form: T(FORM_NAME[form]) });
      $('excel-menu').title = T('bar-excel-heading', { form: T(FORM_NAME[form]) });
      $('export').textContent = T('admin-export');
      $('import-text').textContent = T('admin-import');
      $('editor').href = withFrom(editorHref(f.editor));
      $('editor').title = editorNote(f.editor, T);
      // More: the form's tools that are not already in the header (its editor, Excel, the tabs).
      const more = f.tools.filter((t) => t.href && t.href !== 'editor' && !/^\/(admin|concepts|sdlaf)\.html/.test(t.href) && !t.href.startsWith('/?'))
        .map((t) => ({ ...t, href: withFrom(t.href) }));
      $('tools').innerHTML = toolList(more, { T, editor: f.editor });
      // A page that is no tab goes back to the tab it belongs to; in the line of stops, to the stop it was opened from.
      if (!step && $('back')) {
        const from = app === 'v2' ? stops.find((x) => x.StopId === at?.stop) || stops[0] : null;
        $('back').href = from ? `/v2/?stop=${encodeURIComponent(from.StopId)}` : TABS[related].href;
        $('back').textContent = T('back-to', { tab: from ? from.Label : T(`step-${related}`) });
      }
      nameKinds(T, texts, el);
      if ($('to-v2')) $('to-v2').title = T('brand-to-v2-hint');
      if (!step && $('back')) nameKinds(T, texts, $('back').parentElement);
      renderEngines();
      show(f);
      if (step > 1 && localStorage.getItem(PEEK)) peekOpen(true);
      // News made while this page was loading (the load itself took a file in) is said now.
      told = f.news?.id ?? 0;
      if (f.news && f.news.at >= performance.timeOrigin && !FRAME) say(f.news.message, f.news.bad);
      $('linkml-menu').title = T('linkml-heading', { form: T(FORM_NAME[form]) });
      for (const kind of Object.keys(JOBS)) await jobsHere.watch(kind, false);
      return { texts, engine: engineId, defaultId };
    })();
    ready.catch((e) => { console.error(e); say(e.message, true); });

    // Another tab, a rulebook editor's Save or a job changed how things stand: the page loads what
    // it shows again. Never under the reader: not while they type, drag, or have a dialog open.
    const typing = () => {
      const a = document.activeElement;
      return !!a && !el.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox';
    };
    async function look() {
      if (!state) return;
      try {
        const now = await api('GET', '/api/town-admin/changes');
        if (copy && window === ROOT && now.version !== savedVersion && !now.unsavedTotal) {
          savedVersion = now.version;
          if (copy.site) fetch('/api/copies/site/pull', { method: 'POST' }).catch((e) => console.error(e));
          else ROOT.parent.postMessage({ type: 'town-saved', version: now.version }, copy.front);
        }
        if (!asked && now.engine && now.engine !== engineId && engines.some((e) => e.id === now.engine && e.ok)) await choose(now.engine, { told: true });   // chosen on another page
        if (mark(now) === shown) return;
        if (typing() || quiet()) return;
        await reload();
        show(now);
        if (now.news && now.news.id !== told && !FRAME) say(now.news.message, now.news.bad);   // a page inside a stop leaves it to the stop's page: it was said twice
        told = now.news?.id ?? 0;
      } catch (e) { console.error(e); }
    }
    setInterval(look, 3000);
    // A page inside a stop is told by the stop's page to look now (a page beside it changed the rows), and which
    // engine was picked in the header there.
    // And a press anywhere in it is told to the page around it: the chat panel there goes on a click in any other frame.
    if (FRAME) document.addEventListener('pointerdown', () => parent.postMessage({ type: 'erb-pointer' }, location.origin), true);
    if (FRAME) window.addEventListener('message', (e) => {
      if (e.origin !== location.origin) return;
      // A look asks whether the rows moved on; a forced one (the street changed a setting of the town, which the mark of the rows does not count) draws again.
      if (e.data?.type === 'erb-look') { if (e.data.force) ready.then(again); else look(); }
      if (e.data?.type === 'erb-select') (window.erbReveal || reveal)(e.data);
      if (e.data?.type === 'erb-engine' && e.data.engine !== engineId) ready.then(() => choose(e.data.engine, { told: true }));
    });

    return {
      ready,
      engine: () => engineId,
      defaultId: () => defaultId,
      T, say, refresh, look, copy: () => copy,
      timing: (ms) => {
        took = ms; renderEngines();
        const e = engines.find((x) => x.id === engineId);
        if (FRAME) parent.postMessage({ type: 'erb-timing', ms, engine: engineId, label: e ? (texts[`engine-short-${e.id}`] ?? e.label) : engineId }, location.origin);
      },
    };
  }

  // Pull facts from a version (owner, 2026-12-13): a small chooser of the kinds of facts the version has (a property each, with its count) and
  // whether its people join, drawn under a version's row on the versions page and in the town's pop-up alike; the ticks are remembered in this
  // browser (southpark.pull). Pull is POST /api/versions/<n>/pull, and the server lays those facts over today's rows as unsaved changes.
  const PULL_KEY = 'southpark.pull';
  function pullChooser({ mount, version, T, api, onDone }) {
    let kept = { people: false, kinds: null };
    try { kept = { ...kept, ...JSON.parse(localStorage.getItem(PULL_KEY) || '{}') }; } catch { /* nothing kept */ }
    const kinds = version.data?.kinds || [];
    const on = (id) => (kept.kinds ? kept.kinds.includes(id) : true);
    mount.innerHTML = `<form class="pull-chooser" title="${esc(T('versions-pull-kinds-hint', { number: version.number }))}"><b>${esc(T('versions-pull-title', { number: version.number }))}</b>` +
      `<label class="row"><input type="checkbox" name="people"${kept.people ? ' checked' : ''}><span>${esc(T('versions-pull-people', { number: version.number }))} (${(version.data?.people || []).length})</span></label>` +
      kinds.map((k) => `<label class="row"><input type="checkbox" name="kind" value="${esc(k.id)}"${on(k.id) ? ' checked' : ''}><span>${esc(k.label)} <small>(${k.count})</small></span></label>`).join('') +
      `<p><button type="submit" class="small primary">${esc(T('versions-pull-go'))}</button></p></form>`;
    const form = mount.querySelector('form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const picked = [...form.querySelectorAll('input[name="kind"]:checked')].map((i) => i.value), people = form.querySelector('input[name="people"]').checked;
      // Remembered: what is ticked of the kinds offered (a kind not offered here keeps what it had), and the people.
      const seen = new Set(kinds.map((k) => k.id)), before = kept.kinds || kinds.map((k) => k.id);
      localStorage.setItem(PULL_KEY, JSON.stringify({ people, kinds: [...before.filter((id) => !seen.has(id)), ...picked] }));
      form.querySelector('button[type="submit"]').disabled = true;
      try { onDone(await api('POST', `/api/versions/${version.number}/pull`, { kinds: picked, people })); }
      catch (err) { form.querySelector('button[type="submit"]').disabled = false; throw err; }
    });
    return form;
  }
  return { rowOf, binCell, pin, remember, recall, restoreScroll, reveal, esc, isMeta, steps, line, header, formJobs: FORM_JOBS, showVersion, nameKinds, showConflict, toolList, compareEngines, changeLines, jobs, pullChooser };
})();
