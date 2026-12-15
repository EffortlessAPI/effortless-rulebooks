// The copies of the site that the front starts, one for each house a person opens (SAAS-PLAN.md).
//
// A copy is the same build of the site, run as a town (RUN_AS=town): thrown away when it is closed, or after it has not been
// looked at for a while. This module is the front's side of that and nothing more: it makes the three things only this copy and
// the front know (a token for the front's own calls, a ticket for the one browser, the front's address), has the copy STARTED and
// STOPPED by two commands it is given, hands the copy its town, pulls what is saved in it, and closes the copies nobody looks at.
//
// Where a copy runs is not decided here. TOWN_COPY_START and TOWN_COPY_STOP name two programs:
//   start: run with COPY_ID, COPY_PORT, RUN_AS, TOWN_TOKEN, TOWN_TICKET and TOWN_FRONT_ORIGIN in its environment (never on its
//          command line: a token there is read by anybody on the machine). It starts the copy and prints the address the copy
//          answers at as its last line (http://localhost:<COPY_PORT> for a container on this machine).
//   stop:  run with COPY_ID in its environment. It stops the copy and whatever it kept.
// town-copy/start-copy.sh and stop-copy.sh are the two for Docker on this machine; a published site names two that start and
// delete a Control Plane workload. The tests name two that run the app as a process.
import crypto from 'node:crypto';
import net from 'node:net';
import { spawn } from 'node:child_process';

// A copy that has not answered by then did not start: two minutes on this machine; a workload elsewhere pulls its image first (TOWN_COPY_START_LIMIT_MS).
const START_LIMIT_MS = Number(process.env.TOWN_COPY_START_LIMIT_MS || 120000);
const CALL_LIMIT_MS = 60000;           // one call to a copy

function run(command, env, limitMs) {
  return new Promise((resolve, reject) => {
    // A command that is a script of this app's own language is run by this app's own node: a release does not always keep a file's executable bit.
    const child = /\.m?js$/.test(command) ? spawn(process.execPath, [command], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] })
      : spawn(command, [], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`${command} did not finish in ${limitMs / 1000} s`)); }, limitMs);
    child.on('error', (e) => { clearTimeout(timer); reject(new Error(`${command} could not be run: ${e.message}`)); });
    child.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve(out) : reject(new Error(`${command} ended with ${code}: ${(err || out).trim().split('\n').slice(-4).join(' | ')}`)); });
  });
}
const portIsFree = (port) => new Promise((resolve) => {
  const probe = net.createServer();
  probe.once('error', () => resolve(false));
  probe.once('listening', () => probe.close(() => resolve(true)));
  probe.listen(port, '127.0.0.1');
});

// start, stop: the two commands. ports: [first, last] this machine may give a copy. idleMs: how long a copy nobody looks at is kept.
// onClose(copy, saved): called with what was saved in a copy and not pulled yet, before it is stopped for being idle.
export function createCopies({ start, stop, ports = [43700, 43799], idleMs = 10 * 60 * 1000, onClose = async () => {} }) {
  if (!start || !stop) throw new Error('Copies need the two commands that start and stop one: TOWN_COPY_START and TOWN_COPY_STOP');
  const copies = new Map();          // id -> { id, url, token, ticket, front, opened, seen, pulled, of }
  let starting = Promise.resolve();  // one copy is started at a time: two starts would pick the same port

  async function call(copy, method, path, body) {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), CALL_LIMIT_MS);
    try {
      const res = await fetch(copy.url + path, { method, signal: controller.signal, headers: { 'content-type': 'application/json', 'X-Town-Token': copy.token }, body: body ? JSON.stringify(body) : undefined });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `${method} ${path} answered ${res.status}`);
      return json;
    } finally { clearTimeout(timer); }
  }
  async function freePort() {
    const taken = new Set([...copies.values()].map((c) => c.port));
    for (let p = ports[0]; p <= ports[1]; p++) if (!taken.has(p) && await portIsFree(p)) return p;
    throw new Error(`Every port a copy may have (${ports[0]} to ${ports[1]}) is in use: ${copies.size} copies are open`);
  }
  async function close(id) {
    const copy = copies.get(id);
    if (!copy) return;
    copies.delete(id);
    await run(stop, { COPY_ID: id }, START_LIMIT_MS);
  }
  // What was saved in a copy since the front last pulled: each as { number, name, engine, baseNumber, rulebook }.
  async function pull(id) {
    const copy = copies.get(id);
    if (!copy) throw new Error('That town is not open any more');
    const { saved } = await call(copy, 'GET', `/api/town/saved?after=${copy.pulled}`);
    if (saved.length) copy.pulled = Math.max(...saved.map((v) => v.number));
    return saved;
  }

  // Closes the copies nobody has looked at for idleMs, keeping first what was saved in them.
  const reaper = setInterval(async () => {
    for (const copy of [...copies.values()]) {
      if (Date.now() - copy.seen < idleMs) continue;
      try { await onClose(copy, await pull(copy.id)); } catch (e) { console.error(`copy ${copy.id}: ${e.message}`); }
      await close(copy.id).catch((e) => console.error(`copy ${copy.id}: ${e.message}`));
    }
  }, Math.min(30000, Math.max(1000, idleMs / 4)));
  reaper.unref();

  return {
    list: () => [...copies.values()].map((c) => ({ id: c.id, of: c.of, opened: c.opened, seen: c.seen })),
    get: (id) => copies.get(id) ?? null,
    // Starts a copy and hands it its town. town: a rulebook; changes: another to lay over it as unsaved changes (a mix); engine: the
    // engine it runs on; front: the address of the page that will show it; of: what the front wants to remember about it.
    open({ town, changes = null, engine = null, front, of = null }) {
      const opening = starting.catch(() => {}).then(async () => {
        const id = crypto.randomBytes(6).toString('hex'), port = await freePort();
        const copy = { id, port, token: crypto.randomBytes(24).toString('hex'), ticket: crypto.randomBytes(24).toString('hex'), front, opened: Date.now(), seen: Date.now(), pulled: 1, of };
        const out = await run(start, { COPY_ID: id, COPY_PORT: String(port), RUN_AS: 'town', TOWN_TOKEN: copy.token, TOWN_TICKET: copy.ticket, TOWN_FRONT_ORIGIN: front }, START_LIMIT_MS);
        copy.url = out.trim().split('\n').pop().trim().replace(/\/$/, '');
        if (!/^https?:\/\//.test(copy.url)) { await run(stop, { COPY_ID: id }, START_LIMIT_MS).catch(() => {}); throw new Error(`${start} did not say where the copy answers (its last line was ${JSON.stringify(copy.url)})`); }
        copies.set(id, copy);
        try {
          const began = Date.now();
          for (;;) {
            const up = await fetch(`${copy.url}/api/health`).then((r) => r.ok, () => false);
            if (up) break;
            if (Date.now() - began > START_LIMIT_MS) throw new Error(`The copy at ${copy.url} did not answer within ${START_LIMIT_MS / 1000} s`);
            await new Promise((r) => setTimeout(r, 250));
          }
          await call(copy, 'POST', '/api/town', { town, changes, engine });
        } catch (e) { await close(id).catch(() => {}); throw e; }
        return copy;
      });
      starting = opening;
      return opening;
    },
    touch(id) { const copy = copies.get(id); if (copy) copy.seen = Date.now(); return !!copy; },
    pull,
    close,
    async closeAll() { clearInterval(reaper); await Promise.all([...copies.keys()].map((id) => close(id).catch((e) => console.error(e.message)))); },
  };
}
