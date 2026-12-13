// South Park Street: the night goes by one and a half times as fast as the day (owner, 2026-12-13: "have the nighttime go 1.5x
// as fast as it does right now"). Nothing happens on the street at night, so a film or a reader waits through it for the next
// morning. Held here, in a real browser on the real model: the clock's own step is 1.5 times as long by night as by day at the
// same speed, the night is the same hours the picture is dark for, and the running day really steps that way.
//
// Run: node --test testing/app/street-night.test.mjs   (needs the town model built: its generated TypeScript)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the night goes by one and a half times as fast as the day', async () => {
  const app = await startApp({ engine: 'typescript', port: 43287 });
  const page = await openPage('http://127.0.0.1:43287/sdlaf-model/street/');
  try {
    await page.until(`window.street && street.plan()`, 'the street');
    assert.equal(await page.run(`typeof street.advance`), 'function', 'the street says how far its clock goes in a step');
    // one second of the clock at the first speed (2x: a day is 30 s), by day and by night
    const step = (u) => page.run(`street.advance(${u}, 1, 2) - ${u}`);
    const day = await step(0.4), night = await step(0.93);
    assert.ok(Math.abs(day - 2 / 60) < 1e-9, `by day a second at 2x is a thirtieth of the day: ${day}`);
    assert.ok(Math.abs(night / day - 1.5) < 1e-9, `by night the same second goes 1.5 times as far: ${night / day}`);
    // the night is the hours the picture is dark for, no more: the evening before dark and the dawn go by at the day's pace
    for (const [u, dark] of [[0.05, false], [0.5, false], [0.76, false], [0.85, true], [0.97, true]]) {
      await page.run(`street.setTime(${u})`); await new Promise((r) => setTimeout(r, 300));
      assert.equal(await page.run(`document.getElementById('street').classList.contains('night')`), dark, `the picture is ${dark ? 'dark' : 'light'} at ${u}`);
      assert.equal(Math.abs((await step(u)) / day - (dark ? 1.5 : 1)) < 1e-9, true, `and its clock goes at ${dark ? '1.5 times the' : 'the'} day's pace at ${u}`);
    }
    // and the running day steps that way: the same real time takes the clock about 1.5 times as far at night
    const run = async (from) => {
      await page.run(`(() => { street.setTime(${from}); document.getElementById('play').click(); window.__t0 = performance.now(); })()`);
      await new Promise((r) => setTimeout(r, 1500));
      return page.run(`(() => { const d = (Number(document.getElementById('clock').value) - ${from}) / ((performance.now() - window.__t0) / 1000); document.getElementById('play').click(); return d; })()`);
    };
    const byDay = await run(0.35), byNight = await run(0.85);
    assert.ok(byNight / byDay > 1.3 && byNight / byDay < 1.7, `the running day: ${byNight} a second by night, ${byDay} by day`);
  } finally { await page.close(); app.stop(); }
});
