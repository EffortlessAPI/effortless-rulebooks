# talismans-southpark-ontology

This project follows the Effortless Rulebook (ERB) methodology. Load the
`effortless-orchestrator` skill first, and read the repo root's `CLAUDE.md`.

## What this project is

Jessica Talisman's interactive South Park Ontology Explainer
(https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/, companion to her
article https://jessicatalisman.substack.com/p/what-is-an-ontology), rebuilt on one
rulebook: `effortless-rulebook/effortless-rulebook.json`. The page in
`app/` looks and behaves like hers and can be computed by three interchangeable engines
(Postgres views, generated TypeScript, generated OWL and SHACL rules). Around it sit the
rulebook tools: an admin over every table, Save as versions (version 1 is the rulebook file), Excel export
and import, the generated rulebook editor, the explainer, and live conformance between the
engines. The README is the user-facing account; this file is how to work on it.

## Her page is the reference

**The tests run on demand, not after every change** (owner, 2026-11-29: "We don't need to run the app
tests on every change. The tests can be on demand, or when needed."). Run the one test that covers what
you changed, when you are about to commit it or when the owner asks; never the whole suite after each
edit.

**You may always stop, build, test and start the app on this machine** (owner, 2026-12-07: "you should ALWAYS be
able to restart the app. That's what debugging is for. We're on localhost."). A running app on 43210 is never a
reason to hold back a build or a test, and never something to ask about: stop it, do the work, and start it again
with `./start.sh` in the foreground (a detached one is refused by Postgres.app). Say in your report that you
restarted it. Until this date this file said never to test while the owner was using the app, and a session waited
on him. This is about this machine only: a published stage is production and needs his yes.

- `node testing/her-app/compare-app-with-her-app.mjs --engine=all` runs her whole page
  script against a stub document and this project's real server side by side, gives both
  the same random clicks (including names and values the rulebook has never seen), and
  fails on the first screen that differs, once per engine. Run it when a change could make
  her page and this one differ.
- `node testing/her-app/compare-with-her-app.mjs` runs her reasoner and the Postgres views
  through 224 fact-and-rule states.
- `node --test testing/app/app.test.mjs` covers what her page cannot do (admin edits, Save,
  the candidate generator), on each engine, and the Excel round trip (export, edit one cell,
  import) through the catalog's `rulebook-to-xlsx` and `xlsx-to-rulebook`.
- `node --test testing/app/readme.test.mjs` holds the README to the rulebook: the counts it states (individuals,
  properties, rules, each table's rows, what a new name adds, the rounds, the local tools) and every file it links to.
  A reviewer found the README saying five rules while the rulebook had seven (2026-12-01): a number in the README
  that the rulebook can answer is checked there, never left to be remembered.
- `node --test testing/app/rounds.test.mjs` holds the reasoning beyond what her page wires (see
  "Every rule, in rounds, and a count of what is left"): a rule reading another rule's conclusion,
  an ancestor six generations away, and a wiring that needs more rounds than there are, on each engine.
- `node --test testing/app/admin-page.test.mjs` drives the admin page itself in headless Chrome
  (`testing/app/browser.mjs`): what a person does with the mouse, not only what the API accepts.
  A page behaviour that broke goes there.
- `node --test testing/app/two-rulebooks.test.mjs` holds the SDLAF model to this rulebook (see
  "Four tabs, four sides of one town"), and `node --test testing/app/town-page.test.mjs` drives the model's
  page in headless Chrome.
- The tests download her page each time, so they also report when her page changes. When
  her page and the rulebook disagree, the rulebook is wrong until shown otherwise: read
  her page's script (one inline script) before changing a rule.
- The app tests use databases of their own and a temporary copy of the rulebook
  (`RULEBOOK_PATH`). `erb_talismans_southpark_ontology_test` is loaded from the build, and each
  app a test starts runs on a copy of it named for its port (`freshDatabase` in
  `testing/her-app/lib.mjs`): the app keeps its versions in its database, so two apps on one
  would number each other's Saves. `loadDatabase` makes one again the way a build does.
  `compare-with-her-app.mjs` writes the project's own database directly: stop the app before running it.

## The app holds no rules, on any engine

- `app/lib/workspace.mjs` holds the stored rows as they are now. Every write goes there.
- `app/lib/engines.mjs` computes everything else: Postgres reads `vw_*` views over the
  mirrored rows; TypeScript imports the generated SDK (`effortless-typescript/dist/erb_sdk.js`)
  into the server and calls its `evaluate(rows)` on the live rows, in-process (owner,
  2026-11-26: a TypeScript engine that went through Python defeated the point, which is
  that the ontology simply runs wherever it is needed); OWL runs the generated rules through
  the platform's `orchestration/live_substrates.py`. An engine is a row of the rulebook's
  `Engines` table plus an entry in `engines.mjs`.
- `app/lib/explainer.mjs` and `app/server.js` read computed values from the engine and
  stored values from the workspace. A conclusion, card, alert, count, button state, label,
  layout or "next number" the page uses is always a field or a row. If a behaviour needs
  code that decides something about facts or rules, the rulebook is missing a field: add it
  there, and it then works on all three engines.
- What the app may do itself is presentation and plumbing: drawing, dragging, selection,
  sorting rows for display, interpreting a button's declared baseline and changes
  (`runScenario`), and giving a new name its rows.
- **The time shown beside an engine is the engine's own time to compute the rows**:
  `engine.tookMs(started)` on a page, `engine.lastMs` in Compare. TypeScript and OWL compute
  every table at once and keep the answer until a row changes, so timing the read
  (`Date.now() - started`) shows about 1 ms for a computation that took 100 or 1500. Found
  twice: Compare (2026-11-26) and both pages (2026-11-28, when "1 ms" on the model's page made
  it look as if those engines did not run). A test in `testing/app/app.test.mjs` holds each.
- **An answer is laid over the rows it was computed from** (2026-12-13). `townView` (`server.js`) reads the stored rows and asks the
  request's engine for everything else; Postgres takes a second and the rules engine longer, and the pages ask every few seconds, so
  a change can land while the engine works. The rows read afterwards then held a row the answer had never seen, and the street said
  in red "The engine computed no row Shelly|attends|SouthParkElementary of Enrollments". When the workspace's `version` moved while
  the engine worked, the engine is asked again. A new route that lays an engine's answers over stored rows does the same.
  `node --test testing/app/answers-are-for-the-rows.test.mjs` holds it on Postgres and on the rules.
- **Readings of Postgres that overlap are one reading** (2026-12-13). Postgres keeps no answer: every asking reads every view (43 of
  them for the ontology). The street asks every few seconds, the graph and the header ask too, and each began a reading of its own;
  on a busy machine a reading took longer than the pages wait, they piled up, and the graph showed a change a quarter of a minute
  after the street. `PostgresEngine.answers()` now shares a reading among the askings that arrive while it runs, for the same rows
  (the workspace's `version`); when it ends nothing is kept. Never turn that into an answer kept between askings.
  `node --test testing/app/postgres-reads-are-shared.test.mjs`.
- **Her page's record summary stands when its subject has left town** (2026-12-13). `recordSummary` (`lib/explainer.mjs`) summarises
  what is stated about the thing `PageTexts` `record-subject` names (Stan). Anybody can leave town now, Stan too; with him gone it
  threw, so tab 1 had nothing to show and the conversation's `describe_town` (which reads that page) answered with an error about
  Stan: an assistant asked to build a town from nothing said so on camera. Nothing is stated about somebody who is not here, and the
  summary says that in its usual words. `node --test testing/app/discuss-empty-town.test.mjs` (the model is stood in for).
- **While the app runs, its databases hold the app's rows, not the file's.** A build's database
  step and any reset drop a project's tables and load them from the rulebook file. The Postgres
  engine sees that a table it filled is no longer the one there (`filled` in `engines.mjs`) and
  mirrors the live rows again; until 2026-11-28 it went on answering for the file's rows, without
  a word. So anything that needs the file's rows in a project's own database
  (`compare-with-her-app.mjs`, a conformance grade) still needs the app stopped; the tests keep
  databases of their own.
- Do not add another way to run a substrate, compare values, or write the rulebook.
  TypeScript is computed by the SDK's own `evaluate()`, which is the same computation
  (`erbCompute` in `erb_runtime.ts`) the conformance runner `main.ts` performs; a fix to
  how TypeScript computes goes in the `rulebook-to-typescript` tool, never in the app.
  Running OWL on live rows and comparing answers belong in
  `orchestration/live_substrates.py` (it reuses the harness's runner contract, OWL runner
  and `compare_values`); writing the rulebook file belongs in `app/lib/hub.mjs`.

## Open world: a fact is TRUE or not known, never FALSE (2026-11-27)

Her page: "Removing a statement alone does not say that its opposite is true." `Statements.Holds`,
`HoldsBeforeChain`, `HoldsBeforeTyping` and `IsConclusion` are `IF(<condition>, TRUE())`: TRUE when stated or
concluded, blank (not known) otherwise. Never write a formula that makes a fact about the cast FALSE. A
predicate still reads a blank as FALSE (`erbBlankLogic=coerce`, kept on purpose: a premise that is not known never
fires a rule, exactly as in her reasoner). `normalize()` in `app/lib/engines.mjs` keeps a blank boolean blank (null).
`node --test testing/app/open-world.test.mjs` holds it on every engine.

## Candidate rows are data, with one generator

`Statements`, `Firings` and `DisjointChecks` hold every candidate over the cast.
`app/lib/candidates.mjs` is the only code that decides which candidate rows exist; a test
proves the rulebook file's own candidates are exactly its output. Anything that adds or
removes a thing, a literal fact, a property or a property axiom must call `syncCandidates`
afterwards (the admin's write path and the Add fact form do). After editing `Things`,
`Properties` or `PropertyAxioms` in the rulebook FILE by hand, run `node tools/sync-candidates.mjs`
(`--check` says what would change): an axiom with no candidate rows concludes nothing, without a word.

## Every rule, in rounds, and a count of what is left (2026-12-01)

Her page's reasoner is a loop: apply every rule to everything known, again, until nothing is new. A
rulebook's fields form a DAG, so the loop is unrolled: `Firings.FiredInRound<n>Unit` reads the premises'
`HoldsAfterRound<n-1>`, `Statements.CountOfFiringsInRound<n>` counts them, and a fact holds after round n when
it is in effect or that count is not zero (`HoldsAfterRound1` and `2`; the third is `Holds`: three rounds since
2026-12-08, owner: "we're only ever using 3"). A rule application
that fires in one round fires in every later one, so no round reads the same fact's earlier "holds": what the
explainer opens behind a conclusion is its rule application and its premises, never a ladder of rounds. There is no stratum by kind of rule any more: until this date inverse and symmetric
ran first, then the chain, then domain and range, and wiring that fed an earlier stratum (an inverse
of a symmetric property, a chain over a chained property) gave a wrong answer in silence.

- **`Graphs.IsComplete` is the proof that nothing was passed over.** `Firings.PendingUnit` is 1 when a
  rule is on, its premises hold and its conclusion does not; `Graphs.CountOfPendingConclusions` counts
  the facts so missed. Zero means the facts that hold are closed under every rule that is on: exactly
  what the stated facts entail. Not zero is said on every engine and on the page (`incomplete-note`):
  never make a page that shows conclusions without it, and never "fix" a red count by hiding it. More
  rounds are more fields: `python3 tools/set-rounds.py 8` writes them (five fields a round, the Postgres
  step's `memo_fields`, and `Graphs.Rounds`, the number the page's wording reads), and the town's
  Transitive rule to the same number (`Ancestries`, `AncestryPaths`); then build the town and this project.
  Never write a round's fields by hand, and never give the two different numbers.
- **A two-premise rule doubles its reach each round** (both premises may be conclusions), so a
  transitive property reaches 2^(n-1) links by round n: an ancestor four parents away at the outside, three when a
  link is stated from the child's end (the Inverse rule takes a round). The town's rounds reach 2^n links.
- **Her order is kept.** `Firings.Round` is the round an application first fires in, and `OrderKey` /
  `SnapPosition` place a conclusion where her loop finds it. Her five rules never conclude anything
  after round 2, so her cards are in her order exactly; later rounds are ordered by round, then by
  the fact's own sort order. `OrderKey` must stay under 2^53: a round is 10^15.
- **No rule concludes that a thing is linked to itself** (her reasoner refuses those: `add` returns
  when subject and object are the same). OWL does conclude such links, and what follows from them.
  That is the one place this ontology and an OWL reasoner part ways, and it is written down in the
  README and counted by the reasoner test, never hidden. It is decided (owner, 2026-12-01, asked whether
  to keep her rule or conclude self links like OWL: "just follow hers"): do not add self links, and do
  not offer to.

## What this rebuild added to her ontology (2026-12-01)

Her page has five rules, ten properties and no links to other vocabularies. Three things were added,
each marked as ours wherever it shows:

- **Two rules**, `subproperty` (`rdfs:subPropertyOf`: a `PropertyAxioms` row of kind `subproperty`,
  `Property` the narrower, `First` the broader) and `transitive` (`Properties.IsTransitive`). They are
  `Rules` rows with `IsAddition` TRUE, switched off like her five. The page API gives her five as
  `rules` and these as `addedRules`; tab 1 draws them inside her rules card under an `effortless-tag`,
  and a conclusion one of them drew is an `effortless-note`. Never put an added rule in `rules`: the
  comparison with her page reads that list.
- **`isAncestorOf`**: transitive, with `isParentOf` a subproperty of it. Her grandparent chain is
  untouched.
- **`Vocabularies` and `VocabularyLinks`**: a term her own Turtle model defines is written with her IRI
  (Relation `is`); every other term is in this ontology's own namespace (`__meta__` `model_namespace`,
  served from `docs/ns/southpark/` by GitHub Pages) and may be linked to schema.org, FOAF or
  RELATIONSHIP by a row whose `Relation` is the predicate. Before adding a link, read the outside
  term's own definition and check which way it points. RELATIONSHIP's family terms (`parentOf`, `childOf`,
  `grandparentOf`, `ancestorOf`) are NOT linked: the vocabulary words them from opposite sides, so whichever
  reading is taken one of them is reversed (an ontologist's review caught `ancestorOf`, linked until 2026-12-03).
  Link only a term whose own definition settles its direction; a symmetric one (`spouseOf`, `friendOf`) is safe.

## The ontology as real OWL, and HermiT's reading of it (2026-12-01)

Three engines agreeing proves three compilers faithful to one set of formulas, not that the formulas are right.
So the ontology is also written as the OWL an ontologist opens, and a reasoner that knows nothing of this project
is asked the same questions.

- **One writer and reader, the platform's**: `orchestration/ontology_owl.py` (`to_owl`, `from_owl`; the tools
  `oss-ontology-rulebook-to-owl` and `oss-owl-to-ontology-rulebook`). `app/lib/owl.mjs` hands it the live rows with
  the request's engine's `IsInEffect`, the way `concepts.mjs` hands the mapping its rows, and an import ends in
  `concepts.load` (`ws.replaceAll` and `syncCandidates`): one store. Never write Turtle in the app, and never parse it there.
- **Three places hold the same file**: `ontology/effortless-rulebook.ttl` (the build step `ontologytoowl`),
  `docs/ns/southpark/southpark.ttl` beside `index.html` (what answers at the ontology's namespace IRI, served by
  GitHub Pages: `python3 tools/publish-namespace.py` after a build that changed a thing, property, axiom, link or
  stated fact), and the app's download from the live rows. `testing/app/owl.test.mjs` fails when the first two are
  not the export of the committed rulebook.
- **Her terms keep her IRIs; ours are never coined in her namespace.** `VocabularyLinks` Relation `is` says a term
  IS her term. A thing or property a reader adds is in this ontology's own namespace (`__meta__` `model_namespace`).
- **The import is the whole ontology**: what the file does not name goes, and what the model cannot hold refuses
  the whole file. It arrives as unsaved changes, like an Excel import, so it can be reviewed and discarded.
- **Ask HermiT** (`POST /api/owl/check`, `orchestration/owl_reasoner.py`): the export with only the axioms of the
  rules that are on (`to_owl(switched=True)`), reasoned by HermiT through ROBOT in Docker (the harness's own
  runner), held against the engine's `Statements.Holds`. HermiT is the answer key, never an engine: nothing it
  says goes into the rows. Its words are `owl-check-*` in `PageTexts`. The comparison applies no rule: a fact that
  may follow from a self link is listed as that, and `testing/app/owl-reasoner.test.mjs` proves it by stating
  those links here and asking again.
- **Where there is no Docker (a published site) HermiT runs as a Java process** (2026-12-07): the runner
  (`take-test.py`, `_robot`) fetches a private JRE (Temurin 17, from Adoptium) and the pinned `robot.jar` (v1.9.11,
  sha256 checked) once into `southpark-robot/` of the temporary folder and runs ROBOT on it; the first Ask HermiT
  there takes the download. Docker stays the way wherever it is installed with the image (`ROBOT_FORCE_LOCAL=1` takes
  the Java one, for a test). It needs the stage to reach github.com and api.adoptium.net.
- `node --test testing/app/owl.test.mjs` (the file out and back in) and `node --test testing/app/owl-reasoner.test.mjs`
  (random towns, every rule, axioms the seed lacks; a few minutes; skipped with the reason when HermiT is not
  there). `python3 ../../scripts/tests/test_ontology_owl.py` and `test_owl_reasoner.py` hold the platform's side.

## Each form out to a file format and back: Excel and LinkML (2026-12-06)

`FORMS` in `app/server.js` is the one description of each form a catalog tool is handed (the ontology form, the
concept form, the town's model): `rulebook(engine)` is its live rows as a rulebook, `take(...)` loads a rulebook a
tool wrote back, the form's own way, as unsaved changes. Every format's routes are made from it in one loop. Until
this date the Excel export and import were written out three times, once per form.

- **Excel**: `rulebook-to-xlsx` and `xlsx-to-rulebook`. **LinkML**: `rulebook-to-linkml` (the form as a LinkML
  schema and its rows as LinkML data, two downloads of one job: `?file=schema|data`) and `linkml-to-rulebook`
  (handed LinkML data and the live rulebook: the data is the whole data, laid in place of the rows). The mapping is
  the catalog tool's (Versioned-Stable-SSoTme-Tools, `tools/effortless/rulebook-to-linkml`, held there to LinkML's
  own validator): never read or write LinkML in the app.
- **A new format is two tools named in that loop**, with its words in `PageTexts` (`linkml-*`; the model's own two
  are `imported-linkml` and `import-stale-linkml` in the town's `PageTexts`) and a `RulebookTools` row for each
  form. Never add a format's routes to one form by hand.
- **A formula is carried, never translated**: LinkML has no lookup across classes and no aggregation, so each
  derived field is an attribute with `erb:formula` and `erb:fieldType`. Do not ask the tool for `equals_expression`:
  a formula translated in part would be a fourth engine that nothing grades.
- `linkml/` (and `talismans-southpark-sdlaf/linkml/`) is the build step `rulebooktolinkml`: the schema alone
  (`-p data=none`), a build output.
- `node --test testing/app/linkml.test.mjs` holds the three forms and the header's controls.

## This rulebook is also the definition of the ontology form

`orchestration/ontology_form.py` (the tools `oss-rulebook-to-ontology-rulebook` and `oss-ontology-rulebook-to-rulebook`)
reads the model tables here (`Graphs`, `Rules`, `FiringKinds`, `Things`, `Portraits`, `PortraitAliases`, `Properties`,
`PropertyAxioms`, `Statements`, `Firings`, `DisjointChecks`) as the shape any rulebook is written into. After changing
any of their fields, run `python3 ../../scripts/tests/test_ontology_form.py` from here. `Vocabularies` and `VocabularyLinks` are
not concepts: the mapping keeps them as the base has them, less the links of a thing or property that is gone.

## The concept form is a view of the same rows, never a second store

`/concepts.html` shows the live rows as their concept rulebook (a table of individuals, a
table per class, a table or a column per property, `ERBTables` and `ERBFields`) and edits
them there. See "Two forms of one rulebook" in the README.

- **The mapping is the platform's.** `orchestration/ontology_form.py` decides what a
  concept table is, makes a class's and a property's table (`edit_concepts`), and turns a
  concept rulebook back into ontology rows (`inject` over a base). `app/lib/concepts.mjs`
  hands it the live rows and loads the answer; `app/public/concepts.js` sends the mapping's
  own edits (`{ op: 'addClass' | 'addProperty' | 'addColumn' | 'retarget' | 'patch' | ... }`).
  Never decide in the app what a table is, and never shape a concept table there.
- **Nothing is computed for it.** The mapping needs which facts are in effect and the next
  numbers a new fact takes. `concepts.mjs` reads `Statements.IsInEffect` and the `Graphs`
  next numbers from the request's engine and hands them over.
- **One store.** A concept edit ends in `ws.replaceAll` and `syncCandidates`, like an Excel
  import. Do not keep a concept document in the server between requests.
- **Vocabulary is tables and rows.** What structure cannot say goes in `ERBTables` and
  `ERBFields`; `__meta__` says only which form the document is in.
- **`ERBTables` and `ERBFields` are the platform's Schema module** (one row per table, one
  per field, the module's own columns first), with the ontology's attributes as further
  columns. Rows about other tables and fields are the mirror; the mapping reads only the rows
  of classes, properties and property columns.
- **The concept rulebook is also a file**, `concept-rulebook/talismans-southpark-ontology-concepts.json`:
  a build output (the `concept-rulebook` step runs `scripts/extract-concept-rulebook.py`): the
  concept form of version 1, which Make v1 also writes (Save never does). An editor's Save of it
  that the app takes in is the next version, in the database; `conceptFileVersion` in `server.js`
  is the version the file is the form of. Never edit it by hand as if it were the hub: an edit there counts only
  when the app takes the file in (by itself after its rulebook editor's Save, see Rules; or
  `POST /api/concepts/load-file`). A test fails when the
  committed file no longer matches the hub; run the step again.
- **Its rulebook editor** is a second container on ports 43621 (API), 43622 (UI), 43623
  (Postgres), generated into `concept-rulebook/` like the first one in `effortless-rulebook/`.
  The concept form's link starts it (`./start.sh --concept-editor` by hand).
- **Both forms have the same tools, each made from its own rulebook.** A `RulebookTools` row
  says which form it is about (`Form`: `ontology` or `concept`); `GET /api/tools?form=` gives
  one form's list and `toolList` (in `admin-shared.js`) draws it in the header's More menu. The
  concept rulebook's documentation and explainer are build steps on the concept file
  (`conceptrulebooktorulespeak`, `conceptrulebooktoexplainerdag`, `conceptexplainertypescript`,
  after `concept-rulebook`), served under `/concept-rulebook/`. A tool added for one form is
  added for the other: a test fails when the two lists differ by name, or when a listed link
  does not answer.
- Its wording is `concepts-*` in `PageTexts`. `node --test testing/app/concepts.test.mjs`
  covers it on each engine, through Excel and through the file;
  `python3 ../../scripts/tests/test_ontology_form.py` covers the mapping.

## The town model is the whole truth; her ontology is one projection of it (2026-12-02)

Owner, 2026-12-02: "the town model is the whole truth". Tab 4's town model (`talismans-southpark-sdlaf/`) says what
each of its tables and fields is in the ontology, in its own `ERBTables` and `ERBFields` rows (Parenthoods is the
property isParentOf with the inverse isChildOf, a subproperty of isAncestorOf and disjoint with isSpouseOf; Marriages
and Friendships are symmetric; Grandparenthoods is the chain; Ancestries is transitive; the grade and role records
state their rows switched on). Its build step `rulebooktoontology` runs the catalog tool `rulebook-to-ontology`,
which writes `talismans-southpark-sdlaf/ontology/` (OWL, SHACL, both forms, and the tool's runtime).
`testing/ontology/test_town_is_her_ontology.py` holds that the town's OWL contains every triple of her ontology's
(`ontology/effortless-rulebook.ttl`); what the town says beyond it is named in the test (today: `hasAge` is
functional, one cell). `testing/ontology/test_town_big_school_hermit.py` holds the big school's OWL definition to HermiT
(through the platform's `owl_reasoner.reason`): two distinct students are not a BigSchool, three are (each a BigSchoolStudent),
and three names not declared distinct are not, which is why the file declares the town's individuals `owl:AllDifferent`. `testing/ontology/test_big_school_follows_setting.py` holds that the three is the setting itself (`Reasoning.BigSchoolMinSize`, a school with at least that many students is big; `ERBFields` `MinCountFrom`), read each time the file is made: the build's own runtime, handed the town with the setting at 3, 5 and 1, writes 3, 5 and 1 (until 2026-12-10 it was "more than 3", four). A change to what the town says in the ontology is a row of ERBTables or ERBFields, never code.

Tab 4's "The town as an ontology" (`app/lib/town-ontology.mjs`, `/api/sdlaf/ontology*`) runs that runtime over the
LIVE rows: the properties with their axioms and where each came from, the open-world reading (OWL 2 RL, owlrl) and
the closed-world one (SHACL over the rows in hand, before and after the conclusions), and the `WorldCases` rows of
the town: each makes its `Edits` on a copy and asks both readings. Its words are the town's `PageTexts`.
`node --test testing/app/town-ontology.test.mjs` holds it.

**The town's file is where the facts come from.** The project's build starts with the step `townfacts`
(`talismans-southpark-sdlaf/tools/sdlaf-to-ontology.mjs`): her ontology rulebook's facts, cast and rule switches are
written from the town file before anything is built from it. The app's first look (`firstLook` in `server.js`) lays
the town file's facts over the rows before the first answer: when the two files are level nothing changes; when the
town says more, her ontology follows, as version 1. While the app runs, an edit on any tab is the same facts in both
(`town.edit` states the town's rows as her facts; an edit on tabs 1-3 is re-made into the town by `town.level()`),
and Make v1 writes both files. `testing/app/town-ontology.test.mjs` holds that a fact only the town file states is on
her page.

**Subclass (2026-12-02).** Her ontology's `Things.SubClassOf` names a class's broader class, and the Subclass rule
(our addition, off in her seed, `Rules.IsAddition`) concludes "x is a D" from "x is a C" when C is a kind of D
(`app/lib/candidates.mjs` writes its rule applications). Student is a kind of Person (`Things` Student, `SubClassOf`
Person); a class added on tabs 2-3 or in OWL (`rdfs:subClassOf` between two of the ontology's own classes, read by
`ontology_owl`) brings in more. The town mirrors the rule: `Reasoning.SubclassIsOn`, `Individuals.IsPersonBySubclass`,
FactPatterns `rule:subclass` and `concluded:isA:Person`; its `ERBFields` say `Individuals.IsAssertedStudent` is a type
field of the class Student, SubClassOf Person.

**Student, not Person, is what the Domain and range rule concludes (owner, 2026-12-04).** Her page's rule concludes
that whoever attends, or has a grade level or a role, is a Person; this rebuild's concludes Student ("on OUR end we
want to just BASICALLY search/replace person<->student - since that just tells the story better"), and Person is
only stated (or concluded from Student by the Subclass rule). `Properties.DomainClass` of attends, hasGradeLevel and
hasRole is Student; tab 1's footer says so (`PageTexts` footer-swap). Every test that checks against her LIVE page
makes the same swap on our side before comparing, in one helper per language: `withStudentDomain` in
`testing/her-app/lib.mjs` (her script) and `her_turtle_as_rebuilt` in `../../scripts/tests/test_ontology_owl.py`
(her Turtle model). Never compare with her page without it, and never put Person back as the domain. In the town,
the range check's SHACL shape targets the domain class, and nobody is stated a Student, so the case "A school nobody
said was a school" says Stan is one first.

**Drag and drop on tab 4's graph.** Drop one person on another and pick what links them (a link pattern of
`FactPatterns`); click a stated link to change it or take it away. Each is a `town.edit`, stated as her facts.
Its words are the town's `PageTexts` (`link-*`). `testing/app/town-ontology.test.mjs` drives it in headless Chrome.

## A town is a complete snapshot, and nothing of it is in the browser (2026-12-14)

`SAAS-PLAN.md` is the design of South Park as a service (a town per signed-in person, each a list of snapshots) and says what is built. Its first rule is in
force now: **what belongs to the town is rows, never browser storage.** What the street draws (each `StreetFeatures` row names its `SwitchField`), the speed of
its day (`StreetSpeed`) and its note (`StreetNoteIsClosed`) are fields of the one world row of both rulebooks (`Reasoning` in the town, `Graphs` in the
ontology, same names), carried by `streetFields` in `app/lib/sdlaf.mjs` the way a setting is: an unsaved change, in every version, undone by Undo. This reversed the owner's rule of 2026-12-13 (the street's settings in `localStorage`, `Workspace.apart`, not versioned); those keys and that code are gone. A
feature is off only when its field says false (a version saved before the fields existed draws everything). A new drawing is a `StreetFeatures` row, its
boolean field on both world rows, and the builds. The layout of the screen (dividers, open sections, the editor's switches) is the PERSON's, not the town's: it
stays in the browser until the launcher can keep it for a signed-in person, and is never a row of the town. `?features=` still sets the street for a film or a
test and writes nothing. `node --test testing/app/street-settings.test.mjs`.

## Home is the town's saved versions, as houses; each has its engine (2026-12-14)

Owner, 2026-12-14: "The landing page should show a single town version for the connected user. And when they click it THEN and only then would it show
this full page ... [ v2 - saved just now ] [ v1 - saved 10m ago ] [ + add a new town from a template ]", and "each version having an associated (default)
runtime - so that we can reclaim that whole top computed by section".

- **The bare address is home**: `/` goes to `/v2/towns.html` (`app/public/v2/towns.*`). Every saved version is a house, newest first (by number), with its
  number and how long ago it was saved, who was in town at its windows, what it says, and what changed since the version it was saved from; the last card
  adds a new town from a template (the `Scenarios` rows of `ButtonGroup reset`, until templates are marked versions). The page decides nothing: every figure
  is `GET /api/versions` (`versionsView`: `saysOfSchools` per version, kept by the hash of what the version says; `since`; `engine`; `engines`; `town`).
  Its words are `towns-*` in `PageTexts`. The logo (the name is **Effortless Town Designer**; "One model, ten forms" is its subtitle) is the way home from the town. **The product is a town designer** (owner, 2026-12-15: "It should be a town designer. That should be the framing throughout the project."): a person designs towns, each design a street of saved houses, opened in their own town designer (the engine). Every word a person reads says so; code keeps its names (copies, `Towns`).
- **A mix** is the rules of one version with the facts of another, laid at once (`takeParts`, `POST /api/versions/mix {rules, facts, engine}`): unsaved, so
  it is the next house once named and saved, and it says what it is a mix of until then. Refused over unsaved changes, as a switch is. Which tables are a
  version's facts and rules are the `__meta__` rows `version-fact-tables` and `version-rule-tables` (the competency questions are with the rules).
- **A house at home has a bin and an engine of its own** (owner, 2026-12-15): `DELETE /api/houses/:key` (the last house takes its town with it, `people.deleteHouse`); the engine picked on a house is kept with it (`POST /api/houses/:key/engine`, its `RulebookVersions.Engine`), so a refresh and the next opening use it.
- **At home a house is dropped on another to mix them** (owner, 2026-12-15: no Open button, no mix buttons, no mix box at the foot). A click on the house
  opens it; a card dragged onto another opens a list of what the dropped house brings: its people and places and each kind of its facts (ticked) and its
  settings (NOT ticked: the rules are the house dropped on's unless asked). `POST /api/houses/open {into, from, take: {people, kinds, settings}}`
  (`factsTaken` in `server.js`): the town is the house dropped on, the dropped house's facts laid over it unsaved, so a Save is the next house of the town
  dropped on. Words `home-drop-*`. `testing/app/front.test.mjs` holds both sides.
- **The engine is the running app's, and a version remembers its own.** `runningEngine()` in `server.js` answers every request that names no engine;
  `POST /api/engine {id}` changes it (a house's switch, or More); a Save records it (`RulebookVersions.Engine`), and a version is opened on the engine it was
  saved with unless the request names another. Nothing about the engine is kept in the browser (`erb.backend` is gone). The header's band has no Computed by
  row: the switch, Compare and Ask HermiT are in More, with the same ids. A request may still name an engine (`X-ERB-Backend`, `?backend=`): tests, Compare.
- `node --test testing/app/towns-page.test.mjs` holds all of it.

## One build, run two ways: the front and a town (2026-12-14)

**There is one site for people: the front (2026-12-17).** Owner: "Why are there two modes? Why are we keeping the old mode?" Until this date a site
started without the two copy commands (plain `./start.sh`) was the one-town app, whose home was the old list of one town's versions with the rules/facts
mix bar (`towns.js`), and it looked as if days of work were gone. Now the site is always the front: sign in, your towns, each a street of its versions,
drag one house onto another. Without the copy commands every town runs in the site itself (`SITE`, as an admin's always does: one shared town in
memory on this machine); with them a member's runs in a copy. `RUN_AS=town` is a copy; `RUN_AS=engine` is the same one town with no door and no home,
ONLY for the tests (`startApp` sets it unless a test asks for the front). `towns.js`, its test and `POST /api/versions/mix` are deleted.

`SAAS-PLAN.md` is the design. What is built:

- **`RUN_AS=town` is a copy of the site that runs one town** (the switch is at the top of `app/server.js`). It needs `TOWN_TOKEN`, `TOWN_TICKET` and
  `TOWN_FRONT_ORIGIN`, made by the front for that one copy, and answers nobody else: the front's own calls say the token (a header), the one browser shows
  the ticket once in the frame's address and keeps it as a cookie (`SameSite=Lax` on http; `None; Secure; Partitioned` on https, where the copy is another
  site inside the front's page). `POST /api/town {town, changes?, engine?}` lays the town over the copy's own files with `layTown` and begins again from
  them; `changes` are laid over it unsaved (a mix). `GET /api/town/saved` is what was saved in it. A copy has no home and no versions page; its header
  (`admin-shared.js`, `copy`) names a version in place, tells the page around it `town-saved` and `town-home`, and never reaches for `window.top` (`ROOT` is
  this site's own topmost window). A copy's pages frame each other, so its `frame-ancestors` names itself and the front.
- **The front starts copies with two commands** (`TOWN_COPY_START`, `TOWN_COPY_STOP`; `app/lib/copies.mjs`): start is run with `COPY_ID`, `COPY_PORT` and
  the copy's four settings in its ENVIRONMENT (never on a command line) and prints the copy's address; stop is run with `COPY_ID`. Where a copy runs is the
  commands' business: `town-copy/start-copy.sh` (a container of `southpark-town-copy:dev` on this machine; `./start.sh --front`), the tests'
  `testing/app/copy-as-process/` (the app as a process). Never put `docker` in `app/`. **A copy is a PERSON's town engine** (2026-12-15): `warm` starts
  it when they are home (`GET /api/home`), every browser they sign in from finds it (`ofPerson`), and every house they open is laid into it
  (`POST /api/houses/open {facts, rules?, engine?}`: `leave` keeps what was saved in the town there and parks what was not, under that house, until it is
  opened again; `lay` hands the copy the new one). Getting it ready is five friendly steps (owner, 2026-12-15): breaking ground, laying the foundations, teaching the town its rules,
  putting in the tools, moving everyone in last. The first two follow Control Plane's phases (`PHASE running|answering` lines of `town-copy/cpln/start-copy.mjs`);
  the ones after are paced over the fresh address's wait (`ADDRESS_WAIT_MS` in `copies.mjs`, measured about 50 s), and what the copy itself reports
  (`GET /api/town/boot`: `bootChecks`, and before the app starts `town-copy/boot-status.mjs` with the entrypoint's `TOWN_BOOT_LOG`) replaces them with
  their real states and times; moving everyone in is done only when the copy is ready. Home draws them in the band at the top right, beside the account icon (`#engine-status`: one line, its steps and Start / Restart / Stop under it on a click; `#account`: who is signed in and Sign out, the seed's `POST /api/auth/logout`; the seed's own pill is hidden by `::part(badge)` once signed in; owner, 2026-12-15), words `boot-*` and `account-*`. `/v2/town.html`
  frames it and has saves kept (`/api/copies/:id/pull`, `keepSaved`); going home leaves it running. **An engine is held by what its person DOES,
  never by a page being open** (owner, 2026-12-16): a click, a key, a scroll on home (`POST /api/copies/mine/touch`) or inside the town (the copy's
  `admin-shared.js` watches its own frames and posts `town-active` to `town.html`, which sends `/api/copies/:id/touch {active: true}`), each said at most
  every 15 s; `GET /api/copies/mine` and `touch {active: false}` only ask. One nobody has done anything in for `TOWN_COPY_IDLE_MS` (thirty minutes) is
  closed, its saves kept first; its status carries `offInMs`, the countdown beside Stop (`boot-off-in`). `POST /api/copies/mine/start|stop|restart` are home's buttons. With neither command set, a house opens in the site's own
  rows, as before.
- **An admin's towns run in the site itself, on every stage, Dev included; a member's in an engine of their own, Dev included** (owner, 2026-12-15: "ej and admin on dev run it locally - but make stan a user that opens up the external engine like it does on production"; `SITE` in `server.js`). The sign-in reads its session only under `/api`, so for a page the front reads it from the seed's own cookie with the seed's `readSession` (without it `/v2/` sent a signed-in admin home: "The town is not opening"): an admin passessuch a person passes the front's gate to every page
  and route, a house is laid into the front's own rows in memory (`layHere` with `files: false`, over `layTownInto`; the files stay the build's), and the
  front's header knows it (`/api/frame` `copy.site`: its logo pulls the saves and goes home). `siteOrCopy` gives SITE and a copy the same five operations,
  so a house is opened, kept and parked the same way wherever it runs. **The templates are the admins' towns, each at its newest version**
  (`people.templates()`), with the rulebook file's version 1; nothing is marked (`RulebookVersions.IsTemplate` is no longer read). The editors do not
  run for an admin's town yet: the front answers `/editor` before it knows who asks.
- **The front keeps towns for the people who sign in, and runs none itself** (2026-12-14). Sign-in is the platform's sign-in seed, mounted in
  `app/server.js` only when the site is the front (`FRONT`: the two copy commands are set): `server/magic-links/` (never edit it: `UPGRADE.md` there), its
  `magic-links.config.json`, and in the rulebook `AppUsers`, `AppRoles` and two `ERBCustomizations` rows (the database's sign-in rules; `install.mjs`
  writes them, never by hand). Those tables, `Towns` and `ERBCustomizations` are `DATABASE_TABLES` (`hub.mjs`): no part of a town. On this machine the
  seed is "pick who you are" (`POST /api/auth/simulated/sign-in`); `POST /api/join {email}` makes somebody new a person, and on a published stage an
  address that asks for a code is made one first. `app/lib/people.mjs` is the one store of people, towns and a town's versions; every statement of it runs
  through the seed's `asSystem`, and WHO MAY SEE WHAT is its WHERE clauses and `houseFor` / `myCopy` in `server.js` (a person's own towns; a template is
  everybody's to read, its owner's to open). `GET /api/home` is a person's towns, houses, the templates and their engine; `POST /api/towns {from, label}`
  starts a town from a template (`file` is the rulebook file's version 1). What the front answers anybody but an admin is `FRONT_API`:
  add a route there or it answers 403. Home is `app/public/v2/home.js`; a house is drawn by `v2/houses.js`.
- **Every statement the app makes on its own database says it is the system** (`app/lib/dbpool.mjs`, used by `dbtable.mjs` and the Postgres engine): the
  sign-in rules hold every table to row-level security on a published stage, where a bare connection sees no rows. Never open a `pg.Pool` on
  `DATABASE_URL` yourself. `testing/app/held-to-rls.test.mjs` fails without it (`new row violates row-level security policy`).
- **On the platform the site is the front, and its copies are Control Plane workloads** (2026-12-14): `effortless-app.json` `env` names
  `town-copy/cpln/start-copy.mjs` and `stop-copy.mjs` (REST, like the platform's own client; a `.mjs` command is run by the app's own node), the org, the
  GVC `talismans-southpark-ontology` and the copy's image. The one Secret is `TOWN_COPY_CPLN_TOKEN` (a key of the service account
  `southpark-town-copies`; `town-copy/cpln/access.yaml` is what it may do). **After a change to the app or a build, publish the copy's image**
  (`town-copy/publish-image.sh <tag>`: a push to the org's registry, so the owner's yes) **and name the new tag in `effortless-app.json`**: a house runs
  the image, the site runs the release, and nothing checks that the two are level. A stage's first people are migration `0004-people-who-sign-in`.
  The sign-in tenant is the project's own (`tenantId` in `server/magic-links/magic-links.config.json`): with `STAGE` a published stage's name the door
  emails a code; unset, it is "pick who you are". `./start.sh` on this machine is still the site's own one town; `./start.sh --front` is the front with
  Docker copies.
- **Build this project with `tools/build.sh`, never a bare `effortless build`** (2026-12-15). A build's last step drops and reloads this machine's
  database, and the people who joined, their towns and every saved version exist ONLY there. The script copies those three tables out first (with a
  `pg_dump` of the server's own version: Homebrew's older one refuses, which is how two towns and eight versions were lost that day while the build ran
  on), stops before building if the copy fails or is empty, builds, and puts them back. Push with `tools/push-with-loops.sh`: it pushes the Loops branch and keeps its one pull request into main open; main takes it only by "Squash and merge" (the only merge GitHub offers here since 2026-12-15). Never push the branch to main.
- **The image is the working tree at the time it was built**: rebuild it (`docker build -f town-copy/Dockerfile -t southpark-town-copy:dev .`) after a
  project build or a change to the app, or a copy runs yesterday's pages.
- Tests: `town-copy.test.mjs`, `front.test.mjs`, `held-to-rls.test.mjs`. They use ports 438xx.

## The tests have a town of their own (2026-12-14)

Version 1 is whatever town was last made the starting point (on 2026-12-14 the owner made a six-individual town version 1, and about thirty tests that
expected Marvin failed). A test of how the app BEHAVES starts from `townHub()` / `townModel()` (`testing/her-app/lib.mjs`): `testing/fixtures/full-town.json`
(her eight individuals, every rule on) laid over the COMMITTED build's two rulebook files by `app/lib/laytown.mjs`, the same function a copy of the site is
handed its town by. `startApp` uses it by default. `committedHub()` / `committed(path)` are only for a test ABOUT the committed files (the README's counts,
the files being level, what is published). A field added since the fixture was made keeps the build's own value. Never point a behaviour test at version 1.

## Two sets of pages: /v2/ is the line of stops, where the app opens; /v1/ is the previous app (2026-12-08)

Owner, 2026-12-08: "The line of ten stops is where the app opens"; the four tabs, the coin and Flip stay as the
previous app. And, the same day: "the new app should be at a different route. Like /v1/ old pages, /v2/ new pages".
The line of stops is built (its plan, `SLICE-PLAN.md`, was retired on 2026-12-14 and is in git history); what is being built now is `SAAS-PLAN.md`, a town per signed-in person. This is what is built.

- **`/v2/` is the new app**: every page made for the line of stops is a file of `app/public/v2/` and nowhere else.
  **`/v1/` is the previous app**: the pages of `app/public/` itself (the four tabs, versions, a file, starting an
  editor), which also answer at the addresses they always had (`/index.html`, `/admin.html`, `/?step=1`,
  `/?embed=1`), so a link of before and a film's address still work. A reader who came in under `/v1/` stays there
  (`V1` in `admin-shared.js` prefixes the header's links to pages of the previous app). A bare `/` goes home, `/v2/towns.html` (since 2026-12-14; see "Home is the town's saved versions").
  `admin-shared.js` and `style.css` are shared by both and stay at the root. A new page of the line goes in `v2/`;
  never add one to the root.

- **The stops are rows**: the rulebook's `Stops` table (number, names, what it shows, what can be added there, the
  page its left side shows, the form it acts on, the kind of file it has). `GET /api/stops` gives them in order.
  A new stop, another order or another left side is a row, never code.
- **Every stop is one page**, `/v2/?stop=<StopId>` (`app/public/v2/index.html`, `stops.js`): the header with the line of stops
  as the second row of its band (`RulebookAdmin.header` with `stops` and `stop`), the stop's own editor in the left frame
  (`Stops.EditorPath`, a page of `/v1/` or of `/v2/`), the town's graph in the right frame on every stop (`/v1/sdlaf.html?frame=graph`), and under
  them the stop's file buttons and Next. The page decides nothing about the town.
- **A page inside a stop is the same page, framed** (`?frame=editor`, `?frame=graph`, `?frame=tables`;
  `admin-shared.js` `FRAME`, `v2/framed.css`): its header is at work (words, engine, the look at how things stand) but
  only its tray is drawn. It tells the stop's page when it changed the rows (`erb-changed`), and the stop's page has
  the page beside it look at once (`erb-look`) and hands on the engine picked in the header (`erb-engine`). Never
  write a second copy of a page for a stop: frame the one there is, and put what differs in `framed.css`.
- **The town's graph beside a stop is where the town is edited by hand** (`sdlaf.js`, `GRAPH`: `?frame=graph`;
  owner, 2026-12-09). The totals; under them the graph, which keeps its room and stays at the top (a frame too
  short scrolls), with what follows as a narrow panel to its right that scrolls on its own (small plain text in the
  conclusion's colour, its two ends in bold, the rule on hover; there only while something follows); then the rule
  switches, always there (a name and a tick; what a rule says is its hover, the label's `title`). **The foot is one small block pinned to the bottom of
  the frame** (owner, 2026-12-13: "compress that bottom 3 inches (and growing) section ... so that it is just pinned at the bottom of that page, and the graph can
  take as much room as is left, after a scrolling right panel"): the key, the rule switches and the settings are the last rows of the grid (small type, no gaps,
  about 70 px), the graph's row takes the rest (`minmax(0, 1fr)`, the svg 100% of it, no `max-height`), and the page does not scroll unless the frame is under
  420 px (`testing/app/graph-bottom.test.mjs`); the picture is still sized by its width (its viewBox is as wide as the layout), so the room it gains is under it,
  for a person dragged lower. **What follows is resizable** (the bar down its
  edge, `.follows-bar`, kept as `southpark.follows`; double-click puts it back) and starts wide enough for most of
  its lines on one line. **In a frame taller than wide** (4:5 or taller: a phone, the vertical shorts; owner,
  2026-12-12) the graph is across the top, the lists under it and the rule switches at the bottom (`v2/framed.css`;
  `testing/app/graph-portrait.test.mjs`). **Who is picked stands out** (the rest step back, their links are strong, nobody wears a
  border until there is something to say with it) and **a rule or conclusion pointed at overrides the pick** for as
  long as it is pointed at (`#graph.lighting` in `framed.css`: `.lit` is full strength whoever is picked). **Hover is how this
  app says more without taking room**: a new explanation is a hover, not a paragraph. What somebody is (stated, or
  concluded by Domain and range or Subclass) is a node of its own with an "is a" line, as on her page (`class:<Name>`
  nodes; no ring, no pencil). Whoever is picked on the graph is found on the page beside it (`erb-select`, relayed
  by the stop's page; `reveal` in `admin-shared.js` searches any page, and a page of text answers with its own
  `window.erbReveal`). A person dragged by the middle moves and stays; a click in
  the middle picks them and a click on the canvas lets go, as on the town's own page; an arrow drawn from the RING
  round a person (`.ring`, `data-link-from`) is the link to be (`rubber`: edge to edge), and the menu it opens is a
  small menu with an x and a bin; the pencil on a person, pointed at, opens their card beside them (`popPerson`: the
  People tab's own card, not modal; Close, Escape or a click outside closes it); whoever no link names waits under
  the picture; the how-to is the one pop-up (`body[data-pop-open]`; never `data-pop` on the body: the buttons carry
  that). **The two sides of a stop are resized by the bar between them, and either can have the whole page**
  (`stops.js`: kept in the browser as `southpark.stops.split`, so the next stop is the same). **The Postgres stop is the town's whole model**
  (`TABLES`: `?frame=tables`): one table at a time, and a candidate row is listed only when a fact pattern of its
  table marks it (`tableView`). Both are the town page itself with a mode, never a copy, and neither changes tab 4
  of the previous app; their looks are in `v2/framed.css`, their words in the town's `PageTexts`.
- **A stop's file goes out and comes back through the header's own controls** for the stop's form (the ones in
  More): the buttons under a stop press them (`FILES` in `stops.js`). There is one export and one import of each
  format, the `FORMS` loop in `server.js`.
- **Her page is `/v1/` (and `/index.html`)**, never the bare `/`: the previous app's first tab and every test of
  her page say `/index.html`.
- **The two apps link to each other from the same More** (owner, 2026-12-09: "The versions need to consistently
  link to one another. A shared more button."): More opens on two cards with a picture each, the app you are in and
  the other one, and the previous app's band also carries the link to the line of stops in plain sight (`#to-v2`).
  There is no settings page: More is where the settings are.
- **A page that is no stop and no tab stays in the app it was opened from** (the versions, a file, starting an
  editor; owner, 2026-12-09: the versions page opened from a stop wore the previous app's header). The header
  remembers the app and the stop for the browser tab (`southpark.at` in `sessionStorage`); with nothing remembered
  such a page is the line of stops, and under `/v1/` it is the previous app. Its Back goes to the stop, or the tab,
  it was opened from.
- **A table editor inside a stop gives the rows the room** (owner, 2026-12-09; `?frame=editor` on the ontology
  form and the concept form: `compactEditor`, `rowOf` and `binCell` in `admin-shared.js`, the last section of
  `v2/framed.css`). No paragraph over the rows (a table's description is its name's hover); the name, the filters and
  Add a row are one line; a bin ends each row; three switches lead the tools, kept in the browser
  (`southpark.editor`): the list of tables, the card of what the table is, the key column (which also shows while a
  row is added). Each switch is named by what it switches (the list's and the card's own labels, the key field's
  name), so they need no words of their own. The same pages as tabs of the previous app are as they were.
- **Text on a stop is shown as code** (`v2/code.js`, `CodeView`: Turtle, YAML, JSON coloured by what each piece
  is; `read` for a text that is read, `edit` for a textarea, which keeps its id and value over a coloured sheet).
  A new text view uses it; never a bare `<pre>` or `<textarea>`.
- **South Park (stop 1; the Bespoke App, then Schooling, on 2026-12-10, when the owner made it the first stop and named it for the town; StopId `southpark`) is South Park Street** (2026-12-10; `talismans-southpark-sdlaf/street/`, served at
  `/sdlaf-model/street/`: a page of the model's own, like the office, so it may name the model's tables). It does something
  with the town other than edit it, and everything it does is client-side orchestration of facts the model already says
  (`GET /api/sdlaf`): `plan.js` decides who lives with whom (spouses together; every child lives with their parents, at a school or not
  (owner, 2026-12-10); everybody else has a house of their own) and `street.js` runs the day (who walks, who rides the
  school bus when `IsBigSchool` says the school is big, back home in the afternoon). It states no fact and holds no rule of the
  ontology: a place somebody attends that is not known to be a school yet is no house and no school, and is said so. A change
  to the town on any tab is on the street within seconds. `node --test testing/app/street.test.mjs` holds the rules (Node, on
  rows made for the purpose) and the day (a real browser, on the real model). The school office page stays in `office/`,
  unlinked from the line.
- **The street edits the town in one way (2026-12-10)**: anybody is dragged onto a school or any other building (`startDrag`, `moveStudent` in
  `street.js`): one `POST /api/sdlaf/edit` (remove the child's `Enrollments` row at the old school, insert one at the new), then the street
  looks again at once, so which schools are big is the model's own answer; the stop's graph is told (`erb-changed`). Nothing else on the street
  writes. A child whose school is big wears a bus badge, read from the model's `AttendsBigSchool` (`plan.people[].bigSchool`). The speed is the clock's (see below) and the town's. `testing/app/street.test.mjs` drags with the mouse
  (`drag` in `testing/app/browser.mjs`). The graph beside a stop wears the same badges (see "The street's badges on the graph"); the cards
  of the town page do not yet.
- **Who lives where on the street (2026-12-10; priorities 2026-12-13)**: `plan.js` joins, in this order of priority: **the physical address a person says** (owner, 2026-12-13, which REPLACES "spouses always": "the house NUMBER overrides everything else. No house numbers then get matched with the same housing arrangements that currently drive the town. But it means that we can put anyone in the same house by just explicitly setting their address": whoever says the same address, in the same words, lives in one house, married or not; two spouses who say two addresses live in two houses, and a join that would put two addresses in one house is never made), then **spouses** (a spouse who says none lives at the address of the one who does), then each child who says no address of their own to a parent, except a child who is a parent too (so a grandparent lives alone); a child whose parents live in two houses is `shared` between them and the street picks the house at random at every layout and every new day. Parents do not walk children to school (removed in c28dd105): a child who walks, walks alone.
- **The park, the juggler, the fights and the rules (2026-12-13)**: to the right of the houses (after the stop's note) the street has a playground of its own (`L.park`, class `park`). **Every afternoon**, when the bell goes, everybody who has a friend (`plan.friends`: friends both ways, or one way mirrored by the Symmetric rule) walks to it (`L.players`: from the school's front if they go to one, from the house if not), plays there (`playAt`, the same swings, slide and seesaw as a school's yard), and walks home from it before home time: the bus does not take them, and the walks are made quicker when the park is far, so there is always time to play. **The juggler** (`isJuggler` said true: a third property of a person, made like the other two) goes instead to the spot just right of the playground (`L.juggleSpot`), puts on a clown hat (`.clown`) and juggles three balls (`.balls`), and ignores their friends (a friend who juggles is no playmate). **Siblings** (`plan.siblings`: `is sibling of` said, from either end) who live in one house fight each night: they shake and a cloud of dust and stars (`.fight`, `street.fights()`) is over the pair. A school or any other building has the edit pencil a person has (`structurePencil`: it opens that individual's card). **The rules are switched under the street** (`#rules`, `rulesRow`: FactPatterns kind switch, the same edit of the world row as the graph's own switches), so the street mirrors the graph's rules; the graph's lists of stated and concluded facts are not mirrored. The stop's note ("1 South Park ...") starts closed (version 1 says `StreetNoteIsClosed` true, and a town that says nothing has it closed; owner, 2026-12-16) and opens from its ?; open it is yellow with an x; closed it is a yellow ? in the scene's top right corner, just left of the clock and the full-screen button (`#words-open`; owner, 2026-12-13), the town's `StreetNoteIsClosed`, and the note's slot in the row of houses is gone.
- **The picks are three kinds of thing, told apart and CONNECTED (2026-12-13; owner: "the RULES and properties and classes are all totally mixed together ... Inverse is a parent of certain property. Symmetry of others")**: inside each group, bands Links (round pills, with a glyph badge for each rule that acts on them), Rules (square tabs: glyph, name, and a line built from rows, "is parent of ⇄ is child of", "is grandparent of = is parent of ∘ is parent of") and Works out (dashed equations: "Big school ≡ School with ≥ 2 Student that attends it"). All of it is derived: a rule acts on the links whose axiom row (`ERBTables`, one row per table, named for its first link by `OntologyLabel`; a property with no table of its own contributes only `IsSymmetric`) has the rule's `AxiomColumn` set, and the other end of its line is the value in that cell; a class reads its `ERBFields` OWL definition; what no column states is a `PickLinks` row (`produces`, `counts`, `reads`, `needs`); `FactPatterns.RuleGlyph` is the mark. A rule is ticked in ONE place (its group); another group it also acts on shows a dotted ghost line that jumps to it. Ticking a pick switches on everything it needs, in one change (`requiredOf`: a friend link brings Symmetric, At a big school brings Big school, which brings attends and Domain and range); a pick that a ticked pick needs is LOCKED, and its hover says by whom. Pointing at or focusing a pick keeps what it is connected to at full strength (`relatedOf`, `data-pick`/`data-related`). `testing/app/town-panel.test.mjs`.
- **A computed field never carries a switch of the pages (2026-12-13; owner: "if it is a school, with 5 students, and only 2 are needed, then it is a big school ... the UI is the thing that should be checking what is and is not on")**: `Individuals.IsBigSchool`, `AttendsBigSchool` and `IsEmptyBuilding` are computed from the facts and the setting (`BigSchoolMinSize`) alone, whatever any switch says. The switch cells (`Reasoning`/`Graphs` `BigSchoolIsOn`, `BigSchoolStudentIsOn`, `EmptyBuildingIsOn`, named by the `defined` FactPatterns rows' `SwitchField`) stay as stored data, so a version remembers them, and are read ONLY by the pages: `classOn` in `sdlaf.js` (cards, the graph's marks, What is defined) and `shows()` in `street/plan.js` (the BIG sign, the bus, the EMPTY sign). Still baked into computed fields, and the same shape of problem: `Statements.IsInEffect` reads `PropertyIsOutOfOntology`, and `project()` drops the facts of a property that is out (the town never computes them); the rules' own switches (`InverseIsOn`...) are her page's rules, not pages' switches.
- **The Town panel is the header's version, dropped from the top right (2026-12-13; owner: the Town button and the versions page "do effectively the same thing ... combine them and have the big list popup ... from the top right in the header", replacing "move it to the LEFT side")**: `?frame=town` is a mode of `sdlaf.js` (`TOWN`) that is only the panel; the stop's page (`v2/index.html`, `v2/stops.js`) holds it as a frame `#stop-panel` (a direct child of the body, fixed under the header at the right, 640 px wide, kept loaded and shown with `.open`). The header's version (`#version`, "Rulebook v<n> ▾") opens and closes it on a stop (`stops.js` takes its `href` away; the versions page is still one link away in the panel's foot and in More); the street has NO Town button, and the header's own dirty mark and Save badge say what is unsaved. Messages: `erb-town-open {section, from}` / `erb-town-close` (the version, Escape, or a click on any other frame or the page), `erb-person-added {id, from}`, `erb-lit {key}`. `erb-town-label` is still sent by the panel and kept, unused. The graph's bar, in the top right corner, has the + (the people to add), the gear beside it (`#props-open`: the relationships and rules that can be used, as a thumbnail; its pop-up opens under the bar; owner, 2026-12-15: "Move the settings button up to the top right corner next to the add people"; it was alone in the bottom right corner of the frame from 2026-12-13) and the `?`. The street has no rules row and no school size: the panel has them. **The street's gear (`#street-gear`, beside the ? and the clock) opens its settings**: the street's features (the town's `StreetFeatures` catalog, grouped by `StreetFeatureGroups`; no `IsOn` column) on and off, All and None per group and for all, each a field of the town's world row (see "A town is a complete snapshot"): an unsaved change, in a version; `?features=all|none|a,b|-a,-b` is session-only (a film or a test); `window.southparkStreet.features()/setFeatures()/openSettings()`; `plan(view, { off })` in `plan.js`. `testing/app/street-settings.test.mjs`, `town-panel.test.mjs`.
- **The town is ONE pop-up beside a stop, "Town v<n>" (2026-12-13; owner: "combine the whole 'the town' functionality along with the versioning ... fewer buttons")**: the graph bar has two controls, `#town-open` and the how-to; `renderTownPop` and its helpers in `sdlaf.js` draw everything from rows. Top to bottom: the town's one big setting as a 1-5 slider (`FactPatterns` kind `setting`); **Versions** (the unsaved row with the name field, Save and Discard; every saved version is the button that switches to it, with a line of what it picks from `GET /api/versions`; the templates `Scenarios` rows of `ButtonGroup reset`: full, basic and empty town; Pull facts; Undo/Redo); **Avatars** (every `Portraits` row: a click adds that person and the cell goes grey; "all leave"); **Pick rules** (the defined classes, her rules and ours, every relationship and value). Every chip's hover is its definition, built from rows: an `ERBTables` row's axioms for a relationship, the `ERBFields` row's OWL definition and the formula for a defined class, the field's description and the `AxiomColumn` of the switch pattern for a rule. **Just Rules and Just Data are GONE**: a version is switched to whole (exactly that rulebook and all its settings; the templates are version 1 plus a scenario) and **Pull facts** (`POST /api/versions/<n>/pull`, `pullFromVersion` in `server.js`, `RulebookAdmin.pullChooser` in `admin-shared.js`, also on `/versions.html`) takes only the kinds of facts ticked (a property each; its property comes into the ontology) and optionally the people; the ticks are remembered in the browser (`southpark.pull`); the result is unsaved. **Everything is a switch, none special**: every property of her ontology is a `PropertyDefinitions` row (`Properties.IsOutOfOntology` in the hub: its facts are kept, none in effect, and no rule concludes it: `Firings.Applies`, and the town's `Reasoning.GrandparentIsDefined` / `AncestorIsDefined`; 2026-12-15, so grandparent and ancestor, which nobody states, can be switched off; `testing/app/concluded-property-off.test.mjs`), the three defined classes (Big school, At a big school, Empty building) have switch cells `Reasoning.<X>IsOn` (hub `Graphs.<X>IsOn`, carried by `FactPatterns.SwitchField`) that their formulas read. **What the street draws is not in the town pop-up; it is switched at the street's gear and is the town's** (since 2026-12-14; `Workspace.apart` is gone). `PickKind` on `ERBFields`/`ERBTables` marks which fields and tables are pickable. **The picks are grouped by story and related to each other, all from rows (2026-12-13; owner: "they're related ... we can't really have friends and siblings without inverse ... store the different templates that they should each be included in")**: the town's `PickGroups` table (FactPatterns kind `groups`: Family; Friends and siblings; School; About a person; a group is a row) and a `PickGroup` on each pick (`PropertyDefinitions.PickGroup`, which `project` carries from the hub's `Properties.PickGroup`; `FactPatterns.PickGroup` on each switch and defined row); a pick with no group (a property an AI just added) is listed under Other. What a relationship NEEDS is read, never listed twice: the rule whose `FactPatterns.AxiomColumn` is set on the relationship's axiom row (its `ERBTables` row, or its `OtherProperties` row) and whose `IsRequired` is true (Inverse for a child link, Symmetric for a friend or sibling link; Subproperty, Transitive, Chain, Disjoint only enrich): ticking the relationship switches the rule on in the same change, and a relationship whose needed rule is off wears a "needs Symmetric" tag. Each group has All and None. **Templates**: a `Scenarios` row of `ButtonGroup reset` has `PicksDefault` and the hub's `ScenarioPicks` rows (`PickKind` relationship | rule | defined, `Pick`, `IsOn`) list only what differs from it (`runScenario`), so editing a template as a set is editing its rows, and every pick's hover says which templates it is in (`GET /api/town/resets`). `ScenarioPropertySettings` and `ScenarioClassSettings` are gone. Designs: the scratchpad's design/ and design2/ folders of the session of 2026-12-13. `node --test testing/app/town-panel.test.mjs`, `town-pop.test.mjs`.
- **What the street can draw is a list of rows (2026-12-13; owner: "The UI just shows what it is given ... it has no understanding of what gives someone a sibling, or what makes someone a juggler, or a bus rider ... we should be able to simulate how many (which) of the features are/are not developed")**: the town's `StreetFeatures` table (`StreetFeatureId`, `Label`, `Description`, `StreetFeatureGroup`, `SwitchField`, `SortOrder`; `FactPatterns` row `features`, whose `FlagField` names the column that holds each row's switch) has one row for each thing `plan.js` and `street.js` can draw: `friendsPlay`, `juggler`, `siblingFights`, `favoriteColor`, `address`, `studentCap`, `goToSchool` (off, nobody goes to school: everybody is home all morning and no bus runs; the schools and who attends them stay in the town; owner, 2026-12-16), `bigSchool`, `schoolBus` (the bus is the big school's, so it runs only where `bigSchool` and `goToSchool` are on) and `emptySchool`. **A feature is off ONLY when its switch (a field of the world row) says false**: a town with no such table (the rows made for the purpose in `street.test.mjs`) draws everything; that is the contract, not a fallback. Off, `plan()` leaves it out, so the street does not draw it and it has no effect on the day; the FACT stays in the model, on the graph and in the lists. The street decides nothing about the facts. **The switches are the town's** (2026-12-14, see "A town is a complete snapshot"): an unsaved change, in every version, undone by Undo; a template or a reset brings version 1's. `node --test testing/app/street-settings.test.mjs` holds the gear on the real model, and the plan's rules are in `street.test.mjs` ("a street feature a row says is off"). A new drawing is a row here, its boolean field on both world rows, a `draws('<id>')` in `plan.js` and its way of drawing in `street.js`.
- **A favorite color and a physical address (2026-12-13)**: two properties of a person, `hasFavoriteColor` and `hasAddress`, made the way the card's "+ property" makes one (`Properties` in her ontology, `OtherProperties` in the town; values are `OtherFacts` rows, the latest `StatedSeq` the current one). **Version 1 says both for the cast, with the addresses of the houses the street made without them (101, 102, 103 Main St), so the houses are as they were; with nobody saying one (the basic town) the people live as they always did, and the houses are numbered by the street.** A color (any CSS color: a name, `#rrggbb`) colours the outside of the person's picture (`.fav` ring, `.person.has-color`; one the browser does not know is said in the picture's hover and not drawn). **Every house has a number** (a plate on the roof, `address-plate`; owner, 2026-12-13): the address somebody in it says (whoever says the same one, in the same words whatever their case and spacing, lives in it, and it overrides a marriage and a parent's house), or, where nobody says one, the next number after the stated ones (`101 Main St` when none is stated; in the cast's order), gated by the `address` street feature (off: no numbers, no plates). Spouses who say two addresses live in two houses (`why` says so). `testing/app/street.test.mjs` holds the rules (rows made for the purpose) and the picture (the real model).
- **A student wears a graduation cap on a badge (2026-12-11; owner: "student credentials")**: anybody the model's `IsStudent` says is one (stated, or concluded by Domain and range) has a blue badge with a white mortarboard at the lower left of their picture, as the big school's bus badge is at the lower right (`.student-badge` beside `.badge` in `syncPeople`, `plan.people[].student`); both can be worn. `testing/app/street.test.mjs` holds both.
- **The street's badges on the graph (2026-12-11; owner: "consistent markers so that we are always showing a consistent state")**: beside a
  stop (`?frame=graph`) each individual wears the street's markers while their class holds: a cap for a student, a bus for one at a big
  school, a BIG sign on a big school, an EMPTY sign on an empty building (`badgeSvg` in `sdlaf.js`, looks in `v2/framed.css`). Which class
  wears which badge is the column `FactPatterns.Badge` of the town rulebook (`student`, `bus`, `big`, `empty`), never a class named in the page; a badge put on pops in. Tab 4 of the
  previous app draws none. `node --test testing/app/graph-badges.test.mjs` holds it on two engines.
- **The graph beside the street tells the street which links to draw (2026-12-12; owner: "hover over a name in the right side ...
  turn on all the immediate relationships from that one individual ... IN the app. move out and the lines go away"; "if we hover over
  the predicate it should focus on that ONE specific line"; "they should mirror the town graph")**: a name pointed at (`data-who` on
  the names of `triple` in `sdlaf.js`, or a person on the graph) is every link of that individual, the rest of a line (its predicate)
  or a link on the graph is that one link, and what is picked (below) is drawn as though it were pointed at. `tellBeside` sends them
  as `erb-links` (the facts of `F.facts`, a sibling's other link among them), the stop's page passes it on (`stops.js`), and the
  street draws each as the graph draws an edge (`showRelated`, `drawRelated` in `street.js`): straight, fanned 32 apart only when
  two people share several, the graph's stroke widths, arrowheads and small haloed words. The street works none of it out, and
  draws no links while nothing is pointed at or picked.
- **A click picks beside a stop, and lit lines are one box per run (2026-12-12; owner: "click should select - and that then stays
  as though it is always hovered ... Click another one and it selects that persistently. Ctrl+ click selects multiple items";
  "they should highlight in groups if they are right next to each other")**: a click on a name picks that individual, on the rest
  of a line picks its fact; a click on another picks that one instead, Ctrl-click or Command-click adds or lets go (a Mac's
  Ctrl-click comes as `contextmenu`), a click on the only one picked lets it go, Escape lets everything go (`picks` in `sdlaf.js`;
  the person picked on the graph counts too). Lines lit by a rule pointed at (`rule-lit`) or by what is picked are boxed, and
  `groupLit` gives each run `hl`, `hl-first` and `hl-last`; `v2/framed.css` draws the box inside the lines (inset shadows only: a
  ring outside a line spilled onto the next one). `node --test testing/app/follows-and-street-links.test.mjs` holds both.
- **Empty building (2026-12-10)**: a defined class of the town model (`Individuals.IsEmptyBuilding`: a school nobody attends; `FactPatterns` row
  `defined:isA:EmptyBuilding`, words `class-name-EmptyBuilding`), shown beside School on a card like Big school, never stated, and the same on all
  three engines (`testing/app/empty-building.test.mjs`). It is the town's alone: her ontology has no closed-world "nobody attends", and the town's
  `ERBFields` has no row for it (OWL cannot conclude absence), so the town's OWL does not carry it. On the street (`plan.schools[].empty`) it is a shuttered school, its playground bare (sand and fence, no swings, slide or seesaw: `playground(..., { equipment: false })`; owner, 2026-12-13), that takes a drop like any other, with an EMPTY neon sign across its front (2026-12-11, owner: "Just like we get the BIG sign, we need an EMPTY sign and badge": `emptyNeon` in `street.js`, cold blue, flickering on and off as the BIG sign does, after the BIG sign has gone out when a big school's last student leaves); a place nothing says is a school (no class stated or concluded) is drawn as a person, so it must be stated a School first.
- **Riders are in the bus (2026-12-10)**: a child on the bus is drawn at a window of it (side on: along its six windows; end on: at the windscreen or rear
  window), clipped to them (`bus-clip-<school>`, its polygons moved with the bus each frame) and carried exactly with it, never easing after it (they ease in over
  a quarter second as they step on, `p.ride`). The bus turns through every angle (it is drawn for the heading it has), corners are swung wide
  (`rounded(..., 30)`) and the end of each road is a turning circle (`L.pads`, drawn, with `uTurn`'s wide half ellipse). `testing/app/street.test.mjs` samples them
  while it moves at 10x.
- **The night goes by 1.5 times as fast as the day (2026-12-13; owner: "have the nighttime go 1.5x as fast as it does right now")**: `advance` in `street.js` is the clock's one
  step, and for the hours the picture is dark (`isNight`, the same test `render` darkens by) it goes `NIGHT_PACE` times as far. At 2x a day is about 28 s, not 30.
  `node --test testing/app/street-night.test.mjs`.
- **Night and plants (2026-12-10)**: the ground, sidewalks, road, mountains and plants go dark with the sky (`daylight`, `lightTheGround`, once the hour moves
  by a hundredth). Small trees and shrubs (`drawPlants`) fill the yard behind the second row and beside the buildings, deterministic for a street's width,
  never in the alley beside a building (`zx`), in front of a building or in its playground. Since 2026-12-17 (owner: "very repetitive and not realistic at all, even for a cartoon") they grow in groves with clearings between them (a density over a few grove centres, never a grid): spruces, firs, bare winter trees, bushes, rocks and tufts, each of its own size, green, lean and snow, smaller further back.
- **Somebody nothing is known about has no house (2026-12-17; owner: "there should be list of unknowns over on the right side. don't put them in a house")**: an individual with a face and nothing else (no class, link, school, age, grade, role, nothing said about or naming them) is `plan.unknowns`, drawn as the list `#unknowns` at the right of the scene under its tools; a click opens their card. Without a face it is still the empty building. `testing/app/street.test.mjs`.
- **The street is two rows and a U (2026-12-10; owner: more mobile friendly)**: the houses on top, the schools and other buildings on a second row (the first
  moved down by `DY`, in the group `layers.row2`), and the street a U round the right side: the road under the houses, down the right, the road under
  the second row. Children who walk go out of the house, along the sidewalk to the zebra crossing at the side of the school (`zx`), across, down the
  alley beside the building and along its front. A bus keeps to the street and to its right (the halves of each road): out of its place in front of
  the school, to the left of the front door (`lotX`), to the end of the road under the second row, round (`uTurn`), east, up the right, west along
  the houses (a stop each), to the end, round, and back; it passes its place and reverses into it (`rev` points: the nose stays west while it
  moves east). It is a box drawn for the angle it has (`drawBus`, `busGeom`: a side, a corner of it, the front, the rear, with windows, lights and wheels on the faces that show), so it turns through every angle (`b.h`, smoothed).
  At school the children stand at the front (`STAND`), walk in through the front door, along behind the wall (each person is wrapped in a group that
  is clipped to the school's windows and door while they are inside: `windowRects`, `clipId`), out at the side to the playground, and back the same way
  (`schoolPath`, `schoolTimes`). The day runs at four speeds (1x, 2x, 4x, 10x: `SPEEDS`; the town's `StreetSpeed`, 2x in version 1 and for a town that says none: `DEFAULT_PACE`, owner, 2026-12-16); there is no line of controls over the street any more (owner, 2026-12-13: no Pause, no speed button, no slider, no time text): a small analog clock in the top right corner of the scene (`#wall-clock`) shows the time, with the day and phase as its hover, and each press slows the day down one step (after 2x, the fastest again). `street.jump(at)`, `street.resume()` and `street.setTime(at)` are the tests' own way of moving the day.
- **Street details (2026-12-10)**: the pencil on an avatar opens that person's card right beside them, in the street (`showCard`: the town page framed as
  `?frame=card`, kept loaded and asked for the next person by a message; never a card on the graph, which may be collapsed). At school the children play in the
  playground (`playSpot`: swings, ladder and slide, seesaw, running about; `where()` still says "at school", the drawing does the play). A school becoming big
  or small is staged (`visualBig`, `watchBig`): small -> big, the building grows and then the neon sign flickers on; big -> small, the sign flickers out and then
  the building is small.
- **People have bodies, and live in the house small (2026-12-10; owner's idea)**: each person is a big head on a small body (`bodyOf` in `street.js`: a coat of their
  own colour, arms and legs that swing while they walk). At home they are a small version of themselves behind the wall of their house; to go out
  they come to the front door and out of it, growing and growing a body (their size and the body's opacity follow how far out of the house they are:
  `INSIDE_Y`..`LAWN_Y`), and to go home they walk to the door and shrink back in (`render`). `where()` still answers where somebody stands (the
  lawn); the drawing alone does the door. A house has two floors for up to four people (`nests` in `layout`): the children (and the guests, children
  of parents who live apart) upstairs, the adults downstairs, in the corners; they are 0.7 of full size (`INSIDE`), close in towards the middle (`IN_X`), and labelled in white (`.name-in`). Feet are on the lawn and sidewalk (`LAWN_Y`, `WALK_Y`, `CURB_Y` are the head's height).
- **Street structures (2026-12-10)**: every individual that is not a person is a structure (`plan.structures`: `kind` `school` for a place known
  to be a school, `building` for a place somebody attends that nothing says is a school yet; the street draws a plain building for the
  latter and used to draw nothing). A kind is one entry of `STRUCTURES` in `street.js` and a `kind` in `plan.js`; a school has a
  playground. A big school is a bigger building (two floors, 110 wider) with a parking lot in front of its playground: the bus is in the lot whenever it is not on its route and drives out onto the road a little (`DRIVE`) before it is wanted (`busAt`). The BIG neon sign flickers for 1500 ms (`FLICKER_MS`, `neon-on` and `neon-off`) and a redraw of the street joins a flicker
  part way (`flickering`, a negative `animation-delay`): until 2026-12-10 the next redraw (any change to the town) cut it to a ~250 ms blink.
- **A property whose values are individuals is a link on the town editor** (2026-12-10; owner: a sibling added through Discuss "did not
  show up in the UI at all"). One of her properties the model has no table for (`FactPatterns` kind `properties`, `ValueIsIndividual`)
  is stated as an other fact; `otherLinks()` in `sdlaf.js` makes a link pattern from that row and the property's own (same fields,
  `PropertyField` set), so the graph draws it, a drop of one person on another offers it, the cards list it and it is stated and taken
  away like any link. Open: the Symmetric rule's mirror of such a property (the model has no field that concludes it, as
  `Friendships.MirrorIsConcluded` does for friends), so Shelly's card does not say "is sibling of Stan" yet. `testing/app/other-links.test.mjs`.
- **Discuss is a conversation that changes the town, and a button, not a stop** (owner, 2026-12-10: "back to 10 tabs + a chat icon on the right"; it was stop 11 for a day). `chatButton` in `admin-shared.js` ends the second row of the band on every page of `/v2/` and opens a small panel under it holding `v2/stop-discuss.html?frame=editor`; the panel goes on a click anywhere else (another frame tells the page with `erb-pointer`, as every framed page does; the window losing focus and Escape do too) and comes back with the conversation, which the page keeps loaded and the tab keeps (`sessionStorage`). Its words are `chat-*` in `PageTexts`. A stop's hover is `Label: Shows`, so a stop that is only its number when the band narrows still says its whole name. `testing/app/discuss.test.mjs` drives it with real clicks. (owner, 2026-12-10: "we talk to the chatbot about the
  conceptual changes, and it updates the model"). `v2/stop-discuss.*` is the panel's page; `POST /api/discuss` (`lib/discuss.mjs`) runs a
  language model with seven tools (describe the town; state or unstate a fact; switch a rule; add a person; add a property for people
  or for schools; set a setting). Each tool is an operation the pages already use, handed in by `server.js` (`explainer.addFact`,
  `switchFact`, `switchRule`, `addThing`, `concepts.edit` addColumn, `town.edit`) and each is one `write()`, so what the chat did is
  undone and saved like any other change; the model decides nothing the pages cannot. **The model is reached with
  `ANTHROPIC_API_KEY` from the app's environment, read when a message is sent (owner's explicit yes, 2026-12-10)**; a missing key is
  an error that says so, with no other route and no stand-in. `DISCUSS_API_URL` names another Messages-API address and exists only so
  `testing/app/discuss.test.mjs` can stand in for the service (nothing in a test uses a key or costs anything). A property added by
  the conversation or from a card is the concept form's `addColumn` (`Person` or `School`), never a table made by code.
- **The model's rulebook editor is made level with the town when it is opened, and again whenever it builds again after that (2026-12-13)**: an editor's own Rebuild loads the file's rows (version 1), which the owner saw as "the rulebook does not match the current town"; `keepEditorLevel` (the look at `GET /api/town-admin/changes`) puts the town's rows back once the editor's boot page says it built again, and never while the file changed since (that is the editor's own Save, waiting to be taken in). `testing/app/editors.test.mjs` holds it. Before that it was leveled at the opening only (2026-12-10; owner: "leave the
  editor out of all updates except when the rulebook tab is selected directly", after keeping it level on every write had it in the way
  and the editor stopped starting): `followTownEditor` in `server.js` (over `mirrorOf` in `lib/engines.mjs`, the Postgres engine's own
  mirror) runs when `GET` or `POST /api/editor` is asked for that form (`openedEditor`), which `editor.html` does when the stop or a
  link opens it, before the page goes to the editor. The state of an editor that follows says `follows: true`, so the header's
  link to it goes through `editor.html` even while it runs (`editorHref`). No write and no look of the header touches the editor's
  database (`GET /api/town-admin/changes` says how it stood at the last opening as `editor`). It writes no file. An editor that is not
  running is no error; one rebuilt from the file loads the file's rows and the next opening puts the town's back; one built before
  the town's schema changed is asked to rebuild once. Tests start the app with `SDLAF_EDITOR_PG_PORT=1` (`startApp`) so they never
  touch a real editor's database. **An editor's launcher is given the app's own `effortless` command** (`cliEnv`, as the jobs are):
  without Docker `edit-rulebook.sh --host` needs it, and a preview's trimmed PATH has none.
- **Docs (stop 10) is the model's documentation in all 16 languages**, with the language picker: the build step
  `townrulebooktodocumentation` runs `rulebook-to-documentation -p languages=all -p rulespeak=true` on the model's rulebook and
  writes `app/public/town-docs/` (the 25 MB `documentation.html` is not committed, like the ontology's; a published stage makes
  it at publish because it is inside the app's folder). The model's own folder keeps its English `rulespeak.html`.
- **Stops made for the line** are `v2/stop-*.html` with their script: `stop-owl` (the ontology's Turtle edited on the
  page: Apply the text is `POST /api/owl/import`, the platform's one reader; the SHACL beside it is the town's and
  only read), `stop-linkml` (the stop's form as a LinkML schema and data, written by the server's `linkml-export`
  job from the live rows; the data is edited on the page and Apply the text is the `linkml-import` job, the same
  two jobs the header's More starts; the schema is read) and `stop-file` (a stop whose form is a file worked on in a
  tool of its own).
- The line's words are `line-*`, `stop-*`, `brand*` and `app-*` in `PageTexts`. The campaign's words (the drinks of the
  coffee post) never appear in the app.
- **A job that takes a file may say what the file is after its kind** (`linkml-import?name=data.json`):
  `RulebookAdmin.jobs` finds the job by the kind alone. Until 2026-12-08 it looked the whole address up, so the
  header's own Import LinkML data ran the job, showed an error and never loaded the result.
- `node --test testing/app/stops-page.test.mjs` holds all of it in headless Chrome.
- **`node --test testing/app/lap.test.mjs` is the lap** (several minutes): from Start blank, one change at each stop,
  made the way that stop makes it, and after EVERY change the ontology's OWL, the concept form's LinkML data and the
  town's workbook each go out and come straight back with no error and nothing changed. A stop that gains a way to
  change the town gains its step there; what a stop cannot do yet is a `todo` in that file with the reason, never a
  gap. Run it before a change to an export, an import, `FORMS`, `sdlaf.mjs` or either rulebook's facts is pushed.

## Four tabs, four sides of one town, and the SDLAF model: `talismans-southpark-sdlaf/` (2026-11-29)

The app is four tabs, ordered from her page to the model, with the same header on every page
(`header` in `admin-shared.js`; see "One header on every page" below). Owner, 2026-11-29: "We are
looking at 4 different sides of the same coin ... we can change anything, and then switch to
another tab, and see those changes."

1. **Talisman's explainer** (`/`): her page, computed from the ontology rulebook. It is one page
   (there is no "original" and "tools" mode any more; `?step=1` and `?step=2` land on it). It
   follows the engine picked in the header like every tab; the `Engines` row marked `IsDefault`
   (TypeScript) is the one a first visit starts on. `testing/app/explainer-page.test.mjs` holds it.
2. **The ontology form** (`/admin.html`): every table of the ontology rulebook.
3. **The concept form** (`/concepts.html`): the same rows as concept tables.
4. **The town as a model** (`/sdlaf.html`): the same facts in the SDLAF rulebook.

No tab may show a different town. A change made on any tab is on the others at their next read,
and a tab that has not shown it yet carries a dot until it is visited (`southpark.seen` in
`sessionStorage`). Her graph can stay open beside tabs 2-4 (Graph in the header: `/?embed=1` in a
frame, drawn again whenever the rows or the engine change; `admin-page.test.mjs` holds both).

`talismans-southpark-sdlaf/` is a project of its own inside this one (its own
`effortless.json`, generated substrates, editor on 43631-43633 and database
`erb_talismans_southpark_sdlaf`): the same world as an ordinary rulebook, with no statement
store and no rule engine. Its README maps each fact and rule to its field.

- **Only the fact pattern goes back and forth**: which individuals there are, which facts are
  stated, which rules are on. `app/lib/sdlaf.mjs` is the one mapping: `project` (her stated
  facts as the model's rows), `state` (the model's rows stated as her facts, through
  `explainer.stateFact`, the Add fact form's own path) and `outcome` (the model's computed
  flags, named as her facts). The two tools in `talismans-southpark-sdlaf/tools/` are that
  module on the two files.
- **`FactPatterns` (a table of the SDLAF rulebook) is the contract**: where each kind of fact
  lives and which flag shows each kind of conclusion. The mapping, the page and the tests read
  those rows. Never name an SDLAF table or field in `app/` code; add or change a pattern row.
- **The town's file is where the facts come from; the two stay level while the app runs.** The model's
  rows (`model` in `server.js`) are re-made from her ontology's rows whenever they change (`town.level()`);
  an edit to the model's rows is stated back at once (`town.edit`), and what her ontology refuses changes
  neither. At start and at build, the town file is laid first (see "The town model is the whole truth"). The SDLAF file keeps what is its own: its schema, its formulas, `FactPatterns`,
  its page's words (`PageTexts`) and any column no pattern names.
- **A town setting is a field of both rulebooks' one-world row (2026-12-10).** "A big school has at least N students" is
  `Reasoning.BigSchoolMinSize` in the town and `Graphs.BigSchoolMinSize` in the ontology (a `FactPatterns` row of kind `setting`
  names the town's field; the ontology's has the same name). `project` reads it from the ontology and `state` writes it back, so
  a changed setting is an unsaved change, is in the version a Save makes, and Switch brings it back. It was held only in the
  town until then, so changing it showed nothing to save. A new setting is a field on both rows with the same name, a `setting`
  pattern, and the project's build. `testing/app/setting-is-unsaved.test.mjs`.
- **Make v1 writes both files** (and the concept file); Save writes none (see "The rulebook's
  versions"). `node tools/ontology-to-sdlaf.mjs --check` in the SDLAF folder says whether the two
  are level; a test fails when the committed files are not.
- **The model computes for itself.** The same three engines run it, from its own generated
  code and database (`modelEngines`); the page reads computed values only from them. Its
  Postgres engine mirrors the live rows into `erb_talismans_southpark_sdlaf`, so nothing else
  may load that database while the app runs: `talismans-southpark-sdlaf/testing/test_sdlaf.py`
  and the app tests use `erb_talismans_southpark_sdlaf_test`, and a second copy of the app is
  given `SDLAF_DATABASE_URL`. (The model's own build does reload it; the engine then mirrors
  the live rows again on its next read.)
- **`node --test testing/app/two-rulebooks.test.mjs` is what "the two say the same" means**:
  hundreds of states from both sides, the same facts in effect, conclusions, contradictions
  and counts after every step. Run it when a change to either rulebook's formulas, to
  `FactPatterns` or to `sdlaf.mjs` is about to be committed. Two things it taught: a conclusion is a fact that holds
  and that nobody stated (so the model tells `Holds` from `IsConcluded`), and of a property
  with one current value the statement made last is the only one that can be in effect, even
  switched off (so the record tables keep switched-off rows).
- **The model's page (`app/public/sdlaf.js`) is drawn from `FactPatterns` and the rows.** Which
  rule answers for a conclusion, which count rolls it up and which totals head the page are
  columns and rows of `FactPatterns` (`Rule`, `CountField`, kind `total`); a picture is a lookup
  on `Individuals`, drawn with the one crop every picture has (2026-12-08: as wide as the circle, from the top,
  `xMidYMin slice`; `testing/app/portraits.test.mjs`). When the page wants to show something the rows do not say, add the
  field to the SDLAF rulebook; never read it out of a formula's text or join rows in the page.
  Its words are the SDLAF rulebook's own `PageTexts` (optional `group-<Table>` and
  `stat-<Field>` rows name a table or a count in plain words).
- A schema change to the SDLAF rulebook needs its build (`effortless build` in that folder)
  and the app restarted; the app does not rebuild it.

## Formula traps found here (all three engines must agree)

- **Arithmetic on a blank, and a lookup through an empty link.** Postgres, TypeScript and
  Python coerce a blank number to 0 and compute a lookup through an empty link as the
  target's formula on a blank row; the generated OWL rules leave both blank. Write formulas
  so that neither is reached: guard the sum (`IF({{Holds}}, 100000 + {{Key}}, 0)`) and make
  a calculated field blank on a blank row (`IF({{Kind}} = "", "", ...)`). "Compare the
  engines" finds these at once.
- **Wide order keys.** `Firings.OrderKey` and its relatives are datatype `number`: they
  reach 2e15, which overflows a Postgres `integer`.
- **A lookup through an empty link inside a rule's premises.** `Firings.Second` is blank for a
  one-premise rule, and `SecondHoldsAfterRound<n>` is then FALSE on Postgres and TypeScript and blank
  on OWL. Every formula that reads it writes `OR({{Second}} = "", {{SecondHolds...}})`.

## Rules for this project

- **Do not copy her prose or her embedded images into the repo.** Her article is
  subscriber-only and her page text and illustrations are hers. Short interface strings
  (headings, hints, rule explanations, source lines, card and alert wording) are
  `PageTexts` and other rows; her long explanatory sections are not. Portraits are linked
  to Fandom from `Portraits`, never downloaded.
- **Never present the page as hers.** The byline and footer say it is a rebuild of her
  explainer and link to the original.
- **Tab 1 keeps her layout, cards and wording.** What Effortless adds there is the header, the
  hover on derived values, and `effortless-note` lines inside her cards (the town's three counts
  in her conclusions card); its wording is `PageTexts`. Never add a card of our own to tab 1.
- **What Effortless added looks like it.** A card it added is `class="card effortless"` with
  an `effortless-tag` inside; a note inside one of her cards is `effortless-note`. All of it
  is drawn in `--fx`, a colour her page never uses (`style.css`, last section). Do not name a
  class `fx`: the explainer tool's stylesheet (`dag.css`) owns `.fx` for a formula's text and
  turns the whole card monospace. Each editor page sets `--fx` to the colour of the form it
  edits (`--onto` on `/admin.html`, `--concept` on `/concepts.html`).
- **A control says what kind it is.** A switch is `.switch`; a button does something to the
  rows; a link that goes somewhere is underlined and carries `data-kind="page"` (another page
  of this app), `"newtab"` (opens beside it) or `"back"`; a button that moves a file carries
  `"download"` or `"upload"`. The stylesheet draws the mark and `nameKinds` gives it its
  words (`kind-*` in `PageTexts`). Never make a link look like a button, or a button like a link.
- **A version is named, and Save is the Versions page; Undo and Redo go change by change** (owner, 2026-12-09).
  The header's Save is a split button, "Save v<n>" (the next version, `pending.number`) and a ▾ that carries the red count
  of unsaved changes (10+ past ten; owner, 2026-12-10). The ▾ opens a popup in place (the change list, the name field focused,
  Save, Discard, a link to the versions page); the main part and Ctrl or Command S (`goSave` in `admin-shared.js`; a text
  typed on a stop is taken in first, through `window.erbSave`) open `/versions.html?save=1&return=<the page you were on>`, where the next version is a
  row of its own (`versions.pending` from `GET /api/versions`): a name is required (the server refuses a Save with
  none, `versions-name-required`; rows that say what a version says are that version and need none; a version
  taken in from a file names itself), Save v<n> goes back to `return`, and Switch, Make v1 and Reset wait (the
  server refuses them too) until the changes are saved or discarded. **Undo and Redo** are `RulebookEdits`, a
  table of the rulebook kept in the app's database like `RulebookVersions` (`DATABASE_TABLES` in `hub.mjs`; one
  shared reader of such tables, `lib/dbtable.mjs`; the record is `lib/edits.mjs`): `write()` in `server.js` diffs
  the rows before and after each write (`Workspace.diffSince`) and records it as one change; `POST
  /api/edits/undo|redo` applies it the other way (`applyEntries`). A change that makes the rows a new baseline
  (a Save, a Discard, a Switch, a file taken in) starts the record over (`Workspace.baseline`); a new change
  drops what was taken back. Because every write records, **a write needs the database**: with it unreachable the
  change is refused and undone, in words. The rows a change made only for the rules to read (candidates) are
  counted apart from the ones the reader changed (`isDerivedEntry`). `testing/app/undo.test.mjs` and
  `save-flow.test.mjs` hold it.
- **The rulebook's versions: version 1 is the file, the rest are rows of the app's database**
  (`app/lib/versions.mjs`, `/versions.html`; owner, 2026-11-29: "THE PLATFORM and THE RUNNING APP
  are two VERY DIFFERENT things ... v2, v3, v4 are EPHEMERAL at the project level"). Version 1 is
  the rulebook file as the app finds it (git's, or a release's), whatever number its `__meta__`
  carries; the platform builds it, and Effortless Loops watches it. Every Save is the next version,
  one row of the rulebook's `RulebookVersions` table in the app's own database (`DATABASE_URL`):
  read from `vw_rulebook_versions`, written to the base table, plain SQL. A database the build loads
  again has only version 1, so Dev's later versions go with it; a published stage's database keeps
  its own; an app started again on the same database still has them. A version is named by the
  SHA-256 of what it says (`contentHash`: every table's fields and stored rows, without the
  `rulebook-version` and `version-name` rows of `__meta__`), so rows that say what a version says
  are that version. "Unsaved" means: differs from the version the rows are at (`Workspace.saved`,
  made by `settle`). **Only Make v1 writes the rulebook file, the concept file and the model file**
  (`Workspace.writeFile`), and sets the versions kept so far aside (`SetAsideAt`), not deleted:
  that is the moment the platform should rebuild. Save, Switch, Reset, Discard, a conflict and a
  file taken in write no file. A rulebook file saved from outside is the new version 1; the versions
  in the database stay. `RulebookVersions` is in `DATABASE_TABLES` (`app/lib/hub.mjs`): no part of
  the town (not rows, not hashed, not mirrored by an engine, not in Excel or the concept form).
  `.rulebook-versions/` on disk was the store until 2026-11-29 and is no longer read. The committed
  rulebook files carry version 1: keep it so.
- **Take data and Take rules (versions page, 2026-12-10; the buttons read Just Data and Just Rules, after a database and a rulebook icon, since
  2026-12-11)**: `POST /api/versions/<n>/take/data|rules` (`takeFromVersion` in `server.js`) lays
  just a version's facts over today's rules, or just its rules over today's facts, as unsaved changes (no `settle`), so Save names the
  combination as the next version, or goes to the version that already says the same (the pending row's `twin`). Which tables are the
  facts and which the rules are the `__meta__` rows `version-fact-tables` and `version-rule-tables` (which holds `Graphs` since 2026-12-12, so the big-school setting is a rule: Just Rules moves it, Just Data leaves it, owner: "a small school should get big by moving the rules, and a big school small by just changing the data"), read from **version 1** (a saved
  version's own `__meta__` is its content and may predate them); every other table (words, layout) is untouched. After the rows are laid
  `syncCandidates` runs; stated facts it would drop (`lostStated`: no property or person left to stand on) make the take refuse, by name,
  with nothing changed. Known limit: Switch lays a version's `PageTexts` too, so a saved version that predates a new page text lacks it.
  `testing/app/take-versions.test.mjs`. **Every row says what its version says about the schools** (owner, 2026-12-12: "make the
  setting part of the rules, and the count as part of the data side of things ... the data are the facts"): under Rules, how many
  students make a school big (`Graphs.BigSchoolMinSize`); under Data, each place somebody attends and how many attend it
  (`Things.CountAsPlace` where `NodeKind` is `place`), and the unsaved row says the combination a take made. A version is not the live
  rows, so the default engine computes it over the version's own rows (`saysOfSchools` in `server.js`, the TypeScript engine's
  `evaluateRows`); the page counts nothing. `testing/app/version-schools.test.mjs`. **No row of the versions page moves when another version becomes current** (owner, 2026-12-11): every
  row holds the same buttons in the same places (on the current row they are `.held`: unseen, inert, with "current" over Switch's), and a
  switch that worked says nothing in the header's tray, whose message would push the list down; the line above the list says it.
- **What a reader opens with the explainer is the rule, never the sentence that words it** (owner, 2026-11-30: the film
  drilled into "Marvin is grandparent of Stan" and spent its layers on how the English is spelled). A conclusion is marked
  as the fact that holds (`Statements.Holds` on tab 1; the conclusion flag its `FactPatterns` row names on tab 4); the card
  or sentence that words it (`Firings.CardText`, `Words`, `Name`) is plain text and carries no mark. Tab 4 has the
  explainer too, built from the model's own rulebook (`/sdlaf-model/explainer/`) and run on the model's own rows
  (`GET /api/sdlaf/rows`) with the model's own generated TypeScript, which the server serves from
  `effortless-typescript/` as the explainer's own `typescript/` folder (a folder named in `init()` is remembered for the
  whole site and would send tab 1's witness to the model's code). A new derived value on a page gets its mark
  (`dag(...)` in `sdlaf.js`, built from the pattern and the field, never a table name typed into the page).
  `node --test testing/app/explainer-opens.test.mjs` holds it: every mark names a real field and row, and what opens
  behind a conclusion contains no wording field.
- **The ontology's own tables lead, and the rest is one fold away** (owner, 2026-11-30: "group the ontology tables at the
  top - and then have a collapsable UI/UX section with the rest of the infrastructure tables"; a fact's line in the file
  showed 63 values, 51 of them computed). Which tables are the ontology's own is a row of the rulebook: `__meta__`
  `ontology-tables`, a list in the order they are shown. Tab 2's list (`admin.js`) shows those first and folds every other
  table under "Behind the page"; the meta tables (`isMeta` in `admin-shared.js`: `ERB*` and `__meta__`) keep their switch
  inside that section. The rulebook file page (`file.js`) opens on the same view of the file: the ontology's tables with
  their stored fields and rows only, each other table one line until it is picked under Go to, and a switch each for the
  computed fields and for the other tables. The file itself is not changed by any of it. A new table is "behind the
  page" unless that row names it; never type a table's name into a page to say where it is listed. Tab 3's list
  (`concepts.js`) does the same by what the mapping says each table is: the individuals, classes, relationships and
  values lead, and the rest of the concept rulebook (its Schema rows, the linked tables, `__meta__`) is folded under
  the same line. Tab 3's grids show a table's rows in the order of their keys: an edit to a fact is a new statement,
  so in the mapping's own order the row just edited jumped to the end (owner, 2026-12-01: "always sort by the id or
  name column"). Tab 2 shows the file's own order, which an edit never changes. `node --test
  testing/app/admin-page.test.mjs` holds all three pages.
- **A test asks `tempDir(prefix)` (in `testing/her-app/lib.mjs`) for a temporary folder, and never calls
  `fs.mkdtempSync` itself**: the folder is removed when the test's process ends. Until 2026-12-02 no test removed
  its folders; 2,486 of them (1.8 GB) filled the disk, Docker Desktop stopped and a test failed with "No space left
  on device". `node --test testing/app/temp-folders.test.mjs` holds it.
- **Tests start from the committed rulebooks** (`committed`, `committedHub` and `startApp` in
  `testing/her-app/lib.mjs`), never from the project's own files, which hold whatever was last saved.
- **Make v1 writes stored rows only** (`writeHub` in `app/lib/hub.mjs`): never schema, never computed
  values, and never over a file that changed on disk since it was loaded.
- **Loading the database**: the build's last step (`init-db`, `scripts/reset-project-db.py`) drops, creates and
  loads `erb_talismans_southpark_ontology`; `python3 ../../scripts/erb_project.py talismans-southpark-ontology --reset-db`
  does the same without a build. (Until 2026-11-26 the step failed on most builds; this note said so until 2026-12-01.)
- **The documentation step writes inside the app's folder** (`app/public/rulespeak/`, served at `/rulespeak/`): the
  28 MB page is not committed, and a published stage has only what is committed plus what the steps inside the app's
  folder make at publish. Written to the project root it answered 404 on the published site (2026-12-02). Anything
  generated, not committed and served by the app goes inside `app/`.
- **The documentation step calls `rulebook-to-documentation` itself** and writes `documentation.*` there: the
  forwarding `rulebook-to-rulespeak` answered "no files" for all 16 languages of this rulebook (root finding `cr-29-03`:
  it ran out of memory; fixed and published as v2026.12.01.2346, which hands back all 16). The step stays as it is: it
  is the same tool, called directly. It keeps the name `rulebooktorulespeak`, which the canonical project shape looks for.
- **Start the app in the foreground** (`./start.sh`). A detached server is refused by
  Postgres.app's client check and the Postgres engine reports itself unavailable.
- **The rulebook editor** runs in its own container with its own database, on ports
  43611 (API), 43612 (UI), 43613 (Postgres), pinned in `start.sh`. Its Save rewrites the
  rulebook file with computed copies baked in; the app takes the file in (next rule).
- **A rulebook editor is a link, and the app starts it.** `GET /api/editor?form=` says whether a
  form's editor is running, `POST /api/editor/start?form=` runs this project's own
  `./start.sh --editor` or `--concept-editor` (never a second launcher), and `/editor.html`
  is where a link goes while its editor is not running. The header's More draws the link of the
  form the page acts on, on every page; never show an editor as a note with no link.
- **🛑 Every rulebook editor RUNS, everywhere the app runs, the published site included. Turning an
  editor off, hiding its link, or saying it is "not available here" is NEVER a fix and never an
  option to offer** (owner, 2026-11-29: the editor is the point of the demo; a site where it cannot
  run "literally defeats the entire purpose"). When an editor cannot start somewhere (no Docker on
  a published site, a missing tool, a port), the bug is that it cannot start: make it start there,
  in the platform when the platform is what lacks it. A message that says why it has not started
  yet is fine as a stopgap beside that work, never instead of it.
- **Where there is no Docker (a published site), the editors run here, under `/editor/<form>/` of
  the app** (2026-11-29). `start.sh` runs the generated `edit-rulebook.sh --host` (the same editor
  as this user: its own Postgres cluster, build and state in a folder of its own, on the pinned
  ports plus a `*_VITE_PORT` for its page), and the app starts it with `EDITOR_BASE_PATH=/editor/<form>/`
  and passes every request under that path on to it (the pass-through before `express.json` in
  `server.js`). With Docker it is the container on its own port, as before. The tools that make
  this work are the platform's: `effortless-rulebook-editor` (`--host`, `EDITOR_BASE_PATH`),
  `rulebook-to-vite-admin-portal` (its `lib/base.js`), and the stage's `rulebook-editor` tool
  (`needs` in `effortless-app.json`: Postgres, the CLI, curl, inotify-tools, psmisc).
  `testing/app/editors.test.mjs` holds the app's side.
- **A file saved from outside the app is taken in by the server, in one place**: `takeFiles` in
  `app/server.js`, which runs when a page asks how things stand (`GET /api/town-admin/changes`, every
  few seconds, from the header in `admin-shared.js`). The rules for what is taken and what
  waits are the table in the README's "The rulebook editors"; `testing/app/editors.test.mjs`
  holds each row. Do not add a file watcher or a second poller, and never take a file over
  unsaved changes or over a later version: what would be lost is not ours to choose.
- **A conflict is the reader's to settle** (2026-11-28). When the rulebook file changed on disk
  and was not taken in by itself, the state every page loads carries `conflict` (`conflict()` in
  `server.js`), and `showConflict` (`admin-shared.js`) puts the two choices in the header's
  `#conflict`: `POST /api/town-admin/conflict` with `keep: 'mine'` (the file is version 1 now, and the
  rows here are kept as the next version in the database) or `keep: 'file'` (the unsaved changes
  are dropped and the file is taken by `takeHub`, the same code as when nothing is unsaved).
  Neither writes a file. Its
  words are `conflict-*` in `PageTexts`. A test in `editors.test.mjs` and one in
  `admin-page.test.mjs` hold it.
- **One header on every page** (owner, 2026-11-28: "the header being consistent across the whole
  UI/UX", with the engine, saving the changes "from anywhere anytime there are changes", Excel and
  the rulebook editor in it). `RulebookAdmin.header` (`admin-shared.js`) draws it into each page's
  `#app-header` as ONE Effortless band (owner, 2026-12-09: the plain header "SORT of LOOKS like it is part of the
  legacy app itself"; "The pills and the save, versions, settings, more are just a single Effortless Header"): the
  mark, Effortless and the app's name; the engine and Compare; Graph (tabs 2-4); the version with Save and its list
  of what is unsaved, as one control; and More (the two apps, Start blank, the form's Excel both ways, its rulebook
  editor, documentation, explainer and file, and the versions). Its second row is the app's way round: the line of
  stops on `/v2/`, the four tabs on `/v1/`. The two apps wear the band in two colours (`data-app`, `.band` in
  `style.css`); neither is the colour of the page under it. Never put a control on the band that More can hold, and
  never style a page's own content like the band. Under it, the tray (`#message`, `#conflict`, `#conformance`). A page that is no tab (versions, a file, starting an editor) goes
  back to the tab it came from (`?from=`, the header's `#back`). Owner, 2026-11-29: "the 'more' tab
  can expand a popup with all of the OTHER places to go based on which of the 4 tabs we're on". `GET /api/frame?form=` gives it everything in one request: the
  ontology's `PageTexts`, the form's engines (the model computes on its own), its tools and
  editor, and how things stand. The header is also the one poller (`/api/town-admin/changes` every few
  seconds) and calls the page's `reload()`; a page calls `H.refresh()` after its own writes. A page
  keeps its content and gives the header `onEngine`, `reload` and `quiet`; it never draws an
  engine switch, a Save, an Excel button or an editor link of its own. Its words are `bar-*` and
  `sub-*` in `PageTexts`; `node --test testing/app/admin-page.test.mjs` holds "a change made
  anywhere is saved from anywhere". The count to save (`unsavedTotal`) is the ontology's rows
  plus the model's that follow them; a Save and a file taken in (`takeHub`) settle both.
- **Start blank is a row, not code** (2026-12-08). Start blank (`#blank`, in the header's More on every page) runs the
  `Scenarios` row `blank`: fact baseline `all-off` and a `ScenarioRuleSettings` row per rule, off. Its `ButtonGroup`
  is `header`, a group her page does not draw, so tab 1 keeps her seven buttons. A rule added to `Rules` needs its
  `blank:<rule>` row, or Start blank leaves it on: `node --test testing/app/admin-page.test.mjs` holds that every
  rule is off afterwards.
- **Several sessions and Effortless Loops work in this one checkout** (it sits on the Loops line, `effortless-loops-talismans-southpark-ontology`; the owner
  publishes to Production from the Loops editor). Commit only your own files, by name; never `git add -A`, a stash or a checkout of the folder. Loops rebuilds
  the generated files inside `app/` within seconds of a change to the rulebook, so they change under you.
- **Nothing in the server waits on another process without a time limit.** `layOut`
  (`app/lib/hub.mjs`) runs `scripts/rulebook_layout.py` synchronously inside Make v1 (it ran inside every Save then); on
  2026-11-27 it piped the document to the script's stdin, the pipe stalled twice while the
  machine was short of memory, and the app answered nothing for hours. The document goes over
  as a file now and the call ends after 30 s with an error. Any new call of this kind gets
  both.

## Folders

- `talismans-southpark-sdlaf/` the SDLAF model, a project of its own (see above).
  Its `office/` is the school office page (2026-12-06), served at `/sdlaf-model/office/`: a page of the model's own, made
  from one sentence, that reads `/api/sdlaf`, holds no rules and names this model's tables (the one page that may: the
  app's tabs are drawn from `FactPatterns`). `node --test testing/app/office.test.mjs` holds it to the engine.
- `linkml/` the rulebook as a LinkML schema (a build output of the catalog's `rulebook-to-linkml`, which no conformance
  substrate grades).
- `ontology/` the ontology as OWL (a build output of `oss-ontology-rulebook-to-owl`, which no conformance substrate
  grades). It was `owl/` for a few hours on 2026-12-01 and the open-source owl substrate was graded against this
  project at 74.8%, because the harness then took a step's folder name for the substrate; since 2026-12-02 a step is
  graded as the tool it names (root CLAUDE.md), so a folder's name decides nothing. `tools/` this project's own
  scripts: `sync-candidates.mjs`, `set-rounds.py`, `publish-namespace.py`.
- `app/` the server, the page and the admin. `testing/` the tests. `effortless-*/`,
  `postgres-bootstrap/`, `app/public/rulespeak/`, `explainer/`, `concept-rulebook/` are build outputs;
  never edit them.
- `bootstrap/` is the earlier chat session's output (a first rulebook read off a
  screenshot, its workbook, docs and OWL). It is history, not input to the build.
- `conversation.txt` and `original-post.txt` are that session's transcript and the
  LinkedIn post that pointed at her article.
- `FINDINGS.md` is the digest of that transcript: what was tested, each result, its limits,
  and the positions the session reversed. Read it before quoting `conversation.txt`. The
  transcript states positions it later withdraws, so a passage found by search can say the
  opposite of where the session ended.
- `session-tests/` holds new tests of that session's claims (open-world answers, schema-level
  reasoning with no data, the Pizza ontology), each compared with HermiT. They are not part of
  the build or of the registered corpus. `python3 session-tests/run_all.py` runs them; its
  README has the results and the limits. The generated rulebooks there are not committed.


## Effortless Loops

This project is also worked on in Effortless Loops: @LOOPS.md
