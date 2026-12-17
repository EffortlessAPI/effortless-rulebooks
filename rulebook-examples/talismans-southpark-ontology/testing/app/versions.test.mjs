// The rulebook's versions. Version 1 is the rulebook file, what the platform builds; every Save is
// the next version, kept in the app's own database (the RulebookVersions table) and never in a file
// (owner, 2026-11-29: "THE PLATFORM and THE RUNNING APP are two VERY DIFFERENT things. We need the
// VERSION of the app (v1) to live in the rulebook. ... v2, v3, v4 are EPHEMERAL at the project
// level. ... Saving v2 should happen inside of that ephemeral dev db ... but NOT in the project's own
// rulebook."). A version is named by a hash of what it says; the app switches to any version and goes
// back to only version 1; Make v1 writes a version into the three files as the new version 1.
//
// Run: node --test testing/app/versions.test.mjs
// Nothing here writes the project's files or its database: the app runs on copies of the committed
// files and on a database of its own (startApp), every request names the TypeScript engine.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { startApp, loadDatabase, downloadHerPage, herPage, readHer, ourApp, readOurs, tempDir, townConcepts, townHub, townModel } from '../her-app/lib.mjs';

const HUB_NAME = 'effortless-rulebook.json';
const MODEL_NAME = 'talismans-southpark-sdlaf-rulebook.json';
const CONCEPT_NAME = 'talismans-southpark-ontology-concepts.json';
const NO_MODEL_DATABASE = 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never';
// Version 1 is the file, and its name is the file's own (a row of its __meta__): whatever the build's file is named, never a name kept here.
const V1_NAME = JSON.parse(fs.readFileSync(townHub(), 'utf8')).__meta__.data.find((r) => r.MetaKey === 'version-name')?.StringValue ?? null;
// The tests' own town (testing/fixtures/full-town.json): 22 stated facts, every rule on. So a change to a rule is the rule switched OFF, and
// what brings version 1 back is the town's own reset, the full town (version 1 with everything on, which this town is). Until 2026-12-13
// version 1 was her page as it opens (ten facts, every rule off), and this file still switched rules on and pressed her Reset button.
const TOWN = '22 stated facts, 15 conclusions, 0 contradictions';
const PORT = 43299;

// An app on the three files of the tests' own town (lib.mjs townHub, townModel, townConcepts), in a folder of its own: never one file of the
// tests' town beside two of the committed version 1, which is another town. hubText and modelText: the ontology's and the town's
// file as a test writes them. env: more settings (DATABASE_URL to start again on the database of an app before).
async function app({ dir, hubText, modelText, env = {} } = {}) {
  dir ??= tempDir('southpark-versions-');
  const hub = path.join(dir, HUB_NAME);
  if (!fs.existsSync(hub)) fs.writeFileSync(hub, hubText ?? fs.readFileSync(townHub(), 'utf8'));
  if (modelText && !fs.existsSync(path.join(dir, MODEL_NAME))) fs.writeFileSync(path.join(dir, MODEL_NAME), modelText);
  for (const [name, source] of [[MODEL_NAME, townModel], [CONCEPT_NAME, townConcepts]]) {
    if (!fs.existsSync(path.join(dir, name))) fs.copyFileSync(await source(), path.join(dir, name));
  }
  const running = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: hub, SDLAF_DATABASE_URL: NO_MODEL_DATABASE, ...env } });
  const files = [hub, path.join(dir, MODEL_NAME), path.join(dir, CONCEPT_NAME)];
  const sql = (query) => execFileSync('psql', ['-d', running.databaseUrl, '-v', 'ON_ERROR_STOP=1', '-qAt', '-F', '|', '-c', query], { encoding: 'utf8' }).trim();
  return { ...running, dir, hub, files, sql };
}
// Each file's text and time: what "not written" means.
const look = (files) => files.map((f) => ({ file: path.basename(f), text: fs.readFileSync(f, 'utf8'), mtime: fs.statSync(f).mtimeMs }));
const versionIn = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue;
const town = async (a) => (await a.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].Summary;
const listed = async (a) => (await a.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id).sort();
// The versions the database holds (set aside or not), as "number|name|set aside".
const kept = (a) => a.sql("SELECT number, coalesce(version_name, ''), set_aside_at IS NOT NULL FROM vw_rulebook_versions ORDER BY number, saved_at").split('\n').filter(Boolean);

test('Save writes none of the three rulebook files: the version is a row of the app\'s database', async () => {
  const a = await app();
  try {
    const before = look(a.files);
    await a.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    const saved = await a.api('POST', '/api/town-admin/save', { name: 'Kenny moves in' });
    assert.equal(saved.version, 2);
    assert.deepEqual(look(a.files), before, 'the rulebook file, the model file and the concept file are as they were, text and time');
    assert.deepEqual(kept(a), ['2|Kenny moves in|f'], 'version 2 is a row of the database');
    assert.equal(a.sql('SELECT hash FROM vw_rulebook_versions'), (await a.api('GET', '/api/versions')).hash, 'with the hash of what it says');
    assert.equal(a.sql('SELECT base_number FROM vw_rulebook_versions'), '1', 'saved from version 1');
    assert.ok(JSON.parse(a.sql('SELECT rows_json FROM vw_rulebook_versions')).Statements.some((s) => s.Subject === 'Kenny'), 'and its stored rows');
    assert.equal(fs.existsSync(path.join(a.dir, '.rulebook-versions')), false, 'nothing is kept on disk');
    const state = await a.api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.version, state.unsavedTotal, state.hubChangedOnDisk, state.conflict], [2, 0, false, null], 'and nothing is left to save');
  } finally {
    a.stop();
  }
});

test('saves are versions, named by a hash; any of them can be switched to, and reset leaves only version 1', async () => {
  const a = await app();
  try {
    const files = look(a.files);
    let v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'the rulebook file is version 1');
    assert.match(v.hash, /^[0-9a-f]{64}$/);
    const original = { hash: v.hash, facts: await listed(a), town: await town(a) };
    assert.equal(original.town, TOWN);

    // Version 2: Kenny moves in, named.
    await a.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/town-admin/save', { name: 'Kenny moves in' });
    // Version 3: the Inverse rule off, from the model's page (a version is always named).
    await a.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { InverseIsOn: false } }] });
    await a.api('POST', '/api/town-admin/save', { name: 'A test' });
    v = await a.api('GET', '/api/versions');
    assert.deepEqual(v.versions.map((x) => [x.number, x.name]), [[1, V1_NAME], [2, 'Kenny moves in'], [3, 'A test']]);
    assert.equal(v.current, 3);
    assert.equal(new Set(v.versions.map((x) => x.hash)).size, 3, 'three different towns, three hashes');
    assert.deepEqual(kept(a), ['2|Kenny moves in|f', '3|A test|f']);
    const third = { hash: v.hash, facts: await listed(a), town: await town(a) };
    // Kenny's friendship is one fact more, and one conclusion more (Stan is his friend too); the three child links are no longer concluded.
    assert.equal(third.town, '23 stated facts, 13 conclusions, 0 contradictions');

    // Switching is refused over unsaved changes, and changes nothing.
    await a.api('POST', '/api/rules/chain/switch', { on: false });
    assert.equal((await a.api('GET', '/api/town-admin/changes')).unsavedTotal > 0, true, 'the rule switched off is unsaved');
    await assert.rejects(() => a.api('POST', '/api/versions/1/switch'), /not saved yet/);
    await a.api('POST', '/api/town-admin/discard');
    assert.equal((await a.api('GET', '/api/town-admin/changes')).unsavedTotal, 0, 'discard goes back to version 3');
    assert.deepEqual(await listed(a), third.facts);

    // Back to version 1: the town's own facts, in every view.
    v = await a.api('POST', '/api/versions/1/switch');
    assert.deepEqual([v.current, v.hash], [1, original.hash]);
    assert.deepEqual(await listed(a), original.facts);
    assert.equal(await town(a), original.town);

    // And forward to version 3 again, from the database: the same town, the same hash.
    v = await a.api('POST', '/api/versions/3/switch');
    assert.deepEqual([v.current, v.hash, await town(a)], [3, third.hash, third.town]);
    assert.deepEqual(await listed(a), third.facts);
    assert.equal((await a.api('GET', '/api/town-admin/changes')).unsavedTotal, 0, 'a version switched to has nothing to save');

    // A town that says what version 1 says has version 1's hash, whatever its number.
    await a.api('POST', '/api/versions/1/switch');
    await a.api('POST', '/api/rules/transitive/switch', { on: false });
    await a.api('POST', '/api/town-admin/save', { name: 'A test' });
    assert.equal((await a.api('GET', '/api/versions')).current, 4, 'a rule switched off is a town not seen before: version 4');
    await a.api('POST', '/api/rules/transitive/switch', { on: true });
    await a.api('POST', '/api/town-admin/save', { name: 'A test' });
    v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.hash, v.versions.map((x) => x.number)], [1, original.hash, [1, 2, 3, 4]], 'saying what version 1 says is version 1 again');

    // Reset: only version 1 is left, in the database too, and the town is the file's.
    await a.api('POST', '/api/versions/3/switch');
    await a.api('POST', '/api/facts', { subject: 'Butters', property: 'isFriendOf', object: 'Kyle' });   // unsaved: nothing else works until it is saved or discarded
    await assert.rejects(a.api('POST', '/api/versions/reset'), /not saved yet/);
    await a.api('POST', '/api/town-admin/discard');
    v = await a.api('POST', '/api/versions/reset');
    assert.deepEqual([v.current, v.unsaved, v.versions.map((x) => x.number)], [1, 0, [1]]);
    assert.deepEqual(kept(a), []);
    assert.deepEqual(await listed(a), original.facts);
    assert.equal(await town(a), original.town);
    assert.ok(!(await a.api('GET', '/api/sdlaf')).tables.Individuals.rows.some((r) => ['Kenny', 'Butters'].includes(r.IndividualId)), 'the model has only her cast');

    // And the next Save is version 2 again.
    await a.api('POST', '/api/rules/symmetric/switch', { on: false });
    await a.api('POST', '/api/town-admin/save', { name: 'again' });
    assert.deepEqual((await a.api('GET', '/api/versions')).versions.map((x) => [x.number, x.name]), [[1, V1_NAME], [2, 'again']]);
    assert.deepEqual(look(a.files), files, 'saving, discarding, switching and resetting wrote no file');
  } finally {
    a.stop();
  }
});

// The versions after 1 live in the database, so they go with it: a database the build loads again
// from the rulebook file has only version 1. An app started again on the same database (a published
// stage) still has them.
test('an app started again on its database keeps the versions; a database loaded again from the file has only version 1', async () => {
  let a = await app();
  const { dir } = a;
  let databaseUrl = a.databaseUrl;
  try {
    await a.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/town-admin/save', { name: 'Kenny moves in' });
    const kenny = await listed(a);
    a.stop();

    a = await app({ dir, env: { DATABASE_URL: databaseUrl } });
    let v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => [x.number, x.name])], [1, [[1, V1_NAME], [2, 'Kenny moves in']]], 'the app opens on the file, version 1, and version 2 is still there');
    await a.api('POST', '/api/versions/2/switch');
    assert.deepEqual(await listed(a), kenny);
    a.stop();

    databaseUrl = loadDatabase(new URL(databaseUrl).pathname.slice(1));   // as a build's database step does
    a = await app({ dir, env: { DATABASE_URL: databaseUrl } });
    v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'only version 1');
    assert.ok(!(await listed(a)).some((id) => id.startsWith('Kenny')), 'and the town is the file\'s');
  } finally {
    a.stop();
  }
});

// Owner, 2026-11-29: after many test Saves, "Make v1" on a version makes it the starting point Reset
// goes back to. It is the one thing that writes the rulebook files: the platform builds the new
// version 1. The versions kept so far are set aside in the database, not deleted.
test('Make v1 writes the three files as version 1, sets the earlier versions aside, and reset goes back to it', async () => {
  const a = await app();
  try {
    await a.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/town-admin/save', { name: 'Kenny moves in' });
    await a.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { InverseIsOn: false } }] });
    await a.api('POST', '/api/town-admin/save', { name: 'A test' });
    let v = await a.api('GET', '/api/versions');
    assert.equal(v.current, 3);
    const stable = await listed(a), stableTown = await town(a), stableHash = v.hash;
    await assert.rejects(a.api('POST', '/api/versions/1/make-first'), /already version 1/);
    await a.api('POST', '/api/versions/2/switch');                       // made from another version than the current

    v = await a.api('POST', '/api/versions/3/make-first');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'version 3 is version 1, and the only one');
    assert.equal(v.hash, stableHash, 'what the rules say did not change');
    assert.deepEqual(await listed(a), stable);
    assert.deepEqual(kept(a), ['2|Kenny moves in|t', '3|A test|t'], 'the earlier versions are set aside, not deleted');

    // The three files say it, each as version 1.
    const [hub, model, concepts] = a.files;
    assert.deepEqual([versionIn(hub), versionIn(model), versionIn(concepts)], ['1', '1', '1']);
    assert.ok(JSON.parse(fs.readFileSync(hub, 'utf8')).Statements.data.some((s) => s.Subject === 'Kenny'), 'the rulebook file holds Kenny');
    assert.equal(JSON.parse(fs.readFileSync(hub, 'utf8')).Rules.data.find((r) => r.RuleId === 'inverse').IsEnabled, false, 'and the Inverse rule off');
    assert.equal(JSON.parse(fs.readFileSync(model, 'utf8')).Reasoning.data[0].InverseIsOn, false, 'in the model file too');
    assert.ok(JSON.parse(fs.readFileSync(model, 'utf8')).Individuals.data.some((r) => r.IndividualId === 'Kenny'), 'the model file too');
    assert.ok(JSON.parse(fs.readFileSync(concepts, 'utf8')).Things.data.some((r) => r.ThingId === 'Kenny'), 'and the concept file');
    const state = await a.api('GET', '/api/town-admin/changes');
    assert.deepEqual([state.unsavedTotal, state.hubChangedOnDisk, state.conflict, state.file.changedOnDisk, state.model.changedOnDisk], [0, false, null, false, false], 'the app wrote them: no conflict, nothing to take in');

    // A change after it is version 2; reset goes back to the new version 1, not to the repo's.
    const files = look(a.files);
    await a.api('POST', '/api/facts', { subject: 'Butters', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/town-admin/save', { name: 'A test' });
    v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [2, [1, 2]]);
    v = await a.api('POST', '/api/versions/reset');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]]);
    assert.deepEqual(await listed(a), stable);
    assert.equal(await town(a), stableTown);
    assert.deepEqual(look(a.files), files, 'and neither wrote a file');
  } finally {
    a.stop();
  }
});

// Until 2026-12-13 version 1 WAS her page as it opens, and this test said so. Version 1 is now whatever town was last made the starting point (the
// tests' own: her ten facts and twelve of the town's, every rule on), so her page as it opens is what her own Reset button gives: her ten facts
// switched on, in her order and wording, the town's own still listed and switched off, and every rule off.
test('her page as it opens is her Reset button away from version 1: Marvin is Randy\'s parent, and every rule is off', async () => {
  const a = await app();
  try {
    const { script } = await downloadHerPage();
    const hers = readHer(herPage(script)), ours = ourApp(a.api);
    await ours.reset();
    const v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'the app opens on version 1');
    const opened = readOurs(ours);
    assert.deepEqual(opened.facts.slice(0, hers.facts.length), hers.facts, 'version 1 lists her facts first, as her page does, each switched on');
    await ours.button('reset-original');
    const mine = readOurs(ours);
    assert.deepEqual(mine.facts.filter((f) => f.startsWith('[x]')), hers.facts, 'the facts switched on are hers, in her order and her words');
    const others = mine.facts.filter((f) => !f.startsWith('[x]'));
    assert.ok(others.length > 0 && others.every((f) => f.startsWith('[ ]') && f.endsWith('(removable)')), `the town's own facts are still listed, switched off: ${others.join('; ')}`);
    // By name: tab 1 lists the property chain second, as the film does, where her page lists it third (owner,
    // 2026-12-03; Rules.SortOrder). compare-app-with-her-app.mjs compares the switches the same way.
    assert.deepEqual(mine.rules.slice().sort(), hers.rules.slice().sort());
    assert.ok(mine.facts.includes('[x] Marvin is parent of Randy') && mine.rules.every((r) => r.startsWith('[ ]')));
  } finally {
    a.stop();
  }
});

// Owner, 2026-11-28: "If we have rules, and then we change them, we should get v2, and a different
// hash. But if we reset back to the original list of facts, we should then go back to v1 with the
// original hash. Then a different change v3. Then undo that and re-make the 2nd change and it should
// go back to v2." A version's number is the name of its hash: a hash not seen before is the next
// number, a hash seen before is the number it had (the widget on effortlessapi.com's How it works).
test('a version is its hash: going back to what a version says is that version again, with its number and its name', async () => {
  const a = await app();
  const save = async (name) => { await a.api('POST', '/api/town-admin/save', { name: name || 'A test' }); return a.api('GET', '/api/versions'); };
  const at = (v) => [v.current, v.hash];
  const marvin = encodeURIComponent('Marvin|isParentOf|Randy');
  try {
    const v1 = await a.api('GET', '/api/versions');
    assert.equal(v1.current, 1);

    // Change the rules: version 2, a new hash.
    await a.api('POST', '/api/rules/inverse/switch', { on: false });
    const v2 = await save('Inverse off');
    assert.equal(v2.current, 2);
    assert.notEqual(v2.hash, v1.hash);

    // The town's reset (the full town, as the Town panel's template does it: version 1's facts and rules laid again): back to version 1 and its hash.
    await a.api('POST', '/api/town/reset/full-town');
    assert.deepEqual(at(await save()), at(v1), 'reset is version 1 again');

    // A different change: version 3. A fact switched off this time.
    await a.api('POST', `/api/facts/${marvin}/switch`, { on: false });
    const v3 = await save();
    assert.equal(v3.current, 3);
    assert.ok(![v1.hash, v2.hash].includes(v3.hash));

    // Undo it: version 1 again (switching a fact back on leaves no trace in the rows).
    await a.api('POST', `/api/facts/${marvin}/switch`, { on: true });
    assert.deepEqual(at(await save()), at(v1), 'undoing the change is version 1 again');

    // Re-make the second change: version 2 again, its hash and the name it was saved under.
    await a.api('POST', '/api/rules/inverse/switch', { on: false });
    let v = await save();
    assert.deepEqual(at(v), at(v2), 'the same change is the same version');
    assert.deepEqual(v.versions.map((x) => [x.number, x.name]), [[1, V1_NAME], [2, 'Inverse off'], [3, 'A test']]);
    assert.equal(v.name, 'Inverse off');

    // Both kinds of change, then the town's reset: version 1.
    await a.api('POST', `/api/facts/${marvin}/switch`, { on: false });
    v = await save();
    assert.equal(v.current, 4);
    await a.api('POST', '/api/town/reset/full-town');
    v = await save();
    assert.deepEqual(at(v), at(v1));
    assert.deepEqual(v.versions.map((x) => x.number), [1, 2, 3, 4], 'no version was made twice');
    assert.deepEqual(kept(a).map((r) => r.split('|')[0]), ['2', '3', '4'], 'nor kept twice');
  } finally {
    a.stop();
  }
});

// Owner, 2026-11-29: v1 -> a to b -> v2 -> b to c -> v3 -> c to a -> v1 -> a to d -> v4. The version row
// is never part of the hash, so putting a cell back is the version that said so, with nothing new kept.
test('a cell changed a to b to c and back to a is version 1 again; the next change is version 4', async () => {
  const a = await app();
  const edit = (text) => a.api('PATCH', '/api/town-admin/tables/PageTexts/rows/' + encodeURIComponent(key), { Text: text });
  const save = async () => { await a.api('POST', '/api/town-admin/save', { name: 'A test' }); return a.api('GET', '/api/versions'); };
  let key;
  try {
    const v1 = await a.api('GET', '/api/versions');
    const row = (await a.api('GET', '/api/town-admin/tables/PageTexts')).rows[0];
    key = row.PageTextId;
    const original = row.Text;
    await edit(`${original} (b)`);
    const v2 = await save();
    await edit(`${original} (c)`);
    const v3 = await save();
    assert.deepEqual([v2.current, v3.current], [2, 3]);
    await edit(original);
    const back = await save();
    assert.deepEqual([back.current, back.hash], [1, v1.hash], 'c back to a is version 1, with its hash');
    await edit(`${original} (d)`);
    const v4 = await save();
    assert.equal(v4.current, 4);
    assert.deepEqual(v4.versions.map((x) => x.number), [1, 2, 3, 4], 'nothing was kept twice');
    assert.equal(new Set(v4.versions.map((x) => x.hash)).size, 4);
  } finally {
    a.stop();
  }
});

// Version 1 is the file as the app finds it, whatever number its __meta__ carries (on 2026-11-29 the
// project's file said 9, from the days when Save wrote it). Found 2026-11-28: Reset as the first thing
// done kept the file the app had found as a version, so version 1 was not the only one left.
// Version 1 is the files the app finds, the town's with the ontology's: the town's file is where the facts and the rule
// switches come from (its first look lays them over the ontology's rows), so the switch is the same in both, as Make v1 writes it
// (here the chain rule off, where the tests' town has it on).
test('the file the app finds is version 1, whatever number it carries; reset as the first thing leaves only version 1', async () => {
  const doc = JSON.parse(fs.readFileSync(townHub(), 'utf8'));
  doc.__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue = '7';
  assert.equal(doc.Rules.data.find((r) => r.RuleId === 'chain').IsEnabled, true, 'the tests\' town has the chain rule on');
  doc.Rules.data.find((r) => r.RuleId === 'chain').IsEnabled = false;
  const model = JSON.parse(fs.readFileSync(townModel(), 'utf8'));
  model.Reasoning.data[0].ChainIsOn = false;
  const a = await app({ hubText: JSON.stringify(doc), modelText: JSON.stringify(model) });
  try {
    let v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]]);
    assert.equal((await a.api('GET', '/api/page')).rules.find((r) => r.rule_id === 'chain').is_enabled, false, 'version 1 is what the file says');
    assert.equal((await a.api('GET', '/api/town-admin/changes')).unsavedTotal, 0, 'and nothing is unsaved');
    v = await a.api('POST', '/api/versions/reset');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]]);
    assert.deepEqual(kept(a), []);
  } finally {
    a.stop();
  }
});
