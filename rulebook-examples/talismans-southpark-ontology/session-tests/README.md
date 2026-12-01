# Session tests: the first session's claims, rebuilt so they can be run

The chat session this project started from ([`../conversation.txt`](../conversation.txt),
digest in [`../FINDINGS.md`](../FINDINGS.md)) reported that a rulebook answers the questions
an OWL reasoner answers: open-world answers over incomplete data, schema-level reasoning with
no data, and the Pizza tutorial ontology. Its scripts were never added to the repo. These are
new tests of the same claims, written on 2026-12-01 from the transcript's description.

They are not the session's own scripts, and the schemas in the first three are new. Where a
count matches the transcript (169, 25, 253), the size was chosen to match; the questions
themselves are not the same ones, except for Pizza, which uses the same published file.

```bash
python3 run_all.py            # all four, about three minutes
python3 schema-el/run.py      # or one at a time
python3 tool-checks/run.py    # recheck the tool defects the session reported
```

Needs: `python3` with `owlready2` (it carries the HermiT jar, and reads `pizza.owl`), `java`,
`node` and `npm`, and the effortless CLI (`npm install -g @effortlessapi/cli`). The catalog
tools are hosted, so the machine must reach them; the Pizza test also downloads one file from
GitHub.

## Results (2026-12-01)

| Test | Questions | Agree with HermiT | Rulebook | TypeScript, cell by cell |
|---|---|---|---|---|
| [`open-world/`](open-world/) | 65, each answered true, false or not known | 65 of 65 | 70 rows, 360 formula cells | 355 of 360 equal; the other 5 are one blank written two ways (below) |
| [`schema-el/`](schema-el/) | 169 (13 classes, every ordered pair) | 169 of 169 | 10,756 rows, 46,000 formula cells | 46,000 of 46,000 |
| [`schema-alc/`](schema-alc/) | 25 (5 classes, every ordered pair) | 25 of 25 | 13,533 rows, 61,864 formula cells | 61,864 of 61,864 |
| [`pizza/`](pizza/) | 253 pizza and 192 topping classifications | 253 of 253 and 192 of 192 | 27,839 rows, 82 derived fields, 97,834 formula cells | 97,834 of 97,834 |

Unsatisfiable classes match in all three schema tests: `AIApprover` and `BrokenGate`;
`Rogue`; `CheeseyVegetableTopping` and `IceCream`.

Tools: `compile-rulebook` v2026.11.27.1356, `rulebook-to-typescript` v2026.11.26.1239,
HermiT 1.3.8.1099. Each folder's `results.json` holds the full result of the last run,
including every disagreement if there is one.

## How each test works

Each `run.py` does the same five things:

1. **Writes a rulebook.** The axioms become rows and the reasoning is formulas: lookups,
   `COUNTIFS`, `AND`, `OR`. The script writes candidate rows and wires each row to the rows it
   reads. It decides no answer.
2. **Compiles it** with the catalog's `compile-rulebook`.
3. **Computes it again** with the catalog's generated TypeScript, and compares every computed
   cell with step 2.
4. **Writes the same axioms as OWL** and asks HermiT. "C is a subclass of D" is asked as
   "can `C and not D` have a member?", so the answer does not depend on reading a class tree.
5. **Compares** and writes `results.json`. The script exits 1 on any disagreement.

HermiT is the answer key, not an engine: nothing it says goes into the rulebook.

### open-world

Five small worlds ([`worlds.json`](open-world/worlds.json)). Each question has two fields,
`IsX` and `IsNotX`; when neither is true the answer is not known.

- **An unknown value, reasoned by cases.** An agent with no type on record is audited when
  the type list is declared complete and every type is audited. With the list not declared
  complete, the answer is not known.
- **Absence kept apart from denial.** A step with no approval on record is not known to be
  unapproved unless the record is declared complete.
- **Unknowns that interact.** A step is cleared when it is approved and its executor is
  audited; it is known not to be cleared when either half is known to fail.

HermiT answered 29 true, 19 false and 17 not known. The rulebook gave the same 65.

### schema-el

Subclass, conjunction, disjointness and "some" restrictions
([`axioms.json`](schema-el/axioms.json)), with no individuals. The rulebook holds, per round,
one candidate row for each "is C under B?" and each "must every C have a link to some D?",
and one row for each way an axiom could apply. A round reads only the round before it. The
last round is checked to have concluded nothing new (nothing new from round 5 of 7).

Inferences an ontologist will recognise: `Manager SubClassOf Reviewer` (through "every
Manager reports to some Manager", an axiom with no finite chain of named individuals), and
`BrokenGate` unsatisfiable because its required approver is.

### schema-alc

Disjunction, negation, "some" and "only" ([`axioms.json`](schema-alc/axioms.json)).
Reasoning by cases needs every combination of classes a thing could belong to: one row per
combination, 32 for 5 classes, **doubling with each class**. Formulas strike out combinations
that break an axiom, then those needing a link no surviving combination can receive. Eight
survive the first pass and four the second.

`Agent SubClassOf Audited` holds with no agent in the data, because Human and AI are each
audited and every agent is one or the other. `Rogue` is unsatisfiable: it needs a human
supervisor and may only have AI ones.

### pizza

The published Manchester Pizza ontology, version 1.5, downloaded at a pinned commit and
checked by hash. For each of the 23 named pizzas and 11 defined pizza classes, and each of
the 48 toppings and 4 topping classes, is the one a subclass of the other?

`UnclosedPizza` is in `CheeseyPizza` and nothing else: neither vegetarian nor non-vegetarian,
on both sides, because it has no closure axiom. `Margherita` is vegetarian because its
closure axiom lists everything its toppings can be. `Napoletana` is a thin-and-crispy pizza
through being a real Italian pizza.

## Limits

- **Small schemas.** 13 and 5 classes. Nothing here measures scale.
- **The scripts write the candidate rows.** A rulebook formula cannot add a row, so the cross
  products (classes, axioms and rounds; combinations of classes) come from the scripts.
- **Rounds are fixed in advance.** The scripts check that the last round concluded nothing
  new, and stop if it did.
- **`schema-alc` is exponential** in the number of classes, as above.
- **Not covered at schema level:** inverse properties, number restrictions, property chains,
  datatypes, nominals.
- **Pizza is a model of that domain, not an OWL interpreter.** Each defined class is a formula
  written for what its definition means. It does not model a named pizza that is itself
  unsatisfiable, a topping with two spiciness levels, the country individuals, or
  equivalences between the defined classes. The script follows asserted subclass links to
  decide which classes are toppings.
- **The generated OWL is not tested here.** The catalog's `rulebook-to-owl` was not run on
  these rulebooks, so none of this shows an ontologist's reasoner classifying generated output.
- **Two engines, not five.** Postgres, Python and Excel were not run.
- **Not registered.** These are not rows of the root rulebook's `TestSuites` and the corpus
  runner does not run them.

## Two things the rebuild ran into

**A lookup through an empty link is not always blank.** `compile-rulebook` answers it with
the target field's formula on a blank row, and `{{A}} = {{B}}` is TRUE on a blank row. The
first draft of `schema-el` linked each round-0 row to a blank "previous" row, and every class
came out unsatisfiable. The schema tests now use no empty links: a row names the row that
reads it (`Next`), and the reader counts with `COUNTIFS`.

**The two engines write one blank two ways.** In `open-world`, the audit rule of an agent
with no type is a lookup through an empty link to a stored text field. `compile-rulebook`
writes null and the generated TypeScript writes an empty string: 5 cells, no answer affected.
The transcript reported the same difference (line 399).

## Tool defects the session reported, rechecked

`python3 tool-checks/run.py` runs each on a three-row probe
([`tool-checks/results.json`](tool-checks/results.json)). A defect not reproduced on a probe
this small may still exist on a larger rulebook.

| Defect | Transcript line | 2026-12-01 |
|---|---|---|
| Fields named `From` and `To` make `compile-rulebook` exit with no output | 185 | Not reproduced (v2026.11.27.1356) |
| The TRIM rule's regex loses its backslash in the generated Turtle | 20 | Not reproduced (`rulebook-to-owl` v2026.11.28.1525) |
| Generated OWL rules are wrong when a field depends on itself through other rows | 21, 311 | Changed: the rules now mark fixed-point groups and wait for the row they read. Values not checked. |
| Generated OWL uses one fixed namespace | 19, 311 | Not settled: the namespace is made from the rulebook's name and marked a placeholder. |
| Excel: a lookup into the same table is written against one cell | 398 | Still there (`rulebook-to-xlsx` v2026.11.29.1336): `INDEX(D2, MATCH(E2,A2, 0))` |

## Files

Each test folder holds its input (`axioms.json` or `worlds.json`; for Pizza, the published
file), `run.py`, the OWL given to HermiT (`ontology.ofn`, or `ontologies/`), and `results.json`. The generated rulebooks (2 to
8 MB each), HermiT's question files and the downloaded `pizza.owl` are rebuilt by every run
and are not committed (`.gitignore`). `lib/erb.py` writes a rulebook in the repo's layout,
runs the catalog tools in a temporary project, and runs the HermiT jar.
