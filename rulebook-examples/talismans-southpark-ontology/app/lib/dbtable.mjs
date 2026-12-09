// A table of the rulebook that the app keeps in its own database (hub.mjs DATABASE_TABLES: the versions, the edits).
// The build makes it like any table (a base table and its vw_ view); this finds both by name, as the Postgres engine
// finds every table, and the column each of its fields has. One implementation for every such table.
import pg from 'pg';

const norm = (name) => name.toLowerCase().replace(/_/g, '');

export function openTable({ databaseUrl, table, fields }) {
  const pool = new pg.Pool({ connectionString: databaseUrl, max: 2, connectionTimeoutMillis: 8000 });
  pool.on('error', () => {});   // a dropped idle connection is reported by the next query
  let names = null;             // { base, view, col: { field: column } }

  // The table's base table, view and columns, read from the database. A database built from a
  // rulebook without the table is said, in words that say what to do.
  async function mapping() {
    if (names) return names;
    let result;
    try {
      result = await pool.query("SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = 'public'");
    } catch (e) {
      throw new Error(`The ${table} table is kept in this app's database, and ${databaseUrl} cannot be reached: ${e.message}`);
    }
    const byRelation = {};
    for (const { table_name, column_name } of result.rows) (byRelation[table_name] ||= []).push(column_name);
    const base = Object.keys(byRelation).find((r) => !r.startsWith('vw_') && norm(r) === norm(table));
    const view = Object.keys(byRelation).find((r) => r.startsWith('vw_') && norm(r.slice(3)) === norm(table));
    if (!base || !view) throw new Error(`The database at ${databaseUrl} has no ${table} table, which this app keeps in its database: the rulebook file declares it, so build the project (effortless build) to make it, or load the database again.`);
    const col = Object.fromEntries(fields.map((f) => {
      const c = byRelation[base].find((x) => norm(x) === norm(f));
      if (!c || !byRelation[view].includes(c)) throw new Error(`${base} has no column for ${table}.${f}: the database is from another build; load it again`);
      return [f, c];
    }));
    names = { base, view, col };
    return names;
  }
  return { pool, mapping };
}
