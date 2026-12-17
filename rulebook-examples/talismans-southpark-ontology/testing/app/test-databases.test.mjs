// A test removes the databases it makes.
//
// Every app a test starts runs on a database of its own (freshDatabase, freshModelDatabase, loadDatabase in
// testing/her-app/lib.mjs), and nothing dropped them: on 2026-12-17 this machine held 170 of them
// (erb_talismans_southpark_ontology_test_<port>, ..._test_copy_<port>, erb_talismans_southpark_sdlaf_test_<port>), and the
// owner had them removed by hand. Now each one is dropped when the test's process ends, the way tempDir's folders are
// removed; a copy of the site started as a process (copy-as-process/start-copy.mjs) outlives the process that made it,
// so its database is dropped by stop-copy.mjs instead.
//
// Run: node --test testing/app/test-databases.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT } from '../her-app/lib.mjs';

const exists = (db) => execFileSync('psql', ['-d', 'postgres', '-qAt', '-c', `SELECT count(*) FROM pg_database WHERE datname = '${db}'`], { encoding: 'utf8' }).trim() === '1';

test('a database a test asked for is gone when its process has ended; one it was told to keep is not', () => {
  const [gone, model, kept] = ['erb_talismans_southpark_ontology_test_leak_check', 'erb_talismans_southpark_sdlaf_test_1', 'erb_talismans_southpark_ontology_test_keep_check'];
  const script = `import { freshDatabase, freshModelDatabase } from ${JSON.stringify(path.join(PROJECT, 'testing/her-app/lib.mjs'))};
    freshDatabase(${JSON.stringify(gone)}); freshModelDatabase(1); freshDatabase(${JSON.stringify(kept)}, { keep: true });`;
  execFileSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  try {
    assert.equal(exists(gone), false, `${gone} was left behind`);
    assert.equal(exists(model), false, `${model} was left behind`);
    assert.equal(exists(kept), true, 'a database the test was told to keep stays (a copy of the site that outlives its starter)');
  } finally {
    execFileSync('psql', ['-d', 'postgres', '-qAt', '-c', `DROP DATABASE IF EXISTS ${kept} WITH (FORCE)`]);
  }
});
