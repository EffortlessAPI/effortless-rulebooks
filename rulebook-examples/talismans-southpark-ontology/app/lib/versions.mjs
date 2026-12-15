// The versions of the rulebook.
//
// Version 1 is the rulebook file, what the platform builds: the file as the app finds it, as a
// repository commits it or a release carries it. Every later version is a Save in the app, kept in
// the app's own database (the rulebook's RulebookVersions table, one row per version) and never in a
// file (owner, 2026-11-29: "THE PLATFORM and THE RUNNING APP are two VERY DIFFERENT things ... v2, v3,
// v4 are EPHEMERAL at the project level ... the published versions should persist because they exist
// in the database itself"). A database the build loads again from the rulebook file has only version
// 1; a published stage's database keeps its own. Only Make v1 writes a version into the files.
//
// A version's hash is the SHA-256 of what the rulebook says: every table's fields and stored rows
// (hub.contentOf), without the rows that only name the version. Two versions that say the same
// thing have the same hash, however they were written. And a version's number is the name of its
// hash (owner, 2026-11-28): a hash not seen before is the next number, and rows that say again what
// a version says ARE that version, with its number and its name.
//
// The rows are read from the table's view and written to its base table, both found in the database
// by name (as the Postgres engine finds every table), with plain SQL.
import crypto from 'node:crypto';
import { contentOf, storedRows } from './hub.mjs';
import { openTable } from './dbtable.mjs';

export const VERSION_KEY = 'rulebook-version';
export const NAME_KEY = 'version-name';
const TABLE = 'RulebookVersions';
// (Town: the versions here are the site's own one town's, the rows with no Town. A person's town's versions are lib/people.mjs's.)
const FIELDS = ['RulebookVersionId', 'Number', 'VersionName', 'Hash', 'SavedAt', 'BaseNumber', 'Engine', 'Town', 'SetAsideAt', 'RowsJson'];

// The hash of what a rulebook says. hub: the parsed file (its tables); rows: the stored rows by
// table, the file's own or rows not written yet (a Save asks what it is about to keep).
export function contentHash(hub, rows = storedRows(hub)) {
  const named = (r) => r.MetaKey === VERSION_KEY || r.MetaKey === NAME_KEY;
  const said = rows.__meta__ ? { ...rows, __meta__: rows.__meta__.filter((r) => !named(r)) } : rows;
  return crypto.createHash('sha256').update(contentOf(hub, said)).digest('hex');
}

// The versions after 1, in the database at databaseUrl.
export function createVersions({ databaseUrl }) {
  const { pool, mapping } = openTable({ databaseUrl, table: TABLE, fields: FIELDS });

  // The versions that are versions (not set aside by Make v1), by number.
  async function list() {
    const { view, col } = await mapping();
    const r = await pool.query(`SELECT ${col.RulebookVersionId} AS id, ${col.Number} AS number, ${col.VersionName} AS name, ${col.Hash} AS hash, ${col.SavedAt} AS saved_at, ${col.BaseNumber} AS base, ${col.Engine} AS engine
      FROM ${view} WHERE ${col.SetAsideAt} IS NULL AND ${col.Town} IS NULL ORDER BY ${col.Number}`);
    return r.rows.map((row) => ({ id: row.id, number: Number(row.number), name: row.name || null, hash: row.hash,
      savedAt: row.saved_at ? new Date(row.saved_at).toISOString() : null, baseNumber: row.base === null ? null : Number(row.base), engine: row.engine || null }));
  }

  return {
    list,
    // A version's stored rows, by table.
    async read(number) {
      const { view, col } = await mapping();
      const r = await pool.query(`SELECT ${col.RowsJson} AS rows FROM ${view} WHERE ${col.Number} = $1 AND ${col.SetAsideAt} IS NULL AND ${col.Town} IS NULL`, [number]);
      if (r.rows.length !== 1) throw new Error(`There is no version ${number} in this app's database; there are ${[1, ...(await list()).map((v) => v.number)].join(', ')}`);
      return JSON.parse(r.rows[0].rows);
    },
    // The number a new version takes: one more than any version there is, or than the one the rows are at.
    async next(current) { return Math.max(1, current, ...(await list()).map((v) => v.number)) + 1; },
    // A Save: the rows as a version of their own. A number already kept is refused.
    // engine: the engine the town was computed by when it was saved (what it runs on when it is opened again).
    async record({ number, name, hash, baseNumber, engine = null, rows }) {
      if (!Number.isInteger(number) || number < 2) throw new Error(`A version kept in the database is 2 or more, not ${number}: version 1 is the rulebook file`);
      const { base, col } = await mapping();
      if ((await list()).some((v) => v.number === number)) throw new Error(`Version ${number} is already kept in this app's database`);
      await pool.query(`INSERT INTO ${base} (${['RulebookVersionId', 'Number', 'VersionName', 'Hash', 'SavedAt', 'BaseNumber', 'Engine', 'RowsJson'].map((f) => col[f]).join(', ')})
        VALUES ($1, $2, $3, $4, now(), $5, $6, $7)`, [crypto.randomUUID(), number, name || null, hash, baseNumber, engine, JSON.stringify(rows)]);
    },
    // Back to only version 1: every version is deleted (those set aside by Make v1 stay set aside).
    async forgetAll() {
      const { base, col } = await mapping();
      await pool.query(`DELETE FROM ${base} WHERE ${col.SetAsideAt} IS NULL AND ${col.Town} IS NULL`);
    },
    // Make v1: the versions kept until now are set aside, not deleted.
    async setAside() {
      const { base, col } = await mapping();
      await pool.query(`UPDATE ${base} SET ${col.SetAsideAt} = now() WHERE ${col.SetAsideAt} IS NULL AND ${col.Town} IS NULL`);
    },
  };
}
