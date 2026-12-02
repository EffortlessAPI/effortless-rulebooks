#!/usr/bin/env node
// Brings the rulebook file's candidate rows (Statements, Firings, DisjointChecks) in line with its
// things, properties and axioms, with the app's own generator (app/lib/candidates.mjs, the one place
// candidates come from). Run it after editing Things, Properties or PropertyAxioms in the file by hand:
// a rule can only conclude a fact that is a row, so an axiom with no candidate rows concludes nothing,
// without a word. The app does this itself for every edit made through it.
//
//   node tools/sync-candidates.mjs            write the file
//   node tools/sync-candidates.mjs --check    say what would change; exit 1 when something would
//
// The file is written with stored rows only, as Make v1 writes it; the next build bakes the computed copies.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Workspace } from '../app/lib/workspace.mjs';
import { syncCandidates } from '../app/lib/candidates.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const hubPath = process.env.RULEBOOK_PATH || path.resolve(here, '../effortless-rulebook/effortless-rulebook.json');
const check = process.argv.includes('--check');
const ws = new Workspace(hubPath);
// A new candidate fact takes the sort order after the highest in use: the file's own Statements rows say which.
const next = Math.max(0, ...ws.rows('Statements').map((r) => r.SortOrder)) + 1;
const result = syncCandidates(ws, next);
const total = result.added + result.removed;
console.log(`${path.relative(process.cwd(), hubPath)}: ${result.added} candidate rows to add, ${result.removed} to remove`
  + ` (Statements ${ws.rows('Statements').length}, Firings ${ws.rows('Firings').length}, DisjointChecks ${ws.rows('DisjointChecks').length})`);
if (check) process.exit(total ? 1 : 0);
if (total) { ws.writeFile(); console.log('written (stored rows only; run the build to bake the computed values)'); }
