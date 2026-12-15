// A town laid over this build's rulebook files, as their version 1.
//
// A town is what a version says of the town: its facts and its rules (the tables version 1's __meta__ names as
// version-fact-tables and version-rule-tables: the cast, the stated facts, the rule switches, the properties, the
// settings). Everything else of a rulebook (the words of the pages, the stops, the layout, the schema) is the
// build's. So a town saved under one build opens under another: its rows are laid over this build's fields, and a
// field the town's rows do not have (it was added since) keeps what this build's own row says.
//
// It is done to the FILES, the ontology's and the town model's beside it, because the files are what everything
// reads: the app at its start, its three engines, its rulebook editors. The candidate rows the rules read are made by
// the app's one generator (candidates.mjs), and the model's rows by the one mapping (sdlaf.mjs project).
//
// Two callers: a copy of the site that is handed the town it is to run (SAAS-PLAN.md), and the tests, which start
// from a town of their own (testing/fixtures/) and never from whatever version 1 was last made.
import { Workspace } from './workspace.mjs';
import { syncCandidates } from './candidates.mjs';
import { project } from './sdlaf.mjs';

const LISTS = ['version-fact-tables', 'version-rule-tables'];

// The tables that are the town, as this build's rulebook names them.
export function townTables(ws) {
  return LISTS.flatMap((key) => {
    const row = ws.get('__meta__', key);
    if (!row) throw new Error(`${ws.hubPath}: its __meta__ has no row ${key}, which says which tables are a town's`);
    return JSON.parse(row.JsonValue);
  });
}

// Rows of a town that name a thing or a property the town does not have are no part of it: a competency question about somebody who is not in town, a
// link of theirs to another vocabulary. They go, as they do when an individual leaves town (explainer.removeThings). A town can come to hold such rows by
// a mix (the rules of one version over the facts of another); on 2026-12-14 a version saved from such a mix could not be opened again
// ("CompetencyQuestions.Object: Things has no row Randy"). The stated facts are not dropped here: a fact with nothing to stand on is refused, by name
// (syncCandidates' lostStated). Returns what was dropped, as "<table> <key>".
const CAST = ['Things', 'Properties'], CANDIDATES = ['Statements', 'Firings', 'DisjointChecks'];
export function dropOrphans(ws, tables) {
  const dropped = [];
  for (const name of tables) {
    if (CAST.includes(name) || CANDIDATES.includes(name)) continue;
    const t = ws.table(name), links = t.fields.filter((f) => f.type === 'relationship' && CAST.includes(f.relatedTo));
    if (!links.length) continue;
    const orphans = ws.rows(name).filter((row) => links.some((f) => row[f.name] !== null && row[f.name] !== '' && !ws.get(f.relatedTo, row[f.name])));
    if (!orphans.length) continue;
    ws.removeMany(name, orphans.map((row) => row[t.key]));
    dropped.push(...orphans.map((row) => `${name} ${row[t.key]}`));
  }
  return dropped;
}

// A town laid over the rows of a workspace (ws), in memory: the same as layTown below without the files. The front lays an admin's house into its own
// running rows this way (server.js: an admin's towns run in the site itself, and its files stay the build's). Returns what was laid.
export function layTownInto(ws, town) {
  const tables = townTables(ws);
  const missing = tables.filter((name) => !Array.isArray(town[name]?.data));
  if (missing.length) throw new Error(`The town to lay has no rows for ${missing.join(', ')}: a town is the rows of ${tables.join(', ')}`);
  const rows = { ...ws.data };
  for (const name of tables) {
    const t = ws.table(name);
    rows[name] = town[name].data.map((theirs) => {
      const ours = ws.get(name, theirs[t.key]);
      return Object.fromEntries(t.stored.map((f) => [f, f in theirs ? theirs[f] : ours ? ours[f] : null]));
    });
  }
  ws.replaceAll(rows);
  const dropped = dropOrphans(ws, tables);
  for (const name of tables) for (const row of ws.rows(name)) ws.checkLinks(name, row);
  const candidates = syncCandidates(ws, Math.max(0, ...ws.rows('Statements').map((r) => r.SortOrder)) + 1);
  if (candidates.lostStated?.length) throw new Error(`The town states ${candidates.lostStated.length} fact(s) about a thing or a property it does not have: ${candidates.lostStated.slice(0, 4).join(', ')}`);
  return { tables, individuals: ws.rows('Things').length, statements: ws.rows('Statements').length, candidates, dropped };
}

// town: a rulebook (each table { data: [rows] }), whole or only its town tables. hubPath and sdlafPath: this build's
// two files, written in place. Returns what was laid.
export function layTown({ hubPath, sdlafPath, town }) {
  const ws = new Workspace(hubPath);
  const laid = layTownInto(ws, town);
  ws.writeFile();
  const model = new Workspace(sdlafPath);
  model.replaceAll(project(ws, model));
  model.writeFile();
  return laid;
}
