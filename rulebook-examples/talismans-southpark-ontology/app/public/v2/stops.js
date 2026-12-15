// One stop of the line (/v2/, v2/index.html). The stops, their order, their words, the page each shows on the left and the
// file each has are rows of the rulebook's Stops table (GET /api/stops). This page decides nothing about the
// town: it puts the stop's own editor in the left frame and the town's graph in the right one, and passes on what
// either says. A page in a frame says when it changed the rows (admin-shared.js, FRAME); the page beside it is
// told to look at once, so a change on one side is on the other.
(async function () {
  const $ = (id) => document.getElementById(id);
  const { esc } = window.RulebookAdmin;
  const fail = (message) => { $('stop-name').textContent = message; throw new Error(message); };
  const res = await fetch('/api/stops');
  const body = await res.json();
  if (!res.ok) fail(body.error || `/api/stops answered ${res.status}`);
  const { stops } = body;
  const asked = new URLSearchParams(location.search).get('stop');
  const stop = asked ? stops.find((s) => s.StopId === asked) : stops[0];
  if (!stop) fail(`The rulebook has no stop "${asked}"`);
  // The line returns to its first stop after its last.
  const next = stops[(stops.indexOf(stop) + 1) % stops.length];

  const frames = [$('stop-editor'), $('stop-town'), $('stop-panel')];
  let timed = false;                   // the left side has said how long its engine took
  const tell = (message, except) => { for (const f of frames) if (f.contentWindow && f.contentWindow !== except) f.contentWindow.postMessage(message, location.origin); };
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: stop.Form, stops, stop: stop.StopId,
    onEngine: async (engine) => tell({ type: 'erb-engine', engine }),
    reload: async () => tell({ type: 'erb-look' }),
  });
  window.addEventListener('message', (e) => {
    // How long the engine took: the page on the left says (it is the stop's own form); the town's graph, when the
    // left side computes nothing itself (a text, a file).
    if (e.origin === location.origin && e.data?.type === 'erb-timing') {
      const left = e.source === $('stop-editor').contentWindow;
      if (left) timed = true;
      // the graph's own engine and its time, beside its title (owner, 2026-12-15: "show the engine and its compute time to the right of the title")
      if (e.source === $('stop-town').contentWindow && e.data.label) $('graph-engine').textContent = T('stop-graph-engine', { engine: e.data.label, ms: e.data.ms });
      if (left || !timed) H.timing(e.data.ms);
      return null;
    }
    // Whoever the graph picked: the page on the other side finds them.
    if (e.origin === location.origin && e.data?.type === 'erb-select') return tell(e.data, e.source);
    // The links the town's graph asks the page beside it to draw (the street does): a name or a predicate pointed at, lines marked.
    if (e.origin === location.origin && e.data?.type === 'erb-links') return tell(e.data, e.source);
    // The Town panel: its button says what the panel tells it (the version, and the unsaved count); it opens over this side and goes with its button, Escape, or a click on
    // anything else; an arrow the graph dropped on nothing opens it at the avatars, and the person who joins is told to the graph, which asks which link it is.
    if (e.origin === location.origin && e.data?.type === 'erb-lit') return tell(e.data, e.source);
    if (e.origin === location.origin && e.data?.type === 'erb-town-label') return townLabel(e.data);
    if (e.origin === location.origin && e.data?.type === 'erb-town-open') return openPanel(e.data.section, e.data.from);
    if (e.origin === location.origin && e.data?.type === 'erb-town-close') return closePanel();
    if (e.origin === location.origin && e.data?.type === 'erb-person-added') { closePanel(); return $('stop-town').contentWindow?.postMessage(e.data, location.origin); }
    if (e.origin === location.origin && e.data?.type === 'erb-pointer' && e.source !== $('stop-panel').contentWindow) return closePanel();
    if (e.origin !== location.origin || e.data?.type !== 'erb-changed') return;
    tell({ type: 'erb-look', force: !!e.data.reload }, e.source);
    H.look();
  });

  // The panel drops from the header's version at the top right (owner, 2026-12-13: the Town button and the versions page "do effectively the same thing ... combine them
  // and have the big list popup ... from the top right in the header"). The version control of the header opens it; the street has no button of its own.
  const panel = $('stop-panel');
  let panelOpen = false;
  const versionLink = () => document.getElementById('version');
  function townLabel(d) { townLabel.last = d; }
  function place() {
    const band = document.getElementById('app-header');
    const top = Math.max(0, Math.round((band ? band.getBoundingClientRect().bottom : 0)) + 4);
    panel.style.top = `${top}px`;
    panel.style.height = `${Math.max(240, window.innerHeight - top - 12)}px`;     // (a frame is not stretched by top and bottom)
  }
  function mark() {
    const v = versionLink();
    if (!v) return;
    v.dataset.popup = '';
    v.removeAttribute('data-kind');
    v.setAttribute('aria-haspopup', 'true'); v.setAttribute('aria-expanded', String(panelOpen));
    v.setAttribute('aria-controls', 'stop-panel');
    v.removeAttribute('href');
    v.setAttribute('role', 'button'); v.tabIndex = 0;
  }
  function openPanel(section = null, from = null) {
    place(); panelOpen = true; panel.classList.add('open'); panel.removeAttribute('aria-hidden'); mark();
    panel.contentWindow?.postMessage({ type: 'erb-town-open', section, from }, location.origin);
  }
  function closePanel() {
    if (!panelOpen) return;
    panelOpen = false; panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); mark();
    versionLink()?.focus?.();
  }
  const toggle = () => (panelOpen ? closePanel() : openPanel());
  document.addEventListener('click', (e) => {
    if (e.target.closest?.('#version')) { e.preventDefault(); toggle(); return; }
    if (panelOpen && !e.target.closest?.('#stop-panel, #save-pop, #save-caret')) closePanel();
  }, true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
    else if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('#version')) { e.preventDefault(); toggle(); }
  });
  window.addEventListener('resize', () => { if (panelOpen) place(); });
  new MutationObserver(mark).observe(document.getElementById('app-header') || document.body, { childList: true, subtree: true });
  panel.src = '/v1/sdlaf.html?frame=town';
  panel.title = 'Town';

  const { texts } = await H.ready;
  const T = H.T;
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
  document.title = T('stop-page-title', { stop: stop.Label });
  document.body.dataset.stop = stop.StopId;
  $('stop-name').textContent = `${stop.Number} ${stop.Label}`;
  $('stop-shows').textContent = stop.Shows;
  $('stop-adds').textContent = stop.Adds ? T('stop-adds', { adds: stop.Adds }) : '';
  $('stop-editor').title = stop.Label;
  $('stop-town').title = T('stop-graph-label');
  $('stop-editor').src = stop.EditorPath;
  $('stop-town').src = '/v1/sdlaf.html?frame=graph';
  $('next').href = `/v2/?stop=${encodeURIComponent(next.StopId)}`;
  $('next').textContent = T(next === stops[0] ? 'stop-next-first' : 'stop-next', { stop: next.Label });

  // The two sides: how the page is shared between them, and whether one has all of it, kept in this browser for
  // each stop on its own (a stop that was never set opens as its row says: the Graph stop on its left side alone,
  // since the graph beside it would be a second picture of the same town). Drag the bar (or the arrow keys on it);
  // double-click puts it back.
  const SPLIT = `southpark.stops.split.${stop.StopId}`;
  let split = { left: null, max: stop.OpensAlone || '' };
  try { split = { ...split, ...JSON.parse(localStorage.getItem(SPLIT) || '{}') }; } catch { /* a private window: not kept */ }
  const page = document.querySelector('.stop-page'), bar = $('splitter');
  const share = (keep = true) => {
    if (split.left) page.style.setProperty('--left', `${split.left}%`); else page.style.removeProperty('--left');
    if (split.max) document.body.dataset.max = split.max; else delete document.body.dataset.max;
    for (const b of document.querySelectorAll('.max')) {
      const on = split.max === b.dataset.max;
      b.setAttribute('aria-pressed', String(on));
      b.title = T(on ? 'stop-restore' : 'stop-maximize');
      b.setAttribute('aria-label', b.title);
    }
    if (keep) try { localStorage.setItem(SPLIT, JSON.stringify(split)); } catch { /* not kept */ }
  };
  const put = (percent) => { split.left = Math.round(Math.max(20, Math.min(80, percent)) * 10) / 10; share(); };
  bar.title = T('stop-resize');
  bar.setAttribute('aria-label', bar.title);
  bar.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    try { bar.setPointerCapture(e.pointerId); } catch { /* capture is optional */ }
    document.body.classList.add('resizing');
  });
  bar.addEventListener('pointermove', (e) => {
    if (!document.body.classList.contains('resizing')) return;
    const box = page.getBoundingClientRect();
    put(((e.clientX - box.left) / box.width) * 100);
  });
  for (const type of ['pointerup', 'pointercancel']) bar.addEventListener(type, () => document.body.classList.remove('resizing'));
  bar.addEventListener('dblclick', () => { split.left = null; share(); });
  bar.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const box = page.getBoundingClientRect();
    put(($('stop-left').getBoundingClientRect().width / box.width) * 100 + (e.key === 'ArrowLeft' ? -3 : 3));
  });
  for (const b of document.querySelectorAll('.max')) b.addEventListener('click', () => { split.max = split.max === b.dataset.max ? '' : b.dataset.max; share(); });
  share(false);

  // The stop's file goes out and comes back through the header's own controls for the stop's form (they are in
  // More): each button here presses one of them, and wears its words and its state (a job running).
  const FILES = { owl: ['owl-download', 'owl-import'], linkml: ['linkml-schema', 'linkml-data', 'linkml-import'], excel: ['export', 'import'] };
  if (stop.FileKind && !FILES[stop.FileKind]) fail(`The stop ${stop.StopId} names a kind of file this page does not know: ${stop.FileKind}`);
  for (const id of FILES[stop.FileKind] || []) {
    const control = $(id);
    if (!control) fail(`The header of the form ${stop.Form} has no control "${id}" for the stop ${stop.StopId}`);
    const worded = control.tagName === 'INPUT' ? control.closest('label') : control;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.file = id;
    button.dataset.kind = control.tagName === 'INPUT' ? 'upload' : 'download';
    const wear = () => { button.textContent = worded.textContent.trim(); button.disabled = !!control.disabled; };
    wear();
    new MutationObserver(wear).observe(worded, { childList: true, characterData: true, subtree: true, attributes: true });
    button.addEventListener('click', () => control.click());
    $('stop-files').append(button);
  }
  window.RulebookAdmin.nameKinds(T, texts);
})().catch((e) => { console.error(e); });
