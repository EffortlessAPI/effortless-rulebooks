// The rulebook's versions: every Save is one, kept on this machine and named by a hash of what it
// says; version 1 is the rulebook as the repo has it; the app switches to any version and goes
// back to only version 1 (owner, 2026-11-28: "we should always be able to reset back to only
// having v1. Then be able to build new specific versions, and revert to them.").
//
// Run: node --test testing/app/versions.test.mjs
// Nothing here writes the project's files or its versions: the app runs on copies of the
// committed rulebook, every request names the TypeScript engine.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { committedHub, startApp, downloadHerPage, herPage, readHer, ourApp, readOurs } from '../her-app/lib.mjs';

const HUB_NAME = 'effortless-rulebook.json';
const committed = () => fs.readFileSync(committedHub(), 'utf8');

async function app() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-versions-'));
  const hub = path.join(dir, HUB_NAME), original = path.join(dir, 'version-1.json');
  fs.writeFileSync(hub, committed());
  fs.writeFileSync(original, committed());
  const running = await startApp({ port: 43299, engine: 'typescript', env: { RULEBOOK_PATH: hub, RULEBOOK_V1_PATH: original,
    SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  return { ...running, dir, hub };
}
const town = async (a) => (await a.api('GET', '/api/sdlaf')).tables.Reasoning.rows[0].Summary;
const listed = async (a) => (await a.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id).sort();

test('saves are versions, named by a hash; any of them can be switched to, and reset leaves only version 1', async () => {
  const a = await app();
  try {
    let v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'the committed rulebook is version 1');
    assert.match(v.hash, /^[0-9a-f]{64}$/);
    const original = { hash: v.hash, facts: await listed(a), town: await town(a) };
    assert.equal(original.town, '10 stated facts, 0 conclusions, 0 contradictions');

    // Version 2: Kenny moves in, named.
    await a.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/admin/save', { name: 'Kenny moves in' });
    // Version 3: the Inverse rule on, from the model's page, no name.
    await a.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { InverseIsOn: true } }] });
    await a.api('POST', '/api/admin/save', {});
    v = await a.api('GET', '/api/versions');
    assert.deepEqual(v.versions.map((x) => [x.number, x.name]), [[1, null], [2, 'Kenny moves in'], [3, null]]);
    assert.equal(v.current, 3);
    assert.equal(new Set(v.versions.map((x) => x.hash)).size, 3, 'three different towns, three hashes');
    assert.ok(fs.existsSync(path.join(a.dir, '.rulebook-versions', 'v2.json')) && fs.existsSync(path.join(a.dir, '.rulebook-versions', 'v3.json')));
    const third = { hash: v.hash, facts: await listed(a), town: await town(a) };
    assert.equal(third.town, '11 stated facts, 3 conclusions, 0 contradictions');

    // Switching is refused over unsaved changes, and changes nothing.
    await a.api('POST', '/api/rules/chain/switch', { on: true });
    await assert.rejects(() => a.api('POST', '/api/versions/1/switch'), /not saved yet/);
    await a.api('POST', '/api/admin/discard');

    // Back to version 1: her ten facts, in every view and in every file.
    v = await a.api('POST', '/api/versions/1/switch');
    assert.deepEqual([v.current, v.hash], [1, original.hash]);
    assert.deepEqual(await listed(a), original.facts);
    assert.equal(await town(a), original.town);
    const files = () => ({
      hub: JSON.parse(fs.readFileSync(a.hub, 'utf8')).__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue,
      model: JSON.parse(fs.readFileSync(path.join(a.dir, 'talismans-southpark-sdlaf-rulebook.json'), 'utf8')).__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue,
    });
    assert.deepEqual(files(), { hub: '1', model: '1' });

    // And forward to version 3 again: the same town, the same hash.
    v = await a.api('POST', '/api/versions/3/switch');
    assert.deepEqual([v.current, v.hash, await town(a)], [3, third.hash, third.town]);
    assert.deepEqual(await listed(a), third.facts);
    assert.deepEqual(files(), { hub: '3', model: '3' });

    // A town that says what version 1 says has version 1's hash, whatever its number.
    await a.api('POST', '/api/versions/1/switch');
    await a.api('POST', '/api/rules/inverse/switch', { on: true });
    await a.api('POST', '/api/admin/save', {});
    await a.api('POST', '/api/rules/inverse/switch', { on: false });
    await a.api('POST', '/api/admin/save', {});
    v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.hash, v.versions.map((x) => x.number)], [1, original.hash, [1, 2, 3, 4]], 'saying what version 1 says is version 1 again');

    // Reset: only version 1 is left, and the town is the repo's.
    await a.api('POST', '/api/facts', { subject: 'Butters', property: 'isFriendOf', object: 'Kyle' });   // unsaved: it goes too
    v = await a.api('POST', '/api/versions/reset');
    assert.deepEqual([v.current, v.unsaved, v.versions.map((x) => x.number)], [1, 0, [1]]);
    assert.deepEqual(fs.readdirSync(path.join(a.dir, '.rulebook-versions')), []);
    assert.deepEqual(await listed(a), original.facts);
    assert.equal(await town(a), original.town);
    assert.ok(!(await a.api('GET', '/api/sdlaf')).tables.Individuals.rows.some((r) => ['Kenny', 'Butters'].includes(r.IndividualId)), 'the model has only her cast');

    // And the next Save is version 2 again.
    await a.api('POST', '/api/rules/symmetric/switch', { on: true });
    await a.api('POST', '/api/admin/save', { name: 'again' });
    assert.deepEqual((await a.api('GET', '/api/versions')).versions.map((x) => [x.number, x.name]), [[1, null], [2, 'again']]);
  } finally {
    a.stop();
  }
});

// Owner, 2026-11-28: "If we have rules, and then we change them, we should get v2, and a different
// hash. But if we reset back to the original list of facts, we should then go back to v1 with the
// original hash. Then a different change v3. Then undo that and re-make the 2nd change and it should
// go back to v2." A version's number is the name of its hash: a hash not seen before is the next
// number, a hash seen before is the number it had (the widget on effortlessapi.com's How it works).
test('version 1 is her page as it opens: Marvin is Randy\'s parent, and every rule is off', async () => {
  const a = await app();
  try {
    const { script } = await downloadHerPage();
    const hers = readHer(herPage(script)), ours = ourApp(a.api);
    await ours.reset();
    const mine = readOurs(ours);
    assert.deepEqual(mine.facts, hers.facts);
    assert.deepEqual(mine.rules, hers.rules);
    assert.ok(mine.facts.includes('[x] Marvin is parent of Randy') && mine.rules.every((r) => r.startsWith('[ ]')));
    const v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'and the app opens on it as version 1');
  } finally {
    a.stop();
  }
});

test('a version is its hash: going back to what a version says is that version again, with its number and its name', async () => {
  const a = await app();
  const save = async (name) => { await a.api('POST', '/api/admin/save', name ? { name } : {}); return a.api('GET', '/api/versions'); };
  const at = (v) => [v.current, v.hash];
  const marvin = encodeURIComponent('Marvin|isParentOf|Randy');
  try {
    const v1 = await a.api('GET', '/api/versions');
    assert.equal(v1.current, 1);

    // Change the rules: version 2, a new hash.
    await a.api('POST', '/api/rules/inverse/switch', { on: true });
    const v2 = await save('Inverse on');
    assert.equal(v2.current, 2);
    assert.notEqual(v2.hash, v1.hash);

    // Her Reset button: back to her opening facts and rules, so back to version 1 and its hash.
    await a.api('POST', '/api/scenarios/reset-original/run');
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
    await a.api('POST', '/api/rules/inverse/switch', { on: true });
    let v = await save();
    assert.deepEqual(at(v), at(v2), 'the same change is the same version');
    assert.deepEqual(v.versions.map((x) => [x.number, x.name]), [[1, null], [2, 'Inverse on'], [3, null]]);
    assert.equal(v.name, 'Inverse on');

    // Both kinds of change, then her Reset: version 1.
    await a.api('POST', `/api/facts/${marvin}/switch`, { on: false });
    v = await save();
    assert.equal(v.current, 4);
    await a.api('POST', '/api/scenarios/reset-original/run');
    v = await save();
    assert.deepEqual(at(v), at(v1));
    assert.deepEqual(v.versions.map((x) => x.number), [1, 2, 3, 4], 'no version was made twice');
  } finally {
    a.stop();
  }
});

// Owner, 2026-11-29: v1 -> a to b -> v2 -> b to c -> v3 -> c to a -> v1 -> a to d -> v4. The version row
// is never part of the hash, so putting a cell back is the version that said so, with nothing new kept.
test('a cell changed a to b to c and back to a is version 1 again; the next change is version 4', async () => {
  const a = await app();
  const edit = (text) => a.api('PATCH', '/api/admin/tables/PageTexts/rows/' + encodeURIComponent(key), { Text: text });
  const save = async () => { await a.api('POST', '/api/admin/save', {}); return a.api('GET', '/api/versions'); };
  let key;
  try {
    const v1 = await a.api('GET', '/api/versions');
    const row = (await a.api('GET', '/api/admin/tables/PageTexts')).rows[0];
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

test('a rulebook the app finds unlike version 1 is kept as a version when the app starts', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-versions-start-'));
  const hub = path.join(dir, HUB_NAME), original = path.join(dir, 'version-1.json');
  fs.writeFileSync(original, committed());
  const doc = JSON.parse(committed());
  doc.__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue = '7';
  doc.Rules.data.find((r) => r.RuleId === 'chain').IsEnabled = true;
  fs.writeFileSync(hub, JSON.stringify(doc));
  const a = await startApp({ port: 43299, engine: 'typescript', env: { RULEBOOK_PATH: hub, RULEBOOK_V1_PATH: original, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    const v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [7, [1, 7]]);
    await a.api('POST', '/api/versions/1/switch');
    assert.equal((await a.api('GET', '/api/versions')).current, 1);
    await a.api('POST', '/api/versions/7/switch');
    assert.ok((await a.api('GET', '/api/page')).rules.find((r) => r.rule_id === 'chain').is_enabled, 'version 7 kept what the file said');
  } finally {
    a.stop();
  }
});

// Found 2026-11-28 in the owner's app: Reset as the first thing done with versions (the town page's
// button) kept the file the app had found as a version after deleting the others, so version 1 was
// not the only one left.
test('reset as the first thing done leaves only version 1', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-versions-reset-'));
  const hub = path.join(dir, HUB_NAME), original = path.join(dir, 'version-1.json');
  fs.writeFileSync(original, committed());
  const doc = JSON.parse(committed());
  doc.__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue = '12';
  doc.Rules.data.find((r) => r.RuleId === 'chain').IsEnabled = true;
  fs.writeFileSync(hub, JSON.stringify(doc));
  const a = await startApp({ port: 43299, engine: 'typescript', env: { RULEBOOK_PATH: hub, RULEBOOK_V1_PATH: original, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    const v = await a.api('POST', '/api/versions/reset');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]]);
    assert.deepEqual(fs.readdirSync(path.join(dir, '.rulebook-versions')).filter((f) => f.endsWith('.json')), []);
  } finally {
    a.stop();
  }
});

// A published stage has no repository (found 2026-11-29, Production: "git could not give it: fatal:
// not a git repository"). Version 1 there is the file as released, held from the app's start.
test('without a repository, version 1 is the file as it was when the app started', async () => {
  const { fromGit } = await import('../../app/lib/versions.mjs');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-no-git-'));
  const file = path.join(dir, 'effortless-rulebook.json');
  fs.writeFileSync(file, '{"released": true}\n');
  const original = fromGit(file);
  fs.writeFileSync(file, '{"released": false}\n');   // a Save in the stage
  assert.equal(original(), '{"released": true}\n');
  fs.rmSync(dir, { recursive: true, force: true });
});

// Owner, 2026-11-29: after many test Saves, "Make v1" on a version makes it the starting point
// Reset goes back to, and the versions kept so far are moved aside, not deleted.
test('Make v1 makes a version the starting point; the earlier versions are kept aside; reset goes back to it', async () => {
  const a = await app();
  try {
    await a.api('POST', '/api/facts', { subject: 'Kenny', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/admin/save', { name: 'Kenny moves in' });
    await a.api('POST', '/api/sdlaf/edit', { edits: [{ op: 'patch', table: 'Reasoning', key: 'south-park', values: { InverseIsOn: true } }] });
    await a.api('POST', '/api/admin/save', {});
    let v = await a.api('GET', '/api/versions');
    assert.equal(v.current, 3);
    const stable = await listed(a), stableTown = await town(a), stableHash = v.hash;
    await assert.rejects(a.api('POST', '/api/versions/1/make-first'), /already version 1/);

    v = await a.api('POST', '/api/versions/3/make-first');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]], 'the current rules are version 1, and the only one');
    assert.equal(v.hash, stableHash, 'what the rules say did not change');
    assert.equal(v.versions[0].isOriginal, false, 'version 1 is no longer the repo\'s');
    const kept = fs.readdirSync(path.join(a.dir, '.rulebook-versions'));
    const archive = kept.find((f) => f.startsWith('archive-'));
    assert.ok(archive, 'the earlier versions are moved aside');
    assert.deepEqual(fs.readdirSync(path.join(a.dir, '.rulebook-versions', archive)).sort(), ['v2.json', 'v3.json']);

    // A change after it is version 2; reset goes back to the new version 1, not to the repo's.
    await a.api('POST', '/api/facts', { subject: 'Butters', property: 'isFriendOf', object: 'Stan' });
    await a.api('POST', '/api/admin/save', {});
    v = await a.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [2, [1, 2]]);
    v = await a.api('POST', '/api/versions/reset');
    assert.deepEqual([v.current, v.versions.map((x) => x.number)], [1, [1]]);
    assert.deepEqual(await listed(a), stable);
    assert.equal(await town(a), stableTown);
    assert.equal(JSON.parse(fs.readFileSync(a.hub, 'utf8')).__meta__.data.find((r) => r.MetaKey === 'rulebook-version').StringValue, '1');
  } finally {
    a.stop();
  }
});
