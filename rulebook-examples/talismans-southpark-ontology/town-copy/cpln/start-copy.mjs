#!/usr/bin/env node
// Starts one copy of the site as a Control Plane workload (app/lib/copies.mjs: TOWN_COPY_START), and prints the address it answers at as its last line.
// In its environment: COPY_ID, RUN_AS, TOWN_TOKEN, TOWN_TICKET, TOWN_FRONT_ORIGIN (from the front, for this one copy), and lib.mjs's settings.
// The workload is one container of the copy's image, open to the internet on 8080 (the copy itself answers nobody but the front and the one browser:
// app/server.js, RUN_AS=town), one replica, never scaled: stop-copy.mjs deletes it, and nothing of it is kept.
// NOT YET RUN against Control Plane (2026-12-14): it is written from the platform's own client and the published stage's workload, and waits for the owner's yes.
import { settings, copyId, nameOf, call } from './lib.mjs';

const s = settings(), id = copyId(), name = nameOf(id);
const image = process.env.TOWN_COPY_IMAGE;
if (!image) { console.error('TOWN_COPY_IMAGE is not set'); process.exit(1); }
const env = ['RUN_AS', 'TOWN_TOKEN', 'TOWN_TICKET', 'TOWN_FRONT_ORIGIN'].map((n) => { if (!process.env[n]) { console.error(`${n} is not set`); process.exit(1); } return { name: n, value: process.env[n] }; });
const LIMIT_MS = Number(process.env.TOWN_COPY_START_LIMIT_MS || 240000);
try {
  await call(s, 'PUT', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`, {
    kind: 'workload', name, description: 'A copy of the South Park site that runs one town; deleted when its house is closed',
    tags: { 'southpark-copy': 'true' },
    spec: {
      type: 'standard',
      defaultOptions: { capacityAI: false, timeoutSeconds: 180, autoscaling: { metric: 'disabled', minScale: 1, maxScale: 1 } },
      firewallConfig: { external: { inboundAllowCIDR: ['0.0.0.0/0'], outboundAllowCIDR: ['0.0.0.0/0'] } },
      containers: [{ name: 'town', image, cpu: process.env.TOWN_COPY_CPU || '500m', memory: process.env.TOWN_COPY_MEMORY || '1024Mi', env,
        ports: [{ number: 8080, protocol: 'http' }], readinessProbe: { httpGet: { path: '/api/health', port: 8080 }, periodSeconds: 5 } }],
    },
  });
  // The address is the workload's own, once Control Plane has given it one and the copy answers there. On the way, what Control Plane says of the workload's
  // deployment is said as PHASE lines (app/lib/copies.mjs): `running` when its container runs, `answering` when the deployment is ready (it answers inside).
  const began = Date.now(), said = new Set();
  const sayPhase = (p) => { if (!said.has(p)) { said.add(p); console.log(`PHASE ${p}`); } };
  for (;;) {
    const deployments = await call(s, 'GET', `/org/${s.org}/gvc/${s.gvc}/workload/${name}/deployment`).catch(() => null);
    for (const d of deployments?.items ?? []) {
      if ((d.status?.versions ?? []).some((v) => Object.values(v.containers ?? {}).some((c) => c.ready))) sayPhase('running');
      if (d.status?.ready) { sayPhase('running'); sayPhase('answering'); }
    }
    const w = await call(s, 'GET', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`);
    const endpoint = w?.status?.endpoint;
    if (endpoint && await fetch(`${endpoint}/api/health`).then((r) => r.ok, () => false)) { console.log(endpoint.replace(/\/$/, '')); break; }
    if (Date.now() - began > LIMIT_MS) throw new Error(`The copy ${name} did not answer within ${LIMIT_MS / 1000} s${endpoint ? ` at ${endpoint}` : ' (Control Plane gave it no address)'}`);
    await new Promise((r) => setTimeout(r, 2000));
  }
} catch (e) {
  console.error(e.message);
  await call(s, 'DELETE', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`).catch(() => {});      // a copy that did not start is not left behind
  process.exit(1);
}
