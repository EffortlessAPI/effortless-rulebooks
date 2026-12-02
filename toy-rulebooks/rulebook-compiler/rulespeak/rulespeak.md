# 📘 Untitled Rulebook — Docs

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Hello Who** | A hello who is identified by its name. | — |
| Name | A defined attribute. | — |
| Introduction | Computed as “Hi... ”, followed by the name, followed by a period. | — |

<details open>
<summary>Example data</summary>

| Name | Introduction ƒ |
|---|---|
| World | Hi... World. |
| Bob | Hi... Bob. |
| All | Hi... All. |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Speaker** | A speaker is identified by its name. | — |
| Name | A defined attribute. | — |
| Phrase | A defined attribute. | _The HelloWho this speaker is._ |
| Introduction | The IFNA of the introduction of the speaker's phrase and an empty string. | _The speaker's introduction, looked up from their HelloWho._ |

<details open>
<summary>Example data</summary>

| Name | Phrase | Introduction ƒ |
|---|---|---|
| speaker-1 | world | Hi... World. |
| speaker-2 | loui | Hi... LOU. |
| speaker-3 | everyone | Hi... All. |

_ƒ marks a computed column._

</details>

## 3 Operative Rules

_Operative rules state what the business **obliges**, **prohibits**, or
advises (**should**). Structural rules come from required fields and foreign keys;
semantic rules come from the Constraints table, each keyed on a boolean the rulebook
already computes (cross-referenced as DR-N in the Definitional Rules below)._

### Structural Constraints (from the schema)

- A hello who **must** have a name.
- A speaker **must** have a name and a phrase.

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Introduction** | A hello who's introduction is computed as “Hi... ”, followed by the name, followed by a period. |
| **DR-2 Introduction** | A speaker's introduction is the IFNA of the introduction of the speaker's phrase and an empty string. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **HelloWhos.Introduction** | formula | `"Hi... " & Name & "."` |
| **Speakers.Introduction** | lookup | `Ifna(Lookup(HelloWhos.Introduction via Phrase), "")` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
