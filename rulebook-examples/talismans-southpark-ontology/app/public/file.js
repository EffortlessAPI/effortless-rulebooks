// One of the rulebook's two files, shown as it is written and coloured as JSON. Each line of the
// file is one line here (a field or a row of a table, in the single-line-leaves layout), numbered,
// with a link to it (#L<number>), and the list at the top jumps to where each table starts.
// Nothing is rewritten: the colours come from the file's own text. A rulebook's computed fields (and the copies of
// their values a file carries) are five times its stored ones, so the page opens on what is stored: each table's stored
// fields and rows, with the file's own line numbers. The switch shows every line whole. In the ontology rulebook the
// tables that are not the ontology's own (the ones that run the page, and the bookkeeping) are one line each until one
// is asked for: which tables are the ontology's is a row of that rulebook (__meta__, ontology-tables).
(function () {
  const $ = (id) => document.getElementById(id);
  const { esc, nameKinds, isMeta } = window.RulebookAdmin;
  const params = new URLSearchParams(location.search);
  const form = params.get('form') || '';
  // The rulebook of the rows here, unsaved changes included, is what the page shows; ?saved shows the file as it is saved.
  const live = !params.has('saved');
  // Each form's rulebook, as the rows here make it and as its file is saved, where the app serves them.
  const FORMS = {
    ontology: { file: '/rulebook/effortless-rulebook.json', live: '/api/rulebook.json' },
    concept: { file: '/concept-rulebook/talismans-southpark-ontology-concepts.json', live: '/api/concepts/rulebook.json' },
    sdlaf: { file: '/sdlaf-rulebook/talismans-southpark-sdlaf-rulebook.json', live: '/api/model/rulebook.json' },
  };
  // The header every page wears: the four tabs, Save, the engine, and More for this file's form.
  const H = window.RulebookAdmin.header({ el: $('app-header'), step: 0, form: FORMS[form] ? form : 'ontology' });
  let texts = {};
  const T = (key, values) => {
    if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
    return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key];
  };
  // The live concept rulebook is computed by the engine the town runs on (the app's own), unless this page's address names one.
  async function api(url) {
    const engineId = new URLSearchParams(location.search).get('backend') || '';
    const res = await fetch(url, { headers: engineId ? { 'X-ERB-Backend': engineId } : {} });
    if (!res.ok) throw new Error(((await res.json().catch(() => ({}))).error) || `${url} answered ${res.status}`);
    return res;
  }

  // JSON text as coloured HTML, one token at a time: a string followed by a colon is a key.
  const TOKEN = /("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false)\b|\b(null)\b|([{}[\],])/g;
  function colour(line) {
    let out = '', at = 0;
    for (const m of line.matchAll(TOKEN)) {
      out += esc(line.slice(at, m.index));
      if (m[1] !== undefined) out += m[2] !== undefined ? `<span class="j-key">${esc(m[1])}</span>${esc(m[2])}` : `<span class="j-str">${esc(m[1])}</span>`;
      else if (m[3] !== undefined) out += `<span class="j-num">${m[3]}</span>`;
      else if (m[4] !== undefined) out += `<span class="j-bool">${m[4]}</span>`;
      else if (m[5] !== undefined) out += `<span class="j-null">null</span>`;
      else out += `<span class="j-punct">${m[6]}</span>`;
      at = m.index + m[0].length;
    }
    return out + esc(line.slice(at));
  }

  // ---- what is stored, and what is computed from it. The file is read once for its fields; what is shown is still
  // its own text, line by line: a stored row keeps the pairs of its stored fields, a computed field's line is folded.
  const STORED = new Set(['raw', 'relationship']);
  // The pairs of an object written on one line ("Key": value, ...), as the text of each, cut at the commas between them.
  function pairsOf(inner) {
    const out = []; let depth = 0, quoted = false, start = 0;
    for (let i = 0; i < inner.length; i++) {
      const c = inner[i];
      if (quoted) { if (c === '\\') i++; else if (c === '"') quoted = false; continue; }
      if (c === '"') quoted = true;
      else if (c === '{' || c === '[') depth++;
      else if (c === '}' || c === ']') depth--;
      else if (c === ',' && depth === 0) { out.push(inner.slice(start, i).trim()); start = i + 1; }
    }
    const last = inner.slice(start).trim(); if (last) out.push(last);
    return out;
  }
  const keyOf = (pair) => JSON.parse(pair.match(/^"(?:[^"\\]|\\.)*"/)[0]);
  // Every line of the file with what the stored-values view makes of it: { number, text, stored, table } where stored
  // is the line as that view shows it (null: folded) and table is the table the line belongs to; a fold line where a
  // table's computed fields were; and the tables, each with where it starts and how its last line reads.
  function read(text) {
    const doc = JSON.parse(text), lines = text.replace(/\n$/, '').split('\n');
    const storedIn = (name) => new Set((doc[name].schema || []).filter((f) => STORED.has(f.type || 'raw')).map((f) => f.name));
    const out = [], tables = []; let table = null, at = null, part = null, stored = null, folded = 0, total = 0;
    lines.forEach((text1, i) => {
      const line = { number: i + 1, text: text1, stored: text1, table: null };
      // A table starts on a line `  "Name": {` (two spaces in: a key of the rulebook itself) and ends on `  }`.
      const head = /^ {2}"([^"]+)": \{\s*$/.exec(text1);
      if (head) {
        table = doc[head[1]] && Array.isArray(doc[head[1]].schema) ? head[1] : null; part = null; stored = table && storedIn(table);
        at = table && { name: table, line: i + 1, fields: doc[table].schema.length, rows: (doc[table].data || []).length, end: '}' };
        if (at) tables.push(at);   // (a key that holds no table, such as _meta, is shown as it is written)
      }
      line.table = at && at.name;
      if (head) { /* the table's first line */ }
      else if (at && /^ {2}\},?\s*$/.test(text1)) { at.end = text1.trim(); at = null; table = null; part = null; }
      else if (table && /^ {4}"(schema|data)": \[\s*$/.test(text1)) part = /"schema"/.test(text1) ? 'schema' : 'data';
      else if (table && part && /^ {4}\],?\s*$/.test(text1)) {
        if (part === 'schema' && folded) { out.push({ fold: folded, table }); total += folded; folded = 0; }
        part = null;
      } else if (table && part) {
        const row = /^(\s*)\{(.*)\}(,?)\s*$/.exec(text1);
        if (row && part === 'schema') { if (!stored.has(JSON.parse(`{${row[2]}}`).name)) { line.stored = null; folded++; } }
        else if (row && part === 'data') line.stored = `${row[1]}{${pairsOf(row[2]).filter((pair) => stored.has(keyOf(pair))).join(', ')}}${row[3]}`;
      }
      out.push(line);
    });
    // Which tables are the ontology's own (the ontology rulebook says so in __meta__): they lead the Go to list and
    // are shown whole; a rulebook that names none (the concept rulebook, the model's) is shown whole.
    const named = ((doc.__meta__ || {}).data || []).find((m) => m.MetaKey === 'ontology-tables');
    const ontology = named ? JSON.parse(named.JsonValue) : [];
    return { lines: out, tables, computed: total, ontology, behind: new Set(ontology.length ? tables.filter((t) => !ontology.includes(t.name)).map((t) => t.name) : []) };
  }

  let file = null;   // { lines, tables, computed, ontology, behind, src, kb }
  const opened = new Set();   // the tables behind the page that were asked for by name
  function draw() {
    const whole = $('computed').checked, all = $('tables-too').checked;
    const closed = (name) => !all && file.behind.has(name) && !opened.has(name);
    const start = Object.fromEntries(file.tables.map((t) => [t.line, t]));
    $('code').innerHTML = file.lines.map((line) => {
      if (closed(line.table)) {   // a table behind the page: its first line, what it holds, and its last
        const t = start[line.number];
        return t ? `<div class="j-line j-closed" id="L${t.line}"><a class="j-no" href="#L${t.line}">${t.line}</a><code>${colour(line.text)} <i>${esc(T('jsonfile-table-folded', { fields: t.fields, rows: t.rows }))}</i> ${colour(t.end)}</code></div>` : '';
      }
      if (line.fold) return whole ? '' : `<div class="j-line j-fold"><span class="j-no"></span><code>      ${esc(T('jsonfile-folded', { count: line.fold }))}</code></div>`;
      const text = whole ? line.text : line.stored;
      return text == null ? '' : `<div class="j-line" id="L${line.number}"><a class="j-no" href="#L${line.number}">${line.number}</a><code>${colour(text)}</code></div>`;
    }).join('');
    const shut = file.tables.filter((t) => closed(t.name)).length;
    $('status').textContent = T('jsonfile-size', { lines: file.lines.filter((l) => !l.fold).length.toLocaleString(), kb: file.kb.toLocaleString(), file: file.src })
      + (whole || !file.computed ? '' : ` ${T('jsonfile-stored-only', { count: file.computed })}`)
      + (shut ? ` ${T('jsonfile-behind-folded', { count: shut })}` : '');
  }
  // The line a link names (#L<number>) is shown even when its table is one of those behind the page.
  function openAt(number) {
    const line = file.lines.find((l) => l.number === number);
    if (line && line.table && file.behind.has(line.table) && !opened.has(line.table)) { opened.add(line.table); draw(); }
    return document.getElementById(`L${number}`);
  }
  function show(text, src) {
    file = { ...read(text), src, kb: Math.round(text.length / 1024) };
    const option = (t) => `<option value="${t.line}">${esc(t.name)}</option>`;
    const group = (key, list) => (list.length ? `<optgroup label="${esc(T(key, { count: list.length }))}">${list.map(option).join('')}</optgroup>` : '');
    const first = file.ontology.map((name) => file.tables.find((t) => t.name === name)).filter(Boolean);
    const rest = file.tables.filter((t) => !first.includes(t));
    $('jump').innerHTML = `<option value="">${esc(T('jsonfile-jump-choose', { count: file.tables.length }))}</option>` + (first.length
      ? group('admin-ontology-tables', first) + group('admin-other-tables', rest.filter((t) => !isMeta(t.name))) + group('admin-meta-tables', rest.filter((t) => isMeta(t.name)))
      : file.tables.map(option).join(''));
    $('tables-too').closest('label').hidden = !file.behind.size;
    draw();
    if (/^#L\d+$/.test(location.hash)) openAt(Number(location.hash.slice(2)))?.scrollIntoView({ block: 'center' });
  }

  $('jump').addEventListener('change', (e) => {
    if (!e.target.value) return;
    location.hash = `L${e.target.value}`;
    openAt(Number(e.target.value)).scrollIntoView({ block: 'start' });
  });
  $('wrap').addEventListener('change', (e) => $('code').classList.toggle('nowrap', !e.target.checked));
  $('computed').addEventListener('change', () => draw());
  $('tables-too').addEventListener('change', () => draw());

  (async () => {
    await H.ready;
    const rows = await (await api('/api/rows')).json();
    texts = Object.fromEntries(rows.PageTexts.map((x) => [x.PageTextId, x.Text]));
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    const f = FORMS[form];
    if (!f) throw new Error(`There is no rulebook file for the form ${JSON.stringify(form)}`);
    const src = live ? f.live : f.file;
    document.body.classList.toggle('concepts', form === 'concept');
    document.title = $('heading').textContent = T(`jsonfile-heading-${form}${live ? '-live' : ''}`);
    const other = new URLSearchParams(location.search);
    if (live) other.set('saved', ''); else other.delete('saved');
    $('other').href = `${location.pathname}?${other.toString().replace(/saved=(&|$)/, 'saved$1')}`;
    $('other').textContent = T(live ? 'jsonfile-show-saved' : 'jsonfile-show-live');
    $('about').textContent = T(live ? 'jsonfile-about-live' : 'jsonfile-about');
    $('raw').href = src;
    nameKinds(T, texts);
    show(await (await api(src)).text(), live ? src : src.replace(/^\/(rulebook|concept-rulebook|sdlaf-rulebook)\//, (_, d) => ({ rulebook: 'effortless-rulebook/', 'concept-rulebook': 'concept-rulebook/', 'sdlaf-rulebook': 'talismans-southpark-sdlaf/effortless-rulebook/' })[d]));
  })().catch((e) => { console.error(e); $('status').textContent = e.message; $('status').classList.add('bad'); });
})();
