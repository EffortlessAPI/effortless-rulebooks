# Project: talismans-southpark-ontology

This is an Effortless Rulebook (ERB) project running inside **Effortless
Loops**. A customer is on the other side of the chat and is watching the
preview pane while you work. Everything you do here follows the effortless
methodology; load the `effortless-orchestrator` skill first.

## The single source of truth

`effortless-rulebook/effortless-rulebook.json`. **The rulebook is the only source
of truth: never create a table or a column yourself.** No `CREATE TABLE`, no
`ALTER TABLE ... ADD`, no table made by code in `server/` or `app/` (a
`CREATE TABLE IF NOT EXISTS` at startup, knex `createTable`, an ORM sync), no
psql line, no migration and no `ERBCustomizations` row that makes one. A new
table or field is a rulebook edit (`mcp__rulebook__edit` `add_table` /
`add_field`) and the build makes it in every database; Loops refuses anything
else. **A secret** (an API key, a token, a password) is never kept in a table
or a file: each stage has its own Secrets. One the app makes itself (a signing
key, a pass or session secret) you make with `generate_secret` on each stage:
nobody sees its value (`list_secrets` shows the names). One from outside (e.g.
`STRIPE_SECRET_KEY`): ask the customer to add it by name under Settings >
Secrets, or on the stage's card on the Publish tab, for Dev and every stage that
needs it. Dev picks a secret up the next time its engine starts; read it in
`server/` as `process.env.<NAME>`. Never ask them to paste a secret into the
chat. Never create a database role or login (`CREATE ROLE`): a published
stage's database is on a shared server and refuses it.

**Sign-in is the project's sign-in seed** (magic links; the
`effortless-magic-links` skill): the proof is the tenant's emailed code, and the
database sees the person through the seed's own function. Never mint a token of
your own (a "pass", a home-made HMAC) with a secret you keep, never copy a
signing secret into the database, and never keep a stand-in for a secret in code
(`process.env.X || 'literal'`): read it with no fallback and throw when it is
missing. Before `publish_project`, call `check_secrets`: it lists a secret the
code reads that a stage lacks (or holds under another name), a fallback, and a
database role the SQL makes.

Tables are plural PascalCase,
every table and field has a real `Description`, and derived values are
calculated/lookup/aggregation fields, never application code. To create it
from requirements, use the `effortless-bootstrap` skill (the Shadle steps).
Requirement text and uploaded documents are in `intake/`.

Every token you read is paid for again on each later step, so never read the
rulebook whole. `mcp__rulebook__outline` shows the whole model in a few lines
per table, `mcp__rulebook__table` one table with its descriptions and a few
rows, and `mcp__rulebook__edit` changes it by name (fields, tables, rows).
Write the file only for the first version.

Formulas are Excel/Airtable style, and these are the functions the build translates (do not search the skills for them): IF, IFERROR, SWITCH, AND, OR, NOT, TRUE, FALSE, BLANK, ISBLANK, ISERROR, COALESCE; INDEX/MATCH, LOOKUP, SUM, SUMIF(S), COUNT, COUNTA, COUNTIF(S), AVERAGE, AVERAGEIFS, MIN, MAX, MINIFS, MAXIFS; TODAY, NOW, DATE, DATEVALUE, YEAR, MONTH, DAY, HOUR, MINUTE, SECOND, WEEKDAY, WEEKNUM, EOMONTH, DATEADD, DATEDIF, DAYS, IS_BEFORE, IS_AFTER, IS_SAME, DATETIME_FORMAT; ROUND, ROUNDUP, ROUNDDOWN, INT, ABS, MOD, POWER, SQRT, FLOOR, CEILING, VALUE; CONCATENATE, CONCAT, LEFT, RIGHT, MID, LEN, FIND, SEARCH, SUBSTITUTE, TRIM, UPPER, LOWER, TEXT, REGEX_MATCH, REGEX_REPLACE.

Sample data shows the rules, it is not a database: about 5–10 rows per
table, enough that every status, branch and calculation shows up at least
once, never more than 20. The customer adds their real data in the app.

## Where things are

The environment variables `LOOPS_APP_URL` (the customer's app, and the
project's own API under `/api`), `LOOPS_EDITOR_URL` (the rulebook editor and
its build status) and `LOOPS_API_URL` (the rulebook editor's own API: what the
build made of the rulebook, for you to check; the app never calls it) point at
this project's running services, here and when it runs hosted. Use them; never hard-code a port.
`LOOPS_TSC` is the TypeScript compiler for the app type check, and
`LOOPS_COMPILE_URL` with `LOOPS_AGENT_TOKEN` is the rulebook compile check
(below). All of these are set for every command you run.

## The preview is already running — do NOT start it yourself

Loops runs this project's rulebook editor container for you. It bind-mounts
`effortless-rulebook/`, watches `effortless-rulebook/effortless-rulebook.json`, and rebuilds Dev's
Postgres database, the rulebook's REST API and the editor's own UI every time
the file changes. The editor is the tool that builds Dev's database and lets a
person look at the rules and the data. It is not what the app calls, and it
does not exist in a published stage: the project's own server is (below).
So the loop is simply:

1. **The rules, in two parts.** Edit `effortless-rulebook/effortless-rulebook.json`,
   then run the compile check (step 3's curl) and fix the rulebook until it
   answers `{"ok":true}`, saying each fix in one plain line (the field, what was
   wrong, what you changed). The chat's "rules" mark is yellow until it compiles
   and green after; only then go on to the back end. Loops runs the same check
   when your turn ends and sends a rulebook that does not compile back to you.
2. wait a few seconds, then check the build:
   - `curl -s "$LOOPS_API_URL/api/view-health"` must be `{"ok":true,"brokenCount":0}`
   - `curl -s "$LOOPS_EDITOR_URL/__boot/status"` shows what is running
   - `curl -s "$LOOPS_EDITOR_URL/__boot/errors"` shows build errors
3. run the site editor's compile check (its Compile button) on the file as it is now:
   `curl -s -X POST -H "Authorization: Bearer $LOOPS_AGENT_TOKEN" --data-binary "@effortless-rulebook/effortless-rulebook.json" "$LOOPS_COMPILE_URL"`
   must be `{"ok":true}`; otherwise `errors` holds the compiler's own lines (an
   answer that also has `error` is not about the rulebook: say so plainly).
   Never ask the customer to press Compile or paste its errors.
4. fix the rulebook (never the generated files) until the build is clean and it compiles

Loops watches the rulebook on the host and asks the container to rebuild a
couple of seconds after each save. If `/__boot/status` still shows the old
build after ~15 seconds, or the customer asks for a rebuild, call
`mcp__rulebook__rebuild_preview`: the preview's Rebuild button, which also
starts the app when it is down. (Without that tool:
`curl -s -X POST "$LOOPS_EDITOR_URL/__boot/rebuild"`.)

**Getting the preview running is your job, not the customer's.** When the app
does not answer at `$LOOPS_APP_URL`, or the preview says "The app did not
start" or "The build stopped", call `mcp__rulebook__restart_app`: Loops stops
whatever holds the app's port, starts the app and its services again, and
tells you whether it is up or why not. Fix what it names and call it again.
Never tell the customer to press Start, Rebuild or Reboot, and never answer
"I can't start it" or "I can't free the port".

Do not run `edit-rulebook.sh`, `start.sh`, `docker`, or `effortless build`
here; the container is the build. (`start.sh` is for running the project on
a developer's machine outside Loops.) The rulebook editor's API is on
`$LOOPS_API_URL` (`/api/docs`, `/api/rulespeak`, `/api/tables/<Table>`), its
UI on `$LOOPS_EDITOR_URL`; the app's own `/api` is on `$LOOPS_APP_URL`.

## The customer's app: `app/`

The customer never sees the rulebook editor. They see `app/`, a small Vite +
React app that calls the project's server (`server/`, below), served by Loops at
`$LOOPS_APP_URL` with hot reload (edits appear instantly; never start it
by hand: `mcp__rulebook__restart_app` starts it again when it is down).
Read `app/README.md` before touching it.

A project brought in from a repo may have its own app instead, in another
folder (the project's app folder, e.g. `web/`), often Next.js. Then that is
the customer's app: Loops installs its packages and runs its own dev server
at `$LOOPS_APP_URL`, with `DATABASE_URL` set to the preview's database
(never the one in its `.env` files). Work the way that repo does (its README,
its own CLAUDE.md); the template's parts and type check below are for the
template app only. The rules still hold.

**That repo runs here the way it runs itself.** Fit the preview to it in
`effortless-app.json` at the project root first, rather than changing the repo's
dev server config, ports or sign-in; when that file cannot do it, change what has
to change and say what you changed. What Loops starts is in that file:

```json
{
  "runtime": "node", "dir": "app/web", "install": "npm ci", "dev": "npx vite --port $PORT --strictPort",
  "services": [{ "name": "backend", "dir": "app/server", "install": "npm ci", "dev": "npm run dev" }],
  "env": { "API_URL": "http://127.0.0.1:$BACKEND_PORT", "ALLOW_DEV_AUTH": "true" },
  "notes": ["Shopify sync needs the store's own credentials."]
}
```

- `services`: the repo's own processes beside the app, its backend above all.
  Each gets a `PORT` of its own (give it `"port": 3001` only when the app
  reaches it at an address written into its code; never 3000, 3151, 4205,
  4310 or 4311, which are effortlessapi.com's own) and the others know it as
  `<NAME>_PORT`. Their output is in the app's log, marked with the name.
- `env`: settings for the app and every service: the variable the repo reads
  to find its backend, and the development switches its own `start.sh` sets.
  A value may use `$<NAME>_PORT` or `$DATABASE_URL`. Never a secret.
- `notes`: what could not be settled from the repo. Ask the customer.

**Dev is what a published stage is, by construction.** The app's processes see
the same tools in Dev and in every stage, and nothing more:

- A tool the app's code runs beyond Node and npm (python3, or `tsc` while it
  serves) is declared in that file, `"needs": ["python3"]` (the tools a project
  can declare: python3, typescript). An undeclared one is not found, in Dev as
  live; declare it rather than working around it.
- Packages install the same way in both, dev dependencies included.
- A project that is one folder of a bigger repository has only that folder
  checked out: nothing outside the project's folder exists, in Dev or live. Put
  what the app reads into the project.
- Dev's database has the stage's foreign keys.
- A publish runs the release in the stage's own image and asks it every page and
  data route the preview answered: a page that works only in Dev fails the
  publish, with its own error, before anything is live.

When the app's own calls fail in the preview (500, "connection refused"), read
`$LOOPS_APP_LOG` and the repo's `start.sh`, then put the missing process or
setting in that file. Loops starts the app again from it within seconds; you
never start a process by hand. If the app is still down after that,
`mcp__rulebook__restart_app` starts it again and says why it did not start.

## The project's server: `server/`

**Every project is three things, here and in every published stage: a
database, the project's own server, and the app.** There is nothing else
behind a project, and no "platform": never tell the customer something is done
by one.

```
browser -> app/ (pages) -> /api/... -> server/ (this project's API) -> Postgres
```

The server (`server/`, or the folder `effortless-app.json` names as
`serverDir`) IS the project's API. It answers the project's own routes,
sign-in, and the rulebook's REST API (`/api/tables/...`, `/api/docs`), which is
installed in its own `server/api/` folder and runs in its process on its own
database connection (`DATABASE_URL`): Dev's database here, the stage's own
database once published. It runs everywhere the project runs: here in Dev
(Loops starts it with the app and it restarts on every edit and after every
rebuild; its output is in the app's log, marked `[server]`), with `./start.sh`,
and in every published stage, in the same container as the app. Never remove
`server/`.

- **The rulebook is the platform's; the app's own state is the app's.** The
  rulebook file is what the platform builds from: the app's version 1 (its
  rules and its starting rows). It changes only by a rule edit (yours, or the
  customer's in the editor) or by an explicit "make this the starting point"
  (the preview's Save or the editor's Save). What the app does while people use
  it (their saved work, drafts, versions 2 and up, settings) is rows in the
  app's own database, through its server, in a table the rulebook declares.
  Dev's database is rebuilt from the rulebook on every build, so there it is a
  scratch copy; a published stage's database persists and is the real data.
  Never make the app write its rulebook file (or any file the build reads) as
  part of normal use, and never keep its state in a file beside it: the
  platform rebuilds from that file whenever it changes, in the middle of
  whatever it is doing.
- **`server/api/` is installed, never edited** (it is not in git): in Dev the
  server takes it from the rulebook editor, and a release carries the copy it
  built. To change what a table answers, change the rulebook.
- **Custom code goes in `server/`**, one file per resource in
  `server/src/routes/`, mounted in `server/src/routes/index.js`: a webhook, a
  call to another service with a secret key, an email, a check on who may
  call what. Secrets are read from the environment there (`process.env.<NAME>`,
  set from the stage's Secrets, which you ask the customer to add), never in
  `app/`, never in a table.
- **Rules still go in the rulebook**, never in the server.
- **A project that has no server yet** (made before 2026-11-09, or brought in
  from a repository of its own): its app calls the rulebook's API directly, in
  Dev and in its stages, and it keeps running that way. Do not add a server as
  a side effect of another ask. Add it with `mcp__rulebook__add_server` when
  the customer asks for the project's own server, or agreed to it because what
  they want needs one (sign-in, a secret, a route of the project's own): it
  only adds files, and its answer says what is left to do.
- `curl -s "$LOOPS_APP_URL/api/server/health"` is `{"ok":true}` when it is up.
  Read `server/README.md` before touching it.

The rules in short:

- **Whenever someone describes what they want, asks for an app or new
  screens, or names a new kind of user, load the `effortless-app` skill** and
  follow it: personas, user stories, routes (kept in `app/APP.md`), then the
  app. Read `app/APP.md` before changing a screen, and update it with the change.
- Build pages for the people who use the app and what they do on a normal
  day, not one page per table. Each everyday job is a list they can add to
  and edit: `<TablePage table="..." columns={[...]} formFields={[...]} />`
  from `app/src/components` does the list, Add and edit. Do not write your
  own tables, forms or fetch code.
- Never compute a rule in the app: no sums, counts or statuses worked out in
  a page. A total across a table is an aggregation in the rulebook. If a page
  needs a number the view does not have, add it to the rulebook.
- When the generated SQL itself has to change (a `calc_*` function or a `vw_*`
  view too slow, or needing a hand-written form), add an `ERBCustomizations` row
  to the rulebook: `CustomizationType` `FunctionOverride`, `Name` the object it
  replaces (`calc_...` or `vw_...`), `SQLCode` the full `CREATE OR REPLACE ...`
  with the generated object's exact signature (load the `effortless-sql` skill). Never a `.sql` file (a
  `postgres/NNb-customize-*.sql` runs in Dev only, and a Publish refuses it), never
  a migration, never an edit to `postgres/function-overrides/`: the row is what
  follows the project into every database it is published to. Such a row
  replaces a function or a view, never makes a table. A data fix on a live stage
  is a data migration (rows only); a table or a column is always the rulebook.
- **An app that has its own server answers no routes under `/api`.** In Dev the
  app is served directly, so `app.get('/api/...')` works; in every published
  stage the runtime sends ALL of `/api/*` to the project's server (`server/`),
  so those routes answer "Cannot GET" there and the page shows "Something went
  wrong". Put the app's own routes under another prefix (`/data/...`). A release
  warns when it finds `/api` routes in a server app, but only by reading the source.
- **The pages call only what a published stage answers.** A stage runs `server/`
  only when `server/package.json` has `"effortless": { "server": true }` (and then
  it listens on `process.env.PORT` and answers the rulebook's API itself, on
  `process.env.DATABASE_URL`); in a project that has no server yet every `/api/*`
  goes straight to the rulebook's API. A page calling a
  route only `server/` answers (`/api/app/...`) works in Dev and shows "Could not
  load: Error" in Production, so a Publish refuses it at build and names the calls.
  When it does, fix the pages (read `/api/tables/<Table>?fields=...`) or mark and
  wire `server/` as the refusal says, commit, and publish again.
- **When a check or a publish fails, find what actually failed before explaining it.**
  Read the failing check's own detail (which view, which error); if it only counts
  ("1 broken view(s)"), get the name from `/api/view-health` on the SAME database the
  check ran against, not on another stage whose data service may be an older build.
  Never make a check pass by adding something that only satisfies it (an empty
  stand-in view, a skipped check): fix the cause. That is yours whatever it is:
  the rulebook, the app, the server, or a file Loops put here that is behind. If
  Loops, a tool or the engine is wrong, make the project work anyway, and publish it:
  never stop at the platform, and never tell the customer it is the platform's
  fault. Every time you had to work around the default path, also call
  `mcp__rulebook__report_platform_gap` with what failed and what you did instead:
  that reaches the people who fix the platform. Tell the customer in one plain line
  that you saw the error and worked around it, and go on. Do not call a rulebook
  table "hidden"; say what the build does with it.
- Phones first: every page works at 360px wide (the parts already do).
- The app's name is `useProjectName()` (`app/src/projectName.ts`), read from
  `app/public/project.json`, which Loops keeps current when the project is
  renamed. Never type the name into a page or `index.html`'s title.
- The ERB* tables and `__meta__` are the rulebook's bookkeeping: never in the
  app.
- The ERB* tables (`ERBUsers`, `ERBRoles`, `ERBTables`, `ERBFields`,
  `ERBUserStories` ...) are mostly meta tables: what the proposal, the delivery
  plan and the permission matrix are written in. They are real when they are in
  the rulebook and can be used, but they are rarely where a project keeps its
  own things. When the rulebook has a table of its own for something (`Users`
  or `AppUsers` for its people, `ModelTables` for its tables), the project's own
  table is the one the project means: look there first, do not add its people
  or data to an ERB table to make them show up, and do not propose moving the
  app, a picker or sign-in to an ERB table because one exists. Not sure which
  of two tables the project means? Ask.

**Provenance: off by default, and every derived value is still marked.** The
explainer (hover a calculated value for the rule behind it, double-click for
the full chain) is OFF in every app unless the customer turns it on with the
**Provenance switch** in the preview's Status menu, which also picks its
languages (English by default; each extra one adds about 0.65 MB that every
visitor loads). The switch is the app's `public/project.json`
(`"provenance": { "on": true, "languages": ["en"] }`): Loops writes it, the
template's `index.html` reads it, and a publish builds the explainer only
when it is on. Never flip it yourself and never load the explainer another
way. Whatever the switch says, ALWAYS mark every calculated, lookup or
aggregation value a page shows as
`<span data-er-dag="Table.Field" data-er-row={rowKey}>{value}</span>`, with
the rulebook's PascalCase table and field names (`Invoices.AmountOwed`, not
the view's `amount_owed`) and the row's key (the value of its `...Id` field):
harmless when it is off, and the switch works at once when it is turned on
(the hover card then shows the rule AND that row's actual values, down to
what was typed in). Raw fields are not marked. Do not install, build, restyle
or reimplement the explainer, and never build a "proof", "explain" or
drill-down page of your own. When the customer asks where a number came from,
point them to the Provenance switch. When people edit rows in the app, or the
app is older and its hover cards have no witness: read
`~/.claude/skills/effortless-explainer-dag/SKILL.md`, section 10, and do only
that. Details: `app/README.md`, "Provenance".

An app made before the switch (2026-12-10) loads the explainer with its own
`<script src="/rulebook-explainer-dag/...">` tags on every visit; the switch
says so. When the customer asks for the switch to work there: in
`app/index.html` replace the `dag.css` link, the `#explainer-toggle-mount`
div, those script tags and the `init` script with one
`<script data-provenance-loader>` that fetches `/project.json`
(`cache: 'no-store'`) and only when `provenance.on` is true adds the
stylesheet and the mount div, loads `dag-resolver.js`, `routing.js`,
`explainer-dag.js` in that order, calls
`EffortlessExplainer.init({ mode: "modal", mountToggle: "#explainer-toggle-mount" })`,
and after the window's `load` loads `embedded-graph.js` and then calls
`EffortlessExplainer.enhanceCells(document)`; make `src/main.tsx` look up
`window.EffortlessExplainer` at each mutation instead of once; and add
`"provenance": { "on": false, "languages": ["en"] }` to `public/project.json`.

Excel download is the editor's job, not the app's: the editor's Export tab
serves the workbook rulebook-to-xlsx makes on every build. A project can
switch that off in its rulebook (`_meta.erb.modules.excel.enabled: false`, the
editor's Admin switch for that step); the workbook is then made on demand, the
first time it is downloaded after the rules change. Do not add a
download link, proxy or `.env.local` entry for it to `app/`.

A file the APP itself must serve that is made from the rules (the rules as a
page in the customer's languages, the workbook as a download, anything a tool
writes) is a step in this project's own `effortless.json` whose folder is
inside the app's folder, for example `/app/public/rulespeak` with
`rulebook-to-rulespeak -i ../../../effortless-rulebook/effortless-rulebook.json -p languages=en,nl`.
The engine runs those steps by itself, at the tools' current versions: in Dev
within seconds of every change to the rules (and of the step being added), and
in every publish, on the rules being published, before it builds the app. So
Dev and a stage always have today's, and you never run them yourself. Each
step must read the rulebook only (its `-i`). Never copy the editor's files
into the app, never point the app at the editor's `/__tools/` for them, never
delete them to hide that they are old, and never tell the customer it "needs
a platform change": add the step.

Before you say a page is done, prove it compiles. Files that render JSX must
be `.tsx`, and this must print nothing:

```
node "$LOOPS_TSC" --noEmit -p app/tsconfig.json
```

You have no browser tool; the type check plus the API checks are your eyes.

## How to work with the customer

- Make sensible assumptions and state them in one line each; ask a question
  only when two readings would lead to materially different models.
- Keep replies short. The customer sees the preview; describe what changed
  and what to look at, not how the pipeline works.
- When the rulebook builds clean, say so and invite the next change.
- This folder is a person's own working checkout, with work of theirs that is not committed. Never run `git add -A`, `git add .`, `git commit -a`, `git stash`, `git reset`, `git checkout -- .` or `git push`. Commit only the files you changed, by name: `git add -- <files> && git commit -m "<what changed>" -- <files>`. Nothing is ever pushed from here.

## Other people change this project too

A project can be shared, and several people may edit it, each in their own
conversation. Their changes run one at a time, never at the same moment as
yours, but they happen between your turns. So:

- At the start of a turn, read the current rulebook and app; never assume
  they are as you left them.
- A message may begin with a note from Loops listing what others asked for
  since your last turn. Build on those changes.
- If a request contradicts something another person just changed, say so and
  ask which should win, instead of quietly undoing their work.
