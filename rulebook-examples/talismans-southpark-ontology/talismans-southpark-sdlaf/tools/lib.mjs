// What the two tools share: the two rulebook files, and the project's own code that reads,
// computes and writes them (the South Park app's workspace, engines and mapping; nothing is
// re-implemented here).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Workspace } from '../../app/lib/workspace.mjs';
import { createEngines } from '../../app/lib/engines.mjs';
import { createExplainer } from '../../app/lib/explainer.mjs';
import { syncCandidates } from '../../app/lib/candidates.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const SDLAF_DIR = path.resolve(HERE, '..');
export const PROJECT = path.resolve(SDLAF_DIR, '..');
export const REPO = path.resolve(PROJECT, '../..');
export const FILES = {
  ontology: path.join(PROJECT, 'effortless-rulebook', 'talismans-southpark-ontology-rulebook.json'),
  sdlaf: path.join(SDLAF_DIR, 'effortless-rulebook', 'talismans-southpark-sdlaf-rulebook.json'),
};

// --ontology <file> and --sdlaf <file> name other copies of the two rulebooks; --check writes nothing.
export function arguments_(argv) {
  const out = { ...FILES, check: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--check') out.check = true;
    else if ((argv[i] === '--ontology' || argv[i] === '--sdlaf') && argv[i + 1]) out[argv[i].slice(2)] = path.resolve(argv[++i]);
    else throw new Error(`Unknown argument ${argv[i]}. Usage: [--ontology <file>] [--sdlaf <file>] [--check]`);
  }
  return out;
}

export function open({ ontology, sdlaf }) {
  const hub = new Workspace(ontology), model = new Workspace(sdlaf);
  const explainer = createExplainer({ ws: hub });
  // Her ontology's own generated TypeScript, in this process: the numbers a newly stated fact takes are its computed fields.
  const engine = createEngines({ ws: hub, projectDir: PROJECT, repoRoot: REPO, databaseUrl: 'unused' }).get('typescript');
  return { hub, model, explainer, engine, syncCandidates };
}
