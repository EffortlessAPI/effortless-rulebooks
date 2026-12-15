// The app's connections to a database of its own, each statement run as the app itself.
//
// A database whose rulebook has the platform's sign-in seed holds every table to row-level security: on a published stage a connection that says
// nothing sees no rows and may write none. The seed's answer for the app's own bookkeeping (the engine's mirror of the rows, the versions, the record of
// changes) is `BEGIN; SELECT auth.as_system(); ...`. This pool does exactly that for every statement, when the database has that function, and runs the
// statement as it is when it has not (a rulebook with no sign-in: the town model's own database). Which of the two a database is, is asked of the
// database, once, and again after a statement fails (on this machine a database is rebuilt under a running app).
import pg from 'pg';

export function openPool(options) {
  const pool = new pg.Pool(options);
  pool.on('error', () => {});          // a dropped idle connection is reported by the next query, not by crashing
  let held = null;
  const isHeld = async (client) => {
    if (held === null) held = (await client.query("SELECT to_regprocedure('auth.as_system()') IS NOT NULL AS yes")).rows[0].yes;
    return held;
  };
  return {
    async query(sql, params) {
      const client = await pool.connect();
      let began = false;
      try {
        if (!(await isHeld(client))) return await client.query(sql, params);
        await client.query('BEGIN'); began = true;
        await client.query('SELECT auth.as_system()');
        const result = await client.query(sql, params);
        await client.query('COMMIT');
        return result;
      } catch (e) {
        held = null;
        if (began) { try { await client.query('ROLLBACK'); } catch { /* the connection is gone */ } }
        throw e;
      } finally { client.release(); }
    },
    // A connection for several statements in one transaction: the caller's BEGIN is followed by the same auth.as_system().
    async connect() {
      const client = await pool.connect();
      let system;
      try { system = await isHeld(client); } catch (e) { client.release(); throw e; }
      return {
        async query(sql, params) {
          const result = await client.query(sql, params);
          if (system && /^\s*BEGIN\b/i.test(sql)) await client.query('SELECT auth.as_system()');
          return result;
        },
        release: () => client.release(),
      };
    },
    end: () => pool.end(),
  };
}
