#!/usr/bin/env node
// For the tests of the front: start-copy.mjs, saying on the way the PHASE lines the Control Plane start command says (town-copy/cpln/start-copy.mjs), a
// moment apart, so the front's steps can be watched as they go (app/lib/copies.mjs). The copy itself starts after them, as the real one answers after them.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const PAUSE = Number(process.env.PHASE_PAUSE_MS || 1500);
await wait(PAUSE); console.log('PHASE running');
await wait(PAUSE); console.log('PHASE answering');
await wait(Number(process.env.ADDRESS_PAUSE_MS || 4000));       // the address's wait, while the copy itself starts
process.stdout.write(execFileSync(process.execPath, [path.join(path.dirname(fileURLToPath(import.meta.url)), 'start-copy.mjs')], { env: process.env }));
