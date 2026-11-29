// The tests' own harness (startApp in testing/her-app/lib.mjs).
//
// Run: node --test testing/app/start-app.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { startApp } from '../her-app/lib.mjs';

// 2026-11-29: the Excel round trip failed with "An export is already running" 0.1 s into a fresh
// app, twice, and an editor test reported a stand-in editor "left running": each time another
// process already held the test's port (a second test run, a copy of the app started by hand).
// The test's own app could not listen, and the test went on talking to the other one. A port that
// is taken is said, and the test stops there.
test("startApp refuses a port another process holds, instead of testing that process's app", async () => {
  const port = 43278;
  const other = http.createServer((req, res) => { res.setHeader('content-type', 'application/json'); res.end('{"ok":true,"engines":[]}'); });
  await new Promise((r) => other.listen(port, '127.0.0.1', r));
  let app = null, error = null;
  try {
    app = await startApp({ port });
  } catch (e) { error = e; } finally {
    if (app) app.stop();
    other.close();
  }
  assert.ok(error, 'startApp went on with the app of another process');
  assert.match(error.message, /43278 is already in use/);
});
