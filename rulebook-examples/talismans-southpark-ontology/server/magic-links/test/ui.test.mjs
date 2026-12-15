// The sign-in screen's markup, read as text (no browser here): what a page can put in it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './helpers.mjs';

const ui = fs.readFileSync(path.join(ROOT, 'ui', 'magic-links-ui.js'), 'utf8');

test('ui: the page\'s own line (slot "foot") is in the card while someone signs in, and only then', () => {
  assert.match(ui, /const foot = s\.step === 'email' \|\| s\.step === 'code' \? '<div class="foot"><slot name="foot"><\/slot><\/div>' : '';/);
  assert.match(ui, /<div class="wrap" part="wrap"><div class="card" part="card">\$\{body\}\$\{foot\}<\/div><\/div>/);
  // Signed in, the gate shows its children through the default slot alone: a foot child is not shown there.
  const signedIn = ui.slice(ui.indexOf("if (s.step === 'in')"), ui.indexOf("const err = s.error"));
  assert.doesNotMatch(signedIn, /slot name="foot"/);
});
