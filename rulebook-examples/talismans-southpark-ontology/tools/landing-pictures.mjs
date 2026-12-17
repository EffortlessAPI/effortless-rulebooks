#!/usr/bin/env node
// The pictures of the front's landing page (app/public/v2/landing/), taken from the app itself so they show what the app is now: a picture for each
// Stops row (stop-<StopId>.jpg, drawn on the landing page beside the stop's Shows), the town's versions (towns.jpg), the graph beside a stop
// (graph.jpg) and the street (street.jpg), which the PageTexts rows landing-step-<n>-picture name. Run it after a change to a page they show:
//   node tools/landing-pictures.mjs
// It starts the app on the tests' town (testing/fixtures/full-town.json, every rule on) on a port of its own, in headless Chrome, and needs macOS's
// sips to make the JPEGs. It writes nothing else.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { startApp, PROJECT, tempDir } from '../testing/her-app/lib.mjs';
import { openPage } from '../testing/app/browser.mjs';

const PORT = 43897;
const OUT = path.join(PROJECT, 'app/public/v2/landing');
const hub = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless-rulebook/effortless-rulebook.json'), 'utf8'));
const stops = hub.Stops.data.map((r) => r.StopId);
// name -> [address, width, height, wait in ms]
const PICTURES = {
  ...Object.fromEntries(stops.map((id) => [`stop-${id}`, [`/v2/?stop=${id}`, 1500, 900, 7000]])),
  street: ['/v2/?stop=southpark', 1500, 900, 7000],
  graph: ['/v1/sdlaf.html?frame=graph', 900, 760, 6000],
  towns: ['/v2/towns.html', 1100, 760, 4000],
};
fs.mkdirSync(OUT, { recursive: true });
const work = tempDir('southpark-landing-');
const app = await startApp({ engine: 'typescript', port: PORT });
const page = await openPage(`http://127.0.0.1:${PORT}/v2/towns.html`, { timeoutMs: 60000 });
await new Promise((r) => setTimeout(r, 3000));   // the first page settles, or it takes the next address over
try {
  for (const [name, [address, width, height, wait]] of Object.entries(PICTURES)) {
    await page.size(width, height);
    await page.run(`location.href = ${JSON.stringify(address)}`).catch(() => {});   // the page goes away under the call
    await new Promise((r) => setTimeout(r, wait));
    const png = path.join(work, `${name}.png`);
    await page.shot(png, { width, height });
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '72', '--resampleWidth', String(Math.min(width, 1200)), png, '--out', path.join(OUT, `${name}.jpg`)], { stdio: 'ignore' });
    console.log(`${name}.jpg  ${address}`);
  }
} finally { await page.close(); app.stop(); }
process.exit(0);
