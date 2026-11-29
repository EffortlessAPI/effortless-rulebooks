// Both rulebook files are written in the platform's layout: standard JSON with single-line
// leaves, one field or one row of a table per line (scripts/rulebook_layout.py, the same text
// the generated rulebook editor's Save writes). The app's Make v1 writes the hub through writeHub
// and the concept rulebook file through layOut; both are held here. The committed files are
// held by scripts/tests/test_rulebook_layout.py.
//
// Run: node --test testing/app/rulebook-files.test.mjs   (no server, no database)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readHub, storedRows, writeHub, layOut, layOutInNode } from '../../app/lib/hub.mjs';
import { committedHub } from '../her-app/lib.mjs';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LAYOUT = path.resolve(PROJECT, '../../scripts/rulebook_layout.py');
const HUB = committedHub();   // the rulebook as the repo commits it, never the project's own file
const CONCEPTS = path.join(PROJECT, 'concept-rulebook', 'talismans-southpark-ontology-concepts.json');

const inLayout = (text) => execFileSync('python3', [LAYOUT, '-'], { input: text, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 }) === text;

test('Make v1 writes the hub with one field or one row per line', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-layout-'));
  const file = path.join(dir, path.basename(HUB));
  // Start from the hub as an older writer left it (one-space indent, every value on its own line).
  fs.writeFileSync(file, JSON.stringify(JSON.parse(fs.readFileSync(HUB, 'utf8')), null, 1) + '\n');
  const hub = readHub(file);
  const rows = storedRows(hub);
  rows.PageTexts[0].Text = `${rows.PageTexts[0].Text} (edited)`;
  writeHub(hub, rows);
  const text = fs.readFileSync(file, 'utf8');
  assert.ok(inLayout(text), 'the saved hub is in the layout');
  const row = text.split('\n').find((line) => line.includes(`"PageTextId": ${JSON.stringify(rows.PageTexts[0].PageTextId)}`));
  assert.ok(row && row.includes('(edited)') && row.trim().startsWith('{') && row.trim().replace(/,$/, '').endsWith('}'), 'the edited row is one line');
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the concept rulebook is written in the same layout', () => {
  const doc = JSON.parse(fs.readFileSync(CONCEPTS, 'utf8'));
  const text = layOut(doc);
  assert.ok(inLayout(text));
  assert.deepEqual(JSON.parse(text), doc);
  assert.ok(text.split('\n').length < JSON.stringify(doc, null, 2).split('\n').length / 5, 'rows are not spread over lines');
});

// A published stage has no python3 and no scripts/ folder; a Save there laid out nothing and said
// "spawnSync python3 ENOENT" (found 2026-11-29, Production). layOutInNode is what it writes now.
test('the layout written without python3 is the script\'s, byte for byte', () => {
  for (const file of [CONCEPTS, path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json')]) {
    const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
    assert.equal(layOutInNode(doc), layOut(doc), path.basename(file));
  }
});

test('layOut fails loudly on what is not a rulebook', () => {
  assert.throws(() => layOut([1, 2]), /rulebook_layout\.py could not lay out the rulebook/);
});

// Make v1 runs the layout inside the server, where it holds up every other request until it ends.
// Found 2026-11-27: the document was piped to the script's stdin with no time limit, and twice
// the script sat waiting for the end of it while the app answered nothing, for hours. The
// document now goes over as a file, and a layout that does not end fails the Save in words.
test('a layout that never finishes fails in words; it does not hold the app for ever', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'southpark-layout-never-'));
  const never = path.join(dir, 'never.py');
  fs.writeFileSync(never, 'import time\ntime.sleep(600)\n');
  const hub = pathToFileURL(path.join(PROJECT, 'app', 'lib', 'hub.mjs')).href;
  const call = `import { layOut } from ${JSON.stringify(hub)}; try { layOut({}); console.log('laid out'); } catch (e) { console.log(e.message); }`;
  const answer = spawnSync('node', ['--input-type=module', '-e', call],
    { env: { ...process.env, RULEBOOK_LAYOUT_SCRIPT: never, RULEBOOK_LAYOUT_LIMIT_MS: '1500' }, encoding: 'utf8', timeout: 20000 });
  assert.equal(answer.error, undefined, 'the call came back by itself');
  assert.match(answer.stdout, /rulebook_layout\.py could not lay out the rulebook: it did not finish within 1\.5 s/);
  fs.rmSync(dir, { recursive: true, force: true });
});
