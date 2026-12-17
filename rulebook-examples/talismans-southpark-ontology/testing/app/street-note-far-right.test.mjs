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
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43268, BASE = `http://127.0.0.1:${PORT}`;
const inFrame = (expression) => `(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;

test('the street\'s note about the stop is at the far right, after the houses and the park, with its x', async () => {
  const dir = tempDir('southpark-note-'), hub = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  const page = await openPage(`${BASE}/v2/?stop=southpark`);
  try {
    await page.size(1500, 900);
    // the note starts closed, as a question mark (owner, 2026-12-16); pressing it opens the note
    await page.until(inFrame(`d.defaultView.street && d.defaultView.street.plan() && !d.getElementById('words-open').hidden`), 'the note starts closed: a question mark');
    assert.equal(await page.run(inFrame(`d.querySelector('.stop-words-text')`)), null, 'no note at first');
    await page.run(inFrame(`d.getElementById('words-open').click()`));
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
    // pressing the x closes it: the note is gone, and a question mark opens it again (in the corner, since the street's closed-note change)
    await page.run(inFrame(`d.querySelector('.words-toggle').click()`));
    await page.until(inFrame(`!d.getElementById('words-open').hidden`), 'a question mark');
    assert.equal(await page.run(inFrame(`d.querySelector('.stop-words-text')`)), null, 'the note is gone');
  } finally { await page.close(); app.stop(); }
});
