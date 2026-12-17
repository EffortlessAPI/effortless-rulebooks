// Shared by the tests that compare this project with Jessica Talisman's live page:
// her page (downloaded and run), this project's app (its real server, on its own
// test database), and a seeded random generator.
import vm from 'node:vm';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { layTown } from '../../app/lib/laytown.mjs';

export const APP_URL = 'https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/';
export const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SLUG = path.basename(PROJECT);
// The tests never touch the database the running app uses: they keep their own.
const TEST_DB = `erb_${SLUG.replace(/-/g, '_')}_test`;
export const TEST_DATABASE_URL = `postgresql://postgres@localhost:5432/${TEST_DB}`;

// ------------------------------------------------------------------ her page
// THE ONE PLACE THIS REBUILD SAYS SOMETHING HER PAGE DOES NOT (owner, 2026-12-04: "on OUR end we want to just
// BASICALLY search/replace person<->student - since that just tells the story better"). Her Domain and range rule
// concludes that whoever attends, or has a grade level or a role, is a Person; this rebuild's concludes Student (a
// class beside Person and School, and a kind of Person), and Person is only ever stated. So before her page's own
// script is run to be compared with this app, the same swap is made in it here, on our side, and nowhere else: the
// two places her rule concludes Person, and its explanation. Tab 1's footer says so (PageTexts footer-swap). A
// swap that no longer finds its text fails at once: her page changed.
export const STUDENT_DOMAIN_SWAPS = [
  ["add(f.s, 'type', 'Person', 'domain rule', [words(f), 'attends has domain Person'])", "add(f.s, 'type', 'Student', 'domain rule', [words(f), 'attends has domain Student'])"],
  ["add(f.s, 'type', 'Person', 'domain rule', [words(f), f.p + ' has domain Person'])", "add(f.s, 'type', 'Student', 'domain rule', [words(f), f.p + ' has domain Student'])"],
  ['statement implies that its subject is a Person.', 'statement implies that its subject is a Student.'],
];
export function withStudentDomain(text) {
  for (const [hers, ours] of STUDENT_DOMAIN_SWAPS) {
    if (!text.includes(hers)) throw new Error(`Her page changed: the swap of Person for Student cannot find ${JSON.stringify(hers)}`);
    text = text.split(hers).join(ours);
  }
  return text;
}

// Her page, with this rebuild's one swap made in her script (withStudentDomain): script is what the tests run.
export async function downloadHerPage() {
  const res = await fetch(APP_URL);
  if (!res.ok) throw new Error(`Could not download her page: ${APP_URL} answered ${res.status}`);
  const html = withStudentDomain(await res.text());
  const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const script = scripts.find((s) => s.includes('function reason()'));
  if (!script) throw new Error('Her page changed: no inline script defines reason()');
  return { html, script };
}

export const unescapeHtml = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// Her whole page script on a stub document: its own handlers receive the clicks.
export function herPage(script) {
  const els = {}, docListeners = {};
  const element = (id) => ({
    id, innerHTML: '', textContent: '', value: '', disabled: false, href: '', style: {}, dataset: {}, listeners: {},
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
    querySelector: () => element('inner'), setPointerCapture() {}, getScreenCTM: () => null,
  });
  const document = {
    getElementById: (id) => (els[id] ||= element(id)),
    addEventListener: (type, fn) => { (docListeners[type] ||= []).push(fn); },
  };
  vm.runInNewContext(script, { document, encodeURIComponent, console });
  const el = (id) => document.getElementById(id);
  const fire = (type, target) => (docListeners[type] || []).forEach((fn) => fn({ target, preventDefault() {} }));
  return {
    el,
    toggleFact: (i, checked) => fire('change', { dataset: { fact: String(i) }, checked }),
    toggleRule: (i, checked) => fire('change', { dataset: { rule: String(i) }, checked }),
    remove: (i) => fire('click', { dataset: { remove: String(i) } }),
    button: (id) => { const fns = el(id).listeners.click; if (!fns) throw new Error(`Her page has no button ${id}`); fns.forEach((fn) => fn()); },
    add: (s, p, o) => { el('subj').value = s; el('pred').value = p; el('obj').value = o; el('add').listeners.submit.forEach((fn) => fn({ preventDefault() {} })); },
  };
}

const text = (h) => unescapeHtml(h.replace(/<[^>]+>/g, '')).trim();
const triple = (h) => [...h.matchAll(/<b>([\s\S]*?)<\/b><i>([\s\S]*?)<\/i><b>([\s\S]*?)<\/b>/g)].map((m) => `${unescapeHtml(m[1])} ${unescapeHtml(m[2])} ${unescapeHtml(m[3])}`)[0];

// What her page shows, read out of the HTML it rendered.
export function readHer(h) {
  const items = (s) => s.split('<li>').slice(1);
  const inferred = h.el('inferred').innerHTML;
  return {
    facts: items(h.el('facts').innerHTML).map((li) => `${/ checked>/.test(li) ? '[x]' : '[ ]'} ${triple(li)}${li.includes('data-remove') ? ' (removable)' : ''}`),
    rules: items(h.el('rules').innerHTML).map((li) => `${/ checked>/.test(li) ? '[x]' : '[ ]'} ${text(li.match(/rule-name">([^<]*)</)[1])}`),
    conclusions: inferred.includes('class="empty"') ? [`(empty) ${text(inferred)}`]
      : items(inferred).map((li) => `${triple(li)} | ${text(li.match(/class="why">([\s\S]*?)<\/span><\/li>/)[1])}`),
    alarms: (h.el('alarm').innerHTML.match(/role="alert">[\s\S]*?<\/div>/g) || []).map((d) => text(d.replace('role="alert">', ''))),
    nextEnabled: !h.el('next').disabled,
    record: h.el('scenario-message').textContent,
    note: h.el('scenario-note').textContent,
    formMessage: h.el('form-message').textContent,
  };
}

// This app driven the way her page is (the same clicks), and its page read the way readHer reads hers.
export function ourApp(api) {
  const state = { page: null, note: '', formMessage: '' };
  const apply = (r) => { state.page = r.page; return r; };
  return {
    state,
    async reset() { await api('POST', '/api/town-admin/discard'); state.page = await api('GET', '/api/page'); state.note = ''; state.formMessage = ''; },
    async toggleFact(i, on) { state.note = ''; apply(await api('POST', `/api/facts/${encodeURIComponent(state.page.facts[i].statement_id)}/switch`, { on })); },
    async toggleRule(i, on) { apply(await api('POST', `/api/rules/${encodeURIComponent(state.page.rules[i].rule_id)}/switch`, { on })); },
    async remove(i) { state.note = ''; apply(await api('POST', `/api/facts/${encodeURIComponent(state.page.facts[i].statement_id)}/remove`)); },
    async button(id) {
      const r = apply(await api('POST', `/api/scenarios/${id}/run`));
      state.note = r.note;
      if (r.clearsFormMessage) state.formMessage = '';
    },
    async add(s, propertyId, o) {
      state.note = '';
      const r = apply(await api('POST', '/api/facts', { subject: s, property: propertyId, object: o }));
      if (r.message !== null) state.formMessage = r.message;
    },
  };
}
export function readOurs(o) {
  const p = o.state.page;
  return {
    facts: p.facts.map((f) => `${f.is_in_effect ? '[x]' : '[ ]'} ${f.subject_label} ${f.property_label} ${f.object_text}${f.is_built_in ? '' : ' (removable)'}`),
    rules: p.rules.map((r) => `${r.is_enabled ? '[x]' : '[ ]'} ${r.label}`),
    conclusions: p.conclusions.length ? p.conclusions.map((c) => `${c.target_subject_label} ${c.target_property_label} ${c.target_object_text} | ${c.card_text}`)
      : [`(empty) ${p.graph.conclusions_message}`],
    alarms: p.alarms.map((a) => a.alarm_text),
    nextEnabled: p.scenarios.find((s) => s.scenario_id === 'next').is_available,
    record: p.record,
    note: o.state.note,
    formMessage: o.state.formMessage,
  };
}

// ------------------------------------------------------------------ this project's app
const psql = (db, q) => execFileSync('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', q], { encoding: 'utf8' }).trim();
// The test database, loaded from the current build (reloaded when the build's SQL changes). No app
// runs on it: it is what each app's own database is made from (freshDatabase).
export const ensureTestDatabase = () => ensureBuildDatabase(TEST_DB, PROJECT);
// A database loaded from a project's build (dir/postgres-bootstrap), made again only when the build's SQL changed.
function ensureBuildDatabase(db, dir) {
  const sql = ['01-drop-and-create-tables.sql', '02-create-functions.sql', '03-create-views.sql']
    .map((f) => fs.readFileSync(path.join(dir, 'postgres-bootstrap', f), 'utf8')).join('\n');
  const stamp = `build:${crypto.createHash('sha256').update(sql).digest('hex').slice(0, 16)}`;
  const exists = psql('postgres', `SELECT 1 FROM pg_database WHERE datname = '${db}'`) === '1';
  const loaded = exists && psql('postgres', `SELECT shobj_description(oid, 'pg_database') FROM pg_database WHERE datname = '${db}'`) === stamp;
  if (loaded) return;
  console.log(`(loading the test database ${db} from this build)`);
  if (exists) psql('postgres', `DROP DATABASE ${db} WITH (FORCE)`);
  execFileSync('createdb', [db]);
  execFileSync('bash', [path.join(dir, 'postgres-bootstrap', 'reset-rulebook-db.sh'), `postgresql://postgres@localhost:5432/${db}`], { cwd: dir, stdio: 'ignore' });
  psql('postgres', `COMMENT ON DATABASE ${db} IS '${stamp}'`);
}

// A database as the build loads it from the rulebook file, made again under this name (a copy of the
// test database, which takes a quarter of a second). Each app a test starts runs on one of its own:
// the app keeps its versions there (the RulebookVersions table), so two apps on one database would
// number each other's Saves. Returns its address.
// Each such database is dropped when the test's process ends (test-databases.test.mjs: 170 were left on 2026-12-17), unless the
// test says `keep` (a copy of the site that outlives the process that started it: copy-as-process/stop-copy.mjs drops it).
const testDatabases = new Set();
process.on('exit', () => {
  for (const db of testDatabases) {
    try { psql('postgres', `DROP DATABASE IF EXISTS ${db} WITH (FORCE)`); } catch (e) { console.error(`The test database ${db} could not be dropped: ${e.message}`); }
  }
});
const made = (name, keep) => { if (!keep) testDatabases.add(name); return name; };
export function freshDatabase(name, { keep = false } = {}) {
  made(name, keep);
  ensureTestDatabase();
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', ['-T', TEST_DB, name]);
  return `postgresql://postgres@localhost:5432/${name}`;
}
// The town model computes for itself, and its Postgres engine mirrors the live rows into a database of the model's own. The project's is
// erb_talismans_southpark_sdlaf, which the owner's running app keeps level with its rows, and it is what the server takes when it is told nothing.
// So a test app is never left to that default (startApp). An app whose requests go to Postgres gets freshModelDatabase(port): a copy of the model's
// build, as freshDatabase is of the ontology's. Any other app gets SDLAF_NEVER, a database that is not there, so reading the model on Postgres
// fails by name until the test names a database. (Until 2026-12-14 answers-are-for-the-rows, empty-building and graph-badges read the model on
// Postgres with no database named, and so mirrored their towns into the project's own.)
export const SDLAF_NEVER = 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never';
const SDLAF_DIR = path.join(PROJECT, 'talismans-southpark-sdlaf');
const MODEL_BUILD_DB = 'erb_talismans_southpark_sdlaf_test_build';
export function freshModelDatabase(port) {
  if (!Number.isInteger(port)) throw new Error(`A test's model database is named for its app's port, and ${port} is no port`);
  const name = made(`erb_talismans_southpark_sdlaf_test_${port}`, false);
  ensureBuildDatabase(MODEL_BUILD_DB, SDLAF_DIR);
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', ['-T', MODEL_BUILD_DB, name]);
  return `postgresql://postgres@localhost:5432/${name}`;
}
// The same database made again the slow way, as a build's database step does it (scripts/erb_project.py
// reset_db): dropped, created and loaded by the build's reset script. Its tables are new tables (a copy of
// the test database keeps the test database's table ids, which is how the Postgres engine tells a reload).
export function loadDatabase(name) {
  made(name, false);
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', [name]);
  const url = `postgresql://postgres@localhost:5432/${name}`;
  execFileSync('bash', [path.join(PROJECT, 'postgres-bootstrap', 'reset-rulebook-db.sh'), url], { cwd: PROJECT, stdio: 'ignore' });
  return url;
}

// The app's real server on a test port, and a client that sends every request to one engine.
// A test's app needs its port to itself. When another process holds it (a second test run, a copy
// of the app started by hand), the test's app cannot listen and the test would go on talking to the
// other one: on 2026-11-29 the Excel round trip failed with "An export is already running" in a
// fresh app that was not the test's. Said here, before anything starts.
async function portFree(port) {
  // Anything that takes a connection there holds it (a listener on 127.0.0.1 and one on every address alike).
  // The app of the test before, stopped a moment ago, may still be on its way out: it gets 5 s.
  const taken = () => new Promise((resolve) => {
    const probe = net.connect({ port, host: '127.0.0.1' });
    probe.once('connect', () => { probe.destroy(); resolve(true); });
    probe.once('error', () => resolve(false));
  });
  for (let i = 0; i < 25 && await taken(); i++) await new Promise((r) => setTimeout(r, 200));
  if (await taken()) throw new Error(`Port ${port} is already in use by another process (another test run, or a copy of the app): stop it, then run the test again`);
}

export async function startApp({ port = 43298, engine, env = {} }) {
  await portFree(port);
  // The app's own database, as the build loads it (one per port, made again each time), unless the test names one.
  const databaseUrl = env.DATABASE_URL || freshDatabase(`${TEST_DB}_${port}`);
  const base = `http://127.0.0.1:${port}`;
  // The app runs on a copy of the tests' own town (townHub) unless the test names a rulebook: never on the project's own file.
  const rulebook = env.RULEBOOK_PATH ? {} : { RULEBOOK_PATH: copyOf(townHub()) };
  // And on the committed model beside it. The server copies the project's own model file beside a hub
  // named by RULEBOOK_PATH when none is there, and that file holds whatever the running app last saved
  // (2026-11-28: version 8 of the owner's town, so a fresh test app opened with 3 rows to save).
  const besideHub = path.join(path.dirname(env.RULEBOOK_PATH || rulebook.RULEBOOK_PATH), path.basename(SDLAF_RULEBOOK));
  // The model beside it is the tests' town too: the town's file is where the facts come from, so the committed one would lay version 1's facts over the hub's.
  if (!env.SDLAF_RULEBOOK_PATH && !fs.existsSync(besideHub)) fs.copyFileSync(fullTown().sdlaf, besideHub);
  // The model's database is never the project's own (see SDLAF_NEVER): the one the test names, one of this app's own when its requests go to Postgres, or one that is not there.
  const modelDatabaseUrl = env.SDLAF_DATABASE_URL || (engine === 'postgres' ? freshModelDatabase(port) : SDLAF_NEVER);
  const server = spawn('node', ['server.js'], { cwd: path.join(PROJECT, 'app'), env: { ...process.env, PORT: String(port), SDLAF_EDITOR_PG_PORT: '1', SDLAF_EDITOR_API_PORT: '1', ...rulebook, ...(env.RUN_AS === undefined && !env.TOWN_COPY_START ? { RUN_AS: 'engine' } : {}), ...env, DATABASE_URL: databaseUrl, SDLAF_DATABASE_URL: modelDatabaseUrl }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  server.stdout.on('data', (d) => { log += d; });
  server.stderr.on('data', (d) => { log += d; });
  const api = async (method, url, body) => {
    const r = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
    return j;
  };
  for (let i = 0; ; i++) {
    // An app that has exited is not the one answering (it lost its port after the check above).
    if (server.exitCode !== null) throw new Error(`The app exited (${server.exitCode}) before it answered:\n${log}`);
    try { await api('GET', '/api/health'); break; } catch (e) {
      if (i > 60) { server.kill(); throw new Error(`The app did not start:\n${log}`); }
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  const health = await api('GET', '/api/health');
  const mine = engine && health.engines.find((e) => e.id === engine);
  if (engine && !mine) { server.kill(); throw new Error(`The app has no engine ${engine}; it has ${health.engines.map((e) => e.id).join(', ')}`); }
  if (mine && !mine.ok) { server.kill(); throw new Error(`Engine ${engine} is not available: ${mine.reason}`); }
  return { api, stop: () => server.kill(), log: () => log, engines: health.engines, databaseUrl };
}

// The tests' own town has every rule on. A test of what one rule concludes by itself switches them all off first, the way a reader does on the
// page (her five in rules, this rebuild's in addedRules): it never assumes version 1 starts with them off.
export async function everyRuleOff(api) {
  const page = await api('GET', '/api/page');
  for (const r of [...page.rules, ...page.addedRules]) if (r.is_enabled) await api('POST', `/api/rules/${encodeURIComponent(r.rule_id)}/switch`, { on: false });
  const still = await api('GET', '/api/page');
  const left = [...still.rules, ...still.addedRules].filter((r) => r.is_enabled).map((r) => r.rule_id);
  if (left.length) throw new Error(`Every rule was switched off and ${left.join(', ')} still on`);
}

// Her page as it opens, in the tests' own town: her own Reset button (the reset-original scenario), which switches her ten facts on, keeps the
// town's own facts listed and switched off, and switches every rule off. For a test written of her opening state (three child links from the
// Inverse rule, two mirrored links from the Symmetric one): until 2026-12-13 that state was version 1 itself. It is left unsaved, as her button leaves it.
export const herOpening = (api) => api('POST', '/api/scenarios/reset-original/run');

// ------------------------------------------------------------------ a seeded random generator
export function seeded(seed) {
  let state = seed >>> 0;
  const random = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
  return { random, pick: (a) => a[Math.floor(random() * a.length)] };
}

// ------------------------------------------------------------------ the rulebooks as the repo commits them
// What a test starts from: the file at git's HEAD, written once to a temporary file. Never the
// project's own file, which holds whatever was last saved in the running app (2026-11-28: a Save
// of the owner's test town, Kenny and Butters among them, failed nine tests that read it).
const committedFiles = {};
// A temporary folder for a test, removed when the test's process ends. Every test folder is made here: until
// 2026-12-02 each file made its own with fs.mkdtempSync and none was ever removed, and 2,486 of them (1.8 GB)
// filled the disk (testing/app/temp-folders.test.mjs).
const tempDirs = [];
process.on('exit', () => { for (const dir of tempDirs) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); });
export function tempDir(prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

export function committed(relative) {
  if (!committedFiles[relative]) {
    const text = execFileSync('git', ['show', `HEAD:./${relative}`], { cwd: PROJECT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const file = path.join(tempDir('southpark-committed-'), path.basename(relative));
    fs.writeFileSync(file, text);
    committedFiles[relative] = file;
  }
  return committedFiles[relative];
}
const HUB_RULEBOOK = 'effortless-rulebook/effortless-rulebook.json';
// The committed rulebook file itself: version 1 as it is today. Only for a test that is ABOUT the committed files (the README's counts, the files being
// level, what is published). A test of how the app behaves starts from townHub().
export const committedHub = () => committed(HUB_RULEBOOK);
const SDLAF_RULEBOOK = 'talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json';
// The town the tests start from (owner, 2026-12-14, after making a six-person town the new version 1: thirty tests that expected Marvin failed). Version 1
// is whatever town was last made the starting point, and it will change again; what a test checks is how the app behaves on a town it knows. So the tests
// have a town of their own, testing/fixtures/full-town.json (her eight individuals and two schools' worth of facts, every rule on: version 1 as it was
// until that day), laid over the COMMITTED build's rulebook files by the app's own layTown (the fields, the words and the pages are today's; a field added
// since keeps the build's value). Made once for a test's process: the two files, the ontology's and the model's beside it.
let town = null;
export function fullTown() {
  if (!town) {
    const dir = tempDir('southpark-town-');
    const hub = path.join(dir, path.basename(HUB_RULEBOOK)), sdlaf = path.join(dir, path.basename(SDLAF_RULEBOOK));
    fs.copyFileSync(committed(HUB_RULEBOOK), hub);
    fs.copyFileSync(committed(SDLAF_RULEBOOK), sdlaf);
    layTown({ hubPath: hub, sdlafPath: sdlaf, town: JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-town.json'), 'utf8')) });
    town = { hub, sdlaf };
  }
  return town;
}
export const townHub = () => fullTown().hub;
export const townModel = () => fullTown().sdlaf;
// The concept form of the tests' town, as the file the app writes for it (Make v1, and "write the concept file"). There is no committed one: the
// committed concept file is the concept form of the committed version 1, and beside the tests' town it is a file that "already said something other
// than the rulebook when this app started". The concept form is made from computed values, so the app itself makes it: an app on the tests' town is
// asked for its concept rulebook (GET /api/concepts/rulebook.json, the text writeConceptFile writes). Made once for a test's process.
let townConceptFile = null;
export async function townConcepts() {
  if (!townConceptFile) {
    const port = 43261, engine = 'typescript';
    const app = await startApp({ engine, port });
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/concepts/rulebook.json`, { headers: { 'X-ERB-Backend': engine } });
      const text = await res.text();
      if (!res.ok) throw new Error(`The concept form of the tests' town could not be made: ${text}`);
      if (!JSON.parse(text).Things?.data?.length) throw new Error('The concept form of the tests\' town has no individuals');
      const file = path.join(tempDir('southpark-town-concepts-'), 'talismans-southpark-ontology-concepts.json');
      fs.writeFileSync(file, text);
      townConceptFile = file;
    } finally { app.stop(); }
  }
  return townConceptFile;
}
// The committed files themselves, for an app to run on: a copy of the committed rulebook (version 1 as the build left it, every computed value
// baked in) with the committed model beside it, so that the town's file lays version 1's own facts and nothing of the tests' town. Only for a test
// that is ABOUT the files as the build writes them (the download that must be the build's ontology/ file, the file page's view of a built file):
// the tests' town is written by the app's own writer, which stores no computed value. Returns the rulebook's path, for RULEBOOK_PATH.
export function committedTown() {
  const dir = tempDir('southpark-committed-town-');
  const hub = path.join(dir, path.basename(HUB_RULEBOOK));
  fs.copyFileSync(committed(HUB_RULEBOOK), hub);
  fs.copyFileSync(committed(SDLAF_RULEBOOK), path.join(dir, path.basename(SDLAF_RULEBOOK)));
  return hub;
}
// A copy of a file in a folder of its own, for an app to save into (and keep its versions beside).
function copyOf(file) {
  const copy = path.join(tempDir('southpark-app-'), path.basename(file));
  fs.copyFileSync(file, copy);
  return copy;
}
