#!/usr/bin/env node
// Deletes one copy's Control Plane workload (app/lib/copies.mjs: TOWN_COPY_STOP). A copy that has gone already is stopped: that is what was asked for.
import { settings, copyId, nameOf, call } from './lib.mjs';

const s = settings(), name = nameOf(copyId());
try { await call(s, 'DELETE', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`); } catch (e) { console.error(e.message); process.exit(1); }
