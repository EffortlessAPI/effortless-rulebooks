// What the two Control Plane commands share (start-copy.mjs, stop-copy.mjs): where a copy runs there, and the one way they talk to it. REST, as the
// platform's own server does (a published stage has no cpln CLI). Everything comes from the environment of the front, set once for the stage:
//   TOWN_COPY_CPLN_TOKEN   a service-account key that may make and delete workloads in the one GVC below (a stage Secret; never in a file)
//   TOWN_COPY_CPLN_ORG     the org
//   TOWN_COPY_CPLN_GVC     the GVC the copies run in
//   TOWN_COPY_IMAGE        the copy's image there, e.g. //image/southpark-town-copy:2026-12-14 (town-copy/Dockerfile, built for linux/amd64)
const HOW = { TOWN_COPY_CPLN_TOKEN: ': add it to this stage\'s Secrets (a key of the Control Plane service account southpark-town-copies)' };
const need = (name) => { const v = process.env[name]; if (!v) { console.error(`${name} is not set${HOW[name] ?? ''}`); process.exit(1); } return v; };
export const settings = () => ({ token: need('TOWN_COPY_CPLN_TOKEN'), org: need('TOWN_COPY_CPLN_ORG'), gvc: need('TOWN_COPY_CPLN_GVC'), api: process.env.CPLN_API_URL || 'https://api.cpln.io' });
export const copyId = () => { const id = need('COPY_ID'); if (!/^[0-9a-f]{6,32}$/.test(id)) { console.error(`COPY_ID is ${JSON.stringify(id)}: not a copy's id`); process.exit(1); } return id; };
export const nameOf = (id) => `southpark-copy-${id}`;
// One call, bounded. 404 is null (the workload is not there); anything else that is not 2xx stops the command with what Control Plane said.
export async function call({ token, api }, method, path, body) {
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(`${api}${path}`, { method, signal: controller.signal, headers: { Authorization: token, 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    if (res.status === 404) return null;
    const text = await res.text();
    if (!res.ok) throw new Error(`Control Plane ${method} ${path} answered ${res.status}: ${text.slice(0, 300)}`);
    try { return JSON.parse(text); } catch { return {}; }
  } finally { clearTimeout(timer); }
}
