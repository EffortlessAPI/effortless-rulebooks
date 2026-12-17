// The app on a database that holds its connection to row-level security, as a published stage's does once the rulebook has the platform's sign-in seed
// (2026-12-14: the seed's rules put every table behind "signed in, or the system"; a connection that says nothing sees no rows). The app's own
// bookkeeping (the Postgres engine's mirror of the rows, the versions, the record of changes) says it is the system, statement by statement
// (app/lib/dbpool.mjs), so the site works there as it does on this machine, where the connection is a superuser's and the rules never bite.
//
// Here the stage's role is stood in for by a role of this machine's Postgres that owns nothing and is no superuser, which the app's connection takes
// (SET ROLE, through the connection's options). What a real stage grants its app role is the platform's; this proves the app's side.
//
// Run: node --test testing/app/held-to-rls.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { startApp, freshDatabase } from '../her-app/lib.mjs';

const PORT = 43885, DB = `erb_talismans_southpark_ontology_test_${PORT}`, ROLE = 'southpark_test_held_to_rls';
const psql = (db, q) => execFileSync('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', q], { encoding: 'utf8' }).trim();

test('held to row-level security, the app still computes on Postgres, records a change and saves a version', async () => {
  freshDatabase(DB);
  if (psql('postgres', `SELECT 1 FROM pg_roles WHERE rolname = '${ROLE}'`) !== '1') psql('postgres', `CREATE ROLE ${ROLE} NOLOGIN`);
  psql(DB, `GRANT USAGE ON SCHEMA public, auth, app TO ${ROLE}; GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ${ROLE};
    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ${ROLE}; GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public, auth, app TO ${ROLE};`);
  let app = null;
  try {
    // the role is held: saying nothing it sees no rule, saying it is the system it sees them all
    const all = Number(psql(DB, 'SELECT count(*) FROM rules'));
    assert.ok(all > 0);
    assert.equal(psql(DB, `SET ROLE ${ROLE}; SELECT count(*) FROM rules`), '0', 'a connection that says nothing sees no rows');
    assert.equal(psql(DB, `BEGIN; SET LOCAL ROLE ${ROLE}; SELECT auth.as_system(); SELECT count(*) FROM rules`), String(all), 'as the system it sees them');      // (psql -c prints the last statement's answer)
    app = await startApp({ engine: 'postgres', port: PORT, env: { DATABASE_URL: `postgresql://postgres@localhost:5432/${DB}?options=-c%20role%3D${ROLE}` } });
    assert.equal(app.engines.find((e) => e.id === 'postgres').ok, true);
    const page = await app.api('GET', '/api/page');
    assert.ok(page.facts.length > 0 && page.rules.length > 0, 'the page is computed by the Postgres views, from the rows the engine mirrored');
    const before = page.conclusions.length;
    // a change: the engine mirrors the rows again, and the change is recorded for Undo
    const rule = page.rules.find((r) => r.is_enabled) ?? page.rules[0];
    await app.api('POST', `/api/rules/${rule.rule_id}/switch`, { on: !rule.is_enabled });
    const after = await app.api('GET', '/api/page');
    assert.equal(after.rules.find((r) => r.rule_id === rule.rule_id).is_enabled, !rule.is_enabled);
    assert.notEqual(after.conclusions.length, before, 'the views answer for the changed rows');
    assert.equal((await app.api('GET', '/api/edits')).undoCount, 1, 'the change is in the record');
    // a Save: version 2 is a row of the app's database, and is read back
    assert.equal((await app.api('POST', '/api/town-admin/save', { name: 'Saved while held' })).version, 2);
    assert.deepEqual((await app.api('GET', '/api/versions')).versions.map((v) => [v.number, v.name]).slice(1), [[2, 'Saved while held']]);
    assert.equal(psql(DB, `SET ROLE ${ROLE}; SELECT count(*) FROM rulebook_versions`), '0', 'and a connection that says nothing still sees none of it');
    await app.api('POST', '/api/edits/undo').catch(() => {});
  } finally {
    if (app) app.stop();
    await new Promise((r) => setTimeout(r, 300));
    psql('postgres', `DROP DATABASE IF EXISTS ${DB} WITH (FORCE)`);
    psql('postgres', `DROP ROLE IF EXISTS ${ROLE}`);
  }
});
