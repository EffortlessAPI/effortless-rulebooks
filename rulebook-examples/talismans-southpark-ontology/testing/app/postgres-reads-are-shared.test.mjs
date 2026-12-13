// Pages that ask Postgres for the same rows at the same time share one reading of the views.
// Found 2026-12-13 while a video was filmed on a busy machine with Postgres computing: the street asks for the town every few
// seconds, the graph and the header ask too, and each asking read every view again (Postgres keeps no answer). With the database
// slow, the readings took longer than the pages waited between asking: they piled up, and the graph showed a change a quarter of a
// minute after the street did. Readings that overlap, for the same rows, are one reading; a reading after it is a new one.
//
// Run: node --test testing/app/postgres-reads-are-shared.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { mirrorOf } from '../../app/lib/engines.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { committedHub, freshDatabase } from '../her-app/lib.mjs';

test('six pages asking at once read the views once, and the next asking reads them again', async () => {
  const ws = new Workspace(committedHub());
  const engine = mirrorOf({ ws, databaseUrl: freshDatabase('erb_talismans_southpark_ontology_shared_reads'), slug: 'talismans-southpark-ontology' });
  try {
    await engine.answers();                                        // (the rows are mirrored and the names read: the next readings are views only)
    let views = 0;
    const query = engine.pool.query.bind(engine.pool);
    engine.pool.query = (sql, ...rest) => { if (/\sFROM vw_/.test(String(sql))) views++; return query(sql, ...rest); };
    const one = await engine.answers(), perReading = views;
    assert.ok(perReading > 5, `a reading reads every view (${perReading})`);
    views = 0;
    const all = await Promise.all(Array.from({ length: 6 }, () => engine.answers()));
    assert.equal(views, perReading, `six pages asking at once made ${views} view reads; one reading is ${perReading}`);
    for (const rows of all) assert.deepEqual(rows, one);
    views = 0;
    await engine.answers();
    assert.equal(views, perReading, 'a reading after the shared one is its own (Postgres keeps no answer)');
    // and an asking after a change is never answered from a reading that began before it
    const key = ws.rows('Rules')[0].RuleId, was = ws.rows('Rules')[0].IsEnabled;
    const first = engine.answers();
    await new Promise((r) => setTimeout(r, 15));                   // (the first reading is under way)
    ws.patch('Rules', key, { IsEnabled: !was });
    const after = await engine.answers();
    await first;
    assert.equal(after.Rules.find((r) => r.RuleId === key).IsEnabled, !was, 'the asking after a change was answered from the reading before it');
  } finally { await engine.pool.end(); }
});
