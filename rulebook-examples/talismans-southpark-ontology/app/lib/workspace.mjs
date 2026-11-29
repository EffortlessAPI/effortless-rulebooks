// The live rows: the rulebook's stored rows as they are right now, with every
// edit the page or the admin has made since the last save. Every engine computes
// from these rows; Save writes them back to the rulebook file.
import { readHub, storedRows, writeHub, hashOnDisk, contentOf } from './hub.mjs';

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
  // nextVersion(current, hub, rows): the number a Save that changes the file to these rows takes
  // (one more, by default; the app's is the number of the version that says the same, if one does).
  // onSaved(hub): told of each Save that made the file a new version (the app keeps it as one).
  constructor(hubPath, { nextVersion = (current) => current + 1, onSaved = () => {} } = {}) {
    this.hubPath = hubPath;
    this.nextVersion = nextVersion;
    this.onSaved = onSaved;
    this.version = 0;
    this.tableVersion = {};
    this.reload();
  }

  reload() { this.use(readHub(this.hubPath)); }

  use(hub) {
    this.hub = hub;
    this.tables = hub.tables;
    this.data = storedRows(hub);
    this.saved = storedRows(hub);
    this.index = {};
    for (const name of Object.keys(this.tables)) { this.reindex(name); this.touch(name); }
  }

  // The file was saved from outside this app (its rulebook editor, or by hand) and nothing is
  // unsaved here: the rows it holds now are the rows. Says the version this app had, and whether
  // the file reads differently from what was loaded before (a rewrite that changed nothing does not).
  // A file with no version, or one that does not parse, is refused and nothing here changes.
  // undo puts back what was loaded before, for a caller whose next step fails.
  takeFile() {
    const loaded = this.hub, was = this.rulebookVersion(), before = contentOf(loaded);
    const hub = readHub(this.hubPath);
    const row = (hub.doc.__meta__?.data || []).find((r) => r.MetaKey === VERSION_KEY);
    if (!row || !isVersion(row.StringValue)) throw new Error(`${this.hubPath} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
    this.use(hub);
    return { was, edited: contentOf(hub) !== before, undo: () => this.use(loaded) };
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

  // A write that fails half way is undone: take a snapshot before, restore it on error.
  snapshot() { return structuredClone(this.data); }
  restore(snapshot) {
    this.data = snapshot;
    for (const name of Object.keys(this.tables)) { this.reindex(name); this.touch(name); }
  }

  // What differs from the rulebook file: rows added, removed, and fields changed.
  changes() {
    const out = { total: 0, tables: {} };
    for (const [name, t] of Object.entries(this.tables)) {
      const before = new Map(this.saved[name].map((row) => [String(row[t.key]), row]));
      const added = [], changed = [];
      for (const row of this.data[name]) {
        const key = String(row[t.key]);
        const old = before.get(key);
        if (!old) { added.push(key); continue; }
        before.delete(key);
        const fields = {};
        for (const f of t.stored) if ((old[f] ?? null) !== (row[f] ?? null)) fields[f] = [old[f] ?? null, row[f] ?? null];
        if (Object.keys(fields).length) changed.push({ key, fields });
      }
      const removed = [...before.keys()];
      const count = added.length + changed.length + removed.length;
      if (count) { out.tables[name] = { added, changed, removed }; out.total += count; }
    }
    return out;
  }

  hubHashOnDisk() { return hashOnDisk(this.hubPath); }
  hubChangedOnDisk() { return this.hubHashOnDisk() !== this.hub.hash; }

  // The rulebook file's version: the number its __meta__ carries, which a reader quotes to
  // name the file they saw. It belongs to the file, so it is stamped by the one writer (save).
  rulebookVersion() {
    const row = this.get('__meta__', VERSION_KEY);
    const n = row && isVersion(row.StringValue) ? Number(row.StringValue) : NaN;
    if (!Number.isInteger(n)) throw new Error(`${this.hubPath} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
    return n;
  }

  // Writes the rows into the file. A save that changes it is the file's next version; a save
  // the file refuses (it changed on disk) is none. Returns how many rows the save changed.
  // edited: the file was just taken as someone saved it from outside, with the version number
  // left as it was; that edit is the next version too, though no row differs from the file now.
  // number: the version the file is to be (switching to a version that already exists).
  // overwrite: the file changed on disk and the reader chose to keep this app's version over it.
  save({ edited = false, number, overwrite = false } = {}) {
    const changed = this.changes().total;
    const row = this.get('__meta__', VERSION_KEY);
    const was = this.rulebookVersion();
    const to = number ?? (changed > 0 || edited ? this.nextVersion(was, this.hub, this.data) : was);
    const stamp = to !== was;
    if (stamp) { row.StringValue = String(to); this.touch('__meta__'); }
    try {
      this.hub = writeHub(this.hub, this.data, { overwrite });
    } catch (e) {
      if (stamp) { row.StringValue = String(was); this.touch('__meta__'); }
      throw e;
    }
    this.tables = this.hub.tables;
    this.saved = storedRows(this.hub);
    if (stamp || changed) this.onSaved(this.hub);
    return changed;
  }
}
