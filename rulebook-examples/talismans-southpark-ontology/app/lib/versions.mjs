// The versions of the rulebook, kept on this machine.
//
// Version 1 is the rulebook as the repo has it (git's HEAD of the file), so it is the same on
// every machine and is never stored here. Every later version is a Save on this machine, kept
// whole as `v<number>.json` in a folder git ignores. Nothing else describes a version: its
// number and its name are rows of its own __meta__ (rulebook-version, version-name), its time
// is the file's, and its hash is computed from what it says.
//
// A version's hash is the SHA-256 of what the rulebook says: every table's fields and stored
// rows (hub.contentOf), without the rows that only name the version. Two versions that say the
// same thing have the same hash, however they were written.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { parseHub, contentOf } from './hub.mjs';

export const VERSION_KEY = 'rulebook-version';
export const NAME_KEY = 'version-name';
const FILE = /^v([1-9]\d*)\.json$/;

// What a rulebook's text says, as a hash, and what its __meta__ names it.
export function describe(text, where) {
  const doc = JSON.parse(text);
  const meta = doc.__meta__?.data || [];
  const value = (key) => meta.find((r) => r.MetaKey === key)?.StringValue ?? null;
  const number = Number(value(VERSION_KEY));
  if (!Number.isInteger(number) || number < 1) throw new Error(`${where} has no version: its __meta__ needs a rulebook-version row holding a whole number`);
  if (doc.__meta__) doc.__meta__.data = meta.filter((r) => r.MetaKey !== VERSION_KEY && r.MetaKey !== NAME_KEY);
  const hash = crypto.createHash('sha256').update(contentOf(parseHub(JSON.stringify(doc), where))).digest('hex');
  return { number, name: value(NAME_KEY), hash };
}

// dir: where versions 2 and later are kept. original(): the text of version 1.
export function createVersions({ dir, original }) {
  const fileOf = (n) => path.join(dir, `v${n}.json`);
  const stored = () => (fs.existsSync(dir) ? fs.readdirSync(dir).map((f) => FILE.exec(f)).filter(Boolean).map((m) => Number(m[1])).filter((n) => n > 1) : []);

  function read(n) {
    if (n === 1) return original();
    if (!fs.existsSync(fileOf(n))) throw new Error(`There is no version ${n} on this machine; there are ${list().map((v) => v.number).join(', ')}`);
    return fs.readFileSync(fileOf(n), 'utf8');
  }

  function list() {
    const first = describe(original(), 'version 1 (the rulebook as the repo has it)');
    const out = [{ number: 1, name: first.name, hash: first.hash, savedAt: null, isOriginal: true }];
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
    // The number the next Save takes: one more than any version there is, or than the file's own.
    next: (current) => Math.max(1, current, ...stored()) + 1,
    // A Save: the file as written, kept under the number it carries.
    keep(text) {
      const { number } = describe(text, 'the saved rulebook');
      if (number === 1) return;                       // version 1 is the repo's
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(fileOf(number), text, 'utf8');
    },
    // Back to only version 1: every version kept on this machine is deleted.
    forgetAll() {
      for (const n of stored()) fs.rmSync(fileOf(n));
    },
  };
}

// Version 1 as the repo has it: the file at git's HEAD.
export function fromGit(file) {
  return () => {
    try {
      return execFileSync('git', ['show', `HEAD:./${path.basename(file)}`], { cwd: path.dirname(file), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    } catch (e) {
      throw new Error(`Version 1 is ${file} as git's HEAD has it, and git could not give it: ${(e.stderr || e.message).trim().split('\n').pop()}`);
    }
  };
}
