# The project's server

This project's own API: a small Express server between the app (`../app`) and
the database. The browser only ever calls this server, and nothing is behind
it but the database.

```
browser  ->  app (pages)  ->  /api/...  ->  this server  ->  Postgres
```

It is the same three things everywhere the project runs: in Dev next to the
app (the database is the one the rulebook editor builds from the rulebook),
with `./start.sh` on a developer's machine, and in every published stage (Beta,
Production) in the same container as the app, on the stage's own database.
There is no stage without it, and no other service a stage depends on.

## What it answers

1. `src/routes/index.js`: the project's own routes, under `/api`.
2. The rulebook's REST API (`src/rulebook-api.js`): `/api/tables/...`,
   `/api/docs`, sign-in sessions, everything the rulebook editor uses. Its code
   is generated from the rulebook and installed in `api/`; this server runs it
   in its own process, on its own database connection.

So do not name a custom route after one of the rulebook API's
(`GET /api/docs` lists them).

## `api/`: installed, never edited

`api/` is built from the rulebook, like `node_modules` is built from
`package.json`. It is not in git.

- **Dev** (`npm run dev`): the rulebook editor builds it. This server takes its
  copy from the editor when it starts and again after every rebuild, and starts
  again on it by itself.
- **A published stage** (`npm start`): the release carries the copy it built.

To change what a table answers, change the rulebook.

## The rulebook stays the source

In Dev, a change the app makes is written to Dev's database and noted beside
the rulebook file, exactly like an edit made in the rulebook editor. Save (in
the editor, or the preview's Save) folds those changes into the rulebook, and
every rebuild builds the database from the rulebook again. In a published
stage a write is the stage's own data and nothing else.

## What goes here

- **Custom code**: anything that is not a rule. A webhook, a call to another
  service with a secret key, sending an email, a file upload. One file per
  resource in `src/routes/` (`orders.routes.js`), mounted in
  `src/routes/index.js`. Secrets are read from the environment here and never
  reach the browser.
- **Checks on the way in**: who may call what. Middleware in `src/server.js`,
  before `rulebookApi`, can refuse a request before it reaches the data.

What does NOT go here: rules. A total, a status, a count or a due date is a
field in the rulebook, read from the view.

## Environment

| Variable | Meaning |
| --- | --- |
| `PORT`, `HOST` | Where this server listens. Set for you. |
| `DATABASE_URL` | The database of where it runs (Dev's, or the stage's). Set for you. |
| `EFFORTLESS_API_URL` | Dev only: the rulebook editor's API, where `api/` is installed from. A stage does not use it. |

## Running it

Loops runs it in Dev (`npm run dev`: it restarts on every edit and after every
rebuild) and a published stage runs `npm start`. On your own machine
`../start.sh` starts it with the app. `GET /api/server/health` answers
`{ "ok": true }` when it is up.

A server made before 2026-11-20 had `src/generated-api.js` here instead, and
passed `/api` on to a separate generated API. Beside a rulebook editor (or in
a release) that old, this server still does that.
