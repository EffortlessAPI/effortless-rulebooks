#!/usr/bin/env node
// Stops the copy start-copy.mjs started, and removes what it kept.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

if (!process.env.COPY_ID) { console.error('stop-copy.mjs: COPY_ID is not set'); process.exit(1); }
const dir = path.join(os.tmpdir(), `southpark-copyproc-${process.env.COPY_ID}`);
if (fs.existsSync(path.join(dir, 'pid'))) { try { process.kill(Number(fs.readFileSync(path.join(dir, 'pid'), 'utf8'))); } catch (e) { if (e.code !== 'ESRCH') throw e; } }
fs.rmSync(dir, { recursive: true, force: true });
