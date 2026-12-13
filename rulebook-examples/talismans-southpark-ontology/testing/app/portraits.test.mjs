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

// A portrait is changed from the person's card (owner, 2026-12-12: "We should be able to change the portrait from the edit profile
// page"): pick another of the portraits there are, or give the address of an image (linked, never downloaded: the Portraits row says
// whose it is). Both are edits of the town's rows, so they reach her ontology (Things.Portrait, Portraits) like any other edit.
test('a portrait is changed from the person\'s card: another portrait, or the address of an image', async () => {
  const dir = tempDir('southpark-portrait-card-');
  const hub = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT + 100, env: { RULEBOOK_PATH: hub, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  const base = `http://127.0.0.1:${PORT + 100}`;
  const image = (who) => app.api('GET', '/api/sdlaf').then((v) => v.tables.Individuals.rows.find((r) => r.IndividualId === who).PortraitImage);
  try {
    const page = await openPage(`${base}/sdlaf.html?backend=typescript`);
    try {
      await page.until(`!!document.querySelector('.person[data-id="Kyle"] form[data-portrait]')`, 'Kyle\'s card has the portrait form');
      const marvin = await image('Marvin');
      // Another portrait, from the ones there are.
      await page.run(`(() => { const s = document.querySelector('.person[data-id="Kyle"] select[data-portrait-pick]'); s.value = 'Marvin'; s.dispatchEvent(new Event('change', { bubbles: true })); })()`);
      await page.until(`document.querySelector('.person[data-id="Kyle"] .avatar img')?.getAttribute('src') === ${JSON.stringify(marvin)}`, 'Kyle wears Marvin\'s portrait');
      assert.equal(await image('Kyle'), marvin, 'and the town says so');
      // The address of an image.
      const mine = 'https://example.org/kyle.png';
      await page.run(`(() => { const f = document.querySelector('.person[data-id="Kyle"] form[data-portrait]'); f.querySelector('input[type="text"]').value = ${JSON.stringify(mine)}; f.requestSubmit(); })()`);
      await page.until(`document.querySelector('.person[data-id="Kyle"] .avatar img')?.getAttribute('src') === ${JSON.stringify(mine)}`, 'Kyle wears the image at that address');
      assert.equal(await image('Kyle'), mine, 'the town says so');
      assert.equal(await image('Marvin'), marvin, 'and nobody else changed');
      // Her ontology has it: the same facts in both.
      const rows = async (t) => (await app.api('GET', `/api/admin/tables/${t}`)).rows;
      const portrait = (await rows('Things')).find((r) => r.ThingId === 'Kyle').Portrait;
      assert.ok(portrait, 'Kyle has a portrait in the ontology');
      assert.equal((await rows('Portraits')).find((r) => r.PortraitId === portrait).Image, mine, 'a row of its Portraits, whose image is the one given');
      // An address that is no address is refused, in words, and changes nothing.
      await page.run(`(() => { const f = document.querySelector('.person[data-id="Kyle"] form[data-portrait]'); f.querySelector('input[type="text"]').value = 'not an address'; f.requestSubmit(); })()`);
      await page.until(`!!document.querySelector('#message.error, #message[data-error]') || /address/i.test(document.querySelector('#message')?.textContent || '')`, 'an address that is none is refused');
      assert.equal(await image('Kyle'), mine, 'and nothing changed');
    } finally {
      await page.close();
    }
  } finally {
    app.stop();
  }
});

// 2026-12-12: the page files are read from disk at every visit, but the app reads its rulebooks once, when it starts. A page made after
// the app started (a card that says "Change the portrait") asks for words the running app never had, and the owner saw only
// 'The SDLAF rulebook has no page text "portrait-title"' and a profile editor that did nothing. The page now says what to do.
test('a page newer than the app that serves it says the app has to be started again', async () => {
  const dir = tempDir('southpark-stale-');
  const town = path.join(dir, 'town.json');
  const rulebook = JSON.parse(fs.readFileSync(committed(MODEL), 'utf8'));
  rulebook.PageTexts.data = rulebook.PageTexts.data.filter((r) => r.PageTextId !== 'portrait-title');
  fs.writeFileSync(town, JSON.stringify(rulebook));
  const hub = path.join(dir, path.basename(committedHub()));
  fs.copyFileSync(committedHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT + 101, env: { RULEBOOK_PATH: hub, SDLAF_RULEBOOK_PATH: town, SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never' } });
  const page = await openPage(`http://127.0.0.1:${PORT + 101}/sdlaf.html?backend=typescript`);
  try {
    await page.until(`document.body.innerText.includes('portrait-title')`, 'the missing text is said');
    const said = await page.run(`document.body.innerText`);
    assert.ok(/started before this page was made, so stop it and start it again \(\.\/start\.sh\)/.test(said), 'and it says what to do');
  } finally { await page.close(); app.stop(); }
});
