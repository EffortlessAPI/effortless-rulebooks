// The rulebook admin: every table of the rulebook as a grid. Stored values are
// editable and go straight to the live rows; computed values are shown as the
// chosen engine computes them. Save writes the rows back into the rulebook file.
(function () {
  const $ = (id) => document.getElementById(id);
  const { esc, nameKinds } = window.RulebookAdmin;   // shared with the other pages
  const MAX_ROWS = 200, MAX_OPTIONS = 80;
  let texts = {}, live = {}, tables = [], current = null, rows = [], explainerReady = false;
  // The header every page wears: the views, and the rulebook bar acting on the ontology form.
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 2, part: 'ontology', form: 'ontology',
    onEngine: async () => { if ($('show-computed').checked) await loadTable(current); },
    reload: async () => { await loadTables(); if (current) await loadTable(current); },
  });
  const T = (key, values) => {
    if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}"`);
    return values ? texts[key].replace(/\{(\w+)\}/g, (_, k) => values[k]) : texts[key];
  };

  async function api(method, url, body, raw) {
    const headers = raw ? {} : { 'content-type': 'application/json' };
    headers['X-ERB-Backend'] = H.engine();
    const res = await fetch(url, { method, headers, body: raw || (body ? JSON.stringify(body) : undefined) });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `${method} ${url} answered ${res.status}`);
    return json;
  }
  const say = H.say;
  const busy = async (fn) => {
    document.body.classList.add('busy');
    try { return await fn(); } catch (e) { console.error(e); say(e.message, true); } finally { document.body.classList.remove('busy'); }
  };

  // ---------------------------------------------------------------- tables and the grid
  async function loadTables() {
    const r = await api('GET', '/api/admin/tables');
    tables = r.tables;
    live = await api('GET', '/api/rows');
    texts = Object.fromEntries(live.PageTexts.map((x) => [x.PageTextId, x.Text]));
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    nameKinds(T, texts);
    document.title = T('form-switch-ontology');
    $('filter').placeholder = T('admin-filter');
    $('tables').innerHTML = tables.map((t) =>
      `<button type="button" data-table="${esc(t.name)}" aria-pressed="${current === t.name}">${esc(t.name)} <span>${t.rowCount}</span></button>`).join('');
  }
  async function loadTable(name) {
    current = name;
    const computed = $('show-computed').checked ? '1' : '0';
    const r = await api('GET', `/api/admin/tables/${encodeURIComponent(name)}?computed=${computed}`);
    rows = r.rows;
    for (const b of document.querySelectorAll('[data-table]')) b.setAttribute('aria-pressed', String(b.dataset.table === name));
    $('table-name').textContent = name;
    $('table-description').textContent = r.table.description;
    renderGrid(r.table);
  }

  function editor(table, field, row, key) {
    const value = row[field.name];
    const attrs = `data-field="${esc(field.name)}" data-key="${esc(key)}"`;
    if (field.name === table.key) return `<code>${esc(value)}</code>`;
    if (field.datatype === 'boolean') return `<input type="checkbox" ${attrs}${value ? ' checked' : ''}>`;
    if (field.type === 'relationship') {
      const target = tables.find((t) => t.name === field.relatedTo);
      const options = (live[field.relatedTo] || []).map((r) => String(r[target.key]));
      if (options.length <= MAX_OPTIONS) {
        return `<select ${attrs}><option value=""></option>${options.map((o) => `<option${o === String(value ?? '') ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
      }
    }
    const type = field.datatype === 'integer' || field.datatype === 'number' ? 'number' : 'text';
    return `<input type="${type}" ${attrs} value="${esc(value)}">`;
  }

  function renderGrid(table) {
    const showComputed = $('show-computed').checked;
    const fields = table.fields.filter((f) => f.stored || showComputed);
    const needle = $('filter').value.trim().toLowerCase();
    const matching = needle ? rows.filter((row) => fields.some((f) => String(row[f.name] ?? '').toLowerCase().includes(needle))) : rows;
    const shown = matching.slice(0, MAX_ROWS);
    $('row-count').textContent = T('admin-rows', { shown: shown.length, total: rows.length });
    const head = '<thead><tr><th></th>' + fields.map((f) =>
      `<th class="${f.stored ? '' : 'computed'}" title="${esc(f.description)}${f.formula ? `\n${esc(f.formula)}` : ''}">${esc(f.name)}<small>${esc(f.stored ? f.datatype : f.type)}</small></th>`).join('') + '</tr></thead>';
    const body = shown.map((row) => {
      const key = String(row[table.key]);
      return `<tr><td><button type="button" class="x" data-delete="${esc(key)}">${esc(T('admin-delete-row'))}</button></td>` + fields.map((f) =>
        f.stored ? `<td>${editor(table, f, row, key)}</td>`
                 : `<td class="computed"><span data-er-dag="${esc(table.name)}.${esc(f.name)}" data-er-row="${esc(key)}">${esc(row[f.name])}</span></td>`).join('') + '</tr>';
    }).join('');
    $('grid').innerHTML = head + '<tbody>' + body + '</tbody>';
    if (showComputed && window.EffortlessExplainer) {
      if (!explainerReady) { window.EffortlessExplainer.init({ mode: 'modal', corner: 'bottom-right' }); explainerReady = true; }
      else window.EffortlessExplainer.enhanceCells(document);
      window.EffortlessExplainer.setRows(live);
    }
  }
  const tableNow = () => tables.find((t) => t.name === current);

  async function afterWrite(result) {
    if (result && result.candidates && (result.candidates.added || result.candidates.removed)) say(T('admin-candidates', result.candidates));
    await loadTables();
    await loadTable(current);
    await H.refresh();   // the bar's count of what is unsaved
  }

  // ---------------------------------------------------------------- events
  document.addEventListener('click', (e) => {
    // Only the table list's buttons open a table: a click anywhere else (a box of the grid) must not redraw it.
    const t = e.target.closest('#tables [data-table],#grid [data-delete]');
    if (!t) return;
    if (t.dataset.table) busy(() => loadTable(t.dataset.table));
    else if (t.dataset.delete !== undefined) busy(async () => afterWrite(await api('DELETE', `/api/admin/tables/${encodeURIComponent(current)}/rows/${encodeURIComponent(t.dataset.delete)}`)));
  });
  $('grid').addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.field === undefined) return;
    const value = t.type === 'checkbox' ? t.checked : t.value;
    if (t.dataset.key === '') return;   // the new-row line is sent as a whole by its Add button
    say('');
    busy(async () => afterWrite(await api('PATCH', `/api/admin/tables/${encodeURIComponent(current)}/rows/${encodeURIComponent(t.dataset.key)}`, { [t.dataset.field]: value })));
  });
  $('add-row').addEventListener('click', () => {
    const table = tableNow();
    if ($('new-row')) return;
    const cells = table.fields.filter((f) => f.stored || $('show-computed').checked).map((f) => {
      if (!f.stored) return '<td class="computed"></td>';
      if (f.name === table.key) return `<td><input type="text" data-new="${esc(f.name)}" placeholder="${esc(f.name)}"></td>`;
      return `<td>${editor(table, f, {}, '').replace(/data-field=/g, 'data-new=')}</td>`;
    }).join('');
    $('grid').querySelector('tbody').insertAdjacentHTML('afterbegin', `<tr id="new-row"><td><button type="button" class="primary" id="new-row-add">${esc(T('admin-add-row'))}</button></td>${cells}</tr>`);
    $('new-row-add').addEventListener('click', () => {
      const values = {};
      for (const input of $('new-row').querySelectorAll('[data-new]')) values[input.dataset.new] = input.type === 'checkbox' ? input.checked : input.value;
      busy(async () => afterWrite(await api('POST', `/api/admin/tables/${encodeURIComponent(current)}/rows`, values)));
    });
  });
  $('filter').addEventListener('input', () => renderGrid(tableNow()));
  $('show-computed').addEventListener('change', () => busy(() => loadTable(current)));
  (async () => {
    await H.ready;
    await loadTables();
    await loadTable(tables.find((t) => t.name === 'Statements') ? 'Statements' : tables[0].name);
  })().catch((e) => { console.error(e); say(e.message, true); });
})();
