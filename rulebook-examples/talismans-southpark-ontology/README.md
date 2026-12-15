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

**It is also a town designer.** Signed in on the published site (Effortless Town Designer), anybody designs towns of
their own: each design is a street of saved houses, and a house opens in their own town designer, the same app as
below with its stops, engines and editors (see [SAAS-PLAN.md](SAAS-PLAN.md)).

## Watch: one town, four ways

[![Watch: Talisman's South Park Ontology, one town four ways](assets/one-town-four-ways-player.png)](https://www.youtube.com/watch?v=mZ0x1KnJWsY)

▶ [**Play: Talisman's Southpark Ontology**](https://www.youtube.com/watch?v=mZ0x1KnJWsY)

A 33-minute walk through this project. It builds an ontology from an empty graph in Talisman's
explainer, one fact and one rule at a time. Then it shows where those facts and rules are written
down, changes the town from every tab, a general purpose rulebook editor and an Excel
workbook, and follows one change back through every tab. (It was filmed before the OWL file, the
HermiT check and the ancestor rules below existed.) If you work with ontologies,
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

## The line of stops: one model, ten forms

The app opens on a line of ten stops, each a form the one rulebook is shown in: 1 South Park (the street), 2 Graph (her
page), 3 OWL and SHACL, 4 LinkML, 5 Ontology editor, 6 Concept editor, 7 Postgres database, 8 Rulebook editor,
9 Excel, 10 Docs, and back to South Park. Every stop is the same page: the stop's own editor on the left and, on the
right of every stop, the town's graph, so each editor shows itself to be one more view of exactly that graph. A
change made on either side is on the other. The stops are rows of the rulebook's `Stops` table.
The first stop, **South Park**, is South Park Street: a purely client-side page that arranges the town's day from its facts. Spouses
live together, with their children who go to school; grandparents, children with no parent in town and children who are not
in a school each have a house of their own. Children walk to their school and back every day, unless it is a big school (the
model says so, from the number of students): then a bus takes them all. Add a spouse, a parent or a place at a school and the
street rearranges itself. The street is two rows with a U of street round the right side (houses on top, schools and buildings below, zebra crossings at the sides of the buildings); the bus keeps to the street, turns at the corners and round the ends, and backs into its place in front of the school; at school the children stand at the front, go in through the door and show at the windows on their way to the playground; the day has three speeds and the button says the one it is at (> is 2x, >> is 4x, >>> is 10x). People have bodies: at home they are small versions of themselves inside their house, and they come out of the front door growing a body, and walk. The day runs at its own pace, and a press of the clock makes it 2x, 4x or 10x (the speed is the town's: saved with a version, like what the street draws and its note); you can drag anybody onto a school or any other building, which makes them attend it in the town at once (and works out again which schools are big and which are empty); a child at a big school wears a little bus on their picture; a grandparent lives alone (a child who is a parent lives with their own family); one parent walks with the children who do not ride a bus, there, home, back at the bell and home with them; drag a spouse out of a house and they get a house of their own (the street keeps that in the browser), with the children at one house or the other by chance, and drag them onto their spouse's house to live together again; every thing that is not a person is a building on the street (a place somebody attends is a plain building until something says it is a school), and a school has a playground beside it (a big school is a bigger building, two floors and wider, with a parking lot in front of the playground where its bus waits whenever it is not carrying children); a school that is big wears a neon BIG sign in the middle of the building, which flickers (1.5 seconds of quick on and off, not a blink) when the school becomes or stops being big. Docs is the model's documentation in all 16 languages, with a language picker.
The **Discuss** button at the right end of the line is a conversation, in a small panel under it that goes as soon as anything else is clicked: say in words what should change (a person, a fact, a rule switched on, a
setting, a kind of fact schools should have) and a language model changes the model with the same operations the pages use,
while the town editor beside it shows the change (the conversation is kept for the browser tab). It needs `ANTHROPIC_API_KEY` in the environment `./start.sh` runs in. A card
in the town editor can also add a property (text, number or a link) for people or for schools, and every card then shows it.

The line of ten stops is built. What is being built now is a town per signed-in person ([SAAS-PLAN.md](SAAS-PLAN.md) is the
design and says what is done). Today the
line, the shared page and the graph beside every stop are there; on the OWL stop the Turtle is edited on the page
(Apply the text) and the SHACL is only read; on the LinkML stop the data is edited on the page beside its schema;
the Excel stop sends its file out and takes it back with the buttons under it; the other stops show the page the app already had for that form.

The app described in the rest of this file, the four tabs with her page and the town as two sides of one coin, is
the previous app. It is still here, on the same town, one click from More in the header, which shows the two apps side by side on every page of both. The line of stops is
under `/v2/` and the previous app under `/v1/` (its pages also keep the addresses they always had, such as
`/index.html` for her page); the bare address goes to `/v2/`.

## Two sides of one coin, and the forms down the line

Talisman's explainer and the town are two sides of one coin: the same town, seen from either side. **Flip**
in the header turns one over to the other. After them, down the line, are the same facts in the forms an
ontologist works in, ending at the OWL and SHACL the build writes.

- **Talisman's explainer.** Her page as she built it: the facts, the five rules, the conclusions,
  computed from the ontology rulebook. Hover a dotted value for the rule behind it. Three rules this
  rebuild added (Subproperty, Transitive, Subclass) are listed under hers, marked as ours and switched off.
- **The town: a rulebook.** The other side of the coin: the same facts said only as what the town is
  ([talismans-southpark-sdlaf/](talismans-southpark-sdlaf/README.md)): people, parenthoods,
  marriages, friendships and enrollments, with each rule a formula and a profile of
  everything that follows about each person.

Down the line:

1. **The concept form.** The same ontology as ordinary tables: a table per class, a table or a
   column per property.
2. **The ontology form.** Every table of the ontology rulebook: things, properties, statements.
3. **OWL and SHACL** (`/owl.html`). The town as `rulebook-to-ontology` writes it from the live rows: each
   property with its axioms, what a reasoner concludes in the open world (OWL 2 RL), what the SHACL checks find
   in the closed world, the town's world cases asked of both, and the two files themselves.

Change a fact on any tab and the others show it; a tab that has not shown the change yet
carries a dot. **Graph** in the header keeps her graph open beside the other tabs and draws it
again after every change. Her ontology and the model are two
rulebooks; what goes between them is the fact pattern (who there is, what is stated, which
rules are on), and a test walks both through hundreds of states to hold them to the same
conclusions (`node --test testing/app/two-rulebooks.test.mjs`).

## For ontologists

This is a small ontology (six individuals, three classes, fifteen properties) held as data in one rulebook. Every
conclusion is computed by formulas over those rows, and the ontology itself is also written as OWL 2 by a tool, so
that a reasoner you already trust can be asked the same questions. It is offered for review: this section says how it
maps to OWL and RDF, how it reasons, how that was checked against HermiT, and where it stops.

### The ontology as OWL: a file you can open

[`ontology/effortless-rulebook.ttl`](ontology/effortless-rulebook.ttl) is the ontology in Turtle: a TBox and an ABox, written
from the rulebook's rows by [`orchestration/ontology_owl.py`](../../orchestration/ontology_owl.py) (the build step
`ontologytoowl`, the local tool `oss-ontology-rulebook-to-owl`). The same file answers at the ontology's namespace,
<https://effortlessapi.github.io/effortless-rulebooks/ns/southpark>, and the running app writes it from the rows as
they are at that moment (More, **Download the ontology as OWL**). It is OWL 2 DL and opens in Protégé.

| In the file | Is, in [`effortless-rulebook.json`](effortless-rulebook/effortless-rulebook.json) |
|---|---|
| `owl:NamedIndividual` | A row of `Things` with `Kind` `individual` (Randy, Stan, South Park Elementary) |
| `owl:Class` | A row of `Things` with `Kind` `class` (Person, School, Student). Membership is a statement whose property is `isA`, written `rdf:type` |
| `owl:ObjectProperty`, `owl:DatatypeProperty` | A row of `Properties` (`PropertyKind`; a datatype property's `rdfs:range` is its `Datatype`, `xsd:integer` or `xsd:string`) |
| A triple | A row of `Statements` that is in effect: `Subject`, `Property`, and `ObjectThing` or `ObjectValue` |
| `owl:inverseOf` | A `PropertyAxioms` row of kind `inverse`, one each way (`isParentOf` and `isChildOf`) |
| `owl:SymmetricProperty` | `Properties.IsSymmetric` (`isSpouseOf`, `isFriendOf`) |
| `owl:TransitiveProperty` | `Properties.IsTransitive` (`isAncestorOf`) |
| `rdfs:subPropertyOf` | A `PropertyAxioms` row of kind `subproperty` (`isParentOf` is a subproperty of `isAncestorOf`) |
| `owl:propertyChainAxiom` | A `PropertyAxioms` row of kind `chain`: `isGrandparentOf` is `isParentOf` then `isParentOf` |
| `rdfs:domain`, `rdfs:range` | `Properties.DomainClass` and `RangeClass` (`attends` goes from Student to School) |
| `owl:propertyDisjointWith` | A `PropertyAxioms` row of kind `disjoint` (`isParentOf` and `isSpouseOf`) |
| A term's IRI | Her IRI when her own model defines the term, else this ontology's namespace plus the row's id (next heading) |
| A link to another vocabulary | A row of `VocabularyLinks` (`isSpouseOf rdfs:subPropertyOf schema:spouse`) |

**Her terms keep her IRIs.** Her page offers a small Turtle model of its own (Person, School, `hasRole`,
`hasGradeLevel`, `attends`, Stan and his school). Those seven terms are written here under her namespace, so every
triple of her file is a triple of this one: a test downloads her page and checks that
([`scripts/tests/test_ontology_owl.py`](../../scripts/tests/test_ontology_owl.py)). Everything this rebuild had to
name itself (the family properties, the other individuals) is in a namespace of its own, never coined in hers.

**Links to wider vocabularies are rows**, each read against the outside term's own definition: Person is a subclass
of `schema:Person` and `foaf:Person`, School of `schema:School`; `isParentOf` is a subproperty of `schema:children`,
`isChildOf` of `schema:parent`, `isSpouseOf` of `schema:spouse` and `rel:spouseOf`, `isFriendOf` of `foaf:knows` and
`rel:friendOf`, `hasAge` of `foaf:age`. RELATIONSHIP's family terms (`parentOf`, `childOf`, `grandparentOf`,
`ancestorOf`) are left out on purpose: the vocabulary words them from opposite sides (`ancestorOf`: "A person who is a
descendant of this person"; `parentOf`: "A person who has given birth to or nurtured and raised this person"), so
whichever way one is read, another of them points the other way, and a link to a term whose own source cannot settle
its direction is not safe. Its `spouseOf` and `friendOf` are symmetric, so direction does not matter for them. No rule here
concludes a fact in an outside vocabulary; a reasoner reading the file does (`Randy schema:spouse Sharon`).

**And it reads OWL.** More, **Import OWL** (the tool `oss-owl-to-ontology-rulebook`) takes a Turtle file in: its
classes, properties, axioms, individuals and facts become the ontology's rows, as unsaved changes to review. Whatever
the model cannot hold refuses the whole file, one line per axiom (a restriction, a class expression, `owl:sameAs`, a
chain of three), so an import never says more than it did. A file this project wrote comes back as no change.

### How it reasons

**In your terms this is materialisation.** It is forward chaining of the property rules OWL 2 RL writes as
Datalog, over a finite set of candidate facts written out in advance, for a fixed number of rounds, with a check
that the rounds reached the fixpoint. None of that reasoning is new, and a triple store with an RL rule set does
the same and scales far better. What this project shows is narrower: the rules, the candidates, the conclusions and
the explanation of each conclusion are rows and formulas of one rulebook, compiled to several engines that agree,
held to an independent reasoner, and editable from a page, a spreadsheet or an OWL file.

No reasoner decides what follows. Every fact a rule could conclude about the individuals in `Things` is already a row
of `Statements` (a *candidate*), and every way a rule could conclude it is a row of `Firings`: one row per rule
application, with its one or two premises. [`app/lib/candidates.mjs`](app/lib/candidates.mjs) is the one place those
rows come from. Whether a candidate holds is a formula over them.

**Every rule is applied to everything known, in rounds**, the way her page's own reasoner loops until nothing is new.
A rulebook's fields form a DAG, so the loop is unrolled: `HoldsAfterRound1` is the stated facts plus whatever one rule
application concludes from them, `HoldsAfterRound2` reads round 1, and so on to round 3. There is no order among the
kinds of rule: an inverse of a symmetric property, a chain over a chained property and a subproperty of a subproperty
all work, because each round applies all of them.

**Then the rulebook proves it missed nothing.** `Firings.PendingUnit` is 1 for a rule application whose premises hold
and whose conclusion does not, and `Graphs.IsComplete` is true when there is none. At that point the facts that hold
are closed under every rule that is switched on: they are the least fixpoint, which for these axioms is the set of
class and property assertions about named individuals that OWL entails, with the one exception set out below (no
conclusion links a thing to itself). When three rounds are not enough the page says how many
facts are still to come; it never shows a list as finished that is not. (`python3 tools/set-rounds.py 8` writes more
rounds. A two-premise rule doubles its reach each round, so a transitive property reaches 4 links by round 3. Three
since 2026-12-08: her five rules never conclude anything after the second.)

The formulas are compiled three ways, and the app can switch between them: Postgres views, a generated TypeScript
library, and generated OWL with SHACL rules. **That third engine is not the file above.** It encodes the rulebook's
own tables as classes (`Things`, `Statements`, `Firings`...) and its formulas as SHACL-AF SPARQL rules: an execution
substrate for the rulebook, where `isParentOf` is a row. The file above is the ontology itself, where `isParentOf` is
an `owl:ObjectProperty`. Compare checks every computed value on all three engines for the current facts
(56,426 of them, and 7,511 for the model on tab 4).

Every conclusion explains itself: hover a dotted value and the explainer shows the rule, then the values it came
from, down to the facts somebody stated.

### Checked against HermiT

Three engines agreeing shows that three compilers are faithful to one set of formulas. It does not show the formulas
are right. For that, the exported OWL (with the axioms of the rules that are switched on) goes to HermiT, which knows
nothing of this project, and what it entails is held against what the rulebook concluded, fact for fact.

- **In the app**: **Ask HermiT**, beside Compare, does it for the town as it stands and says how many facts both hold.
- **In the tests**: [`testing/app/owl-reasoner.test.mjs`](testing/app/owl-reasoner.test.mjs) walks random towns: facts
  stated and switched, all seven rules on and off, and axioms the seed does not have (a property made symmetric or
  transitive, an inverse, a subproperty, a chain), added the way the ontology form adds a row. On 2026-12-01 it compared 128 towns (86 on TypeScript, 30 on
  Postgres, 12 on the OWL engine). In 124 of them HermiT and the rulebook held exactly the same facts. In the other 4
  HermiT had concluded links from a thing to itself; with those links stated in the rulebook the two agreed fact for
  fact in all 4 (in one of them the rulebook had also said its six rounds were not enough, and what HermiT held beyond
  it was exactly what the rulebook had named as still to come). 2,060 facts were held by both, and none by one alone.
  Three cases a random walk may never reach are made on purpose: a contradiction (both find it, and only when the
  rule that makes it is on), a symmetric and transitive property, and a wiring outside OWL 2 DL.

HermiT runs through ROBOT in Docker ([`orchestration/owl_reasoner.py`](../../orchestration/owl_reasoner.py)); it is
the answer key and never an engine: nothing it says goes into the rulebook.

**Competency questions.** HermiT agreeing with the rulebook shows the rules are compiled faithfully, not that they
mean what the town means. So the rulebook also carries the questions an ontologist would ask (its `CompetencyQuestions`
table), written from what Talisman's explainer teaches, not from the axioms: is Stan a child of Randy, is Kyle Stan's
friend, is South Park Elementary a school, is Randy Stan's spouse (no: he is his parent, and her disjoint rule
says no one is both), is Sharon Stan's parent (not known: nothing says so either way). Each says the answer it expects
(holds, does not hold, not known) and the rules it is asked with. `POST /api/owl/ask` (and `python3
orchestration/owl_reasoner.py ask <ontology.json>`) answers each three ways:

- **HermiT**: entailed is holds; the fact added makes the ontology inconsistent is does not hold; neither is not known.
- **The engine**: the rulebook is open world, so it answers holds or not known, never "does not hold". A question that
  does not hold is graded as "the engine does not hold it".
- **SHACL's closed world**, over the facts as stated and after OWL 2 RL's rules: present or absent. This is reported,
  not graded: the closed world has no "not known", and South Park Elementary is absent as a school until the range
  rule has run, which is the point of asking it.

[`testing/app/owl-reasoner.test.mjs`](testing/app/owl-reasoner.test.mjs) asks them of the tests' own town, which has eight: version 1's six, and two
about Marvin, Stan's grandfather, who is not in version 1's town. With her five rules on, all eight agree on each engine.

**Her model, exactly.** The town model writes, beside its own ontology, the Turtle her page offers and nothing else
(`talismans-southpark-sdlaf/ontology/talismans-southpark-sdlaf-rulebook.explainer.ttl`, from `rulebook-to-ontology -p
profile=exact-source` and its `Vocabularies` row, which says her file has no header, no labels and no individual
declarations). It is graph-identical to hers, and
[`testing/ontology/test_town_is_her_ontology.py`](testing/ontology/test_town_is_her_ontology.py) downloads her page each
time to hold it so.

### Where it differs from OWL, exactly

- **No rule concludes that a thing is linked to itself.** Her page's reasoner refuses such a conclusion, and this
  rebuild keeps her rule. OWL does not: make `isFriendOf` transitive as well as symmetric and HermiT concludes that
  Stan is a friend of Stan, and may conclude further facts from that. This is the only difference the tests found,
  and they show it is the only one: when HermiT concludes self links, the test states those same links in the
  rulebook (a stated self link is read by the rules here too), asks again, and the two then agree exactly. Ask HermiT
  lists them when there are any.
- **HermiT refuses what OWL 2 DL forbids, and the rulebook does not.** A disjoint pair on a property that is
  transitive or chained, or chains that feed each other in a circle, are outside OWL 2 DL and HermiT will not reason
  over them. The rulebook has no such restriction and concludes anyway; there is then no answer to hold it against,
  and Ask HermiT says so in HermiT's words.
- **One current value is the page's policy, not an axiom.** `Properties.HasOneCurrentValue` (grade level, role) keeps
  the value switched on most recently in effect and the earlier ones as a record. It is not `owl:FunctionalProperty`:
  the file states the one value in effect and no constraint, as her own Turtle file says of itself.
- **Only named individuals.** No rule creates an individual: there are no existentials here, so every conclusion is
  about something already in `Things`. (The same repository reasons over existentials and case analysis at the schema
  level, against HermiT, in [`session-tests/`](session-tests/README.md); those are other rulebooks, not this page's.)

### Open world

As her page says, removing a statement does not make its opposite true. A fact about the town is TRUE (stated, or
concluded by a rule that is switched on) or not known (blank), never FALSE. Rules fire only on facts known to hold, and
no rule concludes anything from a fact being absent. Domain and range infer, RDFS style; they do not validate. Stating
that Kyle attends something never checks that it is a school: with the Domain and range rule on, it concludes that it
is one (and the concept form lists it in School with `IsAsserted` false). Every individual is a row with its own
`ThingId` and nothing merges two of them (there is no `owl:sameAs`).
[`testing/app/open-world.test.mjs`](testing/app/open-world.test.mjs) holds this on every engine.

### What this rebuild added to her ontology

Her page has five rules and ten properties, and says of itself that it does not perform full OWL reasoning. Three
things were added, each marked as an addition wherever it shows, and each switched off until a reader turns it on:

- **Subproperty** (`rdfs:subPropertyOf`), **Transitive** (`owl:TransitiveProperty`) and **Subclass**
  (`rdfs:subClassOf`: a class's broader class is `Things.SubClassOf`, and a member of the class is concluded to be a
  member of the broader one), as three more rule switches. Tab 1 lists them under her five, tagged as ours; with them
  off the page is hers, screen for screen, but for the one swap below. Student is a kind of Person, so with Subclass
  on, whoever the Domain and range rule makes a Student is a Person too.
- **Student, where her Domain and range rule says Person.** Her rule concludes that whoever attends a school, or has a
  grade level or a role, is a Person; here it concludes Student, a class of this rebuild's own beside Person and School,
  and Person is only ever stated (owner, 2026-12-04: it tells the story better). Tab 1's footer says so, and the tests
  that run her live page make the same swap in her script and her Turtle model before comparing.
- **`isAncestorOf`**, transitive, with `isParentOf` a subproperty of it: a parent is an ancestor, and an ancestor of an
  ancestor is an ancestor, however many parents away. Her grandparent chain is untouched.
- **The links to outside vocabularies** above.

### The same facts in two more shapes

- **The concept form (tab 3)** holds the same individuals and vocabulary as ordinary tables: one table per class, a
  table per property with many values (`Subject` with `Object` or `Value`), and a column per property with one current
  value. What the shape cannot say (labels, symmetric, transitive, the inverse, subproperty, chain and disjoint
  axioms) is rows of `ERBTables` and `ERBFields`. The mapping is
  [`orchestration/ontology_form.py`](../../orchestration/ontology_form.py). It works for any rulebook, both ways, and
  `python3 ../../scripts/tests/test_ontology_form.py` round-trips the whole corpus.
- **The model (tab 4, [`talismans-southpark-sdlaf/`](talismans-southpark-sdlaf/README.md))** makes each relationship a
  thing of its own, the way an n-ary relation is modelled. A `Parenthoods` row has a parent and a child, so "is parent
  of" and "is child of" are one row read from either end, not two statements and an inverse rule. Marriages,
  friendships and enrollments work the same way, a grandparenthood is two parenthoods that meet, and an ancestry is a pair of people that holds when it is stated,
  when a parenthood makes it so, or when two ancestries meet, applied in rounds with the same count of what is left.
  What passes between the model and the ontology is only the fact pattern: who there is, what is stated, which rules
  are on (`FactPatterns`, [`app/lib/sdlaf.mjs`](app/lib/sdlaf.mjs)).
  [`testing/app/two-rulebooks.test.mjs`](testing/app/two-rulebooks.test.mjs) walks both through hundreds of states and
  requires the same facts in effect, conclusions and contradictions.

### What it does not do

- **Property axioms only.** There are no class expressions (intersection, union, complement), no restrictions (some or
  all values, cardinality), no `rdfs:subClassOf` reasoning between this ontology's own classes, and no functional,
  reflexive, irreflexive or asymmetric properties. A new kind of axiom is new fields and formulas in the rulebook,
  then a rebuild; the import refuses each of these by name until then.
- **A chain has exactly two links.**
- **The reach of the rounds is finite**, and said: see "Then the rulebook proves it missed nothing".
- **Every candidate is a row, and code writes the rows.** A formula can say whether a row holds, never that a row
  exists. So [`app/lib/candidates.mjs`](app/lib/candidates.mjs) writes a candidate fact for each property and pair of
  individuals, and a rule application for each way an axiom could conclude one: the grounding is a hundred lines of
  code, the inference is formulas. It reads only the things, properties and axioms and decides nothing about which
  facts hold, and a test holds the committed rows to it.
- **It does not scale, and is not meant to.** Six individuals are 271 candidate facts and 528 rule applications; a
  seventh adds 99 and 289. The count grows with the cube of the cast for each chain and each transitive property.
  The rulebook file is 2 MB because the build bakes every computed value of every candidate into it (the answer key
  the conformance harness grades against); its stored rows are a quarter of that. This is a teaching ontology.
- **One shared state.** Everyone using a running app sees and changes the same rows.

### What we would like your view on

- Whether keeping her reasoner's rule (no conclusion links a thing to itself) is the right call for a rebuild of her
  page, or whether such links should be concluded, as OWL does, and only left out of her panels.
- Whether "TRUE or not known" captures the open world her page teaches, and where you would expect FALSE.
- What tab 4's relationships-as-things gives up compared with properties, for instance when a symmetric property
  becomes one undirected row.
- Which OWL 2 constructs to add next as rule kinds (functional and inverse-functional properties, `rdfs:subClassOf`,
  `owl:sameAs`), and whether a candidate row per conclusion still works for them.
- Whether the links to schema.org, FOAF and RELATIONSHIP are the ones you would have drawn.

Start with the OWL file and the rulebook's `Statements`, `Firings` and `PropertyAxioms` tables (or the plain language
version in [`app/public/rulespeak/`](app/public/rulespeak/)), then the reasoner test, and the tests that hold the rebuild to her page in
[`testing/her-app/`](testing/her-app/).

## What the rulebook tools add

| Tool | What it adds | Where |
|---|---|---|
| Interchangeable engines | The page computed by the **Postgres views**, the **generated TypeScript**, or the **generated OWL and SHACL rules**. Same rows, same page; a switch picks the engine. | "Computed by", in the header |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | "Compare the engines" |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | Every computed value on the page and in the admin |
| Documentation | Every rule in plain language, in 16 languages. | `/rulespeak/documentation.html` |
| Admin | Every table of the rulebook as an editable grid: rules, properties and their wiring, wording, layouts, buttons, the cast, the engines themselves. Edits apply at once on every engine. Save keeps the rows as the next version, in the app's database. | `/admin.html` |
| The concept form | The same ontology as ordinary tables: a table of individuals, a table per class, a table or a column per property, with each property's attributes beside it. Add a person, a class, a relationship or a column there and the page shows it. | `/concepts.html` |
| OWL, both ways | The ontology as the OWL an ontologist opens (Turtle): classes, properties with their axioms, individuals, the facts in effect, and the links to schema.org, FOAF and RELATIONSHIP. **Download the ontology as OWL** writes it from the rows as they are; **Import OWL** takes a Turtle file in as unsaved changes, and refuses by name what the model cannot hold. | More, in the header; [`ontology/`](ontology/effortless-rulebook.ttl); the [namespace](https://effortlessapi.github.io/effortless-rulebooks/ns/southpark) |
| LinkML, both ways | The rulebook as a [LinkML](https://linkml.io) schema: a class per table, an attribute per field, a link as a range, and each lookup, aggregation and formula carried exactly as the rulebook writes it (`erb:formula`), since LinkML has no word for them. **LinkML schema** and **LinkML data** download the two files from the rows as they are (the data is an instance of the schema that LinkML's own validator accepts); **Import LinkML data** reads a data file back as unsaved changes. Each form has its own: the ontology form, the concept form (a class per class of the ontology), and the model. | More, in the header; [`linkml/`](linkml/effortless-rulebook.linkml.yaml); the catalog's `rulebook-to-linkml` and `linkml-to-rulebook` |
| Ask HermiT | The exported OWL, with the axioms of the rules that are switched on, read by the HermiT reasoner; what it entails is held against what the page concludes, fact for fact. | "Ask HermiT", beside Compare |
| Excel | Export the current rows as a workbook with every rule as a live formula (about 30 s). Edit it in Excel and import it again (about 2 s): the edits arrive as unsaved changes. The concept form and the model export and import their own workbooks the same way. | More, in the header |
| Rulebook editor | The platform's generated editor for tables, fields and formulas, in its own container. A second one opens the concept rulebook and a third the model's. More links to the editor of the form the tab acts on and starts it when it is not running, and a Save made there comes back into the app: the rulebook file's as version 1, the concept rulebook's as the next version. | More, in the header |

The tools list itself is the rulebook's `RulebookTools` table, and the engines are its
`Engines` table.

**Both forms of the rulebook have the same tools.** The ontology form (things, properties,
statements) and the concept form (the same facts as tables) each have their own explainer,
documentation in 16 languages, Excel and LinkML export and import, rulebook editor and rulebook file,
and both compare the engines. A tool row says which form it is about (`RulebookTools.Form`):
the header's More lists the tools of the form the tab acts on: its Excel, the ontology as OWL, its LinkML, its
rulebook editor, the explainer, the documentation, the file and the versions. The build makes the concept
rulebook's documentation and explainer from the concept rulebook file, with the same two
generators, into `concept-rulebook/rulespeak/` and `concept-rulebook/explainer/`.

### What is hers, what Effortless added, and what each control does

- **One header on every page** (2026-11-29; one Effortless band since 2026-12-09). On the band: the app's name,
  which engine computes and Compare, Graph (her graph beside the other tabs), and one control for the version and Save
  (with what is unsaved, a name for the version,
  Discard and the versions beside it) and More (the two apps, Start blank, the tab's Excel, rulebook editor,
  documentation, explainer, file and the versions). Its second row is the four tabs, or the line of stops.
  One Save keeps every form's rows as the next version, so a change made on any tab is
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
  is named by a hash of what it says). **Save opens `/versions.html`, where the next version is a row
  of its own and must be named**; saved there, it comes back to the page you were on. Nothing else on
  that page works until the changes are saved or discarded. Ctrl or Command S is Save (a text typed on
  a stop is taken in first). **Undo and Redo** (the two buttons beside the version, Ctrl or Command Z)
  take the last change back and do it again, change by change, back to the last saved version: the
  record is the `RulebookEdits` table of the app's database. `/versions.html` switches to any version, resets to only
  version 1, and takes **just the data or just the rules** of a version (**Take data** keeps today's rules and makes the facts
  a version's; **Take rules** keeps today's facts and makes the rules a version's): the result is unsaved changes, and saving
  names the new combination, which has a hash of its own. A take that would leave a stated fact with no property or person
  to stand on is refused, by name. Which tables are the facts and which the rules are `__meta__` rows (`version-fact-tables`,
  `version-rule-tables`). **Make v1** makes a version the new version 1: the one thing that writes the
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

| Test | What it compares | Result (2026-12-01) |
|---|---|---|
| [`compare-app-with-her-app.mjs`](testing/her-app/compare-app-with-her-app.mjs) | Her whole page script, run against a stub document, and this app's real server receive the same random clicks: fact and rule checkboxes, her seven buttons, Remove, and the Add fact form with the original cast **and names and values the rulebook has never seen** (Kenny, Mr Garrison, grade 6). After every click: the fact list, rule switches, conclusions panel (each card word for word, in order), alerts, the Add next fact button, the record summary, the button note and the form message. Run once per engine. | Postgres 115 of 115 screens, TypeScript 115 of 115, OWL 115 of 115; and 2,032 of 2,032 more on TypeScript, from three other seeds |
| [`compare-with-her-app.mjs`](testing/her-app/compare-with-her-app.mjs) | Her reasoner against the Postgres views, in every combination of her five rule switches for her starting facts, the two facts she suggests trying, and her buttons' fact changes. | 224 of 224 states, in her order too |
| [`testing/app/owl-reasoner.test.mjs`](testing/app/owl-reasoner.test.mjs) | **HermiT against the rulebook.** The live ontology written as OWL and read by HermiT, held against what each engine concluded, over random towns with all seven rules and axioms the seed does not have; and three cases made on purpose: a contradiction, a symmetric and transitive property (self links), and a file outside OWL 2 DL. | 6 of 6; the numbers are under [Checked against HermiT](#checked-against-hermit) |
| [`testing/app/rounds.test.mjs`](testing/app/rounds.test.mjs) | The reasoning beyond what her page wires, on each engine: a rule reading another rule's conclusion (an inverse of what the symmetric rule concluded), an ancestor five parents away, and a wiring that needs seven rounds, which is counted and said. | 9 of 9 |
| [`testing/app/owl.test.mjs`](testing/app/owl.test.mjs) | The ontology as OWL, out of the app and back in: the download is the platform tool's writing of the live rows, a downloaded file imports as no change, an edited one as the matching change to review, and a file the model cannot hold is refused whole. | 5 of 5 |
| [`scripts/tests/test_ontology_owl.py`](../../scripts/tests/test_ontology_owl.py), [`test_owl_reasoner.py`](../../scripts/tests/test_owl_reasoner.py) | The platform's side: each line of the OWL mapping, each refusal, the round trip, her own Turtle model being a subset of the export, and how a rulebook is held to HermiT. | 23 of 23, 10 of 10 |
| [`testing/app/two-rulebooks.test.mjs`](testing/app/two-rulebooks.test.mjs) | The ontology and the model (tab 4), walked through hundreds of states from both sides with all seven rules: the same facts in effect, conclusions, contradictions and counts after every step. | 11 of 11 |
| [`testing/app/app.test.mjs`](testing/app/app.test.mjs) | What her page cannot do, on each engine: a new property wired to the Symmetric rule by adding a row, a new name that finds its portrait, new wording, Save, Discard, and the engines still agreeing afterwards. Also the candidate generator against the rulebook's stored rows, the Excel round trip, and Make v1's refusal to overwrite a file someone else changed. | 15 of 15 |
| [`testing/app/open-world.test.mjs`](testing/app/open-world.test.mjs) | Open world on each engine: a stated fact is TRUE, a fact nothing states or concludes is blank (not known, never FALSE), a rule's conclusion is TRUE, and switching a fact off leaves it not known. | 4 of 4 |
| [`testing/app/concepts.test.mjs`](testing/app/concepts.test.mjs) | The concept form on each engine: a view of the same rows, and every kind of edit made there (a person, a class, a relationship, a column, symmetric, transitive, a subproperty) showing on her page; through Excel and through its file. | 8 of 8 |
| [`testing/app/explainer-page.test.mjs`](testing/app/explainer-page.test.mjs), [`explainer-opens.test.mjs`](testing/app/explainer-opens.test.mjs), [`admin-page.test.mjs`](testing/app/admin-page.test.mjs), [`town-page.test.mjs`](testing/app/town-page.test.mjs) | The four tabs themselves in headless Chrome (`testing/app/browser.mjs`, the DevTools pipe, no package): her five rules and the two added ones apart, Ask HermiT, the one header, a change made on one tab showing on the others, and what the explainer opens behind a conclusion. | 3 of 3, 2 of 2, 10 of 10, 4 of 4 |
| [`testing/app/editors.test.mjs`](testing/app/editors.test.mjs) | The rulebook editors from the app's side: an editor is started from its link (and one that does not start says why), and a file an editor saved is taken in (the rulebook file as version 1, the concept rulebook as the next version) without the app writing a file, and never over something it would lose. | 8 of 8 |
| [`testing/app/versions.test.mjs`](testing/app/versions.test.mjs) | The versions: Save writes none of the three files and keeps the version in the app's database; Switch and Reset work from there; a database loaded again has only version 1; Make v1 writes the three files as the new version 1. | 8 of 8 |
| [`testing/app/readme.test.mjs`](testing/app/readme.test.mjs) | This README against the rulebook: every count it states that the rulebook can answer, and every file it links to. | 8 of 8 |
| [`scripts/tests/test_live_substrates.py`](../../scripts/tests/test_live_substrates.py) | The platform tool: TypeScript and OWL follow a change to the live rows, agree on every computed value, and a wrong value is named. | 8 of 8 |

```bash
node testing/her-app/compare-app-with-her-app.mjs --engine=all --walks=3 --steps=40
node testing/her-app/compare-with-her-app.mjs          # stop the app first: it writes the project's own database
node --test --test-concurrency=1 testing/app/          # every app test, one file at a time (about 25 minutes)
node --test testing/app/owl-reasoner.test.mjs          # HermiT against the rulebook (needs Docker and obolibrary/robot)
python3 ../../scripts/tests/test_ontology_owl.py && python3 ../../scripts/tests/test_owl_reasoner.py
python3 ../../scripts/tests/test_live_substrates.py
```

The app tests run their own server on their own database
(`erb_talismans_southpark_ontology_test`, created on first use), so they never disturb a
running app, and they save only into temporary copies of the rulebook.

## Conformance

**What these scores say, and what they do not.** Every engine here is generated from the same formulas, so their
agreeing shows that the generators are faithful to the formulas. It does not show that the formulas are right. Two
other checks do that, each against something that was not made from this rulebook: her own page
([Does it behave like her page?](#does-it-behave-like-her-page)) and the HermiT reasoner
([Checked against HermiT](#checked-against-hermit)).

Two levels, one rule for when two values are equal (`test-orchestrator.compare_values`):

- **Live, in the app.** "Compare the engines" computes every table on every available
  engine from the rows as they are at that moment and lists any value that differs. It
  found two real disagreements while this project was built, both recorded as findings
  against the OWL generator in the root rulebook (`cr-27-04`: a sum with a blank operand and
  a lookup through an empty link come out blank in the generated OWL rules; the formulas
  here were rewritten to avoid both).
- **The repo's harness.** `python3 ../../scripts/run-conformance.py talismans-southpark-ontology --reset-db --skip-build`
  grades each built substrate against the answer keys baked into the rulebook. For the OWL substrate it also asks
  HermiT (through ROBOT, in Docker) whether the generated file is OWL 2 DL and consistent. That file is the
  substrate's encoding of the rulebook's tables, with no South Park axiom in it, so the verdict says the encoding is
  sound OWL and nothing about the town; the town's own OWL is [`ontology/`](ontology/effortless-rulebook.ttl).

| Run `run-talismans-southpark-ontology-20261201-212410` | Graded values | Score |
|---|---|---|
| effortless-postgres | 56,426 | 100% |
| effortless-typescript | 56,426 | 100% |
| effortless-python | 56,426 | 100% |
| effortless-xlsx | 56,426 | 100% |
| effortless-owl | 56,426 | 100%; HermiT on the substrate's file: OWL 2 DL, consistent, no unsatisfiable class |

A run in which an engine does not pass now fails, and is recorded as what it was. The attempt before this one is
why: its TypeScript step failed to regenerate, it was graded at 38,340 of 56,426, and the record said success at 100%
with the counts of a run five days earlier. That was a defect of the repo's harness, not of this project (root
findings `cr-23-04` and `cr-23-05`; `scripts/tests/test_conformance_records_this_run.py`).

The run of 2026-11-26 before the first green one scored every value but HermiT found the generated
file inconsistent: the OWL generator had declared the property-to-property links on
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
| A table with `Thing` and `IsAsserted` (`Person`, `School`, `Student`) | A class; each row is a member, asserted by a fact or implied by a property's domain or range |
| A table with `Subject` and `Object` (`isParentOf`, `attends`) | An object property with many values; each row is a fact in effect |
| A table with `Subject` and `Value` (`hasAge`) | A datatype property with many values |
| A column of a class's table (`Student.hasGradeLevel`) | A property with one current value, whose domain is that class |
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
and concludes by its rules), an attribute the model has no field for, a table that is
neither a class nor a property, a fact about a thing that is not in `Things`. A new KIND of
axiom (functional, say) is a new rule: fields and formulas in the rulebook, then a
rebuild.

### Candidate rows

A formula decides whether a fact holds, but only for a fact that is a row. So every fact a
rule could conclude over the cast is a row of `Statements`, every way a rule could conclude
it is a row of `Firings`, and every pair the disjoint rule watches is a row of
`DisjointChecks`. [`app/lib/candidates.mjs`](app/lib/candidates.mjs) is the one place those
rows come from: the rulebook's own candidates are exactly what it produces for the seed
cast (a test checks this), and the app calls it when a thing, a literal value, a property
or an axiom is added or removed (after an edit to the file itself, `node tools/sync-candidates.mjs`
does). A seventh name adds 99 candidate facts and 289 ways to conclude them; the count grows with
the cube of the cast, once for the property chain and once for each transitive property.

## How the model works

| Table | Rows | What it holds |
|---|---|---|
| `Graphs` | 1 | Wording variables and totals, and the next numbers a write needs |
| `Rules` | 8 | Inverse, Symmetric, Property chain, Domain and range, Disjoint, and the three this rebuild added (`IsAddition`): Subproperty, Transitive, Subclass; `IsEnabled` is the checkbox |
| `FiringKinds` | 9 | How each rule names itself on a conclusion card |
| `Things` | 9 | The individuals and classes; a new name becomes a row here |
| `Portraits`, `PortraitAliases` | 14, 32 | Her Fandom portraits and the names each answers to |
| `Properties`, `PropertyAxioms` | 15, 5 | Her ten properties, `isAncestorOf`, and four of this rebuild's for the street (`hasFavoriteColor`: the color the outside of a person's picture is drawn in; `hasAddress`: a physical mailing address, which adds a house with it to the street for whoever says it; `isJuggler`: true for the one who puts on a clown hat and juggles beside the park each afternoon; `isSiblingOf`: siblings who live in one house fight each night), each in the town's ontology or not (`IsDefined`: taken out, its facts are kept and none is in effect), and the axioms between them (inverse, subproperty, chain, disjoint) that the rules read |
| `Vocabularies`, `VocabularyLinks` | 4, 17 | The outside vocabularies, and which term IS or is linked to which of theirs |
| `Statements` | 271 | Every fact the page can state or conclude about the cast; `IsStated` is the checkbox |
| `Firings` | 528 | Every way a rule could conclude a fact, and the round it fires in; the first one in her reasoner's order is the card shown |
| `DisjointChecks` | 30 | Every pair the disjoint rule watches |
| `Scenarios`, `ScenarioFactChanges`, `ScenarioRuleSettings`, `ScenarioPicks`, `ScenarioDepartures` | 11, 6, 24, 14, 1 | Her seven buttons, the header's Start blank, and the town's three templates in the Town pop-up: the full town (everything on), the basic town (her family) and the empty town (nobody, nothing on). A template has a `PicksDefault` (what a relationship, rule or defined class with no row is) and lists in `ScenarioPicks` only what differs from it, so a relationship added later is in the full town and out of the others with no template edited |
| `NodeLayouts`, `LayoutSlots` | 28, 8 | Where the graph draws each node |
| `PageTexts` | about 500 | Every string on the page and in the admin |
| `Engines`, `RulebookTools` | 3, 28 | The engine switcher and each form's tools |
| `RulebookEdits` | 0 | The record of the edits since the rows were last a saved version, kept in the app's database so Undo and Redo go change by change (like `RulebookVersions`, no part of the town) |
| `Stops` | 10 | The line of stops the app opens on: each form the rulebook is shown in, the page its left side shows and the file it has |

The seed data (version 1) is a town of six: 20 facts stated, with the Inverse, Symmetric and Domain and range rules on. A
value the page keeps one of per person (grade, role) is current when it was switched on
most recently, so switching grade 5 on puts grade 4 out of effect without deleting it.

**Open world, as her page says it** ("Removing a statement alone does not say that its
opposite is true"). A fact about the cast is TRUE when it is stated or an enabled rule
concludes it, and otherwise *not known*: `Statements.Holds`, each round's `HoldsAfterRound1`
to `5` and `IsConclusion` are `IF(..., TRUE())`, TRUE or blank, never FALSE.
Switching a fact off, or Stan leaving school, leaves it not known rather than false, and a
candidate nothing concludes (Kyle is parent of Sharon) is not known either. The admin
shows such a value blank. A rule fires only from facts that are known: counts, cards and
alarms read a blank as FALSE in a predicate (the project's `erbBlankLogic=coerce`), so the
page behaves as hers does. What stays TRUE or FALSE is about this record, not about South
Park: whether a fact is listed, stated or in effect, a rule switched on, a contradiction
found. [`testing/app/open-world.test.mjs`](testing/app/open-world.test.mjs) holds it on
every engine.

Every rule is applied to everything known, three times over, the way her reasoner loops, and
`Graphs.IsComplete` counts what a fourth round would add (see [How it reasons](#how-it-reasons)).
The conclusions are ordered the way her reasoner finds them: a conclusion whose premises are all
stated facts first, then those that needed a concluded fact (`Firings.Round`, `OrderKey`). Her five
rules never conclude anything after the second round, so her cards come in her order exactly.
Until 2026-12-01 the rules ran in three fixed strata (inverse and symmetric, then the chain, then
domain and range), and wiring that fed an earlier stratum gave a wrong answer in silence;
[`testing/app/rounds.test.mjs`](testing/app/rounds.test.mjs) holds three such wirings on every engine.

## Differences from her page

- **Her prose and illustrations.** The long explanatory sections of her page, her article,
  and her Person, School and Student illustrations are hers and are not copied. Those three
  nodes use simple icons, and the page links to her article instead.
- **Attribution.** The page says it is a rebuild of her explainer and links to the original.
- **One shared state.** Every visitor to a running server sees and changes the same rows.
- **A link to a class.** Her page lets a class name (Person) be typed as an ordinary name.
  Here that fact is stored and shown (and written to the OWL file, where a class used as an
  individual is a pun), but no rule concludes anything from it; her page and HermiT do.
- **Student, not Person, from the Domain and range rule.** Her rule concludes Person; this one concludes Student, a
  kind of Person, and Person is stated (see [What this rebuild added](#what-this-rebuild-added-to-her-ontology)).
- **Three more rules, one more property, and links to other vocabularies**, each marked as an
  addition and switched off until a reader turns it on (see
  [What this rebuild added](#what-this-rebuild-added-to-her-ontology)).
- **Her Turtle file.** Her page offers a small model of its classes, role and grade as Turtle.
  Here the whole ontology is the download, and her file's triples are among its own.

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
them. Read them for what they are: the schemas are small (13 and 5 classes), a script writes the
candidate rows and the formulas decide which hold, and the test with disjunction lists every
combination of classes a thing could belong to, which doubles with each class. That folder's
README says so under Limits.

## Building notes

`app/public/rulespeak/documentation.html` holds all 16 languages and is 28 MB, so it is generated by
the build and not committed; the per-language Markdown files (`documentation.<lang>.md`, beside it)
are. The step writes inside the app's folder so that a published site makes the page when it is
published: from the project root the page was missing there. The step is still named
`rulebooktorulespeak` and calls `rulebook-to-documentation` itself, the tool `rulebook-to-rulespeak`
forwards to (the forwarder could not hand back all 16 languages until 2026-12-01, root finding `cr-29-03`).

The build's last step (`init-db`) loads the database: `scripts/reset-project-db.py` drops
`erb_talismans_southpark_ontology`, creates it again and runs the generated reset script with
`bash`. `erb_project.py --reset-db` does the same by hand.

**What needs the network, and what does not.** `effortless build` calls the hosted Effortless
catalog tools (`compile-rulebook`, `rulebook-to-postgres`, `rulebook-to-typescript` and the rest);
those are not in this repository. What they generate is committed (the SQL, the TypeScript, Python
and OWL substrates, the workbook, the explainer), so the app runs from a clone with Node, Python
and Postgres and no build. The mapping between the two forms, the OWL writer and reader, and the
comparison with HermiT are plain Python in this repository ([`orchestration/`](../../orchestration/)).
Of the tests, the Excel round trip calls hosted tools, the HermiT check needs Docker and the
`obolibrary/robot` image, and the comparison with her page downloads her page.

`./start.sh` keeps the server in the foreground. On a machine with Postgres.app, a
detached server is refused by its client check, and the Postgres engine then reports
itself unavailable (the other engines keep working).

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
> `rulebook-to-airtable`, `airtable-to-rulebook`) belong to the commercial
> catalog as `effortless/effortless/<tool>`; the prefix is the only thing
> keeping a repo-local route from shadowing one.
> `orchestration/local_tool_shim.py` refuses to run if any tool is missing it.
