// What a copy answers while its container gets ready, before the app itself starts (town-copy/entrypoint.sh runs it, then stops it and becomes the app).
// The front waits for the copy and shows the person what is being put in place (app/lib/copies.mjs): without this, nothing answers during the first
// minute of a copy (Postgres, the two databases), and the person would see one line for all of it.
//   GET /api/health      200 { ok: false, booting: true }: the copy is there and not ready (Control Plane's readiness check reads it as up, so the front
//                        is let through to the next route)
//   GET /api/town/boot   { done: false, steps }: the steps the entrypoint wrote to TOWN_BOOT_LOG, one JSON line each; only to the front (X-Town-Token)
// Anything else: 503. It holds no town and serves no page.
import http from 'node:http';
import fs from 'node:fs';
import crypto from 'node:crypto';

const { TOWN_TOKEN: token, TOWN_BOOT_LOG: log, PORT = '8080', HOST = '0.0.0.0' } = process.env;
if (!token || !log) { console.error('boot-status.mjs needs TOWN_TOKEN and TOWN_BOOT_LOG'); process.exit(1); }
const fromFront = (given) => typeof given === 'string' && given.length === token.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(token));
const steps = () => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line)) : []);
const answer = (res, status, body) => { res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };
http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (req.method === 'GET' && path === '/api/health') return answer(res, 200, { ok: false, booting: true });
  if (req.method === 'GET' && path === '/api/town/boot') return fromFront(req.headers['x-town-token']) ? answer(res, 200, { done: false, steps: steps() }) : answer(res, 403, { error: 'Only the site that started this copy asks how it is getting ready' });
  return answer(res, 503, { error: 'This town is still getting ready' });
}).listen(Number(PORT), HOST);
