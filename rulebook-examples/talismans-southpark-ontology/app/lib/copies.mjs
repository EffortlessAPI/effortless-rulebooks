// The town engines the front starts: ONE copy of the site for each person who is signed in (SAAS-PLAN.md; owner, 2026-12-15: "the user themselves
// is what the workload is connected to, and it should start up as soon as they log in ... from that point forward that one engine should be online,
// and when a town is opened, it should use that online workload. Then - after 30m of inactivity that should shut down").
//
// A copy is the same build of the site, run as a town (RUN_AS=town). It is the PERSON's: started when they sign in (warm), found again from any browser
// they sign in from (ofPerson), handed one town at a time (lay: the next town replaces the one in it), and closed when nobody has looked at any page of
// the site as that person for a while. This module is the front's side of that and nothing more: it makes the three things only this copy and the front
// know (a token for the front's own calls, a ticket for the person's browsers, the front's address), has the copy STARTED and STOPPED by two commands it
// is given, says how far its start has come (status: the steps the copy itself reports), hands it a town, and pulls what is saved and unsaved in it.
//
// Where a copy runs is not decided here. TOWN_COPY_START and TOWN_COPY_STOP name two programs:
//   start: run with COPY_ID, COPY_PORT, RUN_AS, TOWN_TOKEN, TOWN_TICKET and TOWN_FRONT_ORIGIN in its environment (never on its
//          command line: a token there is read by anybody on the machine). It starts the copy and prints the address the copy
//          answers at as its last line (http://localhost:<COPY_PORT> for a container on this machine), as soon as the address answers at all: while the
//          copy is still getting ready it says so ({ booting: true } from /api/health) and reports its steps (GET /api/town/boot).
//   stop:  run with COPY_ID in its environment. It stops the copy and whatever it kept.
// town-copy/start-copy.sh and stop-copy.sh are the two for Docker on this machine; a published site names two that start and
// delete a Control Plane workload. The tests name two that run the app as a process.
import crypto from 'node:crypto';
import net from 'node:net';
import { spawn } from 'node:child_process';

// A copy that has not answered by then did not start: two minutes on this machine; a workload elsewhere pulls its image first (TOWN_COPY_START_LIMIT_MS).
const START_LIMIT_MS = Number(process.env.TOWN_COPY_START_LIMIT_MS || 120000);
const CALL_LIMIT_MS = 60000;           // one call to a copy
// A start command may say how far the copy has come, before its last line, as `PHASE <name>` (town-copy/cpln/start-copy.mjs does, from what Control Plane
// says): `running` (the container is running: the workload is made and its image pulled), `answering` (the container answers inside). After `answering`
// a fresh workload's web address still waits for its certificate, about this long (measured on Dev, 2026-12-15: answering at 34 s, the address at 83 s),
// while everything inside the designer gets ready unseen. The steps in between are paced over that wait (owner, 2026-12-15: "Do it by control plane, but
// showing our friendly names - and time out the last few steps in the address assignment"); the last one is done only when the copy says it is ready.
const ADDRESS_WAIT_MS = Number(process.env.TOWN_COPY_ADDRESS_WAIT_MS || 40000);      // (twice on Dev: 49 s and 38 s from answering to the address)

// onLine(line): each line the command prints, as it prints it (a start command says how far it has come: PHASE lines, below).
function run(command, env, limitMs, onLine = null) {
  return new Promise((resolve, reject) => {
    // A command that is a script of this app's own language is run by this app's own node: a release does not always keep a file's executable bit.
    const child = /\.m?js$/.test(command) ? spawn(process.execPath, [command], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] })
      : spawn(command, [], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '', err = '';
    let pending = '';
    child.stdout.on('data', (d) => {
      out += d;
      if (!onLine) return;
      pending += d;
      const lines = pending.split('\n');
      pending = lines.pop();
      for (const line of lines) onLine(line.trim());
    });
    child.stderr.on('data', (d) => { err += d; });
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`${command} did not finish in ${limitMs / 1000} s`)); }, limitMs);
    child.on('error', (e) => { clearTimeout(timer); reject(new Error(`${command} could not be run: ${e.message}`)); });
    child.on('close', (code) => { clearTimeout(timer); if (code === 0) return resolve(out);
      // What the command said is the reason, and it is what a person is told. Which command it was and where it is are this machine's, and go to the log.
      const reason = (err || out).trim().split('\n').slice(-4).join(' | ') || `it ended with ${code} and said nothing`;
      console.error(`${command} ended with ${code}: ${reason}`);
      reject(new Error(reason));
    });
  });
}
const portIsFree = (port) => new Promise((resolve) => {
  const probe = net.createServer();
  probe.once('error', () => resolve(false));
  probe.once('listening', () => probe.close(() => resolve(true)));
  probe.listen(port, '127.0.0.1');
});

// start, stop: the two commands. ports: [first, last] this machine may give a copy. idleMs: how long a copy nobody looks at is kept.
// onClose(copy): called before a copy is stopped for being idle (the front keeps what was saved in it).
// steps: the ids of the steps a copy of this build reports as it gets ready (server.js BOOT_STEPS), shown as waiting from the start; ground comes first.
// One thing at a time to a copy (or to the site's own engine, which has a queue too): a town is never laid while another is laid or pulled.
export const inTurn = (copy, fn) => { const next = copy.queue.catch(() => {}).then(fn); copy.queue = next; return next; };
export function createCopies({ start, stop, ports = [43700, 43799], idleMs = 30 * 60 * 1000, onClose = async () => {}, steps: theirs = [] }) {
  if (!start || !stop) throw new Error('Copies need the two commands that start and stop one: TOWN_COPY_START and TOWN_COPY_STOP');
  const copies = new Map();          // id -> { id, person, state, steps, error, url, port, token, ticket, front, opened, seen, pulled, of, parked, ready, queue }
  const reserved = new Set();        // ports given to a copy that is starting (two starts at once never pick the same one)

  async function call(copy, method, path, body, limitMs = CALL_LIMIT_MS) {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), limitMs);
    try {
      const res = await fetch(copy.url + path, { method, signal: controller.signal, headers: { 'content-type': 'application/json', 'X-Town-Token': copy.token }, body: body ? JSON.stringify(body) : undefined });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `${method} ${path} answered ${res.status}`);
      return json;
    } finally { clearTimeout(timer); }
  }
  async function freePort() {
    for (let p = ports[0]; p <= ports[1]; p++) {
      if (reserved.has(p)) continue;
      reserved.add(p);                                       // taken before the first await, so a start beside this one skips it
      if (await portIsFree(p)) return p;
      reserved.delete(p);
    }
    throw new Error(`Every port a copy may have (${ports[0]} to ${ports[1]}) is in use: ${copies.size} copies are open`);
  }
  const ofPerson = (person) => [...copies.values()].find((c) => c.person === person) ?? null;
  async function close(id) {
    const copy = copies.get(id);
    if (!copy) return;
    copies.delete(id);
    reserved.delete(copy.port);
    await run(stop, { COPY_ID: id }, START_LIMIT_MS);
  }
  // What was saved in a copy since the front last pulled: { saved: [{ number, name, engine, baseNumber, rulebook }], current, unsaved }.
  async function pull(id) {
    const copy = copies.get(id);
    if (!copy || copy.state !== 'ready') throw new Error('That town is not open any more');
    const answer = await call(copy, 'GET', `/api/town/saved?after=${copy.pulled}`);
    if (answer.saved.length) copy.pulled = Math.max(...answer.saved.map((v) => v.number));
    return answer;
  }
  // A step the copy reports: { id, state: 'working' | 'done' | 'failed', note }. The first, breaking ground, is the front's own: the start command at work
  // (the workload made, its image pulled, its container started); the copy reports the rest, ending with moving everyone in.
  const setStep = (copy, id, state, note = '') => {
    const at = copy.steps.find((x) => x.id === id);
    if (at) Object.assign(at, { state, note }); else copy.steps.push({ id, state, note });
  };
  // The steps between the foundations and the last, paced over the address's wait; the last stays working until the copy itself says it is ready.
  // withFoundations: Control Plane said running and answering together (it often does), so the foundations are paced with the rest instead of flashing by.
  function pace(copy, withFoundations) {
    const ids = copy.steps.map((x) => x.id), from = ids.indexOf('foundations') + (withFoundations ? 0 : 1), paced = ids.slice(from, -1), last = ids[ids.length - 1];
    if (!paced.length) return;
    setStep(copy, paced[0], 'working');
    paced.forEach((id, i) => copy.timers.push(setTimeout(() => {
      if (copy.reported) return;
      setStep(copy, id, 'done');
      setStep(copy, paced[i + 1] ?? last, 'working');
    }, ((i + 1) * ADDRESS_WAIT_MS) / (paced.length + 1))));
  }
  function phase(copy, line) {
    const m = /^PHASE (\w+)$/.exec(line);
    if (!m || copy.reported) return;
    if (m[1] === 'running') { copy.runningAt = Date.now(); setStep(copy, 'ground', 'done'); setStep(copy, 'foundations', 'working'); }
    if (m[1] === 'answering') {
      const shown = copy.runningAt && Date.now() - copy.runningAt > 3000;   // the foundations were on screen a while
      setStep(copy, 'ground', 'done');
      if (shown) setStep(copy, 'foundations', 'done');
      pace(copy, !shown);
    }
  }
  async function boot(copy) {
    setStep(copy, 'ground', 'working');
    copy.timers = [];
    const out = await run(start, { COPY_ID: copy.id, COPY_PORT: String(copy.port), RUN_AS: 'town', TOWN_TOKEN: copy.token, TOWN_TICKET: copy.ticket, TOWN_FRONT_ORIGIN: copy.front }, START_LIMIT_MS, (line) => phase(copy, line));
    copy.url = out.trim().split('\n').filter((l) => !l.startsWith('PHASE ')).pop()?.trim().replace(/\/$/, '') ?? '';
    copy.url = out.trim().split('\n').pop().trim().replace(/\/$/, '');
    if (!/^https?:\/\//.test(copy.url)) throw new Error(`${start} did not say where the copy answers (its last line was ${JSON.stringify(copy.url)})`);
    const began = Date.now();
    // The copy reports its own steps as it goes (the container's Postgres and databases, then each engine and tool, checked by the copy itself).
    // It is ready when it has checked them all; a tool that is not there is said on its step and does not stop the town.
    for (;;) {
      const report = await call(copy, 'GET', '/api/town/boot', null, 5000).catch(() => null);
      if (report) {
        // what the copy says is how it went: the paced steps take its states and notes from now on
        copy.reported = true;
        for (const t of copy.timers) clearTimeout(t);
        setStep(copy, 'ground', 'done');
        for (const step of report.steps) setStep(copy, step.id, step.state, step.note ?? '');
        if (report.done) return;
      }
      if (Date.now() - began > START_LIMIT_MS) throw new Error(`The copy at ${copy.url} was not ready within ${START_LIMIT_MS / 1000} s`);
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  // Closes the copies nobody has looked at for idleMs, keeping first what was saved in them.
  const reaper = setInterval(async () => {
    for (const copy of [...copies.values()]) {
      if (copy.state === 'starting' || Date.now() - copy.seen < idleMs) continue;
      if (copy.state === 'ready') try { await inTurn(copy, () => onClose(copy)); } catch (e) { console.error(`copy ${copy.id}: ${e.message}`); }
      await close(copy.id).catch((e) => console.error(`copy ${copy.id}: ${e.message}`));
    }
  }, Math.min(30000, Math.max(1000, idleMs / 4)));
  reaper.unref();

  return {
    list: () => [...copies.values()].map((c) => ({ id: c.id, person: c.person, state: c.state, of: c.of, opened: c.opened, seen: c.seen })),
    get: (id) => copies.get(id) ?? null,
    ofPerson,
    // The person's engine: theirs if it is running or starting, a new one otherwise (one that failed to start is started again). Not waited for:
    // ready(copy) is. front: the address of the pages that show it.
    warm(person, front) {
      const had = ofPerson(person);
      if (had && had.state !== 'failed') { had.seen = Date.now(); return had; }
      if (had) copies.delete(had.id);
      const copy = { id: crypto.randomBytes(6).toString('hex'), person, state: 'starting', steps: [{ id: 'ground', state: 'working', note: '' }, ...theirs.map((id) => ({ id, state: 'waiting', note: '' }))], error: null, port: null,
        token: crypto.randomBytes(24).toString('hex'), ticket: crypto.randomBytes(24).toString('hex'), front, opened: Date.now(), seen: Date.now(), pulled: 1, of: null, parked: new Map(), queue: Promise.resolve() };
      copies.set(copy.id, copy);
      copy.ready = (async () => {
        try {
          copy.port = await freePort();
          await boot(copy);
          copy.state = 'ready';
          copy.seen = Date.now();          // its idle time starts when it is ready: nobody could look at it before (a start can outlast TOWN_COPY_IDLE_MS)
          return copy;
        } catch (e) {
          for (const t of copy.timers ?? []) clearTimeout(t);
          copy.state = 'failed'; copy.error = e.message;
          const working = copy.steps.find((x) => x.state === 'working');
          if (working) Object.assign(working, { state: 'failed', note: e.message });
          await run(stop, { COPY_ID: copy.id }, START_LIMIT_MS).catch(() => {});      // a copy that did not start is not left behind
          reserved.delete(copy.port);
          throw e;
        }
      })();
      copy.ready.catch(() => {});
      return copy;
    },
    // How far a copy has come, for the pages: never its token or ticket.
    // offInMs: how long it has left before it is closed for being idle (counted from the last thing its person did: touch), while it is ready.
    status: (copy) => (copy ? { id: copy.id, state: copy.state, steps: copy.steps.map((x) => ({ ...x })), error: copy.error, of: copy.of ? { town: copy.of.town, number: copy.of.at ?? null } : null, parked: [...copy.parked.keys()], offInMs: copy.state === 'ready' ? Math.max(0, copy.seen + idleMs - Date.now()) : null } : null),
    // Hands the copy a town, in place of the one it has. town: a rulebook; changes: tables laid over it as unsaved changes (a mix, or the town as it was
    // left); engine: the engine it runs on; of: what the front remembers about it ({ town, numbers }).
    // Called inside inTurn(copy, ...), with whatever else must happen in the same turn (keeping and parking the town it replaces).
    async lay(copy, { town, changes = null, engine = null, of }) {
      await call(copy, 'POST', '/api/town', { town, changes, engine }, START_LIMIT_MS);
      copy.of = of; copy.pulled = 1; copy.seen = Date.now();
      return copy;
    },
    // The copy's rows as they are, when they are not all saved: { current, unsaved, rulebook } (rulebook only when unsaved > 0).
    now: (copy) => call(copy, 'GET', '/api/town/now'),
    inTurn,
    touch(id) { const copy = copies.get(id); if (copy) copy.seen = Date.now(); return !!copy; },
    pull,
    close,
    async closeAll() { clearInterval(reaper); await Promise.all([...copies.keys()].map((id) => close(id).catch((e) => console.error(e.message)))); },
  };
}
