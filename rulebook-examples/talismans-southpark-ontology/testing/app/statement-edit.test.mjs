// Changing a stated fact's subject, property or object in the ontology editor (a row of Statements) states the new fact and takes
// the old one back, as Add fact and the concept form do: every candidate fact has a row of its own, keyed by its three parts.
// Until 2026-12-11 the row was patched in place: "Stan|attends|SouthParkElementary" came to say South Park High while the row
// keyed for that fact stayed unstated, so the next change to the town unstated the edited row and left it naming the wrong school.
//
// Run: node --test testing/app/statement-edit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

test('Stan is friend of Kyle, changed to Shelly in the ontology editor, is a new statement; the old row is as it was', async () => {
  const app = await startApp({ engine: 'typescript', port: 43309 });
  try {
    const row = async (id) => (await app.api('GET', '/api/town-admin/tables/Statements')).rows.find((r) => r.StatementId === id);
    assert.equal((await row('Stan|isFriendOf|Kyle')).IsStated, true, 'the seed states it');
    const res = await app.api('PATCH', `/api/town-admin/tables/Statements/rows/${encodeURIComponent('Stan|isFriendOf|Kyle')}`, { ObjectThing: 'Shelly' });
    assert.equal(res.row.StatementId, 'Stan|isFriendOf|Shelly', 'the answer is the row of the new fact');
    const old = await row('Stan|isFriendOf|Kyle'), now = await row('Stan|isFriendOf|Shelly');
    assert.equal(old.ObjectThing, 'Kyle', 'the old row still says what its key says');
    assert.notEqual(old.IsStated, true, 'and is no longer stated');
    assert.equal(now.IsStated, true, 'the new fact is stated');
    assert.equal(now.ObjectThing, 'Shelly');
    const friends = (await app.api('GET', '/api/sdlaf')).tables.Friendships.rows.filter((r) => r.IsStated !== false).map((r) => `${r.PersonA ?? r.Subject ?? r.FriendA}|${r.PersonB ?? r.Object ?? r.FriendB}`);
    assert.ok(friends.some((f) => f.includes('Stan') && f.includes('Shelly')), `the town says Stan and Shelly are friends: ${friends.join(', ')}`);
  } finally { app.stop(); }
});
