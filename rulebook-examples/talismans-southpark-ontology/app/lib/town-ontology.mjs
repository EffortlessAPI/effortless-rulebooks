// The town model as an ontology, read in the open world and in the closed world.
//
// The town model (talismans-southpark-sdlaf) is the whole truth. Its build runs the catalog tool
// rulebook-to-ontology, which writes the town as OWL 2 RL and SHACL from what its ERBTables and ERBFields rows
// say, and hands back its own Python (talismans-southpark-sdlaf/ontology/runtime/). This module runs that same
// runtime over the town's LIVE rows, so an edit on the page is in the ontology at once, and asks it for the two
// readings (reading.py): what OWL 2 RL concludes, and what SHACL finds over the rows in hand, before and after.
//
// Nothing is decided here. Which table is a relationship, which property is symmetric, which check a shape makes
// and what a reasoner concludes are the tool's and the town's rows; this module only hands the rows over.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { ensurePythonPackages, pythonEnv } from './engines.mjs';

const LIMIT_MS = 120000;

export function createTownOntology({ runtimeDir, document }) {
  const script = (name) => {
    const file = path.join(runtimeDir, name);
    if (!fs.existsSync(file)) throw new Error(`${file} is missing: build the town model (effortless build in talismans-southpark-sdlaf) to get rulebook-to-ontology's runtime`);
    return file;
  };
  const python = (args) => new Promise((resolve, reject) => {
    execFile('python3', args, { maxBuffer: 64 * 1024 * 1024, env: pythonEnv(), timeout: LIMIT_MS }, (error, stdout, stderr) => {
      if (error) reject(new Error((stderr || stdout || error.message).trim().split('\n').slice(-3).join('\n')));
      else resolve(stdout);
    });
  });

  // The town's rows as the tool writes them: OWL, SHACL, the ontology form, and the two readings.
  async function read(rows) {
    await ensurePythonPackages();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'town-ontology-'));
    try {
      const input = path.join(dir, 'town.json');
      fs.writeFileSync(input, JSON.stringify(document(rows)));
      await python([script('rulebook_to_ontology.py'), input, path.join(dir, 'out')]);
      const out = (name) => fs.readFileSync(path.join(dir, 'out', name), 'utf8');
      const ttl = out('town.ttl'), shapes = out('town.shapes.ttl'), ontology = JSON.parse(out('town.ontology.json'));
      const reading = JSON.parse(await python([script('reading.py'), path.join(dir, 'out', 'town.ttl'), path.join(dir, 'out', 'town.shapes.ttl')]));
      // Where each term came from: the tool's own annotations, as it wrote them.
      const from = {};
      for (const m of ttl.matchAll(/^(\S+) erb:derivedFrom "((?:[^"\\]|\\.)*)" \.$/gm)) (from[m[1]] ||= []).push(m[2].replace(/\\"/g, '"'));
      return { ttl, shapes, ontology, reading, from };
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }

  // A case: its edits made on a COPY of the rows (the town itself is not changed), and both readings beside the
  // town's own, with what the edit added to or took from each.
  function applied(rows, edits, keyOf) {
    const copy = structuredClone(rows);
    for (const e of edits) {
      if (!copy[e.table]) throw new Error(`The town has no table ${e.table}`);
      const key = keyOf(e.table);
      if (e.op === 'insert') copy[e.table].push({ ...e.values });
      else if (e.op === 'patch') {
        const row = copy[e.table].find((r) => String(r[key]) === String(e.key));
        if (!row) throw new Error(`${e.table} has no row ${e.key}`);
        Object.assign(row, e.values);
      } else if (e.op === 'remove') copy[e.table] = copy[e.table].filter((r) => String(r[key]) !== String(e.key));
      else throw new Error(`Unknown edit ${JSON.stringify(e.op)}: it is insert, patch or remove`);
    }
    return copy;
  }
  const said = (c) => `${c.subject} ${c.property} ${c.object}`;
  const shown = (v) => `${v.focus} ${v.path}${v.value ? ` ${v.value}` : ''}: ${v.message}`;
  function difference(before, after, show) {
    const was = new Set(before.map(show)), now = new Set(after.map(show));
    return { added: after.filter((x) => !was.has(show(x))), gone: before.filter((x) => !now.has(show(x))) };
  }

  return {
    read,
    async ask(rows, edits, keyOf) {
      const town = await read(rows);
      const changed = edits.length ? await read(applied(rows, edits, keyOf)) : town;
      return {
        reading: changed.reading,
        concluded: difference(town.reading.concluded, changed.reading.concluded, said),
        closed: difference(town.reading.closed, changed.reading.closed, shown),
      };
    },
  };
}
