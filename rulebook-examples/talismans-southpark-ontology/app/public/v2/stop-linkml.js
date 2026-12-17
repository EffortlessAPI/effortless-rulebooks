// The left side of the stop LinkML (v2/stop-linkml.html?stop=<StopId>). Nothing about LinkML is decided here: the
// schema and the data are what the catalog's rulebook-to-linkml writes from the live rows of the stop's form (the
// server's linkml-export job, the one the header's More starts), and Apply the text sends the data back through
// linkml-to-rulebook (the linkml-import job), as an uploaded data file goes. The data is the whole data.
(async function () {
  const $ = (id) => document.getElementById(id);
  const res = await fetch('/api/stops');
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/stops answered ${res.status}`);
  const asked = new URLSearchParams(location.search).get('stop');
  const stop = body.stops.find((s) => s.StopId === asked);
  if (!stop) throw new Error(`The rulebook has no stop "${asked}"`);
  const [, , EXPORT, IMPORT] = window.RulebookAdmin.formJobs[stop.Form];

  let fromServer = '';                 // the data as last written
  const schema = window.CodeView.read($('schema-text'), 'yaml'), data = window.CodeView.edit($('data-text'), 'json');
  // Whoever the town's graph picked: the line of the data, and of the schema, that names them.
  window.erbReveal = ({ id, label }) => { schema.reveal(id ? [id, label] : null, true); data.reveal(id ? [`"${id}"`, id, label] : null); };
  let writing = false;                 // the tool is writing the LinkML of the rows
  let taking = false;                  // the tool is taking the reader's data in
  const edited = () => $('data-text').value !== fromServer;
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 0, form: stop.Form,
    onEngine: () => write(), reload: () => write(),
    quiet: () => edited(),             // a text being edited is never replaced under the reader
  });
  async function api(method, url, json, raw) {
    const r = await fetch(url, { method, headers: { ...(raw ? {} : { 'content-type': 'application/json' }), 'X-ERB-Backend': H.engine() }, body: raw || (json ? JSON.stringify(json) : undefined) });
    const answer = await r.json();
    if (!r.ok) throw new Error(answer.error || `${method} ${url} answered ${r.status}`);
    return answer;
  }
  const lines = (text) => text.replace(/\n+$/, '').split('\n').length;
  function mark() {
    $('data-text').classList.toggle('edited', edited());
    $('apply').disabled = $('undo').disabled = !edited() || taking;
    $('schema-lines').textContent = schema.text() ? H.T('stop-owl-lines', { count: lines(schema.text()) }) : '';
    $('data-lines').textContent = $('data-text').value ? H.T('stop-owl-lines', { count: lines($('data-text').value) }) : '';
  }
  async function file(which) {
    const r = await fetch(`/api/town-admin/jobs/${EXPORT}/download?file=${which}`);
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `The ${which} file did not come (${r.status})`);
    return r.text();
  }
  const J = window.RulebookAdmin.jobs({ api, say: H.say, T: H.T, $, kinds: {
    [EXPORT]: {
      control: 'refresh', text: 'refresh-text', label: 'stop-linkml-refresh', running: 'linkml-export-running',
      render(job) { writing = job.running; mark(); },
      async done() {
        schema.set(await file('schema'));
        if (!edited()) { fromServer = await file('data'); data.set(fromServer); }
        mark();
      },
      failed: (job) => job.error,
    },
    [IMPORT]: {
      control: 'apply', text: 'apply-text', label: 'stop-owl-apply', running: 'linkml-import-running',
      render(job) { taking = job.running; mark(); },
      async done(job) {
        fromServer = $('data-text').value;   // taken: what the tool now writes replaces it
        await H.refresh();
        await write();                       // starting a job clears what was said, so the answer is said after
        H.say(job.result.message);
      },
      failed: (job) => job.error,
    },
  } });
  // The LinkML of the rows as they are now. Not while the reader's own text waits to be applied, and one at a time.
  async function write() {
    if (edited() || writing) return;
    writing = true;
    await J.start(EXPORT);
  }
  // Save takes in the data that is typed here and not applied yet; the next Save goes on to the Versions page.
  window.erbSave = () => { if (!edited()) return false; $('apply').click(); return true; };
  $('data-text').addEventListener('input', mark);
  $('undo').addEventListener('click', () => { data.set(fromServer); mark(); });
  $('refresh').addEventListener('click', () => { writing = false; write(); });
  $('apply').addEventListener('click', () => J.start(`${IMPORT}?name=data.json`, new TextEncoder().encode($('data-text').value)));

  await H.ready;
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = H.T(el.dataset.text);
  $('apply-text').textContent = H.T('stop-owl-apply');
  $('refresh-text').textContent = H.T('stop-linkml-refresh');
  await write();
})().catch((e) => { console.error(e); const m = document.getElementById('message'); if (m) { m.textContent = e.message; m.classList.add('bad'); } });
