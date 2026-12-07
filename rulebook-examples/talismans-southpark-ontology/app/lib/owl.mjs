// The ontology as real OWL, in and out, and a description-logic reasoner's reading of it.
//
// The rulebook holds the ontology as rows (things, properties, axioms, statements). The platform's
// orchestration/ontology_owl.py writes those rows as OWL 2 in Turtle (classes, properties with their axioms,
// individuals, the facts in effect, the links to outside vocabularies) and reads such a file back;
// orchestration/owl_reasoner.py hands the file to HermiT and holds what it entails against what the
// rulebook concluded. This module only hands them the live rows, with the values an engine computed,
// and loads what comes back the way a concept edit is loaded (lib/concepts.mjs): one store.
//
// Nothing is decided here: which facts are in effect, which hold and which are pending are fields the
// request's engine computed; what a file may say is the platform tool's to refuse, in its own words.
import fs from 'node:fs';
import path from 'node:path';
import { ensurePythonPackages } from './engines.mjs';

const CHECK_LIMIT_MS = 6 * 60 * 1000;   // the reasoner's own limit is 5 minutes (owl_reasoner.TIMEOUT)

export function createOwl({ ws, concepts }) {
  // The live ontology, and with `conclusions` what the engine concluded from it (for the reasoner's comparison).
  async function live(engine, { conclusions = false } = {}) {
    const { doc, nextCandidate } = await concepts.ontology(engine);
    if (conclusions) {
      const computed = new Map((await engine.read('Statements', ['StatementId', 'Name', 'Holds', 'PendingUnit'])).map((r) => [r.StatementId, r]));
      for (const row of doc.Statements.data) {
        const c = computed.get(row.StatementId);
        if (!c) throw new Error(`The engine gave no conclusion for the fact ${row.StatementId}`);
        Object.assign(row, { Name: c.Name, Holds: c.Holds === true ? true : null, PendingUnit: Number(c.PendingUnit) });
      }
      const graphs = new Map((await engine.read('Graphs', ['GraphId', 'IsConsistent', 'IsComplete'])).map((r) => [r.GraphId, r]));
      for (const row of doc.Graphs.data) {
        const c = graphs.get(row.GraphId);
        if (!c) throw new Error(`The engine gave no answer for the graph ${row.GraphId}`);
        Object.assign(row, { IsConsistent: c.IsConsistent === true, IsComplete: c.IsComplete === true });
      }
    }
    return { doc, nextCandidate };
  }

  return {
    available: concepts.available,

    // The ontology as Turtle. switched: only the axioms of the rules that are switched on.
    turtle: (engine, { switched = false } = {}) => concepts.inTemp(async (dir) => {
      const out = path.join(dir, 'ontology.ttl');
      await ensurePythonPackages();   // the tool reads its own Turtle with rdflib, to give the file its version
      await concepts.platform('ontology_owl.py', ['export', concepts.put(dir, 'ontology.json', (await live(engine)).doc), out, ...(switched ? ['--switched'] : [])], { packages: true });
      return fs.readFileSync(out, 'utf8');
    }),

    // A Turtle file laid over the live rows: its classes, properties, axioms, individuals and facts become the
    // ontology's, and what it does not name goes. What the model cannot hold refuses the whole file, by name.
    take: (engine, turtle) => concepts.inTemp(async (dir) => {
      if (typeof turtle !== 'string' || !turtle.trim()) throw new Error('Send the ontology as Turtle text');
      await ensurePythonPackages();   // the tool reads the file with rdflib
      const { doc, nextCandidate } = await live(engine);
      const file = path.join(dir, 'upload.ttl'), back = path.join(dir, 'back.json');
      fs.writeFileSync(file, turtle, 'utf8');
      const changes = JSON.parse(await concepts.platform('ontology_owl.py', ['import', file, concepts.put(dir, 'ontology.json', doc), back], { packages: true }));
      return { ...concepts.load(JSON.parse(fs.readFileSync(back, 'utf8')), nextCandidate), imported: changes };
    }),

    // The rulebook's competency questions (CompetencyQuestions rows), asked of the ontology as it is now: by this
    // engine's values, by HermiT and by SHACL's closed world. Which are asked and how each is graded is the platform's.
    ask: (engine) => concepts.inTemp(async (dir) => {
      const { doc } = await live(engine, { conclusions: true });
      await ensurePythonPackages();
      return JSON.parse(await concepts.platform('owl_reasoner.py', ['ask', concepts.put(dir, 'ontology.json', doc)], { timeout: CHECK_LIMIT_MS, packages: true }));
    }),

    // HermiT's reading of the ontology as it is now, for the rules that are switched on, beside this engine's.
    check: (engine) => concepts.inTemp(async (dir) => {
      const { doc } = await live(engine, { conclusions: true });
      await ensurePythonPackages();   // the reasoner's answer is read with rdflib
      return JSON.parse(await concepts.platform('owl_reasoner.py', ['compare', concepts.put(dir, 'ontology.json', doc)], { timeout: CHECK_LIMIT_MS, packages: true }));
    }),
  };
}
