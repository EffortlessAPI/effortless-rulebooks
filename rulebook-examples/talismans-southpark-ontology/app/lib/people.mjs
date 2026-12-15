// The people who sign in, their towns, and each town's versions (SAAS-PLAN.md).
//
// Three tables of the rulebook, kept in the front's own database (hub.mjs DATABASE_TABLES): AppUsers (the sign-in seed's people
// table), Towns (a person's towns) and RulebookVersions (a town's versions: Town says which town, Number counts within it). The
// build makes them like any table; here they are found by name (dbtable.mjs), read from their views and written to their base
// tables, with plain SQL.
//
// Every statement is run by `run`, which is the sign-in seed's asSystem: on a published stage the app's connection is held to
// row-level security, and only a statement run that way is let through. Who may see what is decided HERE, in the WHERE of each
// statement and by the callers in server.js (a person's own towns; a template, an admin's town at its newest, is everybody's to read), never by the page.
import crypto from 'node:crypto';
import { openTable } from './dbtable.mjs';

const USERS = ['AppUserId', 'EmailAddress', 'DisplayName', 'AppRole', 'IsActive'];
const TOWNS = ['TownId', 'Label', 'AppUser', 'CreatedAt', 'StartedFrom'];
const VERSIONS = ['RulebookVersionId', 'Number', 'VersionName', 'Hash', 'SavedAt', 'BaseNumber', 'Engine', 'Town', 'IsTemplate', 'SetAsideAt', 'RowsJson'];
const iso = (v) => (v ? new Date(v).toISOString() : null);

export function createPeople({ databaseUrl, run, adminRole }) {
  if (!adminRole) throw new Error('createPeople needs adminRole: the role whose towns are the templates');
  const tables = { u: openTable({ databaseUrl, table: 'AppUsers', fields: USERS }), t: openTable({ databaseUrl, table: 'Towns', fields: TOWNS }), v: openTable({ databaseUrl, table: 'RulebookVersions', fields: VERSIONS }) };
  const names = async () => ({ u: await tables.u.mapping(), t: await tables.t.mapping(), v: await tables.v.mapping() });
  const rows = async (sql, params) => (await run(sql, params)).rows;
  // A version without its rows, as home shows it.
  const house = (r) => ({ key: r.id, town: r.town, number: Number(r.number), name: r.name || null, hash: r.hash, savedAt: iso(r.saved_at), baseNumber: r.base === null ? null : Number(r.base), engine: r.engine || null, isTemplate: r.is_template === true });
  const houseColumns = (v) => `${v.col.RulebookVersionId} AS id, ${v.col.Town} AS town, ${v.col.Number} AS number, ${v.col.VersionName} AS name, ${v.col.Hash} AS hash, ${v.col.SavedAt} AS saved_at, ${v.col.BaseNumber} AS base, ${v.col.Engine} AS engine, ${v.col.IsTemplate} AS is_template`;

  return {
    // Anyone with an email may have a town (owner, 2026-12-14): an address not seen before becomes a person, a member. Returns the person's key.
    async join({ email, name, role }) {
      const address = String(email ?? '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) throw new Error('That is not an email address');
      const { u } = await names();
      const found = await rows(`SELECT ${u.col.AppUserId} AS id FROM ${u.view} WHERE lower(${u.col.EmailAddress}) = $1`, [address]);
      if (found.length) return { id: found[0].id, created: false };
      const shown = String(name ?? '').trim() || address.split('@')[0];
      await run(`INSERT INTO ${u.base} (${USERS.map((f) => u.col[f]).join(', ')}) VALUES ($1, $1, $2, $3, true)`, [address, shown, role]);
      return { id: address, created: true };
    },
    async townsOf(person) {
      const { t } = await names();
      return (await rows(`SELECT ${t.col.TownId} AS id, ${t.col.Label} AS label, ${t.col.CreatedAt} AS created_at, ${t.col.StartedFrom} AS started_from FROM ${t.view} WHERE ${t.col.AppUser} = $1 ORDER BY ${t.col.CreatedAt}, ${t.col.TownId}`, [person]))
        .map((r) => ({ id: r.id, label: r.label, createdAt: iso(r.created_at), startedFrom: r.started_from || null }));
    },
    async createTown({ person, label, startedFrom }) {
      const { t } = await names(), id = crypto.randomUUID();
      await run(`INSERT INTO ${t.base} (${TOWNS.map((f) => t.col[f]).join(', ')}) VALUES ($1, $2, $3, now(), $4)`, [id, label, person, startedFrom ?? null]);
      return id;
    },
    async renameTown({ person, town, label }) {
      const { t } = await names();
      const r = await run(`UPDATE ${t.base} SET ${t.col.Label} = $3 WHERE ${t.col.TownId} = $1 AND ${t.col.AppUser} = $2`, [town, person, label]);
      if (r.rowCount !== 1) throw new Error('That is not one of your towns');
    },
    // A town of the person's own goes, with every version of it (owner, 2026-12-15: "It should be easy to delete towns"; the page asks first).
    async deleteTown({ person, town }) {
      const { t, v } = await names();
      const mine = await rows(`SELECT 1 FROM ${t.view} WHERE ${t.col.TownId} = $1 AND ${t.col.AppUser} = $2`, [town, person]);
      if (!mine.length) throw new Error('That is not one of your towns');
      await run(`DELETE FROM ${v.base} WHERE ${v.col.Town} = $1`, [town]);
      await run(`DELETE FROM ${t.base} WHERE ${t.col.TownId} = $1 AND ${t.col.AppUser} = $2`, [town, person]);
    },
    // One house of the person's own goes (owner, 2026-12-15: "The versions are the things that should also be deletable, and then when the last version is
    // deleted, then the town should be deleted too"). Returns the town and whether it went with it.
    async deleteHouse({ person, key }) {
      const { t, v } = await names();
      const found = await rows(`SELECT ${v.col.Town} AS town, ${v.col.Number} AS number FROM ${v.view} WHERE ${v.col.RulebookVersionId} = $1 AND ${v.col.Town} IN (SELECT ${t.col.TownId} FROM ${t.view} WHERE ${t.col.AppUser} = $2)`, [key, person]);
      if (!found.length) throw new Error('That is not one of your houses');
      const { town, number } = found[0];
      await run(`DELETE FROM ${v.base} WHERE ${v.col.RulebookVersionId} = $1`, [key]);
      const left = await rows(`SELECT 1 FROM ${v.view} WHERE ${v.col.Town} = $1 AND ${v.col.SetAsideAt} IS NULL LIMIT 1`, [town]);
      if (!left.length) await this.deleteTown({ person, town });
      return { town, number: Number(number), townDeleted: !left.length };
    },
    // The engine a house of the person's own is opened on (owner, 2026-12-15: "Switching the runtime environment for a version should be saved with that
    // version"): its Engine, the one a Save records.
    async setEngine({ person, key, engine }) {
      const { t, v } = await names();
      const r = await run(`UPDATE ${v.base} SET ${v.col.Engine} = $3 WHERE ${v.col.RulebookVersionId} = $1 AND ${v.col.Town} IN (SELECT ${t.col.TownId} FROM ${t.view} WHERE ${t.col.AppUser} = $2)`, [key, person, engine]);
      if (r.rowCount !== 1) throw new Error('That is not one of your houses');
    },
    // Every version of a person's towns, oldest first within each town.
    async housesOf(person) {
      const { t, v } = await names();
      return (await rows(`SELECT ${houseColumns(v)} FROM ${v.view} WHERE ${v.col.SetAsideAt} IS NULL AND ${v.col.Town} IN (SELECT ${t.col.TownId} FROM ${t.view} WHERE ${t.col.AppUser} = $1) ORDER BY ${v.col.Number}`, [person])).map(house);
    },
    // The versions offered to everybody to start a town from: every town of an admin, at its newest version (owner, 2026-12-15: "that user's towns could
    // potentially serve as the templates ... the most recent version of the dev admin users"), with the town's name and whose it is. Oldest town first.
    async templates() {
      const { u, t, v } = await names();
      return (await rows(`SELECT DISTINCT ON (${v.col.Town}) ${houseColumns(v)}, tw.${t.col.Label} AS town_label, tw.${t.col.CreatedAt} AS town_made, us.${u.col.DisplayName} AS by
        FROM ${v.view} JOIN ${t.view} tw ON tw.${t.col.TownId} = ${v.view}.${v.col.Town} JOIN ${u.view} us ON us.${u.col.AppUserId} = tw.${t.col.AppUser}
        WHERE ${v.view}.${v.col.SetAsideAt} IS NULL AND us.${u.col.AppRole} = $1
        ORDER BY ${v.col.Town}, ${v.view}.${v.col.Number} DESC`, [adminRole]))
        .sort((a, b) => new Date(a.town_made) - new Date(b.town_made) || String(a.town).localeCompare(String(b.town)))
        .map((r) => ({ ...house(r), townLabel: r.town_label, by: r.by }));
    },
    // One version and whose it is; null when there is none.
    async house(key) {
      const { t, v } = await names();
      const found = await rows(`SELECT ${houseColumns(v)}, (SELECT ${t.col.AppUser} FROM ${t.view} WHERE ${t.col.TownId} = ${v.view}.${v.col.Town}) AS owner FROM ${v.view} WHERE ${v.col.RulebookVersionId} = $1 AND ${v.col.SetAsideAt} IS NULL AND ${v.col.Town} IS NOT NULL`, [key]);
      return found.length ? { ...house(found[0]), owner: found[0].owner } : null;
    },
    async rowsOf(key) {
      const { v } = await names();
      const found = await rows(`SELECT ${v.col.RowsJson} AS rows FROM ${v.view} WHERE ${v.col.RulebookVersionId} = $1`, [key]);
      if (found.length !== 1) throw new Error('There is no such version');
      return JSON.parse(found[0].rows);
    },
    // A version kept in a town: the next number there. Rows that say what a version of that town says already are that version.
    async record({ town, name, hash, baseNumber, engine, rows: kept }) {
      const { v } = await names();
      const same = await rows(`SELECT ${houseColumns(v)} FROM ${v.view} WHERE ${v.col.Town} = $1 AND ${v.col.Hash} = $2 AND ${v.col.SetAsideAt} IS NULL`, [town, hash]);
      if (same.length) return { ...house(same[0]), kept: false };
      const id = crypto.randomUUID();
      const made = await rows(`INSERT INTO ${v.base} (${['RulebookVersionId', 'Number', 'VersionName', 'Hash', 'SavedAt', 'BaseNumber', 'Engine', 'Town', 'IsTemplate', 'RowsJson'].map((f) => v.col[f]).join(', ')})
        VALUES ($1, (SELECT coalesce(max(${v.col.Number}), 0) + 1 FROM ${v.base} WHERE ${v.col.Town} = $2), $3, $4, now(), $5, $6, $2, false, $7) RETURNING ${v.col.Number} AS number`,
      [id, town, name || null, hash, baseNumber ?? null, engine ?? null, JSON.stringify(kept)]);
      return { key: id, town, number: Number(made[0].number), name: name || null, hash, baseNumber: baseNumber ?? null, engine: engine ?? null, isTemplate: false, kept: true };
    },
  };
}
