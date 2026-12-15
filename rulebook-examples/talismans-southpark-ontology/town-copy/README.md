# A copy of the town: one whole South Park site in one container

`SAAS-PLAN.md` says a signed-in person opens one saved version of their town, and the site starts a thrown-away copy
of the same build, running as that town. This folder is that copy as a Docker image: the app, its three engines and a
Postgres of its own, with nothing outside the container. It is the first piece of step 4 of the plan ("Opening a
house, on this machine"); the front that starts and stops copies is not built yet.

A copy keeps nothing. Its database is made when the container starts and goes with it, so Undo's record and the
versions saved inside a copy cannot outlive it. Stopping the container is a Discard.

## Build

From the project's folder (the build context is the project itself, as it is on disk now):

```bash
docker build -f town-copy/Dockerfile -t southpark-town-copy:dev .
```

The image holds what the project's last `effortless build` wrote (the generated SQL, OWL, TypeScript sources, the
explainer, the documentation pages if they are there). Build the project first; this build does not.
`town-copy/Dockerfile.dockerignore` is a list of what is let in, so a file nobody thought of stays out: no `.env*`,
no `node_modules`, no `.git`, no `.run`, no editor connection files, no tests.

## Run

The image's own town (the rulebook files it was built with):

```bash
docker run -d --name southpark-copy-test -p 127.0.0.1:43700:8080 southpark-town-copy:dev
curl -s http://127.0.0.1:43700/api/health
```

As a town of your own: mount a rulebook JSON and name it. It is laid over the image's two rulebook files before the
app starts, and is the copy's version 1.

```bash
docker run -d --name southpark-copy-test -p 127.0.0.1:43700:8080 \
  -v "$PWD/testing/fixtures/full-town.json:/town/town.json:ro" -e TOWN_FILE=/town/town.json \
  southpark-town-copy:dev
```

`docker logs southpark-copy-test` shows each step of the start with its time, then the app's own lines.
`docker rm -f southpark-copy-test` throws the copy away.

A town file is a rulebook (each table `{ "data": [rows] }`), whole or only its town tables: a version as
`GET /api/rulebook.json` gives it, or `testing/fixtures/full-town.json`. Which tables are a town is the build's own
`__meta__` rows `version-fact-tables` and `version-rule-tables`. The same thing by hand, on any copy of the two files:

```bash
node tools/lay-town.mjs <town.json> [--hub <file>] [--sdlaf <file>]
```

`tools/lay-town.mjs` is a command line over `app/lib/laytown.mjs` (`layTown`), the one function that does it.

## What the start does (`entrypoint.sh`)

1. Makes a fresh Postgres cluster in `/var/lib/southpark/pgdata` and starts it on `127.0.0.1:5432` inside the
   container, trusting only that address. Not synced to disk (`fsync = off`): the data is thrown away anyway.
2. Makes `erb_talismans_southpark_ontology` and `erb_talismans_southpark_sdlaf` and loads each with
   `bash postgres-bootstrap/reset-rulebook-db.sh <url>` in its project folder, as the project's build does
   (`scripts/erb_project.py`, `reset_db`).
3. If `TOWN_FILE` is set, lays that town over the two rulebook files (`node tools/lay-town.mjs`).
4. Becomes the app: `node server.js` in `app/`, with `HOST=0.0.0.0`, `PORT=8080`, `NODE_ENV=production`,
   `DATABASE_URL` and `SDLAF_DATABASE_URL` set to the two databases of step 2.

Every wait has an end (Postgres 30 s, each database 300 s, the town 120 s). A step that fails prints what was
expected and the container exits 1; the app never starts on half a copy.

## Environment variables

| Name | What it does |
| --- | --- |
| `TOWN_FILE` | A path inside the container to the town's rulebook JSON. Unset: the image's own town. Set to a file that is not there: the container stops and says so. |
| `ANTHROPIC_API_KEY` | Read by the app when a Discuss message is sent, as everywhere else. Not in the image. Without it the chat answers that the key is missing; everything else works. |

`HOST`, `PORT`, `NODE_ENV`, `DATABASE_URL` and `SDLAF_DATABASE_URL` are set by the entrypoint whatever the container
was handed: a copy always runs on its own databases. Everything else `app/server.js` reads keeps its default.

## What is inside

- Debian bookworm with Node 20 (`node:20-bookworm-slim`, the base a published stage runs in), running as the user
  `node`, with `tini` as PID 1.
- Postgres 15 (Debian's package), started by the entrypoint.
- Python 3.11 with `rdflib`, `pyoxigraph`, `pyshacl` and `owlrl` at pinned versions, in `/opt/southpark-python`,
  first on `PATH`. The app's own check (`import rdflib, pyoxigraph, pyshacl, owlrl`) passes, so it installs nothing.
- The project at `/srv/site/rulebook-examples/talismans-southpark-ontology`, with no repository around it: the app
  takes its own copies of the platform's Python (`app/platform/`), as on a published stage.
- `app/node_modules` from `npm ci` (express, pg, and the effortless CLI with Linux's binary).
- `effortless-typescript/dist/` for both rulebooks (her ontology's and the town model's), compiled while the image
  is built from the generated sources. With `NODE_ENV=production` the app never compiles.
- `curl`, `inotify-tools` and `psmisc`: with the CLI and Postgres, the commands `edit-rulebook.sh --host` asks for.

Nothing is downloaded or compiled when a copy starts or computes. On 2026-12-14 a copy started with
`--network none` answered every page, computed the town on all three engines, compared them (no cell differed), read
the town as an ontology, and took a write.

Measured on that day, on a Mac with Docker Desktop (arm64): the image is 1.1 GB (0.4 GB of it Postgres, Python and
their libraries, 0.25 GB the Node base, 50 MB the two documentation pages); a copy answers `/api/health` 2 to 3 s
after `docker run`, with or without a town; it uses about 80 MiB before its first page and 95 to 170 MiB idle after
use; its peak, comparing the three engines on the tests' town three times over, was 432 MiB.

## What is not in it yet

- **The town by a request.** The plan has the front post the version's rulebook to a copy that is already running,
  guarded by a token made for that one copy. Today the town is a file named at the start.
- **Running as a town.** The switch that hides the version picker and everything else that belongs to the front,
  and Save telling the page around the copy that it saved. A copy today is the whole site as it is on this machine.
- **The concept rulebook file with a town.** `layTown` writes the ontology's file and the town model's, not
  `concept-rulebook/talismans-southpark-ontology-concepts.json`. A copy started with a town says that file "already
  said something other than the rulebook" until `POST /api/concepts/write-file` is called once (the app's own route;
  the rows are version 1 and saved at that moment, which is what it asks for).
- **The rulebook editors.** The commands they need are in the image and the app serves them under `/editor/<form>/`
  (there is no Docker in a copy), but starting one has not been tried here: each start runs the editor's own build
  against the hosted catalog and two `npm install`s, so it needs the network and takes minutes.
- **HermiT (Ask HermiT).** No Java and no ROBOT in the image. Asked in a copy with network, the app downloads a JRE
  and `robot.jar` into `/tmp/southpark-robot` (minutes, and gone with the copy); with no network it says it cannot.
  To bake it in: a Java 17 runtime and the pinned `robot-v1.9.11.jar` (the checksum is in
  `app/platform/execution-substrates/owl/take-test.py`) in a folder named by `ROBOT_LOCAL_HOME`, laid out as that
  script looks for them (`jre/**/bin/java` and the jar beside it). About 200 MB more, and a JVM's memory when asked.
- **Excel, LinkML and Rebuild.** Excel and LinkML call the hosted catalog tools through the CLI, so they need the
  network. The header's Rebuild needs the whole repository and the local tool bus; it cannot work in a copy.
- **Control Plane.** Nothing here is pushed anywhere. On Control Plane a copy would be this image as a workload.

## Who starts a copy

The site itself, run as the front (`./start.sh --front`, or `TOWN_COPY_START` and `TOWN_COPY_STOP` in its environment):
`app/lib/copies.mjs` runs the start command with the copy's id, port and the three things only that copy and the front
know (`TOWN_TOKEN`, `TOWN_TICKET`, `TOWN_FRONT_ORIGIN`) in its environment, hands the copy its town (`POST /api/town`),
and runs the stop command when the house is closed or nobody has looked at it for ten minutes.

| Where | Start | Stop | State |
| --- | --- | --- | --- |
| Docker on this machine | `town-copy/start-copy.sh` | `town-copy/stop-copy.sh` | In use (`./start.sh --front`) |
| Control Plane | `town-copy/cpln/start-copy.mjs` | `town-copy/cpln/stop-copy.mjs` | Written, **not yet run** against Control Plane |
| A process (tests only) | `testing/app/copy-as-process/start-copy.mjs` | `…/stop-copy.mjs` | `testing/app/front.test.mjs` |

On Control Plane the front also needs, as settings of its stage: `TOWN_COPY_CPLN_TOKEN` (a Secret: a service-account
key that may make and delete workloads in one GVC), `TOWN_COPY_CPLN_ORG`, `TOWN_COPY_CPLN_GVC`, `TOWN_COPY_IMAGE` (this
image built for `linux/amd64` and pushed to the org's registry) and, since a workload pulls its image before it
answers, `TOWN_COPY_START_LIMIT_MS`.
