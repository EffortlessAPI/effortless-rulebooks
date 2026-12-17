// Undo and Redo: the edits made since the rows were last a saved version are recorded (the rulebook's RulebookEdits
// table, in the app's own database) so that the reader can take them back and forward change by change (owner,
// 2026-12-09: "I will often remove a row, or change a TRIPLE in some way - and then I want to undo that").
//
// Run: node --test testing/app/undo.test.mjs
// The app runs on temporary copies of the committed rulebooks and a database of its own (startApp).
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43251;
const SDLAF_NEVER = 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never';
const rowsOf = async (app, table) => (await app.api('GET', `/api/town-admin/tables/${table}`)).rows;
const facts = async (app) => (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => f.statement_id).sort();
const sql = (app, query) => execFileSync('psql', ['-d', app.databaseUrl, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', query], { encoding: 'utf8' }).trim();

test('a triple stated is taken back and done again, and every row comes back as it was', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { SDLAF_DATABASE_URL: SDLAF_NEVER } });
  try {
    assert.deepEqual(await app.api('GET', '/api/edits'), { undo: null, redo: null, undoCount: 0, redoCount: 0 }, 'nothing has been changed');
    await assert.rejects(app.api('POST', '/api/edits/undo'), /nothing to undo/i);
    const before = await facts(app);
    const statements = await rowsOf(app, 'Statements');
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    const stated = await facts(app);
    assert.ok(stated.includes('Kyle|isFriendOf|Shelly') && stated.length === before.length + 1);
    const state = await app.api('GET', '/api/edits');
    assert.equal(state.undoCount, 1);
    assert.deepEqual(state.undo.shown.map((e) => [e.op, e.table, e.key]), [['changed', 'Statements', 'Kyle|isFriendOf|Shelly']], 'described by the row the reader changed');
    assert.equal(state.redo, null);

    const undone = await app.api('POST', '/api/edits/undo');
    assert.equal(undone.changes.total, 0, 'nothing is unsaved: the rows are the saved version again');
    assert.deepEqual(await facts(app), before);
    assert.deepEqual(await rowsOf(app, 'Statements'), statements, 'every row of the table is as it was, in its place');
    assert.equal((await app.api('GET', '/api/edits')).redoCount, 1);

    const redone = await app.api('POST', '/api/edits/redo');
    assert.equal(redone.changes.total, 1);
    assert.deepEqual(await facts(app), stated);
    await assert.rejects(app.api('POST', '/api/edits/redo'), /nothing to redo/i);
  } finally { app.stop(); }
});

test('a row removed comes back where it stood; changes go back one at a time, newest first; a new change drops what was taken back', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { SDLAF_DATABASE_URL: SDLAF_NEVER } });
  try {
    const vocab = await rowsOf(app, 'Vocabularies');
    const middle = vocab[1][Object.keys(vocab[1])[0]];
    await app.api('DELETE', `/api/town-admin/tables/Vocabularies/rows/${encodeURIComponent(middle)}`);
    await app.api('PATCH', '/api/town-admin/tables/Rules/rows/disjoint', { IsEnabled: false });
    assert.equal((await app.api('GET', '/api/edits')).undoCount, 2);
    assert.ok(!(await rowsOf(app, 'Rules')).find((r) => r.RuleId === 'disjoint').IsEnabled);   // (every rule is on in the seed since 2026-12-13, the full town)

    await app.api('POST', '/api/edits/undo');
    assert.ok((await rowsOf(app, 'Rules')).find((r) => r.RuleId === 'disjoint').IsEnabled, 'the newest change goes first: the rule is on again');
    assert.equal((await rowsOf(app, 'Vocabularies')).length, vocab.length - 1, 'and the removed row is still removed');
    await app.api('POST', '/api/edits/undo');
    assert.deepEqual(await rowsOf(app, 'Vocabularies'), vocab, 'the removed row is back in its place');
    assert.equal((await app.api('GET', '/api/edits')).redoCount, 2);

    await app.api('POST', '/api/edits/redo');                       // the removal again
    assert.equal((await rowsOf(app, 'Vocabularies')).length, vocab.length - 1);
    await app.api('PATCH', '/api/town-admin/tables/Rules/rows/subproperty', { IsEnabled: false });   // a new change: the rule change that was taken back is dropped
    assert.deepEqual(await app.api('GET', '/api/edits').then((s) => [s.undoCount, s.redoCount]), [2, 0]);
    assert.equal(sql(app, "SELECT count(*) FROM vw_rulebook_edits WHERE is_undone"), '0', 'and gone from the table too');
  } finally { app.stop(); }
});

test('what was taken back is the same through a new name: its thing, its candidates and its facts all come back out', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { SDLAF_DATABASE_URL: SDLAF_NEVER } });
  try {
    const sizes = async () => Object.fromEntries(await Promise.all(['Things', 'Statements', 'Firings', 'DisjointChecks'].map(async (t) => [t, (await rowsOf(app, t)).length])));
    const before = await sizes();
    await app.api('POST', '/api/facts', { subject: 'Butters', property: 'isFriendOf', object: 'Kyle' });
    const after = await sizes();
    assert.ok(after.Things === before.Things + 1 && after.Statements > before.Statements && after.Firings > before.Firings, 'a new name brings its candidate rows');
    const state = await app.api('GET', '/api/edits');
    assert.ok(state.undo.derived > 0 && state.undo.shown.length > 0, 'the rows the rules read are counted apart from the ones the reader changed');
    await app.api('POST', '/api/edits/undo');
    assert.deepEqual(await sizes(), before, 'no row of any table is left over');
    await app.api('POST', '/api/edits/redo');
    assert.deepEqual(await sizes(), after);
  } finally { app.stop(); }
});

test('a Save, a Discard and a switch start the record over; the record is a table of the app\'s database', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { SDLAF_DATABASE_URL: SDLAF_NEVER } });
  try {
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Shelly' });
    assert.ok(Number(sql(app, 'SELECT count(*) FROM vw_rulebook_edits')) > 0, 'the edit is rows of RulebookEdits');
    await app.api('POST', '/api/town-admin/save', { name: 'Kyle and Shelly' });
    assert.equal((await app.api('GET', '/api/edits')).undoCount, 0, 'a saved version is where Undo stops');
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Stan' });
    assert.equal((await app.api('GET', '/api/edits')).undoCount, 1);
    await app.api('POST', '/api/town-admin/discard');
    assert.deepEqual(await app.api('GET', '/api/edits').then((s) => [s.undoCount, s.redoCount]), [0, 0], 'a Discard does too');
    assert.equal(sql(app, 'SELECT count(*) FROM vw_rulebook_edits'), '0', 'and the table is emptied');
    // A Save with no name is refused, in words; with a name it is kept.
    await app.api('POST', '/api/facts', { subject: 'Kyle', property: 'isFriendOf', object: 'Stan' });
    await assert.rejects(app.api('POST', '/api/town-admin/save', { name: '   ' }), /needs a name/);
    assert.equal((await app.api('POST', '/api/town-admin/save', { name: 'Kyle and Stan' })).version, 3);
  } finally { app.stop(); }
});
