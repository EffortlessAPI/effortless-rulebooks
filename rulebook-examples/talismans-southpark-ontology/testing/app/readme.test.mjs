// The README says what the rulebook says.
//
// A reviewer read this project on 2026-12-01 and found the README saying "five kinds of rule" and "no transitive
// closure" while the rulebook had seven rules and a transitive property: awkward for a project whose point is one
// source of truth. A README is prose and stays prose, but every number in it that the rulebook can answer, and every
// file it points at, is checked here against the committed rulebook. When this fails, change the README (or the
// rulebook), never the test's expectation by hand: each expectation is read from the rulebook.
//
// Run: node --test testing/app/readme.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PROJECT, committed, committedHub, tempDir } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { syncCandidates } from '../../app/lib/candidates.mjs';

const REPO = path.resolve(PROJECT, '../..');
const readme = fs.readFileSync(committed('README.md'), 'utf8');
const book = JSON.parse(fs.readFileSync(committedHub(), 'utf8'));
const rows = (table) => book[table].data;
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen'];
const ORDINALS = ['zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
const number = (word) => (/^\d+$/.test(word) ? Number(word) : WORDS.indexOf(word.toLowerCase()));
// One sentence of the README, found by a pattern; the test fails by name when the sentence is gone.
const said = (pattern, what) => {
  const found = readme.match(pattern);
  assert.ok(found, `the README no longer says ${what} (looked for ${pattern})`);
  return found;
};

test('the ontology in one line: its individuals, classes and properties', () => {
  const [, individuals, classes, properties] = said(/This is a small ontology \((\w+) individuals, (\w+) classes, (\w+) properties\)/, 'how big the ontology is');
  assert.deepEqual([number(individuals), number(classes), number(properties)],
    [rows('Things').filter((t) => t.Kind === 'individual').length, rows('Things').filter((t) => t.Kind === 'class').length, rows('Properties').length]);
});

test('the rules: hers, and the ones this rebuild added, each by name', () => {
  const hers = rows('Rules').filter((r) => !r.IsAddition), added = rows('Rules').filter((r) => r.IsAddition);
  const [, herCount] = said(/Her page has (\w+) rules and/, 'how many rules her page has');
  assert.equal(number(herCount), hers.length);
  for (const rule of rows('Rules')) assert.ok(readme.includes(rule.Label), `the README never names the rule ${rule.Label}`);
  const [, addedCount] = said(/(\w+) rules this\s+rebuild added \(([^)]*)\)/, 'the rules this rebuild added');
  assert.equal(number(addedCount), added.length);
  // The table of the model's tables lists every rule in one cell.
  const [, cell] = said(/\| `Rules` \| \d+ \| ([^|]*) \|/, 'the Rules row of the table');
  for (const rule of rows('Rules')) assert.ok(cell.includes(rule.Label), `the Rules row leaves out ${rule.Label}`);
});

test('every kind of axiom and every outside vocabulary the rulebook has is in the mapping the README gives', () => {
  for (const kind of new Set(rows('PropertyAxioms').map((a) => a.Kind))) assert.ok(readme.includes(`of kind \`${kind}\``), `the README maps no axiom of kind ${kind}`);
  for (const property of rows('Properties').filter((p) => p.IsTransitive || p.IsSymmetric)) assert.ok(readme.includes(`\`${property.PropertyId}\``), `the README never names ${property.PropertyId}`);
  for (const link of rows('VocabularyLinks').filter((l) => l.Relation !== 'is')) {
    assert.ok(readme.includes(`\`${link.Vocabulary}:${link.LocalName}\``), `the README does not list the link to ${link.Vocabulary}:${link.LocalName}`);
  }
  // Her terms: the ones written under her IRI.
  const [, herTerms] = said(/Those (\w+) terms are written here under her namespace/, 'how many terms keep her IRI');
  assert.equal(number(herTerms), rows('VocabularyLinks').filter((l) => l.Relation === 'is').length);
});

test('how the model works: each table\'s rows', () => {
  const section = readme.slice(readme.indexOf('## How the model works'), readme.indexOf('## Differences from her page'));
  const lines = [...section.matchAll(/^\| ((?:`\w+`(?:, )?)+) \| ([^|]+) \|/gm)];
  assert.ok(lines.length >= 10, 'the table of tables is there');
  for (const [, names, counts] of lines) {
    const tables = [...names.matchAll(/`(\w+)`/g)].map((m) => m[1]);
    const stated = counts.split(',').map((c) => c.trim());
    assert.equal(stated.length, tables.length, `${names}: a count for each table`);
    tables.forEach((table, i) => {
      assert.ok(book[table], `the README lists a table ${table} the rulebook does not have`);
      const about = /^about (\d+)$/.exec(stated[i]);
      if (about) assert.ok(Math.abs(rows(table).length - Number(about[1])) <= Number(about[1]) * 0.1, `${table}: about ${about[1]}, and the rulebook has ${rows(table).length}`);
      else assert.equal(Number(stated[i]), rows(table).length, `${table}: the README says ${stated[i]} rows`);
    });
  }
});

test('the rounds, and what a new name adds, are the rulebook\'s and the generator\'s own numbers', () => {
  const rounds = rows('Graphs')[0].Rounds;
  assert.equal(number(said(/and so on to round (\d+)/, 'how many rounds there are')[1]), rounds);
  const [, links, byRound] = said(/reaches (\d+) links by round (\d+)/, 'how far a transitive property reaches');
  assert.deepEqual([Number(links), Number(byRound)], [2 ** (rounds - 1), rounds]);

  const [, cast, statements, firings, which, moreStatements, moreFirings] =
    said(/(\w+) individuals are (\d+) candidate facts and (\d+) rule applications; an?\s+(\w+) adds (\d+) and (\d+)/, 'how many candidate rows there are');
  const individuals = rows('Things').filter((t) => t.Kind === 'individual').length;
  assert.deepEqual([number(cast), Number(statements), Number(firings), ORDINALS.indexOf(which)], [individuals, rows('Statements').length, rows('Firings').length, individuals + 1]);
  // One more individual, through the app's own generator, on a copy of the committed rulebook.
  const copy = path.join(tempDir('southpark-readme-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), copy);
  const ws = new Workspace(copy);
  const before = { s: ws.rows('Statements').length, f: ws.rows('Firings').length };
  ws.insert('Things', { ThingId: 'Wendy', Label: 'Wendy', Kind: 'individual', SortOrder: 99, Portrait: null });
  syncCandidates(ws, 500000);
  assert.deepEqual([Number(moreStatements), Number(moreFirings)], [ws.rows('Statements').length - before.s, ws.rows('Firings').length - before.f]);
  // The same two numbers, where the README explains candidate rows.
  const [, whichAgain, again, againFirings] = said(/An? (\w+) name adds (\d+) candidate facts and (\d+) ways to conclude them/, 'what a new name adds, under Candidate rows');
  assert.deepEqual([ORDINALS.indexOf(whichAgain), Number(again), Number(againFirings)], [individuals + 1, Number(moreStatements), Number(moreFirings)]);
});

// Version 1 is whatever town was last made the starting point (2026-12-14: a town of six with three rules on, where the README still said
// "the ten teaching facts on, every rule off"). The sentence that says what the seed data is, is held to the rulebook like every count.
test('the seed data: version 1\'s cast, its stated facts and the rules that are on', () => {
  const [, cast, facts, on] = said(/The seed data \(version 1\) is a town of (\w+): (\w+) facts stated, with (.*?) rules? on\./, 'what the seed data is');
  const enabled = rows('Rules').filter((r) => r.IsEnabled).map((r) => r.Label);
  const listed = enabled.length ? `the ${enabled.length > 1 ? `${enabled.slice(0, -1).join(', ')} and ${enabled.at(-1)}` : enabled[0]}` : 'no';
  assert.deepEqual([number(cast), number(facts), on],
    [rows('Things').filter((t) => t.Kind === 'individual').length, rows('Statements').filter((s) => s.IsStated).length, listed]);
});

test('the local tools the README counts are the folders there are', () => {
  const [, count] = said(/All (\d+) local transpilers are hosted by the effortless CLI itself/, 'how many local tools there are');
  assert.equal(Number(count), fs.readdirSync(path.join(REPO, 'effortless-tools'), { withFileTypes: true }).filter((d) => d.isDirectory()).length);
});

test('every file and every heading the README links to is there', () => {
  // Generated and not committed (see Building notes): a clone has them after a build.
  const built = new Set(['orchestration-report.html']);
  const slug = (heading) => heading.trim().toLowerCase().replace(/[`*]/g, '').replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
  const anchors = new Set([...readme.matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1])));
  const missing = [];
  for (const [, target] of readme.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:)/.test(target)) continue;
    if (target.startsWith('#')) { if (!anchors.has(target.slice(1))) missing.push(`${target} (no such heading)`); continue; }
    const file = target.split('#')[0];
    if (built.has(file)) continue;
    if (!fs.existsSync(path.resolve(PROJECT, file))) missing.push(file);
  }
  assert.deepEqual([...new Set(missing)], []);
});

test('nothing the README says was left to be filled in', () => {
  // A name in capitals with underscores, outside code: a note to self that was never filled in (code spans name real settings).
  const prose = readme.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  assert.deepEqual(prose.match(/\b[A-Z]{3,}_[A-Z_]{3,}\b/g) || [], [], 'a placeholder is still in the README');
});
