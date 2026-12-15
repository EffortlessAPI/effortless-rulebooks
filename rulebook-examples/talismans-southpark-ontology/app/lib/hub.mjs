// The rulebook file (the hub): reading its schema and stored rows, and writing
// stored rows back. The file is the single source of truth; this module never
// computes a value.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const STORED_TYPES = new Set(['raw', 'relationship']);
// Tables of the rulebook whose rows the app keeps in its database, never in this file: the versions
// after version 1 (lib/versions.mjs). The build makes them in every database like any table; here they
// are no part of the town: not read as rows, not hashed, not saved, not mirrored by an engine (each
// engine computes ws.tables), and not handed to Excel or the concept form (rulebookWithRows).
// So are the tables of the people who sign in (the sign-in seed's AppUsers and AppRoles, and each person's Towns: lib/people.mjs), and the rulebook's
// place for the database's own SQL (ERBCustomizations: the sign-in seed's rules, which the build runs): none of them says anything of the town.
export const DATABASE_TABLES = new Set(['RulebookVersions', 'RulebookEdits', 'AppUsers', 'AppRoles', 'Towns', 'ERBCustomizations']);
const hashOf = (text) => crypto.createHash('sha256').update(text).digest('hex');

// A rulebook as the text of its file: standard JSON with single-line leaves (one field or one
// row per line), written by the platform's one layout, scripts/rulebook_layout.py, the same
// text the generated rulebook editor's Save writes. Both of this app's rulebook files go through it.
//
// The document is handed over as a file and the call has a time limit. Save runs this inside the
// server, where it holds up every other request until it ends: on 2026-11-27 the document was
// piped to the script's stdin, twice the script sat waiting for the end of a megabyte that never
// arrived, and the whole app stopped answering for good. Now the worst case is a Save that
// fails and says so. (RULEBOOK_LAYOUT_SCRIPT and RULEBOOK_LAYOUT_LIMIT_MS are for the test of that.)
const LAYOUT = process.env.RULEBOOK_LAYOUT_SCRIPT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../scripts/rulebook_layout.py');
const LAYOUT_LIMIT_MS = Number(process.env.RULEBOOK_LAYOUT_LIMIT_MS || 30000);
export function layOut(doc) {
  // A published stage has neither python3 nor the monorepo's scripts/ folder: the same layout is
  // written here (layOutInNode), and a test holds it byte for byte to the script's.
  if (!fs.existsSync(LAYOUT)) return layOutInNode(doc);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rulebook-layout-'));
  const file = path.join(dir, 'rulebook.json');
  try {
    fs.writeFileSync(file, JSON.stringify(doc), 'utf8');
    execFileSync('python3', [LAYOUT, file], { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8', timeout: LAYOUT_LIMIT_MS });
    return fs.readFileSync(file, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return layOutInNode(doc);
    const why = e.code === 'ETIMEDOUT' ? `it did not finish within ${LAYOUT_LIMIT_MS / 1000} s` : (e.stderr || e.message).trim().split('\n').slice(-2).join(' ');
    throw new Error(`scripts/rulebook_layout.py could not lay out the rulebook: ${why}`);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// scripts/rulebook_layout.py's format_document, for where python3 is not there. The document has
// already been through JSON.stringify on its way to the script, so no number loses its text here.
const META_KEYS = new Set(['$schema', 'Name', 'Description', '_meta']);
const oneLine = (v) => (Array.isArray(v) ? `[${v.map(oneLine).join(', ')}]`
  : v && typeof v === 'object' ? `{${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${oneLine(x)}`).join(', ')}}`
  : JSON.stringify(v));
function indented(v, depth = 0) {
  const pad = '  '.repeat(depth), inner = '  '.repeat(depth + 1);
  if (Array.isArray(v) && v.length) return `[\n${v.map((x) => inner + indented(x, depth + 1)).join(',\n')}\n${pad}]`;
  if (v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length) {
    return `{\n${Object.entries(v).map(([k, x]) => `${inner}${JSON.stringify(k)}: ${indented(x, depth + 1)}`).join(',\n')}\n${pad}}`;
  }
  return oneLine(v);
}
export function layOutInNode(doc) {
  const entries = Object.entries(doc).map(([key, value]) => {
    const isTable = !META_KEYS.has(key) && value && typeof value === 'object' && Array.isArray(value.schema);
    if (!isTable) return `  ${JSON.stringify(key)}: ${indented(value, 1)}`;
    const parts = Object.entries(value).map(([part, inner]) => (
      (part === 'schema' || part === 'data') && Array.isArray(inner) && inner.length
        ? `    ${JSON.stringify(part)}: [\n${inner.map((row) => `      ${oneLine(row)}`).join(',\n')}\n    ]`
        : `    ${JSON.stringify(part)}: ${oneLine(inner)}`));
    return `  ${JSON.stringify(key)}: {\n${parts.join(',\n')}\n  }`;
  });
  return `{\n${entries.join(',\n')}\n}\n`;
}

// The table's key: its first non-nullable field, else its first field (the
// convention the conformance harness's discover_primary_key applies).
function keyField(schema) {
  return (schema.find((f) => f.nullable === false) || schema[0]).name;
}

export function readHub(path) {
  return parseHub(fs.readFileSync(path, 'utf8'), path);
}

// A rulebook's text, read as readHub reads its file (path only names it in what is returned).
export function parseHub(text, path) {
  const doc = JSON.parse(text);
  const tables = {};
  for (const [name, table] of Object.entries(doc)) {
    if (!table || typeof table !== 'object' || !Array.isArray(table.schema) || DATABASE_TABLES.has(name)) continue;
    const fields = table.schema.map((f) => ({
      name: f.name, type: f.type || 'raw', datatype: f.datatype || 'string', nullable: f.nullable !== false,
      relatedTo: f.RelatedTo || null, formula: f.formula || null, description: f.Description || '',
      stored: STORED_TYPES.has(f.type || 'raw'),
    }));
    tables[name] = {
      name, description: table.Description || '', key: keyField(table.schema), fields,
      byName: Object.fromEntries(fields.map((f) => [f.name, f])),
      stored: fields.filter((f) => f.stored).map((f) => f.name),
      computed: fields.filter((f) => !f.stored).map((f) => f.name),
    };
  }
  return { path, text, hash: hashOf(text), doc, tables };
}

// The file as it is on disk right now, as a hash of its text: what tells this app that someone
// else has saved into it. Nothing is parsed, so a file caught half written is still answered for.
export const hashOnDisk = (path) => hashOf(fs.readFileSync(path, 'utf8'));

// What the file says, apart from how it is written: every table's fields and its stored rows.
// Computed copies baked into the rows, the indent, and a blank spelled "" or null do not count,
// so a save that only rewrote the file reads the same as before.
// rows: other rows to read in the file's place (rows not written yet, by table), else the file's.
export function contentOf(hub, rows = storedRows(hub)) {
  const out = {};
  for (const [name, table] of Object.entries(hub.tables)) {
    out[name] = (rows[name] || []).map((row) => Object.fromEntries(table.stored.map((f) => [f, row[f] === '' ? null : row[f] ?? null])));
  }
  return JSON.stringify([Object.values(hub.tables).map((t) => [t.name, t.description, t.fields]), out]);
}

// The rows the file stores: stored fields only. Computed values the build baked
// into the rows are copies and are not read.
export function storedRows(hub) {
  const out = {};
  for (const [name, table] of Object.entries(hub.tables)) {
    out[name] = (hub.doc[name].data || []).map((row) => Object.fromEntries(table.stored.map((f) => [f, row[f] ?? null])));
  }
  return out;
}

// Writes stored rows back into the file (only Make v1 does; see lib/versions.mjs). Schema, descriptions and table order are
// kept as they are. Computed copies are dropped: they belong to the rows that were
// there before, and the build's compile step bakes them again.
// A file that changed on disk since it was loaded is someone else's edit and is refused,
// unless the reader chose to keep this app's version over it (overwrite): the file is then
// written as this app loaded it, with these rows.
export function writeHub(hub, rows, { overwrite = false } = {}) {
  if (!overwrite && hashOnDisk(hub.path) !== hub.hash) {
    throw new Error(`${hub.path} changed on disk since this app loaded it. Choose which version to keep: this app's (saved over the file) or the file's (the unsaved changes here are dropped); this app will not overwrite someone else's edit unasked.`);
  }
  const doc = JSON.parse(hub.text);
  for (const [name, table] of Object.entries(hub.tables)) {
    if (!rows[name]) throw new Error(`No rows given for table ${name}; refusing to blank it in the rulebook`);
    doc[name].data = rows[name].map((row) => Object.fromEntries(table.stored.map((f) => [f, row[f] ?? null])));
  }
  const text = layOut(doc);
  // The rulebook editor watches this file and rebuilds on any write: a Save that changes nothing leaves it alone.
  if (text !== fs.readFileSync(hub.path, 'utf8')) fs.writeFileSync(hub.path, text, 'utf8');
  return readHub(hub.path);
}

// The whole rulebook with the given rows in place of its stored rows: what a
// generator (Excel, OWL...) is handed to build from the live state.
export function rulebookWithRows(hub, rows) {
  const doc = JSON.parse(hub.text);
  for (const name of DATABASE_TABLES) delete doc[name];
  for (const [name, table] of Object.entries(hub.tables)) {
    doc[name].data = rows[name].map((row) => Object.fromEntries(table.stored.map((f) => [f, row[f] ?? null])));
  }
  return doc;
}
