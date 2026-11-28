/**
 * The rulebook's REST API (`/api/tables/...`, `/api/docs`, ...), answered by THIS server.
 *
 * Its code is generated from the rulebook (the same endpoints the rulebook editor uses) and installed in this
 * server's own folder, `../api`. This server mounts it in its own process and it talks to Postgres itself
 * (DATABASE_URL): Dev's database in the Build Engine, the stage's own database once published. Nothing is in
 * front of this server or behind it but the database, in Dev and in every published stage alike.
 *
 *   browser -> app -> /api -> this server (its own routes, then the rulebook's API) -> Postgres
 *
 * Dev (`npm run dev`): the rulebook editor builds that code from the rulebook, so this server takes its copy
 * from the editor (EFFORTLESS_API_URL) when it starts and again each time the editor has built again. A change
 * the app makes is written to the database AND noted beside the rulebook file, exactly like an edit made in the
 * editor: Save (in the editor, or the preview's own Save) folds it into the rulebook. The rulebook stays the
 * source; the database is rebuilt from it.
 *
 * A published stage (`npm start`): the release carries `../api` as Dev built it. A write there is the SQL alone:
 * a stage's data lives in its own database.
 *
 * An editor or a release from before 2026-11-20 has no API this server can mount. Then, and only then, /api is
 * passed on to the generated API at EFFORTLESS_API_URL, as it always was.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';
import { dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SERVER_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
/** Where the rulebook's API is installed (package.json "effortless": { "api": "api" } says the same to the engine). */
export const API_DIR = join(SERVER_DIR, 'api');
const ENTRY = 'index.js';
/** An API this server can mount exports its Express app; an older one only listens on a port of its own. */
const MOUNTABLE = /export\s*\{\s*app as api\s*\}/;
const RULEBOOK = join('effortless-rulebook', 'effortless-rulebook.json');

const say = (line) => console.log(`[rulebook-api] ${line}`);

/** PGHOST and the rest, from DATABASE_URL, for whatever the environment has not already set. */
export const databaseEnv = (env) => {
  if (!env.DATABASE_URL || env.PGHOST) return {};
  let u;
  try { u = new URL(env.DATABASE_URL); } catch { return {}; }
  const sslmode = u.searchParams.get('sslmode');
  return {
    PGHOST: u.hostname,
    PGPORT: u.port || '5432',
    PGUSER: decodeURIComponent(u.username),
    PGPASSWORD: decodeURIComponent(u.password),
    PGDATABASE: decodeURIComponent(u.pathname.replace(/^\//, '')),
    ...(sslmode && !env.PGSSLMODE ? { PGSSLMODE: sslmode } : {}),
  };
};

/** Dev: the rulebook file the database was built from (the nearest effortless-rulebook/ above this server). */
export const rulebookFile = (env, from = SERVER_DIR) => {
  if (env.RULEBOOK_FILE_PATH) return env.RULEBOOK_FILE_PATH;
  for (let dir = resolve(from); ; dir = dirname(dir)) {
    if (existsSync(join(dir, RULEBOOK))) return join(dir, RULEBOOK);
    if (dirname(dir) === dir) return null;
  }
};

/**
 * Where a write goes besides the database. Dev: into the change log beside the rulebook file, the same one the
 * editor's own edits go into, so Save folds it into the rulebook; the Save itself is the editor's (it owns the
 * rulebook file), so one asked of this server is handed to it. A published stage (and a Dev with no rulebook
 * file to find): nowhere, the SQL alone.
 */
export const changeLogEnv = (env, dev, from = SERVER_DIR) => {
  const file = dev ? rulebookFile(env, from) : null;
  if (!file) return { UNCOMMITTED_LOG: 'off' };
  const editorUrl = (env.EFFORTLESS_API_URL || '').replace(/\/+$/, '');
  return { RULEBOOK_FILE_PATH: file, ...(editorUrl ? { RULEBOOK_SAVE_URL: editorUrl } : {}) };
};

const get = (url, ms = 8000) => new Promise((done, fail) => {
  const req = (url.startsWith('https:') ? https : http).get(url, { timeout: ms }, (res) => {
    const chunks = [];
    res.on('data', (c) => chunks.push(c));
    res.on('end', () => done({ status: res.statusCode, text: Buffer.concat(chunks).toString('utf8') }));
    res.on('error', fail);
  });
  req.on('timeout', () => req.destroy(new Error(`${url} did not answer in ${ms} ms`)));
  req.on('error', fail);
});

/** Any answer at all, even a 404: the editor's API is up (it is down for as long as the editor builds). */
const answers = async (editorUrl) => { try { await get(`${editorUrl}/`, 2500); return true; } catch { return false; } };

/** The files of the editor's own copy of the API: [{ path, size, mtimeMs }]. */
const listed = async (editorUrl) => {
  const r = await get(`${editorUrl}/api/source`);
  if (r.status !== 200) throw new Error(`GET /api/source answered ${r.status}`);
  const files = JSON.parse(r.text)?.groups?.find((g) => g.key === 'api')?.files;
  if (!Array.isArray(files) || !files.length) throw new Error('the editor lists no API files yet');
  return files.map((f) => ({ path: String(f.path), size: f.size ?? null, mtimeMs: f.mtimeMs ?? null }));
};
const signature = (files) => JSON.stringify(files.map((f) => [f.path, f.size, f.mtimeMs]).sort());

const inside = (dir, path) => {
  const rel = relative(dir, resolve(dir, path));
  return !!rel && !rel.startsWith('..') && !isAbsolute(rel);
};
const filesIn = (dir, base = '') => {
  let names = [];
  try { names = readdirSync(join(dir, base)); } catch { return []; }
  return names.filter((n) => n !== 'node_modules').flatMap((n) => {
    const rel = base ? `${base}/${n}` : n;
    return statSync(join(dir, rel)).isDirectory() ? filesIn(dir, rel) : [rel];
  });
};

/**
 * Make `dir` the editor's copy of the API. Only a file whose text differs is written, and a file the editor no
 * longer has is removed, so an install that changes nothing touches nothing. Answers what the editor has:
 * { mountable, changed, signature }.
 */
export const installFromEditor = async (editorUrl, dir = API_DIR) => {
  for (let attempt = 0; ; attempt++) {
    const before = await listed(editorUrl);
    const texts = new Map();
    for (const f of before) {
      if (!inside(dir, f.path)) throw new Error(`the editor listed a file outside the API folder: ${f.path}`);
      const r = await get(`${editorUrl}/api/source/api/${f.path.split('/').map(encodeURIComponent).join('/')}`, 30_000);
      if (r.status !== 200) throw new Error(`GET /api/source/api/${f.path} answered ${r.status}`);
      texts.set(f.path, r.text);
    }
    // Written again while it was being read: read it again, so a half-built API is never installed.
    if (signature(await listed(editorUrl)) !== signature(before)) {
      if (attempt >= 5) throw new Error('the editor kept rebuilding its API while it was being read');
      await new Promise((r) => setTimeout(r, 500));
      continue;
    }
    const mountable = MOUNTABLE.test(texts.get(ENTRY) ?? '');
    if (!mountable) return { mountable, changed: [], signature: signature(before) };
    const changed = [];
    for (const [path, text] of texts) {
      const target = join(dir, path);
      let had = null;
      try { had = readFileSync(target, 'utf8'); } catch { /* new */ }
      if (had === text) continue;
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text);
      changed.push(path);
    }
    for (const path of filesIn(dir)) {
      if (texts.has(path)) continue;
      rmSync(join(dir, path), { force: true });
      changed.push(path);
    }
    return { mountable, changed, signature: signature(before) };
  }
};

/** Whether the API installed in `dir` is one this server can mount. */
export const installed = (dir = API_DIR) => {
  try { return MOUNTABLE.test(readFileSync(join(dir, ENTRY), 'utf8')); } catch { return false; }
};

const HOP_BY_HOP = new Set(['connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization', 'te', 'trailer', 'transfer-encoding', 'upgrade', 'host']);
const clean = (headers) => Object.fromEntries(Object.entries(headers).filter(([k]) => !HOP_BY_HOP.has(k.toLowerCase())));

/** The way it was before 2026-11-20, for an editor or a release that has no API to mount: /api passed on unchanged. */
const passOn = (to) => (req, res, next) => {
  if (!req.originalUrl.startsWith('/api')) return next();
  const target = new URL(to);
  const upstream = (target.protocol === 'https:' ? https : http).request({
    protocol: target.protocol, hostname: target.hostname, port: target.port,
    method: req.method, path: req.originalUrl, headers: clean(req.headers),
  }, (answer) => {
    res.writeHead(answer.statusCode ?? 502, clean(answer.headers));
    answer.pipe(res);
  });
  upstream.on('error', (err) => {
    if (res.headersSent) return res.end();
    res.status(502).json({ error: 'api_unavailable', message: `The generated API did not answer: ${err.message}` });
  });
  req.pipe(upstream);
};

const notYet = (error, message) => (req, res, next) =>
  (req.originalUrl.startsWith('/api') ? res.status(503).json({ error, message }) : next());

let handler = notYet('api_starting', 'The API is starting.');
/** Mounted in server.js after the project's own routes: whatever answers the rulebook's API right now. */
export const rulebookApi = (req, res, next) => handler(req, res, next);

let mounted = false;
/** The signature of what the editor listed (its files, sizes and when each was written), for the test of "built again". */
export const editorSignature = async (editorUrl) => signature(await listed(editorUrl));

const mount = async (env, dev) => {
  // Set before the API's code is first read: it takes its database and its change log from the environment.
  const add = { ...databaseEnv(env), ...changeLogEnv(env, dev) };
  for (const [k, v] of Object.entries(add)) if (env[k] === undefined) env[k] = v;
  const { api, boot } = await import(pathToFileURL(join(API_DIR, ENTRY)).href);
  await boot();
  handler = api;
  mounted = true;
  say(`the rulebook's API is answered by this server, from ${relative(SERVER_DIR, API_DIR)}/ (${env.UNCOMMITTED_LOG === 'off' ? 'writes go to the database only' : `changes are noted beside ${env.RULEBOOK_FILE_PATH}`})`);
};

/**
 * Dev: this server's API is the editor's, now and after every rebuild. The editor's API is down for as long as
 * a build runs, so "it went away and came back" is "it was built again"; once a minute its listing is compared
 * anyway. An install that changed a file of an API already mounted ends in a restart of this server: `npm run
 * dev` (node --watch) restarts it on the changed files by itself.
 */
const followEditor = (env, editorUrl) => {
  let up = false;
  let seen = null;
  let busy = false;
  let lastLook = 0;
  const look = async () => {
    lastLook = Date.now();
    if (seen && (await editorSignature(editorUrl)) === seen) return;
    const r = await installFromEditor(editorUrl);
    if (!r.mountable) {
      if (!mounted) {
        handler = passOn(editorUrl);
        say(`the rulebook editor at ${editorUrl} has an API from before 2026-11-20, which this server cannot mount: /api is passed on to it. Rebuild the editor to install the API here.`);
      }
    } else if (!mounted) {
      await mount(env, true);
    } else if (r.changed.length) {
      say(`the rulebook editor built again (${r.changed.length} file${r.changed.length === 1 ? '' : 's'} of the API changed): starting again on it`);
    }
    seen = r.signature;
  };
  const tick = async () => {
    if (busy) return;
    busy = true;
    try {
      const now = await answers(editorUrl);
      const cameBack = now && !up;
      up = now;
      if (now && (cameBack || !seen || Date.now() - lastLook > 60_000)) await look();
    } catch (err) {
      say(`waiting for the rulebook editor at ${editorUrl}: ${err.message}`);
      if (!mounted) handler = notYet('api_starting', `The API is starting: ${err.message}`);
    } finally {
      busy = false;
    }
  };
  handler = notYet('api_starting', 'The API is starting: the rulebook editor is still building it from the rulebook.');
  void tick();
  setInterval(tick, 2000).unref();
};

/** Called once by server.js after it listens. */
export const startRulebookApi = async ({ env = process.env, argv = process.argv } = {}) => {
  const dev = argv.includes('--dev');
  const editorUrl = (env.EFFORTLESS_API_URL || '').replace(/\/+$/, '');
  if (dev && editorUrl) return followEditor(env, editorUrl);
  if (installed()) {
    try { return await mount(env, dev); } catch (err) {
      // As the API does when it runs alone: a database that never answers ends the process, and what runs it starts it again.
      console.error('[rulebook-api] could not start:', err);
      process.exit(1);
    }
  }
  if (editorUrl) {
    handler = passOn(editorUrl);
    return say(`no API is installed in ${relative(SERVER_DIR, API_DIR)}/ that this server can mount: /api is passed on to ${editorUrl}`);
  }
  handler = notYet('api_not_installed', `The rulebook's API is not installed in ${relative(SERVER_DIR, API_DIR)}/. Run this server with npm run dev beside the rulebook editor once (it installs it), or publish from the Build Engine.`);
  say('no API is installed and no rulebook editor was named (EFFORTLESS_API_URL): /api/tables answers 503 until one is');
};
