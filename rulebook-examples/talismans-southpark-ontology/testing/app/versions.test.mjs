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
import { committedHub, startApp } from '../her-app/lib.mjs';

const HUB_NAME = 'talismans-southpark-ontology-rulebook.json';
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
    assert.equal(v.current, 5);
    assert.equal(v.versions.find((x) => x.number === 5).hash, original.hash);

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
