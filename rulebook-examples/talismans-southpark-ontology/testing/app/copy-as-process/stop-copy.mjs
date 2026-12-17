#!/usr/bin/env node
// Stops the copy start-copy.mjs started, and removes what it kept.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

if (!process.env.COPY_ID) { console.error('stop-copy.mjs: COPY_ID is not set'); process.exit(1); }
const dir = path.join(os.tmpdir(), `southpark-copyproc-${process.env.COPY_ID}`);
if (fs.existsSync(path.join(dir, 'pid'))) { try { process.kill(Number(fs.readFileSync(path.join(dir, 'pid'), 'utf8'))); } catch (e) { if (e.code !== 'ESRCH') throw e; } }
// and its database (start-copy.mjs wrote its name), once the copy is gone
if (fs.existsSync(path.join(dir, 'db'))) {
  const db = fs.readFileSync(path.join(dir, 'db'), 'utf8').trim();
  execFileSync('psql', ['-d', 'postgres', '-qAt', '-c', `DROP DATABASE IF EXISTS ${db} WITH (FORCE)`]);
}
fs.rmSync(dir, { recursive: true, force: true });
