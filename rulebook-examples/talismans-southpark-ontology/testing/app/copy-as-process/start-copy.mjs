#!/usr/bin/env node
// For the tests of the front (houses-open.test.mjs): a copy of the site as a process on this machine, where the real thing is a container
// (town-copy/start-copy.sh). It is the same app, run as a town on COPY_PORT, on the committed build's files and a database of its own made the way
// every test app's is. What it is told is what the container is told: COPY_ID, COPY_PORT, RUN_AS, TOWN_TOKEN, TOWN_TICKET, TOWN_FRONT_ORIGIN.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { committed, committedHub, freshDatabase, PROJECT } from '../../her-app/lib.mjs';

for (const name of ['COPY_ID', 'COPY_PORT', 'RUN_AS', 'TOWN_TOKEN', 'TOWN_TICKET', 'TOWN_FRONT_ORIGIN']) if (!process.env[name]) { console.error(`start-copy.mjs: ${name} is not set`); process.exit(1); }
const { COPY_ID: id, COPY_PORT: port } = process.env;
const dir = path.join(os.tmpdir(), `southpark-copyproc-${id}`), MODEL = 'talismans-southpark-sdlaf-rulebook.json';
fs.mkdirSync(dir, { recursive: true });
const hub = path.join(dir, path.basename(committedHub()));
fs.copyFileSync(committedHub(), hub);
fs.copyFileSync(committed(`talismans-southpark-sdlaf/effortless-rulebook/${MODEL}`), path.join(dir, MODEL));
const log = fs.openSync(path.join(dir, 'copy.log'), 'a');
// The copy outlives this process, so its database is kept here and dropped by stop-copy.mjs (the name is written beside the pid).
const db = `erb_talismans_southpark_ontology_test_copy_${port}`;
fs.writeFileSync(path.join(dir, 'db'), db);
const child = spawn('node', ['server.js'], { cwd: path.join(PROJECT, 'app'), detached: true, stdio: ['ignore', log, log],
  env: { ...process.env, PORT: port, RULEBOOK_PATH: hub, DATABASE_URL: freshDatabase(db, { keep: true }), SDLAF_EDITOR_PG_PORT: '1', SDLAF_EDITOR_API_PORT: '1',
    SDLAF_DATABASE_URL: 'postgresql://postgres@localhost:5432/erb_talismans_southpark_sdlaf_never', TOWN_COPY_START: '', TOWN_COPY_STOP: '' } });
fs.writeFileSync(path.join(dir, 'pid'), String(child.pid));
child.unref();
console.log(`http://localhost:${port}`);
process.exit(0);
