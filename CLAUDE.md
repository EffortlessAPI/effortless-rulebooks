# effortless-rulebooks — doctrine

This repo follows the Effortless Rulebook (ERB) methodology. Load the `effortless-orchestrator` skill first.

## Active continuation

**2026-09-07 reversal.** The 2026-08-30 refactor demoted the CLI orchestrator, the `ssotme-proxy` transpiler bus, the execution-substrate conformance harness, and the honest hard-domain conformance matrix to `rulebook-examples/legacy-runner/`, staged for eventual separation/replacement, while a new root (React explorer + generated editor + a 37-table governing rulebook) took over the repo root. That demotion is reversed: the compiler, the CLI, and the witnessed cross-substrate conformance evidence are the single most differentiating thing in this repo, and burying them behind "no longer privileged, gets no new platform features" doctrine language made external review more skeptical of the repo even though nothing in the engineering had regressed. `rulebook-examples/legacy-runner/` no longer exists as a directory — its entire contents (orchestration, ssotme-proxy, execution-substrates, testing, transpilers, devops, diagnostics, research-campaigns, execution-substrate-gt-explorer, xlsx, plus loose config/docs) moved back up to the literal repo root via `git mv`, and its rulebook was hand-merged into the root's own `effortless-rulebook/effortless-rulebook.json` (legacy's `legacy-runner-rulebook.json` is retired). The old admin portal (`admin-portal/`, `run-web-portal.sh`, and its rulebook tables `AppUsers`/`UserRoles`/`AppPermissions`/`AppNavigation`/`AppScreens`/`AppAPIs`/`RoleScreenHints`/`ClickTargets`/`AdminPortalRuntime`) was deleted outright, not archived — the React explorer is its full replacement. `./start.sh` now launches the CLI orchestrator menu by default; `./start.sh --portal` launches the React explorer + generated rulebook editor (the one web experience for the repo). See `LegacyRunnerCapabilities` in the root rulebook for the capability-by-capability record of what was reversed and why.

**2026-09-12: the CLI absorbed the transpiler bus.** `ssotme-proxy/` is deleted.
The hand-rolled bus existed only because the old CLI POSTed an empty body, so
the proxy had to identify the calling project by finding the CLI process behind
the inbound TCP connection (`lsof`) and reading its cwd — which hard-coded the
repo's folder layout and ignored the step's own `-i`. The CLI now hosts local
tools natively: each injector is a `script` tool under `effortless-tools/<name>/`
whose `transpiler.py` calls `orchestration/local_tool_shim.py`, and the CLI hands
it the rulebook in `EFFORTLESS_INPUT_DIR` and collects `EFFORTLESS_OUTPUT_DIR`
into the step's FileSet. Start it with `effortless serve -port 4242` from the
repo root (the orchestrator menu and talismans' `ensure-orchestrator.sh` both do
this automatically). Two traps this introduced, both silent:
**(1)** the host binds the literal prefix `http://127.0.0.1:<port>/`, so a
`localhost` URL 404s — every step URL says `127.0.0.1`;
**(2)** a collected file with no declared overwrite mode is written once and
*never* overwritten, which would freeze every substrate after its first build
while the build still reported green — the shim therefore writes
`effortless-overwrite-modes.json` (`{"**/*": "Always"}`) on every run.

# main is a straight line; Loops' branch comes into it as ONE commit (2026-11-29)

Loops and effortlessapi.com work on a branch of their own per project, `effortless-loops-<slug>`, and take main into it
before they write. Never merge that branch into main with a merge commit (`git merge`, GitHub's "Create a merge
commit"): it carries every rulebook version and every "Publish: the folder's main into ..." merge with it, and on
2026-11-29 three such merges (two by sessions, one PR) turned main's history into a tangle that had to be rewritten
(the old tips are kept as `backup/*-before-history-cleanup-2026-11-29`). Bring it in as one commit:
`git merge --squash origin/effortless-loops-<slug> && git commit`, or merge its pull request from the project's page on
effortlessapi.com, which squashes and then starts the branch again from main. Before squashing, look at what the branch
would change: its rulebook is the engine's copy (a different layout, computed values baked in), and a project's
rulebook here stays the one in main unless the change is meant.

**GitHub refuses a merge commit on main (2026-12-11).** The ruleset "main is a straight line" (Require linear
history, no one bypasses it, admins included) was turned on after a merge from VS Code took the Loops branch into main
again on 2026-12-10. The same day the release bundles' tokens, which the platform had written into
`deploy/stages/*.cpln.yaml` since 2026-11-29, were removed from history with `git filter-repo --refs`, limited to the
293 commits that held one or descend from one: those commits have new IDs (`05cc68f8` and everything after it on main,
the Loops branch, three `backup/*` branches, the `video/*` tags). The platform writes the yaml without the token since
effortlessapi-www `1710cdde`. A clone made before then has the old history: reset its main to `origin/main`. A rewrite
like that switches the ruleset off for its one push and back on (main still holds 24 merge commits from before).

**A pull request into main can only be squashed (2026-12-15).** The repository offers "Squash and merge" alone (merge
commits and "Rebase and merge" are switched off; the squashed commit's message is the pull request's title and
description). A Loops branch may hold any number of merges: it reaches main as one commit through its pull request, never
by a push or a fast-forward of the branch. South Park's `tools/push-with-loops.sh` pushes its branch and keeps that pull
request open, and carries new work onto the branch when the branch was started again from main after a squash. On
2026-12-15 the 150 commits of that branch since 14 December (21 of them merges) went onto main as 7 commits, and the
branch was started again from them.

**A publish squashes it (2026-12-16).** South Park's `effortless-app.json` says `"publishToMain": true`, so every
successful publish from Loops (any stage) squash-merges the branch's pull request into main and starts the branch again
from it (effortlessapi-www `bcdb1e11`, `stages/publish.js` over `github-user/link.js` `mergePr`); nobody merges by hand,
and a failure to merge is in the publish's log. The same day main from `f52cd4c1` (2026-12-03) was squashed to one commit
per day; every original is on `backup/main-before-daily-squash-2026-12-16`, so the IDs the videos pin still resolve.

# South Park is a repository of its own, and a sub-repo here (2026-12-17)

`rulebook-examples/effortless-open-worlds` is no longer files of this repository: it is `EffortlessAPI/talismans-towns`
(private; main's history of the folder went with it), held here as a git sub-repo (`.gitmodules`). Its Loops branch, its pull
request and "a publish squashes it" (above) are that repository's now; this one has no Loops branch any more. After a clone:
`git submodule update --init` (it needs access to the private repository; without it the folder is empty and everything that
reads the project, the ontology form's tests among them, fails by name). Work on the project is committed and pushed inside the
folder, which is that repository; this repository records one commit of it and does not show it as changed (`ignore = all`):
to move the pointer, `git add rulebook-examples/effortless-open-worlds && git commit`. The plan this is the first step of,
towns as files and South Park out of every name and out of this repository's history, is the project's `notes/towns-plan.md` (closed; its `PLAN.md` holds what is open).
**Its entry in `.gitmodules` is named for its path too** (`rulebook-examples/effortless-open-worlds`; it kept the old folder's name until a reader
pointed at it, 2026-12-17). A checkout made before that holds the old name in its own `.git`: move `.git/modules/rulebook-examples/<old name>` to
`.git/modules/rulebook-examples/effortless-open-worlds`, write `gitdir: ../../.git/modules/rulebook-examples/effortless-open-worlds` into the folder's `.git` file,
and `git config --rename-section` the `submodule.` section the same way. It stays a sub-repo: never copy the project's files back in here.
**The folder is `rulebook-examples/effortless-open-worlds` (2026-12-20; it was `talismans-towns` from 2026-12-17, and `talismans-southpark-ontology` before).** The database is `erb_effortless_open_worlds`, the GitHub repository `EffortlessAPI/effortless-open-worlds`, the sessions' folder `~/.claude/projects/...-rulebook-examples-effortless-open-worlds` (the old one is a link to it); the Loops branch is still `effortless-loops-talismans-towns`. It was `talismans-southpark-ontology`; the folder, its sub-repo path and the Claude sessions of the folder (`~/.claude/projects/...-rulebook-examples-talismans-towns`) moved, and the root rulebook's ids and paths for it follow (`domain-talismans-towns`). Still under the old name until the project's own rename: its database `erb_talismans_southpark_ontology` (so `scripts/tests/test_build_resets_project_database.py` names it), its `effortless.json` database parameter, the sign-in tenant, the `town-copy` image and the effortlessapi.com project.

# THE REPO IS THE PLATFORM, AND THE PLATFORM IS A PROJECT

There is no privileged child folder among the demos: every governed subdirectory of `rulebook-examples/` and `toy-rulebooks/` is an ordinary Effortless project, all with **the same shape**, so any effortless-rulebook-project viewer/editor can open any of them. The repo root is also an Effortless project (`effortless.json` + `effortless-rulebook/effortless-rulebook.json`) — and unlike those demos, the root additionally IS the platform: the CLI orchestrator (`./start.sh`, `orchestration/orchestrate.sh`), the local transpiler bus (`effortless serve -port 4242` over `effortless-tools/`), the execution-substrate conformance harness, the generated rulebook editor, and the React explorer (`./start.sh --portal`) all live here.

**The root rulebook governs — including its own platform infrastructure.** `./effortless-rulebook/effortless-rulebook.json` is the single governing rulebook for the whole repo. It models every governed demo project (`RulebookDomains`), the canonical shape (`ProjectLayoutSlots`), strict filesystem/manifest observations (`ProjectSlotWitnesses`), consistency rules and witnessed violations (`ConsistencyRules`, `ConsistencyFindings`), the delivery programme (`UserStories`… — the `rulebook-to-progress-report` contract), the skill catalog (`ClaudeSkills`, `SkillRoutes`), the route proposal, AND (since the 2026-09-07 reversal) the root's own platform infrastructure: `ExecutionSubstrates`, `SubstrateTradeoffs`, `SsotmeProxy`, `TestingFramework`, `SubstrateContractPhases`, `EvaluationSteps`, `EvaluationArtifacts`, `OrchestrationComponents`, `CoreDataFlows`, `Dependencies`, `AddToolCatalog`, `BuildPipeline`, `FuzzyGradingProviders`, and narrative singletons (`PortalCliParity`, `WriteThroughInvariant`, `BootstrapStory`, `DeveloperJourney`, `ResilienceClaim`). Coverage, readiness, toy/example classification, misfiling, and finding priority are rulebook formulas exposed by generated `vw_*` columns; never recompute or hand-assert them.

**Child rulebooks describe one demo project each.** `rulebook-examples/<slug>/effortless-rulebook/…` describes that domain and nothing else. A domain's business tables never go in the root rulebook; the root's catalog tables (`RulebookDomains`, `RulebookFlavors`, `Glossary`…) and platform-infrastructure tables never go in a demo.

## The canonical project shape

The authoritative list is `ProjectLayoutSlots` in the root rulebook. The universal slots are: `effortless.json`; `effortless-rulebook/` holding the hub named **either** `effortless-rulebook.json` **or** `<slug>-rulebook.json` (both valid — the protocol does not dictate one; the folder disambiguates); a `__meta__` table; `README.md` ending with the *Local transpiler bus* section; `CLAUDE.md`; `rulebooktorulespeak` registered; and an executable `start.sh`. **The `start.sh` requirement applies to the root, every toy, and every example.** The root and fully implemented examples additionally require `rulebooktopostgres` + an init-db step, the `effortless-rulebook-editor`, and an app that reads the views.

`rulebook-examples/` and `toy-rulebooks/` are two physical folders for one concept. They are all project rows: `Area` records the witnessed folder and `Kind` (root | toy | example) is the **declared** classification, a statement of intent that a file count cannot change. `IsFullyImplemented` and `ReadinessState` are derived from slot witnesses against the declared kind; `IsMisfiled` means the folder disagrees with the declaration. To re-classify a project, change its `Kind` and move the folder.

**Every folder directly under either area is a project and needs three rows** in the root rulebook: `RulebookDomains`, its `ProjectLaunchProfiles` row, and that profile's primary `ProjectLocalServices` row. Without them `scripts/scan-project-slots.py` refuses to run at all (found on 2026-11-22 with its last witnesses dated 2026-09-05: two folders and one launch profile were missing); `python3 scripts/tests/test_scan_project_slots.py` says so without running the scan. The one folder that is not a project is `assets/` (the images the areas' READMEs show; `NOT_PROJECTS` in the scan).

Two containers deliberately carry no rulebook and are flagged `IsIntentionalException`: `toy-rulebooks/naked-claude-vs-effortless-claude/` (an experiment tree) and `toy-rulebooks/volunteer-shift-scheduler-demo/` (a scaffold consuming its sibling's rulebook).

## The explainer is on every project (2026-11-22)

Every project's `effortless.json` carries a `rulebooktoexplainerdag` step (`rulebook-to-explainer-dag`), the repo's most
particular differentiator: hover a derived value for its rule and its witnessed values down to ground truth. A React app
names it with `-p react=true` (it writes `explainer-dag/`: `shim.tsx` over `vendor/`, the names the apps always imported:
`DagCell`, `DagToggle`, `FieldDag`...); every other project writes the static explainer to `/explainer`
(`explainer/rulebook-explainer-dag/pages/index.html`, which opens from the file system). A file over 5 MB (the PKO one is 21 MB)
is generated, not committed (`/explainer/` in the project's `.gitignore`). `rulebook-to-react-explainer-dag` is retired: it is one
call to the new tool with `react=true`. `python3 scripts/migrate-explainer-step.py [--write --generate]` puts any project on it.
The `rulebook-to-rulespeak` steps are unchanged: that tool is now a call to `rulebook-to-documentation` and still writes
`rulespeak/rulespeak.html` (with "Docs" wording and a note that RuleSpeak® is coming).

## Any rulebook as an ontology: `rulebook-to-ontology` and `ontology-to-rulebook` (2026-12-02)

Two catalog tools (Versioned-Stable-SSoTme-Tools, beside `rulebook-to-owl`) own the ontology mappings. Rulebook in,
four files out: the concept form, the ontology form, OWL 2 in Turtle (inside OWL 2 RL and OWL 2 DL; ROBOT and HermiT
hold it in the tool's tests), and SHACL shapes for the closed-world checks. A rulebook whose `ERBTables` /
`ERBFields` carry an `OntologyRole` column is read as a DOMAIN model (a relationship table is a property, a records
table states its rows switched on, a yes/no field is class membership; inverse, symmetric, transitive, chain,
subproperty, disjoint, domain, range, subclass are declared there; `ERBOntologyAxioms` holds what belongs to the
ontology alone); what the structure says is inferred (one cell is `owl:FunctionalProperty` and `sh:maxCount 1`) and
a declaration wins. `ontology-to-rulebook` is the other way (any Turtle in, a rulebook out that writes back the same
graph; what tables cannot hold is kept in `ERBOntologyAxioms`). The column list is the docstring of
`domain_ontology.py` in the tool.

**`orchestration/ontology_form.py`, `orchestration/ontology_owl.py` and `scripts/rulebook_layout.py` are the tool's
own Python, not copies:** each loads `orchestration/rulebook-to-ontology/runtime/`, which the root build step
`rulebooktoontologyruntime` writes (`-p runtime=true`). Change the tool, publish it, build; never edit the runtime.
The South Park app's `app/platform/` carries its own copy of the same Python (the project reads nothing outside its repository: `testing/app/standalone.test.mjs` there).

## Any rulebook as LinkML: `rulebook-to-linkml` and `linkml-to-rulebook` (2026-12-06)

Two catalog tools (Versioned-Stable-SSoTme-Tools, beside the ontology pair) own the LinkML mapping, and they are one
mapping with two names (`linkml_form.py` in `rulebook-to-linkml`; the other forwards with `-p direction=to-rulebook`).
Rulebook in, two files out: `<stem>.linkml.yaml` (a class per table, an attribute per field, the first field the
`identifier`, a link a `range`, `nullable: false` on a stored field `required`) and `<stem>.data.json` (the rows, an
instance of the schema that `linkml-validate` checks; `-p data=none` leaves it out). The rulebook comes back the same
file, byte for byte, and the tool refuses to write a schema that would not give its rulebook back.

- **A formula is carried, never translated.** LinkML has no lookup across classes and no aggregation, and its
  `equals_expression` reads only the object's own slots. A derived field is an attribute with `erb:formula` and
  `erb:fieldType` (the `erb:` prefix `rulebook-to-ontology` writes in OWL), and its "never blank" is `erb:nullable`:
  rows are never required to state a computed value. Never add a partial translation to LinkML's expressions: that
  would be an engine nothing grades.
- **LinkML's validator is a closed-world check of a rulebook's rows against its own schema.** On 2026-12-07 every
  rulebook of this repo (44) and of the tools' conformance corpus (27) came back from LinkML byte for byte and its
  schema was accepted by LinkML's metamodel; the validator accepted the rows of 30 of the 44 (the three South Park
  ones among them) and of 18 of the 27. What it found in the others: rows with keys no field declares (PKO's 24); a missing value where a stored field is
  `nullable: false`; computed numbers baked into the rows as text (7,163 cells of the root rulebook, the
  `ConsistencyFindings` counts first); and a bare date in a `datetime` field (star-trek's air dates: LinkML's
  `datetime` is RFC 3339, stricter than the engines, which read a bare date as midnight UTC). The tool writes the
  rows as they are, so none of it is hidden. Never loosen the tool to make a rulebook pass.
- **LinkML in** is LinkML's own reading (`SchemaView`: imports, `is_a`, mixins, `slot_usage`) laid out as its own
  relational mapping: a table per class with inherited slots, a table per enum and per multi-valued slot, and
  everything the schema says kept key by key in `ERBLinkMLFacts`, so the same schema document is written back and a
  change made in the tables is laid over it. LinkML data and a rulebook together (`-i data.json,rulebook.json`) lays
  the data into that rulebook in place of its rows.
- A project that wants the schema as a build output names the step `rulebooktolinkml` (South Park's `linkml/`). The
  harness grades it as nothing. The South Park app's Excel and LinkML routes are one loop over its forms
  (`FORMS` in its `app/routes/formats.mjs`).

## The ontology form: any rulebook in the South Park model, and back (2026-11-26)

`oss-rulebook-to-ontology-rulebook` writes any rulebook in the ontology form of `rulebook-examples/effortless-open-worlds`
(tables are classes in `Things`, records individuals, fields `Properties`, cells `Statements`); `oss-ontology-rulebook-to-rulebook`
gives it back. Both call `orchestration/ontology_form.py`, the one mapping. The form's definition is the South Park rulebook itself,
read at run time: a change to its model tables is a change to the form, so run `python3 scripts/tests/test_ontology_form.py`
(the whole corpus round-trips identically, and South Park goes to concept tables and back). A formula outside the five rules
rides along in `Properties.Formula`; candidate rows stay the job of `app/lib/candidates.mjs`.

**An ontology's own concept rulebook holds concepts, in tables, and nothing in a blob (2026-11-27).** South Park extracts to
`Things`, a table per class, a table per many-valued property and a column per one-valued property. What a table IS is read from
its fields (`Thing` + `IsAsserted` is a class; `Subject` + `Object` or `Value` is a property; the tables those link to are its
domain and range). What structure cannot say (labels, symmetry, the inverse, chain and disjoint axioms) is rows of `ERBTables`
and `ERBFields`. The page's own tables and its record of each fact stay in the ontology: `inject` lays a concept rulebook over a
**base** ontology (`--base`, default the South Park rulebook), switching facts on and off against the base's computed
`IsInEffect` and taking its computed next numbers, so the base must be built. `edit_concepts` is the one place a class's or a
property's table is made; `view` and `edit` on the command line are what the South Park app's Concepts page calls. Never put
vocabulary back into `__meta__`: the one thing it says is `ontology-form = concepts-of-an-ontology`.

`ERBTables` and `ERBFields` there are the platform's Schema module (the generated rulebook editor's Modules > Schema: one row
per table and one per field, `GET /api/erb/schema` on a running editor lists its fields), with the ontology's attributes as
further columns, so the concept rulebook opens in the generated editor like any rulebook. A project's
concept rulebook is written, into a folder of its own, by the project's own build step: South Park's `concept-rulebook/` step is its
`tools/extract-concept-rulebook.py`, over its own `app/platform/` (`scripts/tests/test_ontology_form.py` runs it on a copy). This
repository's `scripts/extract-concept-rulebook.py` was that step until 2026-12-22 and was removed on 2026-12-24, when no project named it.

## The ontology form as real OWL, and a reasoner's reading of it (2026-12-01)

Two tools write and read the DOMAIN a rulebook in the ontology form describes, as the OWL an ontologist opens:
`oss-ontology-rulebook-to-owl` (classes, properties with `owl:inverseOf`, `rdfs:subPropertyOf`,
`owl:propertyChainAxiom`, `owl:propertyDisjointWith`, symmetric, transitive, domain and range, the individuals, the
facts in effect, and the `VocabularyLinks` to outside vocabularies) and `oss-owl-to-ontology-rulebook` (the same file
back, laid over a base through `ontology_form.inject`; anything the model cannot hold refuses the whole file, by name).
Both call `orchestration/ontology_owl.py`, the one writer and reader. This is NOT `oss-rulebook-to-owl` /
`rulebook-to-owl`, which encode any rulebook's tables and formulas as classes and SHACL rules: that one is an
execution substrate, this one is the ontology itself. A term's IRI is `__meta__` `model_namespace` + its id, unless a
`VocabularyLinks` row says it IS an outside term. `python3 scripts/tests/test_ontology_owl.py` holds the mapping (and
that the Turtle model Jessica Talisman's own page offers is a subset of the South Park export).

`orchestration/owl_reasoner.py` hands that file to HermiT (ROBOT in Docker, through the harness's own runner in
`execution-substrates/owl/take-test.py`) and holds what it entails against the rulebook's `Statements.Holds`, fact for
fact, with only the axioms of the rules that are switched on. HermiT is the answer key, never an engine. It applies no
rule itself, so it never files a fact as "may follow from a self link" (until 2026-12-25 any self link HermiT concluded
excused every other fact only HermiT held, and the two were said to agree over a real difference): `settle` has the
caller state HermiT's self links on a scratch copy, compute it and asks HermiT again, and the answer is the same facts,
the same facts once those links are stated, or a difference. Its answer names the classes HermiT says can have no
member (`unsatisfiable`, since 2026-12-25: ROBOT stops at such a class, so the individuals are asked about a second time
with each such class's own axioms left out; until then a world with one was reported as not reasoned over). This file and the open-worlds project's
`app/platform/orchestration/owl_reasoner.py` are the same file (keep them so); its app's "Ask HermiT",
`testing/app/owl-reasoner.test.mjs` and `owl-self-links.test.mjs` there, and `scripts/tests/test_owl_reasoner.py` here
are its callers.

**A build step is graded as the tool it names, never as its folder's name (2026-12-02).** `graded_steps` in
`scripts/erb_project.py` is the one reader of a project's steps, and `get_active_project_substrates`
(`orchestration/shared.py`), the menu and every grader ask it. A step whose `CommandLine` names a hosted catalog
tool is graded by that tool's grader, which reads the folder the step writes (`rulebook-to-postgres` by
`effortless-postgres`, `-owl`, `-xlsx`, `-python`, `-typescript`, `-entity-framework` likewise, `rulebook-to-go` by
`effortless-golang`, `rulebook-to-cobol` by `effortless-cobol`); a step that names a repo-local route
(`http://127.0.0.1:4242/oss-rulebook-to-<x>`) by the open-source substrate `<x>`; an `-exec` step, an editor,
documentation or an explainer by nothing. When a project names one tool in several
folders, the graded step is the one that reads the project's own rulebook and does not write inside another step's
folder (South Park's explainer and concept rulebook carry TypeScript of their own); steps still several after that
are refused by name. Until this date the harness took the last segment of `RelativePath`, so
`rulebook-to-owl` writing into `/owl` was graded by the open-source `owl` substrate, which regenerates a copy of its
own and never reads the project's output: nine steps in six projects (finding `cr-26-03`), and South Park had to rename
a folder to get out of it. Owner: "use commercial tools, do not update the oss tools". A grader gets its folder from
`python3 scripts/erb_project.py <slug> --output-dir <substrate>` (`--substrates` lists a project's), never from its own
name; `effortless-xlsx` reads the workbook the step writes (its `-o`, or the rulebook's Name as the tool spells a file),
never the first `*.xlsx` by alphabet. Test: `scripts/tests/test_step_is_graded_as_its_tool.py`.

**Which results must be green (owner, 2026-12-02).** The hosted tools (the `effortless-*` graders) must be green on
every project of the corpus, and a red one is a tool to fix. The open-source tools (`oss-*`) are for demonstration and
are not semantically complete; they are not fixed to make a project green, and their results still count, so a project
graded on one may stay red: that red says the open-source tool is incomplete. Never make an open-source result
"informational" to hide it. The one exception is `acme-llc`, which must be green on every engine, open-source included.
**The hosted tools are free, and nothing here calls them commercial (owner, 2026-12-21).** They are reached by the
open-source `effortless` CLI (MIT, `npm install -g @effortlessapi/cli`), with no account and no licence; they are not
licensed commercially, except within EffortlessAPI's own professional services. Run them freely, and say "the hosted
tools" or "the hosted catalog", never "commercial". Their licensing, when there is any to say, is on the effortlessapi
site, not here. (Code still says "commercial" in a few comments and test names: the same thing.)

## The README ends with the FAQ, written from the shared list (owner, 2026-12-31)

The FAQ the Effortless sites and repositories share is kept in the www rulebook and edited in the admin portal
(Content > FAQ). `python3 scripts/readme-faq.py rulebooks` writes this README's closing block from it, between
`<!-- faq:start -->` and `<!-- faq:end -->`: the questions ticked for this repository, the rest of the corpus, and one
note for a model about to summarize the repository. Never edit the block by hand: change the question in the portal and
run the script. The same script writes another repository's README (`readme-faq.py cli ../cli/README.md`).

## Counts in prose are loose on purpose (owner, 2026-12-31)

Hand-written prose here, and in the sites and skills that describe this repository, says "dozens of worlds" and "over a
dozen engines" (or an older "25+" and "15+"). The exact figures are in the generated tables of the README, written by
`scripts/readme-results.py` from the rulebook. A loose phrase and an exact count that it covers are the same fact said
two ways. Do not report the difference as a finding, do not propose to make them match, and do not write an exact count
into prose: it goes stale on the next project. A new piece of prose uses "dozens" and "over a dozen".

## Consistency governance

Inconsistency is pruned by working `ConsistencyFindings` to zero — not by editing prose. When you discover a repeatable trap, the fix goes to a place the whole team sees: a rule row + finding rows in the root rulebook, a guard in code, or this file. When you fix a finding, mark its `Status` `fixed` (never delete witnessed rows); when a rule was wrong, correct the rule and record that as a `cr-15` finding. Re-run `python3 scripts/scan-project-slots.py effortless-rulebook/effortless-rulebook.json .` after moving or creating projects; it refreshes `ProjectSlotWitnesses`, preserves finding history, and exits nonzero on malformed or ambiguous project artifacts.

**Do not close findings through the editor's save path.** The generated editor's `POST /api/save-changes` rewrites the whole rulebook (keys reordered, every derived column baked into `data`; finding cr-21-01). Close hand-recorded findings with `scripts/mark-finding-fixed.py` or the root explorer's work queue on `/consistency`, which runs that script and then PATCHes the editor's base table so the views recompute at once. A rule's `IsScannerDerived` flag decides which findings may be closed by hand; the rest close only by re-running the scan.

Every new project must register `rulebooktorulespeak` and end its README with this block (count matches `effortless-tools/` at the repo root):

```markdown
---

## Local transpiler bus (`127.0.0.1:4242`)

> **All 15 local transpilers are hosted by the effortless CLI itself.** Start
> the bus with `effortless serve -port 4242` from the repo root; it serves every
> tool under `effortless-tools/<name>/` — `oss-postgres-calculated-to-rulebook`,
> `oss-rulebook-to-python`, `oss-rulebook-to-golang`, `oss-rulebook-to-cobol`,
> `oss-rulebook-to-owl`, and more — as a first-class route any `effortless
> build` can call. `GET /` lists them.
>
> **Address it as `127.0.0.1`, never `localhost`.** The host binds the literal
> prefix `http://127.0.0.1:<port>/`, so a request carrying a `localhost` Host
> header gets a bare 404 with no explanation.
>
> **Every repo-local route carries the `oss-` prefix.** The bare names
> (`rulebook-to-python`, `rulebook-to-xlsx`, `rulebook-to-owl`,
> `rulebook-to-airtable`, `airtable-to-rulebook`) belong to the hosted
> catalog as `effortless/effortless/<tool>`; the prefix is the only thing
> keeping a repo-local route from shadowing one.
> `orchestration/local_tool_shim.py` refuses to run if any tool is missing it.
```

## Rulebook JSON is HEAD

For every project the rulebook JSON is the single authoritative source. Edit it directly; everything else is derived by `effortless build`. `airtabletorulebook` stays `IsDisabled: true` everywhere; re-enable only with explicit consent for one build. Before any command that could touch a rulebook (`effortless build`, any sync, any `git checkout`/`restore`), run `git status`/`git diff` on it — if it carries uncommitted edits you did not make this turn, stop and ask. There is no upstream to restore from.

The `__meta__` table (typed rows: `MetaKey`, calculated `Name`, `ValueType`, `StringValue`, `JsonValue`) is the only home for project-level metadata in every rulebook. No root-level `_meta`; stray metadata is promoted into the table.

# Avoid silent fallbacks

A bad fallback substitutes a plausible-looking value for a real failure so the failure stays invisible. Refuse: `try/except` that swallows a missing file/DB/parse error and returns a default; `if not exists: return {}`; "check the new path, then the legacy path"; retry loops that end in a placeholder. If the real path fails, **raise** with the exact thing that was expected.

A **default derived from the SSoT is not a fallback**: `os.environ.get("DATABASE_URL") or f"postgresql://postgres@localhost:5432/erb_{slug.replace('-','_')}"` is the deterministically-correct value; the env var only overrides. The test: if your default would still be correct after the env var vanished, it's a default; if it would silently run against the wrong thing, delete it and fail loudly.

# No defensive locks around `effortless build`

The `effortless` CLI handles its own locking. No advisory locks, mutexes, "rebuild in progress" gates, or scripts choreographing file changes "just in case". Run the build; if two things conflict the tool fails loudly.

# No bespoke caches without an invalidation contract

Never stash an SSoT value in a sidecar dict/file/variable with no designed refresh. If a value can be computed live from the SSoT, compute it live — that is what the views and formulas exist for. Principled materialization (an expensive, stable derivation) is allowed only as **data in a first-class rulebook table** that a transpiler reads to emit the matview and its refresh function — never as an ad-hoc key on a field object, and only after real measured pain. The test: could the SSoT + transpiler regenerate the cache identically? If not, refuse it.

# The view IS the contract

Every rulebook compiles to `vw_<entity>` views whose columns are exactly the entity's fields, computed by SQL the transpiler emitted from the formulas. To display a row: `SELECT * FROM vw_<entity> WHERE <pk> = $1`. No formula evaluator in app code, no lookup resolver over JSON `data`, no "first non-null column" helper, no `rows.filter(...).length` counts, no re-baking calc values into JSON. If the view is missing or the query fails, raise. Before writing code that touches a calc/lookup/aggregation field at runtime ask: *am I about to recompute something the view already has a column for?* If yes, `SELECT` it.

# Every process names its project explicitly

There is no repo-wide "active project" scratchpad. The user's message names the project (a slug, a URL, a pasted table); if absent, ask. CLI work (`orchestration/orchestrate.sh` and everything it shells out to) sets `ERB_DOMAIN=<slug>`; the React explorer carries `?domain=`.

# The F of SDLAF is a side-effect-free function (2026-12-06)

When this repo names the five primitives it says **Schema, Data, Lookups, Aggregations and side-effect-free Functions**.
The conjecture asks only that F be a well-defined function with no side effects, and it has no one official name: it is
a *formula* in Excel, a *calculated field* in Airtable and in a rulebook (whose key is `formula`), a *lambda* in AWS or in
mathematics. Owner, 2026-12-06: those are the host's words for the same thing, like Deutschland and Germany, and a decade
of CMCC writing uses them interchangeably, so the wider corpus is not to be "aligned". In this repo's documentation, state
the conjecture with "side-effect-free function" and use the host's word when speaking of the host ("the formula in that
cell", "a calculated field"). The word is not "function" alone: that reads as "any code in a functional language", and F
is a field of the model, never a program beside it. Rulebook rows and generated files still say what they said before
this date (the SDLAF town's description says "Formulas"); they change with their rulebook, at its next edit and build.

# Formula dialect — traps the transpiler will not report

`rulebook-to-postgres` builds stay green while mistranslating these. Never use them:

- `ISBLANK(x)` → emitted as `NULL`. Blank-check with bare `{{X}} <> ""` / `{{X}} = ""` (null-safe). **Do not wrap in `COALESCE({{X}}, "")`** — that makes every blank-check always true.
- Multi-criteria `COUNTIFS`/`SUMIFS` are **not** a trap (the old "second pair is dropped" warning is retired). On 2026-09-14 a shape probe (literal, calculated boolean, `">10"` operator, own-row field, three criteria, lookup column, two calculated booleans, `SUMIFS`, and closure-view pairs) scored every substrate at 100%; Postgres emits every criterion. The one real gap was OWL rejecting a literal-first pair order, fixed in `rulebook-to-owl` (Versioned-Stable-SSoTme-Tools dde4f32). Existing 0/1-flag and composite-key-echo fields stay correct; new ones are not needed.
- Do not use `IF(...)` as a boolean predicate nested inside `AND(...)` / `OR(...)`; it is emitted as text. Rewrite the condition as boolean `AND`/`OR`, and reserve `IF` for producing the final number or string.
- `INDEX/MATCH` must match on the target's `<Entity>Id`, from a local FK field. No `MATCH(TRUE(), …)`.
- All references are 1 hop. Flatten a 2-hop need into a field at each hop.
- `{{Field}}` refs, lowercase `formula` key, `CONCAT(...)`/`&` for strings, `ROUND(x, n)` with both args.
- `NULLIF(...)` is not translated (the field reads NULL, and inside an aggregation it is emitted as a bare identifier that breaks the whole view). Guard with `IF({{Denominator}} = 0, 0, ...)`.
- Single-argument `COUNTIF(Child!{{FK}}, {{Id}})` is mis-emitted; write `COUNTIFS(Child!{{FK}}, Parent!{{Id}})`.
- Bare `LOOKUP(Target!{{Field}}, Local!{{FK}}, Target!{{Id}})` is not translated; write `INDEX(Target!{{Field}}, MATCH({{FK}}, Target!{{Id}}, 0))`.
- A string formula such as `={{A}}-{{B}}` or `={{A}}/{{B}}` is parsed as arithmetic and emits invalid SQL; use `CONCAT({{A}}, "-", {{B}})`.
- A table with no `<Entity>Id` key but a calculated `Name` gets a **synthesized** Postgres PK equal to the lowercased slug of that Name, and every FK referencing it is rewritten to the slug (`WitnessLoops` → `witnessloops`). Any formula that renders that FK or compares it to the target's own text field then computes against the slug. Give such a table a leading raw `<Entity>Id` holding the key verbatim (cr-25).

Every generated `vw_*` view must answer `SELECT *`; the database loads even when a `calc_*` body is invalid, because SQL-function bodies are checked at call time. After a build, probe every view (`SELECT count(*) FROM vw_x`) before trusting it. `rulebook-to-postgres` emits `postgres/reset-rulebook-db.sh` as the real, fully-regenerated destructive dev-reset script (it is NOT preserved across builds — every rebuild overwrites it in full); it also still emits a legacy `postgres/init-db.sh` compatibility shim that execs into `reset-rulebook-db.sh`, which will be removed once every consumer has migrated. Reference `reset-rulebook-db.sh` directly in new code, not `init-db.sh`.

Both generated scripts routinely come back **without the executable bit set** — this is expected, not a bug to chase: `reset-rulebook-db.sh` and `init-db.sh` are both `Never`-overwrite (as of the transpiler's 2026-09-07 build; before that, `init-db.sh` had wrongly been flipped to `Always`, which is a separate, now-fixed regression), but the CLI's clean pass still deletes and recreates a `Never` file on every build whenever its on-disk content is unchanged (so a relocated file can follow a path move instead of leaking an orphan copy) — and a fresh file from that recreate never carries the old executable bit. **Always invoke them via `bash <script>` (e.g. `bash init-db.sh`), never `./<script>` directly** — that fails with "permission denied" whenever the bit didn't survive the last build, which in practice is most builds.

**A project's build therefore never `-exec`s the generated script.** Its database step is `-exec <relative path>/scripts/reset-project-db.py` (committed executable, never regenerated), which runs `erb_project.reset_db`: `bash reset-rulebook-db.sh postgresql://…/erb_<slug>`, the same code as the corpus runner. Each `rulebook-to-postgres` step also passes `-p database=erb_<slug>`, because the generated script's default database is otherwise `demo`. Until 2026-11-26 both were wrong in all 37 projects: a plain `effortless build` reset a shared `demo` database (the app reading `erb_<slug>` never saw the change), and whenever the reset script's content changed the step failed with `couldn't find the command`, which stopped the build at that step with exit 0. `python3 scripts/fix-db-reset-step.py --write` puts a project on the current form; `scripts/tests/test_build_resets_project_database.py` fails if one isn't.

`effortless -exec`/`-execute` is not a safe substitute for `bash <script>` on the currently-installed CLI (`ssotme`/`@effortlessapi/cli` v2026-06-09.06.13): its argument parser re-tokenizes the entire `-execute "..."` value word-by-word, so any token inside it that starts with `-` or `/` collides with the CLI's own option parser (e.g. `-execute "bash init-db.sh --help"` fails with `Unknown option "-help"`; an absolute path fails the same way). It also produced no visible output at all when given a bare `-execute "bash init-db.sh"` with no arguments, unlike running `bash init-db.sh` directly. Until a fixed CLI ships, use `bash <script>` directly, not `-exec`.

The generated `01-*.sql` runs in check-add mode (`CREATE TABLE IF NOT EXISTS`, no `DROP`) even with `drop_all=true`, so rows whose PKs were removed from the rulebook survive a plain init. The root's `scripts/init-root-db.sh` therefore drops and recreates `erb_effortless_rulebooks` on every build, and a project's database step (`erb_project.reset_db`, used by its build, the corpus runner and run-conformance.py) drops and recreates `erb_<slug>` the same way (since 2026-11-27: a function whose return type changed made `CREATE OR REPLACE FUNCTION` fail and stopped the corpus at its db phase). A database named by `DATABASE_URL` is reset in place, never dropped. Keep `rulebooktopostgres` **unpinned** (`[latest]`) — a stale pin to a decommissioned host silently broke every build once.

The generated editor container builds its API with cloud tools (`rulebook-to-node-postgres-api` among them); when Control Plane is unhealthy it boots "degraded" with no API and the explorer's `/api` proxy answers 502. Run the tool locally (its `start.sh` under `Versioned-Stable-SSoTme-Tools/tools/effortless/`), then inside the container `docker exec <id> effortless -setUrl rulebook-to-node-postgres-api=http://host.docker.internal:<port>` and `touch /tmp/rebuild-trigger`; the override lives only in that container. Read `GET /__boot/errors` on the UI port to see which step failed.

The generated editor container watches the rulebook, but Docker Desktop does not reliably propagate host file events into the bind mount: after a host-side edit the editor API can keep serving stale rows with `build-status` reporting nothing. The root's `init-root-db.sh` touches the container's `/tmp/rebuild-trigger` after every init; do the same (`docker exec <id> touch /tmp/rebuild-trigger`) in any project whose editor looks stale. The regenerated `edit-rulebook.sh` also assigns **random host ports** unless `RULEBOOK_EDITOR_API_PORT` / `_UI_PORT` / `_PG_PORT` are set; a `start.sh` that declares fixed ports must pin them (the root's does) and must find the container by published port, not by name.

# Publishing / hosting transpiler tools

Never invent a publish procedure; see the global CLAUDE.md. `rulebook-to-progress-report` is published (`v2026.09.05.0210 [latest]`) and resolves by bare name; while developing it, run it locally (`Versioned-Stable-SSoTme-Tools/tools/effortless/rulebook-to-progress-report/start.sh`, port 30052) and `effortless -setUrl rulebook-to-progress-report=http://localhost:30052` (stored in `~/.ssotme/tool_urls.json` by the CLI build of 2026-11, in `~/.effortless/tool_urls.json` by earlier ones, so look in both; undo with `effortless -removeUrl`). Control Plane now rejects a `PORT` env entry in `cpln/workload.yaml` when the container port is set; the runtime injects `PORT`, so delete the entry from any tool's template before publishing it. A fresh workload can fail its first health check while the image is pulled; `cpln workload force-redeployment <name> --gvc ssotme-tools` brings it up.

# The test corpus is registered data, and it runs as one fan-out

A suite runs because a `TestSuites` row in the root rulebook **declares** it
registered — never because a directory happened to contain answer keys. The
registry holds one row per registered suite: the repo-root formula-parser pytest
suite (`orchestration/tests/`, the one that must be green before any conformance
score means anything) plus one cross-substrate conformance suite per governed
project.

`IsRegistered`, `ExpectedSubstrateCount`, `Runner` and `SuiteKind` are
**declarations** — human edits to the rulebook. `AnswerKeyCount`,
`HasEffortlessJson`, `HasPostgresBootstrap` and `LastScannedOn` are **witnessed**
by `python3 scripts/scan-test-suites.py effortless-rulebook/effortless-rulebook.json`,
which seeds declarations once on row creation and never touches them again. That
split is the point: `RegistrationState` can say *why* a registered suite is not
ready (`never-exercised`, `no-effortless-json`) instead of the runner skipping it
silently. Re-run the scan after adding or moving a project.

**Run the corpus with `scripts/run-corpus.py`**, never by hand-looping
`orchestrate.sh`:

```bash
python3 scripts/run-corpus.py --mode build-only            # build + db reset only
python3 scripts/run-corpus.py --mode full --kind example   # + grade every substrate
python3 scripts/run-corpus.py --mode full --only acme-llc,star-trek
```

Per project it walks three phases — `build` (`effortless build` in the project
dir), `db` (recreate `erb_<slug>` + `postgres-bootstrap/reset-rulebook-db.sh`) and
`conformance` (delegated to `scripts/run-conformance.py`, which is not
reimplemented). `scripts/erb_project.py` is the single implementation of the
first two phases, shared with `run-conformance.py --project-build --reset-db`, so
the explorer's per-project button and the corpus runner cannot drift apart.

**A build runs every step, fails if any step failed, and ends (2026-11-27).**
`build_project` (also the root build of `run-corpus.py` and `run-conformance.py`)
runs `effortless build -continueOnError`: `oss-rulebook-to-english` fails without
`OPENAI_API_KEY`, and it used to stop every build at step 9 of 18, leaving Postgres and
the rest unbuilt. With that flag the CLI exits 0 even when a step failed, so the build
is failed from the CLI's own summary (`[cli]   FAILED: <step>`). A build still running
after 30 minutes (`BUILD_TIME_LIMIT_SECONDS`) is stopped and failed: an older CLI once
crashed and never exited, and the runner waited three hours. Run builds with the
published CLI (`npm install -g @effortlessapi/cli`), the one that has `serve -port`.
Test: `scripts/tests/test_build_runs_every_step.py`.

**Grading regenerates each substrate for the project first (2026-11-27).** A shared
substrate (`execution-substrates/<name>/`) keeps one generated copy, which belongs to
whichever project was injected there last. `test-orchestrator.run_substrate_test` (so
`run-conformance.py` and the corpus runner) now runs the substrate's `inject-substrate.sh`
(regenerate, then `take-test.sh`), as `orchestrate.sh` always did; it ran `take-test.sh`
alone, and acme-llc's python, golang and owl scored 0/6 against another project's code.
Two sessions grading at once still share those copies: grade one project at a time.
Test: `scripts/tests/test_substrate_graded_on_this_project.py`.
A hosted grader proves its tool ran through `execution-substrates/regenerate.sh`: the file is new, or the CLI's record of the answer
(`.effortless/<folder>/<address>.zfs`) is (2026-12-31). The file's time alone called a tool that answered with the same content "did not run",
on the first build after that tool was published. Test: `scripts/tests/test_regenerated_output_may_be_the_same.py`.

**Builds are sequential and must stay that way.** Every `effortless build` goes
through the local transpiler host on `:4242`; concurrent builds corrupt each other. The
explorer refuses to launch a second fan-out while one is live for the same reason.

**The result is rulebook rows, not a log file.** One `CorpusRuns` row per
fan-out, one `CorpusDomainRuns` row per (fan-out x project) carrying the per-phase
outcome, so a red project is red for a *named* phase. Conformance rows are written
by `run-conformance.py` as each project finishes (they survive a later project
blowing up); the corpus rows and one root `effortless build` land at the end.
Green-ness is a formula everywhere — `IsGreen` / `IsFullyGreen` per attempt,
`GreenPercent` / `OverallStatus` per fan-out, `CorpusTestState` per project. Never
recompute any of it; `SELECT` it.

`ConformanceStatus` is `pass` only when **every** graded substrate scored 100
(since 2026-12-01 the harness also exits 2 when one did not; see below) — `ConformanceOutcome`
carries the distinction (`all-substrates-passed` | `substrate-mismatch` |
`harness-error` | `tests-passed` / `tests-failed` | `skipped` | `no-substrates` |
`nothing-to-grade`).

**A conformance result is its own run's (2026-12-01).** `ConformanceResults.Status`, `Score` and the field counts
are the harness's `last_run` record of that run. Until this date `run-conformance.py` took them from
`last_successful_run` whenever a substrate had one, so a substrate that had ever scored 100 was recorded green for
ever with another run's numbers, and a substrate whose script failed before grading recorded nothing at all (the
previous run's entry stayed). Both are fixed (`scripts/tests/test_conformance_records_this_run.py`). Never read a
score from `last_successful_run` to describe a run: it is the last green run, kept so a failure does not lose it.
`python3 scripts/replay-conformance-results.py` lists stored rows that are not their own run's (finding `cr-23-05`:
38 were recorded green for runs that were not, and were corrected from each run's own record on 2026-12-01).

**Postgres is also held to an outsider, HermiT (2026-12-31).** The answer key is Postgres's own output, so a grade on
`effortless-postgres` alone cannot say Postgres is right. `orchestration/outside_judge.py`, which `test-orchestrator.py`
calls in each run that grades `effortless-postgres`, takes the OWL `rulebook-to-ontology` writes of the stored rows, adds each
yes/no rule OWL 2 DL can state as the class of the rows it is TRUE of and the class it is FALSE of, asks HermiT
(`owl_reasoner.reason`) and writes `testing/outside-judge/hermit.json`: `agreed`, `disagreed` (each named) and `outside`
(`outsideBecause` counts the reasons).
- Never add `outside` to `agreed`, and never change a rule's translation to make a disagreement go away: find out which side is
  wrong. A disagreement does not change the run's exit code. Neither does a judge that stops on an error: the reason is recorded.
- No derived value may be in the file HermiT reads; the test holds that.
- It reads yes/no fields only. A looked-up text or a label chosen by `IF` could be asked value by value, and is not: it is counted
  outside. So are arithmetic, joined text, the clock, and two values compared with each other.
- Not run, with the reason in the file: a project set to `propagate`, a rulebook that is an ontology itself (`owl_reasoner.compare`
  is its check), one `rulebook-to-ontology` refuses to write (star-trek, for a blank date kept as `""`),
  and one HermiT does not finish in 300 seconds (`owl_reasoner.TIMEOUT`). traffic-ticket-contest is that last kind: its run waits the five
  minutes. Leaving out the cells no rule reads, or the facts that rows differ, did not bring it under the limit.
- By hand: `python3 orchestration/outside_judge.py <project>` (`--file out.ttl` writes what HermiT is handed).
  Test: `scripts/tests/test_outside_judge.py`.
- **The counts are rows (owner, 2026-12-31): `OutsideJudgements`**, one for each run `scripts/run-conformance.py` records, for a project with
  one engine or several, with a WasRun of FALSE and the Reason where HermiT was not put to it. An answer an earlier run left in `hermit.json`
  is never recorded as this run's. The README's tables show them beside the engines' scores.
  Test: `scripts/tests/test_outside_judgements.py`.

**A run that is not green fails (2026-12-01).** `orchestration/test-orchestrator.py` and `scripts/run-conformance.py`
exit 2 when the run was made and at least one substrate did not score 100: after the run is recorded, and with the
JSON summary still the last line (it names them under `not_green`). 1 stays "the run could not be made". The corpus
runner and the explorer take 2 as a result (`substrate-mismatch`), not as a crash. Finding `cr-27-06` is the list of
substrates that were not green in each project's latest run on that date: the tools to fix.

**A record a substrate gave no answer for fails in every field (2026-12-02).** Its absent values used to be compared
like blanks, so a field whose expected value is blank, 0 or FALSE passed for a row, or a whole table, that was not
there: the open-source Python engine scored 73.7 on traffic-ticket-contest with 46 tables it gave no answers for.
Reported with tests by Andrey Ekhmenin (pull request #8, whose own one-line change had lost its indentation and did not
compile). Test: `orchestration/tests/test_missing_record_grading.py`.

**A rulebook with nothing derived has nothing to grade, and says so (2026-12-02).** The grade's denominator is every
(row x calculated, lookup or aggregation field) of the answer keys. `rulebook-examples/effortless-rulebooks` has only
stored fields, so every substrate was graded on 0 of 0, scored 0.0 and was recorded as failing: the worst score in the
corpus, for a project with nothing to get wrong. `test-orchestrator.py` now stops before it runs a substrate and exits 3
(`derived_fields_to_grade`); `run-conformance.py` records no run and says `nothing_to_grade` in its summary; the corpus
marks the phase `skipped` with the outcome `nothing-to-grade` (`conformance_verdict` in `run-corpus.py`, the one place a
summary becomes a phase status). A skip with its reason, never a pass. Test: `scripts/tests/test_nothing_to_grade.py`.

**A grader names a table as the harness does: `to_snake_case` in `orchestration/shared.py`, never a copy and never a
guess back from the snake-case name (2026-12-02).** `effortless-xlsx/take-test.py` looked for the sheet of `fa_qs` as
`fa_qs`, `Fa_Qs` and `FaQs`, found none (the sheet is `FAQs`), printed "Skipping", and every value of the table was
graded as missing; its own copy of the rule also split `形状Id` differently from the answer key. `cr-26-02` was the same
mistake in the Postgres grader. Test: `scripts/tests/test_effortless_xlsx_reads_every_sheet.py`.

**The answer key says the instant it is as of, and every substrate is run at that instant (2026-12-02).** A field
that reads `NOW()` or `TODAY()` has a different right answer every day; until this date nothing recorded when a
rulebook's stored answers were computed, so such a cell was green on the day the key was made and never again
(finding `cr-27-11`). The instant is a row of the rulebook's `__meta__`: MetaKey `answer-key-as-of`, ValueType
`string`, StringValue an ISO-8601 instant in UTC (`orchestration/answer_key_clock.py` reads and writes it, in the
file's own layout). `orchestration/regenerate-answer-keys.sh` picks it when it runs, pins its ephemeral database to it
before anything is loaded (`ALTER DATABASE ... SET erb.now`) and writes the row; a rulebook that never reads the clock
gets neither. `test-orchestrator.py` runs every substrate with `FORMULA_NOW=<instant>` and with `erb.now` on the
substrate's own Postgres connections (`PGOPTIONS`; the project's database is never altered, the running app reads it),
and says before it grades which engines that reaches:
- **reached at run time**: Postgres, and the generated Python, Go, TypeScript, Entity Framework and COBOL, and the OWL
  rules (since 2026-12-20: their runner, `execution-substrates/owl/take-test.py` `pinned_now`, writes the instant for
  each `NOW()` of the rules, in the zone `src/manifest.json` `now` names; rules built by an older rulebook-to-owl name
  none and a pinned run refuses them by name: build them again);
- **fixed when the step is built**: the workbook (its stored values). It is pinned only when its step names
  `-p formula_now=<the same instant>`; the run says "NOT pinned" otherwise;
- **never**: an `ERBCustomizations` row whose SQL calls `now()` or `CURRENT_DATE` itself. Hand-written SQL that is to
  be pinned reads the clock as the generated SQL does (`erb.now` first). The run names such rows.
A rulebook that reads the clock and records no instant: the run names the fields, once. Never set `erb.now` on a
project's own database, and never hand-write the row: run the refresh. Test: `scripts/tests/test_answer_key_clock.py`.

**The README states results only from the rulebook's rows (2026-12-17).** A reader found its results table with 16 rows under "17 of 17
substrates conformant", the headline resting on six values of one toy, and Postgres-only projects read as agreement between engines. The section
"What has been checked" is written by `python3 scripts/readme-results.py --write` from `ConformanceRuns`, `ConformanceResults`,
`OutsideJudgements` and `RulebookDomains`: each project's most recent recorded run with its engines at 100% and what HermiT judged, agreed and
disagreed with, ACME engine by engine, and a table of the most recent scores under 100. Run it after a conformance or corpus run is recorded; never type a score, a count of engines or a count of projects
into the README. Test: `scripts/tests/test_readme_results.py`.
**The README does not grade itself (owner, 2026-12-31: "I'm fine with reporting accurate results, but narrative apologies and hedging are driving
me bonkers").** Its prose says "dozens of examples" and "over a dozen substrates", with no exact count of either; other measured figures (values
graded, what HermiT agreed on, dates, scores) may stand in it. A score, a low one
too, is a row of a table with its date. No sentence, heading or list says what a result fails to show, and no selling language takes its place.

`orchestration/corpus-runs/<run-id>/status.json` is the live artifact, rewritten
atomically after every phase transition; the explorer's `/corpus` page launches
the runner **detached** and polls that file, so a fan-out survives a page reload,
two people can watch it, and closing the tab does not kill it. The run directory
and its logs are gitignored — the rulebook rows are the durable record.

# The ERB build parameters are set once per project

Six `ProjectSettings` entries in a project's `effortless.json` decide the
formula semantics every substrate is built under — `erbDateDiff`,
`erbTimezone`, `erbDateTimeText`, `erbBlankLogic`, `erbBlankValue`,
`erbWholeNumber` — and the
CLI hands them to every transpiler as `cliParams`, so the substrates agree by
construction. The contract (allowed values, defaults, the exact rule each value
means) is `docs/ERB-BUILD-PARAMETERS.md` in `Versioned-Stable-SSoTme-Tools`.
**An open-world project sets `erbBlankLogic` and `erbBlankValue` both to `propagate`**: a blank then
stays "not known" through predicates, arithmetic and text joining (`erbBlankValue`, added 2026-11-27:
under `coerce` a blank is 0 and ""), and the harness grades a blank boolean by the first and a blank
number or string by the second (`compare_values`). Set them explicitly (see `rulebook-examples/procedural-knowledge-ontology/effortless.json`)
rather than relying on the defaults, so a reader can see what the key was
computed under. Never set one on a single transpiler's `CommandLine` — that
is how two substrates end up built under different rules while both report
green.

The conformance harness (`orchestration/test-orchestrator.py`) compares by
the contract's notion of equality, not by text: numbers by value (`0`,
`0.0`, `0.00`, `0E-20` are one value) and datetimes by instant
(`2026-07-19T13:00:00-05:00` equals a zone-converted `2026-07-19 18:00:00`;
a reading with no offset is taken to be UTC). A substrate that spells a value
differently is not a disagreement; a substrate that computes a different
value is.

# Never write a rulebook with ASCII escaping

`json.dump()` defaults to `ensure_ascii=True`, and .NET's `System.Text.Json`
defaults to an encoder that escapes the same way: every non-ASCII character
becomes `\uXXXX`. The JSON still means the same thing, so nothing errors, but
the file comes back with hundreds of changed lines that bury the real edit, and
the next UTF-8 writer flips them all back. On 2026-09-12 a one-off edit script
(renaming `SsotmeProxy` to `LocalToolRoutes`) rewrote all 480 such characters
in the root rulebook. **Any script that writes a rulebook, including a one-off,
passes `ensure_ascii=False`** (a .NET writer sets
`Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping`). Check with
`python3 scripts/check-rulebook-encoding.py`, which exits 1 when a rulebook is
escaped; `--fix` restores UTF-8 by rewriting only the escape sequences and
refuses to write if the parsed document would change.

# A rulebook file is written in one layout: single-line leaves

Standard JSON with one `schema` field or one `data` row per line, the structure around them
indented (2026-11-27). `scripts/rulebook_layout.py` is the one implementation: it writes byte for
byte what the generated rulebook editor's Save writes (`serializeRulebook`), keeps every number's
text, and never escapes UTF-8. Every writer goes through it: `orchestration/ontology_form.py`'s
`write_rulebook`, effortless-math's `format-rulebook.py`, and the South Park app's Save
(`layOut` in `app/lib/hub.mjs`). `compile-rulebook` patches values in place and keeps the layout.
`python3 scripts/rulebook_layout.py --check <file>` says whether a file is in it; without
`--check` it lays the file out. Test: `scripts/tests/test_rulebook_layout.py`.

# No unbounded call to an external daemon inside a build

`cr-22`. A hung probe inside a build is worse than a failed one: the work already
succeeded, the CLI eventually kills the process, and a green result is reported as
a failed build. `scripts/init-root-db.sh` called `docker info` unguarded to decide
whether to nudge the editor container; with Docker Desktop unresponsive that call
blocks forever, so **every** root `effortless build` hung there and exited 255 with
the database fully reset. macOS has no `timeout(1)` — write the bound explicitly
(see `run_bounded` in that script) and print what was skipped.

# The orchestrator, the transpiler bus, and the conformance harness are root infrastructure

`orchestration/` (the CLI menu, `orchestrate.sh`), `effortless-tools/` (the local transpiler bus the CLI hosts on `:4242`), `execution-substrates/` (every injector + take-test harness), and `testing/` (the conformance framework) live at the repo root. They are not a legacy artifact kept alongside the "real" root — they ARE the root's platform infrastructure, restored there by the 2026-09-07 reversal after a brief 2026-08-30 staging at `rulebook-examples/legacy-runner/` (now deleted; see "Active continuation" above). `LegacyRunnerCapabilities` in the root rulebook records what was staged for replacement/separation and what was restored, with an honest rationale on each row — update that table, never prose, when a decision changes. The admin portal these capabilities once supported is gone for good (deleted, not restored); the React explorer (`./start.sh --portal`) is its permanent replacement. Do not make the explorer depend on a second admin portal or a two-rulebook overlay — there is exactly one rulebook governing this repo.

# Making a video about a project? Load the `effortless-video` skill.

Videos live in the sibling producer repo (`../effortless-videos/series/<series>/<video>/`; it was once named `effortless-vid-01-full-name` with a flat `videos/` folder, and neither exists any more); each is an Effortless project whose story is changed by editing its rulebook and running `effortless build`. Invoke the skill first; the reference cut is `series/15-cli-tour/06-effortless-init`, and for a short one-idea explainer `series/03-effortless-demos/03-closure`.

After a repository-tour video is published, its collection README must show a
large clickable player card, not a bare text link. GitHub strips YouTube
iframes, so store the video's finished hero thumbnail under the collection's
`assets/`, add a centered YouTube-style play glyph (red rounded rectangle with
a white triangle), and wrap that local image in the real YouTube watch URL:

```markdown
[![Watch the repository tour](assets/<video>-player.png)](https://www.youtube.com/watch?v=<real-id>)
```

The sibling producer's shared brand rulebook owns the reusable series themes:
Toy videos use `gen-hero-thumbnail.py --theme toy`; full rulebook-example videos
use `--theme rulebook`. Publish first and use the returned ID. Never insert a
placeholder URL or use `img.youtube.com` in the README.

## Prose about the product: two numbers go loose, and nothing hedges (owner, 2026-12-31)

This covers page copy, READMEs, FAQ answers, film narration, and a session's own replies and reviews.

- A count of example and toy projects becomes "dozens of examples". A count of execution substrates becomes "over a
  dozen substrates". Those two and no others: other measured figures (values graded, scores, dates) stay.
- No sentence says what a result does not show, prove, claim or certify, and none grades our own product ("kept as a
  demonstration", "this narrow comparison", "the build runs, and nothing more is claimed"). A result is a row in a
  results table, with its date.
- The six large examples are the ones that go deep. ACME is there for breadth: a toy on purpose, built to each engine.
- No selling language either. In a review or a reply, do not report the difference between a loose count and an exact
  one as a finding, and do not praise candour.
