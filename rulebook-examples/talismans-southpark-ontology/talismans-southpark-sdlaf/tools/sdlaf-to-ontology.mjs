#!/usr/bin/env node
// This model's facts, into her ontology.
//
// Reads this rulebook's rows as her fact pattern (FactPatterns says which rows are which facts)
// and brings the ontology rulebook level with them: individuals added, renamed or removed,
// facts switched on and off, rules switched. A fact is switched on the way her own Add fact
// form does it, so it gets the same rows and numbers. Only what differs is written.
//
//   node tools/sdlaf-to-ontology.mjs            write this project's ontology rulebook
//   node tools/sdlaf-to-ontology.mjs --check    exit 1 when the ontology is not level with this model
//   --ontology <file> / --sdlaf <file>          other copies of the two rulebooks
import { state } from '../../app/lib/sdlaf.mjs';
import { arguments_, open } from './lib.mjs';

try {
  const args = arguments_(process.argv.slice(2));
  const { hub, model, explainer, engine, syncCandidates } = open(args);
  const { wrote } = await state(hub, model, { explainer, engine, syncCandidates });
  if (args.check) {
    if (wrote) { console.error(`${args.ontology} is not level with ${args.sdlaf}: ${wrote} rows would change. Run node tools/sdlaf-to-ontology.mjs`); process.exit(1); }
    console.log(`${args.ontology} is level with ${args.sdlaf}`);
  } else {
    // The file is written as Make v1 writes it: stored rows only, as its version 1 (the build bakes the computed copies).
    if (wrote) hub.writeFile();
    console.log(wrote ? `${wrote} rows written to ${args.ontology} (version ${hub.rulebookVersion()})` : `${args.ontology} already states these facts`);
  }
  process.exit(0);
} catch (e) {
  console.error(`ERROR: ${e.message}`);
  process.exit(1);
}
