// The TypeScript engine stays on when its generated sources are written again with the same content.
//
// Found 2026-12-03 while the South Park film was shot: a `git checkout` rewrote effortless-typescript/ with
// identical files, the engine compared file times, said "rebuilt after this app loaded it" and turned itself off
// until a restart, and two takes were filmed without it. What changed is the content, so that is what it compares.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createEngines } from '../../app/lib/engines.mjs';
import { tempDir } from '../her-app/lib.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

test('rewriting the generated TypeScript with the same content keeps the engine on; new content turns it off', async () => {
  const dir = tempDir('southpark-ts-rewritten-');
  fs.cpSync(path.join(project, 'effortless-typescript'), path.join(dir, 'effortless-typescript'), { recursive: true });
  const engines = createEngines({ ws: {}, projectDir: dir, repoRoot: path.resolve(project, '../..'), databaseUrl: null,
    engineRows: () => [{ EngineId: 'typescript', Label: 'TypeScript', SortOrder: 1, IsDefault: true }] });
  const ts = engines.get('typescript');
  await ts.load();
  assert.deepEqual(await ts.status(), { ok: true });

  const source = path.join(dir, 'effortless-typescript', 'erb_sdk.ts');
  const later = new Date(Date.now() + 60_000);
  fs.writeFileSync(source, fs.readFileSync(source));
  fs.utimesSync(source, later, later);
  assert.deepEqual(await ts.status(), { ok: true }, 'the same content, written again, is not a new build');

  fs.appendFileSync(source, '\n// a new build\n');
  const status = await ts.status();
  assert.equal(status.ok, false, 'new content is a new build: the app must be restarted to load it');
  assert.match(status.reason, /rebuilt after this app loaded it/);
});
