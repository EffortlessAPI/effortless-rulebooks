# Talisman's South Park Ontology Explainer, with a rulebook underneath

Jessica Talisman's [What is an Ontology?](https://jessicatalisman.substack.com/p/what-is-an-ontology)
explains ontologies through South Park, and her
[interactive explainer](https://southpark-ontology-explainer.jessica-tali-7056.chatgpt.site/)
lets you switch facts and rules on and watch conclusions appear. This project is that
explainer rebuilt on one rulebook,
[`effortless-rulebook/effortless-rulebook.json`](effortless-rulebook/effortless-rulebook.json),
and then opened up: the same page runs on three interchangeable execution engines, and the
model behind it can be edited from the page, an admin, a generated rulebook editor, Excel,
or the file itself.

## Watch: one town, four ways

[![Watch: Talisman's South Park Ontology, one town four ways](assets/one-town-four-ways-player.png)](https://www.youtube.com/watch?v=Qr_HndxfYt0)

▶ [**Play: Talisman's Southpark Ontology**](https://www.youtube.com/watch?v=Qr_HndxfYt0)

A 25-minute walk through this project. It builds an ontology from an empty graph in Talisman's
explainer, one fact and one rule at a time. Then it shows where those facts and rules are written
down, changes the town from all four tabs, a general purpose rulebook editor and an Excel
workbook, and follows one change back through every tab. If you work with ontologies,
[For ontologists](#for-ontologists) below says what this is in your terms, and what it is not.

The South Park characters are the work of Trey Parker and Matt Stone; the portraits are
Fandom images, linked (not copied) from the `Portraits` table. The page says it is a
rebuild of her explainer and links to the original.

```bash
effortless build                                                               # every substrate
python3 ../../scripts/erb_project.py talismans-southpark-ontology --reset-db   # load Postgres
./start.sh                                                                     # the app: http://localhost:43210/  (admin at /admin.html, concept form at /concepts.html)
./start.sh --editor                                                            # optional: the rulebook editor, http://localhost:43612 (the admin's link starts it too)
```

## Four sides of one town

The app is four tabs over the same facts, from her page to the model. The header at the top of
every page switches between them.

1. **Talisman's explainer.** Her page as she built it: the facts, the five rules, the conclusions,
   computed from the ontology rulebook. Hover a dotted value for the rule behind it.
2. **The ontology form.** Every table of the ontology rulebook: things, properties, statements.
3. **The concept form.** The same ontology as ordinary tables: a table per class, a table or a
   column per property.
4. **The town as a model.** The same facts held the way a business holds them
   ([talismans-southpark-sdlaf/](talismans-southpark-sdlaf/README.md)): people, parenthoods,
   marriages, friendships and enrollments, with each rule a formula and a profile of
   everything that follows about each person.

Change a fact on any tab and the others show it; a tab that has not shown the change yet
carries a dot. **Graph** in the header keeps her graph open beside the other tabs and draws it
again after every change. Her ontology and the model are two
rulebooks; what goes between them is the fact pattern (who there is, what is stated, which
rules are on), and a test walks both through hundreds of states to hold them to the same
conclusions (`node --test testing/app/two-rulebooks.test.mjs`).

## For ontologists

This is a small ontology (seven individuals, two classes, ten properties, five kinds of rule)
held as data in one rulebook, with every conclusion computed by formulas and checked across
engines. It is offered for review, so this section says plainly how it maps to OWL and RDF,
how it reasons, and where it stops.

### Where the familiar pieces live

| In OWL and RDF terms | Here, in [`effortless-rulebook.json`](effortless-rulebook/effortless-rulebook.json) |
|---|---|
| An individual | A row of `Things` with `Kind` `individual` (Marvin, Stan, South Park Elementary) |
| A class | A row of `Things` with `Kind` `class` (Person, School). Membership is a statement whose property is `isA` (`rdf:type`) |
| An object, datatype or type property | A row of `Properties` (`PropertyKind`, and `Datatype` `xsd:integer` or `xsd:string`) |
| An assertion | A row of `Statements`: `Subject`, `Property`, and `ObjectThing` or `ObjectValue`. `IsStated` says that someone asserted it |
| `owl:inverseOf` | A `PropertyAxioms` row of kind `inverse`, one each way (`isParentOf` and `isChildOf`) |
| `owl:SymmetricProperty` | `Properties.IsSymmetric`, ticked for `isSpouseOf` and `isFriendOf` |
| `owl:propertyChainAxiom` | A `PropertyAxioms` row of kind `chain`: `isGrandparentOf` is `isParentOf` then `isParentOf` |
| `rdfs:domain`, `rdfs:range` | `Properties.DomainClass` and `RangeClass` (`attends` goes from Person to School) |
| `owl:propertyDisjointWith` | A `PropertyAxioms` row of kind `disjoint` (`isParentOf` and `isSpouseOf`). A pair that holds both is reported as a contradiction, never concluded from |
| An entailment | A `Statements` row that holds (`Holds` is TRUE) and that nobody stated. `Firings` lists every way a rule could conclude it |
| A property with one current value | `Properties.HasOneCurrentValue` (grade level, role). Not `owl:FunctionalProperty`: the value switched on most recently is in effect and the earlier one stays as a record, so a second value replaces the first instead of contradicting it |

### How it reasons

No reasoner decides what follows. Every fact a rule could conclude about the individuals in
`Things` is already a row of `Statements` (a *candidate*), and every way a rule could conclude it
is a row of `Firings`. Whether a candidate holds is a formula over those rows: it holds when it
is stated or one of its firings fires, and a firing fires when its rule is switched on and its
premises hold (for the chain, `FirstHoldsBeforeChain` and `SecondHoldsBeforeChain`). So it is
forward chaining, materialized as spreadsheet-style formulas over a finite set of candidates,
applied in three fixed strata: inverse and symmetric, then the chain, then domain and range.
[`app/lib/candidates.mjs`](app/lib/candidates.mjs) is the one place candidates come from; a new
individual adds about 90 candidate facts and a few hundred firings, and the count grows with the
cube of the cast because of the chain.

The formulas are compiled three ways, and the app can switch between them: Postgres views, a
generated TypeScript library, and generated OWL with SHACL rules. **The third is not an OWL
model of South Park.** [`effortless-owl/src/`](effortless-owl/src/) encodes the rulebook's own
tables as classes (`Things`, `Statements`, `Firings`...), its rows as individuals, and its
formulas as SHACL-AF SPARQL rules run in `sh:order`. `isParentOf` there is a row, not an
`owl:ObjectProperty` with an `owl:inverseOf`, and the conclusions do not come from DL
entailment. HermiT does check the generated ontology (OWL 2 DL, consistent, no unsatisfiable
class; see [Conformance](#conformance)). Compare checks every computed value on all three
engines for the current facts (about 32,000 of them), and the repo's harness grades 31,456 values
on five substrates at 100%.

Every conclusion explains itself: hover a dotted value and the explainer shows the rule, then the
values it came from, down to the facts somebody stated. That justification can be read without
trusting any one engine.

### Open world

As her page says, removing a statement does not make its opposite true. A fact about the town is
TRUE (stated, or concluded by a rule that is switched on) or not known (blank), never FALSE.
Rules fire only on facts known to hold, and no rule concludes anything from a fact being absent.
Domain and range infer, RDFS style; they do not validate. Stating that Kyle attends something
never checks that it is a school: with the Domain and range rule on, it concludes that it is one
(and the concept form lists it in School with `IsAsserted` false). Every individual is a row with its own
`ThingId` and nothing merges two of them (there is no `owl:sameAs`). No rule creates an
individual: there are no existentials and no anonymous individuals, so every conclusion is about
something already in `Things`. [`testing/app/open-world.test.mjs`](testing/app/open-world.test.mjs)
holds this on every engine.

### The same facts in two more shapes

- **The concept form (tab 3)** holds the same individuals and vocabulary as ordinary tables:
  one table per class, a table per property with many values (`Subject` with `Object` or
  `Value`), and a column per property with one current value. What the shape cannot say (labels,
  symmetric, the inverse, chain and disjoint axioms) is rows of `ERBTables` and `ERBFields`. The
  mapping is [`orchestration/ontology_form.py`](../../orchestration/ontology_form.py). It works
  for any rulebook, both ways, and `python3 ../../scripts/tests/test_ontology_form.py`
  round-trips the whole corpus.
- **The model (tab 4,
  [`talismans-southpark-sdlaf/`](talismans-southpark-sdlaf/README.md))** makes each
  relationship a thing of its own, the way an n-ary relation is modelled. A `Parenthoods` row
  has a parent and a child, so "is parent of" and "is child of" are one row read from either
  end, not two statements and an inverse rule. Marriages, friendships and enrollments work the
  same way, and a grandparenthood is two parenthoods that meet. What passes between the model
  and the ontology is only the fact pattern: who there is, what is stated, which rules are on
  (`FactPatterns`, [`app/lib/sdlaf.mjs`](app/lib/sdlaf.mjs)).
  [`testing/app/two-rulebooks.test.mjs`](testing/app/two-rulebooks.test.mjs) walks both through
  hundreds of states and requires the same facts in effect, conclusions and contradictions.

### What it does not do

- **Five kinds of rule, and no others.** There are no class expressions (intersection, union,
  complement), no restrictions (some or all values, cardinality), no `rdfs:subClassOf`
  reasoning, and no transitive or functional properties. A new kind of axiom is new fields and
  formulas in the rulebook, then a rebuild.
- **A chain has exactly two links and is applied once.** The chain gives grandparents, not
  ancestors. There is no transitive closure.
- **The strata are fixed, with no fixpoint.** An axiom whose conclusions would feed an earlier
  stratum (an inverse of a chained property, say) is not iterated, and gives wrong answers
  without a warning.
- **It never imports.** The input is the rulebook, the app, Excel or the editors. There is no
  OWL or Turtle import, and the OWL that comes out is the encoding described above.
- **One shared state.** Everyone using a running app sees and changes the same rows.

### What we would like your view on

- Whether "TRUE or not known" captures the open world her page teaches, and where you would
  expect FALSE.
- What tab 4's relationships-as-things gives up compared with properties, for instance when a
  symmetric property becomes one undirected row.
- Which OWL 2 constructs to add next as rule kinds, and whether materializing every candidate
  still works for them.
- Whether the generated OWL should be (or also be) a South Park TBox, `isParentOf` as an
  `owl:ObjectProperty` with `owl:inverseOf`, so that standard tools can reason over the town
  directly.

Start with the rulebook's `Statements`, `Firings` and `PropertyAxioms` tables (or the plain
language version in [`rulespeak/`](rulespeak/)), then the generated OWL and SHACL in
[`effortless-owl/src/`](effortless-owl/src/), and the tests that hold the rebuild to her page in
[`testing/her-app/`](testing/her-app/).

## What the rulebook tools add

| Tool | What it adds | Where |
|---|---|---|
| Interchangeable engines | The page computed by the **Postgres views**, the **generated TypeScript**, or the **generated OWL and SHACL rules**. Same rows, same page; a switch picks the engine. | "Computed by", in the header |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | "Compare the engines" |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | Every computed value on the page and in the admin |
| Documentation | Every rule in plain language, in 16 languages. | `/rulespeak/rulespeak.html` |
| Admin | Every table of the rulebook as an editable grid: rules, properties and their wiring, wording, layouts, buttons, the cast, the engines themselves. Edits apply at once on every engine. Save keeps the rows as the next version, in the app's database. | `/admin.html` |
| The concept form | The same ontology as ordinary tables: a table of individuals, a table per class, a table or a column per property, with each property's attributes beside it. Add a person, a class, a relationship or a column there and the page shows it. | `/concepts.html` |
| Excel | Export the current rows as a workbook with every rule as a live formula (about 30 s). Edit it in Excel and import it again (about 2 s): the edits arrive as unsaved changes. The concept form and the model export and import their own workbooks the same way. | More, in the header |
| Rulebook editor | The platform's generated editor for tables, fields and formulas, in its own container. A second one opens the concept rulebook and a third the model's. More links to the editor of the form the tab acts on and starts it when it is not running, and a Save made there comes back into the app: the rulebook file's as version 1, the concept rulebook's as the next version. | More, in the header |

The tools list itself is the rulebook's `RulebookTools` table, and the engines are its
`Engines` table.

**Both forms of the rulebook have the same tools.** The ontology form (things, properties,
statements) and the concept form (the same facts as tables) each have their own explainer,
documentation in 16 languages, Excel export and import, rulebook editor and rulebook file,
and both compare the engines. A tool row says which form it is about (`RulebookTools.Form`):
the header's More lists the tools of the form the tab acts on: its Excel, its rulebook editor,
the explainer, the documentation, the file and the versions. The build makes the concept
rulebook's documentation and explainer from the concept rulebook file, with the same two
generators, into `concept-rulebook/rulespeak/` and `concept-rulebook/explainer/`.

### What is hers, what Effortless added, and what each control does

- **One header on every page** (2026-11-29). Row 1 is the four tabs, then Graph (her graph
  beside the other tabs), the version, Save (with what is unsaved, a name for the version,
  Discard and the versions beside it) and More (the tab's Excel, rulebook editor,
  documentation, explainer, file and the versions). Row 2 is which engine computes, and
  Compare. One Save keeps every form's rows as the next version, so a change made on any tab is
  saved from any tab. What there is to say (a saved message, a conflict, how the engines compare) appears
  under them. The header stays at the top while the page scrolls.
- **One colour marks what Effortless added.** Save, the version, Graph and the notes inside
  her cards are violet. Nothing else on her page uses that colour: the rest follows her
  explainer, in her greens and oranges.
- **Controls come in three shapes, by what they do.** A *switch* (one track, the chosen one
  filled) picks one of a few and stays here: the view, the engine. A *button* does something
  to the rows: filled is the main one, red undoes work, a down or up arrow means a file
  leaves or comes in. An *underlined link* goes somewhere: `→` is another page of this app,
  `↗` opens in a new tab.
- **Two editors, one colour each.** The ontology form (blue) and the concept form (purple) are
  the two admin pages over the same rows; the model (green) is the fourth tab. The tab you are
  on, the edge of the engine row and More's own part wear the colour of the form.
- **The rulebook's version is in the header on every page.** Version 1 is the rulebook file,
  what the platform builds. Each Save that changes the rows makes the next version, kept in the
  app's own database (the rulebook's `RulebookVersions` table) and never in a file: Dev's
  versions go when its database is loaded again from the rulebook file (a build, Rebuild), a
  published site's stay in its database. With unsaved changes the label says so, because the
  page is then no longer that version. Rows that say what a version says are that version (each
  is named by a hash of what it says). `/versions.html` switches to any version, resets to only
  version 1, and **Make v1** makes a version the new version 1: the one thing that writes the
  rulebook file, the concept rulebook file and the model's file, so the platform builds it. The
  versions kept until then are set aside in the database, not deleted.

## One set of rows, three engines

The app keeps one copy of the rulebook's stored rows as they are right now (the
*workspace*). Every click on the page and every admin edit writes there. An engine computes
everything else from those rows:

| Engine | How it computes | A click takes about |
|---|---|---|
| Postgres views | The rows are mirrored into the generated base tables; values are columns of the generated `vw_*` views. | 0.4 s |
| TypeScript | The generated `effortless-typescript/` SDK, imported into the app's own process: a click is one `evaluate(rows)` call over the live rows. No database, no other process, no files, nothing regenerated. | 0.1 s |
| OWL and SHACL rules | The generated `effortless-owl/` ontology and rules are run over individuals written from the rows, by the harness's own OWL runner (a SPARQL engine executing the rules in `sh:order`). | 2.2 s |

The app holds no rule of its own on any engine. A fact such as "Stan attends South Park
Elementary" is a row, so ticking it is a data change: the TypeScript engine calls the same
compiled SDK again with the new rows. OWL goes through
[`orchestration/live_substrates.py`](../../orchestration/live_substrates.py), a platform
tool that runs a substrate on live rows and compares substrates' answers with
`test-orchestrator.compare_values`. It works for any project that builds those substrates.

A request names its engine with the `X-ERB-Backend` header (`postgres`, `typescript`,
`owl`); the page remembers the choice.

## Does it behave like her page?

The tests take her live page as the reference and download it each run, so they also
report when her page changes.

| Test | What it compares | Result (2026-11-26) |
|---|---|---|
| [`compare-app-with-her-app.mjs`](testing/her-app/compare-app-with-her-app.mjs) | Her whole page script, run against a stub document, and this app's real server receive the same random clicks: fact and rule checkboxes, her seven buttons, Remove, and the Add fact form with the original cast **and names and values the rulebook has never seen** (Kenny, Mr Garrison, grade 6). After every click: the fact list, rule switches, conclusions panel (each card word for word, in order), alerts, the Add next fact button, the record summary, the button note and the form message. Run once per engine. | Postgres 115 of 115 screens, TypeScript 115 of 115, OWL 115 of 115 |
| [`compare-with-her-app.mjs`](testing/her-app/compare-with-her-app.mjs) | Her reasoner against the Postgres views, in every combination of the five rule switches for her starting facts, the two facts she suggests trying, and her buttons' fact changes. | 224 of 224 states, in her order too |
| [`testing/app/app.test.mjs`](testing/app/app.test.mjs) | What her page cannot do, on each engine: a new property wired to the Symmetric rule by adding a row, a new name that finds its portrait, new wording, Save, Discard, and the engines still agreeing afterwards. Also the candidate generator against the rulebook's stored rows, and Save's refusal to overwrite a file someone else changed. | 7 of 7 |
| [`testing/app/open-world.test.mjs`](testing/app/open-world.test.mjs) | Open world on each engine: a stated fact is TRUE, a fact nothing states or concludes is blank (not known, never FALSE), a rule's conclusion is TRUE, and switching a fact off leaves it not known. | 4 of 4 |
| [`testing/app/admin-page.test.mjs`](testing/app/admin-page.test.mjs) | The admin page itself in headless Chrome (`testing/app/browser.mjs`, the DevTools pipe, no package): Add a row opens a new line that stays while you click into its boxes, and its Add button puts the row on the server. | 1 of 1 (2026-11-27) |
| [`testing/app/editors.test.mjs`](testing/app/editors.test.mjs) | The rulebook editors from the app's side: an editor is started from its link (and one that does not start says why), and a file an editor saved is taken in (the rulebook file as version 1, the concept rulebook as the next version) without the app writing a file, and never over something it would lose. | 6 of 6 (2026-11-29) |
| [`testing/app/versions.test.mjs`](testing/app/versions.test.mjs) | The versions: Save writes none of the three files and keeps the version in the app's database; Switch and Reset work from there; a database loaded again has only version 1; Make v1 writes the three files as the new version 1. | 8 of 8 (2026-11-29) |
| [`scripts/tests/test_live_substrates.py`](../../scripts/tests/test_live_substrates.py) | The platform tool: TypeScript and OWL follow a change to the live rows, agree on every computed value, and a wrong value is named. | 4 of 4 |

```bash
node testing/her-app/compare-app-with-her-app.mjs --engine=all --walks=3 --steps=40
node testing/her-app/compare-with-her-app.mjs
node --test testing/app/app.test.mjs testing/app/open-world.test.mjs testing/app/concepts.test.mjs testing/app/editors.test.mjs testing/app/rulebook-files.test.mjs testing/app/admin-page.test.mjs
python3 ../../scripts/tests/test_live_substrates.py
```

The app tests run their own server on their own database
(`erb_talismans_southpark_ontology_test`, created on first use), so they never disturb a
running app, and they save only into temporary copies of the rulebook.

## Conformance

Two levels, one rule for when two values are equal (`test-orchestrator.compare_values`):

- **Live, in the app.** "Compare the engines" computes every table on every available
  engine from the rows as they are at that moment and lists any value that differs. It
  found two real disagreements while this project was built, both recorded as findings
  against the OWL generator in the root rulebook (`cr-27-04`: a sum with a blank operand and
  a lookup through an empty link come out blank in the generated OWL rules; the formulas
  here were rewritten to avoid both).
- **The repo's harness.** `python3 ../../scripts/run-conformance.py talismans-southpark-ontology --reset-db --skip-build`
  grades each built substrate against the answer keys baked into the rulebook, and asks
  HermiT (through ROBOT, in Docker) whether the generated ontology is consistent.

| Run `run-talismans-southpark-ontology-20261126-030532` | Graded values | Score |
|---|---|---|
| effortless-postgres | 31,456 | 100% |
| effortless-typescript | 31,456 | 100% |
| effortless-python | 31,456 | 100% |
| effortless-xlsx | 31,456 | 100% |
| effortless-owl | 31,456 | 100%; HermiT: OWL 2 DL, consistent, no unsatisfiable class |

The run before it scored the same values but HermiT found the generated ontology
inconsistent: the OWL generator had declared the property-to-property links on
`Properties` to be inverses of one another. Those links now live in `PropertyAxioms`, which
the generator reads correctly; the generator's defect is finding `cr-28-01`.

## Editing the model

| Angle | What you can change | How it reaches the page |
|---|---|---|
| The page | Facts (any name, any value), rule switches, her buttons | At once |
| The admin (`/admin.html`) | Any stored value of any row of any table; add and delete rows | At once, on every engine |
| The concept form (`/concepts.html`) | The individuals, each class's members, each property's facts, and the vocabulary itself: a new class, relationship, value property or column; what a link points at (domain and range); symmetric, inverse of, chain, disjoint | At once, on every engine: each edit is written as the matching change of the rulebook's things, properties and statements |
| Excel | The stored rows, in a workbook where every rule is a live formula | As unsaved changes in the admin, to review and save. A changed formula, field or table is reported, not applied |
| The rulebook editor (the admin's link) | Tables, fields, formulas, rows | Its Save writes the rulebook file, and the app takes the file in within a few seconds, as the new version 1. A changed formula, field or table also needs a rebuild |
| The concept rulebook editor (the concept form's link) | The concept rulebook: a column added to a class, a new class or property table, rows | Its Save rewrites `concept-rulebook/talismans-southpark-ontology-concepts.json`, and the app lays that file over the ontology and saves it as the next version, in its database. No rebuild: a new column there is a new property row here |
| The rulebook file | Anything | Rebuild |

**Save** (in the header) keeps the stored rows as the next version, a row of the app's
database, and writes no file. **Make v1** (on `/versions.html`) writes a version's stored rows
into the rulebook file and nothing else: schema, descriptions and order stay as they are. It
refuses if the file changed on disk since the app loaded it, and the page says so. The computed
copies that the build's first step (`compile-rulebook`) bakes into the rows are dropped by Make v1
and baked again by the next build. **Discard** goes back to the version the rows are at.
**Rebuild** runs `effortless build` and reloads the database, so the rows are version 1 again and
the later versions go with the old database.

Rows that are data, and so editable without touching a formula: the rule explanations and
card wording, which properties are symmetric or typed (`Properties`), and which are inverse, chained or
disjoint (`PropertyAxioms`), her buttons and what each does (`Scenarios`, `ScenarioFactChanges`,
`ScenarioRuleSettings`), node positions (`NodeLayouts`), every string on the page
(`PageTexts`), the portraits and the names they answer to, the engines and the tools.
Adding a property row and ticking its `IsSymmetric` box is enough for the Symmetric rule to
apply to it, on all three engines.

### The rulebook editors: a link, and a Save that comes back

Each form of the rulebook has the platform's generated rulebook editor, in a container of
its own. On the form's page (the "Rulebook editor" group at the top and the card in the tools
panel) it is a link:

- **Running**: the link goes to the editor.
- **Not running**: the link goes to `/editor.html`, which asks the app to start it, shows what
  the launcher is saying, and goes to the editor as soon as it answers; the editor shows its
  own progress from there. A first start takes a few minutes. The app runs this project's own
  `./start.sh --editor` (or `--concept-editor`), the same thing as typing it. A launcher that
  gives up (Docker is not running, a port is taken) is shown with what it said and a
  **Try again** button.

A Save inside an editor writes that form's file. Every page asks the server every few
seconds how things stand, and that is when a file saved from outside the app is taken in:

| What changed on disk | What the app does |
|---|---|
| The rulebook file, with nothing unsaved here | It is version 1 now: the rows are loaded from it and the candidate facts are brought in line with its things and properties. No file is written; the versions in the database stay |
| The concept rulebook file, saved from the version the rows are at, with nothing unsaved here | Lays it over the ontology and saves: the next version, in the database. No file is written |
| The model's rulebook file (`talismans-southpark-sdlaf/...`), saved from the model's editor from the version the rows are at, with nothing unsaved here | Its stored rows are laid over the ontology, as an Excel import's are (stated back as her facts), and saved: the next version, in the database. No file is written. Saved from another version, or while there are unsaved changes: waits, and says so |
| Either file, rewritten and saying the same | Nothing |
| The rulebook file, while there are unsaved changes here | A conflict: every page with a Save asks which version to keep. **Keep this app's version** keeps the rows here as the next version in the database, and the file is version 1 (so `/versions.html` can switch to either). **Keep the file's version** drops the changes made here and takes the file in as in the first row. Neither writes a file |
| The concept rulebook file, while there are unsaved changes here | Waits. The concept form loads or overwrites it |
| A concept rulebook saved from an earlier version of the rulebook, or from the rulebook file before it was saved from outside | Waits: laid over the later rulebook it would undo what was saved since. **Load the concept rulebook file** brings it in as unsaved changes to review |
| Both files at once, or a rulebook file that does not parse | Waits, and offers the same choice for the rulebook file |
| A concept rulebook the mapping refuses, a concept rulebook that already said something else when the app started | Waits |

Whatever was taken in, and whatever is waiting and why, is said on every page, in the
header's message line.
`testing/app/editors.test.mjs` holds each row of the table, and the starting of an editor
with a stand-in launcher.

Checked with the real editors on 2026-11-27, on copies of both files. The concept form's link
started the concept rulebook's container and the browser went to it. A person, a friendship
and a new column added in that editor, and saved there, were on the explainer page at the
app's next look, as the next three versions. A rename saved in the rulebook's own editor
arrived the same way, and the rulebook file differed from before by that label and the
version number alone. With Docker stopped, the same link showed what the launcher said (it
could not reach Docker) and **Try again**.

What an editor cannot do for the app: the app reloads rows, not rules. A formula, field or
table changed in the rulebook's own editor is in the file, and a new version, as soon as it is
saved; the engines compute it after a rebuild (the admin's **Rebuild**).

### Two forms of one rulebook

The rulebook is in the **ontology form**: every individual and class is a row of `Things`,
every property a row of `Properties`, every fact a row of `Statements`. That is the form
her page teaches, and the form the rules are written over.

The same ontology has a **concept form**, the shape an ordinary rulebook has:

| In the concept form | Is, in the ontology form |
|---|---|
| A row of `Things` | An individual |
| A table with `Thing` and `IsAsserted` (`Person`, `School`) | A class; each row is a member, asserted by a fact or implied by a property's domain or range |
| A table with `Subject` and `Object` (`isParentOf`, `attends`) | An object property with many values; each row is a fact in effect |
| A table with `Subject` and `Value` (`hasAge`) | A datatype property with many values |
| A column of a class's table (`Person.hasGradeLevel`) | A property with one current value, whose domain is that class |
| The table a `Subject` or an `Object` links to | The property's domain or range (`Things` for any thing) |
| Its row of `ERBTables` (a table) or `ERBFields` (a column) | What the structure cannot say: the label, the page's wording, symmetric, and the inverse, chain and disjoint axioms. The two tables are the platform's Schema module (one row per table, one per field), with these attributes as further columns |

`/concepts.html` shows the live rows in that form and edits them there. It is a view, not a
copy: there is one set of rows, and an edit in the concept form is written at once as the
matching change of `Things`, `Properties`, `PropertyAxioms` and `Statements`, so the page,
the three engines, Save and the ontology-form admin all follow. The mapping is the
platform's `orchestration/ontology_form.py` (the tools `oss-ontology-rulebook-to-rulebook`
and `oss-rulebook-to-ontology-rulebook`); `app/lib/concepts.mjs` only hands it the live rows
and loads what it gives back.

It stays open world. `attends` links to `School`, and stating that Kyle attends something
does not check that it is a school: it puts that thing in `School` with `IsAsserted` false,
because the range implies it. Point the `Object` at `Things` instead and attending says
nothing about what the thing is.

What the page itself keeps (its rules, buttons, wording, layouts, and its record of each
fact: listed, built in, when it was stated) is not a concept and is not in the concept
form. A fact removed from a concept table is switched off and stays in the page's list.

The concept rulebook is also a document, with the tools any rulebook has:

- **A file**, `concept-rulebook/talismans-southpark-ontology-concepts.json`. The build writes
  it (the `concept-rulebook` step, after `compile-rulebook`) and so does Save, from the saved
  rows. **Open the concept rulebook** gives the live one as JSON.
- **Its own rulebook editor**, the link on the concept form (ports 43621 to 43623): the same
  generated editor as the rulebook's, built from the concept rulebook, with its own database.
  Add a column to `Person` there, or a table shaped like a class or a property, and save: the
  app takes the saved file into the ontology as the next version (see "The rulebook editors").
- **Load the concept rulebook file** does the same by hand, for a file the app did not take in
  by itself (the page says which, and why): what was edited in it becomes the matching change
  of the ontology, as unsaved changes to review. Save never overwrites a file it has not seen,
  and **Overwrite the file from these rows** discards it on request.
- **Export / Import a concept workbook** take it through the same catalog tools as the
  ontology form's workbook. One cell changed in the concept workbook comes back as the
  matching change of the ontology's rows.

What it cannot hold, it refuses in words: a calculated column (the ontology states facts
and concludes by its five rules), an attribute the model has no field for, a table that is
neither a class nor a property, a fact about a thing that is not in `Things`. A new KIND of
axiom (transitive, functional) is a new rule: fields and formulas in the rulebook, then a
rebuild.

### Candidate rows

A formula decides whether a fact holds, but only for a fact that is a row. So every fact a
rule could conclude over the cast is a row of `Statements`, every way a rule could conclude
it is a row of `Firings`, and every pair the disjoint rule watches is a row of
`DisjointChecks`. [`app/lib/candidates.mjs`](app/lib/candidates.mjs) is the one place those
rows come from: the rulebook's own candidates are exactly what it produces for the seed
cast (a test checks this), and the app calls it when a thing, a literal value, a property
or an axiom is added or removed. A new name adds about 90 candidate facts and a few
hundred ways to conclude them; the count grows with the cube of the cast because of the
property chain.

## How the model works

| Table | Rows | What it holds |
|---|---|---|
| `Graphs` | 1 | Wording variables and totals, and the next numbers a write needs |
| `Rules` | 5 | Inverse, Symmetric, Property chain, Domain and range, Disjoint; `IsEnabled` is the checkbox |
| `FiringKinds` | 6 | How each rule names itself on a conclusion card |
| `Things` | 9 | The individuals and classes; a new name becomes a row here |
| `Portraits`, `PortraitAliases` | 13, 32 | Her Fandom portraits and the names each answers to |
| `Properties`, `PropertyAxioms` | 10, 4 | Her properties, and the axioms between them (inverse, chain, disjoint) that the rules read |
| `Statements` | 270 | Every fact the page can state or conclude about the cast; `IsStated` is the checkbox |
| `Firings` | 465 | Every way a rule could conclude a fact; the first one in her reasoner's order is the card shown |
| `DisjointChecks` | 42 | Every pair the disjoint rule watches |
| `Scenarios`, `ScenarioFactChanges`, `ScenarioRuleSettings` | 7, 6, 10 | Her seven buttons |
| `NodeLayouts`, `LayoutSlots` | 26, 8 | Where the graph draws each node |
| `PageTexts` | about 100 | Every string on the page and in the admin |
| `Engines`, `RulebookTools` | 3, 8 | The engine switcher and the tools panel |

The seed data is her page's starting state: the ten teaching facts on, every rule off. A
value the page keeps one of per person (grade, role) is current when it was switched on
most recently, so switching grade 5 on puts grade 4 out of effect without deleting it.

**Open world, as her page says it** ("Removing a statement alone does not say that its
opposite is true"). A fact about the cast is TRUE when it is stated or an enabled rule
concludes it, and otherwise *not known*: `Statements.Holds`, `HoldsBeforeChain`,
`HoldsBeforeTyping` and `IsConclusion` are `IF(..., TRUE())`, TRUE or blank, never FALSE.
Switching a fact off, or Stan leaving school, leaves it not known rather than false, and a
candidate nothing concludes (Marvin is parent of Sharon) is not known either. The admin
shows such a value blank. A rule fires only from facts that are known: counts, cards and
alarms read a blank as FALSE in a predicate (the project's `erbBlankLogic=coerce`), so the
page behaves as hers does. What stays TRUE or FALSE is about this record, not about South
Park: whether a fact is listed, stated or in effect, a rule switched on, a contradiction
found. [`testing/app/open-world.test.mjs`](testing/app/open-world.test.mjs) holds it on
every engine.

The rules apply in three fixed strata: inverse and symmetric, then the property chain,
then domain and range. The conclusions are ordered the way her reasoner finds them: a
conclusion whose premises are all stated facts first, then those that needed a concluded
fact. This matches her page for every property it has; wiring that made a later rule feed
an earlier one would need repeated rounds.

## Differences from her page

- **Her prose and illustrations.** The long explanatory sections of her page, her article,
  and her Person, School and Student illustrations are hers and are not copied. Those three
  nodes use simple icons, and the page links to her article instead.
- **Attribution.** The page says it is a rebuild of her explainer and links to the original.
- **One shared state.** Every visitor to a running server sees and changes the same rows.
- **A link to a class.** Her page lets a class name (Person) be typed as an ordinary name.
  Here that fact is stored and shown, but no rule concludes anything from it.

## Known gaps

- **An Excel import carries rows, not rules.** The catalog's `xlsx-to-rulebook` syncs the
  workbook into a copy of the live rulebook and the app loads the stored rows from the
  result. A formula, field or table changed in the workbook is listed after the import and
  not applied; make that change in the rulebook editor or the file.
- **A rulebook editor has its own database.** An edit made there reaches this app when the
  editor saves, not before (see "The rulebook editors"). A formula, field or table changed in
  the rulebook's editor is in the file at once and computed only after a rebuild.
- **Schema changes are not live.** The admin edits rows. Fields, formulas and tables
  change in the rulebook editor or the file, followed by a rebuild. (A new class, property
  or column of the ONTOLOGY is not a schema change: it is rows, made in the concept form.)
- **Dev's versions after 1 last as long as its database.** They are rows of the app's database,
  so a build or a Rebuild, which loads the database again from the rulebook file, leaves only
  version 1; starting the app again (`./start.sh`) does not load the database, and keeps them.
  To keep a version past that, make it version 1 (Make v1) and commit the rulebook file.

## How the Excel import came to work

Until 2026-11-26 the import never answered for this rulebook. Its workbook holds 31,456
formula cells, and the catalog's `xlsx-to-rulebook` recalculated all of them in Python
before reading the file: 107 seconds and 4.1 GB on a laptop, against the published tool's
half a CPU, 1 GB and 120-second limit. The recalculation also produced nothing; its results
were thrown away by two coding errors, on every workbook of any size. The values were in the
file all along, because Excel and `rulebook-to-xlsx` both save each formula's result next to
it. The tool now reads them (root finding `cr-29-01`), and
`testing/app/app.test.mjs` exports, edits one cell and imports on every run.

## The session this started from

This project began in a chat session that tested whether a rulebook can answer what an
ontology stack answers: open-world conclusions, schema-level reasoning against HermiT with
no data, the Pizza tutorial ontology, and then a first South Park rulebook.
[`FINDINGS.md`](FINDINGS.md) is the digest: each claim, its test, the result, the limits
recorded with it, and which results can be checked from this repo. The transcript itself is
[`conversation.txt`](conversation.txt); it reverses several of its own early positions, so
read the digest first.

The session's scripts were not kept, so [`session-tests/`](session-tests/README.md) tests the
same claims again (2026-12-01): 65 of 65 open-world answers, 169 of 169 and 25 of 25
schema-level questions, and 253 of 253 Pizza classifications agree with HermiT, computed by
`compile-rulebook` and by the generated TypeScript. `python3 session-tests/run_all.py` runs
them.

## Building notes

`rulespeak/rulespeak.html` holds all 16 languages and is 13 MB, so it is generated by the
build and not committed; the per-language Markdown files (`rulespeak/rulespeak.<lang>.md`)
are.

The build's last step (`init-db`) fails on most builds: the CLI regenerates
`postgres-bootstrap/reset-rulebook-db.sh` without its executable bit (cr-20-02). The step
is last so every generator still runs; `erb_project.py --reset-db` loads the database
with `bash`.

`./start.sh` keeps the server in the foreground. On a machine with Postgres.app, a
detached server is refused by its client check, and the Postgres engine then reports
itself unavailable (the other engines keep working).

---

## Local transpiler bus (`127.0.0.1:4242`)

> **All 13 local transpilers are hosted by the effortless CLI itself.** Start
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
> `rulebook-to-airtable`, `airtable-to-rulebook`) belong to the commercial
> catalog as `effortless/effortless/<tool>`; the prefix is the only thing
> keeping a repo-local route from shadowing one.
> `orchestration/local_tool_shim.py` refuses to run if any tool is missing it.
