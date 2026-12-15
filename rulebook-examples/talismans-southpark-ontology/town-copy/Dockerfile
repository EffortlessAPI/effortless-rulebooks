# syntax=docker/dockerfile:1
# One whole copy of the South Park site, self-contained: the app, its three engines and a Postgres of its own.
# SAAS-PLAN.md: a signed-in person opens one saved version of their town, and the site starts a thrown-away copy of
# the same build, running as that town. This is that copy. See town-copy/README.md.
#
# Build it from the project's folder (the build context is the project itself; town-copy/Dockerfile.dockerignore
# says what of it goes in):
#
#   docker build -f town-copy/Dockerfile -t southpark-town-copy:dev .
#
# The same base as the image a published stage runs in (effortlessapi-www effortless-app-runtime: node:20-bookworm-slim)
# and the same system packages as its tool catalog (python3, postgresql, curl, inotify-tools, psmisc), so what runs
# here runs there.
FROM node:20-bookworm-slim

# Postgres (Debian's layout, /usr/lib/postgresql/<n>/bin, which edit-rulebook.sh --host also expects), Python, and what
# the rulebook editors need to run without Docker (curl, inotifywait, fuser). No cluster is made here: the entrypoint
# makes a fresh one at every start, as the user the container runs as. tini is PID 1: it passes a stop on to the app
# and collects what the app's children leave behind.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates postgresql-common \
    && sed -ri 's/^#?\s*create_main_cluster\s*=.*/create_main_cluster = false/' /etc/postgresql-common/createcluster.conf \
    && grep -qx 'create_main_cluster = false' /etc/postgresql-common/createcluster.conf \
    && apt-get install -y --no-install-recommends postgresql postgresql-contrib python3 python3-venv tzdata curl inotify-tools psmisc tini \
    && rm -rf /var/lib/apt/lists/*

# The Python packages of the OWL engine (rdflib, pyoxigraph) and of the town as an ontology (pyshacl, owlrl), in a
# Python of their own that is the `python3` on PATH. The app asks `python3 -c 'import rdflib, pyoxigraph, pyshacl, owlrl'`
# (app/lib/engines.mjs ensurePythonPackages) and installs them from PyPI into the temporary folder only when that
# fails: here it never fails, so nothing is installed when a copy runs. The versions are the ones the app installed
# on the machine this image was first built on (2026-12-14).
RUN python3 -m venv /opt/southpark-python \
    && /opt/southpark-python/bin/pip install --no-cache-dir --disable-pip-version-check \
       rdflib==7.6.0 pyoxigraph==0.5.14 pyshacl==0.40.2 owlrl==7.6.2 \
    && /opt/southpark-python/bin/python3 -c 'import rdflib, pyoxigraph, pyshacl, owlrl'
ENV PATH=/opt/southpark-python/bin:$PATH

# The project at its own path in the repository, with no repository around it: the app looks for the platform's Python
# two folders up (orchestration/live_substrates.py, orchestration/ontology_form.py, scripts/rulebook_layout.py), finds
# none, and takes its own copies in app/platform/ (engines.mjs liveRoot, concepts.mjs) and its own layout (hub.mjs
# layOutInNode). A published stage has the same shape.
ENV SOUTHPARK_PROJECT=/srv/site/rulebook-examples/talismans-southpark-ontology
RUN mkdir -p "$SOUTHPARK_PROJECT" /var/lib/southpark && chown -R node:node /srv/site /var/lib/southpark
USER node
WORKDIR $SOUTHPARK_PROJECT

# The generated TypeScript of both rulebooks (her ontology's and the town model's), compiled here from the sources the
# build wrote, so dist/ is there and is these sources' (the town model's dist/ is not committed). With
# NODE_ENV=production and dist/ present the app never compiles (engines.mjs TypeScriptSdkEngine.load). The compiler is
# removed afterwards: dist/ imports nothing but Node's own modules.
COPY --chown=node:node effortless-typescript/package.json effortless-typescript/package-lock.json effortless-typescript/tsconfig.json effortless-typescript/erb_sdk.ts effortless-typescript/erb_runtime.ts effortless-typescript/main.ts effortless-typescript/
RUN cd effortless-typescript \
    && npm ci --include=dev --no-audit --no-fund \
    && npm run build \
    && test -f dist/erb_sdk.js && test -f dist/erb_runtime.js \
    && rm -rf node_modules /home/node/.npm
COPY --chown=node:node talismans-southpark-sdlaf/effortless-typescript/package.json talismans-southpark-sdlaf/effortless-typescript/package-lock.json talismans-southpark-sdlaf/effortless-typescript/tsconfig.json talismans-southpark-sdlaf/effortless-typescript/erb_sdk.ts talismans-southpark-sdlaf/effortless-typescript/erb_runtime.ts talismans-southpark-sdlaf/effortless-typescript/main.ts talismans-southpark-sdlaf/effortless-typescript/
RUN cd talismans-southpark-sdlaf/effortless-typescript \
    && npm ci --include=dev --no-audit --no-fund \
    && npm run build \
    && test -f dist/erb_sdk.js && test -f dist/erb_runtime.js \
    && rm -rf node_modules /home/node/.npm

# The app's packages (express, pg and the effortless CLI with this platform's binary), exactly as its lock file says.
COPY --chown=node:node app/package.json app/package-lock.json app/
RUN cd app && npm ci --omit=dev --no-audit --no-fund && rm -rf /home/node/.npm

# The rest of the project, as Dockerfile.dockerignore lets it in (no node_modules, no dist/, no .env*, no state of
# this machine).
COPY --chown=node:node . .

# Checked while the image is built, so a copy never finds out at its start: what the app reads is there, the two
# TypeScript builds load and have evaluate(), and the platform's Python is NOT around the project (the app's own
# copies are the ones taken).
RUN set -e; \
    for f in app/server.js app/lib/laytown.mjs tools/lay-town.mjs town-copy/entrypoint.sh \
             effortless-rulebook/effortless-rulebook.json \
             talismans-southpark-sdlaf/effortless-rulebook/talismans-southpark-sdlaf-rulebook.json \
             postgres-bootstrap/reset-rulebook-db.sh talismans-southpark-sdlaf/postgres-bootstrap/reset-rulebook-db.sh \
             app/platform/orchestration/live_substrates.py app/platform/orchestration/ontology_form.py \
             effortless-owl/src/ontology.owl talismans-southpark-sdlaf/effortless-owl/src/ontology.owl \
             talismans-southpark-sdlaf/ontology/runtime/rulebook_to_ontology.py \
             explainer/rulebook-explainer-dag/explainer-dag.js; do \
      test -f "$f" || { echo "ERROR: $f is not in the image: build the project (effortless build) before building this image" >&2; exit 1; }; \
    done; \
    test ! -e ../../orchestration || { echo "ERROR: /srv/site/orchestration exists: the app would take it for the repository" >&2; exit 1; }; \
    test ! -e ../../scripts || { echo "ERROR: /srv/site/scripts exists: the app would take it for the repository" >&2; exit 1; }; \
    if find . -name '.env*' -not -path './app/node_modules/*' | grep -q .; then echo "ERROR: a .env file is in the image" >&2; exit 1; fi; \
    for d in effortless-typescript talismans-southpark-sdlaf/effortless-typescript; do \
      node -e "import(process.argv[1]).then((m) => { if (typeof m.evaluate !== 'function') { console.error('ERROR: ' + process.argv[1] + ' has no evaluate()'); process.exit(1); } })" "$PWD/$d/dist/erb_sdk.js"; \
    done; \
    app/node_modules/.bin/effortless -version | grep -q . || { echo "ERROR: the effortless CLI (app/node_modules/.bin/effortless) does not run in this image: Excel, LinkML and the rulebook editors need it" >&2; exit 1; }; \
    rm -rf /home/node/.effortless /home/node/.ssotme

ENV NODE_ENV=production
EXPOSE 8080
ENTRYPOINT ["/usr/bin/tini", "--", "bash", "/srv/site/rulebook-examples/talismans-southpark-ontology/town-copy/entrypoint.sh"]
