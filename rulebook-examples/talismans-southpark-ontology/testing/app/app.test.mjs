// The app's own behaviour, beyond matching the original page: the live rows and
// Save, the candidate generator, and admin edits that the original page cannot
// make (a new property, a new name with its portrait, new wording), on more than
// one engine.
//
// Run: node --test testing/app/
// Nothing here writes the project's rulebook: saves go to a temporary copy.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { Workspace } from '../../app/lib/workspace.mjs';
import { expectedCandidates, syncCandidates } from '../../app/lib/candidates.mjs';
import { PROJECT, everyRuleOff, loadDatabase, startApp, tempDir, townHub } from '../her-app/lib.mjs';

const HUB = townHub();   // the tests' own town over the committed build (lib.mjs townHub), never the project's own file
function copyOfHub() {
  const dir = tempDir('southpark-hub-');
  const file = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(HUB, file);
  return file;
}
const ids = (rows, key) => rows.map((r) => r[key]).sort();

test('the rulebook file stores exactly the candidates the generator produces', () => {
  const ws = new Workspace(HUB);
  const expected = expectedCandidates(ws);
  for (const [table, key] of [['Statements', 'StatementId'], ['Firings', 'FiringId'], ['DisjointChecks', 'DisjointCheckId']]) {
    assert.deepEqual(ids(ws.rows(table), key), [...expected[table].keys()].sort(), table);
  }
  for (const row of ws.rows('Firings')) assert.deepEqual(row, expected.Firings.get(row.FiringId));
  for (const row of ws.rows('DisjointChecks')) assert.deepEqual(row, expected.DisjointChecks.get(row.DisjointCheckId));
  assert.deepEqual(syncCandidates(ws, 200000), { added: 0, removed: 0, nextSortOrder: 200000, lostStated: [] });
  assert.equal(ws.changes().total, 0);
});

test('a new individual gets its candidates, and loses them when it goes', () => {
  const ws = new Workspace(HUB);
  const before = { s: ws.rows('Statements').length, f: ws.rows('Firings').length, d: ws.rows('DisjointChecks').length };
  ws.insert('Things', { ThingId: 'Wendy', Label: 'Wendy', Kind: 'individual', SortOrder: 99, Portrait: null });
  const added = syncCandidates(ws, 500000);
  // The tests' town has 8 individuals before, and 8 object properties (her six, isAncestorOf and isSiblingOf): each property in both
  // directions with each of them, and membership of 3 classes (Person, School and Student).
  assert.deepEqual([ws.rows('Things').filter((t) => t.Kind === 'individual').length - 1, ws.rows('Properties').filter((p) => p.PropertyKind === 'object').length,
    ws.rows('Things').filter((t) => t.Kind === 'class').length], [8, 8, 3], 'the town the test starts from');
  assert.equal(ws.rows('Statements').length - before.s, 8 * 2 * 8 + 3);
  assert.ok(ws.get('Firings', 'subproperty:Randy|isParentOf|Wendy>Randy|isAncestorOf|Wendy'), 'a parent is an ancestor');
  assert.ok(ws.get('Firings', 'transitive:Marvin|isAncestorOf|Randy+Randy|isAncestorOf|Wendy>Marvin|isAncestorOf|Wendy'), 'and an ancestor of an ancestor');
  assert.equal(ws.rows('DisjointChecks').length - before.d, 2 * 8);
  assert.ok(ws.get('Firings', 'chain:Marvin|isParentOf|Randy+Randy|isParentOf|Wendy>Marvin|isGrandparentOf|Wendy'));
  assert.equal(ws.get('Statements', 'Wendy|isFriendOf|Stan').SortOrder >= 500000, true);
  assert.equal(added.removed, 0);
  ws.remove('Things', 'Wendy');
  syncCandidates(ws, 600000);
  assert.deepEqual({ s: ws.rows('Statements').length, f: ws.rows('Firings').length, d: ws.rows('DisjointChecks').length }, before);
  assert.equal(ws.changes().total, 0);
});

test('the workspace refuses what the rulebook does not allow', () => {
  const ws = new Workspace(HUB);
  assert.throws(() => ws.patch('Statements', 'Marvin|isParentOf|Randy', { Holds: true }), /is computed/);
  assert.throws(() => ws.patch('Statements', 'Marvin|isParentOf|Randy', { Subject: 'Nobody' }), /Things has no row "Nobody"/);
  assert.throws(() => ws.patch('Rules', 'inverse', { SortOrder: 'first' }), /whole number/);
  assert.throws(() => ws.patch('Rules', 'inverse', { RuleId: 'other' }), /key .* cannot be changed/);
  assert.throws(() => ws.insert('Rules', { RuleId: 'inverse' }), /already has a row/);
  assert.throws(() => ws.patch('Nope', 'x', {}), /no table Nope/);
});

// Only Make v1 writes the rulebook file (the versions after 1 are kept in the app's database).
test('the file is written (by Make v1) with the stored rows, as UTF-8, as version 1, and only when nobody else changed it', () => {
  const file = copyOfHub();
  const ws = new Workspace(file);
  // The tests' town has every rule on: a change to a rule is the rule switched the other way from what the town says.
  const was = { inverse: ws.get('Rules', 'inverse').IsEnabled, symmetric: ws.get('Rules', 'symmetric').IsEnabled };
  ws.patch('Rules', 'inverse', { IsEnabled: !was.inverse });
  assert.equal(ws.changes().total, 1, 'the rule switched is a change');
  ws.patch('PageTexts', 'title', { Text: 'South Park facts — café edition' });
  ws.settle(3);
  ws.writeFile();
  assert.equal(ws.changes().total, 0);
  assert.equal(ws.rulebookVersion(), 1);
  const text = fs.readFileSync(file, 'utf8');
  assert.ok(text.includes('café edition') && !text.includes('\\u00e9'), 'non-ASCII text is written as is, not escaped');
  const doc = JSON.parse(text), original = JSON.parse(fs.readFileSync(HUB, 'utf8'));
  assert.deepEqual(doc.Rules.schema, original.Rules.schema, 'the schema is untouched');
  assert.deepEqual(Object.keys(doc.Statements.data[0]), new Workspace(file).table('Statements').stored, 'rows hold stored fields only');
  const again = new Workspace(file);
  assert.equal(again.get('Rules', 'inverse').IsEnabled, !was.inverse);
  assert.equal(again.rulebookVersion(), 1, 'the file is version 1');
  // Someone else edits the file: this app must not overwrite it.
  ws.patch('Rules', 'symmetric', { IsEnabled: !was.symmetric });
  ws.settle(4);
  fs.appendFileSync(file, '\n');
  assert.equal(ws.hubChangedOnDisk(), true);
  assert.throws(() => ws.writeFile(), /changed on disk/);
  assert.deepEqual([ws.rulebookVersion(), ws.changes().total], [4, 0], 'and the refused write leaves the rows the version they were');
});

test('the rows are made a version without writing the file, and Discard goes back to it', () => {
  const file = copyOfHub();
  const before = fs.readFileSync(file, 'utf8');
  const ws = new Workspace(file);
  // Each rule is switched the other way from what the tests' town says (every rule on), so each is a change.
  const was = { inverse: ws.get('Rules', 'inverse').IsEnabled, symmetric: ws.get('Rules', 'symmetric').IsEnabled };
  ws.patch('Rules', 'inverse', { IsEnabled: !was.inverse });
  assert.equal(ws.changes().total, 1);
  ws.settle(2);
  assert.deepEqual([ws.rulebookVersion(), ws.changes().total], [2, 0], 'the rows are version 2, nothing unsaved');
  assert.equal(fs.readFileSync(file, 'utf8'), before, 'and the file is not written');
  ws.patch('Rules', 'symmetric', { IsEnabled: !was.symmetric });
  assert.equal(ws.changes().total, 1, 'the second rule switched is unsaved');
  ws.discard();
  assert.deepEqual([ws.get('Rules', 'symmetric').IsEnabled, ws.get('Rules', 'inverse').IsEnabled, ws.changes().total], [was.symmetric, !was.inverse, 0], 'Discard goes back to version 2, not to the file');
});

test('the version is the file\'s: rows loaded from elsewhere never move it, and it cannot be removed or made a word', () => {
  const ws = new Workspace(copyOfHub());
  const version = ws.rulebookVersion();
  // A workbook or a concept rulebook made before the rulebook had a version: its rows carry none.
  const without = structuredClone(ws.data);
  without.__meta__ = without.__meta__.filter((r) => r.MetaKey !== 'rulebook-version');
  ws.replaceAll(without);
  assert.equal(ws.rulebookVersion(), version, 'rows without a version row leave the version where it is');
  // One exported at another version.
  const other = structuredClone(ws.data);
  other.__meta__.find((r) => r.MetaKey === 'rulebook-version').StringValue = String(version + 7);
  ws.replaceAll(other);
  assert.equal(ws.rulebookVersion(), version, 'rows from another version do not carry their number in');
  assert.equal(ws.changes().total, 0, 'and neither load is an unsaved change');
  assert.throws(() => ws.remove('__meta__', 'rulebook-version'), /version/);
  assert.throws(() => ws.removeMany('__meta__', ['rulebook-version']), /version/);
  assert.throws(() => ws.patch('__meta__', 'rulebook-version', { StringValue: 'soon' }), /whole number/);
  assert.equal(ws.rulebookVersion(), version);
});

for (const engine of ['typescript', 'owl', 'postgres']) {
  test(`admin edits reach the page on the ${engine} engine: a new property, a new name, new wording`, async () => {
    const file = copyOfHub();
    const app = await startApp({ engine, port: 43296, env: { RULEBOOK_PATH: file } });
    try {
      const { api } = app;
      // 1. A property the original page does not have, wired to the Symmetric rule by a row.
      const made = await api('POST', '/api/town-admin/tables/Properties/rows', { PropertyId: 'isCousinOf', Label: 'is cousin of', PropertyKind: 'object',
        IsUserAddable: true, HasOneCurrentValue: false, IsSymmetric: true, SortOrder: 11 });
      assert.equal(made.candidates.added, 56 + 56, 'a candidate fact for every ordered pair of the eight, and a symmetric application for each');
      let page = await api('GET', '/api/page');
      assert.ok(page.properties.some((p) => p.label === 'is cousin of'), 'the Add fact form offers it');
      // 2. A fact with it, about a name the rulebook has never seen but a portrait answers to.
      await api('POST', '/api/rules/symmetric/switch', { on: true });
      const added = await api('POST', '/api/facts', { subject: 'Stan', property: 'isCousinOf', object: 'Kenny McCormick' });
      assert.equal(added.added, true);
      page = added.page;
      const kenny = page.things.find((t) => t.label === 'Kenny McCormick');
      assert.match(kenny.portrait_image, /Kenny-mccormick\.png/, 'the new thing found its portrait by name');
      const cards = page.conclusions.map((c) => `${c.target_subject_label} ${c.target_property_label} ${c.target_object_text} | ${c.card_text}`);
      assert.ok(cards.includes('Kenny McCormick is cousin of Stan | Worked out by the symmetric rule from “Stan is cousin of Kenny McCormick”.'), cards.join('\n'));
      // 3. Wording is a row too.
      await api('PATCH', '/api/town-admin/tables/FiringKinds/rows/symmetric', { Wording: 'both-ways rule' });
      page = await api('GET', '/api/page');
      assert.ok(page.conclusions.some((c) => c.card_text.startsWith('Worked out by the both-ways rule from')));
      // 4. Save keeps it all as the next version (in the app's database, not the file); Discard after a further edit returns to what was saved.
      const version = (await api('GET', '/api/page')).version;
      const saved = await api('POST', '/api/town-admin/save', { name: 'A test' });
      assert.ok(saved.rows > 100);
      assert.equal(saved.version, version + 1, 'Save answers with the version it made');
      assert.equal((await api('GET', '/api/page')).version, version + 1, 'and the page shows it');
      assert.equal(JSON.parse(fs.readFileSync(file, 'utf8')).Properties.data.some((p) => p.PropertyId === 'isCousinOf'), false, 'the rulebook file is not written');
      await api('POST', '/api/rules/inverse/switch', { on: false });   // (on in version 1)
      assert.equal((await api('GET', '/api/town-admin/changes')).changes.total, 1);
      await api('POST', '/api/town-admin/discard');
      page = await api('GET', '/api/page');
      assert.equal(page.unsaved, 0);
      assert.ok(page.properties.some((p) => p.label === 'is cousin of'), 'the saved property is still there');
      assert.equal(page.rules.find((r) => r.rule_id === 'inverse').is_enabled, true, 'and the rule switched off after the Save is on again, as saved');
      // 5. Every available engine still agrees on every computed value, by the harness's rule.
      const compared = await api('POST', '/api/conformance');
      assert.ok(compared.engines.length >= 2);
      assert.equal(compared.differingCount + compared.missingRowCount, 0, JSON.stringify(compared.differing.slice(0, 5), null, 1));
    } finally {
      app.stop();
    }
  });
}

// The TypeScript engine is the generated SDK called inside the app's own process:
// a click is one evaluate() over the live rows. No Python, no second process, no
// files. The server runs here with only node, npm and /bin (npm's shell) on its
// PATH (npm builds the SDK's dist/ if the build left it stale), and a ticked rule
// must still reach the page, quickly. (Until 2026-11-26 every click went
// python3 -> node -> temp files, about 0.5 s each.)
test('the TypeScript engine computes in the app process, with no python3 on the PATH', async () => {
  const bin = tempDir('southpark-bin-');
  for (const tool of ['node', 'npm']) {
    const found = spawnSync('which', [tool], { encoding: 'utf8' }).stdout.trim();
    assert.ok(found, `${tool} is on this machine`);
    fs.symlinkSync(found, path.join(bin, tool));
  }
  const PATH = `${bin}:/bin`;
  assert.notEqual(spawnSync('/usr/bin/which', ['python3'], { env: { PATH } }).status, 0, 'python3 is not reachable on this PATH');
  const app = await startApp({ engine: 'typescript', port: 43294, env: { RULEBOOK_PATH: copyOfHub(), PATH } });
  try {
    const { api } = app;
    await everyRuleOff(api);   // the tests' town has every rule on
    assert.deepEqual((await api('GET', '/api/page')).conclusions, [], 'with every rule off nothing is concluded');
    const timings = [];
    for (const on of [true, false, true]) {
      await api('POST', '/api/rules/inverse/switch', { on });
      const started = Date.now();
      const page = await api('GET', '/api/page');
      timings.push(Date.now() - started);
      const cards = page.conclusions.map((c) => `${c.target_subject_label} ${c.target_property_label} ${c.target_object_text}`).sort();
      assert.deepEqual(cards, on ? ['Randy is child of Marvin', 'Shelly is child of Randy', 'Stan is child of Randy'] : []);
    }
    const ts = (await api('GET', '/api/health')).engines.find((e) => e.id === 'typescript');
    assert.ok(ts.lastMs < 300, `one evaluation took ${ts.lastMs} ms`);
    assert.ok(Math.max(...timings) < 1000, `the page answered in ${timings.join(', ')} ms`);
  } finally {
    app.stop();
  }
});

// "Compare the engines" shows how long each engine took to compute the live rows. An
// engine that already computed them for the page answers the compare from its cache, so
// timing that answer measured a cache read: until 2026-11-26 the page showed
// "Postgres views 6009 ms · TypeScript 8 ms · OWL and SHACL rules 8 ms" when the
// computations had taken 5979, 95 and 1823 ms.
test('Compare the engines reports each engine\'s computation time, not a cache read', async () => {
  const port = 43293;
  const app = await startApp({ port, env: { RULEBOOK_PATH: copyOfHub() } });
  try {
    const { api } = app;
    const available = (await api('GET', '/api/engines')).engines.filter((e) => e.ok);
    assert.ok(available.length >= 2, 'at least two engines to compare');
    for (const e of available) {
      const r = await fetch(`http://127.0.0.1:${port}/api/page?backend=${e.id}`);
      assert.equal(r.status, 200, `the page on ${e.id}`);
    }
    const compared = await api('POST', '/api/conformance');
    const computed = Object.fromEntries((await api('GET', '/api/engines')).engines.map((e) => [e.id, e.lastMs]));
    for (const e of compared.engines) assert.equal(typeof computed[e.id], 'number', `${e.id} computed the rows`);
    const wrong = compared.engines.filter((e) => e.ms !== computed[e.id]).map((e) => `${e.label}: shown ${e.ms} ms, the computation took ${computed[e.id]} ms`);
    assert.deepEqual(wrong, []);
  } finally {
    app.stop();
  }
});

// The time beside "Computed by", on her page and on the model's page, is the engine's own time
// to compute the rows the page shows. TypeScript and OWL compute every table at once and keep
// the answer until a row changes, so a read they answer from it takes about a millisecond. The
// pages timed that read: on 2026-11-28 the model's page said "1 ms" for both, when the
// computations had taken 6 and 165 ms, and the owner asked whether those engines ran at all.
test('the time beside the engine is its computation time, not the time to read a kept answer', async () => {
  const port = 43291;
  const app = await startApp({ port, env: { RULEBOOK_PATH: copyOfHub(), SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    const get = async (url) => {
      const r = await fetch(`http://127.0.0.1:${port}${url}`);
      const j = await r.json();
      assert.equal(r.status, 200, `${url}: ${j.error}`);
      return j;
    };
    // Postgres keeps no answer: it computes a view each time the view is read.
    const keeping = (await get('/api/engines')).engines.filter((e) => e.ok && e.id !== 'postgres');
    assert.ok(keeping.some((e) => e.id === 'typescript'), 'TypeScript is available');
    const wrong = [];
    for (const e of keeping) {
      for (const read of ['first', 'second']) {
        const hers = await get(`/api/page?backend=${e.id}`);
        const took = (await get('/api/engines')).engines.find((x) => x.id === e.id).lastMs;
        if (hers.pageMs !== took) wrong.push(`her page, ${e.label}, ${read} read: shown ${hers.pageMs} ms, the computation took ${took} ms`);
        const town = await get(`/api/sdlaf?backend=${e.id}`);
        const modelTook = town.engines.find((x) => x.id === e.id).lastMs;
        if (town.ms !== modelTook) wrong.push(`the model's page, ${e.label}, ${read} read: shown ${town.ms} ms, the computation took ${modelTook} ms`);
      }
    }
    assert.deepEqual(wrong, []);
  } finally {
    app.stop();
  }
});

// A build's database step, and any reset, drops the project's database and loads it again from
// the rulebook file (scripts/erb_project.py reset_db). The Postgres engine went on believing its
// tables held the rows it had mirrored there, so the views answered for the file's rows. On
// 2026-11-28 another session's build reloaded the model's database under the running app, whose
// page then failed with "The engine computed no row Kyle|isParentOf|Shelly of Parenthoods" (a
// fact stated in the app and not yet saved). A change to a row the file also has is answered
// wrongly and says nothing, which is what this test does.
test('the Postgres engine mirrors the live rows again after its database is loaded again from the file', async () => {
  const app = await startApp({ engine: 'postgres', port: 43290, env: { RULEBOOK_PATH: copyOfHub() } });
  try {
    const { api } = app;
    const cards = async () => (await api('GET', '/api/page')).conclusions.map((c) => `${c.target_subject_label} ${c.target_property_label} ${c.target_object_text}`).sort();
    // The file's rows (the tests' town) have every rule on, and the database a reload makes holds the build's rows. The app's rows: every rule off but one.
    const fromFile = await cards();
    assert.ok(fromFile.length > 3, `the file's rows conclude more than the one rule does (${fromFile.join('; ')})`);
    await everyRuleOff(api);
    assert.deepEqual(await cards(), [], 'with every rule off nothing is concluded');
    await api('POST', '/api/rules/inverse/switch', { on: true });
    const live = ['Randy is child of Marvin', 'Shelly is child of Randy', 'Stan is child of Randy'];
    assert.deepEqual(await cards(), live, 'the rules switched in the app, not saved');
    loadDatabase(new URL(app.databaseUrl).pathname.slice(1));   // made again and loaded from the build, as reset_db does
    assert.deepEqual(await cards(), live, 'the page still answers for the rows the app holds');
  } finally {
    app.stop();
  }
});

// A stage's database has foreign keys (Dev's does now), and the mirror replaces a table by deleting its
// rows. Found 2026-11-29 on Production: editing a graph said `update or delete on table "graphs"
// violates foreign key constraint "fk_disjoint_checks_graph" on table "disjoint_checks"`. The mirror
// now replaces the tables that point at a changed table with it, in the keys' own order.
test('the Postgres engine mirrors a changed table that other tables point at, with foreign keys in the database', async () => {
  const app = await startApp({ engine: 'postgres', port: 43296, env: { RULEBOOK_PATH: copyOfHub() } });
  const psql = (sql) => execFileSync('psql', ['-d', app.databaseUrl, '-v', 'ON_ERROR_STOP=1', '-qAtc', sql]);
  try {
    const { api } = app;
    await api('GET', '/api/page');
    psql('ALTER TABLE disjoint_checks ADD CONSTRAINT fk_disjoint_checks_graph FOREIGN KEY (graph) REFERENCES graphs(graph_id)');
    const graph = (await api('GET', '/api/town-admin/tables/Graphs')).rows[0];
    await api('PATCH', `/api/town-admin/tables/Graphs/rows/${encodeURIComponent(graph.GraphId)}`, { Label: `${graph.Label} (edited)` });
    const page = await api('GET', '/api/page');
    assert.ok(page, 'the page answers');
    assert.equal(psql('SELECT label FROM graphs LIMIT 1').toString().trim(), `${graph.Label} (edited)`, 'the edited graph reached the database');
    assert.ok(Number(psql('SELECT count(*) FROM disjoint_checks').toString()) > 0, 'the rows that point at it are put back');
  } finally {
    try { psql('ALTER TABLE disjoint_checks DROP CONSTRAINT IF EXISTS fk_disjoint_checks_graph'); } catch { /* the database was made again */ }
    app.stop();
  }
});

// Excel, both ways, through the catalog's own tools: the app's export with one cell edited
// comes back as exactly that one change. The workbook holds about 31,000 formula cells, each
// saved with its result; the import reads those and computes nothing, so it answers in
// seconds. (Until 2026-11-26 the catalog's xlsx-to-rulebook recalculated the whole workbook
// first and never answered for this one: root finding cr-29-01.)
const EDIT_ONE_TEXT = `
import sys, zipfile
src, dst, old, new = sys.argv[1:5]
zin = zipfile.ZipFile(src)
hits = 0
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
    for info in zin.infolist():
        data = zin.read(info.filename)
        if info.filename == 'xl/sharedStrings.xml':
            text = data.decode('utf-8')
            hits = text.count('>' + old + '<')
            data = text.replace('>' + old + '<', '>' + new + '<').encode('utf-8')
        zout.writestr(info, data)
if hits != 1:
    sys.exit(f'expected the text once in the workbook, found it {hits} times')
`;

// Export and import are jobs (2026-11-27: the page used to hang for the whole tool run, and an
// import held every other write up until it finished). The request that starts one answers at
// once; the page polls the job, exactly as runJob does here.
async function runJob(base, kind, body) {
  const started = Date.now();
  const answer = await fetch(`${base}/api/town-admin/jobs/${kind}`, { method: 'POST', ...(body ? { body } : { headers: { 'content-type': 'application/json' } }) });
  const job = await answer.json();
  assert.equal(answer.status, 200, job.error);
  assert.equal(job.running, true, `starting the ${kind} answers while it runs`);
  assert.ok(Date.now() - started < 2000, `starting the ${kind} answered in ${Date.now() - started} ms, not at once`);
  return { started, done: () => waitForJob(base, kind) };
}
async function waitForJob(base, kind) {
  for (;;) {
    const job = await (await fetch(`${base}/api/town-admin/jobs/${kind}`)).json();
    if (!job.running) return job;
    await new Promise((r) => setTimeout(r, 250));
  }
}

test('Excel round trip, in the background: the export with one cell edited imports as that one change, in seconds', async () => {
  const file = copyOfHub();
  const port = 43295;
  const app = await startApp({ port, env: { RULEBOOK_PATH: file, XLSX_IMPORT_TIMEOUT_MS: '90000' } });
  try {
    const base = `http://127.0.0.1:${port}`;
    const exportJob = await (await runJob(base, 'export')).done();
    assert.equal(exportJob.ok, true, exportJob.error);
    const exported = await fetch(`${base}/api/town-admin/jobs/export/download`);
    assert.equal(exported.status, 200, 'the finished export downloads');
    const dir = tempDir('southpark-xlsx-');
    const original = path.join(dir, 'exported.xlsx'), edited = path.join(dir, 'edited.xlsx');
    fs.writeFileSync(original, Buffer.from(await exported.arrayBuffer()));
    assert.equal(fs.statSync(original).size, exportJob.result.bytes);

    const before = new Workspace(file).get('PageTexts', 'admin-title').Text;
    const after = `${before} (edited in Excel)`;
    const edit = spawnSync('python3', ['-c', EDIT_ONE_TEXT, original, edited, before, after], { encoding: 'utf8' });
    assert.equal(edit.status, 0, edit.stderr);

    // Sent exactly as the admin page sends it (app/public/admin.js): the file's bytes as an
    // ArrayBuffer, with NO content-type header (a browser adds none for an ArrayBuffer body).
    // The test once sent application/octet-stream, so it passed while the page answered
    // "Send the workbook as the request body" (2026-11-26).
    const asThePageSendsIt = (file) => { const b = fs.readFileSync(file); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };

    // While an import runs, an edit is not held up; and since loading the workbook's rows
    // would then undo that edit, the import refuses instead.
    const racing = await runJob(base, 'import', asThePageSendsIt(edited));
    const editStarted = Date.now();
    await app.api('PATCH', '/api/town-admin/tables/PageTexts/rows/admin-intro', { Text: 'Edited while the workbook was read' });
    assert.ok(Date.now() - editStarted < 1500, `an edit during the import waited ${Date.now() - editStarted} ms`);
    const refused = await racing.done();
    assert.equal(refused.ok, false, 'the import refuses to undo the edit');
    assert.equal(refused.error, new Workspace(file).get('PageTexts', 'admin-import-stale').Text);
    assert.equal((await app.api('GET', '/api/town-admin/changes')).changes.total, 1, 'only the edit is pending');
    await app.api('POST', '/api/town-admin/discard');

    const imported = await runJob(base, 'import', asThePageSendsIt(edited));
    const job = await imported.done();
    const seconds = (Date.now() - imported.started) / 1000;
    assert.equal(job.ok, true, job.error);
    assert.ok(seconds < 60, `the import took ${seconds.toFixed(0)} s`);
    assert.deepEqual(job.result.changes, { total: 1, mine: 1, tables: { PageTexts: { added: [], changed: [{ key: 'admin-title', fields: { Text: [before, after] } }], removed: [] } } });
    assert.deepEqual(job.result.schemaDiffers, []);
    assert.deepEqual(job.result.summary.warnings, [], 'the workbook carried its stored results');
    // The same workbook unedited changes nothing.
    await app.api('POST', '/api/town-admin/discard');
    const same = await (await runJob(base, 'import', asThePageSendsIt(original))).done();
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.changes.total, 0);
  } finally {
    app.stop();
  }
});
