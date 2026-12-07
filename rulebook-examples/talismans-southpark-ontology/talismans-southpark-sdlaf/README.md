# The South Park ontology, in SDLAF

The same town as the project around this folder (Jessica Talisman's South Park ontology: her
facts and her five rules, and the two rules the rebuild added), written as an ordinary rulebook:
Schema, Data, Lookups, Aggregations and side-effect-free Functions (here, a field's formula), and nothing else. There is no subject–property–object store and
no rule engine. A fact is a row or a column of the table it is about, and each rule is a
field.

It is the fourth tab of the South Park app (`/sdlaf.html`, "The town as a model"), and it is
kept level with her ontology: a fact stated on her page is a row here, and a row changed
here is a fact on her page. A test holds the two to the same conclusions through hundreds
of states.

`effortless-rulebook/talismans-southpark-sdlaf-rulebook.json` is the rulebook. Its schema
(tables, fields, formulas) is written by hand and is HEAD: edit it directly. Its fact rows
are her facts, written by `tools/ontology-to-sdlaf.mjs` and by the app's Save.

## Where each fact lives

| Her fact | Here |
|---|---|
| `Stan isA Person` | `Individuals.IsAssertedPerson` (and `IsAssertedStudent`, `IsAssertedSchool` for the other two classes) |
| `Stan hasAge 10` | `Individuals.Age` |
| `Stan attends South Park Elementary` | a row of `Enrollments`: `Student`, `School` |
| `Stan hasGradeLevel 4`, `Stan hasRole Student` | a row of `GradeLevelRecords` / `RoleRecords`; `Individuals.GradeLevel` and `Role` are the one in effect |
| `Marvin isParentOf Randy` | a row of `Parenthoods` with `IsStatedAsParentOf` |
| `Randy isChildOf Marvin` | the same row of `Parenthoods`, with `IsStatedAsChildOf` |
| `Randy isSpouseOf Sharon` | a row of `Marriages` |
| `Stan isFriendOf Kyle` | a row of `Friendships` |
| `Kyle isAncestorOf Marvin`, stated outright (the rebuild's property; nobody has to state one) | `IsStated` on the pair's row of `Ancestries`, which has a candidate row for every ordered pair of individuals |
| anything else she can state (a second age, a property nobody has modelled) | a row of `OtherFacts`, carried word for word |
| a property added in her ontology that no pattern names (`favoriteColor`, added in the concept form) | a row of `OtherProperties`, as her `Properties` table has it; the page shows it on every card and in Everything known, with its values from `OtherFacts` |

What one individual has alone is a column of its row. A parenthood, a marriage, a
friendship and an enrollment join two individuals, and a person has many of each, so each
is an entity of its own with two links to `Individuals` (the rulebook never holds a
many-to-many link).

**`FactPatterns` is the contract.** One row per kind of fact says which table and fields
hold it. One row per kind of conclusion says which computed flag shows it, which of her
rules answers for it and which count of the town rolls it up. The tools, the app's page
and the tests read those rows; none of them knows a table by name. It also says which tables
hold candidate rows and how they are made (`pairs`: every ordered pair of another table's
rows, or only two rows that meet), which switch is a rule the rebuild added (`IsAddition`),
which link the family tree is drawn by (`lineage`), and which count says the rules have more
to conclude than the rounds reached (`pending`).

## Where each rule lives

All eight switches are columns of the one `Reasoning` row (her five, and `SubpropertyIsOn`,
`TransitiveIsOn` and `SubclassIsOn` for the three the rebuild added); every table links to it, so a
switch is one lookup from the field it gates. Every conclusion is open-world: TRUE, or not
known (`IF(<condition>, TRUE())`).

| Her rule | Here |
|---|---|
| **Inverse** (`isParentOf` and `isChildOf`) | Nothing more is stored: a parenthood is one row, read from the other end. `Parenthoods.ParentOfHolds` and `ChildOfHolds` say which of her two facts hold; `ParentOfIsConcluded` and `ChildOfIsConcluded` say which of them nobody stated. |
| **Symmetric** (spouse, friend) | A marriage or a friendship has no direction: `MirrorHolds` on the row, and `MirrorIsConcluded` unless the other one stated it too. |
| **Property chain** (`isGrandparentOf`) | `Grandparenthoods`: every ordered pair of parenthoods is a candidate row (a formula cannot add a row), and it `Holds` when both parenthoods hold and the first one's child is the second one's parent. Two paths between the same two people are one conclusion (`IsConcluded`). |
| **Domain and range** | Class membership is a formula, because it is concluded: `Individuals.IsStudent` (asserted, or attends something, or has a grade level or a role: `IsStudentByDomain`; her page concludes Person here, and this rebuild Student, owner 2026-12-04) and `IsSchool` (asserted, or someone attends it). `IsStudentConcluded` and `IsSchoolConcluded` are the ones nobody stated. |
| **Subclass** (added: a Student is a kind of Person) | `Individuals.IsPersonBySubclass`: the rule is on and the individual is a Student. `IsPerson` is asserted or that; `IsPersonConcluded` unless somebody stated it. |
| **Disjoint** | `Parenthoods.IsContradiction`: the parent is also the child's spouse, stated or mirrored. `Reasoning.IsConsistent` rolls it up. |
| **Subproperty** (added: `isParentOf` is a subproperty of `isAncestorOf`) | `Ancestries.FollowsFromParenthood`: the rule is on and a parenthood between the two holds as parent-of (`Parenthoods.ParentOfHolds`, so a parent known only from the child's end waits for the Inverse rule). `IsConcludedFromParenthood` unless somebody stated the ancestor outright. |
| **Transitive** (added: `isAncestorOf` is transitive) | `AncestryPaths`: two ancestries that meet in the middle are a candidate for the ancestry they make up. The rule is applied in six rounds (`Ancestries.HoldsAfterRound1` to `6`), each reading what held after the one before, so the reach doubles: 2 links, 4, 8, up to 64. `IsConcludedThroughOthers` is the conclusion; `Reasoning.CountOfPendingAncestries` counts the paths whose halves hold and whose whole does not, and `IsComplete` says there is none. |
| One current value (grade, role) | Time, not a flag: the record stated last is the only one that can be in effect, and it can be switched off. Switching it off does not bring an earlier one back (that is how her page behaves). |

**Why the Transitive rule is rounds and not a closure field.** A closure field
(`"type": "closure"`) says "everything a link leads to" in one line, and every engine
computes it natively. Its edges here would have to be the ancestries that hold before the
rule applies: a stated one, or a parenthood that holds as parent-of with the Subproperty rule
on. That is computed (two switches, and which end stated the parenthood), and
`rulebook-to-xlsx` refuses to close over a computed column or a computed filter, because a
workbook formula cannot compute a closure: the model's workbook would stop building (root
finding `cr-27-05`). The rounds reach every line of up to 64 links; her ontology's own six
rounds reach at most that (its first links arrive a round or two later), so whenever her
ontology finishes, the two say the same.

**And the model has a true closure too, for what a closure can say.**
`Parenthoods.LineageClosure` is the family tree as recorded: everybody a parenthood row leads
to, at any depth, with no rounds and no limit, computed by each engine's own means (a recursive
query in Postgres, a property path in the OWL rules, a traversal in TypeScript and Python, a
sheet of pairs in the workbook). It reads every parenthood on record, whichever end stated it,
and asks no rule, so it is not the Transitive rule's answer and is not shown as one:
`Individuals.RecordedDescendantCount` and `RecordedAncestorCount` count it, while
`DescendantCount` and `AncestorCount` count the ancestries the rules conclude (zero with both
added rules off and nothing stated, as her ontology has it). Until 2026-12-01 those two counts
read the closure, and so disagreed with the rules whenever a rule was off or a parenthood was
stated only from the child's end. With Inverse, Subproperty and Transitive on and no ancestor
stated outright the two mechanisms must give the same answer, and
[`testing/test_sdlaf.py`](testing/test_sdlaf.py) holds the rounds to the closure on a line of
five parents.

**Postgres also lists every link as a reader of the database would ask for it.** Because the
`ERBTables` rows say a marriage and a friendship are symmetric and a parenthood has the inverse
`isChildOf`, `rulebook-to-postgres` (since v2026.12.04.0140) writes `vw_marriages_inferred`,
`vw_friendships_inferred` and `vw_parenthoods_inferred` beside the ordinary views: one row per
(subject, object), each saying where it came from (`inferred_by`: `stated`, `inverse` or
`symmetric`). Randy's marriage to Sharon is one stored row, and its view answers both
"Randy isSpouseOf Sharon" (stated) and "Sharon isSpouseOf Randy" (symmetric). These views apply no
rule switch: they are what the declarations mean, for SQL that does not want to know which end was
stored. The rule fields above stay the answer the page shows.

Beyond her page, each individual carries what a model makes cheap: `ChildCount`,
`ParentCount`, `GrandchildCount`, `GrandparentCount`, `DescendantCount`, `AncestorCount`,
`SpouseCount`, `FriendCount`, `SchoolCount` and `StudentCount`. A card's count of a link is the
number of those links its card lists (owner, 2026-12-03: "the count and the UI need to go
together"): `ChildCount`, `ParentCount`, `SpouseCount` and `FriendCount` count the is parent of,
is child of, is spouse of and is friend of facts that hold from this individual's side, stated,
or concluded by the Inverse or the Symmetric rule while it is on. A friendship stated only by
the other friend is not one of Stan's friends until the Symmetric rule concludes it. The
grandparent and ancestor counts are what the rules conclude.

`Reasoning.Summary` says the whole world in one line. Her page starts with every rule off,
and so does this file: *10 stated facts, 0 conclusions, 0 contradictions*. With her five rules
on it is *10 stated facts, 8 conclusions, 0 contradictions*; with all seven, *13 conclusions*
(three parents and Marvin's two grandchildren are ancestors too).

## Her facts in, this model's facts out

```bash
node tools/ontology-to-sdlaf.mjs     # her stated facts, cast and rule switches, as this rulebook's rows
node tools/sdlaf-to-ontology.mjs     # this rulebook's rows, stated as her facts in the ontology rulebook
# --check on either says whether the two files are level, and writes nothing
# --ontology <file> / --sdlaf <file> name other copies of the two rulebooks
```

Both are thin: the mapping is `../app/lib/sdlaf.mjs`, the same code the running app uses,
and it reads `FactPatterns`. A write puts stored rows only into the file, as the app's Make v1
does; the build computes the rest. Only the fact pattern goes back and forth: which individuals
there are, which facts are stated, which rules are on. This model's schema, its formulas
and any column no pattern names stay here. The other direction states a fact the way her
own Add fact form does, so the ontology gets the same rows and numbers either way.

To give a new property a place (say `enjoysBaseball`): add the column or the table to this
rulebook, add its `FactPatterns` row, add the property to the ontology rulebook's
`Properties`, and build. Until then the property is a row of `OtherProperties` (it follows her
ontology: add, rename or remove it there) and its facts ride in `OtherFacts`, so the model's page
already shows it and states it, with no build.

## A page of its own: the school office

`office/` (served by the app at `/sdlaf-model/office/`) is a page made by Claude from one sentence: "each school, its
students by grade, and a way to enroll someone". It is here to show what a new working screen costs once the town is a
model people recognise. It holds no rules: what is a school, who is a student, the count and the big school mark are
the model's computed fields (`GET /api/sdlaf`, from the engine picked in the app's header), and Enroll writes one
enrollment the way the town's own pages do (`POST /api/sdlaf/edit`), so the same fact is on Talisman's explainer, in the
OWL file and in every other form at once. Each derived value carries the explainer's mark. Unlike the app's four tabs,
which are drawn from `FactPatterns`, this page names this model's tables and fields: it is a page for this town.
`node --test testing/app/office.test.mjs` (from the project) holds what it shows to what the engine computes.

## Run it

```bash
effortless build    # in this folder: Postgres (loaded into erb_talismans_southpark_sdlaf),
                    # TypeScript, Python, OWL, Excel, the editor, the docs and the explainer
./start.sh          # the generated rulebook editor: http://localhost:43632 (API :43631)
```

The model's page is part of the South Park app: `../start.sh`, then
http://localhost:43210/sdlaf.html (the fourth tab of the header on every page). It
draws the town from these rows: the graph, a profile of each individual, each link with the
state it is in, and every table. From there the model also goes to Excel and comes back
(the catalog's `rulebook-to-xlsx` and `xlsx-to-rulebook`): what a workbook changes is stated
as her facts, and a workbook that breaks `FactPatterns` is refused whole. The explainer also opens from the file system:
`explainer/rulebook-explainer-dag/pages/index.html`.

## Tests

```bash
python3 testing/test_sdlaf.py                              # this model alone, on a test database of its own
node --test ../testing/app/two-rulebooks.test.mjs          # this model against her ontology
```

- `test_sdlaf.py`: her facts, each conclusion, each rule switch, and her changes (a later
  grade, a parenthood stated from the child's end, two paths to one grandparent, a parent
  who is also the spouse), each inside a transaction that is rolled back; then the two added
  rules, alone and together, a stated ancestor, and a line of five parents. Postgres,
  TypeScript, Python and OWL compute every cell alike in four scenarios (the line of five
  with all seven rules on among them), compared by the harness's own `compare_values` through
  `orchestration/live_substrates.py`.
- `two-rulebooks.test.mjs`: her ontology and this model, each computed by its own generated
  TypeScript, walked through 140 of her clicks (rule switches and ancestors stated outright
  among them) and 90 of a modeller's edits. After every step both give the same facts in
  effect, the same conclusions, the same contradictions and the same counts. A line of five
  parents is taken through every combination of Inverse, Subproperty and Transitive, with
  the ancestors that must follow worked out a third way in the test, and ancestors are
  stated and taken back from both sides. It also runs the app: a change in any of its views
  shows in the others, Save keeps one version of both, the model reads on Postgres with every
  engine agreeing on every value, and the model goes to Excel and back.
  `SOUTHPARK_SDLAF=<file>` runs it on a copy of the model that is not committed yet.
- `../testing/app/town-page.test.mjs`: the page in a real browser. A rule ticked and a fact
  stated from a card show on her page; the two added rules stand apart from her five, and
  the ancestors they conclude show on the cards, in the list and on her page.

## Two things the build does for the rounds

- **The round counts are cached** (`memo_fields` on the Postgres step in `effortless.json`:
  `Ancestries.CountOfPathsInRound1` to `6`, `HoldingParenthoodCount`, `CountOfPendingPaths`).
  Each round reads the round before it for both halves of every path, so computed from
  nothing a round costs about ten times the one before; with the counts cached each is read
  once. Postgres fills the cache when a write is committed. A read inside the transaction
  that wrote (as `test_sdlaf.py` does, to roll back) finds it empty and takes minutes for a
  line of five parents: such a transaction starts with `set constraints all immediate`.
- **Candidate rows are made by the mapping, not by a formula**: `Ancestries` has n(n-1) rows
  for n individuals and `AncestryPaths` n(n-1)(n-2) (42 and 210 for her seven). The page
  lists only the ancestries that say something and folds the paths until they are opened.
