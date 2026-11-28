import express from 'express';
import { routes } from './routes/index.js';
import { rulebookApi, startRulebookApi } from './rulebook-api.js';

// Loops and every published stage set PORT; 5179 is the port a stage gives the server.
const PORT = Number(process.env.PORT || 5179);
const HOST = process.env.HOST || '127.0.0.1';

const app = express();
app.disable('x-powered-by');

// The app calls /api/...: this project's own routes first, then the rulebook's REST API, which this server
// answers itself from ./api on its own database connection (rulebook-api.js). Nothing else is behind it.
app.use('/api', routes);
app.use(rulebookApi);
app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }));

app.listen(PORT, HOST, () => {
  console.log(`server listening on http://${HOST}:${PORT}`);
  void startRulebookApi();
});
