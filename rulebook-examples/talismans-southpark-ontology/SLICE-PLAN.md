# The South Park app: the legacy app, and the change to One Model, Ten Forms

Two parts of work on one app, from 2026-12-08 (owner). Read this with `CLAUDE.md` here and at the repo root: every rule
there still holds.

- **Part A, the legacy app**: the app exactly as the five-part series "One Town, One Ontology" shows it (her page, the
  coin and Flip, the four tabs, the More menu). It is finished as that app and stays inside the new one as "the
  previous app". Done by the session that made the five-part series.
- **Part B, One Model, Ten Forms**: the same app with a different landing experience (the line of ten stops), and the
  new ten-part video series about it. Done by a new session.

The two run at once, on one repo. The rules for that are under "Working together", and they are not optional.

## Working together

- **Branches are allowed, main stays a straight line.** Work on `main`, or on a short branch of your own. Rebase onto
  `origin/main` when you start, and again before every push; land on `main` as a fast-forward (`git pull --rebase`,
  then `git push origin HEAD:main`). Never a merge commit (root `CLAUDE.md`). Push every stable slice, and at least
  once a day: a branch that sits is work the other part cannot see.
- **One feature or big step is ONE commit on main** (owner, 2026-12-08: "Squash all of your commits before each
  merge, and then rebase it so that main is clean"). Both parts work in the one checkout, and one working tree
  cannot hold two branches, so a part's slice is either never committed until it is whole, or its commits are
  squashed into one before the push. Never rebase, reset or switch branch while the other part's uncommitted work is
  in the tree; say in a message to the other session when you build, and when you are done.
- **Commit only your own files, by name.** Never `git add -A`, never `git stash`, never `git checkout --` a file you
  did not change: the other part's uncommitted work is in the same folder.
- **Shared files** (the two rulebooks, `app/server.js`, `app/lib/*`, `app/public/admin-shared.js`, `start.sh`,
  `effortless.json`): pull right before editing, make one small change, test it, commit and push at once.
- **Who owns what.** Part A: the legacy pages (`app/public/index.html` and `app.js`, `admin.*`, `concepts.*`,
  `sdlaf.*`, `owl.html`, `versions.*`) and their tests, and the five-part series' films. Part B: the new pages (the
  line of stops, the shared stop page, the stop editors), the lap's ten versions, the version halves, and the ten-part
  series. Part B never changes how a legacy page behaves without asking Part A first (a line in this file, or the
  owner); the legacy pages keep their addresses.
- **One build at a time on this machine** (every `effortless build` goes through `:4242`): before a build, check that
  none is running (`pgrep -fl "effortless build"`). **The app on 43210** may be stopped and started by either part
  (`CLAUDE.md`); say so in this file's Progress when a restart may have cut into the other part's test.
- **This file**: each part keeps its own section and its own Progress lines; the shared sections below are edited by
  either, after a pull.

## Part A: the legacy app (the five-part series app)

The app as filmed in "One Town, One Ontology" parts 1 to 5, take 5. Its code is tagged and the tags never move:
`video/one-town-one-ontology/app-parts-1-4` (3134bc0a), `video/one-town-one-ontology/app-part-5` (aefda9b4) and
`video/one-town-four-ways/app` (3f6450b0, the 32-minute film) in this repo; `video/one-town-one-ontology/take-5` in
effortless-videos (the scripts and film directions; `series/26-one-town-five-days/PUBLISHING.md` says how to re-film a
part). The videos are frozen; the owner uploads them.

What Part A does, in order:
1. **Keep it working, and reachable from the new landing.** The four tabs, the coin, Flip and the More menu behave as
   the films show; their pages keep their addresses, so a viewer of the series who opens the app finds what they saw.
   When Part B's landing ships, the previous app is one click from it.
2. **Finish step 1 below** (trim both rulebooks): the rounds, six to three, with the town's own rounds and the tests
   that prove long lines; and one fixed crop for the pictures. Both parts read these rulebooks, so land it in small
   commits.
3. **The legacy fixes already named in this file**: the two downloads both labelled "OWL" get different names (step 5);
   `ontology-to-rulebook` published with the new runtime address (the owner's yes); the unpublished `rulebook-to-xlsx`
   fix checked and published (the owner's yes).
4. **The published site** shows the legacy app as the series does until Part B ships (a stage publish is production:
   the owner's yes each time).

Not Part A's: anything of the line of stops, the versions per stop, the merge on upload, or the ten-part series.

## Part B: One Model, Ten Forms, and the ten-part series

Part B is the design below ("The design, as agreed"), its order of work and open questions, and the ten-part series
plan after it. The slice mechanism further down (steps 2 to 5: the in-model fields, the minimal OWL, the slices of
Excel, LinkML and the file, OWL back in) is Part B's first work. Start by reading the page
https://claude.ai/artifact/FsAiqkvCdci26XRyeMyWYb whole: it has a mock-up of every stop.

### The design, as agreed: One Model, Ten Forms (unified 2026-12-08)

The one statement of what is being built. The page "One Model, Ten Forms"
(https://claude.ai/artifact/FsAiqkvCdci26XRyeMyWYb) shows it stop by stop, with mock-ups, and says the same things;
when the two disagree, fix both. Every decision below is the owner's, 2026-12-07 and 2026-12-08. This rewrite of the
UI starts from this list, and the shared sections of this file (the slice mechanism, what was measured, the detailed
steps) are how its first steps are done.

**The app**
- **The line of ten stops is where the app opens**: 1 South Park (the street made for this town; first since 2026-12-10, it was stop 8), 2 Graph (her page),
  3 OWL and SHACL, 4 LinkML, 5 Ontology editor, 6 Concept editor, 7 Postgres database (today's town tab, shown as tables
  and views), 8 Rulebook editor (the generated editor), 9 Excel, 10 Docs in 16 languages, then back
  to South Park. The stops are rows of the rulebook. Today's four tabs, the coin and Flip stay, as the previous app:
  more ways to edit the same town, reachable, no longer where a visitor lands.
- **Every stop is the same page.** The left-hand column is the stop's own editor. The right-hand column is always the
  town's graph (today's tab 4 graph) with its own behaviour (drag one person onto another, click a link) and controls
  that switch ways of looking at the data on and off: the one element that never changes, so every left side shows
  itself to be one more view of exactly that graph. On stop 1 the left side is her page, and the two graphs mirror
  each other. Each stop has Download and Upload where it has a file, and Next (vN).
- **OWL and LinkML are text edited on the page** ("Apply the text"). **SHACL is shown and only read**: a shape is a
  constraint, not the meaning, and many different rule sets satisfy the same shapes, so there is no deterministic
  SHACL -> rulebook. That is a point the new series makes at its end, not a gap to close. (SHACL Advanced Features
  do have rules, `sh:rule`; the point is about shapes, and the film must say so precisely.) Docs is only read.
- **The screen shows everything; the files hold only what is switched on.** Every fact, class, property, axiom and
  rule has a switch. Nothing is hidden or greyed on screen; a form or a file includes only what is on.
- **Start blank**: every switch off, nothing deleted, unsaved. Done (see Progress).

**Versions**
- **Ten versions exist from the start, one per stop**: the lap (Blank, One fact, Inverse, Stan, Grandparent, School,
  Sharon, Shelly, Both ways, Mother). A stop opens on its own version. Its button, **Next (vN)**, goes to the next
  stop and takes version N whole, so the page is then at vN with nothing unsaved; clicking a stop's chip does the
  same. (Whole is assumed: the owner has not yet said whether Next takes only the rules.)
- **One list of versions.** Picking a version from it asks: its rules, its data, or both (both is today's Make
  current). That is a change, unsaved until Save makes it the next version ("Save changes: v17").
- **A version has two halves, rules and data**, each with a hash beside the whole's. Rules: the tables, fields and
  formulas, plus the classes, properties, axioms and rule switches. Data: the individuals and the facts. The
  rulebook says which rows are which. A version therefore stores its schema, and applying rules whose formulas
  differ is a build.

**How a form comes back.** These are the DEFAULTS of every catalog tool that reads a form back in. Each may be a
parameter of the tool; the app and the films call the tools with their defaults, and the app only decides which
tool to call and when. Nothing of this is built yet.
- **A merge, and the file wins.** What the file names is added or switched on; where the file and the rulebook
  disagree, about a fact or a rule, the file's reading is taken, without asking. What the file does not name stays.
  "The UI resets the rulebook, but if we go out to owl and back, we don't lose all of the facts." The merge is the
  default; "the file is the whole ontology" (today's `from_owl`, and "The design" below) becomes the option.
- **A rule's answer beats a stated value.** A file carries the stated facts alone, or with the conclusions (an option
  of the writer). On the way in, a value a rule works out is never kept as stated.
- **Full URIs.** The rulebook holds the full URI of every term, assigned or imported. An incoming name that matches an
  existing identity is that term; any other name is given a new URI.
- **A new fact makes its own place.** `{ "name": "foo", "description": "this is a foo", "newFieldB": "some value" }`
  into a table of two fields makes it a table of three (a schema change, so a build). Refusing instead may become a
  parameter later.
- **What is not the model stays home**: `ERBFields` / `ERBTables` `Include` is enough for now.
- **A file that comes back unchanged is recognised as its version** ("this is v5, exactly").

**The campaign and the videos**
- The coffee post (on the page) and the new series, ten vertical shorts (one per stop, probably music and captions,
  no narration) and one lap video, are about this line of stops. The campaign's words (espresso, coffee, shot, pour,
  glass, cup, milk, latte, barista, any drink) stay out of the app.
- The five-part series "One Town, One Ontology" is frozen at take 5 and shows the previous app. The code it was filmed
  on is tagged (`video/one-town-one-ontology/*`, see Progress); never move those tags.

**Order of work** (each step tested and live on its own; the detailed steps 1 to 5 further down are how the first
ones are done)
1. Trim both rulebooks and mark the model with `Include` (step 1 below; Part A does it). Partly done: 20 fields removed, `Include` in
   the town, three rounds in both, one fixed crop for every picture.
2. A switch on every item, and what is on computed in the rulebook (step 2); the minimal OWL (step 3, partly done).
3. Coming back as the merge above, for OWL, LinkML and Excel (steps 4 and 5). Start blank is done.
4. The lap as data and as one automated test: the ten versions, and the lap from Start blank back to the graph with
   one change at each stop, on each engine. The films walk the same rows.
5. The header as the line of stops, and the shared stop page with the town's graph on the right; the previous app
   one click away.
6. Next (vN); the one list of versions with rules, data or both; the two halves and their hashes.
7. Docs per version; the rulebook editor showing only what is on (platform work, last).

**Still open (the owner's to answer)**
- Does Next (vN) take version N whole, or only its rules?
- What a file does not name: stays as it was, or stays switched off? (The page and "The design" below say off.)
- A stated fact whose rule is switched off in the receiving rulebook: kept as stated, or dropped?
- Stops 6 and 7: two stops (the database, then the editor on it), as the page has it, or one?

### The ten-part series: One Model, Ten Forms (Part B)

**Later the same day the owner withdrew that plan: after the teaser comes ONE walkthrough with a change in every form
(2026-12-10).** `effortless-videos`, `series/27-one-model-ten-forms/01-a-change-in-every-form`: every stop in order, one
small change at each, each stop finding the change made at the stop before, and the lists at the top right (what is
stated, what follows, what is defined) showing it. Its eleven changes: 1 South Park, Shelly dragged onto the school;
2 Graph, Kyle attends by her form (a big school, the bus); 3 OWL, Sharon is parent of Stan typed; 4 LinkML, Sheila and
Sheila is parent of Kyle (Kyle's house has two); 5 Ontology editor, Property chain ticked; 6 Concept editor, Shelly is
friend of Kyle; 7 Postgres, a big school has at least 4 (no longer big); 8 Rulebook editor, Kyle's age 9; 9 Excel,
a line in the workbook, Marvin attends (four students: big again); 10 Docs, read in other languages; 11 the
discussion, Stan and Shelly are siblings. Walked in that order on a private copy of the app (`d4904a6f`): changes 1 to
7 and 9 hold. **So a row typed into the town's workbook IS taken in now**: `lap.test.mjs` still lists that under what a
stop cannot do, and that entry is to become a real step. Not walked: 8 (the generated editor's Save taken in, the
other entry of that list) and 11 (the conversation needs the owner's key). A change to any of these routes moves the
film. What follows in this section about five parts is the record of the withdrawn plan (two of its parts were filmed).

**Each form is now a full video and a 30 second short, and parts 1 to 5 are scripted (owner, 2026-12-10).** "These
should probably not be shorts. Or - let's have there be a 30 second short that is a clickbait teaser for the full
video that would be a regular horizontal orientation where we can actually record the app." In `effortless-videos`,
`series/27-one-model-ten-forms/`: `01` to `05` are full videos (landscape, six beats of about a minute, filmed on this
app) and `01a` to `05a` their vertical shorts; `CAMPAIGN.md` there is the plan for the week of 2026-12-14. Where the
shape below ("ten vertical shorts", the lap table) differs, that file and the series README are current. What this
app has to know about it:

- **The scripts are one storyline on this town, kept as versions**, each part starting from the version the part
  before saved (not from Start blank): v1 the rulebook file; v2 "Two more students" (Shelly, then Kyle, dragged onto
  the school on the street: a big school, the bus); the same two facts typed as Turtle from v1, where Save answers
  "These say the same as v2"; v3 "Kyle's parents move to town" (five records of LinkML data; Kyle, Sheila and Gerald
  share a house on the street); v4 "Grandparents" (Property chain ticked in Rules; Disjoint on and "Randy is parent
  of Sharon" added as a row: a contradiction HermiT finds too; one undo).
- **All of it was walked on a private copy of the app** (`startApp`, commit `bf668cb9`, 2026-12-10) and held: the
  same two facts stated through the street, the Turtle, the LinkML data, the concept table `attends` or Add a row in
  Statements are one version (the pending version's `twin`); ticking `IsStated` on the raw Statements rows is not (it
  does not number the fact). A change that breaks any step of that storyline breaks a script: the storyline is a
  good candidate for a test beside `lap.test.mjs`.
- **Seen on that walk and on the running app, not changed (the app had another session's work in progress):**
  1. The town's big school setting (`Reasoning.BigSchoolAtLeast`) is outside Undo, Save, Switch and Discard: changing
     it counts as 1 unsaved change, Undo answers "There is nothing to undo", Save answers "Nothing to save", and a
     switch to another version leaves the number as it was. Parts 1 and 2 type it back by hand.
  2. The graph beside a stop said `The SDLAF rulebook has no page text "stated-title"` on the running app (the
     committed town rulebook has the text; the running app's rows did not).
  3. On a page that is no stop (`/file.html`, `/versions.html`) the line of stops in the band drew as large white
     pills with a very large Discuss button. Parts 1, 3 and 5 film those pages. **Fixed 2026-12-10** (`2c474b8f`: the
     header that draws the line brings its stylesheet; `stops-page.test.mjs`).
  4. Found filming part 2, **fixed 2026-12-10** (`4750048c`, `street.test.mjs`): a child still inside the house when
     the day is moved into school time (the clock's slider) was drawn at no size in the picture's top corner until
     the page was loaded again.
- **Parts 1 and 2 are filmed** (take 1, from `4750048c`) in the owner's layout of a stop: the street on the left, the
  town's graph in the middle, what is stated and what follows on the right, all in view at once. The film sets the
  stop's split to 45.3% for it: under 981 px of width the town's graph stands tall, and wider it lays the town out in
  one flat row and draws it small. A change to that threshold or to the street's shape moves the film's layout.
- **Compare's number depends on the stop**: the town model's engines on a stop of the town's form (5,484 values at
  v1), the ontology's on a stop of the ontology's form (46,768). The scripts name the stop they press it on.

**The series exists, and the campaign's list of ten changed (owner, 2026-12-09).** `effortless-videos`,
`series/27-one-model-ten-forms/` (its `README.md` is the series' own account): `00-same-coffee-in-every-cup` is the
base film (the coffee video, v7, with its source in `film/`, a music cut and a narrated cut), and `01` to `10` are
placeholders, one short per form. The videos are designed from conversations in this project and kept there, never
here: the files named `Same Coffee Every Cup*` in `bootstrap/` are ignored by git. The campaign's ten forms are now:
Effortless Rulebook (the espresso), Knowledge graph, OWL + SHACL, LinkML, Ontology editor, Postgres database,
Rulebook editor, Schooling, Excel, Docs. The concept editor is gone from the campaign ("basically a duplication
of the concept portal"), the rulebook is first, and the product is written EffortlessAPI. **Decided (owner, 2026-12-09): the
app's line of stops follows the campaign's list** (it still has the graph first and Concepts fifth, `Stops` rows; the
change is a `Stops` edit and is Part B's to make, not made yet). The reason: the series must be able to make one short
per stop. A short is a pour, a zoom into the app, and one ping-pong (a change on one side, the graph or the editor,
shows flowing to the other); it need not be one short per stop, and a form such as OWL may just explore. **Docs is
handled specially** (it is read-only, so it does not pour back like the rest; the film's "pours back" badge and the
footer "Every form pours back" must change for it, not made yet). The title's wording ("Same ontology in every form")
is changed by about 10%, wording not yet chosen. A short is not scripted from the table below until the order is level.

A NEW series, not a continuation of "One Town, One Ontology": the same app with its new landing experience. The
five-part series stays as it is, the record of the legacy app.

- **Where**: effortless-videos, `series/27-one-model-ten-forms/` (the next free number; the name is the owner's to
  change, "Ontology Portability" is the campaign's). Each video is an Effortless project of its own, made by the
  `effortless-video` skill and its rules (the repo's `CLAUDE.md` is binding).
- **Shape**: taken from the short the owner pointed at, "Small Changes, Different Types of Coffee"
  (https://www.youtube.com/shorts/y4KNBRnzzMM, by another channel): one base, one small change each time, a different
  drink each time. Its shape only: none of its footage or music.
- **Ten vertical shorts, one per stop** (1080 x 1920, 30 to 60 seconds, music and captions, no narration). Each opens
  on its stop at the stop's own version, makes the one change of the lap at that stop in the stop's editor, lets the
  town's graph answer beside it, and ends on Next (vN), which is the next short's first frame.
- **One lap video** (1920 x 1080, 6 to 8 minutes, narrated in the house voice): Start blank, the ten stops one change
  each, back at the graph with all of them; Compare, then Ask HermiT (the spine of both series). Credits Jessica
  Talisman's article and explainer, as the five-part series does.
- **The ending, short 11 or the lap's last minute: SHACL.** Every form came back except one: a shape checks the data,
  and many different rule sets satisfy the same shapes, so it cannot be turned back into the rule it checks. Show it:
  one shape, two different rules that both satisfy it. Say it precisely: SHACL's Advanced Features do have rules
  (`sh:rule`); the point is about shapes.

| Short | Stop | Opens on | The one change (the lap) | The graph then shows | Drink |
|---|---|---|---|---|---|
| 1 | Graph | v2 Blank | Marvin is parent of Randy | two people, one link | Espresso |
| 2 | OWL and SHACL | v3 One fact | two lines of Turtle: child of is the inverse of parent of | Randy is child of Marvin, concluded; HermiT agrees | Doppio |
| 3 | LinkML | v4 Inverse | Randy is parent of Stan, in the data | Stan is child of Randy | Macchiato |
| 4 | Ontology editor | v5 Stan | the chain axiom row | Marvin is grandparent of Stan | Piccolo |
| 5 | Concept editor | v6 Grandparent | the property attends; Stan attends South Park Elementary | Stan is a Student | Cortado |
| 6 | Postgres database | v7 School | Sharon dragged onto Randy: spouse | Sharon is spouse of Randy | Flat white |
| 7 | Rulebook editor | v8 Sharon | a row: Randy is parent of Shelly | Shelly is child of Randy; Marvin her grandparent | Cappuccino |
| 8 | Schooling | v9 Shelly | the symmetric rule switched on | Randy is spouse of Sharon | Latte |
| 9 | Excel | v10 Both ways | two rows: Sharon is parent of Stan and of Shelly | each is child of Sharon | Cafe au lait |
| 10 | Docs | v11 Mother | nothing: read in Dutch, German, Japanese | back at the graph, everything is there | Iced latte |

(The page's lap table is the source of this one; if the lap changes, both change.)

- **Before filming** (each is a step of Part B's order of work, or the video repo's): the lap as data with its test
  (step 4), the line of stops and the stop page (step 5) and Next (vN) (step 6) are live; the film tooling in
  effortless-videos can stage and render a vertical frame (it is 1920 x 1080 only today: extend the existing stage and
  render, never a second copy of them); a music track the owner is licensed to use; the app commit filmed is pinned
  and tagged (`video/one-model-ten-forms/app`) as the five-part series' was. The framing check applies to every take.
- **The owner decides**: the series' name; whether the drinks are named on screen (they are campaign words: in the
  videos and the post, never in the app); the music; whether the lap is narrated. Nothing is published without his
  yes.
- **The coffee post** (on the page) goes out when the line of stops is live, and links short 1.

## Shared ground: the slice mechanism (both parts)

What follows is the slice plan of 2026-12-07, kept whole. Step 1 is Part A's; steps 2 to 5 are Part B's.

### What the owner asked for (his words, 2026-12-07)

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

### What was measured (so nobody measures it again)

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

### The design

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

### Steps, in order. Each is committed and tested on its own.

**The app on 43210 may always be stopped, built, tested and started again** (`CLAUDE.md`, owner 2026-12-07).
Stop it before a build or a rulebook file change, and start it again with `./start.sh` afterwards.

#### 1. Trim both rulebooks (Part A)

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

#### 2. The in-model fields and the two columns (Part B)

- Add the computed fields to both rulebooks (formula traps in the root `CLAUDE.md`: no `ISBLANK`, guard blanks for
  OWL, `COUNTIFS` not `COUNTIF`, open world: TRUE or blank, never FALSE, for anything about the cast).
- Add `Include` to `ERBFields` and `ERBTables`, and `InModelField` to `ERBTables`, in both rulebooks and in the
  concept form's Schema rows. The ontology rulebook's `ERBTables` / `ERBFields` are EMPTY today (0 rows); the town's
  have 17 and 10. `__meta__` `ontology-tables` already lists the ontology's own tables: use it to seed `Include`.
- The column list of the tool is the docstring of `domain_ontology.py`: add the new columns there and to the
  README's support table (`tests/test_support_table.py` checks every row of it).

#### 3. Minimal OWL from `rulebook-to-ontology` (Part B)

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

#### 4. Excel, LinkML and the rulebook file (Part B)

`FORMS` in `app/server.js` is the one place each form is handed to a catalog tool: make the slice there, once, as the
rulebook the tools are handed (`rulebook(engine)`), so `rulebook-to-xlsx` and `rulebook-to-linkml` need no change
for the export. `take(...)` is where a slice coming back is merged. If a tool must change, change the tool. Never
loosen `rulebook-to-linkml`'s "gives the rulebook back byte for byte" for a whole rulebook; a slice is a different,
declared thing. `rulebook-to-xlsx`'s last fix is published (v2026.12.03.2331; checked 2026-12-08, nothing newer in its source).

#### 5. OWL back in on the town's page, Compare, Ask HermiT (Part B; the two "OWL" labels are Part A's)

- The town's OWL download has no import, and tabs 1-3 refuse it (see "Already done"). `ontology-to-rulebook` only
  makes a NEW rulebook from Turtle; what is missing is "lay a Turtle file over the rulebook of tables it came from"
  (as `linkml-to-rulebook -i data.json,rulebook.json` does for LinkML). Build that in the tool, then OWL is a third
  format in the `FORMS` loop for the town, with its words in the town's `PageTexts`. The owner did exactly this
  (download, change Marvin's child to Shelly, import) and expects it to work. Until then the two downloads, both
  labelled "OWL" (`app/public/owl.html:28` and the header's More, `admin-shared.js:261`), need different names.
- Never make `/api/owl/import` accept what the ontology form cannot hold.
- Compare and Ask HermiT on the slice; say on the page how many facts were compared.
- The rulebook editor and tabs 2-3 showing only the selected part is the same filter, read from the same fields.

### Already done (2026-12-07)

`rulebook-to-ontology`, commit `8cd593db`, pushed, **not published**. An import that refuses the ontology of a
rulebook of tables now says so in its first line, and no longer lists the tool's own `erb:` declarations as refusals:
the owner's file went from 12 lines to the 5 real ones. It also fixed an ontology form's own export being refused by
its own import when it declared `erb:closedWorldCharacteristic`. Test: `tests/test_refusal.py` (failed 4 of 4
before, passes after; the other 59 tests of the tool still pass). To reach his app: publish (his yes), root build,
project build, restart; the published site then needs a stage publish (production: his yes).

### Progress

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
- Step 1 is done (2026-12-08, Part A): the fixed portrait crop landed with the rounds. Steps 2 to 5 are untouched.
- 2026-12-08 (Part A): one fixed crop for every picture (as wide as the circle, from the top): `Portraits.Crop`, `Width`,
  `Height` and their three lookups are gone from both rulebooks, and `testing/app/portraits.test.mjs` holds it on her
  graph and the town's. `ontology-to-rulebook` v2026.12.08.1605 is published (owner's yes) and forwards to
  rulebook-to-ontology v2026.12.07.1546. `rulebook-to-xlsx` needed no publish. `versions.test.mjs` compares the rules
  by name (tab 1 lists the chain second, owner 2026-12-03) and gives the town's file the switch its test turns on.
- 2026-12-08 (Part A): three rounds, in both rulebooks. `tools/set-rounds.py` writes the town's Transitive rounds too, so
  the two always have the same number (a test holds it). Her ontology's three rounds reach a line of four parents
  (three when a link is stated from the child's end); the town's reach eight links. The two say the same whenever her
  ontology finishes; the random walks of `two-rulebooks.test.mjs` now meet states it does not finish (long lines and
  loops), and there they hold that it says so and that the town concluded everything it did. The two OWL downloads
  are named apart (step 5's labels). `talismans-southpark-sdlaf/testing/test_sdlaf.py` had read fields the trim of
  2026-12-07 removed (the closure, the sentences); it reads the kept ones now.
- 2026-12-08: Start blank is live in the header of every tab (a `Scenarios` row, `blank`; see `CLAUDE.md`). The
  ten-stop design above is agreed; nothing else of it is built.

- 2026-12-08: the plan and the page are one statement (the top of this file, "The design, as agreed"). The videos of the
  previous app are frozen and their code is tagged: `video/one-town-one-ontology/app-parts-1-4` (3134bc0a),
  `video/one-town-one-ontology/app-part-5` (aefda9b4), `video/one-town-four-ways/app` (3f6450b0) here, and
  `video/one-town-one-ontology/take-5` in effortless-videos. Never move those tags; the rewrite can change anything.

- 2026-12-08, Part B, order of work 5 (first slice, live): **the app opens on the line of stops.** `Stops` is a table
  of the ontology rulebook (10 rows); `/v2/?stop=<StopId>` is the one page every stop is (its editor in the
  left frame, the town's graph in the right one on every stop, the file buttons and Next under them). The new app
  is `/v2/` (`app/public/v2/`) and the previous app is `/v1/` (owner, 2026-12-08: "the new app should be at a
  different route. Like /v1/ old pages, /v2/ new pages"); the previous app's pages also keep their old addresses,
  a bare `/` goes to `/v2/`, and More in the header leads to `/v1/` and back (see 2026-12-09 below). A page inside a
  stop is the page the app already had, framed (`?frame=`), and a change on one side is on the other at once.
  `testing/app/stops-page.test.mjs`. What each stop's left side is TODAY, and what it still lacks against the design:
  1 Graph: her page, whole. 2 OWL and SHACL: the ontology's Turtle edited on the page with Apply the text (today's
  import: the text is the whole ontology, not yet the merge), the town's SHACL read only; Ask HermiT is in the
  header. 3 LinkML: the concept form's schema (read) and data (edited on the page, Apply the text: today's import,
  the data is the whole data, not yet the merge); the schema is not edited on the page yet, because only data comes
  back through `linkml-to-rulebook`. 4 and 5: the ontology and concept forms, whole. 6 Postgres: the town page without its graph; the tables
  and views with their SQL are to build. 7 Rulebook editor: the town's generated editor, started by opening the
  stop. 8 Schooling: the school office page stands in (see the open question). 9 Excel: the stop's words and
  its file buttons; the preview of the workbook is to build. 10 Docs: the town's documentation.
  Not built: Next (vN) and the lap's versions (Next only goes to the next stop), the size under each chip, a switch
  on every item, the merge on the way back, and the graph's controls for ways of looking at the data.
  **A stage publish from main now shows the line of stops, not the previous app**: Part A's "the published site
  shows the legacy app until Part B ships" holds only while nothing is published, or by publishing a tagged commit.
- 2026-12-08, Part B, live: the LinkML stop (schema read, data edited on the page); **the town's graph edited by
  hand, and the Postgres stop as a database tool** (owner: "the right hand graph is like jessica's graph ON
  CRACK"). Beside a stop (`?frame=graph`): a drag from one person to another draws the link to be and nobody moves;
  the link chooser is a small menu (an x, a bin, Escape, a click elsewhere); a pencil on each person opens their card
  over the graph; a link's menu changes its kind or points it at someone else; whoever no link names waits in a row
  under the picture; the rule switches have no descriptions. The Postgres stop (`?frame=tables`): the whole model,
  one table at a time from a list, candidate rows nothing uses left out by default. All of it is switched on only
  when the town page is framed, so tab 4 of the previous app is unchanged. Its words are 9 rows of the town's
  `PageTexts`. Not in it yet: a new person made from the graph, dragging from the ring only, SQL names on the
  Postgres stop.
- 2026-12-09, Part B, live: third pass, same day (owner): a page that is no stop stays in the app it was opened
  from (the versions page wore the previous app's header); a new fact in the ontology form has its graph chosen, its
  id made from its three parts, and is listed and stated (`KEY_PARTS`, `NEW_ROW` in `candidates.mjs`); what somebody
  is, is a node of the town's graph; whoever is picked there is found on the left side; all text on a stop is
  coloured as code; what follows is a scrolling panel beside the graph, which never gives up its room.
- 2026-12-09, Part B, live: **the town's graph beside a stop, second pass** (owner): the rule switches are always
  under the graph with no descriptions (hover says what a rule does); what follows is small labels down the right
  side; a person is moved by the middle and picked by a click, and a link is an arrow drawn from the ring round
  them, edge to edge; the pencil pointed at opens the card beside the person; the bar between the two sides resizes
  them and either side can have the whole page, kept from stop to stop. Her page's rules say what they do on hover.
- 2026-12-09, Part B, live: **one Effortless header on both apps** (owner: the plain header looked like part of
  her page; four buttons where two would do; no clear way from `/v1/` to `/v2/`). The header is a band in a colour
  no page uses, indigo on `/v2/` and deep teal on `/v1/`: the mark and the app's name, the engine, the version with
  Save as one control, and More; the line of stops (or the four tabs) is its second row. More is the same in both
  and opens on two picture cards, the two apps, each a link to the other; Start blank is in More; the settings page
  is gone; `/v1/` carries "New: One model, ten forms" on its band. This replaces "over the LEFT side" of the line
  below. `admin-shared.js` and `style.css` (shared with Part A) changed for it.
- 2026-12-08, Part B, live: the line of stops is drawn over the LEFT side of a stop (it picks the editor there); the
  graph on the right has the room, with the rule switches, what follows and the how-to in pop-ups opened from a bar
  that says which rules are on; a tap on a person opens their card. **The lap is one test**,
  `testing/app/lap.test.mjs` (order of work 4, first form): Start blank, then a change at stops 1, 2, 3, 4, 5, 6 and
  8 made the way each stop makes it, and after every change OWL, LinkML data and the workbook go out and come back
  unchanged: 35 checks pass. Its four `todo`s are the list of what is still missing for the lap as designed: a rule
  switched on from the Turtle (needs the switch on every item), a row saved in the generated editor taken in (stop
  7), rows typed into the town's workbook (stop 9), and an upload as a merge.
- Opening stop 7 starts the town's rulebook editor, and the editor rewrites the town's rulebook file with computed
  values baked in (528 lines on 2026-12-08), which the running app then reports as a file saved from outside. That
  is the editor's long-standing behaviour, but a stop now reaches it with one click: to settle.
- Open, the owner's: **which page is the Schooling** (stop 8)? The plan says it exists "on the same Postgres
  database"; the nearest page in the repo is the school office (`/sdlaf-model/office/`), which stop 8 shows today.

### Things to know before starting

- Three commits of another session sat unpushed on this repo's main on 2026-12-07 (Ask HermiT without Docker,
  `9ff74200`, `f3104e40`, `664eed3e`). Look at `git status -sb` first and say what is there.
- `intake/image-9.png` and `image-10.png` are the owner's, untracked: leave them.
- Other sessions and Effortless Loops write to this project. His test Saves are never committed.
- Builds are sequential (one `effortless build` at a time, through `:4242`).
- Start the app in the foreground (`./start.sh`); a detached one is refused by Postgres.app.
- Platform first: a change to how a form is written or read is the catalog tool's, with a test, never the app's.
