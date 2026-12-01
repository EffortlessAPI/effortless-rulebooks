# Findings from the session this project started from

[`conversation.txt`](conversation.txt) is the transcript of the chat session that led to this
project. It is a raw record: positions are stated, challenged and reversed in order, so a
passage read alone can say the opposite of where the session ended. This file is the digest.
Read it first, and go to the transcript for the detail.

- Line numbers refer to `conversation.txt`, which is unchanged.
- The transcript starts partway through the session. The earliest tests (the approvals test,
  the "unknown agent" test, the list of eight gaps) are referred to but not shown.
- The session's own scripts were never added to the repo, so its results are as the session
  reported them. On 2026-12-01 the claims were tested again with new scripts, which are in
  [`session-tests/`](session-tests/README.md); the next section gives those results.
- "Status" columns compare the transcript with this project's [README](README.md) and with
  the rerun, as of 2026-12-01.

## Rerun, 2026-12-01

New tests of the same claims, each run on two engines (the catalog's `compile-rulebook` and
its generated TypeScript) and compared with HermiT 1.3.8. `python3 session-tests/run_all.py`
runs them in about three minutes.

| Claim | Session reported | Rerun |
|---|---|---|
| Open-world answers over incomplete data | Held; details not in the transcript | 65 of 65 three-valued answers match HermiT (29 true, 19 false, 17 not known) |
| Schema-level reasoning, restricted profile | 169 of 169 | 169 of 169, on a new schema of 13 classes; same unsatisfiable classes on both sides |
| Schema-level reasoning, full connectives | 25 of 25 | 25 of 25, on a new schema of 5 classes; same unsatisfiable class |
| Pizza, named pizzas against defined classes | 253 of 253 | 253 of 253, on the same published file |
| Pizza, toppings against four topping classes | 188 of 188 | 192 of 192 (48 toppings here; 188 is 47 toppings) |
| Pizza, unsatisfiable classes | The same two | The same two: `CheeseyVegetableTopping`, `IceCream` |
| Two engines agree | Compiled rulebook and Excel, on Pizza | Compiled rulebook and generated TypeScript: every computed cell equal in the three schema tests (205,698 cells); 355 of 360 in the open-world test, where 5 blanks are written as null by one and as an empty string by the other |

What the rerun does not show: these are new schemas and new scripts, so they confirm the
claims and not the session's exact runs. The schemas are small, the scripts write the
candidate rows, and the generated OWL was not run on them. The full list is under "Limits" in
[`session-tests/README.md`](session-tests/README.md).

## Positions that were reversed

If you quote the left column, you are quoting something the session later withdrew or this
project later settled.

| Stated earlier | Lines | Where it ended | Lines |
|---|---|---|---|
| The core of the methodology is closed (a fixed rulebook shape, a fixed formula dialect, five primitives). | 56 | Withdrawn. A fixed vocabulary does not make a closed-world assumption, any more than the triple does for RDF. | 74 |
| A rulebook's default reading of absence is closed: a rollup returns a definite number and a later row changes the conclusion. | 78, 106–110 | Withdrawn. The rollup is neutral. Mapping "zero recorded" to "not approved" was the author's formula, not the model. Written the other way, the same rollup gives "unknown". | 114–123 |
| A rulebook retracts conclusions; an open-world system never does. | 106 | Withdrawn. With an append-only history nothing is retracted. Everything OWL's open world gives is representable, and a rulebook can also conclude from absence, which OWL forbids. | 139–145 |
| Schema-level questions (can this class have a member, does A imply B) are "not a tool fix"; a rulebook gets them by emitting OWL and running a reasoner. | 26, 38, 147 | Tested and matched. Class axioms held as rows, no instance data, compiled rulebook: same answers as HermiT on 194 of 194 questions. Matched again in the rerun. | 164–172 |
| An axiom that implies an endless chain of unnamed individuals needs more than a finite set of rows. | 147 | It was not a problem in the test ("every Manager reports to some Manager"). | 167, 171 |
| The two communities "solved different halves": rulebooks the computational half, ontologies open-world meaning. | 225 | No boundary found. For finite, design-time questions the rulebook reproduced everything asked of the ontology stack. | 225–233 |
| The Excel round trip does not complete: `xlsx-to-rulebook` never returned for the South Park workbook. | 472–478 | Fixed after the session, on 2026-11-26 (root finding `cr-29-01`). See "How the Excel import came to work" in the README. | README |
| The docs do not show witnesses. | 500 | The project's explainer now shows each computed value's rule and its witness, down to the stated facts. | README |
| "Eight new facts" was never checked against her page, and only 8 of the 32 rule combinations were run. | 445–447 | The project's tests compare with her live page: 224 of 224 states, in every combination of the five rule switches. | README |
| HermiT ran only on OWL that a script built from the rows, not on the toolchain's output. | 391, 446 | The conformance harness now asks HermiT whether the generated ontology is consistent. The five rules' conclusions on the OWL engine still come from the generated rules, run by a SPARQL engine. | README |

## What the session tested, and the result

| Claim | Test | Result | Lines |
|---|---|---|---|
| Open-world behaviour is representable | Unknown values, reasoning by cases, absence kept distinct from denial, interacting unknowns, rule chaining and closure | All held. These tests are before the transcript starts; only the summary is recorded. | 141, 227–231 |
| Schema-level reasoning, restricted profile | Subclass, conjunction, disjointness and "some" restrictions, as rows and formulas, against HermiT | 169 of 169. Same unsatisfiable classes (AIApprover, BrokenGate). | 166–169 |
| Schema-level reasoning, full connectives | Disjunction, negation, "some" and "only" restrictions, against HermiT | 25 of 25. Same unsatisfiable class (Rogue). | 168–169 |
| Case reasoning with no data | "Every Agent is always Audited", with no agent in the data | True, because Human and AI are each Audited. | 170 |
| A published ontology classifies the same | The Manchester Pizza ontology (v1.5) as a rulebook, against HermiT on the published file, in the compiled rulebook and in Excel | 253 of 253 pizza classifications, 188 of 188 topping classifications, the same two unsatisfiable classes. UnclosedPizza comes out unknown on both sides. | 288–307 |
| The South Park model agrees across engines | A first rulebook read off a screenshot: compile-rulebook, TypeScript, Excel, the generated OWL rules and HermiT, in eight scenarios | All agree. With all five rules on: 8 conclusions. TypeScript and the OWL rules: 11,798 of 11,798 derived cells each. | 368–380 |
| An edit carries downstream | One fact stated and one formula's wording changed, applied to the rulebook directly | 11 stated facts, 9 conclusions; OWL rules agree on 11,798 of 11,798 cells; new wording in 16 of 16 language files. | 480–492 |

The session's closing position (255): after six attempts, no finite, design-time question was
found that the ontology stack answers and a rulebook cannot.

## Limits the session recorded with those results

- **A script wrote the candidate rows** for the schema-level tests: a mechanical cross product
  of classes, axioms and rounds. The rulebook did not generate them. (176, 237)
- **The full-connective method is exponential.** One row per combination of classes: 32 in the
  test, doubling with each class. (177)
- **Not tested at schema level:** inverse properties, number restrictions, property chains and
  datatypes. (181)
- **Circular dependencies:** one case tested ("a needs b, b needs a"). (172)
- **The hard-logic tests were small**, and the large tests were simple. (237, 265)
- **Pizza was modelled by hand.** Each defined class became a formula written to match its
  meaning. It is not a generic OWL interpreter. (312)
- **Pizza, not compared:** equivalences between defined classes, inverse and transitive
  properties, the country individuals. Counting distinct toppings was simplified. Postgres was
  not run. (313–315)
- **The scope is finite, design-time questions.** (233, 255)
- **The universal framing** (CMCC as a substrate for genetics, physics and so on) was not
  tested at all. (266)

## Defects the session reported

| Defect | Lines | Status |
|---|---|---|
| `xlsx-to-rulebook` never returns for a large workbook | 472–478 | Fixed, `cr-29-01` |
| A lookup through an empty link gives null, false or a blank-built string depending on the engine | 399 | Still there between `compile-rulebook` (null) and the generated TypeScript (empty string): 5 cells in the open-world rerun, no answer affected. The root rulebook's `cr-27-04` (open) records the OWL side. |
| Excel: a lookup into the same table is written against a single cell and returns nothing | 398 | Still there in `rulebook-to-xlsx` v2026.11.29.1336 |
| The docs describe a stored yes/no field as "True when an empty string" | 505 | Still there: this project's `rulespeak/rulespeak.md` says it of `Is Enabled`, `Is User Addable` and `Has One Current Value`. The other two misstatements were about the session's first rulebook and were not rechecked. |
| The emitter writes the logic as rules, not as native axioms (union, covering, restrictions) | 22, 30–36, 391 | Still so for this project: its generated `ontology.owl` has no inverse, symmetric, chain or disjointness axiom; the five rules are in `rules.shacl.ttl` |
| Generated OWL rules give wrong values when a field depends on itself through other rows (1,044 of 40,694 cells in the Pizza run) | 21, 311 | Changed in `rulebook-to-owl` v2026.11.28.1525: the rules mark fixed-point groups and wait for the row they read. Values not checked. The root rulebook's `cr-27-03` (open) is the related finding. |
| Generated OWL uses one fixed namespace; external IRIs are not emitted | 19, 28, 311 | Not settled: the namespace is now made from the rulebook's name and marked a placeholder in `manifest.json` |
| TRIM regex escape in the Turtle output | 20 | Not reproduced on a probe |
| Fields named `From` and `To` make `compile-rulebook` exit successfully with no output | 185 | Not reproduced on a probe (v2026.11.27.1356) |
| OWL at scale: 42% and a timeout, undiagnosed. A longer `-waitTimeout` may have been enough. | 25, 508 | Not rechecked |

Five of these rows come from `python3 session-tests/tool-checks/run.py`, which runs each
defect on a three-row probe. A defect not reproduced on a probe that small may still exist on
a larger rulebook.

## Advice the session recorded

For the audience of ontologists (110, 271–282):

- Show the result in their own tools first: a generated file that classifies in their editor
  with their reasoner.
- Use their vocabulary: "matches HermiT on these axioms", "completeness declared per concept".
- Do not pitch "open world down to its roots"; it invites the argument at lines 42–145. The
  claim the session judged defensible is that open or closed is a declared choice, per concept,
  in the model.
- Lead with the modest claim and invite counterexamples: "here are 194 questions where we match
  your reasoner; name one where we don't".
- Present it as removing assembly, not as replacing modelling.

For a public comment on her post (441–467): say plainly that you build the tool, ask whether
eight conclusions matches hers instead of asserting it, and credit her material.

## What can be checked from this repo

| Result | In this repo? |
|---|---|
| The South Park model, its engines and its agreement with her page | Yes. The tests are listed under "Does it behave like her page?" in the README. The session's own first rulebook is in [`bootstrap/`](bootstrap/). |
| The schema-level tests against HermiT (194 questions) | The session's four scripts (200–211) are not in the repo. New tests of the same claims are: [`session-tests/schema-el/`](session-tests/schema-el/) and [`session-tests/schema-alc/`](session-tests/schema-alc/). |
| The Pizza comparison | The session's rulebook, workbook and scripts (319–335) are not in the repo. A new model of the same published file is: [`session-tests/pizza/`](session-tests/pizza/). |
| The open-world tests before the transcript starts | The session's are not recorded. A new test of the same claims is: [`session-tests/open-world/`](session-tests/open-world/). |
| The tool defects | Five can be rechecked: [`session-tests/tool-checks/`](session-tests/tool-checks/). |
| The document "Making the Effortless emitters more compelling to ontologists" | No. It was a separate document (239–247). |

The session's own numbers still rest on the transcript. The claims behind them no longer do.
