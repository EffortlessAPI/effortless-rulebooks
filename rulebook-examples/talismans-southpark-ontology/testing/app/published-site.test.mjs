// What a published site has, and so what the app may serve.
//
// A published stage has the files that are committed, and what the build steps INSIDE the app's folder make when it is
// published (LOOPS.md: "a step ... whose folder is inside the app's folder ... the engine runs those steps by itself
// ... in every publish"). A generated file that is not committed and is written anywhere else exists on a developer's
// machine and nowhere else. On 2026-12-02 the published site answered 404 for "Documentation in 16 languages":
// rulespeak/documentation.html is 28 MB, is not committed, and its step wrote to the project root. Every other page
// answered, so nothing here had noticed.
//
// So: a build step whose output git is told to ignore writes inside app/.
//
// Run: node --test testing/app/published-site.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { committed } from '../her-app/lib.mjs';

const steps = JSON.parse(fs.readFileSync(committed('effortless.json'), 'utf8')).ProjectTranspilers.filter((s) => !s.IsDisabled);
const ignored = fs.readFileSync(committed('.gitignore'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

test('a build step whose output is not committed writes inside the app\'s folder', () => {
  const outside = [];
  for (const step of steps) {
    const folder = (step.RelativePath || '').replace(/^\/|\/$/g, '');
    if (!folder) continue;
    const notCommitted = ignored.filter((entry) => entry.replace(/\/$/, '') === folder || entry.startsWith(`${folder}/`));
    if (notCommitted.length && !`${folder}/`.startsWith('app/')) outside.push(`${step.Name} writes ${notCommitted.join(', ')} into /${folder}`);
  }
  assert.deepEqual(outside, [], 'a published site would not have these files');
});

test('the documentation page is such a file, and the app serves it from its own folder', () => {
  const docs = steps.find((s) => s.Name === 'rulebooktorulespeak');
  assert.equal(docs.RelativePath, '/app/public/rulespeak');
  assert.ok(ignored.includes('app/public/rulespeak/documentation.html'), 'the 28 MB page is generated, not committed');
  // The step reads the rulebook, and only the rulebook, from where it now is.
  assert.match(docs.CommandLine, /-i \.\.\/\.\.\/\.\.\/effortless-rulebook\/effortless-rulebook\.json\b/);
  const book = JSON.parse(fs.readFileSync(committed('effortless-rulebook/effortless-rulebook.json'), 'utf8'));
  assert.equal(book.RulebookTools.data.find((t) => t.RulebookToolId === 'docs').Href, '/rulespeak/documentation.html', 'the link is the same address as before');
  assert.ok(fs.existsSync(committed('app/public/rulespeak/documentation.md')), 'the per-language Markdown is committed beside it');
});
