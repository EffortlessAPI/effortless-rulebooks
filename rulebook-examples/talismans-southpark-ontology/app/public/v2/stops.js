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

  const frames = [$('stop-editor'), $('stop-town')];
  const tell = (message, except) => { for (const f of frames) if (f.contentWindow && f.contentWindow !== except) f.contentWindow.postMessage(message, location.origin); };
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: stop.Form, stops, stop: stop.StopId, lineEl: $('stop-line'),
    onEngine: async (engine) => tell({ type: 'erb-engine', engine }),
    reload: async () => tell({ type: 'erb-look' }),
  });
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.data?.type !== 'erb-changed') return;
    tell({ type: 'erb-look' }, e.source);
    H.look();
  });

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
