// The live rows: the rulebook's stored rows as they are right now, with every
// edit the page or the admin has made since the last save. Every engine computes
// from these rows. What they are compared with (saved) is the version they are at:
// version 1 is the rulebook file, a later one a Save kept in the app's database
// (lib/versions.mjs). Only Make v1 writes the file (writeFile).
import crypto from 'node:crypto';
import { readHub, storedRows, writeHub, hashOnDisk, contentOf } from './hub.mjs';
import { isDerivedEntry } from './candidates.mjs';

// The row of __meta__ that names the rulebook file's version, and what a version is.
const VERSION_KEY = 'rulebook-version';
const isVersion = (text) => /^[1-9]\d*$/.test(String(text ?? ''));

function coerce(field, value, table) {
  if (value === undefined) throw new Error(`${table}.${field.name}: no value given`);
  if (value === null || value === '') return null;
  switch (field.datatype) {
    case 'boolean':
      if (typeof value === 'boolean') return value;
      if (value === 'true' || value === 'false') return value === 'true';
      throw new Error(`${table}.${field.name} is true or false, not ${JSON.stringify(value)}`);
    case 'integer': {
      const n = Number(value);
      if (!Number.isInteger(n)) throw new Error(`${table}.${field.name} is a whole number, not ${JSON.stringify(value)}`);
      return n;
    }
    case 'number': case 'decimal': case 'float': {
      const n = Number(value);
      if (!Number.isFinite(n)) throw new Error(`${table}.${field.name} is a number, not ${JSON.stringify(value)}`);
      return n;
    }
    default:
      return String(value);
  }
}

export class Workspace {
  constructor(hubPath) {
    this.hubPath = hubPath;
    this.version = 0;
    this.tableVersion = {};
    this.reload();
  }

  reload() { this.use(readHub(this.hubPath)); }

  use(hub) {
    this.baseline = crypto.randomUUID();
    this.hub = hub;
    this.tables = hub.tables;
    this.data = storedRows(hub);
    this.saved = storedRows(hub);
    this.index = {};
    for (const name of Object.keys(this.tables)) { this.reindex(name); this.touch(name); }
  }

  // The file was saved from outside this app (its rulebook editor, git, or by hand). edited: it reads
  // differently from the file as loaded; its rows are then the rows (the caller makes them version
  // 1), unless keepRows (the reader chose to keep the rows here over it). A rewrite that says the same
  // only becomes the file this app compares with, and the rows stay the version they are at.
  // A file with no version row, or one that does not parse, is refused and nothing here changes.
  // undo puts back what was there before, for a caller whose next step fails.
  takeFile({ keepRows = false } = {}) {
    const before = this.snapshot(), was = contentOf(this.hub);
    const hub = readHub(this.hubPath);
    const row = (hub.doc.__meta__?.data || []).find((r) => r.MetaKey === VERSION_KEY);
    if (!row || !isVersion(row.StringValue)) throw new Error(`${this.hubPath} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
    const edited = contentOf(hub) !== was;
    if (edited && !keepRows) this.use(hub);
    else {
      this.hub = hub;
      this.tables = hub.tables;
      // A table the file has gained since these rows were loaded has no rows here yet: it takes the file's own, so the rows kept are
      // the reader's changes to the tables they had, and every table of the file is there for an engine to be handed (evaluate() refuses a missing one).
      const fileRows = storedRows(hub);
      for (const name of Object.keys(this.tables)) {
        if (Array.isArray(this.data[name])) continue;
        this.data[name] = fileRows[name];
        this.saved[name] = structuredClone(fileRows[name]);
        this.reindex(name);
        this.touch(name);
      }
    }
    return { edited, undo: () => this.restore(before) };
  }

  reindex(name) {
    const key = this.table(name).key;
    this.index[name] = new Map(this.data[name].map((row) => [String(row[key]), row]));
  }

  touch(name) { this.version++; this.tableVersion[name] = this.version; }

  table(name) {
    const t = this.tables[name];
    if (!t) throw new Error(`The rulebook has no table ${name}`);
    return t;
  }

  rows(name) { this.table(name); return this.data[name]; }
  get(name, key) { this.table(name); return this.index[name].get(String(key)) || null; }
  need(name, key) {
    const row = this.get(name, key);
    if (!row) throw new Error(`${name} has no row ${JSON.stringify(key)}`);
    return row;
  }

  checkLinks(name, values) {
    const t = this.table(name);
    for (const [fieldName, value] of Object.entries(values)) {
      const field = t.byName[fieldName];
      if (field.type === 'relationship' && value !== null && !this.get(field.relatedTo, value)) {
        throw new Error(`${name}.${fieldName}: ${field.relatedTo} has no row ${JSON.stringify(value)}`);
      }
    }
  }

  clean(name, values, { partial }) {
    const t = this.table(name);
    const out = {};
    for (const [fieldName, value] of Object.entries(values)) {
      const field = t.byName[fieldName];
      if (!field) throw new Error(`${name} has no field ${fieldName}`);
      if (!field.stored) throw new Error(`${name}.${fieldName} is computed (${field.type}); it cannot be written`);
      out[fieldName] = coerce(field, value, name);
    }
    if (!partial) for (const f of t.stored) if (!(f in out)) out[f] = null;
    return out;
  }

  // The rulebook file's version row belongs to the file, not to the rows: it is never removed,
  // never a word, and rows loaded from elsewhere (a workbook, a concept rulebook) do not bring theirs.
  isVersionRow(name, key) { return name === '__meta__' && String(key) === VERSION_KEY; }

  patch(name, key, values) {
    const t = this.table(name);
    const row = this.need(name, key);
    const clean = this.clean(name, values, { partial: true });
    if (this.isVersionRow(name, key) && 'StringValue' in clean && !isVersion(clean.StringValue)) {
      throw new Error(`The rulebook's version is a whole number, 1 or more; ${JSON.stringify(clean.StringValue)} is not`);
    }
    if (t.key in clean && String(clean[t.key]) !== String(key)) throw new Error(`${name}: a row's key (${t.key}) cannot be changed; delete the row and add another`);
    this.checkLinks(name, clean);
    Object.assign(row, clean);
    this.touch(name);
    return row;
  }

  insert(name, values) {
    const t = this.table(name);
    const clean = this.clean(name, values, { partial: false });
    const key = clean[t.key];
    if (key === null) throw new Error(`${name}: a new row needs a value in its key field ${t.key}`);
    if (this.get(name, key)) throw new Error(`${name} already has a row ${JSON.stringify(key)}`);
    this.checkLinks(name, clean);
    this.data[name].push(clean);
    this.index[name].set(String(key), clean);
    this.touch(name);
    return clean;
  }

  // Many rows at once, links checked after all of them are in (rows may point at each other).
  insertMany(name, rowsToAdd) {
    const t = this.table(name);
    const cleaned = rowsToAdd.map((values) => this.clean(name, values, { partial: false }));
    for (const row of cleaned) {
      const key = row[t.key];
      if (key === null) throw new Error(`${name}: a new row needs a value in its key field ${t.key}`);
      if (this.get(name, key)) throw new Error(`${name} already has a row ${JSON.stringify(key)}`);
      this.data[name].push(row);
      this.index[name].set(String(key), row);
    }
    if (cleaned.length) this.touch(name);
    return cleaned.length;
  }

  remove(name, key) {
    this.need(name, key);
    if (this.isVersionRow(name, key)) throw new Error("The rulebook's version row cannot be removed: every page reads it");
    this.data[name] = this.data[name].filter((row) => String(row[this.table(name).key]) !== String(key));
    this.index[name].delete(String(key));
    this.touch(name);
  }

  removeMany(name, keys) {
    if (!keys.length) return 0;
    if (keys.some((k) => this.isVersionRow(name, k))) throw new Error("The rulebook's version row cannot be removed: every page reads it");
    const gone = new Set(keys.map(String));
    const key = this.table(name).key;
    this.data[name] = this.data[name].filter((row) => !gone.has(String(row[key])));
    for (const k of gone) this.index[name].delete(k);
    this.touch(name);
    return gone.size;
  }

  replaceAll(rows) {
    const version = structuredClone(this.get('__meta__', VERSION_KEY));
    for (const name of Object.keys(this.tables)) {
      if (!Array.isArray(rows[name])) throw new Error(`No rows given for table ${name}`);
      const t = this.table(name);
      const saved = new Map(this.saved[name].map((row) => [String(row[t.key]), row]));
      this.data[name] = rows[name].map((row) => {
        const cleaned = this.clean(name, Object.fromEntries(t.stored.map((f) => [f, row[f] ?? null])), { partial: false });
        // A blank is a blank: where the rulebook file spells one "" it stays "", so rows that
        // came back unchanged (an Excel import) are not reported, or saved, as edits.
        const was = saved.get(String(cleaned[t.key]));
        if (was) for (const f of t.stored) if (cleaned[f] === null && was[f] === '') cleaned[f] = '';
        return cleaned;
      });
      if (name === '__meta__' && version) {
        const at = this.data[name].findIndex((row) => row.MetaKey === VERSION_KEY);
        if (at < 0) this.data[name].push(version); else this.data[name][at] = version;
      }
      this.reindex(name);
      this.touch(name);
    }
  }

  // A write that fails half way is undone: take a snapshot before, restore it on error. It holds
  // the rows, the version they are compared with and the file as loaded.
  snapshot() { return { data: structuredClone(this.data), saved: this.saved, hub: this.hub, baseline: this.baseline, versions: { ...this.tableVersion } }; }
  restore({ data, saved, hub, baseline }) {
    if (baseline) this.baseline = baseline;
    this.hub = hub;
    this.tables = hub.tables;
    this.saved = saved;
    this.setRows(data);
  }
  setRows(data) {
    this.data = data;
    for (const name of Object.keys(this.tables)) { this.reindex(name); this.touch(name); }
  }

  // What a write changed, row by row, against a snapshot taken before it: [{ table, key, before, after, index }]
  // (before is null where the write added the row, after where it removed it; index is where the row stands:
  // in the snapshot for a row taken away, now for a row added). Applied the other way (applyEntries) it takes the
  // write back. Only tables that were touched since are compared.
  diffSince({ data, versions }) {
    const out = [];
    for (const [name, t] of Object.entries(this.tables)) {
      if (this.tableVersion[name] === versions[name]) continue;
      const before = new Map(data[name].map((row, index) => [String(row[t.key]), { row, index }]));
      this.data[name].forEach((row, index) => {
        const key = String(row[t.key]), old = before.get(key);
        before.delete(key);
        if (!old) out.push({ table: name, key, before: null, after: structuredClone(row), index });
        else if (t.stored.some((f) => (old.row[f] ?? null) !== (row[f] ?? null))) out.push({ table: name, key, before: old.row, after: structuredClone(row), index });
      });
      for (const [key, { row, index }] of before) out.push({ table: name, key, before: row, after: null, index });
    }
    return out;
  }

  // Take a write back (undo: true) or do it again: each row goes to the state the entry says (a row that was added
  // is removed, one that was removed comes back where it stood). The rows are the live rows: this is an edit like
  // any other, and the baseline (what is saved) is not touched.
  applyEntries(entries, undo) {
    const touched = new Set();
    for (const e of undo ? [...entries].reverse() : entries) {
      const t = this.table(e.table), rows = this.data[e.table], target = undo ? e.before : e.after;
      const at = rows.findIndex((r) => String(r[t.key]) === e.key);
      if (target === null) { if (at >= 0) rows.splice(at, 1); }
      else if (at >= 0) rows[at] = structuredClone(target);
      else rows.splice(Math.min(e.index ?? rows.length, rows.length), 0, structuredClone(target));
      touched.add(e.table);
    }
    for (const name of touched) { this.reindex(name); this.touch(name); }
  }

  // What differs from the version the rows are at: rows added, removed, and fields changed. total counts every row (it
  // is what makes the rows unsaved); mine counts only the rows the reader changed, and a table's derived (when it has any) lists
  // the keys of the others: the candidates the rules read, which the app adds and takes away to match (isDerivedEntry, the
  // one rule Undo and Redo describe a change by). A message that says how many rows a change made says mine: a
  // LinkML import of two records said "Imported 470 changed rows" (2026-12-11).
  changes() {
    const out = { total: 0, mine: 0, tables: {} };
    for (const [name, t] of Object.entries(this.tables)) {
      const before = new Map(this.saved[name].map((row) => [String(row[t.key]), row]));
      const added = [], changed = [], derived = [];
      for (const row of this.data[name]) {
        const key = String(row[t.key]);
        const old = before.get(key);
        if (!old) { added.push(key); if (isDerivedEntry({ table: name, before: null, after: row })) derived.push(key); continue; }
        before.delete(key);
        const fields = {};
        for (const f of t.stored) if ((old[f] ?? null) !== (row[f] ?? null)) fields[f] = [old[f] ?? null, row[f] ?? null];
        if (Object.keys(fields).length) { changed.push({ key, fields }); if (isDerivedEntry({ table: name, before: old, after: row })) derived.push(key); }
      }
      const removed = [...before.keys()];
      for (const [key, old] of before) if (isDerivedEntry({ table: name, before: old, after: null })) derived.push(key);
      const count = added.length + changed.length + removed.length;
      if (count) { out.tables[name] = { added, changed, removed, ...(derived.length ? { derived } : {}) }; out.total += count; out.mine += count - derived.length; }
    }
    return out;
  }

  hubHashOnDisk() { return hashOnDisk(this.hubPath); }
  hubChangedOnDisk() { return this.hubHashOnDisk() !== this.hub.hash; }

  // The version the rows are at: the number the rows' __meta__ carries (stamped by settle).
  rulebookVersion() {
    const row = this.get('__meta__', VERSION_KEY);
    const n = row && isVersion(row.StringValue) ? Number(row.StringValue) : NaN;
    if (!Number.isInteger(n)) throw new Error(`${this.hubPath} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
    return n;
  }

  // The rows are the version numbered so (a Save kept them, or a version was switched to): the
  // version row says the number, and nothing is unsaved.
  settle(number) {
    this.baseline = crypto.randomUUID();
    const row = this.get('__meta__', VERSION_KEY);
    if (!row) throw new Error(`${this.hubPath} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
    if (row.StringValue !== String(number)) { row.StringValue = String(number); this.touch('__meta__'); }
    this.saved = structuredClone(this.data);
  }

  // Discard: the rows of the version they are at, as it was saved.
  discard() { this.baseline = crypto.randomUUID(); this.setRows(structuredClone(this.saved)); }

  // Make v1: the rows written into the rulebook file as its version 1 (the one writer of the file).
  // A file that changed on disk since it was loaded is someone else's edit and is refused.
  writeFile() {
    const row = this.get('__meta__', VERSION_KEY), was = row?.StringValue, saved = this.saved;
    this.settle(1);
    try {
      this.hub = writeHub(this.hub, this.data);
    } catch (e) {
      row.StringValue = was;
      this.saved = saved;
      this.touch('__meta__');
      throw e;
    }
    this.tables = this.hub.tables;
    this.saved = storedRows(this.hub);
  }
}
