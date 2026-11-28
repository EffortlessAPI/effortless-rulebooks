# The South Park ontology, in SDLAF

The same town as the project around this folder (Jessica Talisman's South Park ontology: her
facts and her five rules), written as an ordinary rulebook: Schema, Data, Lookups,
Aggregations and Formulas, and nothing else. There is no subject–property–object store and
no rule engine. A fact is a row or a column of the table it is about, and each rule is a
field.

It is the third view of the South Park app (`/sdlaf.html`, "The town as a model"), and it is
kept level with her ontology: a fact stated on her page is a row here, and a row changed
here is a fact on her page. A test holds the two to the same conclusions through hundreds
of states.

`effortless-rulebook/talismans-southpark-sdlaf-rulebook.json` is the rulebook. Its schema
(tables, fields, formulas) is written by hand and is HEAD: edit it directly. Its fact rows
are her facts, written by `tools/ontology-to-sdlaf.mjs` and by the app's Save.

## Where each fact lives

| Her fact | Here |
|---|---|
| `Stan isA Person` | `Individuals.IsAssertedPerson` |
| `Stan hasAge 10` | `Individuals.Age` |
| `Stan attends South Park Elementary` | a row of `Enrollments`: `Student`, `School` |
| `Stan hasGradeLevel 4`, `Stan hasRole Student` | a row of `GradeLevelRecords` / `RoleRecords`; `Individuals.GradeLevel` and `Role` are the one in effect |
| `Marvin isParentOf Randy` | a row of `Parenthoods` with `IsStatedAsParentOf` |
| `Randy isChildOf Marvin` | the same row of `Parenthoods`, with `IsStatedAsChildOf` |
| `Randy isSpouseOf Sharon` | a row of `Marriages` |
| `Stan isFriendOf Kyle` | a row of `Friendships` |
| anything else she can state (a second age, a property nobody has modelled) | a row of `OtherFacts`, carried word for word |

What one individual has alone is a column of its row. A parenthood, a marriage, a
friendship and an enrollment join two individuals, and a person has many of each, so each
is an entity of its own with two links to `Individuals` (the rulebook never holds a
many-to-many link).

**`FactPatterns` is the contract.** One row per kind of fact says which table and fields
hold it. One row per kind of conclusion says which computed flag shows it, which of her
rules answers for it and which count of the town rolls it up. The tools, the app's page
and the tests read those rows; none of them knows a table by name.

## Where each rule lives

All five switches are columns of the one `Reasoning` row; every table links to it, so a
switch is one lookup from the field it gates. Every conclusion is open-world: TRUE, or not
known (`IF(<condition>, TRUE())`).

| Her rule | Here |
|---|---|
| **Inverse** (`isParentOf` and `isChildOf`) | Nothing more is stored: a parenthood is one row, read from the other end. `Parenthoods.ParentOfHolds` and `ChildOfHolds` say which of her two facts hold; `ParentOfIsConcluded` and `ChildOfIsConcluded` say which of them nobody stated. |
| **Symmetric** (spouse, friend) | A marriage or a friendship has no direction: `MirrorHolds` on the row, and `MirrorIsConcluded` unless the other one stated it too. |
| **Property chain** (`isGrandparentOf`) | `Grandparenthoods`: every ordered pair of parenthoods is a candidate row (a formula cannot add a row), and it `Holds` when both parenthoods hold and the first one's child is the second one's parent. Two paths between the same two people are one conclusion (`IsConcluded`). |
| **Domain and range** | Class membership is a formula, because it is concluded: `Individuals.IsPerson` (asserted, or attends something, or has a grade level or a role) and `IsSchool` (asserted, or someone attends it). |
| **Disjoint** | `Parenthoods.IsContradiction`: the parent is also the child's spouse, stated or mirrored. `Reasoning.IsConsistent` rolls it up. |
| One current value (grade, role) | Time, not a flag: the record stated last is the only one that can be in effect, and it can be switched off. Switching it off does not bring an earlier one back (that is how her page behaves). |

Beyond her page, each individual carries what a model makes cheap: `ChildCount`,
`ParentCount`, `GrandchildCount`, `GrandparentCount`, `SpouseCount`, `FriendCount`,
`SchoolCount`, `StudentCount`, and `DescendantCount` / `AncestorCount` from
`Parenthoods.AncestryClosure`, the transitive closure of parenthood
(`vw_parenthoods_closure`).

`Reasoning.Summary` says the whole world in one line. Her page starts with every rule off,
and so does this file: *10 stated facts, 0 conclusions, 0 contradictions*. With every rule
on it is *10 stated facts, 8 conclusions, 0 contradictions*.

## Her facts in, this model's facts out

```bash
node tools/ontology-to-sdlaf.mjs     # her stated facts, cast and rule switches, as this rulebook's rows
node tools/sdlaf-to-ontology.mjs     # this rulebook's rows, stated as her facts in the ontology rulebook
# --check on either says whether the two files are level, and writes nothing
# --ontology <file> / --sdlaf <file> name other copies of the two rulebooks
```

Both are thin: the mapping is `../app/lib/sdlaf.mjs`, the same code the running app uses,
and it reads `FactPatterns`. Only the fact pattern goes back and forth: which individuals
there are, which facts are stated, which rules are on. This model's schema, its formulas
and any column no pattern names stay here. The other direction states a fact the way her
own Add fact form does, so the ontology gets the same rows and numbers either way.

To give a new property a place (say `enjoysBaseball`): add the column or the table to this
rulebook, add its `FactPatterns` row, add the property to the ontology rulebook's
`Properties`, and build. Until then its facts ride in `OtherFacts`.

## Run it

```bash
effortless build    # in this folder: Postgres (loaded into erb_talismans_southpark_sdlaf),
                    # TypeScript, Python, OWL, Excel, the editor, the docs and the explainer
./start.sh          # the generated rulebook editor: http://localhost:43632 (API :43631)
```

The model's page is part of the South Park app: `../start.sh`, then
http://localhost:43210/sdlaf.html (the third step of the bar at the top of every page). It
draws the town from these rows: the graph, a profile of each individual, each link with the
state it is in, and every table. From there the model also goes to Excel and comes back
(the catalog's `rulebook-to-xlsx` and `xlsx-to-rulebook`): what a workbook changes is stated
as her facts, and a workbook that breaks `FactPatterns` is refused whole. The explainer also opens from the file system:
`explainer/rulebook-explainer-dag/pages/index.html`.

## Tests

```bash
python3 testing/test_sdlaf.py                              # this model alone, on its database (stop the app first)
node --test ../testing/app/two-rulebooks.test.mjs          # this model against her ontology
```

- `test_sdlaf.py`: her facts, each conclusion, each rule switch, and her changes (a later
  grade, a parenthood stated from the child's end, two paths to one grandparent, a parent
  who is also the spouse), each inside a transaction that is rolled back. Postgres,
  TypeScript and Python compute every cell alike in three scenarios, compared by the
  harness's own `compare_values` through `orchestration/live_substrates.py`.
- `two-rulebooks.test.mjs`: her ontology and this model, each computed by its own generated
  TypeScript, walked through 140 of her clicks and 90 of a modeller's edits. After every
  step both give the same facts in effect, the same conclusions, the same contradictions
  and the same counts. It also runs the app: a change in any of its three views shows in
  the others, Save writes both files level, the model reads on Postgres (closure and all),
  and the model goes to Excel and back.
- `../testing/app/town-page.test.mjs`: the page in a real browser. A rule ticked and a fact
  stated from a card show on her page.
- OWL agrees on every cell when it runs on the rows its own build wrote. On rows handed to
  it live, `live_substrates.py` writes no edges for a closure (the OWL build's
  `manifest.json` does not say which property holds them), so `DescendantCount` and
  `AncestorCount` read 0: an expected failure in `test_sdlaf.py` until `rulebook-to-owl`
  names that property.
