// The execution engines. Each one computes every field of the rulebook from the
// same live rows (the workspace); the page and the admin read whichever one a
// request names. None of them is hand-written logic: Postgres reads the generated
// vw_* views; TypeScript is the generated SDK (effortless-typescript/), imported
// into this process and called with the live rows; OWL runs the generated rules
// through the platform's orchestration/live_substrates.py, the same way the
// conformance harness runs them.
import pg from 'pg';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DATABASE_TABLES } from './hub.mjs';

const norm = (name) => name.toLowerCase().replace(/_/g, '');

// One value in the shape the page expects, whatever the engine's own spelling of it.
// A blank yes/no field stays blank (null): the model is open world, so a fact that
// nothing states or concludes is not known, never false (Statements.Holds). A blank
// number is 0: the project builds every substrate with erbBlankValue=coerce, and the
// engines spell a blank differently.
const NUMERIC = new Set(['integer', 'number', 'decimal', 'float']);
function normalize(value, datatype) {
  const blank = value === null || value === undefined || value === '';
  if (datatype === 'boolean') return blank ? null : (value === true || value === 'true' || value === 't');
  if (NUMERIC.has(datatype)) return blank ? 0 : Number(value);
  return blank ? null : String(value);
}

// One computed value for a page that shows a whole row: like normalize, but a blank number
// stays blank (a person with no age has no age, not 0).
export function display(value, datatype) {
  const blank = value === null || value === undefined || value === '';
  if (NUMERIC.has(datatype)) return blank ? null : Number(value);
  return normalize(value, datatype);
}

function run(cmd, args, { cwd, env, timeoutMs = 240000 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, env, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`${cmd} ${args[0]} did not finish within ${timeoutMs / 1000}s`)); }, timeoutMs);
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', (e) => { clearTimeout(timer); reject(e); });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code !== 0) reject(new Error((err || out).trim().split('\n').slice(-6).join('\n') || `${cmd} exited ${code}`));
      else resolve(out);
    });
  });
}
const runPython = (args, options) => run('python3', args, { env: pythonEnv(), ...options });

// Where the runner is: the platform's orchestration/live_substrates.py where the repository is
// checked out; this project's own copy (app/platform/) where only the project's folder is (a
// published site). The runner finds its neighbours (the OWL runner, the value comparison) from
// its own place, so the copy carries them in the same layout.
const OWN_PLATFORM = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../platform');
export function liveRoot(repoRoot) {
  return !process.env.LIVE_USE_OWN_COPY && fs.existsSync(path.join(repoRoot, 'orchestration/live_substrates.py')) ? repoRoot : OWN_PLATFORM;
}

// The OWL runner needs rdflib and pyoxigraph. Where Python does not have them (a published site
// starts with none), they are installed once into a temporary folder and found through PYTHONPATH.
// A python3 that has them of its own is never handed that folder, and the folder is the python3's own
// (its cache tag, cpython-313): until 2026-12-11 one folder served every python3 on the machine and
// came first on every path, so packages installed there by another python3 (Homebrew's, with none of
// its own) were read before 3.13's own, pyshacl could not be imported, and OWL stopped ("OWL needs the
// Python packages ...") in an app whose Python had everything.
let pydepsDir = null;
const pydeps = () => (pydepsDir ??= path.join(os.tmpdir(), `southpark-pydeps-${execFileSync('python3', ['-c', 'import sys; print(sys.implementation.cache_tag)'], { encoding: 'utf8' }).trim()}`));
let packages = null, ownPackages = false;
export const pythonEnv = () => (ownPackages ? { ...process.env } : { ...process.env, PYTHONPATH: [pydeps(), process.env.PYTHONPATH].filter(Boolean).join(path.delimiter) });
export function ensurePythonPackages() {
  if (!packages) {
    // rdflib and pyoxigraph for the OWL engine; pyshacl (with owlrl) for the town's open- and closed-world readings.
    const check = ['-c', 'import rdflib, pyoxigraph, pyshacl, owlrl'];
    packages = run('python3', check, { env: process.env }).then(() => { ownPackages = true; }, () =>
      run('python3', check, { env: pythonEnv() }).catch(() =>
        run('python3', ['-m', 'pip', 'install', '--quiet', '--target', pydeps(), 'rdflib', 'pyoxigraph', 'pyshacl'], { timeoutMs: 300000 })
          .then(() => run('python3', check, { env: pythonEnv() })))
        .catch((e) => { throw new Error(`OWL needs the Python packages rdflib, pyoxigraph and pyshacl, and they could not be installed here: ${e.message}`); }));
    packages.catch(() => { packages = null; });
  }
  return packages;
}

function select(table, rows, fields, where) {
  let out = rows;
  if (where) out = out.filter((row) => Object.entries(where).every(([f, v]) => normalize(row[f], table.byName[f].datatype) === v));
  const wanted = fields || table.fields.map((f) => f.name);
  for (const f of wanted) if (!table.byName[f]) throw new Error(`${table.name} has no field ${f}`);
  return out.map((row) => Object.fromEntries(wanted.map((f) => [f, normalize(row[f], table.byName[f].datatype)])));
}

// ---------------------------------------------------------------------------
// TypeScript: the generated SDK, imported into this process. A click is one
// evaluate() call over the live rows; nothing is regenerated, spawned or written.
// ---------------------------------------------------------------------------
class TypeScriptSdkEngine {
  constructor({ ws, projectDir }) {
    this.ws = ws;
    this.projectDir = projectDir;
    this.folder = path.join(projectDir, 'effortless-typescript');
    this.sdk = null;          // the imported dist/erb_sdk.js
    this.loadedFrom = null;   // the content (SHA-256) of the sources that build was made from
    this.loading = null;
    this.cache = null;        // { version, tables }
    this.lastMs = null;
  }

  sources() { return ['erb_sdk.ts', 'erb_runtime.ts'].map((f) => path.join(this.folder, f)); }
  newestSource() { return Math.max(...this.sources().map((f) => fs.statSync(f).mtimeMs)); }
  // What the sources say, not when they were written: a checkout or a build that writes the same files again is
  // not a new build (2026-12-03: two takes of the film ran without TypeScript after a checkout rewrote them).
  sourceHash() {
    const hash = crypto.createHash('sha256');
    for (const f of this.sources()) hash.update(fs.readFileSync(f));
    return hash.digest('hex');
  }

  async status() {
    const missing = this.sources().filter((f) => !fs.existsSync(f));
    if (missing.length) return { ok: false, reason: `${missing.map((f) => path.relative(this.projectDir, f)).join(', ')} is missing; run effortless build in the project` };
    return { ok: true };
  }

  // The SDK's own package builds it (npm run build); that runs only when the
  // generated sources are newer than dist/, i.e. after an effortless build.
  async load() {
    // A build that rewrote the sources after this app loaded them is taken in here, in the running process:
    // nobody restarts anything (2026-12-10: the Discuss chat answered "restart ./start.sh" to a person whose
    // app and build engine were both running).
    if (this.sdk && this.sourceHash() === this.loadedFrom) return this.sdk;
    const reload = Boolean(this.sdk);
    this.loading ||= (async () => {
      const built = path.join(this.folder, 'dist', 'erb_sdk.js');
      const newest = this.newestSource();
      const hash = this.sourceHash();
      // A published stage has no compiler worth waiting for: it runs the dist/ it was released with
      // (file times mean nothing after a checkout).
      const released = process.env.NODE_ENV === 'production' && fs.existsSync(built);
      if (!released && (!fs.existsSync(built) || fs.statSync(built).mtimeMs < newest)) {
        // A published stage sets NODE_ENV=production, which skips devDependencies, and typescript is one.
        if (!fs.existsSync(path.join(this.folder, 'node_modules', '.bin', 'tsc'))) await run('npm', ['install', '--include=dev', '--no-audit', '--no-fund', '--silent'], { cwd: this.folder });
        await run('npm', ['run', 'build', '--silent'], { cwd: this.folder });
      }
      let entry = built;
      if (reload) {
        // Node keeps a module for good by its address, so the rebuilt SDK is imported from a copy named for what
        // its sources say (its runtime beside it, which the module also keeps).
        const copy = path.join(os.tmpdir(), `southpark-sdk-${hash.slice(0, 16)}`);
        fs.mkdirSync(copy, { recursive: true });
        for (const f of ['erb_sdk.js', 'erb_runtime.js']) fs.copyFileSync(path.join(path.dirname(built), f), path.join(copy, f));
        entry = path.join(copy, 'erb_sdk.js');
      }
      const sdk = await import(pathToFileURL(entry).href);
      if (typeof sdk.evaluate !== 'function') {
        throw new Error(`${path.relative(this.projectDir, built)} has no evaluate(): it was generated by a rulebook-to-typescript older than 2026-11-26; run effortless build in the project`);
      }
      this.sdk = sdk;
      this.loadedFrom = hash;
      this.cache = null;
      return sdk;
    })();
    try {
      return await this.loading;
    } finally {
      this.loading = null;
    }
  }

  async evaluate() {
    if (this.cache && this.cache.version === this.ws.version) return this.cache.tables;
    const sdk = await this.load();
    const version = this.ws.version;
    const started = performance.now();
    const tables = this.run(sdk, this.ws.data);
    this.lastMs = Math.round(performance.now() - started);
    this.cache = { version, tables };
    return tables;
  }

  // The SDK computes every table of the rulebook and must be handed each one, and no other. A table of this
  // rulebook whose rows live in the app's database and are no part of the town (hub.mjs DATABASE_TABLES: the
  // versions) is handed empty; a rulebook that has no such table (the model's) is handed none.
  run(sdk, data) {
    const kept = [...DATABASE_TABLES].filter((name) => Array.isArray(this.ws.hub.doc[name]?.schema));
    return sdk.evaluate({ ...Object.fromEntries(kept.map((name) => [name, []])), ...data });
  }

  // Rows that are not the live ones (a version kept in the database, or the rulebook file's), computed by the same
  // evaluate(). Nothing is kept: the live answer and its time are not touched, and the rows handed in are not changed.
  async evaluateRows(data) { return this.run(await this.load(), data); }

  async read(tableName, fields, where) {
    const table = this.ws.table(tableName);
    const tables = await this.evaluate();
    return select(table, tables[tableName], fields, where);
  }

  async answers() { return this.evaluate(); }

  // The time a page shows for a read that began at `started`. This engine computes every table
  // at once and keeps the answer until a row changes, so the time is that computation's, however
  // short the read was (a read of the kept answer takes about a millisecond).
  tookMs() { return this.lastMs; }
}

// ---------------------------------------------------------------------------
// OWL: the generated rules run on the live rows by the platform's runner
// ---------------------------------------------------------------------------
class LiveSubstrateEngine {
  constructor({ ws, substrate, projectDir, repoRoot, requires }) {
    Object.assign(this, { ws, substrate, projectDir, repoRoot, requires });
    this.cache = null;       // { version, promise }
    this.lastMs = null;
  }

  async status() {
    const missing = this.requires.filter((f) => !fs.existsSync(path.join(this.projectDir, f)));
    return missing.length ? { ok: false, reason: `${missing.join(', ')} is missing; run effortless build in the project` } : { ok: true };
  }

  // The tables the project's rulebook file declares: the runner reads that same file.
  declaredTables() {
    const dir = path.join(this.projectDir, 'effortless-rulebook');
    const file = [`${path.basename(this.projectDir)}-rulebook.json`, 'effortless-rulebook.json'].map((f) => path.join(dir, f)).find((f) => fs.existsSync(f));
    const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
    return new Set(Object.keys(doc).filter((k) => doc[k] && typeof doc[k] === 'object' && Array.isArray(doc[k].schema)));
  }

  evaluate() {
    const version = this.ws.version;
    if (this.cache && this.cache.version === version) return this.cache.promise;
    const promise = (async () => {
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-live-'));
      try {
        const rowsFile = path.join(dir, 'rows.json'), outFile = path.join(dir, 'out.json');
        // The runner wants exactly the tables the rulebook declares; the app's own database tables
        // (the versions) hold no part of the town, so they go over empty where this rulebook
        // declares them (the ontology's does, the model's does not) and are left out where not.
        const declared = this.declaredTables();
        const rows = { ...this.ws.data };
        for (const name of DATABASE_TABLES) {
          if (declared.has(name)) rows[name] = rows[name] || [];
          else delete rows[name];
        }
        fs.writeFileSync(rowsFile, JSON.stringify(rows));
        await ensurePythonPackages();
        await runPython([path.join(liveRoot(this.repoRoot), 'orchestration/live_substrates.py'), 'evaluate',
          '--project-dir', this.projectDir, '--substrate', this.substrate, '--rows', rowsFile, '--out', outFile]);
        const result = JSON.parse(fs.readFileSync(outFile, 'utf8'));
        this.lastMs = result.elapsedMs;
        return result.tables;
      } finally {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    })();
    this.cache = { version, promise };
    promise.catch(() => { if (this.cache && this.cache.promise === promise) this.cache = null; });
    return promise;
  }

  async read(tableName, fields, where) {
    const table = this.ws.table(tableName);
    const tables = await this.evaluate();
    if (tables[tableName] == null) throw new Error(`The ${this.substrate} build does not compute ${tableName}`);
    return select(table, tables[tableName], fields, where);
  }

  async answers() { return this.evaluate(); }

  // The time a page shows for a read that began at `started`. This engine computes every table
  // at once and keeps the answer until a row changes, so the time is that computation's, however
  // short the read was (a read of the kept answer takes about a millisecond).
  tookMs() { return this.lastMs; }
}

// ---------------------------------------------------------------------------
// Postgres: the live rows mirrored into the base tables, values read from views
// ---------------------------------------------------------------------------
// A field of type closure is no column of its table's view: Postgres writes it as a view of its
// own (vw_<edge>_closure), which the fields that count it read. Asked for with a row, it is blank.
const inView = (f) => f.type !== 'closure';

class PostgresEngine {
  constructor({ ws, databaseUrl, slug }) {
    this.ws = ws;
    this.databaseUrl = databaseUrl;
    this.slug = slug;
    this.pool = new pg.Pool({ connectionString: databaseUrl, max: 4, connectionTimeoutMillis: 8000 });   // a database that does not answer is reported, never waited on
    this.pool.on('error', () => {});   // a dropped idle connection is reported by the next query, not by crashing
    this.synced = {};                  // table -> the workspace version its base table holds
    this.filled = {};                  // base table -> the id it had in the database when this engine filled it
    this.names = null;                 // table -> { base, view, baseCols: {field: col}, viewCols: {field: col} }
    this.queue = Promise.resolve();
    this.lastMs = null;
  }

  forget() { this.synced = {}; this.filled = {}; this.names = null; }

  async status() {
    try {
      const r = await this.pool.query("SELECT count(*)::int AS n FROM information_schema.views WHERE table_schema = 'public' AND table_name LIKE 'vw\\_%'");
      if (r.rows[0].n === 0) return { ok: false, reason: `the database at ${this.databaseUrl} has no vw_* views; load it by building the project ${this.slug} (effortless build there)` };
      return { ok: true };
    } catch (e) {
      return { ok: false, reason: `cannot reach ${this.databaseUrl}: ${e.message}` };
    }
  }

  // Which base table, view and columns each rulebook table and field is, read
  // from the database itself (never rebuilt from a naming rule).
  async mapping() {
    if (this.names) return this.names;
    const cols = await this.pool.query("SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = 'public'");
    const byRelation = {};
    for (const { table_name, column_name } of cols.rows) (byRelation[table_name] ||= []).push(column_name);
    const relations = Object.keys(byRelation);
    const names = {};
    for (const [name, table] of Object.entries(this.ws.tables)) {
      const base = relations.find((r) => !r.startsWith('vw_') && norm(r) === norm(name));
      const view = relations.find((r) => r.startsWith('vw_') && norm(r.slice(3)) === norm(name));
      if (!base || !view) { names[name] = null; continue; }   // a table the database build leaves out (__meta__)
      const pick = (relation, fields) => Object.fromEntries(fields.map((f) => {
        const col = byRelation[relation].find((c) => norm(c) === norm(f));
        if (!col) throw new Error(`${relation} has no column for ${name}.${f}: the database is from another build; reload it`);
        return [f, col];
      }));
      names[name] = { base, view, baseCols: pick(base, table.stored), viewCols: pick(view, table.fields.filter(inView).map((f) => f.name)) };
    }
    this.names = names;
    return names;
  }

  // Brings the base tables level with the live rows: every table that changed
  // since it was last written is replaced, in one transaction.
  // `synced` is true only of the tables it was written into. A build's database step, and any
  // reset, drops the project's tables and loads them again from the rulebook file; they come back
  // under new ids, holding the file's rows. When a table this engine filled is no longer the one
  // there, everything is mirrored again and the names are read again.
  sync() {
    this.queue = this.queue.catch(() => {}).then(async () => {
      const there = await this.pool.query("SELECT relname, oid::text AS id FROM pg_class WHERE relkind = 'r' AND relnamespace = 'public'::regnamespace");
      const ids = Object.fromEntries(there.rows.map((r) => [r.relname, r.id]));
      if (Object.entries(this.filled).some(([base, id]) => ids[base] !== id)) this.forget();
      const names = await this.mapping();
      const changed = Object.keys(this.ws.tables).filter((t) => names[t] && this.synced[t] !== this.ws.tableVersion[t]);
      if (!changed.length) return;
      // The database has foreign keys (a stage's, and Dev's now). Replacing a table drops the rows that
      // point at it, so every table that points at a replaced one is replaced with it, and the whole is
      // done in the keys' own order: rows of the tables pointed at are removed last and put back first.
      // This is the cascade, made here because the rows are all this engine's: it can never fail on a key.
      const fks = (await this.pool.query(`SELECT c.relname AS child, p.relname AS parent FROM pg_constraint k
        JOIN pg_class c ON c.oid = k.conrelid JOIN pg_class p ON p.oid = k.confrelid
        WHERE k.contype = 'f' AND c.relnamespace = 'public'::regnamespace AND c.oid <> p.oid`)).rows;
      const tableOf = Object.fromEntries(Object.entries(names).filter(([, n]) => n).map(([t, n]) => [n.base, t]));
      const inSet = new Set(changed);
      for (let grew = true; grew;) {
        grew = false;
        for (const { child, parent } of fks) {
          const c = tableOf[child], p = tableOf[parent];
          if (c && p && inSet.has(p) && !inSet.has(c)) { inSet.add(c); grew = true; }
        }
      }
      const stale = [];                                  // parents before children
      for (const pending = new Set(inSet); pending.size;) {
        const ready = [...pending].filter((t) => !fks.some(({ child, parent }) => tableOf[child] === t && tableOf[parent] && tableOf[parent] !== t && pending.has(tableOf[parent])));
        const next = ready.length ? ready : [...pending].slice(0, 1);   // a cycle of keys: in the order given
        for (const t of next) { stale.push(t); pending.delete(t); }
      }
      const client = await this.pool.connect();
      try {
        await client.query('BEGIN');
        const versions = {};
        for (const t of [...stale].reverse()) await client.query(`DELETE FROM ${names[t].base}`);   // not TRUNCATE: a stage's app role may delete rows but is refused TRUNCATE ("permission denied for table")
        for (const t of stale) {
          const { base, baseCols } = names[t];
          versions[t] = this.ws.tableVersion[t];
          const rows = this.ws.rows(t).map((row) => Object.fromEntries(Object.entries(baseCols).map(([f, c]) => [c, row[f] ?? null])));
          if (rows.length) await client.query(`INSERT INTO ${base} SELECT * FROM json_populate_recordset(null::${base}, $1::json)`, [JSON.stringify(rows)]);
        }
        await client.query('COMMIT');
        Object.assign(this.synced, versions);
        for (const t of stale) this.filled[names[t].base] = ids[names[t].base];
      } catch (e) {
        await client.query('ROLLBACK');
        throw e;
      } finally {
        client.release();
      }
    });
    return this.queue;
  }

  async read(tableName, fields, where) {
    const table = this.ws.table(tableName);
    await this.sync();
    const names = (await this.mapping())[tableName];
    if (!names) throw new Error(`The Postgres build has no view for ${tableName}`);
    const wanted = fields || table.fields.map((f) => f.name);
    for (const f of wanted) if (!table.byName[f]) throw new Error(`${tableName} has no field ${f}`);
    const col = (f) => { if (!names.viewCols[f]) throw new Error(`${tableName}.${f} is no column of ${names.view}`); return names.viewCols[f]; };
    const params = [];
    const conditions = Object.entries(where || {}).map(([f, v]) => { params.push(v); return `${col(f)} = $${params.length}`; });
    // A closure field is asked of no column: its cell comes back blank (see inView).
    const columns = wanted.filter((f) => inView(table.byName[f]));
    const selected = columns.length ? columns.map((f) => `${col(f)} AS "${f}"`).join(', ') : '1';
    const sql = `SELECT ${selected} FROM ${names.view}${conditions.length ? ` WHERE ${conditions.join(' AND ')}` : ''}`;
    const result = await this.pool.query(sql, params);
    return result.rows.map((row) => Object.fromEntries(wanted.map((f) => [f, normalize(row[f], table.byName[f].datatype)])));
  }

  // Every view, read for the rows as they are. Readings that overlap, for the same rows, are one reading: the street asks every few
  // seconds, the graph and the header ask too, and each used to read every view again. With the database slow (a busy machine), the
  // readings took longer than the pages wait between asking, so they piled up and a page showed a change a quarter of a minute late
  // (2026-12-13). Nothing is kept: when the reading ends it is gone, and the next asking reads the views again.
  async answers() {
    const at = this.ws.version;
    if (this.reading && this.reading.at === at) return this.reading.rows;
    const rows = this.readViews();
    this.reading = { at, rows };
    try { return await rows; } finally { if (this.reading && this.reading.rows === rows) this.reading = null; }
  }

  async readViews() {
    await this.sync();
    const names = await this.mapping();
    const started = Date.now();
    const out = {};
    for (const [name, table] of Object.entries(this.ws.tables)) {
      if (!names[name]) { out[name] = null; continue; }
      const cols = table.fields.filter(inView).map((f) => `${names[name].viewCols[f.name]} AS "${f.name}"`).join(', ');
      out[name] = (await this.pool.query(`SELECT ${cols} FROM ${names[name].view}`)).rows;
    }
    this.lastMs = Date.now() - started;
    return out;
  }

  // The time a page shows for a read that began at `started`: the read's own, since Postgres
  // keeps no answer and computes a view each time the view is read.
  tookMs(started) { return Date.now() - started; }
}

// The live rows mirrored into another database built from the same rulebook (a rulebook editor's own: it
// shows its base tables, so it follows along when they are level with the rows here). The same mirror the
// Postgres engine writes, never a second one.
export const mirrorOf = (options) => new PostgresEngine(options);

// ---------------------------------------------------------------------------
// One rulebook's engines: ws holds its live rows, projectDir its generated substrates and
// databaseUrl its database. Which engines there are is the Engines table of the app's
// rulebook (engineRows); a second rulebook of the same app (the SDLAF model) is run by the
// same engines over its own rows, folder and database.
export function createEngines({ ws, projectDir, repoRoot, databaseUrl, engineRows = () => ws.rows('Engines') }) {
  const slug = path.basename(projectDir);
  const implementations = {
    postgres: () => new PostgresEngine({ ws, databaseUrl, slug }),
    typescript: () => new TypeScriptSdkEngine({ ws, projectDir }),
    owl: () => new LiveSubstrateEngine({ ws, substrate: 'effortless-owl', projectDir, repoRoot, requires: ['effortless-owl/src/ontology.owl', 'effortless-owl/src/rules.shacl.ttl', 'effortless-owl/src/manifest.json'] }),
  };
  const made = {};
  const rowsOf = () => [...engineRows()].sort((a, b) => a.SortOrder - b.SortOrder);

  function get(id) {
    const row = rowsOf().find((e) => e.EngineId === id);
    if (!row) throw new Error(`The rulebook's Engines table has no engine ${JSON.stringify(id)}`);
    if (!implementations[id]) throw new Error(`Engine ${id} is in the rulebook's Engines table but this app has no implementation for it`);
    return (made[id] ||= implementations[id]());
  }

  return {
    get,
    defaultId: () => (rowsOf().find((e) => e.IsDefault) || rowsOf()[0]).EngineId,
    async list() {
      return Promise.all(rowsOf().map(async (row) => {
        const status = await get(row.EngineId).status();
        return { id: row.EngineId, label: row.Label, substrate: row.Substrate, description: row.Description, isDefault: !!row.IsDefault, ...status, lastMs: get(row.EngineId).lastMs };
      }));
    },
    forgetSchema() { if (made.postgres) made.postgres.forget(); },

    // Every available engine's answers for the live rows, compared by the
    // conformance harness's own rule (orchestration/live_substrates.py compare).
    async compare() {
      const started = Date.now();
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-compare-'));
      try {
        const args = [path.join(liveRoot(repoRoot), 'orchestration/live_substrates.py'), 'compare', '--project-dir', projectDir, '--answers'];
        const used = [], skipped = [];
        for (const row of rowsOf()) {
          const engine = get(row.EngineId);
          const status = await engine.status();
          if (!status.ok) { skipped.push({ id: row.EngineId, label: row.Label, reason: status.reason }); continue; }
          const file = path.join(dir, `${row.EngineId}.json`);
          fs.writeFileSync(file, JSON.stringify(await engine.answers()));
          // The engine's own time to compute these rows. answers() is often a cache read
          // (the page already computed them), so timing the call here would show that read.
          used.push({ id: row.EngineId, label: row.Label, ms: engine.lastMs });
          args.push(`${row.EngineId}=${file}`);
        }
        if (used.length < 2) throw new Error(`Only ${used.length} engine is available to compare: ${skipped.map((s) => `${s.label}: ${s.reason}`).join('; ')}`);
        const outFile = path.join(dir, 'compare.json');
        await runPython([...args, '--out', outFile]);
        const result = JSON.parse(fs.readFileSync(outFile, 'utf8'));
        return {
          engines: used, skipped, cells: result.cells, differingCount: result.differing.length, missingRowCount: result.missingRows.length,
          differing: result.differing.slice(0, 100), missingRows: result.missingRows.slice(0, 50), elapsedMs: Date.now() - started,
        };
      } finally {
        fs.rmSync(dir, { recursive: true, force: true });
      }
    },
  };
}
