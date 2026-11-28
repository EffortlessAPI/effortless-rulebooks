// This project's own routes, under /api. One file per resource next to this
// one (orders.routes.js, ...), mounted here. A path no route here answers goes
// on to the rulebook's API, which this server answers too (../rulebook-api.js),
// so name custom routes so they do not shadow it (/api/tables, /api/docs,
// /api/health, ... are the rulebook API's).
import { Router } from 'express';

export const routes = Router();

// Is this server up? Also what the stage's runtime asks.
routes.get('/server/health', (_req, res) => res.json({ ok: true }));

// A route with a JSON body parses it itself (express.json() on that route):
//   routes.post('/checkout', express.json(), async (req, res) => { ... });
