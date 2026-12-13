// A page that asks for the town while a change lands is answered for the rows as they are, never refused.
// Found 2026-12-13 while a video was filmed with Postgres computing: Shelly was dropped on a school, and the street said in red
// "The engine computed no row Shelly|attends|SouthParkElementary of Enrollments". The street asks for the town every few seconds;
// Postgres takes a second to answer (the rules engine longer); the change landed while one answer was being computed, and the
// stored rows it was laid over were read after it, so they held a row the answer had never seen. The answers must be for the
// rows they are laid over: when the rows changed while the engine worked, it is asked again.
//
// Run: node --test testing/app/answers-are-for-the-rows.test.mjs   (needs the town model built)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43288, KEY = 'Kyle|attends|SouthParkElementary';
const insert = { op: 'insert', table: 'Enrollments', values: { EnrollmentId: KEY, Reasoning: 'south-park', Student: 'Kyle', School: 'SouthParkElementary' } };
const remove = { op: 'remove', table: 'Enrollments', key: KEY };

for (const engine of ['postgres', 'owl']) {
  test(`${engine}: the town is answered while it is being changed`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      const refused = [];
      const ask = () => fetch(`http://127.0.0.1:${PORT}/api/sdlaf`, { headers: { 'X-ERB-Backend': engine } }).then(async (r) => { if (!r.ok) refused.push((await r.json().catch(() => ({}))).error || `HTTP ${r.status}`); });
      await ask();                                                 // (the engine's first answer, so the next ones are its usual time)
      for (let i = 0; i < (engine === 'owl' ? 6 : 14); i++) {
        const asked = [ask(), ask()];                              // in flight while the change is made
        await new Promise((r) => setTimeout(r, 40));
        await app.api('POST', '/api/sdlaf/edit', { edits: [i % 2 ? remove : insert] });
        asked.push(ask());
        await Promise.all(asked);
      }
      assert.deepEqual(refused, [], 'a page asking for the town during a change was refused');
    } finally { app.stop(); }
  });
}
