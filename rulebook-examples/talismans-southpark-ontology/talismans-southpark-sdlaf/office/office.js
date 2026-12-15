// The school office (see index.html). Everything shown is a row or a computed field of the town model, as the
// engine picked in the app's header answers it; the page sorts and groups rows for display and decides nothing.
(function () {
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const engine = () => new URLSearchParams(location.search).get('backend') || '';      // the app's own engine, unless the address names one
  const say = (text, bad) => { const m = document.getElementById('message'); m.textContent = text || ''; m.className = bad ? 'bad' : ''; };
  async function api(method, url, body) {
    const headers = { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) };
    const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  let V = null, explaining = false;
  const table = (name) => { if (!V.tables[name]) throw new Error(`The town model has no table ${name}`); return V.tables[name]; };
  const text = (key) => { if (V.texts[key] == null) throw new Error(`The town model has no page text "${key}"`); return V.texts[key]; };
  // a derived value, marked for the explainer: its table, its field and its row
  const dag = (tableName, field, key, inner) => `<span data-er-dag="${tableName}.${field}" data-er-row="${esc(key)}">${inner}</span>`;
  const mark = (kind) => `<small class="tag ${kind}">${esc(text(`${kind}-tag`))}</small>`;
  const face = (p) => (p.PortraitImage ? `<img src="${esc(p.PortraitImage)}" alt="" referrerpolicy="no-referrer" loading="lazy">` : `<span class="initial">${esc(String(p.Label).slice(0, 1))}</span>`);

  function student(p) {
    const stated = p.IsAssertedStudent === true;
    return `<li class="student" data-student="${esc(p.IndividualId)}">${face(p)}<b>${esc(p.Label)}</b>
      <span class="chip ${stated ? 'stated' : 'concluded'}">${stated ? 'Student' : dag('Individuals', 'IsStudentConcluded', p.IndividualId, 'Student')}${mark(stated ? 'stated' : 'concluded')}</span>
      ${p.AttendsBigSchool === true ? `<span class="chip defined" data-big-student>${dag('Individuals', 'AttendsBigSchool', p.IndividualId, 'At a big school')}${mark('defined')}</span>` : ''}</li>`;
  }
  function school(s) {
    const people = table('Individuals').rows, byId = new Map(people.map((p) => [p.IndividualId, p]));
    const enrolled = table('Enrollments').rows.filter((e) => e.School === s.IndividualId).map((e) => byId.get(e.Student)).filter(Boolean);
    // grouped by grade for reading: a student with no current grade goes under "No grade on record"
    const grades = [...new Set(enrolled.map((p) => p.GradeLevel ?? null))].sort((a, b) => (a === null) - (b === null) || a - b);
    const here = new Set(enrolled.map((p) => p.IndividualId));
    const others = people.filter((p) => p.IsSchool !== true && !here.has(p.IndividualId));
    return `<section class="school" data-school="${esc(s.IndividualId)}">
      <div class="top">${face(s)}<h2>${esc(s.Label)}</h2>
        <span class="chip ${s.IsAssertedSchool === true ? 'stated' : 'concluded'}">${s.IsAssertedSchool === true ? 'School' : dag('Individuals', 'IsSchoolConcluded', s.IndividualId, 'School')}${mark(s.IsAssertedSchool === true ? 'stated' : 'concluded')}</span>
        ${s.IsBigSchool === true ? `<span class="chip defined" data-big>${dag('Individuals', 'IsBigSchool', s.IndividualId, 'Big school')}${mark('defined')}</span>` : ''}
        <span class="count">${dag('Individuals', 'StudentCount', s.IndividualId, esc(s.StudentCount))} <small>students</small></span></div>
      ${grades.map((g) => `<h3>${g === null ? 'No grade on record' : `Grade ${esc(g)}`}</h3><ul>${enrolled.filter((p) => (p.GradeLevel ?? null) === g).map(student).join('')}</ul>`).join('') || '<p class="none">Nobody is enrolled.</p>'}
      <form data-enroll="${esc(s.IndividualId)}"><label>Enroll <select name="who" required><option value="">someone in town…</option>${others.map((p) => `<option value="${esc(p.IndividualId)}">${esc(p.Label)}</option>`).join('')}</select></label>
        <button type="submit">Enroll</button></form>
    </section>`;
  }
  async function draw() {
    const schools = table('Individuals').rows.filter((p) => p.IsSchool === true);
    document.getElementById('schools').innerHTML = schools.map(school).join('') || '<p class="none">The town has no school yet: a place becomes one when someone attends it.</p>';
    const X = window.EffortlessExplainer;
    if (!X) throw new Error("The model's explainer did not load: build the project talismans-southpark-sdlaf");
    if (!explaining) { X.init({ mode: 'modal', corner: 'bottom-right' }); explaining = true; } else X.enhanceCells(document);
    X.setRows(await api('GET', '/api/sdlaf/rows'));
  }
  async function load() { V = await api('GET', '/api/sdlaf'); await draw(); }
  // Enroll: one enrollment, written as the town's own pages write a link (its key, the two ends, and the town it is in)
  document.addEventListener('submit', async (e) => {
    const form = e.target.closest('form[data-enroll]');
    if (!form) return;
    e.preventDefault();
    const who = form.elements.who.value, where = form.dataset.enroll, t = table('Enrollments');
    try {
      const world = Object.fromEntries(t.fields.filter((f) => f.stored && f.relatedTo === 'Reasoning').map((f) => [f.name, table('Reasoning').rows[0].ReasoningId]));
      const done = await api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Enrollments', values: { EnrollmentId: `${who}|attends|${where}`, ...world, Student: who, School: where } }] });
      V = done.view; await draw();
      say(`${table('Individuals').rows.find((p) => p.IndividualId === who).Label} is enrolled.`);
    } catch (err) { say(err.message, true); }
  });
  load().catch((err) => { console.error(err); say(err.message, true); });
})();
