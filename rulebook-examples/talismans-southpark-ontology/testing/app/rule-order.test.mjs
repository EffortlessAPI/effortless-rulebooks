// The rules are in one order wherever they are listed: her five in her order (Inverse, Symmetric, Domain and range, Property chain,
// Disjoint), then the three this rebuild added. The ontology's Rules table says it (tab 1); the town's switches (FactPatterns, the
// graph beside every stop and tab 4) must say the same, so no page lists them differently.
//
// Run: node --test testing/app/rule-order.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';

const read = (p) => JSON.parse(fs.readFileSync(path.join(PROJECT, p), 'utf8'));

test('the town lists the rules in the order the ontology does, with Domain and range third', () => {
  const rules = read('effortless-rulebook/effortless-rulebook.json').Rules.data.sort((a, b) => a.SortOrder - b.SortOrder).map((r) => r.RuleId);
  const town = read('talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json').FactPatterns.data
    .filter((p) => p.Kind === 'switch').sort((a, b) => a.SortOrder - b.SortOrder).map((p) => p.Property);
  assert.deepEqual(rules.slice(0, 5), ['inverse', 'symmetric', 'domain', 'chain', 'disjoint']);
  assert.deepEqual(town, rules);
});
