// The edits made to the rows since they were last a saved version (the rulebook's RulebookEdits table, in the
// app's own database beside the versions), so that Undo and Redo take them back and forward change by change.
//
// One change is one write by the reader (a row removed, a triple stated, a file taken in): it may touch many rows
// (a new fact brings its candidate rows), and is taken back or forward as one. Each changed row is one row of the
// table: the row as it was and as it became (blank where the change added or removed it), and where it stands among
// its table's rows. The rows themselves are in the running app (they ARE the unsaved changes); this is their
// record. It belongs to one baseline (workspace.baseline): a Save, a Discard, a Switch, a file taken in and a
// database loaded again each make the rows a new one, and the record of the old is no use.
import crypto from 'node:crypto';
import { openTable } from './dbtable.mjs';

const TABLE = 'RulebookEdits';
const FIELDS = ['RulebookEditId', 'Baseline', 'ChangeNumber', 'StepInChange', 'TableName', 'RowKey', 'BeforeJson', 'AfterJson', 'RowIndex', 'IsUndone', 'EditedAt'];

export function createEdits({ databaseUrl }) {
  const { pool, mapping } = openTable({ databaseUrl, table: TABLE, fields: FIELDS });
  const parse = (text) => (text === null || text === undefined ? null : JSON.parse(text));
  const entryOf = (row) => ({ table: row.tbl, key: row.k, before: parse(row.b), after: parse(row.a), index: row.ix === null ? null : Number(row.ix) });

  // The changes of this baseline, each with its entries in order: [{ number, undone, entries }], oldest first.
  async function changes(baseline) {
    const { view, col } = await mapping();
    const r = await pool.query(`SELECT ${col.ChangeNumber} AS number, ${col.IsUndone} AS undone, ${col.TableName} AS tbl, ${col.RowKey} AS k,
        ${col.BeforeJson} AS b, ${col.AfterJson} AS a, ${col.RowIndex} AS ix
      FROM ${view} WHERE ${col.Baseline} = $1 ORDER BY ${col.ChangeNumber}, ${col.StepInChange}`, [baseline]);
    const out = [];
    for (const row of r.rows) {
      const number = Number(row.number);
      if (!out.length || out[out.length - 1].number !== number) out.push({ number, undone: row.undone === true, entries: [] });
      out[out.length - 1].entries.push(entryOf(row));
    }
    return out;
  }

  return {
    // The change Undo would take back (the latest that is not taken back) and the one Redo would do again (the
    // earliest that is), with how many there are of each.
    async state(baseline) {
      const all = await changes(baseline);
      const done = all.filter((c) => !c.undone), undone = all.filter((c) => c.undone);
      return { undo: done.length ? done[done.length - 1] : null, redo: undone.length ? undone[0] : null, undoCount: done.length, redoCount: undone.length };
    },
    // A change was made: it is recorded, and every change that was taken back is dropped (it can no longer be done again).
    async record(baseline, entries) {
      const { base, view, col } = await mapping();
      await pool.query(`DELETE FROM ${base} WHERE ${col.Baseline} IS DISTINCT FROM $1 OR ${col.IsUndone} = true`, [baseline]);
      const top = await pool.query(`SELECT COALESCE(MAX(${col.ChangeNumber}), 0) AS top FROM ${view}`);
      const number = Number(top.rows[0].top) + 1;
      await pool.query(`INSERT INTO ${base} (${FIELDS.map((f) => col[f]).join(', ')})
        SELECT * FROM unnest($1::text[], $2::text[], $3::int[], $4::int[], $5::text[], $6::text[], $7::text[], $8::text[], $9::int[], $10::boolean[], $11::timestamptz[])`,
      [entries.map(() => crypto.randomUUID()), entries.map(() => baseline), entries.map(() => number), entries.map((_, i) => i),
        entries.map((e) => e.table), entries.map((e) => e.key), entries.map((e) => (e.before === null ? null : JSON.stringify(e.before))),
        entries.map((e) => (e.after === null ? null : JSON.stringify(e.after))), entries.map((e) => e.index),
        entries.map(() => false), entries.map(() => new Date().toISOString())]);
      return number;
    },
    // A change taken back (undone: true) or done again (false).
    async mark(baseline, number, undone) {
      const { base, col } = await mapping();
      await pool.query(`UPDATE ${base} SET ${col.IsUndone} = $3 WHERE ${col.Baseline} = $1 AND ${col.ChangeNumber} = $2`, [baseline, number, undone]);
    },
    // The record starts over: the rows are a saved version again.
    async clear() {
      const { base } = await mapping();
      await pool.query(`DELETE FROM ${base}`);
    },
  };
}
