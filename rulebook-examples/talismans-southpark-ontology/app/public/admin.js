// The rulebook admin: every table of the rulebook as a grid, the ontology's own tables first. Stored values are
// editable and go straight to the live rows; computed values are shown as the
// chosen engine computes them. Save keeps the rows as the next version, in the app's database.
(function () {
  const $ = (id) => document.getElementById(id);
  const RA = window.RulebookAdmin;
  const { esc, nameKinds, isMeta } = window.RulebookAdmin;   // shared with the other pages (isMeta: the rulebook's bookkeeping tables)
  const MAX_ROWS = 200, MAX_OPTIONS = 80;
  let texts = {}, live = {}, tables = [], current = null, rows = [], explainerReady = false;
  // A table's own filters: one pick per field that links to another table, and which facts are linked.
  let facets = {}, status = 'linked', facetsFor = null, showMeta = false, otherOpen = false;
  // A table whose rows say whether each holds (Statements) gets the linked / stated / concluded filter.
  const hasStatus = (table) => !!table && table.fields.some((f) => f.name === 'Holds' && !f.stored);
  // The header every page wears: the four tabs, Save, the engine, and More for the ontology form.
  const H = window.RulebookAdmin.header({
    el: $('app-header'), step: 2, form: 'ontology',
    onEngine: async () => { if ($('show-computed').checked) await loadTable(current); },
    reload: async () => { await loadTables(); if (current) await loadTable(current); },
  });
  const T = (key, values) => {
    if (texts[key] == null) throw new Error(`The rulebook has no page text "${key}": the app was started before this page was made, so stop it and start it again (./start.sh)`);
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
    const r = await api('GET', '/api/town-admin/tables');
    tables = r.tables;
    live = await api('GET', '/api/rows');
    texts = Object.fromEntries(live.PageTexts.map((x) => [x.PageTextId, x.Text]));
    for (const el of document.querySelectorAll('[data-text]')) el.textContent = T(el.dataset.text);
    nameKinds(T, texts);
    document.title = T('form-switch-ontology');
    $('filter').placeholder = T('admin-filter');
    // The ontology's own tables come first. Which ones they are is a row of the rulebook (__meta__, ontology-tables);
    // the tables that run the page and its reasoning are in a section that opens when it is asked for, and the
    // rulebook's bookkeeping (the meta tables) is behind its switch inside that section.
    const named = (live.__meta__ || []).find((m) => m.MetaKey === 'ontology-tables');
    if (!named) throw new Error('The rulebook has no __meta__ row "ontology-tables"');
    const ontology = JSON.parse(named.JsonValue).map((name) => {
      const table = tables.find((t) => t.name === name);
      if (!table) throw new Error(`__meta__ ontology-tables names "${name}", and the rulebook has no such table`);
      return table;
    });
    const other = tables.filter((t) => !isMeta(t.name) && !ontology.includes(t));
    const meta = tables.filter((t) => isMeta(t.name));
    const button = (t) => `<button type="button" data-table="${esc(t.name)}" aria-pressed="${current === t.name}">${esc(t.name)} <span>${t.rowCount}</span></button>`;
    const open = otherOpen || (!!current && !ontology.some((t) => t.name === current));   // the table being shown is never folded away
    $('tables').innerHTML = `<p class="group-title">${esc(T('admin-ontology-tables'))}</p>` + ontology.map(button).join('')
      + `<details id="other-tables"${open ? ' open' : ''}><summary>${esc(T('admin-other-tables', { count: other.length }))}</summary><div class="more-tables">`
      + other.map(button).join('')
      + (meta.length ? `<label class="inline"><input type="checkbox" id="show-meta"${showMeta ? ' checked' : ''}> <span>${esc(T('admin-show-meta', { count: meta.length }))}</span></label>` : '')
      + meta.filter((t) => showMeta || t.name === current).map(button).join('')
      + '</div></details>';
  }
  // The pick lists and the fact filter belong to the table shown; they are drawn again only when the table changes.
  function drawFacets(table) {
    if (facetsFor === table.name) return;
    facetsFor = table.name; facets = {}; status = 'linked';
    const picks = table.fields.filter((f) => f.stored && f.type === 'relationship').map((f) => {
      const values = [...new Set(rows.map((r) => String(r[f.name] ?? '')).filter(Boolean))].sort();
      return values.length > 1 && values.length <= MAX_OPTIONS
        ? `<select data-facet="${esc(f.name)}" aria-label="${esc(f.name)}"><option value="">${esc(T('admin-any', { field: f.name }))}</option>${values.map((v) => `<option>${esc(v)}</option>`).join('')}</select>` : '';
    }).join('');
    const kinds = ['linked', 'stated', 'concluded', 'unlinked', 'all'];
    $('facets').innerHTML = (hasStatus(table)
      ? `<select id="status" aria-label="${esc(T('admin-status'))}">${kinds.map((k) => `<option value="${k}">${esc(T('admin-status-' + k))}</option>`).join('')}</select>` : '') + picks;
  }
  // Whether a row passes the table's own filters (a value a computed field holds is blank when the fact does not hold).
  const passes = (table, row) => {
    for (const [field, value] of Object.entries(facets)) if (value && String(row[field] ?? '') !== value) return false;
    if (!hasStatus(table)) return true;
    if (status === 'linked') return !!row.Holds;
    if (status === 'stated') return !!row.IsInEffect;
    if (status === 'concluded') return !!row.IsConclusion;
    if (status === 'unlinked') return !row.Holds;
    return true;
  };
  async function loadTable(name) {
    current = name;
    RA.remember('admin:@table', name);
    const computed = $('show-computed').checked || hasStatus(tables.find((t) => t.name === name)) ? '1' : '0';
    const r = await api('GET', `/api/town-admin/tables/${encodeURIComponent(name)}?computed=${computed}`);
    rows = r.rows;
    for (const b of document.querySelectorAll('[data-table]')) b.setAttribute('aria-pressed', String(b.dataset.table === name));
    $('table-name').textContent = name;
    $('table-description').textContent = r.table.description;
    drawFacets(r.table);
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
    const own = rows.filter((row) => passes(table, row));
    const matching = needle ? own.filter((row) => fields.some((f) => String(row[f.name] ?? '').toLowerCase().includes(needle))) : own;
    const shown = matching.slice(0, MAX_ROWS);
    $('row-count').textContent = T('admin-rows', { shown: shown.length, total: rows.length });
    const head = '<thead><tr>' + RA.rowOf('<th class="row-end"></th>', fields.map((f, i) =>
      `<th class="${f.stored ? '' : 'computed'}${RA.pin(i)}" title="${esc(f.description)}${f.formula ? `\n${esc(f.formula)}` : ''}">${esc(f.name)}<small>${esc(f.stored ? f.datatype : f.type)}</small></th>`).join('')) + '</tr></thead>';
    const body = shown.map((row) => {
      const key = String(row[table.key]);
      return '<tr>' + RA.rowOf(RA.binCell(key, T('admin-delete-row')), fields.map((f, i) =>
        f.stored ? `<td class="${RA.pin(i).trim()}">${editor(table, f, row, key)}</td>`
                 : `<td class="computed${RA.pin(i)}"><span data-er-dag="${esc(table.name)}.${esc(f.name)}" data-er-row="${esc(key)}">${esc(row[f.name])}</span></td>`).join('')) + '</tr>';
    }).join('');
    $('grid').innerHTML = head + '<tbody>' + body + '</tbody>';
    $('grid').closest('.scroll').dataset.scrollKey = `admin:${table.name}`;
    RA.restoreScroll();
    if (showComputed && window.EffortlessExplainer) {
      if (!explainerReady) { window.EffortlessExplainer.init({ mode: 'modal', corner: 'bottom-right' }); explainerReady = true; }
      else window.EffortlessExplainer.enhanceCells(document);
      window.EffortlessExplainer.setRows(live);
    }
  }
  const tableNow = () => tables.find((t) => t.name === current);
  // Inside a stop: whoever the town's graph picked filters this table to them, by the first of its pick lists that
  // offers them (a fact's subject; for a class, its object); a click on the graph's canvas takes the filter off. A
  // table with no such pick list is searched for them instead, as any page is.
  let pickedBy = null;
  window.erbReveal = ({ id, label }) => {
    const list = (field) => $('facets').querySelector(`select[data-facet="${CSS.escape(field)}"]`);
    if (pickedBy) { facets[pickedBy] = ''; if (list(pickedBy)) list(pickedBy).value = ''; pickedBy = null; }
    const offers = id ? [...$('facets').querySelectorAll('select[data-facet]')].find((s) => [...s.options].some((o) => o.value === String(id))) : null;
    if (offers) { pickedBy = offers.dataset.facet; offers.value = String(id); facets[pickedBy] = String(id); }
    renderGrid(tableNow());
    RA.reveal(offers ? {} : { id, label });
  };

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
    else if (t.dataset.delete !== undefined) busy(async () => afterWrite(await api('DELETE', `/api/town-admin/tables/${encodeURIComponent(current)}/rows/${encodeURIComponent(t.dataset.delete)}`)));
  });
  $('grid').addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.field === undefined) return;
    const value = t.type === 'checkbox' ? t.checked : t.value;
    if (t.dataset.key === '') return;   // the new-row line is sent as a whole by its Add button
    say('');
    busy(async () => afterWrite(await api('PATCH', `/api/town-admin/tables/${encodeURIComponent(current)}/rows/${encodeURIComponent(t.dataset.key)}`, { [t.dataset.field]: value })));
  });
  $('add-row').addEventListener('click', () => {
    const table = tableNow();
    if ($('new-row')) return;
    const cells = table.fields.filter((f) => f.stored || $('show-computed').checked).map((f) => {
      if (!f.stored) return '<td class="computed"></td>';
      // A key made from other fields (the server says which: keyFrom) is shown as it will be, not typed.
      if (f.name === table.key) return `<td><input type="text" data-new="${esc(f.name)}" placeholder="${esc(f.name)}"${table.keyFrom ? ' readonly tabindex="-1"' : ''}></td>`;
      return `<td>${editor(table, f, {}, '').replace(/data-field=/g, 'data-new=')}</td>`;
    }).join('');
    $('grid').querySelector('tbody').insertAdjacentHTML('afterbegin', `<tr id="new-row">${RA.rowOf(`<td class="row-end"><button type="button" class="primary" id="new-row-add">${esc(T('admin-add-row'))}</button></td>`, cells)}</tr>`);
    // How a new row of this table starts (the server says: newRow), then a link with one thing to choose is chosen
    // (the one graph there is).
    for (const [name, value] of Object.entries(table.newRow || {})) {
      const input = $('new-row').querySelector(`[data-new="${CSS.escape(name)}"]`);
      if (input && input.type === 'checkbox') input.checked = value === true; else if (input) input.value = value;
    }
    for (const select of $('new-row').querySelectorAll('select[data-new]')) if (select.options.length === 2) select.selectedIndex = 1;
    if (table.keyFrom) {
      const part = (names) => names.map((n) => $('new-row').querySelector(`[data-new="${CSS.escape(n)}"]`)?.value).find((v) => v);
      const key = () => { const said = table.keyFrom.parts.map(part); $('new-row').querySelector(`[data-new="${CSS.escape(table.key)}"]`).value = said.every(Boolean) ? said.join(table.keyFrom.separator) : ''; };
      $('new-row').addEventListener('input', key);
      $('new-row').addEventListener('change', key);
    }
    $('new-row-add').addEventListener('click', () => {
      const values = {};
      for (const input of $('new-row').querySelectorAll('[data-new]')) values[input.dataset.new] = input.type === 'checkbox' ? input.checked : input.value;
      busy(async () => afterWrite(await api('POST', `/api/town-admin/tables/${encodeURIComponent(current)}/rows`, values)));
    });
  });
  $('tables').addEventListener('change', (e) => { if (e.target.id === 'show-meta') { showMeta = e.target.checked; busy(loadTables); } });
  // (toggle does not bubble: it is heard on its way down) The section stays as the reader left it when the list is drawn again.
  $('tables').addEventListener('toggle', (e) => { if (e.target.id === 'other-tables') otherOpen = e.target.open; }, true);
  $('facets').addEventListener('change', (e) => {
    if (e.target.id === 'status') status = e.target.value; else facets[e.target.dataset.facet] = e.target.value;
    renderGrid(tableNow());
  });
  $('filter').addEventListener('input', () => renderGrid(tableNow()));
  $('show-computed').addEventListener('change', () => busy(() => loadTable(current)));
  (async () => {
    await H.ready;
    await loadTables();
    const kept = RA.recall('admin:@table');
    await loadTable(tables.find((t) => t.name === kept) ? kept : tables.find((t) => t.name === 'Statements') ? 'Statements' : tables[0].name);
  })().catch((e) => { console.error(e); say(e.message, true); });
})();
