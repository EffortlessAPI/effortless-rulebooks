// The street's note about the stop ("1 South Park: a page made for this town...") stands at the far right of the street, after the
// houses and the park, with its x (owner, 2026-12-13, on a film of the street: "the description of the town should be on the far
// right of the screen. with an x"). It used to stand in the row of houses as one more house, which put it in the middle of the
// picture, between the third house and the park, where every film of the street had it in the way of what was being said.
//
// Run: node --test testing/app/street-note-far-right.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43268, BASE = `http://127.0.0.1:${PORT}`;
const inFrame = (expression) => `(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;

test('the street\'s note about the stop is at the far right, after the houses and the park, with its x', async () => {
  const dir = tempDir('southpark-note-'), hub = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  const page = await openPage(`${BASE}/v2/?stop=southpark`);
  try {
    await page.size(1500, 900);
    await page.until(inFrame(`d.querySelector('.stop-words-text b')`), 'the note');
    const edges = await page.run(inFrame(`(() => {
      const r = (e) => e.getBoundingClientRect(), note = r(d.querySelector('.stop-words'));
      const houses = [...d.querySelectorAll('.house')].map(r), park = r(d.querySelector('.park'));
      return { noteLeft: note.left, noteRight: note.right, houseRight: Math.max(...houses.map((h) => h.right)), parkRight: park.right, houses: houses.length };
    })()`));
    assert.ok(edges.houses > 0, 'there are houses');
    assert.ok(edges.noteLeft >= edges.houseRight - 1, `the note is after every house (${edges.noteLeft} of ${edges.houseRight})`);
    assert.ok(edges.noteLeft >= edges.parkRight - 1, `and after the park, at the far right (${edges.noteLeft} of ${edges.parkRight})`);
    assert.equal(await page.run(inFrame(`d.querySelector('.stop-words-text .words-toggle').textContent`)), '×', 'with an x');
    // pressing the x closes it, and its question mark is still at the far right
    await page.run(inFrame(`d.querySelector('.words-toggle').click()`));
    await page.until(inFrame(`d.querySelector('.stop-words-text.closed .words-toggle')?.textContent === '?'`), 'a question mark where the note was');
    const closed = await page.run(inFrame(`(() => { const n = d.querySelector('.stop-words').getBoundingClientRect(), p = d.querySelector('.park').getBoundingClientRect(); return n.left >= p.right - 1; })()`));
    assert.ok(closed, 'the question mark is at the far right too');
  } finally { await page.close(); app.stop(); }
});
