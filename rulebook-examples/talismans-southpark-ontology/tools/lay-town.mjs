#!/usr/bin/env node
// A town laid over this build's two rulebook files, as their version 1, from the command line.
//
// This is a command line over the app's one function for it (app/lib/laytown.mjs, layTown) and nothing more: which
// tables are a town, how its rows are laid over this build's fields, the candidate rows and the town model's rows are
// all decided there. A copy of the site that is handed the town it is to run (town-copy/entrypoint.sh, SAAS-PLAN.md)
// runs this BEFORE the app starts, because the files are what the app, its engines and its editors read.
//
//   node tools/lay-town.mjs <town.json>                 write this project's two rulebook files
//   --hub <file> / --sdlaf <file>                       other copies of the two rulebooks
//
// <town.json> is a rulebook (each table { "data": [rows] }), whole or only its town tables: a saved version as
// GET /api/rulebook.json gives it, or testing/fixtures/full-town.json. Exit 1, with the reason, when it cannot be laid;
// nothing is written then.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { layTown } from '../app/lib/laytown.mjs';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const USAGE = 'Usage: node tools/lay-town.mjs <town.json> [--hub <file>] [--sdlaf <file>]';

try {
  const files = {
    hub: path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json'),
    sdlaf: path.join(PROJECT, 'talismans-southpark-sdlaf', 'effortless-rulebook', 'talismans-southpark-sdlaf-rulebook.json'),
  };
  let townPath = null;
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    if ((argv[i] === '--hub' || argv[i] === '--sdlaf') && argv[i + 1]) files[argv[i].slice(2)] = path.resolve(argv[++i]);
    else if (!argv[i].startsWith('--') && townPath === null) townPath = path.resolve(argv[i]);
    else throw new Error(`Unknown argument ${argv[i]}. ${USAGE}`);
  }
  if (townPath === null) throw new Error(`No town named. ${USAGE}`);
  for (const [what, file] of [['town', townPath], ['ontology rulebook (--hub)', files.hub], ['town model rulebook (--sdlaf)', files.sdlaf]]) {
    if (!fs.existsSync(file)) throw new Error(`The ${what} file ${file} does not exist`);
  }
  let town;
  try { town = JSON.parse(fs.readFileSync(townPath, 'utf8')); } catch (e) { throw new Error(`${townPath} is not JSON: ${e.message}`); }
  const laid = layTown({ hubPath: files.hub, sdlafPath: files.sdlaf, town });
  console.log(`Laid the town ${townPath}`);
  console.log(`  over ${files.hub}`);
  console.log(`  and  ${files.sdlaf}`);
  console.log(`  tables: ${laid.tables.join(', ')}`);
  console.log(`  ${laid.individuals} things, ${laid.statements} statements (candidates: ${JSON.stringify(laid.candidates)})`);
} catch (e) {
  console.error(`ERROR: ${e.message}`);
  process.exit(1);
}
