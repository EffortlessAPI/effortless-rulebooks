# The slice plan: every export is only what the selected facts and axioms use

Written 2026-12-07 as a handoff. Nothing in this plan is built yet, except the one item under "Already done".
Read this with `CLAUDE.md` here and at the repo root: every rule there still holds.

## One model, ten forms: the user experience this plan now serves (owner, 2026-12-08)

The design the owner approved ("it feels like we're ready to actually make this how the app works") is the page
"One Model, Ten Forms": https://claude.ai/artifact/FsAiqkvCdci26XRyeMyWYb . It has a mock-up of every stop. In short:

- **One line of ten stops in the header**, replacing the two faces and the More menu: 1 Graph (her page), 2 OWL and
  SHACL, 3 LinkML, 4 Ontology editor, 5 Concept editor, 6 Postgres database (today's town tab, shown as tables and
  views), 7 Rulebook editor (the generated editor), 8 Concept Portal (the portal made for this town), 9 Excel,
  10 Docs in 16 languages, then back to the Graph. The stops are rows of the rulebook.
- **Every stop is the same page**: the stop's form on the left, her graph always in view on the right, and Download,
  Upload, Save and continue. OWL, SHACL and LinkML are text edited on the page ("Apply the text"); SHACL is the last
  of the three (reading an edited shape back is new work in the catalog tool). Docs is only read.
- **The screen shows everything; the files hold only what is switched on.** Every fact, class, property, axiom and
  rule has a switch. Nothing is hidden or greyed on screen; a form or file includes only what is on.
- **Start blank** (done 2026-12-08, see Progress): every switch off, nothing deleted, unsaved.
- **Upload is a merge**: what a file names is switched on or added, the rest stays, off. A file uploaded unchanged
  is recognised as its version ("this is v5, exactly").
- **Save and continue saves a version**, named for its stop and its change.
- **A version has two halves, rules and data**, each with a hash beside the whole's. Apply rules, Apply data, or
  Apply both (today's Make current), so the rules of v18 can be run on the data of v3. Rules: the tables, fields
  and formulas, plus the classes, properties, axioms and rule switches. Data: the individuals and the facts.
  The rulebook says which rows are which. A version must therefore store its schema; applying rules whose
  formulas differ is a build.
- **The campaign's words stay out of the app** (espresso, coffee, shot, pour, glass, cup, milk, latte, barista, any
  drink): they belong to the LinkedIn post only.
- Order: a switch on every item and what is on computed in the rulebook; Start blank and uploads that merge; the
  lap as one automated test (blank, one change at each stop, back at the graph with all of them, on each engine);
  the header as the line of stops and the shared stop page; a version per stop, then the two halves; docs per
  version; the rulebook editor showing only what is on (platform work, last).

## Decisions, 2026-12-08 (owner), on top of the page above

- **The line of stops is the primary experience.** The app opens on it. Today's four tabs, the coin and Flip stay,
  as the previous app: more ways to edit the same town, reachable but no longer where a visitor lands.
- **The right-hand column of every stop is the town's graph (today's tab 4 graph)**, with its own behaviour (drag one
  person onto another, click a link) and controls that switch ways of looking at the data on and off. It is the one
  element that never changes from stop to stop; the left-hand column is the stop's own editor. So stop 1 shows her
  graph and her options on the left and the town's graph on the right, and the two mirror each other; every other
  stop shows that the left side is one more view of exactly that graph.
- **Ten versions exist from the start, one per stop** (the lap of the page above: Blank, One fact, Inverse, ...). A
  stop opens on its own version. The stop page's button is **Next (vN)**: it goes to the next stop AND to its
  version. Clicking another stop's chip does the same for that stop. (Open: does Next apply version N whole, or its
  rules half only? The lap adds data at some stops, so "whole" is assumed until the owner says otherwise.)
- **SHACL stays read only.** Reverses the page's decision 3 of 2026-12-08. A SHACL shape is a constraint, not the
  meaning: many different rule sets satisfy the same shapes, so there is no deterministic SHACL -> rulebook. That
  is a point the series makes at its end, not a gap to close. (SHACL Advanced Features do have rules, `sh:rule`;
  the point is about shapes, and the film must say so precisely.)
- **The campaign** (the page's coffee post, and the new series of ten vertical shorts plus one lap video) is about
  this line of stops; its words still stay out of the app.

## How a form comes back (owner, 2026-12-08; on the page as "How a form comes back" and decisions 7-10)

These are the DEFAULTS of every catalog tool that reads a form back in. Each may be a parameter of the tool; the app
and the films call the tools with their defaults, and the app only decides which tool to call and when. Nothing of
this section is built yet.

- **A merge, and the file wins.** What the file names is added or switched on; where the file and the rulebook
  disagree, about a fact or a rule, the file's reading is taken, without asking. What the file does not name stays.
  "The UI resets the rulebook, but if we go out to owl and back, we don't lose all of the facts." This makes the
  merge the default and "the file is the whole ontology" (today's `from_owl`, and the line under "The design" that a
  file which does not say it is a slice is the whole) the option.
- **A rule's answer beats a stated value.** A file carries the stated facts alone, or the stated facts and the
  conclusions (an option of the writer). On the way in, a value a rule works out is never kept as stated: "facts
  that are governed by inferences are discarded in favor of the inference rather than a stated value".
- **Full URIs.** The rulebook holds the full URI of every term, assigned or imported. An incoming name that matches
  an existing identity is that term; any other name is assigned a new URI.
- **A new fact creates its place.** `{ "name": "foo", "description": "this is a foo", "newFieldB": "some value" }`
  into a table of two fields makes it a table of three. Refusing instead may become a parameter; "for now, let's
  make sure we at least get it working". A new field is a schema change, so it is a build.
- **What is not the model stays home**: `ERBFields` / `ERBTables` `Include` is enough for now. Excluding every `ERB*`
  table by default is a possible later rule.
- **One list of versions.** Picking a version asks: its rules, its data, or both. That is a change of version, unsaved
  until Save makes it the next one ("Save changes: v17"). This replaces the two pickers in the header.
- Not yet answered: (1) does what the file does not name stay as it was, or stay but switched off (the page and "The
  design" below say off)? (2) a stated fact whose rule is switched off in the receiving rulebook: kept as stated, or
  dropped with nothing left to conclude it?

## What the owner asked for (his words, 2026-12-07)

- "We have the whole town. Everything stays exactly as it is right now. EXCEPT that if the only thing that we have
  is Marvin is Randy's parent, then everything else should get as small as it can."
- "This is a pedagogical tool, and so first and foremost it is critical that we can generate OWL in the format that
  an ontologist would want to see. A 1000 line ttl file is going to feel overwhelming."
- "The full rulebook has everything, but the rest of the UI/UX/Export/Import logic is all limited to just the
  selected facts and axioms. That will REALLY help to focus the extent to which the rulebook is just the conceptual
  container."
- "That's the main flag. Conceptual or administrative. We should be able to just name an `Include` column that is a
  boolean flag for whether any specific ERBField is/is not included. And then we can just follow the fact DAG as
  far as we need to in order to enable/disable the right fields for that set of filters."
- "Let's REALLY trim it down": remove lookups, rollups and aggregations that nothing uses; "if every single value
  in the whole column is 0, that is not likely to be helpful"; rounds 6 -> 3 ("we're only ever using 3").
- Pictures: a fixed crop is fine, or our own pre-cropped images; "either way, we just want to drop what we don't use".
- Import: "export the selected bits, and bring those back in with a merge, and just leave the rest of the model NOT
  selected." Version 1 is always there to reset to.
- Later, not now: the same selection could isolate each user in their own rows ("right now if I change the town,
  everyone sees the new town"). Do not build this without asking; it needs sign-in.

## What was measured (so nobody measures it again)

**The town's OWL** (`talismans-southpark-sdlaf/ontology/talismans-southpark-sdlaf-rulebook.ttl`, also the download
`/api/sdlaf/ontology.ttl`): 881 triples.

| Part | Triples |
|---|---|
| 56 `Individuals_*` column properties (type, label, range, `erb:formula`, `erb:fieldType`, `erb:translation`) | ~450 |
| `erb:untranslatedField` | 103 |
| `prov:wasDerivedFrom` and its entities | ~140 |
| labels, comments, `seeAlso` of real terms | 101 |
| real axioms and declarations | 117 |

Stripping the first three rows leaves the OWL 2 RL closure over the individuals identical (65 facts, checked with
owlrl), and identical to the closure of `ontology/effortless-rulebook.ttl` (109 triples).

What the town says beyond the ontology form, and why tabs 1-3 refuse its file: `hasAge` functional, `Person`
disjoint with `School`, `BigSchool` and `BigSchoolStudent` (defined classes), `owl:AllDifferent`. `isParentOf` is
declared both irreflexive and asymmetric (asymmetric implies irreflexive: one triple is redundant).

**The ontology rulebook's grounding** (every rule on, the seed's facts):

| Rule | Candidate rows | Fire | Whose |
|---|---|---|---|
| chain | 210 | 2 | hers |
| domain and range | 87 | 4 | hers |
| inverse | 84 | 6 | hers |
| symmetric | 84 | 4 | hers |
| transitive | 210 | 2 | ours |
| subproperty | 42 | 3 | ours |
| subclass | 7 | 1 | ours |

319 `Statements` rows, 24 hold (10 stated, 14 concluded). 42 `DisjointChecks`. The seed never fires past round 2.
Conformance grades 57,250 derived cells (rows x derived fields), always the whole model. 7 individuals:
210 = 7x6x5, 84 = 7x6x2.

**Fields nothing reads** (a name search over the app, the tools, the platform runtime, every data row, then the
formula DAG; conservative, because a name that appears anywhere counts as read):

- Town (232 derived fields): `Reasoning.CountOfIndividuals`; `Individuals.RecordedDescendantCount`,
  `RecordedAncestorCount`; `Parenthoods.ChildOfSentence`, `LineageClosure`; `Marriages` and `Friendships`
  `IsOnlyStatement`, `MirrorHolds`, `MirrorSentence`; `GradeLevelRecords` and `RoleRecords` `KeyIsCanonical`.
- Ontology (181 derived): `Rules.CountOfFirings`; `Statements.CountOfChosenFirings`, `SubjectNodeKind`;
  `Firings.TargetName`, `ChosenUnit`; `Vocabularies.CountOfLinks`; `VocabularyLinks.Iri`.

That is only 20 fields. The name search cannot find the real bulk, so step 1 needs the stronger tests below.

## The design

One mechanism, three parts. The rulebook stays whole; a **slice** is what leaves it.

1. **`Include` on `ERBFields` (and on `ERBTables`)**: a stored yes/no. Yes = conceptual, no = administrative
   (layout, portraits, page words, order keys, round scaffolding, counts for a card). The owner chose a boolean
   over a three-level criticality. A rulebook with no `Include` column exports as it does today, so the other 43
   rulebooks of the corpus do not change. A field that an included field's formula reads is included too (follow
   the DAG; never ask the author to mark dependencies by hand). Decide and write down: a field with no `ERBFields`
   row in a rulebook that has the column is NOT included.
2. **"In the current model", computed in the rulebook** (so all three engines agree and the app decides nothing):
   - a fact is in when it holds (`Statements.Holds`; in the town, the flag its `FactPatterns` row names);
   - a thing is in when a fact that is in names it;
   - a property is in when a fact that is in uses it;
   - an axiom is in when its rule is switched on AND its property is in (chain: its links are in).
   `ERBTables` names the field of each table that says so (suggested column: `InModelField`). The town already has
   pieces of this (`Individuals.StatedFactCount`, the `...IsOn` lookups, `Holds` / `IsConcluded` per table); the
   ontology rulebook has `Things.IsInGraph`, `CountAsSubject`, `CountAsObject`. Reuse them before adding fields.
3. **Every export reads those two**: fields where `Include`, rows where the table's in-model field is true.
   OWL, Excel, LinkML and the rulebook file itself. Candidate rows that are not in the model are left out;
   `app/lib/candidates.mjs` (`syncCandidates`) makes them again on import, as it does today.

**Import of a slice is a merge that selects.** What the file names becomes the selected facts and axioms; what it
does not name STAYS in the rulebook, switched off (not deleted). This is close to today's `from_owl` ("a fact it does
not name is switched off") but today things and properties the file does not name are REMOVED: for a slice they must
stay. A slice says it is a slice (one header annotation in OWL, a `__meta__` row in a rulebook or workbook), and a
file that does not say so is the whole ontology, as today. It arrives as unsaved changes, as every import does.

**What does not change:** the full conformance run grades the whole town on every engine. Compare and Ask HermiT
(`POST /api/owl/check`, which already uses `to_owl(switched=True)`) run on the slice. Her page (tab 1) keeps her
layout and wording. No self links ("just follow hers").

**Expected result to test against:** only "Marvin isParentOf Randy" stated, no rule on: the OWL is the ontology
header, `isParentOf`, two individuals, one fact. Inverse on: plus `isChildOf` and one `owl:inverseOf`. Nothing about
Stan, schools, ages, `BigSchool`, portraits, formulas or provenance.

## Steps, in order. Each is committed and tested on its own.

**The app on 43210 may always be stopped, built, tested and started again** (`CLAUDE.md`, owner 2026-12-07).
Stop it before a build or a rulebook file change, and start it again with `./start.sh` afterwards.

### 1. Trim both rulebooks

- For every derived field, three questions: does a page, a `FactPatterns` row, a `PageTexts` placeholder, the
  platform mapping (`orchestration/rulebook-to-ontology/runtime/ontology_form.py` reads the ontology's model tables)
  or a formula of a kept field read it? Is its value the same in every row, in the seed state AND with every rule on
  (make a scratch copy: `create database x template erb_talismans_southpark_ontology`, `update rules set
  is_enabled=true`, read the `vw_*` views, drop it; the town's switches are the `Reasoning` row)? Does only a test
  read it?
- Remove the 20 above first. Then the constant columns. Then delete-and-prove: remove a group, build, run the tests
  that cover it. The tests are the proof, not the search.
- Rounds: `python3 tools/set-rounds.py 3`, then build. `testing/app/rounds.test.mjs` proves an ancestor six
  generations away and a round-5 conclusion: rewrite it to the reach of 3 rounds (4 links) and keep the test that a
  wiring needing more rounds says "incomplete" (`Graphs.IsComplete`). The town has its own round fields
  (`Ancestries.HoldsAfterRound1..6`, `CountOfPathsInRound1..6`, `AncestryPaths`): find what writes them and bring
  them to 3 the same way; do not hand-edit round fields.
- Portraits: `PortraitCrop`, `PortraitWidth`, `PortraitHeight` are read by `app/public/app.js`, `sdlaf.js` and
  `app/lib/explainer.mjs`. The owner accepts a fixed crop for all, or our own pre-cropped images. Never download her
  images or Fandom's into the repo without asking (project rule: portraits are linked, never downloaded): a fixed
  crop is the path that needs no new decision. Then the three per-portrait fields and their lookups go.
- After each rulebook change: build that project, probe every `vw_*`, `node tools/sync-candidates.mjs --check`,
  `python3 ../../scripts/tests/test_ontology_form.py`, `node --test testing/app/two-rulebooks.test.mjs`, the page
  test of what changed, `readme.test.mjs` (the README states counts). Regenerate answer keys
  (`orchestration/regenerate-answer-keys.sh`) since fields went. `tools/publish-namespace.py` if the OWL changed.

### 2. The in-model fields and the two columns

- Add the computed fields to both rulebooks (formula traps in the root `CLAUDE.md`: no `ISBLANK`, guard blanks for
  OWL, `COUNTIFS` not `COUNTIF`, open world: TRUE or blank, never FALSE, for anything about the cast).
- Add `Include` to `ERBFields` and `ERBTables`, and `InModelField` to `ERBTables`, in both rulebooks and in the
  concept form's Schema rows. The ontology rulebook's `ERBTables` / `ERBFields` are EMPTY today (0 rows); the town's
  have 17 and 10. `__meta__` `ontology-tables` already lists the ontology's own tables: use it to seed `Include`.
- The column list of the tool is the docstring of `domain_ontology.py`: add the new columns there and to the
  README's support table (`tests/test_support_table.py` checks every row of it).

### 3. Minimal OWL from `rulebook-to-ontology`

Tool: `/Users/eejai42/development/api.effortlessapi.com/Versioned-Stable-SSoTme-Tools/tools/effortless/rulebook-to-ontology`
(Python under `workload/python/`; tests are scripts: `python3 tests/test_<name>.py`, all green and under 15 s on
2026-12-07; `test_profiles.py` needs Docker).

- With `Include`: no column property for a field that is not included; no `erb:untranslatedField`; no
  `erb:formula` / `fieldType` / `translation` unless the field is included.
- Provenance (`prov:wasDerivedFrom`) and the `erb:` notes are an audit layer: off by default in the app's download,
  on with a parameter (suggested `-p notes=all`). Check what reads them before changing the default:
  `tests/test_declared.py` (provenance), `testing/ontology/test_town_is_her_ontology.py`,
  `test_town_big_school_hermit.py`, `test_big_school_follows_setting.py`, `app/lib/town-ontology.mjs`.
- Rows: only what is in the model. `to_owl(switched=True)` already writes only the axioms of rules that are on;
  extend the same idea to things, properties and facts.
- `tests/test_refusal.py` asserts the town-like file carries `erb:translationSummary`. When notes are off by
  default it fails on purpose: decide then how a file says it came from a rulebook of tables (one header
  annotation), so the refusal's first line still appears.
- Publish with `scripts/publish-tool.sh` (the `effortless-publish-tool` skill; check `pgrep -fl publish-tool`
  first). A publish needs the owner's yes each time. Then the root build writes
  `orchestration/rulebook-to-ontology/runtime/`; the project build writes the town's `ontology/runtime/` and the
  app's `app/platform/` (`testing/app/platform-copies.test.mjs`).

### 4. Excel, LinkML and the rulebook file

`FORMS` in `app/server.js` is the one place each form is handed to a catalog tool: make the slice there, once, as the
rulebook the tools are handed (`rulebook(engine)`), so `rulebook-to-xlsx` and `rulebook-to-linkml` need no change
for the export. `take(...)` is where a slice coming back is merged. If a tool must change, change the tool. Never
loosen `rulebook-to-linkml`'s "gives the rulebook back byte for byte" for a whole rulebook; a slice is a different,
declared thing. `rulebook-to-xlsx` had a fix that was not published (see memory): check before relying on it.

### 5. OWL back in on the town's page, Compare, Ask HermiT

- The town's OWL download has no import, and tabs 1-3 refuse it (see "Already done"). `ontology-to-rulebook` only
  makes a NEW rulebook from Turtle; what is missing is "lay a Turtle file over the rulebook of tables it came from"
  (as `linkml-to-rulebook -i data.json,rulebook.json` does for LinkML). Build that in the tool, then OWL is a third
  format in the `FORMS` loop for the town, with its words in the town's `PageTexts`. The owner did exactly this
  (download, change Marvin's child to Shelly, import) and expects it to work. Until then the two downloads, both
  labelled "OWL" (`app/public/owl.html:28` and the header's More, `admin-shared.js:261`), need different names.
- Never make `/api/owl/import` accept what the ontology form cannot hold.
- Compare and Ask HermiT on the slice; say on the page how many facts were compared.
- The rulebook editor and tabs 2-3 showing only the selected part is the same filter, read from the same fields.

## Already done (2026-12-07)

`rulebook-to-ontology`, commit `8cd593db`, pushed, **not published**. An import that refuses the ontology of a
rulebook of tables now says so in its first line, and no longer lists the tool's own `erb:` declarations as refusals:
the owner's file went from 12 lines to the 5 real ones. It also fixed an ontology form's own export being refused by
its own import when it declared `erb:closedWorldCharacteristic`. Test: `tests/test_refusal.py` (failed 4 of 4
before, passes after; the other 59 tests of the tool still pass). To reach his app: publish (his yes), root build,
project build, restart; the published site then needs a stage publish (production: his yes).

## Progress

- 2026-12-07: `rulebook-to-ontology` v2026.12.07.1458 published (the refusal message); the repo's runtime and the
  app's copy carry it.
- 2026-12-07: step 1, first slice: the 20 fields listed above are removed and both projects rebuilt; rounds, two-rulebooks,
  readme, platform-copies, app, owl, concepts and town-ontology tests pass.
- Tried and backed out: rounds 6 -> 3. `tools/set-rounds.py 3` works for the ontology, but the town has its own six
  rounds (`Ancestries`, `AncestryPaths`) with no tool, and `rounds.test.mjs` and `two-rulebooks.test.mjs` prove lines
  of five and six parents. Do the town and the tests together, then set 3.
- The "one value in every row" check (rules off and on) found 16 such fields in the ontology and 21 in the town;
  almost all are features that show only in other scenarios (contradiction, the big school, pending, facts to add).
  Do not remove a field for being constant on the seed.
- 2026-12-07: step 3, first slice, in the tool only (commit after 8cd593db, pushed, NOT published): `ERBFields.Include`.
  A domain model whose ERBFields has the column writes only the fields whose row says TRUE (`said.role` in
  `domain_ontology.py`, `tests/test_include.py`). Tried on a copy of the town with its 10 rows TRUE: 851 triples ->
  235 (250 lines), same closure. To land it: publish (his yes), add the `Include` column and TRUE on the town's 10
  ERBFields rows, build the town and the project, run town-ontology, two-rulebooks, `testing/ontology/*`, restart the
  app. What is left in that file to cut: 17 `prov:wasDerivedFrom` (check what tab 4's "where each came from" reads
  before removing), the `Individuals_IsBigSchool` / `AttendsBigSchool` helper properties with their formula notes,
  and the rows not in the current model (step 2).
- 2026-12-07: landed. `rulebook-to-ontology` v2026.12.07.1546 published; the town's `ERBFields` has `Include`
  (TRUE on its 10 rows); the town's OWL is 250 lines and its shapes 102 (were 950 and 583). town-ontology,
  two-rulebooks, town-page, owl, office, linkml, readme, platform-copies and `testing/ontology/*` pass.
  `ontology-to-rulebook` still pins rulebook-to-ontology v2026.12.03.2334 (the publish said BEHIND): publishing it
  with the new address needs the owner's yes.
- `effortless-typescript/dist/erb_sdk.js` changes after a build and the first app or test start: that is the
  TypeScript engine compiling the newly generated `erb_sdk.ts` (`app/lib/engines.mjs`: it compiles when the sources
  are newer than `dist/`). Commit it with the build, never restore it: a published stage runs the `dist/` it was
  released with. (Found 2026-12-08; until then this note said a test rewrote it, and it was restored with
  `git checkout`, which left the committed `dist/` older than its source.)
- Still open in step 1: rounds (above) and the fixed portrait crop. Steps 2 to 5 are untouched.
- 2026-12-08: Start blank is live in the header of every tab (a `Scenarios` row, `blank`; see `CLAUDE.md`). The
  ten-stop design above is agreed; nothing else of it is built.

## Things to know before starting

- Three commits of another session sat unpushed on this repo's main on 2026-12-07 (Ask HermiT without Docker,
  `9ff74200`, `f3104e40`, `664eed3e`). Look at `git status -sb` first and say what is there.
- `intake/image-9.png` and `image-10.png` are the owner's, untracked: leave them.
- Other sessions and Effortless Loops write to this project. His test Saves are never committed.
- Builds are sequential (one `effortless build` at a time, through `:4242`).
- Start the app in the foreground (`./start.sh`); a detached one is refused by Postgres.app.
- Platform first: a change to how a form is written or read is the catalog tool's, with a test, never the app's.
