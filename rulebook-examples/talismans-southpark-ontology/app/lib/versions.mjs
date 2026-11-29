// The versions of the rulebook, kept on this machine.
//
// Version 1 is the rulebook as the repo has it (git's HEAD of the file), so it is the same on
// every machine, unless the owner made another version the first (makeFirst): that one is kept as
// `v1.json` and is then the version Reset goes back to. Every later version is a Save on this machine, kept
// whole as `v<number>.json` in a folder git ignores. Nothing else describes a version: its
// number and its name are rows of its own __meta__ (rulebook-version, version-name), its time
// is the file's, and its hash is computed from what it says.
//
// A version's hash is the SHA-256 of what the rulebook says: every table's fields and stored
// rows (hub.contentOf), without the rows that only name the version. Two versions that say the
// same thing have the same hash, however they were written.
//
// And a version's number is the name of its hash (owner, 2026-11-28, after the widget on
// effortlessapi.com's How it works): a hash not seen before is the next number, and a rulebook
// that says again what a version says IS that version, with its number and its name. So a
// version's file is written once and never changes.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { parseHub, contentOf, storedRows } from './hub.mjs';

export const VERSION_KEY = 'rulebook-version';
export const NAME_KEY = 'version-name';
const FILE = /^v([1-9]\d*)\.json$/;

// The hash of what a rulebook says. hub: the parsed file (its tables); rows: the stored rows by
// table, the file's own or rows not written yet (a Save asks what it is about to write).
export function contentHash(hub, rows = storedRows(hub)) {
  const named = (r) => r.MetaKey === VERSION_KEY || r.MetaKey === NAME_KEY;
  const said = rows.__meta__ ? { ...rows, __meta__: rows.__meta__.filter((r) => !named(r)) } : rows;
  return crypto.createHash('sha256').update(contentOf(hub, said)).digest('hex');
}

// What a rulebook's text says, as a hash, and what its __meta__ names it.
export function describe(text, where) {
  const hub = parseHub(text, where);
  const meta = hub.doc.__meta__?.data || [];
  const value = (key) => meta.find((r) => r.MetaKey === key)?.StringValue ?? null;
  const number = Number(value(VERSION_KEY));
  if (!Number.isInteger(number) || number < 1) throw new Error(`${where} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
  return { number, name: value(NAME_KEY), hash: contentHash(hub) };
}

// dir: where versions 2 and later are kept. original(): the text of version 1.
export function createVersions({ dir, original }) {
  const fileOf = (n) => path.join(dir, `v${n}.json`);
  const stored = () => (fs.existsSync(dir) ? fs.readdirSync(dir).map((f) => FILE.exec(f)).filter(Boolean).map((m) => Number(m[1])).filter((n) => n > 1) : []);

  function read(n) {
    if (n === 1) return fs.existsSync(fileOf(1)) ? fs.readFileSync(fileOf(1), 'utf8') : original();
    if (!fs.existsSync(fileOf(n))) throw new Error(`There is no version ${n} on this machine; there are ${list().map((v) => v.number).join(', ')}`);
    return fs.readFileSync(fileOf(n), 'utf8');
  }

  function list() {
    const first = describe(read(1), 'version 1');
    const out = [{ number: 1, name: first.name, hash: first.hash, savedAt: fs.existsSync(fileOf(1)) ? fs.statSync(fileOf(1)).mtime.toISOString() : null, isOriginal: !fs.existsSync(fileOf(1)) }];
    for (const n of stored().sort((a, b) => a - b)) {
      const v = describe(fs.readFileSync(fileOf(n), 'utf8'), fileOf(n));
      if (v.number !== n) throw new Error(`${fileOf(n)} says it is version ${v.number}`);
      out.push({ number: n, name: v.name, hash: v.hash, savedAt: fs.statSync(fileOf(n)).mtime.toISOString(), isOriginal: false });
    }
    return out;
  }

  return {
    list,
    read,
    // The version that says what this hash says, if there is one.
    find: (hash) => list().find((v) => v.hash === hash) ?? null,
    // The number a Save of rows with this hash takes: the version's that says the same, else one
    // more than any version there is, or than the file's own.
    numberFor(hash, current) { return this.find(hash)?.number ?? Math.max(1, current, ...stored()) + 1; },
    next: (current) => Math.max(1, current, ...stored()) + 1,
    // A Save: the file as written, kept under the number it carries. A version kept already is
    // not written again (it says the same; its name is the one it was first saved under).
    keep(text) {
      const v = describe(text, 'the saved rulebook');
      if (v.number === 1) return;                     // version 1 is the repo's
      if (fs.existsSync(fileOf(v.number))) {
        const kept = describe(fs.readFileSync(fileOf(v.number), 'utf8'), fileOf(v.number));
        if (kept.hash === v.hash) return;
        throw new Error(`${fileOf(v.number)} is version ${v.number} and says something else than the rulebook just saved as version ${v.number}`);
      }
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(fileOf(v.number), text, 'utf8');
    },
    // Makes a rulebook (text: already numbered 1) the first version. The versions kept until now,
    // the earlier first one included, are moved to a folder of their own, so nothing is lost and
    // they can be put back by moving the files.
    makeFirst(text) {
      if (describe(text, 'the new version 1').number !== 1) throw new Error('The new version 1 must carry the number 1');
      fs.mkdirSync(dir, { recursive: true });
      const old = [...stored(), ...(fs.existsSync(fileOf(1)) ? [1] : [])];
      if (old.length) {
        const archive = path.join(dir, `archive-${new Date().toISOString().replace(/[:.]/g, '-')}`);
        fs.mkdirSync(archive, { recursive: true });
        for (const n of old) fs.renameSync(fileOf(n), path.join(archive, `v${n}.json`));
      }
      fs.writeFileSync(fileOf(1), text, 'utf8');
    },
    // Back to only version 1: every version kept on this machine is deleted.
    forgetAll() {
      for (const n of stored()) fs.rmSync(fileOf(n));
    },
  };
}

// Version 1 as the repo has it: the file at git's HEAD. A published stage has no repository (the
// release is a copy of the files), so there version 1 is the file as it was released: read when
// the app starts, before any Save can change it, and held here.
export function fromGit(file) {
  const show = () => execFileSync('git', ['show', `HEAD:./${path.basename(file)}`], { cwd: path.dirname(file), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'], timeout: 10000 });
  let released = null;
  try { show(); } catch { released = fs.readFileSync(file, 'utf8'); }
  return () => {
    if (released !== null) return released;
    try {
      return show();
    } catch (e) {
      throw new Error(`Version 1 is ${file} as git's HEAD has it, and git could not give it: ${(e.stderr || e.message).trim().split('\n').pop()}`);
    }
  };
}
