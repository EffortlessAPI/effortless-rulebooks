// One fixed crop for every picture (owner, 2026-12-07: "a fixed crop is fine ... we just want to drop what we don't
// use"; SLICE-PLAN.md, step 1). A portrait is a linked image (Portraits.Image, never downloaded) drawn in a circle the
// same way for everybody: as wide as the circle, from the top (SVG's xMidYMin slice, CSS's cover from the top). Until
// 2026-12-08 each Portraits row carried its own crop (Crop, Width, Height) and the individual's row three lookups of
// them, read only to place one picture.
//
// Run: node --test testing/app/portraits.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committed, committedHub, tempDir } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const MODEL = 'talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json';
const PORT = 43284;

test('neither rulebook carries a crop of its own for a picture', () => {
  for (const file of [committedHub(), committed(MODEL)]) {
    const rulebook = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [table, value] of Object.entries(rulebook)) {
      if (!value?.schema) continue;
      for (const field of value.schema) {
        const said = `${path.basename(file)}: ${table}.${field.name}`;
        assert.ok(!['Crop', 'Width', 'Height', 'PortraitCrop', 'PortraitWidth', 'PortraitHeight'].includes(field.name), `${said} is a picture's own crop`);
      }
    }
    for (const row of rulebook.Portraits.data) assert.deepEqual(['Crop', 'Width', 'Height'].filter((k) => k in row), [], `${path.basename(file)}: Portraits ${row.PortraitId}`);
  }
});

test('her graph and the town\'s draw every picture with the one crop', async () => {
  const dir = tempDir('southpark-portraits-');
  const hub = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  try {
    for (const [address, where] of [['/index.html?backend=typescript', '#graph'], ['/sdlaf.html?backend=typescript', '#graph']]) {
      const page = await openPage(`http://127.0.0.1:${PORT}${address}`);
      try {
        await page.until(`document.querySelectorAll('${where} image').length >= 7`, `${address}: a picture for each of the seven individuals`);
        const pictures = await page.run(`[...document.querySelectorAll('${where} image')].map((i) => ({
          fit: i.getAttribute('preserveAspectRatio'), inCrop: !!i.closest('svg[viewBox]:not(#graph)'), width: i.getAttribute('width'), height: i.getAttribute('height') }))`);
        for (const p of pictures) {
          assert.equal(p.fit, 'xMidYMin slice', `${address}: the one crop`);
          assert.equal(p.inCrop, false, `${address}: no crop box of a picture's own`);
          assert.equal(p.width, p.height, `${address}: the picture fills the circle's square`);
        }
      } finally {
        await page.close();
      }
    }
  } finally {
    app.stop();
  }
});
