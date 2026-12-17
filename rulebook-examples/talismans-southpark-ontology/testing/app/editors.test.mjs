// The rulebook editors, from the app's side. Each form of the rulebook has the generated
// rulebook editor in a container of its own, and each form is a file that editor saves into.
//
// What holds here:
// * An editor is always a link. Running, the app says where it is; not running, the app starts
//   it (this project's own ./start.sh with the form's flag) and says how that is going, and a
//   launcher that gives up is reported with what it said.
// * A file saved from outside this app (an editor's Save, or by hand) while nothing is unsaved
//   here is taken in the next time a page asks how things stand: the rulebook file as the new
//   version 1, the concept file as the next version (kept in the app's database). The app writes
//   no file for it; the pages are told so.
// * Nothing is taken that would lose something: not over unsaved changes, not a concept file
//   saved from an earlier version, not a file the mapping refuses, not when both files changed,
//   and not a concept file that already said something else when the app started.
//
// The real editor is a Docker container that takes minutes to start, so the launcher here is a
// stand-in script; the real one was checked by hand (README, "The rulebook editors").
//
// Run: node --test testing/app/editors.test.mjs
// Nothing here writes the project's rulebook: every file is a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { PROJECT, startApp, tempDir, townConcepts, townHub, townModel } from '../her-app/lib.mjs';

const SDLAF_FILE = 'talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json';
const HUB = townHub();   // the tests' own town over the committed build (lib.mjs townHub), never the project's own file
function copyOfHub() {
  const dir = tempDir('southpark-editors-');
  const file = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(HUB, file);
  return file;
}
const conceptFileOf = (hub) => path.join(path.dirname(hub), 'talismans-southpark-ontology-concepts.json');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const versionIn = (document) => document.__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const facts = (page) => page.facts.filter((f) => f.is_in_effect).map((f) => `${f.subject_label} ${f.property_label} ${f.object_text}`);
// A rulebook editor's Save rewrites the whole file: its own indent, and a computed copy baked into every row.
const asAnEditorSaves = (file, document) => {
  for (const table of Object.values(document)) {
    if (!table || !Array.isArray(table.schema) || !table.schema.some((f) => f.name === 'Name' && f.type === 'calculated')) continue;
    for (const row of table.data) row.Name = String(Object.values(row)[0]);
  }
  fs.writeFileSync(file, JSON.stringify(document, null, 2));
};

// ------------------------------------------------------------------ an editor is always a link
test('a rulebook editor is started from the app, and one that does not start says why', async () => {
  const dir = tempDir('southpark-launcher-');
  const ports = { ontology: 43290, concept: 43291 };
  // The stand-in for ./start.sh: it notes how it was called; --concept-editor answers on the
  // concept editor's port after a moment and then stays (the real one follows the container's
  // log); --editor gives up the first time, as the real one does when Docker is not running,
  // and the second time neither answers nor ends.
  const launcher = path.join(dir, 'start.sh');
  fs.writeFileSync(launcher, `#!/usr/bin/env bash
echo "$1" >> "${dir}/calls"
if [[ "$1" == "--concept-editor" ]]; then
  echo "Starting the container..."
  sleep 1
  exec node -e "require('http').createServer((q, s) => s.end('the concept rulebook editor')).listen(${ports.concept})"
fi
if [[ "$1" == "--editor" && ! -f "${dir}/tried" ]]; then
  touch "${dir}/tried"
  echo "Cannot connect to the Docker daemon. Is the docker daemon running?" >&2
  exit 3
fi
if [[ "$1" == "--editor" && ! -f "${dir}/tried-twice" ]]; then
  touch "${dir}/tried-twice"
  echo "Waiting for the container..."
  exec sleep 600
fi
exec node -e "require('http').createServer((q, s) => s.end('the rulebook editor')).listen(${ports.ontology})"
`);
  const app = await startApp({ engine: 'typescript', port: 43287, env: {
    RULEBOOK_PATH: copyOfHub(), START_SCRIPT: launcher, EDITOR_START_LIMIT_MS: '2500',
    RULEBOOK_EDITOR_UI_PORT: String(ports.ontology), CONCEPT_EDITOR_UI_PORT: String(ports.concept) } });
  const until = async (form, state) => {
    for (let i = 0; i < 60; i++) {
      const editor = await app.api('GET', `/api/editor?form=${form}`);
      if (editor.state === state) return editor;
      await sleep(250);
    }
    throw new Error(`the ${form} editor never became ${state}: ${JSON.stringify(await app.api('GET', `/api/editor?form=${form}`))}`);
  };
  try {
    // Not running: the app says so, and where it will be.
    let editor = await app.api('GET', '/api/editor?form=concept');
    assert.deepEqual(editor, { form: 'concept', url: `http://localhost:${ports.concept}`, state: 'stopped' });
    await assert.rejects(app.api('GET', '/api/editor?form=accounting'), /no rulebook editor for the form "accounting": the forms are ontology and concept/);

    // Asked for, it is started with this project's own launcher and the form's flag, and it is running when it answers.
    editor = await app.api('POST', '/api/editor/start?form=concept');
    assert.equal(editor.state, 'starting');
    editor = await until('concept', 'running');
    assert.equal(await (await fetch(editor.url)).text(), 'the concept rulebook editor');
    assert.deepEqual(fs.readFileSync(path.join(dir, 'calls'), 'utf8').trim().split('\n'), ['--concept-editor']);
    // Asked again while it runs: nothing is started twice.
    assert.equal((await app.api('POST', '/api/editor/start?form=concept')).state, 'running');
    assert.deepEqual(fs.readFileSync(path.join(dir, 'calls'), 'utf8').trim().split('\n'), ['--concept-editor']);

    // A launcher that gives up: the reason is what it said, and asking again tries again.
    await app.api('POST', '/api/editor/start?form=ontology');
    editor = await until('ontology', 'failed');
    assert.match(editor.reason, /start\.sh --editor ended \(3\) before the editor answered/);
    assert.match(editor.reason, /Cannot connect to the Docker daemon/);
    // A launcher that neither answers nor ends is stopped after its time limit, and said so.
    assert.equal((await app.api('POST', '/api/editor/start?form=ontology')).state, 'starting');
    editor = await until('ontology', 'failed');
    assert.match(editor.reason, /did not answer at http:\/\/localhost:43290 within 3 s, so its launcher was stopped\.\nWaiting for the container\.\.\./);
    await app.api('POST', '/api/editor/start?form=ontology');
    editor = await until('ontology', 'running');
    assert.equal(await (await fetch(editor.url)).text(), 'the rulebook editor');

    // The page a link goes to while its editor is not running is there, for both forms.
    for (const page of ['/editor.html?form=concept', '/editor.js']) assert.equal((await fetch(`http://127.0.0.1:43287${page}`)).status, 200, page);
  } finally {
    app.stop();
    await sleep(300);
    // The launchers go with the app.
    for (const port of Object.values(ports)) await assert.rejects(fetch(`http://127.0.0.1:${port}`), `the stand-in editor on ${port} was left running`);
  }
});

// The editor without Docker runs edit-rulebook.sh --host, which needs the `effortless` command. The app carries its own (the
// jobs find it: cliEnv), but the editor's launcher was given the app's bare environment: in a preview that starts the app with a
// trimmed PATH it said "the rulebook editor without Docker needs 'effortless', which is not on this machine's PATH" (2026-12-10).
test('a rulebook editor is launched where the app\'s own effortless command is on the PATH, as the jobs\' are', async () => {
  const dir = tempDir('southpark-launcher-path-');
  fs.mkdirSync(path.join(dir, 'bin'));
  fs.symlinkSync(process.execPath, path.join(dir, 'bin', 'node'));          // a PATH of its own: node, and nothing that carries effortless
  const launcher = path.join(dir, 'start.sh');
  fs.writeFileSync(launcher, `#!/usr/bin/env bash\ncommand -v effortless > "${dir}/found" || echo none > "${dir}/found"\nexit 1\n`);
  const app = await startApp({ engine: 'typescript', port: 43284, env: { RULEBOOK_PATH: copyOfHub(), START_SCRIPT: launcher, PATH: `${path.join(dir, 'bin')}:/usr/bin:/bin` } });
  try {
    await app.api('POST', '/api/editor/start?form=concept');
    for (let i = 0; i < 40 && !fs.existsSync(path.join(dir, 'found')); i++) await sleep(100);
    const found = fs.readFileSync(path.join(dir, 'found'), 'utf8').trim();
    assert.match(found, /effortless$/, `the launcher finds the command (it found: ${found})`);
  } finally { app.stop(); }
});

// ------------------------------------------------------------------ a site with no Docker
// A published site has no docker, and one address. Its editors run there without Docker
// (start.sh runs edit-rulebook.sh --host), each under /editor/<form>/ of the app, which passes the
// requests on (2026-11-29: the published site's editor page showed "start.sh --sdlaf-editor ended
// (1) ... Required command 'docker' was not found.", and saying the editor is not available there
// is no answer: the editor is the point of the demo).
test('on a machine with no docker, a rulebook editor runs here, under /editor/<form>/ of the app', async () => {
  const dir = tempDir('southpark-no-docker-');
  const ports = { '--editor': 43255, '--concept-editor': 43256, '--sdlaf-editor': 43257 };
  // The stand-in for ./start.sh: it notes how it was called and the path it was told, and serves
  // that path on the form's UI port as an editor does: its boot status, and anything else echoed.
  const launcher = path.join(dir, 'start.sh');
  fs.writeFileSync(launcher, `#!/usr/bin/env bash
echo "$1 $EDITOR_BASE_PATH" >> "${dir}/calls"
case "$1" in --editor) PORT=${ports['--editor']};; --concept-editor) PORT=${ports['--concept-editor']};; *) PORT=${ports['--sdlaf-editor']};; esac
exec node -e '
const base = process.env.EDITOR_BASE_PATH;
require("http").createServer((q, s) => {
  if (!q.url.startsWith(base)) { s.statusCode = 404; return s.end("not under " + base); }
  if (q.url === base + "__boot/status") return s.end(JSON.stringify({ state: "ready" }));
  let body = ""; q.on("data", (d) => body += d); q.on("end", () => s.end(q.method + " " + q.url + " " + body));
}).listen(Number(process.argv[1]));' $PORT
`);
  // A PATH that has what the app runs and no docker, as on a published site.
  const bin = path.join(dir, 'bin');
  fs.mkdirSync(bin);
  for (const tool of ['node', 'bash', 'python3', 'psql']) {
    const found = (process.env.PATH || '').split(path.delimiter).map((d) => path.join(d, tool)).find((f) => fs.existsSync(f));
    if (found) fs.symlinkSync(found, path.join(bin, tool));
  }
  // A "docker" that is not a command (a folder, a file that cannot run) does not count: start.sh's
  // `command -v docker` would not find it either.
  const lookalikes = path.join(dir, 'lookalikes');
  fs.mkdirSync(path.join(lookalikes, 'docker'), { recursive: true });
  const notRunnable = path.join(dir, 'not-runnable');
  fs.mkdirSync(notRunnable);
  fs.writeFileSync(path.join(notRunnable, 'docker'), 'not a program', { mode: 0o644 });
  const app = await startApp({ engine: 'typescript', port: 43259, env: {
    RULEBOOK_PATH: copyOfHub(), START_SCRIPT: launcher, EDITOR_START_LIMIT_MS: '5000', PATH: [bin, lookalikes, notRunnable, '/bin'].join(path.delimiter),
    RULEBOOK_EDITOR_UI_PORT: String(ports['--editor']), CONCEPT_EDITOR_UI_PORT: String(ports['--concept-editor']), SDLAF_EDITOR_UI_PORT: String(ports['--sdlaf-editor']) } });
  const APP = 'http://127.0.0.1:43259';
  const until = async (form, state) => {
    for (let i = 0; i < 40; i++) {
      const editor = await app.api('GET', `/api/editor?form=${form}`);
      if (editor.state === state) return editor;
      await sleep(250);
    }
    throw new Error(`the ${form} editor never became ${state}: ${JSON.stringify(await app.api('GET', `/api/editor?form=${form}`))}`);
  };
  try {
    // Not running yet: its link is a path of this app, and a page asked for there goes to the page that starts it.
    assert.deepEqual(await app.api('GET', '/api/editor?form=sdlaf'), { form: 'sdlaf', url: '/editor/sdlaf/', state: 'stopped', follows: true });
    const before = await fetch(`${APP}/editor/sdlaf/`, { redirect: 'manual', headers: { accept: 'text/html' } });
    assert.equal(before.status, 302);
    assert.equal(before.headers.get('location'), '/editor.html?form=sdlaf');

    // Started, it is this project's start.sh, told the path it is served under; it is running when it answers there.
    assert.equal((await app.api('POST', '/api/editor/start?form=sdlaf')).state, 'starting');
    const editor = await until('sdlaf', 'running');
    assert.equal(editor.url, '/editor/sdlaf/');
    assert.deepEqual(fs.readFileSync(path.join(dir, 'calls'), 'utf8').trim().split('\n'), ['--sdlaf-editor /editor/sdlaf/']);

    // Every request under its path goes on to it as it came, a body included, and comes back.
    assert.equal(await (await fetch(`${APP}/editor/sdlaf/api/tables/Individuals?limit=1`)).text(), 'GET /editor/sdlaf/api/tables/Individuals?limit=1 ');
    const saved = await fetch(`${APP}/editor/sdlaf/api/save-changes`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"rows":1}' });
    assert.equal(await saved.text(), 'POST /editor/sdlaf/api/save-changes {"rows":1}');
    const bare = await fetch(`${APP}/editor/sdlaf`, { redirect: 'manual' });
    assert.equal(bare.headers.get('location'), '/editor/sdlaf/');

    // The other forms the same way, each on its own.
    await app.api('POST', '/api/editor/start?form=concept');
    assert.equal((await until('concept', 'running')).url, '/editor/concept/');
    assert.equal(await (await fetch(`${APP}/editor/concept/__boot/status`)).text(), '{"state":"ready"}');
    assert.equal((await app.api('GET', '/api/editor?form=ontology')).state, 'stopped');
  } finally {
    app.stop();
    await sleep(300);
  }
});

// ------------------------------------------------------------------ the concept rulebook file, saved from outside
// The concept rulebook file is the concept form of version 1 (the build writes it, and Make v1). An
// editor's Save of it is laid over the rows and kept as the next version in the app's database; the
// app writes neither file for it.
// A change made here switches on a rule that is off: her five rules are on in the seed but Disjoint (until 2026-12-11 these
// tests switched on Inverse and Domain, on already, so the change they counted on was no change and four of them failed).
test('a concept rulebook saved from its editor is taken in as the next version, and never over something it would lose', async () => {
  const hub = copyOfHub(), conceptFile = conceptFileOf(hub);
  fs.copyFileSync(await townConcepts(), conceptFile);
  const hubText = fs.readFileSync(hub, 'utf8');
  let app = await startApp({ engine: 'typescript', port: 43288, env: { RULEBOOK_PATH: hub } });
  const env = { RULEBOOK_PATH: hub, DATABASE_URL: app.databaseUrl };
  try {
    const { api } = app;
    let state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.file.exists, state.file.changedOnDisk, state.news], [1, true, false, null]);

    // 1. Saved from the editor: a new person and a fact about them. Taken in at the next look, as version 2.
    let document = read(conceptFile);
    document.Things.data.push({ ThingId: 'Butters', Label: 'Butters', SortOrder: 30, Portrait: null });
    document.Person.data.push({ PersonId: 'Butters', Thing: 'Butters', IsAsserted: true, hasGradeLevel: 4, hasRole: null });
    document.isFriendOf.data.push({ isFriendOfId: 'made in the editor', Subject: 'Butters', Object: 'Stan' });
    asAnEditorSaves(conceptFile, document);
    const asSaved = fs.readFileSync(conceptFile, 'utf8');
    state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.version, 2, 'the editor\'s Save is the next version');
    assert.equal(state.changes.total, 0, 'and it is saved, not left as unsaved changes');
    assert.deepEqual([state.news.form, state.news.bad, state.file.changedOnDisk], ['concept', false, false]);
    assert.match(state.news.message, /^Rulebook v2: .*concepts\.json was saved from outside this app .* and has been taken into the ontology\.$/);
    assert.equal(fs.readFileSync(hub, 'utf8'), hubText, 'the rulebook file is not written');
    assert.equal(fs.readFileSync(conceptFile, 'utf8'), asSaved, 'nor the concept file: it is as the editor left it');
    assert.ok((await api('GET', '/api/town-admin/tables/Statements')).rows.some((s) => s.StatementId === 'Butters|isFriendOf|Stan' && s.IsStated === true), 'the rows hold it');
    const page = await api('GET', '/api/page');
    assert.ok(facts(page).includes('Butters is friend of Stan') && page.version === 2, 'the explainer page shows it');
    assert.deepEqual((await api('GET', '/api/versions')).versions.map((v) => v.number), [1, 2]);

    // 2. Saved again saying the same (the editor rewrites the whole file): nothing happens.
    const news = state.news.id;
    asAnEditorSaves(conceptFile, read(conceptFile));
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.news.id, state.file.changedOnDisk, state.changes.total], [2, news, false, 0]);

    // 3. With unsaved changes here it waits, and says so once.
    await api('POST', '/api/rules/disjoint/switch', { on: false });
    document = read(conceptFile);
    document.isFriendOf.data.push({ isFriendOfId: 'x', Subject: 'Butters', Object: 'Kyle' });
    asAnEditorSaves(conceptFile, document);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.file.changedOnDisk, state.news.form, state.news.bad], [2, true, 'concept', true]);
    assert.match(state.news.message, /changed on disk.*There are unsaved changes here, so it was not loaded by itself\./);
    assert.ok(state.changes.total > 0 && !state.changes.tables.Things, 'the unsaved changes are still only the reader\'s own');
    const waiting = state.news.id;
    assert.equal((await api('GET', '/api/town-admin/changes')).news.id, waiting, 'said once');

    // 4. Saved here meanwhile, the rows have moved on: the file was saved from an earlier version,
    //    and laying it over this one would undo the save. It is the reader's to load.
    const saved = await api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal(saved.version, 3);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.changes.total, state.file.changedOnDisk], [3, 0, true]);
    assert.equal(state.file.why, 'It was saved from rulebook v2 and the rulebook is now v3, so loading it would undo what was saved since.');
    assert.match(state.news.message, /saved from rulebook v/);
    assert.ok(read(conceptFile).isFriendOf.data.some((f) => f.Object === 'Kyle'), 'the file is as the editor left it');
    //    Loaded by hand it is unsaved changes, for the reader to look at and save.
    const loaded = await api('POST', '/api/concepts/load-file');
    assert.ok([...loaded.changes.tables.Statements.added, ...loaded.changes.tables.Statements.changed.map((c) => c.key)].includes('Butters|isFriendOf|Kyle'));
    assert.deepEqual([loaded.file.changedOnDisk, loaded.file.why], [false, null]);
    await api('POST', '/api/town-admin/discard');
    //    Overwriting it from the rows is putting it back to version 1: refused at version 3, done at version 1.
    await assert.rejects(api('POST', '/api/concepts/write-file'), /concept form of version 1/);
    await api('POST', '/api/versions/1/switch');
    let written = await api('POST', '/api/concepts/write-file');
    assert.deepEqual([written.file.changedOnDisk, written.file.why, versionIn(read(conceptFile))], [false, null, '1']);
    assert.equal(fs.readFileSync(hub, 'utf8'), hubText, 'the rulebook file is still not written');

    // 5. A file the mapping refuses: nothing changes, the reason is said, and it is not tried again.
    fs.writeFileSync(conceptFile, '{"not": "a concept rulebook"}');
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.changes.total, state.file.changedOnDisk, state.news.bad], [1, 0, true, true]);
    assert.match(state.file.why, /^It could not be loaded: /);
    const refused = state.news.id;
    assert.equal((await api('GET', '/api/town-admin/changes')).news.id, refused, 'said once');
    assert.ok((await api('GET', '/api/page')).facts.length > 0, 'the page still answers');
    written = await api('POST', '/api/concepts/write-file');
    assert.deepEqual([written.file.changedOnDisk, written.file.why], [false, null]);

    // 6. Edited while the app was not running: when it starts, the file says something else than
    //    the rulebook, and there is no telling which is the newer. It waits for the reader.
    app.stop();
    await sleep(300);
    document = read(conceptFile);
    document.isFriendOf.data.push({ isFriendOfId: 'y', Subject: 'Kyle', Object: 'Shelly' });
    asAnEditorSaves(conceptFile, document);
    const edited = fs.readFileSync(conceptFile, 'utf8');
    app = await startApp({ engine: 'typescript', port: 43288, env });
    state = await app.api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.changes.total, state.file.changedOnDisk], [1, 0, true]);
    assert.match(state.file.why, /already said something other than the rulebook when this app started/);
    await app.api('POST', '/api/rules/symmetric/switch', { on: false });
    await app.api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal(fs.readFileSync(conceptFile, 'utf8'), edited, 'and Save does not overwrite it');
    //    One that agrees with the rulebook is the app's own: nothing waits.
    await app.api('POST', '/api/versions/1/switch');
    await app.api('POST', '/api/concepts/write-file');
    app.stop();
    await sleep(300);
    asAnEditorSaves(conceptFile, read(conceptFile));
    app = await startApp({ engine: 'typescript', port: 43288, env });
    state = await app.api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.file.changedOnDisk, state.file.why, state.news], [false, null, null]);
  } finally {
    app.stop();
  }
});

// ------------------------------------------------------------------ the rulebook file, saved from outside
// A rulebook file saved from outside (its editor, git) is the new version 1: the rows are loaded from
// it, and the app writes no file for it. The versions kept in the database stay.
test('a rulebook saved from its editor is taken in as version 1, and no file is written for it', async () => {
  const hub = copyOfHub(), conceptFile = conceptFileOf(hub);
  fs.copyFileSync(await townConcepts(), conceptFile);
  const modelFile = path.join(path.dirname(hub), 'talismans-southpark-sdlaf-rulebook.json');
  const app = await startApp({ engine: 'typescript', port: 43289, env: { RULEBOOK_PATH: hub } });
  try {
    const { api } = app;
    await api('GET', '/api/town-admin/changes');
    const others = () => [fs.readFileSync(conceptFile, 'utf8'), fs.readFileSync(modelFile, 'utf8')];
    const untouched = others();

    // 1. Saved from the editor with a label changed and a new thing.
    let document = read(hub);
    document.Things.data.find((t) => t.ThingId === 'Marvin').Label = 'Grandpa Marvin';
    document.Things.data.push({ ...document.Things.data.find((t) => t.ThingId === 'Stan'), ThingId: 'Butters', Label: 'Butters', SortOrder: 30, Portrait: null });
    asAnEditorSaves(hub, document);
    const asSaved = fs.readFileSync(hub, 'utf8');
    let state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.changes.total, state.hubChangedOnDisk, state.news.form, state.news.bad], [1, 0, false, 'ontology', false]);
    assert.match(state.news.message, /rulebook\.json was saved from outside this app .* is version 1 now/);
    const page = await api('GET', '/api/page');
    assert.ok(page.things.some((t) => t.label === 'Grandpa Marvin') && page.version === 1, 'the explainer page shows it');
    //    The candidate facts the new thing implies were made, and are part of version 1.
    assert.ok((await api('GET', '/api/town-admin/tables/Statements')).rows.some((s) => s.StatementId === 'Butters|isFriendOf|Stan'), 'the new thing has its candidate facts');
    //    Nothing is left to save (found 2026-11-28, when every page's header began counting the model's
    //    rows), and no file was written: not the rulebook file, not the concept file, not the model's.
    assert.deepEqual([state.model.changes, state.unsavedTotal], [0, 0], 'nothing is left to save');
    assert.equal(fs.readFileSync(hub, 'utf8'), asSaved);
    assert.deepEqual(others(), untouched);
    assert.ok((await api('GET', '/api/sdlaf')).tables.Individuals.rows.some((r) => r.IndividualId === 'Butters'), 'the model follows, in its rows');

    // 2. Saved again saying the same: no new version, nothing said.
    const news = state.news.id;
    asAnEditorSaves(hub, read(hub));
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.news.id, state.hubChangedOnDisk], [1, news, false]);

    // 3. Taken in while the rows are a later version: the file is version 1 again, and the versions kept stay.
    await api('POST', '/api/rules/disjoint/switch', { on: false });
    assert.equal((await api('POST', '/api/town-admin/save', { name: 'A test' })).version, 2);
    document = read(hub);
    document.Things.data.find((t) => t.ThingId === 'Marvin').Label = 'Marvin';
    document.__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue = '40';   // whatever number it carries
    asAnEditorSaves(hub, document);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, versionIn(read(hub)), state.hubChangedOnDisk], [1, '40', false]);
    assert.deepEqual((await api('GET', '/api/versions')).versions.map((v) => v.number), [1, 2], 'version 2 is still there');
    //    The concept file was the concept form of the file before: an editor's Save of it now waits.
    document = read(conceptFile);
    document.isFriendOf.data.push({ isFriendOfId: 'z', Subject: 'Stan', Object: 'Wendy' });
    asAnEditorSaves(conceptFile, document);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.file.changedOnDisk, state.changes.total], [1, true, 0]);
    assert.match(state.file.why, /saved from the rulebook file as it was before .*rulebook\.json was saved from outside/);
    fs.writeFileSync(conceptFile, untouched[0]);

    // 4. Over unsaved changes here it waits; Discard changes takes it.
    await api('POST', '/api/rules/subproperty/switch', { on: false });
    document = read(hub);
    document.Things.data.find((t) => t.ThingId === 'Randy').Label = 'Randy M.';
    asAnEditorSaves(hub, document);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.hubChangedOnDisk, state.news.bad], [1, true, true]);
    assert.match(state.news.message, /The rulebook file changed on disk/);
    assert.ok(state.changes.total > 0);
    await api('POST', '/api/town-admin/discard');
    assert.ok((await api('GET', '/api/page')).things.some((t) => t.label === 'Randy M.'));

    // 5. A file caught while it is being written does not parse: nothing is said, it is looked at
    //    again. One that has lain like that is refused: nothing changes, it is said once, and the
    //    page still answers.
    const whole = fs.readFileSync(hub, 'utf8'), quiet = (await api('GET', '/api/town-admin/changes')).news.id;
    fs.writeFileSync(hub, whole.slice(0, 5000));
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.hubChangedOnDisk, state.news.id], [true, quiet], 'half written a moment ago: not a word');
    const aWhileAgo = new Date(Date.now() - 60000);
    fs.utimesSync(hub, aWhileAgo, aWhileAgo);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.hubChangedOnDisk, state.news.form, state.news.bad], [true, 'ontology', true]);
    assert.match(state.news.message, /changed on disk and could not be loaded: /);
    const refused = state.news.id;
    assert.equal((await api('GET', '/api/town-admin/changes')).news.id, refused, 'said once');
    assert.ok((await api('GET', '/api/page')).facts.length > 0);
    //    Written out whole, it is taken.
    fs.writeFileSync(hub, whole);
    state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.hubChangedOnDisk, false);

    // 6. Both files saved from outside at once: neither is taken, and the pages say so.
    const before = state.version;
    document = read(hub);
    document.Things.data.find((t) => t.ThingId === 'Sharon').Label = 'Sharon M.';
    asAnEditorSaves(hub, document);
    const concepts = read(conceptFile);
    concepts.Things.data.find((t) => t.ThingId === 'Stan').Label = 'Stanley';
    asAnEditorSaves(conceptFile, concepts);
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.hubChangedOnDisk, state.file.changedOnDisk, state.news.bad], [before, true, true, true]);
    assert.match(state.news.message, /Both rulebook files changed on disk/);
  } finally {
    app.stop();
  }
});

// The first look at the concept file lays it over the rows, which takes an engine. The first
// request a page makes names none, and the default engine (Postgres) may not be there: the look
// then takes an engine that is, and the app's own file is not mistaken for someone's edit.
test('the first look at the concept rulebook file does not need the default engine', async () => {
  const hub = copyOfHub(), port = 43292;
  fs.copyFileSync(await townConcepts(), conceptFileOf(hub));
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub, DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_no_such_database' } });
  try {
    assert.equal(app.engines.find((e) => e.id === 'postgres').ok, false, 'Postgres, the default engine, is not there');
    assert.equal((await fetch(`http://127.0.0.1:${port}/api/rows`)).status, 200);          // as a page starts: no engine named
    const state = await app.api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.file.exists, state.file.changedOnDisk, state.file.why, state.news], [true, false, null, null]);
    // Without the database there is nowhere to keep a version or the record of an edit: a change says so, is not
    // made, and no file is written.
    const before = fs.readFileSync(conceptFileOf(hub), 'utf8');
    await assert.rejects(app.api('POST', '/api/rules/disjoint/switch', { on: false }), /kept in this app's database, and .*erb_no_such_database cannot be reached/);
    assert.equal((await app.api('GET', '/api/town-admin/changes')).unsavedTotal, 0, 'the change was undone with the write that failed');
    assert.equal(fs.readFileSync(conceptFileOf(hub), 'utf8'), before);
  } finally {
    app.stop();
  }
});

// Owner, 2026-11-29, on the published site: "The concept rulebook file changed on disk ... It could not
// be loaded: the concept form needs Python" with no choice that works. Where the mapping cannot run, the
// concept file is a build output nobody can load or rewrite: it is not watched, and Save leaves it alone.
test('where the mapping cannot run, a concept file that differs is no notice and no choice', async () => {
  const hub = copyOfHub(), port = 43292;
  const document = read(await townConcepts());
  document.__meta__.data.push({ MetaKey: 'edited-by-hand', StringValue: 'yes' });
  fs.writeFileSync(conceptFileOf(hub), JSON.stringify(document, null, 2));
  const before = fs.readFileSync(conceptFileOf(hub), 'utf8');
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hub, CONCEPTS_UNAVAILABLE: '1' } });
  try {
    for (let i = 0; i < 2; i++) {
      const state = await app.api('GET', '/api/town-admin/changes');
      assert.deepEqual([state.file.exists, state.file.changedOnDisk, state.file.why, state.news], [true, false, null, null]);
    }
    await app.api('POST', '/api/rules/disjoint/switch', { on: false });
    const saved = await app.api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal(fs.readFileSync(conceptFileOf(hub), 'utf8'), before, 'the file is left alone');
    assert.equal(saved.message.includes('concept'), false, 'and Save does not mention it');
  } finally {
    app.stop();
  }
});

// ------------------------------------------------------------------ both changed: the reader chooses which to keep
// A rulebook saved from outside while there are unsaved changes here is not taken by itself:
// it is a conflict, and the reader chooses. Neither choice writes a file. Keep this app's version:
// the file is version 1 now, and the rows here are kept as the next version in the database
// (nothing is lost). Keep the file's version: the unsaved changes are dropped and the file is taken
// in exactly as it is when nothing is unsaved.
test('a rulebook saved from outside over unsaved changes: the reader chooses which version to keep', async () => {
  const hub = copyOfHub();
  const app = await startApp({ engine: 'typescript', port: 43293, env: { RULEBOOK_PATH: hub } });
  const rule = (page, id) => page.rules.find((r) => r.rule_id === id).is_enabled;
  const label = (page, id) => page.things.find((t) => t.thing_id === id)?.label ?? page.things.find((t) => t.label.startsWith(id)).label;
  try {
    const { api } = app;
    let state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.conflict, null, 'no conflict while the file is as this app loaded it');
    await assert.rejects(api('POST', '/api/town-admin/conflict', { keep: 'mine' }), /no conflict/i);

    // 1. Unsaved here (the chain rule off: every rule is on in version 1) and the editor saves a label: a conflict, and both choices are offered.
    await api('POST', '/api/rules/chain/switch', { on: false });
    let document = read(hub);
    document.Things.data.find((t) => t.ThingId === 'Randy').Label = 'Randy M.';
    asAnEditorSaves(hub, document);
    let asSaved = fs.readFileSync(hub, 'utf8');
    state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.hubChangedOnDisk, true);
    assert.ok(state.conflict, 'the state names the conflict');
    assert.equal(state.conflict.unsaved, state.changes.total);
    assert.match(state.conflict.message, /changed on disk/);
    assert.ok(state.conflict.keepMine && state.conflict.keepFile, 'with the words of both choices');
    await assert.rejects(api('POST', '/api/town-admin/conflict', { keep: 'both' }), /keep is mine or file/);

    //    Keep this app's version: kept as version 2 in the database; the file, as the editor saved it, is version 1.
    let r = await api('POST', '/api/town-admin/conflict', { keep: 'mine' });
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.hubChangedOnDisk, state.conflict, state.changes.total, state.version], [false, null, 0, 2]);
    assert.match(r.message, /v2.*version 1 now/);
    assert.equal(fs.readFileSync(hub, 'utf8'), asSaved, 'the file is not written');
    let page = await api('GET', '/api/page');
    assert.deepEqual([rule(page, 'chain'), label(page, 'Randy')], [false, 'Randy'], 'the rows are this app\'s');
    await api('POST', '/api/versions/1/switch');
    page = await api('GET', '/api/page');
    assert.deepEqual([rule(page, 'chain'), label(page, 'Randy')], [true, 'Randy M.'], 'version 1 is what the editor saved');
    await api('POST', '/api/versions/2/switch');

    // 2. Again, and this time keep the file's version: the unsaved change is dropped, the file is taken as version 1.
    await api('POST', '/api/rules/disjoint/switch', { on: false });
    document = read(hub);
    document.Things.data.find((t) => t.ThingId === 'Sharon').Label = 'Sharon M.';
    asAnEditorSaves(hub, document);
    asSaved = fs.readFileSync(hub, 'utf8');
    state = await api('GET', '/api/town-admin/changes');
    assert.ok(state.conflict);
    r = await api('POST', '/api/town-admin/conflict', { keep: 'file' });
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.hubChangedOnDisk, state.conflict, state.changes.total, state.version], [false, null, 0, 1]);
    page = await api('GET', '/api/page');
    assert.deepEqual([rule(page, 'disjoint'), rule(page, 'chain'), label(page, 'Sharon')], [true, true, 'Sharon M.'], 'the editor\'s file is the rows, the change made here is dropped');
    assert.equal(fs.readFileSync(hub, 'utf8'), asSaved, 'and the file is not written');
    assert.match(r.message, /Kept the file's version/);
    assert.deepEqual((await api('GET', '/api/versions')).versions.map((v) => v.number), [1, 2], 'version 2 is still there');
  } finally {
    app.stop();
  }
});

// ------------------------------------------------------------------ the model's rulebook file, saved from its editor
// The model's rulebook editor saves the model's file. Its stored rows are laid over the ontology like an
// Excel import's (stated back as her facts) and kept as the next version; never over unsaved changes.
test('the model rulebook saved from its editor is taken in as the next version, and never over unsaved changes', async () => {
  const hub = copyOfHub(), modelFile = path.join(path.dirname(hub), path.basename(SDLAF_FILE));
  fs.copyFileSync(townModel(), modelFile);
  const app = await startApp({ engine: 'typescript', port: 43289, env: { RULEBOOK_PATH: hub } });
  try {
    const { api } = app;
    const rule = (page, id) => page.rules.find((r) => r.rule_id === id).is_enabled;
    const savedWith = (values) => {
      const document = read(modelFile);
      Object.assign(document.Reasoning.data.find((r) => r.ReasoningId === 'south-park'), values);
      asAnEditorSaves(modelFile, document);
    };
    let state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.model.changedOnDisk, state.news], [1, false, null]);
    assert.equal(rule(await api('GET', '/api/page'), 'chain'), true);

    // 1. Saved from the editor: a rule switched off (every rule is on in version 1). Taken in at the next look, as version 2.
    savedWith({ ChainIsOn: false });
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.changes.total, state.model.changedOnDisk, state.news.bad], [2, 0, false, false]);
    assert.match(state.news.message, /^Rulebook v2: .*sdlaf-rulebook\.json was saved from outside this app .* rows were taken into the ontology\.$/);
    assert.equal(rule(await api('GET', '/api/page'), 'chain'), false, 'the explainer shows it');
    assert.equal((await api('GET', '/api/sdlaf')).tables.Reasoning.rows.find((r) => r.ReasoningId === 'south-park').ChainIsOn, false);

    // 2. Saved again, saying the same: nothing.
    const news = state.news.id;
    savedWith({ ChainIsOn: false });
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.news.id], [2, news]);

    // 3. Saved while a change is unsaved here: it waits, and says so. (Her rules are on in the seed: the change here
    // switches one off, and the Save another; until 2026-12-11 this switched on rules already on, and changed nothing.)
    await api('POST', '/api/rules/domain/switch', { on: false });
    savedWith({ SymmetricIsOn: false });
    state = await api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.news.bad], [2, true]);
    assert.match(state.news.message, /unsaved changes here/);
    assert.equal(rule(await api('GET', '/api/page'), 'symmetric'), true);
  } finally {
    app.stop();
  }
});

// The model's rulebook editor follows the town, but only when somebody goes to it (owner, 2026-12-10: "leave the editor out of all
// updates except when the rulebook tab is selected directly"): its database holds the town's rows as they are now once the editor is
// opened, and not after every change on a tab. A stand-in database is made the way the editor's is (the model's own reset script),
// never the real editor's, and a stand-in server answers where the editor would.
// (its boot page says when it last built, as the editor's does: builtAt, changed by a test to stand for a rebuild)
const standIn = async (port, onRequest = () => {}) => {
  const { createServer } = await import('node:http');
  const server = createServer((req, res) => { onRequest(req); res.setHeader('content-type', 'application/json'); res.end(req.method === 'GET' ? JSON.stringify({ state: 'ready', checkedAt: server.builtAt }) : '{}'); });
  server.builtAt = '2026-12-11T00:00:00+00:00';
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  return server;
};
test('the model\'s rulebook editor is made level with the town when it is opened, not after every change; a rebuilt editor is put right at the next opening', async () => {
  const name = 'erb_talismans_southpark_sdlaf_editor_test';
  const url = `postgresql://postgres@localhost:5432/${name}`;
  const psql = (...args) => execFileSync('psql', ['-X', '-q', '-At', '-d', 'postgres', ...args], { encoding: 'utf8' });
  const load = () => { psql('-c', `drop database if exists ${name} with (force)`); psql('-c', `create database ${name}`); execFileSync('bash', [path.join(PROJECT, 'talismans-southpark-sdlaf/postgres-bootstrap/reset-rulebook-db.sh'), url], { stdio: 'ignore' }); };
  const inEditor = (sql) => execFileSync('psql', ['-X', '-q', '-At', url, '-c', sql], { encoding: 'utf8' }).trim();
  const married = () => inEditor("select count(*) from marriages where partner_a = 'Stan' and partner_b = 'Randy'");
  const copy = copyOfHub();
  load();
  const editor = await standIn(43299);
  const app = await startApp({ port: 43296, engine: 'typescript', env: { RULEBOOK_PATH: copy, SDLAF_EDITOR_DATABASE_URL: url, SDLAF_EDITOR_UI_PORT: '43299' } });
  try {
    assert.equal(married(), '0');
    // A change on tab 4 and the looks a page makes every few seconds: the editor's database is left alone.
    await app.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'insert', table: 'Marriages', values: { MarriageId: 'new-pair', Reasoning: 'south-park', PartnerA: 'Stan', PartnerB: 'Randy' } }] });
    for (let i = 0; i < 3; i++) { await app.api('GET', '/api/town-admin/changes'); await app.api('GET', '/api/frame?form=sdlaf'); await sleep(300); }
    assert.equal(married(), '0', 'a change is not carried to the editor, and neither is a look');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).editor.state, 'not running', 'nothing has followed');
    // The editor is opened (its page asks the app): the town is in it before the page goes there, and the link says to ask.
    const opened = await app.api('POST', '/api/editor/start?form=sdlaf');
    assert.equal(opened.state, 'running');
    assert.equal(opened.follows, true, 'a link to it goes through its page');
    assert.equal(married(), '1', 'the town is in the editor once it is opened');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).editor.state, 'level');
    // The editor rebuilt from the file (its own Rebuild button) loads the file's rows, which are version 1 and not the town as it is now
    // (owner, 2026-12-13: "even rebuilding it from inside the editor does not bring in the most recent rulebook"): the next look at how
    // things stand (a page asks every few seconds) puts the town's back, once the editor says it built again.
    load();
    assert.equal(married(), '0');
    await app.api('GET', '/api/town-admin/changes');
    assert.equal(married(), '0', 'a look does not while the editor has not built again');
    editor.builtAt = '2026-12-13T00:00:00+00:00';
    await app.api('GET', '/api/town-admin/changes');
    assert.equal(married(), '1', 'the look after the editor built again does');
    // Rebuilt again, with nobody looking: the next opening does it too.
    load();
    editor.builtAt = '2026-12-13T00:01:00+00:00';
    assert.equal(married(), '0');
    await app.api('GET', '/api/editor?form=sdlaf');
    assert.equal(married(), '1', 'and so does the next opening');
    assert.equal((await app.api('GET', '/api/editor?form=concept')).follows, undefined, 'only the model\'s editor follows the town');
  } finally { app.stop(); editor.close(); }
});

// An editor built before the town's schema changed cannot hold the town's rows (found 2026-12-10, when a column was added to the
// model: its editor's database lacked it and the app said "reload it" at every look). The editor is asked to rebuild, once.
test('a model rulebook editor whose database is from an older build is asked to rebuild, once, and is level again after it', async () => {
  const name = 'erb_talismans_southpark_sdlaf_editor_old_test';
  const url = `postgresql://postgres@localhost:5432/${name}`;
  const psql = (...args) => execFileSync('psql', ['-X', '-q', '-At', '-d', 'postgres', ...args], { encoding: 'utf8' });
  const load = () => { psql('-c', `drop database if exists ${name} with (force)`); psql('-c', `create database ${name}`); execFileSync('bash', [path.join(PROJECT, 'talismans-southpark-sdlaf/postgres-bootstrap/reset-rulebook-db.sh'), url], { cwd: path.join(PROJECT, 'talismans-southpark-sdlaf'), stdio: 'ignore' }); };
  load();
  execFileSync('psql', ['-X', '-q', url, '-c', 'ALTER TABLE reasoning DROP COLUMN big_school_min_size CASCADE; CREATE VIEW vw_reasoning AS SELECT * FROM reasoning'], { stdio: 'ignore' });   // a database from before the column: its view has no column for it
  const asked = [];
  const editor = await standIn(43297, (req) => { if (req.method !== 'GET') asked.push(`${req.method} ${req.url}`); });
  const app = await startApp({ port: 43295, engine: 'typescript', env: { RULEBOOK_PATH: copyOfHub(), SDLAF_EDITOR_DATABASE_URL: url, SDLAF_EDITOR_API_URL: 'http://127.0.0.1:43297', SDLAF_EDITOR_UI_PORT: '43297' } });
  try {
    for (let i = 0; i < 3; i++) { const r = await app.api('GET', '/api/editor?form=sdlaf'); await sleep(300); assert.equal(r.state, 'running'); }
    for (let i = 0; i < 30 && !asked.length; i++) await sleep(200);
    assert.deepEqual(asked, ['POST /api/town-admin/run-build'], 'the editor is asked to rebuild, once, however many times it is opened');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).editor.state, 'rebuilding');
    // The editor rebuilt (its database is the file's again): the next look puts the town in it.
    load();
    await app.api('GET', '/api/editor?form=sdlaf');
    assert.equal((await app.api('GET', '/api/town-admin/changes')).editor.state, 'level');
  } finally { app.stop(); editor.close(); }
});

// The editor that follows the town is opened on the rows as they are, unsaved changes and all, so its Save is those rows and
// its own change: taken in over the unsaved changes, as one more unsaved change, while nothing changed here since it was
// opened (2026-12-11; until then it waited whenever anything was unsaved, and the stop Rulebook editor could change the town
// only at version 1: lap.test.mjs carried it as a todo, and the walkthrough film made version 1 off camera first).
test('the model rulebook saved from the editor that follows the town is taken in over the unsaved changes it was opened on', async () => {
  const name = 'erb_talismans_southpark_sdlaf_editor_take_test';
  const url = `postgresql://postgres@localhost:5432/${name}`;
  const psql = (...args) => execFileSync('psql', ['-X', '-q', '-At', '-d', 'postgres', ...args], { encoding: 'utf8' });
  psql('-c', `drop database if exists ${name} with (force)`); psql('-c', `create database ${name}`);
  execFileSync('bash', [path.join(PROJECT, 'talismans-southpark-sdlaf/postgres-bootstrap/reset-rulebook-db.sh'), url], { stdio: 'ignore' });
  const hub = copyOfHub(), modelFile = path.join(path.dirname(hub), path.basename(SDLAF_FILE));
  fs.copyFileSync(townModel(), modelFile);
  const editor = await standIn(43294);
  const app = await startApp({ engine: 'typescript', port: 43293, env: { RULEBOOK_PATH: hub, SDLAF_EDITOR_DATABASE_URL: url, SDLAF_EDITOR_UI_PORT: '43294' } });
  try {
    const { api } = app;
    const rule = async (id) => { const page = await api('GET', '/api/page'); return [...page.rules, ...page.addedRules].find((r) => r.rule_id === id).is_enabled; };
    // What the editor's Save writes: the rows it holds (the town as it was when it was opened) with the change made in it.
    const editorSaves = async (rows, values) => {
      const document = read(modelFile);
      for (const [table, data] of Object.entries(rows)) if (document[table]) document[table].data = structuredClone(data);
      Object.assign(document.Reasoning.data.find((r) => r.ReasoningId === 'south-park'), values);
      asAnEditorSaves(modelFile, document);
    };
    await api('POST', '/api/rules/domain/switch', { on: false });
    let state = await api('GET', '/api/town-admin/changes');
    assert.ok(state.changes.total > 0 && state.version === 1, 'a change is unsaved');

    // 1. The editor is opened on these rows; a rule is switched off in it (every rule is on in version 1) and saved: taken in, and nothing is lost.
    await api('POST', '/api/editor/start?form=sdlaf');
    await editorSaves(await api('GET', '/api/sdlaf/rows'), { ChainIsOn: false });
    state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.version, 1, 'no version is saved for the reader: the rows here were not theirs to name');
    assert.equal(state.news?.bad, false, state.news?.message);
    assert.match(state.news.message, /was saved from the model's rulebook editor, which held the rows here, unsaved changes and all\. Rows of the ontology it changed: 1\./);
    assert.equal(await rule('chain'), false, 'the editor\'s change is in');
    assert.equal(await rule('domain'), false, 'and the change that was unsaved is still made');
    assert.ok(state.changes.total > 0, 'both are unsaved, to review');

    // 2. The editor builds again after it was opened (its database loaded from the file): its Save waits, so nothing
    // unsaved here is undone by it.
    await api('GET', '/api/editor?form=sdlaf');
    const opened = await api('GET', '/api/sdlaf/rows');
    editor.builtAt = '2026-12-11T00:05:00+00:00';
    await editorSaves(opened, { ChainIsOn: false, TransitiveIsOn: false });
    state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.news.bad, true, state.news.message);
    assert.equal(await rule('transitive'), true, 'the Save of a rebuilt editor is not taken over unsaved changes');

    // 3. Opened again; something changes here after that: its next Save would undo it, so it waits, as before.
    await api('GET', '/api/editor?form=sdlaf');
    const held = await api('GET', '/api/sdlaf/rows');
    await api('POST', '/api/rules/symmetric/switch', { on: false });
    await editorSaves(held, { ChainIsOn: false, SubclassIsOn: false });
    state = await api('GET', '/api/town-admin/changes');
    assert.equal(state.news.bad, true);
    assert.match(state.news.message, /unsaved changes here/);
    assert.equal(await rule('symmetric'), false, 'the change made here is kept');
    assert.equal(await rule('subclass'), true, 'and the editor\'s Save waits');
  } finally { app.stop(); editor.close(); }
});
