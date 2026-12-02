#!/usr/bin/env node
// Her facts, into this model.
//
// Reads the ontology rulebook's stated facts, cast and rule switches and writes them as this
// rulebook's rows: each fact in the table or column FactPatterns names for it, whatever has no
// place carried word for word in OtherFacts. Nothing but stored rows is written: this model's
// schema, its formulas, and any column no pattern names stay as they are.
//
//   node tools/ontology-to-sdlaf.mjs            write this project's SDLAF rulebook
//   node tools/ontology-to-sdlaf.mjs --check    exit 1 when the file is not level with the ontology
//   --ontology <file> / --sdlaf <file>          other copies of the two rulebooks
import { project } from '../../app/lib/sdlaf.mjs';
import { arguments_, open } from './lib.mjs';

try {
  const args = arguments_(process.argv.slice(2));
  const { hub, model } = open(args);
  model.replaceAll(project(hub, model));
  const changes = model.changes();
  if (args.check) {
    if (changes.total) { console.error(`${args.sdlaf} is not level with ${args.ontology}: ${changes.total} rows differ (${Object.keys(changes.tables).join(', ')}). Run node tools/ontology-to-sdlaf.mjs`); process.exit(1); }
    console.log(`${args.sdlaf} is level with ${args.ontology}`);
  } else {
    // The file is written as Make v1 writes it: stored rows only, as its version 1 (the build bakes the computed copies).
    if (changes.total) model.writeFile();
    console.log(changes.total ? `${changes.total} rows written to ${args.sdlaf} (version ${model.rulebookVersion()})` : `${args.sdlaf} already holds these facts`);
  }
} catch (e) {
  console.error(`ERROR: ${e.message}`);
  process.exit(1);
}
