# 📘 Effortless Rulebooks — Docs

_The repo-governing rulebook: every governed project including the root, witnessed canonical project slots, consistency rules and findings, the delivery programme, the Claude skill catalog and routing graph, the root explorer plan, and legacy-runner retirement._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Metadata** | Project overview | — |
| Name | A defined attribute. | _Effortlessly Invariant Rulesbooks (ERB)_ |
| Purpose | A defined attribute. | _Host a catalog of independent Effortless projects (rulebook-examples/<project>/), each a self-contained rulebook that fully captures one domain and selects the subset of platform substrates it needs. The platform proves that a rulebook is a complete spec: given just the rulebook, any frontier LLM can answer any question about the domain or produce a faithful implementation in any language / platform._ |
| Architecture | A defined attribute. | _Catalog of N independent Effortless projects under rulebook-examples/. Each project's rulebook JSON is its own hub / durable SSoT, with input spokes (Airtable, LLM edits, admin portal) and a project-chosen subset of the platform's 15+ substrates as output spokes. The platform itself is one such project (effortless-platform/) describing ERB._ |
| Entry Point | A defined attribute. | _./start.sh boots the admin portal (web UI) — local dev experience for any rulebook project_ |
| Portal URL | A defined attribute. | _http://localhost:7777 — admin portal served by run-web-portal.sh_ |
| Proxy URL | A defined attribute. | _http://127.0.0.1:4242 — the effortless CLI's local transpiler host, serving substrate transpilers as HTTP routes_ |
| Repository Root | A defined attribute. | _effortlessly-invariant-rulesbooks/_ |
| Rulebook Domains | A defined attribute. | _Reverse relationship: all RulebookDomains rows of this project._ |
| Claude Skills | A defined attribute. | _Reverse relationship: all ClaudeSkills rows of this project._ |
| Build Phases | A defined attribute. | _Reverse relationship: delivery phases of this project._ |
| ERB Packages | A defined attribute. | _Reverse relationship: capability packages of this project._ |
| Consistency Rules | A defined attribute. | _Reverse relationship: consistency rules of this project._ |
| Mobile Nav Tabs | A defined attribute. | _Reverse relationship: mobile tabs of this project._ |
| Domain Count | The number of rulebook domains related to the project metadata. | _Order 1. Number of project containers (RulebookDomains rows) in the repo._ |
| Skill Count | The number of claude skills related to the project metadata. | _Order 1. Number of Claude skills in the catalog (including deprecated)._ |
| Consistency Rule Count | The number of consistency rules related to the project metadata. | _Order 1. Number of consistency rules governing the repo._ |
| Phase Count | The number of build phases related to the project metadata. | _Order 1. Number of delivery phases in the programme._ |
| Toy Domain Count | The total toy flag across the rulebook domains related to the project metadata. | _Order 3. Domains declared toys (Kind = toy)._ |
| Deprecated Skill Count | The total deprecated flag across the claude skills related to the project metadata. | _Order 2. Deprecated skills still modeled._ |
| Priced Phase Count | The total priced flag across the build phases related to the project metadata. | _Order 2. Phases carrying a quoted price._ |
| Story Total | The total story count across the build phases related to the project metadata. | _Order 2. All user stories across phases._ |
| Open Finding Total | The total open finding count across the consistency rules related to the project metadata. | _Order 3. Open consistency findings across every rule._ |
| Isolated Skill Count | The total isolated flag across the claude skills related to the project metadata. | _Order 3. Skills with no routing edges._ |
| Done Story Total | The total done story count across the build phases related to the project metadata. | _Order 3. Stories asserted done across all phases._ |
| Toy Share | Determined by priority: 0 if the domain count is 0; in all other cases, 100 times the toy domain count divided by the domain count rounded to 0 decimal place(s). | _Order 4. Percent of containers that are toys._ |
| Clean Domain Count | The total clean flag across the rulebook domains related to the project metadata. | _Order 4. Domains with zero open findings._ |
| Satisfied Rule Count | The total satisfied flag across the consistency rules related to the project metadata. | _Order 4. Rules with zero open findings._ |
| Cardless Domain Count | The total needs flavor flag across the rulebook domains related to the project metadata. | _Order 4. Real projects missing a flavor card._ |
| Weighted Done Total | The total weighted done sum across the build phases related to the project metadata. | _Order 4. Effort weight earned by done stories across the programme._ |
| Avg Phase Done Percent | The average done percent across the build phases related to the project metadata. | _Order 4. Mean of per-phase done percentages._ |
| Consistency Percent | Determined by priority: 0 if the domain count is 0; in all other cases, 100 times the clean domain count divided by the domain count rounded to 0 decimal place(s). | _Order 5. Percent of containers with zero open findings — the headline repo-health number._ |
| Rule Compliance Percent | Determined by priority: 0 if the consistency rule count is 0; in all other cases, 100 times the satisfied rule count divided by the consistency rule count rounded to 0 decimal place(s). | _Order 5. Percent of consistency rules fully satisfied._ |
| Shippable Tab Count | The total shippable flag across the mobile nav tabs related to the project metadata. | _Order 5. Mobile tabs whose every route is built._ |
| Healthy Skill Count | The total healthy flag across the claude skills related to the project metadata. | _Order 5. Skill catalog entries that are neither isolated nor deprecated-but-routed._ |
| Programme Progress Percent | The average weighted done percent across the build phases related to the project metadata. | _Order 5. Mean effort-weighted done percent across phases._ |
| Is Repo Consistent | True when the clean domain count is the domain count. | _Order 5. Every container is clean — the programme's exit condition._ |
| Project Layout Slots | A defined attribute. | _Reverse relationship: canonical project-shape slots._ |
| Layout Slot Count | The number of project layout slots related to the project metadata. | _Order 1. Slots in the canonical project shape._ |
| Fully Implemented Count | The total fully implemented flag across the rulebook domains related to the project metadata. | _Order 5. Governed projects that fill the full implementation contract._ |
| Legacy Runner Capabilities | A defined attribute. | _Reverse relationship: legacy-runner capabilities inventoried for this project._ |
| Runner Capability Count | The number of legacy runner capabilities related to the project metadata. | _Order 1. Legacy-runner capabilities inventoried._ |
| Decided Capability Count | The total decided flag across the legacy runner capabilities related to the project metadata. | _Order 2. Capabilities with a decision and destination._ |
| Resolved Capability Count | The total resolved flag across the legacy runner capabilities related to the project metadata. | _Order 2. Capabilities whose successor exists and is wired._ |
| Is Runner Inventory Complete | True when all of the following hold: the runner capability count is greater than 0 and the decided capability count is the runner capability count. | _Order 3. Every inventoried capability has a recorded decision and destination (US-051)._ |
| Is Runner Succession Complete | True when all of the following hold: the runner inventory complete flag is set and the resolved capability count is the runner capability count. | _Order 4. Every capability's successor exists and is wired._ |

<details open>
<summary>Example data</summary>

| Name | Purpose | Architecture | Entry Point | Portal URL | Proxy URL | Repository Root | Domain Count ƒ | Skill Count ƒ | Consistency Rule Count ƒ | Phase Count ƒ | Toy Domain Count ƒ | Deprecated Skill Count ƒ | Priced Phase Count ƒ | Story Total ƒ | Open Finding Total ƒ | Isolated Skill Count ƒ | Done Story Total ƒ | Toy Share ƒ | Clean Domain Count ƒ | Satisfied Rule Count ƒ | Cardless Domain Count ƒ | Weighted Done Total ƒ | Avg Phase Done Percent ƒ | Consistency Percent ƒ | Rule Compliance Percent ƒ | Shippable Tab Count ƒ | Healthy Skill Count ƒ | Programme Progress Percent ƒ | Is Repo Consistent ƒ | Layout Slot Count ƒ | Fully Implemented Count ƒ | Runner Capability Count ƒ | Decided Capability Count ƒ | Resolved Capability Count ƒ | Is Runner Inventory Complete ƒ | Is Runner Succession Complete ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Effortlessly Invariant Rulesbooks | One repo, one shape. Every Effortless project — showcase examples and toys alike, the legacy runner included — is laid out the same way so any effortless-rulebook-project viewer or editor can open any of them interchangeably; this rulebook records the shape, grades every project against it, and tracks the programme that makes the repo consistent. | Repo root is itself an Effortless project (effortless.json + effortless-rulebook/). rulebook-examples/<slug>/ are fully implemented projects; toy-rulebooks/<slug>/ implement a piece or two. The filesystem is authoritative; RulebookDomains mirrors it. | ./start.sh | — | — | ./ | 44.0 | 37.0 | 30.0 | 5.0 | 26.0 | 1.0 | 5.0 | 54.0 | 64.0 | 4.0 | 50.0 | 59.0 | 22.0 | 17.0 | 16.0 | 134.0 | 92.0 | 50.0 | 57.0 | 5.0 | 32.0 | 92.0 | false | 22.0 | 0.0 | 12.0 | 12.0 | 11.0 | true | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Ontology Axiom** | Positive-form invariants the project is built on. These are the load-bearing claims; if any one is dropped, the methodology no longer holds. FramingInvariants are mistakes that violate these axioms. | — |
| Name | The same as its short name. | _Order 1. Display alias (calculated). Order 1._ |
| Short Name | A defined attribute. | — |
| Statement | A defined attribute. | _The axiom in one sentence_ |
| Why | A defined attribute. | _What collapses if you give this up_ |
| Implication | A defined attribute. | _Concrete consequence for how the project is built / discussed_ |
| Status | A defined attribute. | _active \| revising \| retired_ |
| Framing Invariants | A defined attribute. | _Reverse relationship: FramingInvariants rows whose ViolatedAxiomId points here._ |
| Platform Features | A defined attribute. | _Reverse relationship: PlatformFeatures rows whose RelatedAxiomId points here._ |
| Invariant Count | The number of framing invariants related to the ontology axiom. | _Order 1. Framing invariants that cite this axiom as the one violated._ |
| Feature Count | The number of platform features related to the ontology axiom. | _Order 1. Platform features that operationalize this axiom._ |
| Is Active | True when the status is “active”. | _Order 1. The axiom is currently in force._ |
| Critical Invariant Count | The total critical flag across the framing invariants related to the ontology axiom. | _Order 2. Critical framing invariants protecting this axiom._ |
| Shipped Feature Count | The total shipped flag across the platform features related to the ontology axiom. | _Order 2. Shipped features operationalizing this axiom._ |
| Is Load Bearing | True when at least one of the following holds: the invariant count is greater than 0 or the feature count is greater than 0. | _Order 2. Something in the repo depends on this axiom explicitly._ |
| Is Well Guarded | True when all of the following hold: the load bearing flag is set and the critical invariant count is greater than 0. | _Order 3. Load-bearing and protected by at least one critical framing invariant._ |
| Guard Ratio | Determined by priority: 0 if the invariant count is 0; in all other cases, the critical invariant count divided by the invariant count rounded to 2 decimal place(s). | _Order 3. Share of its invariants that are critical._ |
| Guard State | Determined by priority: “guarded” if the well guarded flag is set; “exposed” if the load bearing flag is set; in all other cases, “dormant”. | _Order 4. guarded / exposed / dormant._ |
| Is Exposed Foundation | True when the guard state is “exposed”. | _Order 5. Load-bearing but unguarded by any critical invariant._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Short Name | Statement | Why | Implication | Status | Invariant Count ƒ | Feature Count ƒ | Is Active ƒ | Critical Invariant Count ƒ | Shipped Feature Count ƒ | Is Load Bearing ƒ | Is Well Guarded ƒ | Guard Ratio ƒ | Guard State ƒ | Is Exposed Foundation ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Rulebook is the IR | Rulebook is the IR | The rulebook JSON is the portable intermediate representation. Every other artifact is mechanically derivable from it. | If any artifact is hand-edited authoritatively, conformance no longer follows from a single source. The 'all substrates compute identically' claim depends on one IR. | Generated files are disposable; the rulebook JSON is the only file that is sacred. | active | 0.0 | 1.0 | true | 0.0 | 1.0 | true | false | 0.0 | exposed | true |
| No privileged substrate | No privileged substrate | Postgres, Airtable, Excel, Python, Go, OWL, COBOL — every substrate is a peer projection of the rulebook. None is the reference. | Privileging one substrate quietly redefines 'correct' as 'matches that substrate' instead of 'matches the rulebook', which is the actual SSoT. | Substrate properties (maturity, transpiler source, expressive completeness) are facts about implementations, not authority rankings. | active | 2.0 | 1.0 | true | 1.0 | 1.0 | true | true | 0.5 | guarded | false |
| SSoT is locally designated | SSoT is locally designated | The 'answer key' for a conformance run is whichever substrate the user designates as SSoT for that run — Airtable export, Excel workbook, hand-edited JSON, or a Postgres dump. | If the answer key is fixed, the methodology only works in one deployment mode. Locality lets the same harness validate Airtable-driven, Excel-driven, or JSON-driven projects. | Conformance reports must name the chosen SSoT for the run; trustworthy substrates witness, they do not crown. | active | 1.0 | 1.0 | true | 1.0 | 1.0 | true | true | 1.0 | guarded | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Framing Invariant** | Mistakes-to-avoid catalog. Each row is one wrong framing that has been caught and corrected, paired with the right framing and the axiom it violates. The portal surfaces these so future agents (and humans) can be re-grounded without rediscovering them. | — |
| Name | A defined attribute. | _Short title for grouping / display_ |
| Category | A defined attribute. | _substrate-equality \| ssot-locality \| hub-spoke-topology \| category-error \| fail-loud \| role-confusion \| naming \| project-catalog \| build-semantics \| dialect-binding_ |
| Wrong Framing | A defined attribute. | _The mistake verbatim_ |
| Correct Framing | A defined attribute. | _The right framing_ |
| Why | A defined attribute. | _The reasoning that anchors it_ |
| Violated Axiom ID | A defined attribute. | _FK to OntologyAxioms.AxiomId — which axiom the wrong framing violates_ |
| Severity | A defined attribute. | _critical \| important \| nuance_ |
| Example Context | A defined attribute. | _Where this came up — useful so future agents can recognise the situation_ |
| Status | A defined attribute. | _active \| retired_ |
| Is Critical | True when the severity is “critical”. | _Order 1. Severity is critical._ |
| Critical Flag | Determined by priority: 1 if the severity is “critical”; in all other cases, 0. | _Order 1. 1 when critical, else 0 — rollup carrier for per-axiom critical counts._ |
| Axiom Short Name | Taken from the linked violated axiom ID. | _Order 1. Short name of the violated axiom._ |
| Axiom is Active | True when the linked violated axiom ID is active. | _Order 2. Whether the violated axiom is still in force._ |
| Is Active Critical | True when all of the following hold: the critical flag is set and the status is “active”. | _Order 2. Critical and currently enforced._ |
| Is Enforceable | True when all of the following hold: the active critical flag is set and the axiom is active (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Active, critical, and its axiom is still in force._ |
| Axiom is Load Bearing | True when the linked violated axiom ID is load bearing. | _Order 3. Whether the violated axiom is load-bearing._ |
| Enforcement State | Determined by priority: “enforced” if the enforceable flag is set; “advisory” if the axiom is load bearing (a missing value counts as false); in all other cases, “orphan”. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 4. enforced / advisory / orphan._ |
| Needs Attention | True when the enforcement state is “orphan”. | _Order 5. Cites an axiom nothing else depends on._ |

<details open>
<summary>Example data</summary>

| Name | Category | Wrong Framing | Correct Framing | Why | Severity | Example Context | Status | Is Critical ƒ | Critical Flag ƒ | Axiom Short Name ƒ | Axiom is Active ƒ | Is Active Critical ƒ | Is Enforceable ƒ | Axiom is Load Bearing ƒ | Enforcement State ƒ | Needs Attention ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Postgres is the reference substrate | substrate-equality | Postgres is the reference substrate with no expressive gaps; other substrates are demonstrations with gaps relative to it. | Postgres is one of N peer substrates. It happens to have few expressive gaps in practice, which makes it a convenient witness — but witnessing is not the same as crowning. | Calling Postgres 'the reference' redefines 'correct' as 'matches Postgres'. The actual SSoT is the rulebook (or the user-designated answer-key substrate for that run). Postgres being trustworthy doesn't make it privileged. | critical | Said by Claude when describing the repo on 2026-05-25. Caught by user in the same turn. | active | true | 1.0 | No privileged substrate | true | true | true | true | enforced | false |
| The rulebook JSON is always the SSoT | ssot-locality | The rulebook JSON file is the single source of truth in every deployment. | The rulebook is the portable IR. The SSoT for a given conformance run is whichever spoke the user designates — Airtable export, Excel workbook, hand-edited JSON, etc. If Airtable is the SSoT, the rulebook JSON is downstream from it. | Treating the JSON as universally authoritative ignores that input spokes can BE the SSoT. The framework supports several deployment modes; only one of them has the JSON as primary. | critical | Implicit in any phrasing like 'the JSON is the SSoT, period' without naming the deployment mode. | active | true | 1.0 | SSoT is locally designated | true | true | true | true | enforced | false |
| IsProduction = trustworthy | substrate-equality | Substrates with IsProduction=true (Postgres, Excel, Entity Framework) are the trustworthy ones; the others are proof-of-concept. | 'Production' here means 'backed by an officially-licensed transpiler' — a fact about who built the generator, not about whether the substrate computes correctly. Trustworthiness is measured by passing the conformance tests. | Using one column to mean both 'authorized vendor built it' AND 'we trust its output' conflates provenance with correctness. They are independent properties; conformance is what proves correctness. | important | The original ExecutionSubstrates.IsProduction column collapses these two meanings. | active | false | 0.0 | No privileged substrate | true | false | false | true | advisory | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Platform Feature** | The catalog of distinctive features the ERB platform offers. The rulebook is the formal SSoT for this list; the repo's README and per-feature README files MUST conform to these rows. Each feature has a one-line summary (the elevator pitch), a Tier (headline vs additional), a Priority (sort order within tier), and a ReadmeFilePath (where the long-form explanation lives — even if it's still a stub). IsReadmeStub is calculated so 'which READMEs are still missing' is a queryable fact, not a tribal one. Many features reference an OntologyAxiom — that's the axiom the feature operationalizes. | — |
| Name | A defined attribute. | _Full feature name as it appears in headings_ |
| Short Name | A defined attribute. | _Short identifier for cross-references (e.g. 'ADP', 'Hub-and-Spoke')_ |
| Tier | A defined attribute. | _headline \| additional — drives the two README sections_ |
| Priority | A defined attribute. | _Sort order within tier (lower = higher up)_ |
| One Line Summary | A defined attribute. | _The elevator pitch — one sentence, no clauses about hypotheticals_ |
| Readme File Path | A defined attribute. | _Path to the per-feature README, relative to repo root. Hand-maintained but MUST conform to this row._ |
| Readme Stub Content | A defined attribute. | _The placeholder one-sentence body that ships in the README until it's fleshed out. Lets us hand-maintain READMEs while keeping the rulebook authoritative for the seed content._ |
| Readme Length | A defined attribute. | _Best-known character count of the README file on disk. Populated by a tooling pass; null means 'not yet measured'. Used to compute IsReadmeStub._ |
| Related Axiom ID | A defined attribute. | _FK to OntologyAxioms.AxiomId — the axiom this feature operationalizes (if any)_ |
| Status | A defined attribute. | _shipped \| partial \| planned — current implementation status_ |
| Is Readme Stub | True when the readme length (a missing value counts as 0) is less than 400. | _Order 1. True if the README is still a placeholder (ReadmeLength null or < 400 chars). Makes missing READMEs a first-class query._ |
| Is Headline | True when the tier is “headline”. | _Order 1. Feature sits in the headline tier._ |
| Is Shipped | True when the status is “shipped”. | _Order 1. Feature status is shipped._ |
| Shipped Flag | Determined by priority: 1 if the status is “shipped”; in all other cases, 0. | _Order 1. 1 when shipped, else 0 — rollup carrier._ |
| Axiom Short Name | Taken from the linked related axiom ID. | _Order 1. Short name of the related axiom._ |
| Needs Readme Work | True when all of the following hold: the shipped flag is set and the readme stub flag is set. | _Order 2. Shipped but its README is still a stub._ |
| Axiom Invariant Count | Taken from the linked related axiom ID. | _Order 2. How many framing invariants guard the related axiom._ |
| Axiom is Load Bearing | True when the linked related axiom ID is load bearing. | _Order 3. Whether the related axiom is load-bearing._ |
| Is Headline Gap | True when all of the following hold: the headline flag is set and the needs readme work flag is set. | _Order 3. Headline feature whose README still needs work._ |
| Doc State | Determined by priority: “headline-gap” if the headline gap flag is set; “gap” if the needs readme work flag is set; “documented” if the shipped flag is set; in all other cases, “pending”. | _Order 4. headline-gap / gap / documented / pending._ |
| Is Axiom Backed | True when all of the following hold: the axiom is load bearing (a missing value counts as false) and the shipped flag is set. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 4. Shipped and tied to a load-bearing axiom._ |
| Is Showcase Feature | True when all of the following hold: the axiom backed flag is set and the doc state is “documented”. | _Order 5. Shipped, documented and axiom-backed._ |

<details open>
<summary>Example data</summary>

| Name | Short Name | Tier | Priority | One Line Summary | Readme File Path | Readme Stub Content | Readme Length | Status | Is Readme Stub ƒ | Is Headline ƒ | Is Shipped ƒ | Shipped Flag ƒ | Axiom Short Name ƒ | Needs Readme Work ƒ | Axiom Invariant Count ƒ | Axiom is Load Bearing ƒ | Is Headline Gap ƒ | Doc State ƒ | Is Axiom Backed ƒ | Is Showcase Feature ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Abstract Derivative Percentage (ADP) | ADP | headline | 10 | A first-class, measurable percentage of any ERB project that is derivative (mechanically rebuildable) vs. hand-written — `effortless -clean` deletes everything derivative, build restores it, and the LOC delta is the ADP. | docs/features/README.ADP.md | ADP draws a bright red line between Derivative Code (rebuildable on demand) and Hand Code (would be permanently lost without backup). Measured as (LOC_before_cleanall - LOC_after_cleanall) / LOC_before_cleanall. A pure scaffold starts at ~100%; a typical ERB project lands at 60-80%. | — | shipped | true | true | true | 1.0 | Rulebook is the IR | true | 0.0 | true | true | headline-gap | true | false |
| effortless -clean / implicit clean before build | Clean | headline | 20 | `effortless -clean` removes every file whose OverwriteMode is ALWAYS, plus every NEVER-mode file that still matches the original generator output — both are Derivative Code by definition. Every build runs this implicitly first, so 'following along' is the default. | docs/features/README.clean.md | Clean is the mechanism that lets ADP be measured. OverwriteMode=ALWAYS files are always derivative; OverwriteMode=NEVER files are derivative as long as their content still matches the generator output. Once a NEVER file is customized, it crosses into Hand Code and clean leaves it alone. | — | shipped | true | true | true | 1.0 | Build is convergent, not additive | true | 1.0 | true | true | headline-gap | true | false |
| Rulebook as IR / Hub-and-Spoke Topology | Hub-and-Spoke | headline | 30 | The rulebook JSON is the hub; every input (Airtable, LLM, admin portal, hand edits) and every output (Postgres, Python, Go, Excel, OWL, …) is a spoke. Spokes never talk to each other — they all route through the rulebook, eliminating the n×n integration problem. | docs/features/README.hub-and-spoke.md | The topology IS the architecture: one durable IR, N peer spokes. Generated artifacts are projections of the rulebook, never accumulations. | — | shipped | true | true | true | 1.0 | Hub-and-spoke topology | true | 0.0 | true | true | headline-gap | true | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Source Spoke** | Peer input spokes that can write into effortless-rulebook.json. The rulebook JSON is the durable SSoT; these are interchangeable sources. | — |
| Name | A defined attribute. | — |
| Kind | A defined attribute. | _airtable \| admin-portal \| llm-direct \| manual-json \| reverse-sync_ |
| Direction | A defined attribute. | _input (writes into rulebook) \| output (reads from rulebook) \| bidirectional_ |
| Required | A defined attribute. | _False for all input spokes — any one is sufficient, none is required_ |
| Purpose | A defined attribute. | — |
| Authority | A defined attribute. | _On conflict, the rulebook JSON wins; spokes are the editors, not the SSoT_ |
| Is Bidirectional | True when the direction is “bidirectional”. | _Order 1. Spoke both reads and writes the hub._ |
| Is Optional | True when the required flag is not set. | _Order 1. Spoke is optional for a working project._ |
| Is Optional Bidirectional | True when all of the following hold: the optional flag is set and the bidirectional flag is set. | _Order 2. An optional editing surface that also writes back._ |
| Spoke Kind | Determined by priority: “editing-surface” if the optional bidirectional flag is set; “required-sync” if the bidirectional flag is set; in all other cases, “one-way”. | _Order 3. editing-surface / required-sync / one-way._ |
| Is Advertised Surface | True when all of the following hold: the spoke kind is “editing-surface” and the required flag is not set. | _Order 4. Optional editing surface the docs may advertise._ |
| Surface Label | Determined by priority: the name, followed by “ (optional surface)” if the advertised surface flag is set; in all other cases, the name. | _Order 5. Display label noting optional editing surfaces._ |

<details open>
<summary>Example data</summary>

| Name | Kind | Direction | Required | Purpose | Authority | Is Bidirectional ƒ | Is Optional ƒ | Is Optional Bidirectional ƒ | Spoke Kind ƒ | Is Advertised Surface ƒ | Surface Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Admin Portal (Postgres editor) | admin-portal | bidirectional | false | Local web UI; edits flow through Postgres for real-time UX, write-through to rulebook JSON on every save. Primary developer experience. | Rulebook JSON is durable SSoT; Postgres is the live editor only and can be dropped/rebuilt from JSON at any time. | true | true | true | editing-surface | true | Admin Portal (Postgres editor) (optional surface) |
| Airtable (airtable-to-rulebook) | airtable | input | false | Official Effortless tool: pull schema + data from an Airtable base into the rulebook JSON. Optional input spoke (was the historical HEAD). | Rulebook JSON wins; reverse-sync is a separate spoke. | false | true | false | one-way | false | Airtable (airtable-to-rulebook) |
| Reverse Sync (rulebook-to-airtable) | reverse-sync | output | false | Push rulebook JSON edits back to an Airtable base for human review | Output only; never reads from Airtable. | false | true | false | one-way | false | Reverse Sync (rulebook-to-airtable) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Domain** | Customer ontologies: each domain has its own rulebook + substrate generation. Domains form a TREE — ParentDomainId links a more-elaborate domain back to the simpler one it grew out of (e.g. Talisman ADVANCED ← Talisman BASIC). The UI uses this to present related rulebooks as a set rather than a flat list, and to drive 'next step in the progression' navigation. | — |
| Area | A defined attribute. | _Witnessed physical container: root, rulebook-examples, or toy-rulebooks. Classification is derived separately._ |
| Kind | A defined attribute. | _Declared classification: root \| toy \| example. A toy is a statement of intent (a small teaching rulebook), not a count of files; change this value to re-classify a project. The folder it lives in is witnessed separately as Area._ |
| Is Intentional Exception | A defined attribute. | _True only for the two doctrine-sanctioned containers that deliberately carry no rulebook (naked-claude-vs-effortless-claude, volunteer-shift-scheduler-demo)._ |
| Name | The same as its domain name. | _Order 1. Display alias (calculated). Order 1._ |
| Domain Name | A defined attribute. | — |
| Relative Path | A defined attribute. | _rulebook-examples/{domain}/ — each domain is a self-contained Effortless project_ |
| Rulebook Path | A defined attribute. | _Path to effortless-rulebook.json within domain_ |
| Complexity Level | A defined attribute. | _minimal, moderate, advanced, or philosophical_ |
| Table Count | A defined attribute. | — |
| Key Features | A defined attribute. | _Comma-separated: string concat, relationships, aggregations, IF logic, meta-ontology, etc._ |
| Purpose | A defined attribute. | — |
| Parent Domain ID | A defined attribute. | _FK to RulebookDomains.DomainId — the simpler domain this one was derived from / builds on. Null for root-level demos (independent starting points). Lets the UI present rulebooks as a tree of related domains._ |
| Progression Note | A defined attribute. | _One sentence describing what this domain ADDS over its parent — the specific concept the progression is meant to demonstrate at this step._ |
| Child Domains | A defined attribute. | _Reverse relationship: RulebookDomains rows whose ParentDomainId points here._ |
| Demo Narratives | A defined attribute. | _Reverse relationship: DemoNarratives rows whose RelatedDomainId points here._ |
| Flavor Cards | A defined attribute. | _Reverse relationship: flavor cards describing this domain._ |
| Project | A defined attribute. | _FK to ProjectMetadata — roots this catalog row to the platform row so repo-wide rollups exist on one dashboard record._ |
| Consistency Findings | A defined attribute. | _Reverse relationship: findings against this domain._ |
| Slug | Computed as 8 character(s) of the domain ID starting at position 200. | _Order 1. Directory slug parsed from the slug-keyed DomainId (domain-<slug>)._ |
| Is Toy | True when the kind is “toy”. | _Order 1. Declared as a toy (Kind = toy)._ |
| Toy Flag | Determined by priority: 1 if the toy flag is set; in all other cases, 0. | _Order 2. 1 for declared toys — rollup carrier._ |
| Has Rulebook | True when the rulebook path has a value. | _Order 1. A rulebook file exists for this container._ |
| Finding Count | The number of consistency findings related to the rulebook domain. | _Order 1. Consistency findings ever recorded against this domain (any status)._ |
| Flavor Card Count | The number of rulebook flavors related to the rulebook domain. | _Order 1. Flavor cards describing this domain._ |
| Child Domain Count | The number of rulebook domains related to the rulebook domain. | _Order 1. Domains that name this one as progression parent._ |
| Expected Rulebook Path | Computed as the relative path, followed by “effortless-rulebook/”, followed by the slug, followed by “-rulebook.json”. | _Order 2. Where the rulebook should live under the canonical layout._ |
| Open Finding Count | The total open flag across the consistency findings related to the rulebook domain. | _Order 2. Open findings against this domain._ |
| Has Flavor Card | True when the flavor card count is greater than 0. | _Order 2. At least one flavor card describes this domain._ |
| Is Progression Root | True when all of the following hold: the parent domain ID is blank and the child domain count is greater than 0. | _Order 2. Root of a progression tree._ |
| Is Standard Layout | True when at least one of the following holds: the rulebook path (a missing value counts as an empty string) is the expected rulebook path or the rulebook path (a missing value counts as an empty string) is the relative path, followed by “effortless-rulebook/effortless-rulebook.json”. | _Order 3. Rulebook sits in effortless-rulebook/ under either accepted filename._ |
| Is Fully Consistent | True when the open finding count is 0. | _Order 3. No open consistency findings._ |
| Clean Flag | Determined by priority: 1 if the open finding count is 0; in all other cases, 0. | _Order 3. 1 when fully consistent — rollup carrier._ |
| Consistency Grade | Determined by priority: “clean” if the open finding count is 0; “minor” if the open finding count is at most 2; in all other cases, “major”. | _Order 3. clean / minor / major by open findings._ |
| Needs Flavor Card | True when all of the following hold: the area is not “root”; the intentional exception flag is not set; and the flavor card flag is not set. | _Order 3. Real project with no catalog card._ |
| Needs Flavor Flag | Determined by priority: 1 if all of the following hold: the area is not “root”; the intentional exception flag is not set; and the flavor card flag is not set; in all other cases, 0. | _Order 3. 1 when a card is missing — rollup carrier._ |
| Layout Flag | Determined by priority: 1 if the standard layout flag is set; in all other cases, 0. | _Order 4. 1 when the rulebook is at the canonical path — rollup carrier._ |
| Conformance Score | Computed as the count of the following that hold: the fully consistent flag is set; the standard layout flag is set; the flavor card flag is set; and the rulebook flag is set. | _Order 4. Consistent + canonical layout + flavor card + rulebook present (0-4)._ |
| Is Showcase Ready | True when all of the following hold: the fully consistent flag is set; the standard layout flag is set; and the toy flag is not set. | _Order 4. A clean, canonical, non-toy demo fit for the front page._ |
| Conformance Band | Determined by priority: “exemplary” if the conformance score is 4; “acceptable” if the conformance score is at least 2; in all other cases, “needs-work”. | _Order 5. exemplary / acceptable / needs-work._ |
| Showcase Flag | Determined by priority: 1 if the showcase ready flag is set; in all other cases, 0. | _Order 5. 1 when showcase-ready — rollup carrier._ |
| Slot Witnesses | A defined attribute. | _Reverse relationship: canonical slot witnesses for this project._ |
| Conformance Runs | A defined attribute. | _Reverse relationship: cross-substrate conformance harness runs recorded against this project._ |
| Slot Witness Count | The number of project slot witnesses related to the rulebook domain. | _Order 1. Canonical slots scanned for this project._ |
| Conformance Run Count | The number of conformance runs related to the rulebook domain. | _Order 1b. Conformance harness runs recorded against this project._ |
| Present Slot Count | The total present flag across the project slot witnesses related to the rulebook domain. | _Order 2. Canonical slots this project currently fills._ |
| Implementation Gap Count | The total implementation gap flag across the project slot witnesses related to the rulebook domain. | _Order 3. Slots absent from a fully implemented root/example contract._ |
| Universal Gap Count | The total universal gap flag across the project slot witnesses related to the rulebook domain. | _Order 3. Universal project slots currently absent._ |
| Slot Coverage Percent | Determined by priority: 0 if the slot witness count is 0; in all other cases, 100 times the present slot count divided by the slot witness count rounded to 0 decimal place(s). | _Order 3. Percent of all canonical slots currently filled._ |
| Required Slot Count | The total required here flag across the project slot witnesses related to the rulebook domain. | _Order 4. Slots required for this project's physical area._ |
| Required Present Count | The total required present flag across the project slot witnesses related to the rulebook domain. | _Order 4. Required-here slots currently present._ |
| Required Gap Count | The total gap flag across the project slot witnesses related to the rulebook domain. | _Order 4. Required-here slots currently absent._ |
| Is Fully Implemented | True when all of the following hold: the implementation gap count is 0 and the intentional exception flag is not set. | _Order 4. The root/example-complete contract is fully witnessed._ |
| Fully Implemented Flag | Determined by priority: 1 if all of the following hold: the implementation gap count is 0 and the intentional exception flag is not set; in all other cases, 0. | _Order 4. 1 when fully implemented._ |
| Required Slot Coverage Percent | Determined by priority: 100 if the required slot count is 0; in all other cases, 100 times the required present count divided by the required slot count rounded to 0 decimal place(s). | _Order 5. Percent of slots required for this physical area that are present._ |
| Expected Area | Determined by priority: “root” if the kind is “root”; “toy-rulebooks” if the toy flag is set; in all other cases, “rulebook-examples”. | _Order 2. Folder implied by the declared Kind._ |
| Is Misfiled | True when all of the following hold: the intentional exception flag is not set and the area is not the expected area. | _Order 3. The physical folder disagrees with the declared Kind._ |
| Readiness State | Determined by priority: “intentional-exception” if the intentional exception flag is set; “root-ready” if the fully implemented flag is set, in all other cases “root-incomplete” if the kind is “root”; “toy” if the toy flag is set; “example-ready” if the fully implemented flag is set; in all other cases, “example-incomplete”. | _Order 5. intentional-exception \| root-ready \| root-incomplete \| toy \| example-ready \| example-incomplete. Toy/example is declared (Kind); ready/incomplete is witnessed._ |
| Launch Profiles | A defined attribute. | _Reverse relationship: explicit launch instructions for this governed row._ |
| Test Suites | A defined attribute. | _Reverse relationship: registered test suites that target this project._ |
| Corpus Domain Runs | A defined attribute. | _Reverse relationship: every corpus-run attempt against this project._ |
| Test Suite Count | The number of test suites related to the rulebook domain. | _Order 1. Registered test suites targeting this project._ |
| Runnable Suite Count | The total runnable flag across the test suites related to the rulebook domain. | _Order 2. Suites that are registered AND have their prerequisites on disk._ |
| Gradable Suite Count | The total gradable flag across the test suites related to the rulebook domain. | _Order 2. Suites that can produce a meaningful conformance score today._ |
| Corpus Attempt Count | The number of corpus domain runs related to the rulebook domain. | _Order 1. Corpus-run attempts recorded against this project, all time._ |
| Latest Attempt Count | The total latest attempt flag across the corpus domain runs related to the rulebook domain. | _Order 3. Attempts against this project in the latest fan-out (0 when it was not selected)._ |
| Latest Green Count | The total latest green flag across the corpus domain runs related to the rulebook domain. | _Order 3. Green attempts against this project in the latest fan-out._ |
| Latest Fully Green Count | The total latest fully green flag across the corpus domain runs related to the rulebook domain. | _Order 3. Built-and-graded-green attempts against this project in the latest fan-out._ |
| Is Green in Latest Corpus Run | True when the latest green count is greater than 0. | _Order 4. This project came back green in the most recent fan-out._ |
| Corpus Test State | Determined by priority: “not-run” if the latest attempt count is 0; “fully-green” if the latest fully green count is greater than 0; “green” if the latest green count is greater than 0; in all other cases, “red”. | _Order 4. not-run \| green \| fully-green \| red — this project's standing in the latest fan-out._ |

<details open>
<summary>Example data</summary>

| Area | Kind | Is Intentional Exception | Name ƒ | Domain Name | Relative Path | Rulebook Path | Complexity Level | Table Count | Key Features | Purpose | Progression Note | Slug ƒ | Is Toy ƒ | Toy Flag ƒ | Has Rulebook ƒ | Finding Count ƒ | Flavor Card Count ƒ | Child Domain Count ƒ | Expected Rulebook Path ƒ | Open Finding Count ƒ | Has Flavor Card ƒ | Is Progression Root ƒ | Is Standard Layout ƒ | Is Fully Consistent ƒ | Clean Flag ƒ | Consistency Grade ƒ | Needs Flavor Card ƒ | Needs Flavor Flag ƒ | Layout Flag ƒ | Conformance Score ƒ | Is Showcase Ready ƒ | Conformance Band ƒ | Showcase Flag ƒ | Slot Witness Count ƒ | Conformance Run Count ƒ | Present Slot Count ƒ | Implementation Gap Count ƒ | Universal Gap Count ƒ | Slot Coverage Percent ƒ | Required Slot Count ƒ | Required Present Count ƒ | Required Gap Count ƒ | Is Fully Implemented ƒ | Fully Implemented Flag ƒ | Required Slot Coverage Percent ƒ | Expected Area ƒ | Is Misfiled ƒ | Readiness State ƒ | Test Suite Count ƒ | Runnable Suite Count ƒ | Gradable Suite Count ƒ | Corpus Attempt Count ƒ | Latest Attempt Count ƒ | Latest Green Count ƒ | Latest Fully Green Count ƒ | Is Green in Latest Corpus Run ƒ | Corpus Test State ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| toy-rulebooks | toy | false | ACME Corporation | ACME Corporation | toy-rulebooks/acme-corporation/ | toy-rulebooks/acme-corporation/effortless-rulebook/acme-corporation-rulebook.json | advanced | 6 | Hub promotion candidate; demonstrates rulebook-first workflow | Enterprise demo: ACME Corp operations | Independent root for the ACME enterprise progression. Targets all 15+ substrates; serves as the wide-coverage demo for license-quality transpilers. | acme-corporation | true | 1.0 | true | 1.0 | 1.0 | 1.0 | toy-rulebooks/acme-corporation/effortless-rulebook/acme-corporation-rulebook.json | 0.0 | true | true | true | true | 1.0 | clean | false | 0.0 | 1.0 | 4.0 | false | exemplary | 0.0 | 22.0 | 8.0 | 17.0 | 2.0 | 0.0 | 77.0 | 13.0 | 13.0 | 0.0 | false | 0.0 | 100.0 | toy-rulebooks | false | toy | 1.0 | 1.0 | 1.0 | 9.0 | 1.0 | 1.0 | 1.0 | true | fully-green |
| toy-rulebooks | toy | false | ACME LLC | ACME LLC | toy-rulebooks/acme-llc/ | toy-rulebooks/acme-llc/effortless-rulebook/acme-llc-rulebook.json | advanced | 4 | Hub promotion candidate; demonstrates rulebook-first workflow | Enterprise demo: ACME LLC operations | Smaller-scope variant of ACME Corporation — same enterprise universe, narrower operational slice. Demonstrates rulebook reuse across related but distinct legal entities. | acme-llc | true | 1.0 | true | 4.0 | 1.0 | 0.0 | toy-rulebooks/acme-llc/effortless-rulebook/acme-llc-rulebook.json | 2.0 | true | false | true | false | 0.0 | minor | false | 0.0 | 1.0 | 3.0 | false | acceptable | 0.0 | 22.0 | 13.0 | 15.0 | 4.0 | 2.0 | 68.0 | 13.0 | 11.0 | 2.0 | false | 0.0 | 85.0 | toy-rulebooks | false | toy | 1.0 | 1.0 | 1.0 | 10.0 | 1.0 | 1.0 | 1.0 | true | fully-green |
| rulebook-examples | example | false | Causal Autoimmune Architecture | Causal Autoimmune Architecture | rulebook-examples/causal-autoimmune-architecture/ | rulebook-examples/causal-autoimmune-architecture/effortless-rulebook/effortless-rulebook.json | advanced | 39 | — | Systems-medicine ontology: causal chains in autoimmune architecture with OWL + Postgres substrates and a German rulespeak track. | — | causal-autoimmune-architecture | false | 0.0 | true | 10.0 | 0.0 | 0.0 | rulebook-examples/causal-autoimmune-architecture/effortless-rulebook/causal-autoimmune-architecture-rulebook.json | 1.0 | false | false | true | false | 0.0 | minor | true | 1.0 | 1.0 | 2.0 | false | acceptable | 0.0 | 22.0 | 11.0 | 19.0 | 1.0 | 0.0 | 86.0 | 17.0 | 16.0 | 1.0 | false | 0.0 | 94.0 | rulebook-examples | false | example-incomplete | 1.0 | 1.0 | 1.0 | 11.0 | 1.0 | 1.0 | 1.0 | true | fully-green |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Launch Profile** | One explicit launch contract for every governed project or intentional container. | — |
| Domain | A defined attribute. | _FK to the governed repository project._ |
| Working Directory | A defined attribute. | _Exact repository-relative working directory._ |
| Start Command | A defined attribute. | _Exact command a visitor runs from WorkingDirectory._ |
| Experience Description | A defined attribute. | _What the launch command starts._ |
| Prerequisite Notes | A defined attribute. | _Explicit setup or dependency requirements._ |
| Experience Kind | A defined attribute. | _web \| editor \| rulespeak \| rulebook \| cli._ |
| Is Start Required | A defined attribute. | _False only for intentional non-project containers._ |
| Requires Local URL | A defined attribute. | _Whether this experience must expose a localhost URL._ |
| Name | Computed as the domain, followed by “ launch”. | _Order 1. Human display alias._ |
| Local Services | A defined attribute. | _Reverse relationship: localhost services started by this profile._ |
| Primary Service Count | The total is primary flag across the project local services related to the project launch profile. | _Order 1. Number of services marked primary._ |
| Service Count | The number of project local services related to the project launch profile. | _Order 1. Number of modeled localhost services._ |
| Has Complete Instructions | True when all of the following hold: the working directory has a value; the start command has a value; and the experience description has a value. | _Order 1. Working directory, command, and experience are explicit._ |
| Has Primary Service | True when the primary service count is 1. | _Order 2. Exactly one local service is primary._ |
| Is Launch Contract Complete | True when all of the following hold: the complete instructions flag is set and at least one of the following holds: the requires local URL flag is not set or the primary service flag is set. | _Order 3. Instructions are complete and URL-bearing experiences have one primary service._ |

<details open>
<summary>Example data</summary>

| Working Directory | Start Command | Experience Description | Prerequisite Notes | Experience Kind | Is Start Required | Requires Local URL | Name ƒ | Primary Service Count ƒ | Service Count ƒ | Has Complete Instructions ƒ | Has Primary Service ƒ | Is Launch Contract Complete ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| toy-rulebooks/acme-corporation | ./start.sh | Generated RuleSpeak documentation | Python 3, lsof, and the named authoritative artifact are required. | rulespeak | true | true | domain-acme-corporation launch | 1.0 | 1.0 | true | true | true |
| toy-rulebooks/acme-llc | ./start.sh | Generated RuleSpeak documentation | Python 3, lsof, and the named authoritative artifact are required. | rulespeak | true | true | domain-acme-llc launch | 1.0 | 1.0 | true | true | true |
| rulebook-examples/causal-autoimmune-architecture | ./start.sh | Witnessed autoimmune inference harness and patient diagnosis console | Run from the named project directory; the launcher reports every missing command, database, or artifact. | web | true | true | domain-causal-autoimmune-architecture launch | 1.0 | 1.0 | true | true | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Local Service** | Explicit localhost services and health endpoints owned by project launch profiles. | — |
| Launch Profile | A defined attribute. | _FK to the launch profile that owns this service._ |
| Service Role | A defined attribute. | _primary \| editor-ui \| editor-api._ |
| Local URL | A defined attribute. | _Explicit localhost URL exposed by the service._ |
| Health URL | A defined attribute. | _Explicit localhost URL used to confirm reachability._ |
| Sort Order | A defined attribute. | _Display order within the launch profile._ |
| Is Primary Flag | A defined attribute. | _1 only for the profile's primary visitor experience._ |
| Name | Computed as the launch profile, followed by a space, followed by the service role. | _Order 1. Human display alias._ |
| Has Health URL | True when the health URL has a value. | _Order 1. A health URL is explicitly modeled._ |
| Is Http Service | True when at least one of the following holds: the first 7 character(s) of the local URL is “http://” or the first 8 character(s) of the local URL is “https://”. | _Order 1. The service uses local HTTP._ |
| Is Complete | True when all of the following hold: the local URL has a value and the health URL has a value. | _Order 1. Both launch and health URLs are explicit._ |

<details open>
<summary>Example data</summary>

| Service Role | Local URL | Health URL | Sort Order | Is Primary Flag | Name ƒ | Has Health URL ƒ | Is Http Service ƒ | Is Complete ƒ |
|---|---|---|---|---|---|---|---|---|
| primary | http://localhost:43200/rulespeak.md | http://localhost:43200/rulespeak.md | 1 | 1 | launch-domain-acme-corporation primary | true | true | true |
| primary | http://localhost:43201/rulespeak.html | http://localhost:43201/rulespeak.html | 1 | 1 | launch-domain-acme-llc primary | true | true | true |
| primary | http://localhost:6348 | http://localhost:6347/api/health | 1 | 1 | launch-domain-causal-autoimmune-architecture primary | true | true | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Legacy Runner Capability** | Succession ledger for the legacy-runner promotion and its 2026-09-07 reversal. legacy-runner/ was a transitional staging area (2026-08-30 to 2026-09-07) for the root platform infrastructure (orchestrator, transpiler bus, execution substrates, conformance harness); it no longer exists as a directory, and that infrastructure is root infrastructure again. Each row records the capability, the original promote/separate/replace/retire decision, and — where the decision was reversed — an honest new decision and rationale. The admin portal capability was retired outright (deleted, not restored); every other reversed row is restored to root. | — |
| Name | The same as its title. | _Order 1. Display alias (calculated)._ |
| Title | A defined attribute. | _Capability name._ |
| Runner Path | A defined attribute. | _Where the capability lives inside legacy-runner/._ |
| Summary | A defined attribute. | _What the capability does._ |
| Decision | A defined attribute. | _promote \| separate \| replace \| retire._ |
| Destination | A defined attribute. | _Who owns the behavior after retirement, or why nothing needs to._ |
| Rationale | A defined attribute. | _Why this decision._ |
| Status | A defined attribute. | _decided \| in-progress \| done. done means the successor exists and is wired; the runner keeps its copy regardless._ |
| Dependents | A defined attribute. | _Known consumers that must be repointed before removal._ |
| Project | A defined attribute. | _FK to ProjectMetadata._ |
| Is Decided | True when all of the following hold: the decision has a value and the destination has a value. | _Order 1. A decision and a destination are both recorded._ |
| Decided Flag | Determined by priority: 1 if all of the following hold: the decision has a value and the destination has a value; in all other cases, 0. | _Order 1. 1 when decided — rollup carrier._ |
| Is Kept | True when at least one of the following holds: the decision is “promote” or the decision is “separate”. | _Order 1. The platform still needs the behavior (promote or separate)._ |
| Is Resolved | True when the status is “done”. | _Order 1. The decision has been carried out._ |
| Resolved Flag | Determined by priority: 1 if the status is “done”; in all other cases, 0. | _Order 1. 1 when resolved — rollup carrier._ |
| Capability State | Determined by priority: “undecided” if the decided flag is not set; “resolved” if the resolved flag is set; in all other cases, “decided”. | _Order 2. undecided / decided / resolved._ |
| Capability Label | Computed as the title, followed by “ [”, followed by the decision, followed by “]”. | _Order 1. Display label with decision._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Runner Path | Summary | Decision | Destination | Rationale | Status | Dependents | Is Decided ƒ | Decided Flag ƒ | Is Kept ƒ | Is Resolved ƒ | Resolved Flag ƒ | Capability State ƒ | Capability Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Admin portal | Admin portal | admin-portal/ | Two-rulebook web editor on :7777 with users, roles, navigation, screens and APIs modeled in the runner rulebook. | replace | Generated effortless-rulebook-editor (:42442, :42441) plus the root explorer (:42440). | The generated editor edits any rulebook with zero bespoke code and the explorer covers discovery and guidance; the portal's overlay contradicts one-rulebook-per-project. | done | None outside the runner. Root start.sh has no dependency on it (US-052-ac1). | true | 1.0 | false | true | 1.0 | resolved | Admin portal [replace] |
| Cross-project build tooling | Cross-project build tooling | orchestration/build-all-domains.sh, orchestration/build-status-report.py, devops/buildall.sh | Loops over every domain running effortless build and writes a status report. | replace | scripts/scan-project-slots.py with ProjectSlotWitnesses / ConsistencyFindings views and the generated progress report. | Repository status is now derived from witnessed slots and finding rows rather than a build loop's log. | done | None. | true | 1.0 | false | true | 1.0 | resolved | Cross-project build tooling [replace] |
| CLI orchestration menu | CLI orchestration menu | start.sh, orchestration/orchestrate.sh, run-web-portal.sh, run-in-docker.sh, docker-compose.yml, Dockerfile | Interactive menu that picks an active domain, builds it, runs substrates and launches the portal. | restore | Is the root's own ./start.sh default (no flag needed); ./start.sh --portal launches the React explorer as the secondary web view. | 2026-09-07: reversed. The CLI menu is not a legacy artifact kept alongside a newer default — it IS the new root's default entry point again. The React explorer remains real and useful as the --portal view, but the menu leads. | done | None outside the runner. | true | 1.0 | false | true | 1.0 | resolved | CLI orchestration menu [restore] |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Conformance Run** | One row per invocation of the cross-substrate conformance harness (orchestration/test-orchestrator.py) against a governed project. Imported by scripts/run-conformance.py from that project's testing/_substrate_results.json. | — |
| Name | The same as its conformance run ID. | _Order 1. Display alias (calculated)._ |
| Domain | A defined attribute. | _FK to the governed project this run tested._ |
| Ran on | A defined attribute. | _ISO-8601 timestamp when the harness run was imported._ |
| Raw Results JSON | A defined attribute. | _JSON-encoded verbatim copy of the run's testing/_substrate_results.json, for audit/replay. Same string-blob convention as __meta__.JsonValue._ |
| Domain Name | Taken from the linked domain. | _Order 1. Display name of the tested project._ |
| Conformance Results | A defined attribute. | _Reverse relationship: one row per substrate graded in this run._ |
| Outside Judgements | A defined attribute. | _Reverse relationship: what the outside reasoner concluded about this run's Postgres answers._ |
| Total Substrates | The number of conformance results related to the conformance run. | _Order 1. Substrates graded in this run._ |
| Passing Substrate Count | The total is passing flag across the conformance results related to the conformance run. | _Order 2. Substrates that passed (IsPassingFlag = 1) in this run._ |
| Failing Substrate Count | Computed as the total substrates minus the passing substrate count. | _Order 3. TotalSubstrates minus PassingSubstrateCount._ |
| Overall Score | The average score across the conformance results related to the conformance run. | _Order 1. Average per-substrate score (0-100) across this run._ |
| Overall Status | Determined by priority: “no-results” if the total substrates is 0; “all-passing” if the failing substrate count is 0; in all other cases, “has-failures”. | _Order 4. no-results / all-passing / has-failures, derived from the substrate counts above._ |
| Corpus Domain Runs | A defined attribute. | _Reverse relationship: the corpus-run attempt that produced this conformance run, when it came from a fan-out rather than a single-project run._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Ran on | Raw Results JSON | Domain Name ƒ | Total Substrates ƒ | Passing Substrate Count ƒ | Failing Substrate Count ƒ | Overall Score ƒ | Overall Status ƒ |
|---|---|---|---|---|---|---|---|---|
| run-acme-corporation-20260910-022739 | 2026-09-10T02:27:39.000Z | {"effortless-postgres": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 43, "fields_passed": 43, "fields_failed": 0, "score": 100.0}}}} | ACME Corporation | 1.0 | 1.0 | 0.0 | 100.0 | all-passing |
| run-acme-llc-20260906-221125 | 2026-09-06T22:11:25.000Z | {"airtable": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "english": {"last_run": {"status": "success", "duration_seconds": 4.0, "exit_code": 0, "score": 0.0}, "last_successful_run": {"duration_seconds": 18.844956159591675, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "postgres": {"last_run": {"status": "success", "duration_seconds": 4.453888177871704, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 4.453888177871704, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "python": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 50.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "golang": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 50.0}, "last_successful_run": {"duration_seconds": 0.29009103775024414, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "owl": {"last_run": {"status": "success", "duration_seconds": 7.0, "exit_code": 0, "score": 0.0}, "last_successful_run": {"duration_seconds": 0.41080188751220703, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "uml": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 50.0}, "last_successful_run": {"duration_seconds": 0.16693925857543945, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "xlsx": {"last_run": {"status": "success", "duration_seconds": 1.0, "exit_code": 0, "score": 0.0}, "last_successful_run": {"duration_seconds": 0.4839940071105957, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "binary": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 50.0}, "last_successful_run": {"duration_seconds": 0.6526732444763184, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "cobol": {"last_run": {"status": "success", "duration_seconds": 1.0, "exit_code": 0, "score": 50.0}, "last_successful_run": {"duration_seconds": 0.4430079460144043, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "csv": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 0.0}, "last_successful_run": {"duration_seconds": 0.41741204261779785, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "yaml": {"last_run": {"status": "success", "duration_seconds": 0.1338958740234375, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.1338958740234375, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "explain-dag": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 0.0}, "last_successful_run": {"duration_seconds": 0.16579723358154297, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-entity-framework": {"last_run": {"status": "success", "duration_seconds": 2.3390731811523438, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 2.3390731811523438, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-postgres": {"last_run": {"status": "success", "duration_seconds": 1.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 1.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-xlsx": {"last_run": {"status": "success", "duration_seconds": 1.1663360595703125, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 1.1663360595703125, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-csv": {"last_run": {"status": "success", "duration_seconds": 2.052896022796631, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 2.052896022796631, "status": "success", "test_results": {"total_fields_tested": 40, "fields_passed": 40, "fields_failed": 0, "score": 100.0}}}} | ACME LLC | 17.0 | 7.0 | 10.0 | 55.88235294117647 | has-failures |
| run-acme-llc-20260907-014703 | 2026-09-07T01:47:03.000Z | {"airtable": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "english": {"last_run": {"status": "success", "duration_seconds": 2.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 2.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "postgres": {"last_run": {"status": "success", "duration_seconds": 4.453888177871704, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 4.453888177871704, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "python": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "golang": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "owl": {"last_run": {"status": "success", "duration_seconds": 1.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 1.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "uml": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "xlsx": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "binary": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "cobol": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "csv": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "yaml": {"last_run": {"status": "success", "duration_seconds": 0.1338958740234375, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.1338958740234375, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "explain-dag": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-entity-framework": {"last_run": {"status": "success", "duration_seconds": 1.0, "exit_code": 0, "score": 50.0}, "last_successful_run": {"duration_seconds": 2.3390731811523438, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-postgres": {"last_run": {"status": "success", "duration_seconds": 0.0, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 0.0, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-xlsx": {"last_run": {"status": "success", "duration_seconds": 0.939887285232544, "exit_code": 0, "score": 0.0}, "last_successful_run": {"duration_seconds": 1.1663360595703125, "status": "success", "test_results": {"total_fields_tested": 6, "fields_passed": 6, "fields_failed": 0, "score": 100.0}}}, "effortless-csv": {"last_run": {"status": "success", "duration_seconds": 2.052896022796631, "exit_code": 0, "score": 100.0}, "last_successful_run": {"duration_seconds": 2.052896022796631, "status": "success", "test_results": {"total_fields_tested": 40, "fields_passed": 40, "fields_failed": 0, "score": 100.0}}}} | ACME LLC | 17.0 | 15.0 | 2.0 | 91.17647058823529 | has-failures |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Conformance Result** | One row per substrate graded within a ConformanceRuns run: what THAT run found (the last_run record of testing/_substrate_results.json, written by orchestration/test-orchestrator.py). scripts/replay-conformance-results.py checks each row against its run's own record. | — |
| Name | The same as its conformance result ID. | _Order 1. Display alias (calculated)._ |
| Run | A defined attribute. | _FK to the conformance run this substrate result belongs to._ |
| Substrate Name | A defined attribute. | _Substrate key from _substrate_results.json (postgres, python, golang, owl, ...)._ |
| Status | A defined attribute. | _last_run.status from the harness: success or failure. This run's, whatever an earlier run scored._ |
| Score | A defined attribute. | _last_run.score (0-100) from the harness. This run's, whatever an earlier run scored._ |
| Fields Tested | A defined attribute. | _last_run.test_results.total_fields_tested: this run's own count. Blank when the harness did not record the run's counts (a run before 2026-12-01 that was not green)._ |
| Fields Passed | A defined attribute. | _last_run.test_results.fields_passed: this run's own count. Blank when the harness did not record the run's counts (a run before 2026-12-01 that was not green)._ |
| Fields Failed | A defined attribute. | _last_run.test_results.fields_failed: this run's own count. Blank when the harness did not record the run's counts (a run before 2026-12-01 that was not green)._ |
| Duration Seconds | A defined attribute. | _last_run.duration_seconds._ |
| Is Passing | True when all of the following hold: the status is “success” and the score is at least 100. | _Order 2. True when the harness reported success at a perfect score._ |
| Is Passing Flag | True when all of the following hold: the status is “success” and the score is at least 100. | _Order 3. Numeric mirror of IsPassing (1/0) for SUMIFS rollups._ |
| Run Domain Name | Taken from the linked run. | _Order 4. Display name of the project this result's run tested._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Substrate Name | Status | Score | Fields Tested | Fields Passed | Fields Failed | Duration Seconds | Is Passing ƒ | Is Passing Flag ƒ | Run Domain Name ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| run-acme-corporation-20260910-022739:effortless-postgres | effortless-postgres | success | 100.0 | 43 | 43 | 0 | 0.0 | true | 1.0 | ACME Corporation |
| run-acme-llc-20260906-221125:airtable | airtable | success | 100.0 | 6 | 6 | 0 | 0.0 | true | 1.0 | ACME LLC |
| run-acme-llc-20260906-221125:binary | binary | success | 50.0 | — | — | — | 0.0 | false | 0.0 | ACME LLC |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Outside Judgement** | One row per recorded conformance run: what a reasoner this project did not write concluded about the values Postgres gave in that run (orchestration/outside_judge.py, recorded by scripts/run-conformance.py from the project's testing/outside-judge/hermit.json). Inside, a run compares engines built by different tools with each other through the answer key; this is the check from outside. WasRun FALSE carries the reason and no counts. | — |
| Name | The same as its outside judgement ID. | _Order 1. Display alias (calculated)._ |
| Run | A defined attribute. | _FK to the conformance run whose Postgres answers were judged._ |
| Judge | A defined attribute. | _The outside reasoner that was asked: HermiT, an OWL 2 DL reasoner, through ROBOT._ |
| Was Run | A defined attribute. | _True when the judge read the project's stored rows and rules and gave its conclusions. A run in which it could judge no value was still run: its counts say so._ |
| Reason | A defined attribute. | _Why it was not run, when WasRun is FALSE: Postgres was not graded, the rulebook cannot be written as OWL, or the judge did not finish. Blank when it was run._ |
| Values Agreed | A defined attribute. | _Derived values the judge concluded as Postgres did. Blank when it was not run._ |
| Values Disagreed | A defined attribute. | _Derived values the judge concluded otherwise than Postgres. Each one is named in the project's testing/outside-judge/hermit.json. Blank when it was not run._ |
| Values Outside | A defined attribute. | _Derived values the judge was not asked about or left open, with a count for each reason in hermit.json. Not part of ValuesAgreed. Blank when it was not run._ |
| Values Judged | Computed as the values agreed plus the values disagreed. | _Order 1. ValuesAgreed plus ValuesDisagreed: the values the judge reached a conclusion on._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Judge | Was Run | Reason | Values Agreed | Values Disagreed | Values Outside | Values Judged ƒ |
|---|---|---|---|---|---|---|---|
| run-customer-crm-20261231-164314:HermiT | HermiT | true | — | 31 | 0 | 360 | 31 |
| run-nakedclaude-v1-20261231-164332:HermiT | HermiT | true | — | 5 | 0 | 0 | 5 |
| run-expense-approval-20261231-164340:HermiT | HermiT | true | — | 3 | 0 | 19 | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Test Suite** | Registered test suites. One DECLARED row per suite the corpus runner is expected to execute: the repo-root formula-parser pytest suite plus one cross-substrate conformance suite per governed project. IsRegistered is a declaration, never inferred from the filesystem; the AnswerKeyCount / HasEffortlessJson / HasPostgresBootstrap columns are witnessed by scripts/scan-test-suites.py so RegistrationState can say WHY a registered suite is not yet runnable. | — |
| Name | The same as its test suite ID. | _Order 1. Display alias (calculated)._ |
| Domain | A defined attribute. | _FK to the governed project this suite tests. Blank for repo-root suites that test the platform itself._ |
| Suite Kind | A defined attribute. | _DECLARED. conformance (cross-substrate harness over a project) \| pytest (a python test module at the repo root)._ |
| Runner | A defined attribute. | _DECLARED. The command that runs this suite, relative to the repo root._ |
| Is Registered | A defined attribute. | _DECLARED. This suite is part of the corpus the runner is expected to execute. An unregistered suite is skipped BY DECLARATION, never by accident._ |
| Expected Substrate Count | A defined attribute. | _DECLARED. How many execution substrates this suite should grade. 0 for pytest suites._ |
| Notes | A defined attribute. | _Why this suite is (or is not yet) registered._ |
| Answer Key Count | A defined attribute. | _WITNESSED by scan-test-suites.py: files in <project>/testing/answer-keys/._ |
| Has Effortless JSON | A defined attribute. | _WITNESSED: the project has an effortless.json and can therefore be built._ |
| Has Postgres Bootstrap | A defined attribute. | _WITNESSED: postgres-bootstrap/reset-rulebook-db.sh exists, so the per-domain DB can be reset before grading._ |
| Last Scanned on | A defined attribute. | _WITNESSED: ISO timestamp of the last scan-test-suites.py run that refreshed the witness fields._ |
| Domain Name | Taken from the linked domain. | _Order 1. Display name of the tested project._ |
| Domain Kind | Taken from the linked domain. | _Order 1. Declared kind (root \| toy \| example) of the tested project._ |
| Has Answer Keys | True when the answer key count is greater than 0. | _Order 1. The project has at least one generated answer key._ |
| Is Runnable | True when all of the following hold: the registered flag is set and at least one of the following holds: all of the following hold: the suite kind is “pytest” and the test file count is greater than 0 or all of the following hold: the suite kind is not “pytest” and the effortless JSON flag is set. | _Order 1. Registered AND buildable. This is the real gate on whether the runner attempts a suite; postgres-bootstrap/ and testing/answer-keys/ are GENERATED by the run itself, so their absence never blocks one._ |
| Runnable Flag | Determined by priority: 1 if all of the following hold: the registered flag is set and at least one of the following holds: all of the following hold: the suite kind is “pytest” and the test file count is greater than 0 or all of the following hold: the suite kind is not “pytest” and the effortless JSON flag is set; in all other cases, 0. | _Order 1. 1 when IsRunnable, for SUMIFS rollups._ |
| Is Gradable | True when all of the following hold: the registered flag is set and at least one of the following holds: the suite kind is “pytest” or all of the following hold: the effortless JSON flag is set and the answer key count is greater than 0. | _Order 1. Runnable AND already carries answer keys, so this run can produce a conformance SCORE rather than generating its first key set._ |
| Gradable Flag | Determined by priority: 1 if all of the following hold: the registered flag is set and at least one of the following holds: the suite kind is “pytest” or all of the following hold: the effortless JSON flag is set and the answer key count is greater than 0; in all other cases, 0. | _Order 1. 1 when IsGradable, for SUMIFS rollups._ |
| Registration State | Determined by priority: “unregistered” if the registered flag is not set; “no-test-files” if the test file count is 0, in all other cases “ready” if the suite kind is “pytest”; “no-effortless-json” if the effortless JSON flag is not set; “never-exercised” if the answer key count is 0; in all other cases, “ready”. | _Order 1. Why this suite will or will not run: unregistered \| no-effortless-json \| never-exercised (runnable, but the first run generates its keys) \| no-test-files \| ready._ |
| Corpus Domain Runs | A defined attribute. | _Reverse relationship: every corpus-run row that executed this suite._ |
| Corpus Domain Run Count | The number of corpus domain runs related to the test suite. | _Order 1. How many corpus runs have executed this suite._ |
| Has Been Exercised | True when at least one of the following holds: the answer key count is greater than 0 or the postgres bootstrap flag is set. | _Order 1. Evidence on disk that this suite has been run at least once: generated answer keys or a generated postgres bootstrap. FALSE means the next run is this suite's first, not that it is broken._ |
| Test File Count | A defined attribute. | _WITNESSED: test_*.py files in a pytest suite's directory. Zero means the suite is registered but has nothing to run — which is how a platform test suite silently disappearing becomes visible in the registry instead of only as a red run._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Suite Kind | Runner | Is Registered | Expected Substrate Count | Notes | Answer Key Count | Has Effortless JSON | Has Postgres Bootstrap | Last Scanned on | Domain Name ƒ | Domain Kind ƒ | Has Answer Keys ƒ | Is Runnable ƒ | Runnable Flag ƒ | Is Gradable ƒ | Gradable Flag ƒ | Registration State ƒ | Corpus Domain Run Count ƒ | Has Been Exercised ƒ | Test File Count |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| suite-acme-corporation | conformance | python3 scripts/run-conformance.py acme-corporation | true | 0 | Seeded by scan-test-suites.py from a project with an effortless.json. | 5 | true | true | 2026-12-02T03:02:58 | ACME Corporation | toy | true | true | 1.0 | true | 1.0 | ready | 9.0 | true | 0 |
| suite-acme-llc | conformance | python3 scripts/run-conformance.py acme-llc | true | 17 | Seeded by scan-test-suites.py from a project with an effortless.json. | 1 | true | true | 2026-12-02T03:02:58 | ACME LLC | toy | true | true | 1.0 | true | 1.0 | ready | 10.0 | true | 0 |
| suite-causal-autoimmune-architecture | conformance | python3 scripts/run-conformance.py causal-autoimmune-architecture | true | 0 | Seeded by scan-test-suites.py from a project with an effortless.json. | 38 | true | false | 2026-12-02T03:02:58 | Causal Autoimmune Architecture | example | true | true | 1.0 | true | 1.0 | ready | 11.0 | true | 0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Corpus Run** | One row per corpus-wide fan-out (scripts/run-corpus.py). Append-only history: how much of the corpus was green on a given day is read straight off these rows. | — |
| Name | The same as its corpus run ID. | _Order 1. Display alias (calculated)._ |
| Mode | A defined attribute. | _build-only (build + db reset, conformance skipped) \| full (build + db reset + conformance)._ |
| Started on | A defined attribute. | _ISO timestamp the fan-out began._ |
| Finished on | A defined attribute. | _ISO timestamp the fan-out finished. Blank while the run is still in flight._ |
| Is Latest | A defined attribute. | _TRUE on exactly one row: the most recently STARTED corpus run. The runner clears it from every other row._ |
| Target Count | A defined attribute. | _How many suites the runner selected for this fan-out._ |
| Status Path | A defined attribute. | _Repo-relative path to this run's status.json, the live artifact the explorer tails._ |
| Notes | A defined attribute. | _Free-text note about why this fan-out was run (baseline, post-fix re-run, ...)._ |
| Domain Runs | A defined attribute. | _Reverse relationship: one row per project attempted in this fan-out._ |
| Domain Run Count | The number of corpus domain runs related to the corpus run. | _Order 1. Projects attempted in this fan-out._ |
| Green Domain Count | The total green flag across the corpus domain runs related to the corpus run. | _Order 2. Projects where no phase failed (a skipped phase does not fail a run)._ |
| Fully Green Domain Count | The total fully green flag across the corpus domain runs related to the corpus run. | _Order 2. Projects that BUILT and were CONFORMANCE-GRADED green — the number that matters for a full run._ |
| Build Failure Count | The total build failed flag across the corpus domain runs related to the corpus run. | _Order 2. Projects whose build phase failed._ |
| Db Failure Count | The total db failed flag across the corpus domain runs related to the corpus run. | _Order 2. Projects whose database-reset phase failed._ |
| Conformance Failure Count | The total conformance failed flag across the corpus domain runs related to the corpus run. | _Order 2. Projects whose conformance phase failed._ |
| Total Duration Seconds | The total duration seconds across the corpus domain runs related to the corpus run. | _Order 1. Summed wall-clock of every project attempted._ |
| Red Domain Count | Computed as the domain run count minus the green domain count. | _Order 3. Projects where at least one phase failed._ |
| Green Percent | Determined by priority: 0 if the domain run count is 0; in all other cases, 100 times the green domain count divided by the domain run count rounded to 1 decimal place(s). | _Order 3. Percentage of attempted projects with no failing phase._ |
| Fully Green Percent | Determined by priority: 0 if the domain run count is 0; in all other cases, 100 times the fully green domain count divided by the domain run count rounded to 1 decimal place(s). | _Order 3. Percentage of attempted projects that built AND graded green._ |
| Is Complete | True when the finished on has a value. | _Order 1. The fan-out has finished._ |
| Is Corpus Green | True when all of the following hold: the domain run count is greater than 0 and the red domain count is 0. | _Order 4. Every attempted project came back green._ |
| Overall Status | Determined by priority: “running” if the finished on is blank; “no-targets” if the domain run count is 0; “green” if the red domain count is 0; in all other cases, “red”. | _Order 4. running \| no-targets \| green \| red._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Mode | Started on | Finished on | Is Latest | Target Count | Status Path | Notes | Domain Run Count ƒ | Green Domain Count ƒ | Fully Green Domain Count ƒ | Build Failure Count ƒ | Db Failure Count ƒ | Conformance Failure Count ƒ | Total Duration Seconds ƒ | Red Domain Count ƒ | Green Percent ƒ | Fully Green Percent ƒ | Is Complete ƒ | Is Corpus Green ƒ | Overall Status ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| corpus-20260909-161016 | full | 2026-09-09T16:10:16.000Z | 2026-09-09T16:10:26.000Z | false | 2 | orchestration/corpus-runs/corpus-20260909-161016/status.json | verify the record + root-rebuild path | 2.0 | 1.0 | 1.0 | 0.0 | 0.0 | 1.0 | 10.1 | 1.0 | 50.0 | 50.0 | true | false | red |
| corpus-20260909-161355 | build-only | 2026-09-09T16:13:55.000Z | 2026-09-09T16:24:14.000Z | false | 38 | orchestration/corpus-runs/corpus-20260909-161355/status.json | first corpus baseline after the 2026-09-09 registry landed | 38.0 | 7.0 | 1.0 | 27.0 | 4.0 | 0.0 | 619.4999999999999 | 31.0 | 18.4 | 2.6 | true | false | red |
| corpus-20260909-163528 | build-only | 2026-09-09T16:35:28.000Z | 2026-09-09T16:43:30.000Z | false | 38 | orchestration/corpus-runs/corpus-20260909-163528/status.json | after unpinning all 270 pins and taking the reverse-sync spoke out of the build pipeline | 38.0 | 24.0 | 0.0 | 9.0 | 4.0 | 1.0 | 481.69999999999993 | 14.0 | 63.2 | 0.0 | true | false | red |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Corpus Domain Run** | One row per (corpus run x project). Carries the per-phase outcome — build, database reset, conformance — so a red project is red for a NAMED phase instead of a grepped log line, and links to the ConformanceRuns row it produced. | — |
| Name | The same as its corpus domain run ID. | _Order 1. Display alias (calculated)._ |
| Corpus Run | A defined attribute. | _FK to the fan-out this attempt belongs to._ |
| Domain | A defined attribute. | _FK to the governed project attempted._ |
| Suite | A defined attribute. | _FK to the registered test suite that was executed._ |
| Build Status | A defined attribute. | _pass \| fail \| skipped — outcome of `effortless build` in the project directory._ |
| Db Status | A defined attribute. | _pass \| fail \| skipped — outcome of createdb + postgres-bootstrap/reset-rulebook-db.sh._ |
| Conformance Status | A defined attribute. | _pass \| fail \| skipped — outcome of the cross-substrate harness._ |
| Substrates Tested | A defined attribute. | _Substrates the harness graded in this attempt._ |
| Substrates Passed | A defined attribute. | _Substrates that scored 100 in this attempt._ |
| Duration Seconds | A defined attribute. | _Wall-clock seconds for this project's whole attempt._ |
| First Error | A defined attribute. | _First error line captured from the failing phase. Blank when nothing failed._ |
| Log Path | A defined attribute. | _Repo-relative path to this attempt's full log._ |
| Conformance Run | A defined attribute. | _FK to the ConformanceRuns row this attempt recorded, when the conformance phase ran._ |
| Domain Name | Taken from the linked domain. | _Order 1. Display name of the attempted project._ |
| Domain Kind | Taken from the linked domain. | _Order 1. Declared kind (root \| toy \| example) of the attempted project._ |
| Corpus Run Mode | Taken from the linked corpus run. | _Order 1. Mode of the parent fan-out (build-only \| full)._ |
| Corpus Run is Latest | True when the linked corpus run is a latest. | _Order 1. Flattened one hop so per-project 'green right now' can be a SUMIFS on this row._ |
| Is Green | True when all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is not “fail”. | _Order 1. No phase failed. A skipped phase does not fail an attempt._ |
| Green Flag | Determined by priority: 1 if all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is not “fail”; in all other cases, 0. | _Order 1. 1 when IsGreen, for SUMIFS rollups._ |
| Is Fully Green | True when all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is “pass”. | _Order 1. Nothing failed AND conformance actually ran green — not merely 'nothing failed because nothing ran'. A pytest suite has no build phase, so this asks that the build did not FAIL rather than that it passed; a build-only attempt is never fully green because nothing was graded._ |
| Fully Green Flag | Determined by priority: 1 if all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is “pass”; in all other cases, 0. | _Order 1. 1 when IsFullyGreen, for SUMIFS rollups._ |
| Build Failed Flag | Determined by priority: 1 if the build status is “fail”; in all other cases, 0. | _Order 1. 1 when the build phase failed._ |
| Db Failed Flag | Determined by priority: 1 if the db status is “fail”; in all other cases, 0. | _Order 1. 1 when the database-reset phase failed._ |
| Conformance Failed Flag | Determined by priority: 1 if the conformance status is “fail”; in all other cases, 0. | _Order 1. 1 when the conformance phase failed._ |
| Failing Phase | Determined by priority: “build” if the build status is “fail”; “db” if the db status is “fail”; “conformance” if the conformance status is “fail”; in all other cases, an empty string. | _Order 1. The first phase that failed, or blank when the attempt was green._ |
| Latest Green Flag | Determined by priority: 1 if all of the following hold: the corpus run is latest flag is set; the build status is not “fail”; the db status is not “fail”; and the conformance status is not “fail”; in all other cases, 0. | _Order 2. 1 when this attempt is green AND belongs to the latest fan-out. Flattens the two-hop 'is this project green right now' into one column._ |
| Latest Fully Green Flag | Determined by priority: 1 if all of the following hold: the corpus run is latest flag is set; the build status is not “fail”; the db status is not “fail”; and the conformance status is “pass”; in all other cases, 0. | _Order 2. 1 when this attempt graded green with nothing failing AND belongs to the latest fan-out._ |
| Latest Attempt Flag | Determined by priority: 1 if the corpus run is latest flag is set; in all other cases, 0. | _Order 2. 1 when this attempt belongs to the latest fan-out, green or not._ |
| Conformance Outcome | A defined attribute. | _Why the conformance phase landed where it did: all-substrates-passed \| substrate-mismatch (the harness ran fine, substrates disagreed with the answer keys) \| harness-error (the harness itself failed) \| tests-passed / tests-failed (pytest suites) \| skipped. ConformanceStatus stays pass/fail/skipped so the flag formulas remain simple; this column carries the distinction._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Build Status | Db Status | Conformance Status | Substrates Tested | Substrates Passed | Duration Seconds | First Error | Log Path | Domain Name ƒ | Domain Kind ƒ | Corpus Run Mode ƒ | Corpus Run is Latest ƒ | Is Green ƒ | Green Flag ƒ | Is Fully Green ƒ | Fully Green Flag ƒ | Build Failed Flag ƒ | Db Failed Flag ƒ | Conformance Failed Flag ƒ | Failing Phase ƒ | Latest Green Flag ƒ | Latest Fully Green Flag ƒ | Latest Attempt Flag ƒ | Conformance Outcome |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| corpus-20260909-161016:customer-fullname | pass | pass | fail | 2 | 1 | 8.4 | 1 of 2 substrates did not score 100 | orchestration/corpus-runs/corpus-20260909-161016/logs/customer-fullname.log | Customer FullName | toy | full | false | false | 0.0 | false | 0.0 | 0.0 | 0.0 | 1.0 | conformance | 0.0 | 0.0 | 0.0 | substrate-mismatch |
| corpus-20260909-161016:root | skipped | skipped | pass | — | — | 1.7 | — | orchestration/corpus-runs/corpus-20260909-161016/logs/root.log | effortless-rulebooks | root | full | false | true | 1.0 | true | 1.0 | 0.0 | 0.0 | 0.0 | — | 0.0 | 0.0 | 0.0 | tests-passed |
| corpus-20260909-161355:acme-corporation | fail | pending | pending | — | — | 4.8 | effortless exited 255: httplocalhost4242postgrescalculatedtorulebook  (/postgres-bootstrap) | orchestration/corpus-runs/corpus-20260909-161355/logs/acme-corporation.log | ACME Corporation | toy | build-only | false | false | 0.0 | false | 0.0 | 1.0 | 0.0 | 0.0 | build | 0.0 | 0.0 | 0.0 | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Flavor** | Classification of each demo rulebook under rulebook-examples/. Lets the UI group projects by what they're TEACHING — a tutorial ladder is a different beast from a computation-heavy ontology. Density numbers come from a static analysis of each rulebook (calculated/aggregation/lookup counts). | — |
| Name | The same as its display name. | _Order 1. Display alias (calculated). Order 1._ |
| Sort Order | A defined attribute. | _Ascending integer; drives default display order in the portal. Lower = shown first. Tutorial-ladder projects sort before demos; demos before meta/graph._ |
| Project Slug | A defined attribute. | _Folder under rulebook-examples/ — also the active-domain.txt value_ |
| Domain | A defined attribute. | _FK to RulebookDomains — the project directory this flavor card describes._ |
| Display Name | A defined attribute. | — |
| Tagline | A defined attribute. | _One-sentence (~120 chars) summary used in the admin UI and as the rulebook Description._ |
| Logo Path | A defined attribute. | _Repo-relative path to the demo's effortless-logo.png (300x300, cartoon style)._ |
| Flavor | A defined attribute. | _crud-template \| computation-heavy \| aggregation-heavy \| graph-ontology \| meta-rulebook \| tutorial-ladder_ |
| Complexity | A defined attribute. | _minimal \| basic \| advanced_ |
| Entity Count | A defined attribute. | — |
| Calculated Count | A defined attribute. | _Number of calculated fields_ |
| Aggregation Count | A defined attribute. | — |
| Lookup Count | A defined attribute. | — |
| Learning Focus | A defined attribute. | _What this demo is designed to teach_ |
| Good Answer Key for | A defined attribute. | _Substrate(s) this demo makes a particularly good answer-key witness for — when applicable_ |
| Flavor Tags | A defined attribute. | _Reverse relationship: FlavorTags rows whose Flavor points here._ |
| Derived Field Count | Computed as the calculated count plus the aggregation count plus the lookup count. | _Order 1. Calculated + aggregation + lookup fields._ |
| Has Domain | True when the domain has a value. | _Order 1. Card is linked to an existing project directory._ |
| Tag Count | The number of flavor tags related to the rulebook flavor. | _Order 1. Tags attached to this card._ |
| Answer Key Target Count | Determined by priority: 0 if the good answer key for is blank; in all other cases, the length of the good answer key for minus the length of the good answer key for with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Substrates listed as good answer keys._ |
| Domain Area | Taken from the linked domain. | _Order 1. Area of the linked domain._ |
| Derived Ratio | Determined by priority: 0 if the entity count is 0; in all other cases, the derived field count divided by the entity count rounded to 2 decimal place(s). | _Order 2. Derived fields per entity._ |
| Is Tagged | True when the tag count is greater than 0. | _Order 2. Card carries at least one tag._ |
| Is Toy Flavor | True when the domain area is “toy-rulebooks”. | _Order 2. Linked domain is a toy._ |
| Domain Finding Count | Taken from the linked domain. | _Order 2. Findings recorded against the linked domain._ |
| Domain Open Finding Count | Taken from the linked domain. | _Order 3. Open findings on the linked domain._ |
| Is Dense Derivation | True when the derived ratio is at least 1. | _Order 3. At least one derived field per entity._ |
| Is Catalog Complete | True when all of the following hold: the domain flag is set and the tagged flag is set. | _Order 3. Linked to a real domain and tagged._ |
| Domain is Consistent | True when the rulebook flavor's domain is fully consistent. | _Order 4. Whether the linked domain has no open findings._ |
| Domain is Standard Layout | True when the linked domain is a standard layout. | _Order 4. Whether the linked domain's rulebook is at the canonical path._ |
| Is Showcase Card | True when all of the following hold: the catalog complete flag is set and the domain open finding count (a missing value counts as 1) is 0. | _Order 4. Complete card whose domain has no open findings._ |
| Is Catalog Ready | True when all of the following hold: the showcase card flag is set and the domain is consistent (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 5. Card and domain are both clean — safe to feature._ |
| Domain Conformance Score | Taken from the linked domain. | _Order 5. Conformance score of the linked domain._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Sort Order | Project Slug | Display Name | Tagline | Logo Path | Flavor | Complexity | Entity Count | Calculated Count | Aggregation Count | Lookup Count | Learning Focus | Good Answer Key for | Derived Field Count ƒ | Has Domain ƒ | Tag Count ƒ | Answer Key Target Count ƒ | Domain Area ƒ | Derived Ratio ƒ | Is Tagged ƒ | Is Toy Flavor ƒ | Domain Finding Count ƒ | Domain Open Finding Count ƒ | Is Dense Derivation ƒ | Is Catalog Complete ƒ | Domain is Consistent ƒ | Domain is Standard Layout ƒ | Is Showcase Card ƒ | Is Catalog Ready ƒ | Domain Conformance Score ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ACME Corporation | 50 | acme-corporation | ACME Corporation | CRUD starter template — clients, projects, employees, roles. The "starter-sized" demo for new authors. | rulebook-examples/acme-corporation/effortless-logo.png | crud-template | basic | 5 | 1 | 2 | 10 | Classic relational CRUD template — clients, projects, employees, roles. The 'starter sized' demo for new authors. | postgres,entity-framework | 13.0 | true | 5.0 | 2 | toy-rulebooks | 2.6 | true | true | 1.0 | 0.0 | true | true | true | true | true | true | 4.0 |
| ACME, LLC | 20 | acme-llc | ACME, LLC | Smallest viable rulebook with a calculated field — the "Hello, formulas" tutorial. | rulebook-examples/acme-llc/effortless-logo.png | tutorial-ladder | minimal | 3 | 3 | 0 | 0 | Smallest viable rulebook with a calculated field — the 'Hello, formulas' tutorial. | — | 3.0 | true | 5.0 | 0 | toy-rulebooks | 1.0 | true | true | 4.0 | 2.0 | true | true | false | true | false | false | 3.0 |
| Customer FullName | 10 | customer-fullname | Customer FullName | One entity, one calculated field (CONCAT(First,' ',Last)) — proves the toolchain end-to-end with no relations. | rulebook-examples/customer-fullname/effortless-logo.png | tutorial-ladder | minimal | 1 | 2 | 0 | 0 | One entity, one calculated field (CONCAT(First, ' ', Last)). The 'absolute minimum' demo — proves the toolchain end-to-end with no relationships. | — | 2.0 | true | 5.0 | 0 | toy-rulebooks | 2.0 | true | true | 4.0 | 0.0 | true | true | true | true | true | true | 4.0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Field Type Taxonomy** | Names every field-type the rulebook supports, with intent and example formula shape. Lets the UI explain what makes a calculated field different from a lookup field from an aggregation, instead of just showing a type tag. | — |
| Name | The same as its type name. | _Order 1. Display alias (calculated). Order 1._ |
| Type Name | A defined attribute. | _The string that appears in schema[].type_ |
| Intent | A defined attribute. | _What this type is FOR — one sentence_ |
| Example Formula | A defined attribute. | _A representative formula or definition shape_ |
| Storage Mode | A defined attribute. | _stored \| derived-at-read \| derived-at-write — where this field's value lives_ |
| Read Only in Ui | A defined attribute. | _True if the portal should never let users edit this field's value directly_ |
| Expressive Tier | A defined attribute. | _Which substrate ExpressiveCompleteness tier is required to faithfully evaluate this — full \| partial-formula \| partial-aggregation \| shape-only_ |
| Is Stored | True when the storage mode is “stored”. | _Order 1. Field type is stored in the base table._ |
| Is Fully Expressive Tier | True when the expressive tier is “full”. | _Order 1. Field type belongs to the full expressive tier._ |
| Is Stored and Editable | True when all of the following hold: the stored flag is set and the read only in ui flag is not set. | _Order 2. Stored and user-editable in the UI._ |
| Tier Label | Determined by priority: “input” if the stored and editable flag is set; “derived-full” if the fully expressive tier flag is set; in all other cases, “derived-partial”. | _Order 3. input / derived-full / derived-partial._ |
| Is Input Tier | True when the tier label is “input”. | _Order 4. User-entered field type._ |
| Ui Hint | Determined by priority: “editable” if the input tier flag is set; in all other cases, “read-only”. | _Order 5. editable / read-only._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Type Name | Intent | Example Formula | Storage Mode | Read Only in Ui | Expressive Tier | Is Stored ƒ | Is Fully Expressive Tier ƒ | Is Stored and Editable ƒ | Tier Label ƒ | Is Input Tier ƒ | Ui Hint ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| raw | raw | Stored scalar with no derivation. The bread-and-butter of every entity. | — | stored | false | shape-only | true | false | true | input | true | editable |
| calculated | calculated | Excel-style formula evaluated from other fields on the SAME row. | CONCAT(First, ' ', Last) | derived-at-read | true | partial-formula | false | false | false | derived-partial | false | read-only |
| lookup | lookup | Foreign-key reference to another entity. Description should say 'FK to <Entity>'. | FK to Customers | stored | false | shape-only | true | false | true | input | true | editable |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Formula Dialect** | Catalog of formula dialects that a rulebook can declare. Per-rulebook formula dialect is headline feature #6: each demo rulebook names which dialect it speaks (in _meta.formulaDialect), and substrates honor that declaration. The platform rulebook does not enumerate which functions a dialect supports — that lives in each demo rulebook's own formula definitions. This catalog only registers the dialects themselves. | — |
| Name | A defined attribute. | — |
| Origin | A defined attribute. | _Where the dialect's surface syntax comes from (Excel, Airtable, etc.)._ |
| Field Ref Syntax | A defined attribute. | _How a rulebook formula references another field._ |
| String Concat | A defined attribute. | _How strings are concatenated in this dialect._ |
| Case Sensitive | A defined attribute. | — |
| Example Formula | A defined attribute. | — |
| Primary Substrates | A defined attribute. | _Substrates that have the richest support for this dialect._ |
| Status | A defined attribute. | _active \| experimental \| deprecated_ |
| Notes | A defined attribute. | — |
| Is Active | True when the status is “active”. | _Order 1. Dialect is active._ |
| Primary Substrate Count | Determined by priority: 0 if the primary substrates is blank; in all other cases, the length of the primary substrates minus the length of the primary substrates with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Substrates listed as primary for this dialect._ |
| Is Active Multi Substrate | True when all of the following hold: the active flag is set and the primary substrate count is greater than 1. | _Order 2. Active dialect spanning several substrates._ |
| Dialect Role | Determined by priority: “primary” if the active multi substrate flag is set; “niche” if the active flag is set; in all other cases, “retired”. | _Order 3. primary / niche / retired._ |
| Is Primary Dialect | True when the dialect role is “primary”. | _Order 4. Active dialect spanning several substrates._ |
| Dialect Label | Determined by priority: the name, followed by “ (primary)” if the primary dialect flag is set; in all other cases, the name. | _Order 5. Display label marking the primary dialect._ |

<details open>
<summary>Example data</summary>

| Name | Origin | Field Ref Syntax | String Concat | Case Sensitive | Example Formula | Primary Substrates | Status | Notes | Is Active ƒ | Primary Substrate Count ƒ | Is Active Multi Substrate ƒ | Dialect Role ƒ | Is Primary Dialect ƒ | Dialect Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Airtable | Airtable formula field language | {FieldName} | & operator OR CONCATENATE() | false | IF({Status} = "Open", "yes", "no") | airtable, xlsx, postgres | active | Near-superset of Excel for the functions this project uses. Airtable-specific extensions (e.g. DATETIME_FORMAT) are honored when present. | true | 3 | true | primary | true | Airtable (primary) |
| Excel | Microsoft Excel formula language | {FieldName} | & operator | false | SUBSTITUTE(LOWER({DisplayName}), " ", "-") | xlsx, csv, postgres, python, golang | active | Default dialect for rulebooks without an explicit declaration. Covered by IF, AND, OR, CONCAT, LOWER, UPPER, SUBSTITUTE, LEFT, RIGHT, arithmetic, comparison. | true | 5 | true | primary | true | Excel (primary) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Demo Narrative** | Curated narratives that demonstrate ERB capabilities in motion: substrates 'follow along' as the rulebook changes. Two narrative styles coexist: (1) commit-sequence narratives (legacy) where a single demo rulebook evolves over commits; (2) cross-rulebook narratives (current) where the same demo is observed across DIFFERENT rulebooks side-by-side. Cross-rulebook supersedes commit-sequence because RulebookDomains now form a tree (ParentDomainId) — the progression is data, not git history. | — |
| Name | Computed as the narrative name, followed by “ / ”, followed by the step name. | _Order 1. Display alias (calculated). Order 1._ |
| Order | A defined attribute. | _Order within the narrative sequence._ |
| Narrative Name | A defined attribute. | _Name of the overall narrative this step belongs to._ |
| Step Name | A defined attribute. | — |
| Related Domain ID | A defined attribute. | _FK to RulebookDomains.DomainId, when this step uses a specific demo rulebook._ |
| What Happens | A defined attribute. | — |
| Key Lesson | A defined attribute. | — |
| Observed Cost | A defined attribute. | _Per-substrate cost observation (e.g. 'OWL 10s, English 5min')._ |
| Narrative Style | A defined attribute. | _commit-sequence (legacy) \| cross-rulebook (current) — how the steps are realized at demo time._ |
| Status | A defined attribute. | _active \| deprecated. Deprecated narratives are preserved for historical context but should not be used for new demos._ |
| Superseded by | A defined attribute. | _Name of the narrative that supersedes this one. Lossy soft reference: NarrativeName is shared by all step rows of a narrative, so this cannot be a single-row FK without a Narratives header table (future junction candidate)._ |
| Is Deprecated | True when the status is “deprecated”. | _Order 1. Narrative step is deprecated._ |
| Is Superseded | True when the superseded by has a value. | _Order 1. A successor narrative is named._ |
| Domain Name | Taken from the linked related domain ID. | _Order 1. Name of the related domain._ |
| Is Retired | True when at least one of the following holds: the deprecated flag is set or the superseded flag is set. | _Order 2. Deprecated or superseded._ |
| Domain is Toy | True when the linked related domain ID is a toy. | _Order 2. Whether the related domain is a toy._ |
| Is Retired Toy Story | True when all of the following hold: the retired flag is set and the domain is toy (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Retired narrative about a toy._ |
| Is Live Story | True when all of the following hold: the retired flag is not set and the related domain ID has a value. | _Order 3. Current narrative bound to an existing domain._ |
| Story State | Determined by priority: “live” if the live story flag is set; “retired-toy” if the retired toy story flag is set; in all other cases, “retired”. | _Order 4. live / retired-toy / retired._ |
| Is Current Story | True when the story state is “live”. | _Order 5. Narrative still tells a current story._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Order | Narrative Name | Step Name | What Happens | Key Lesson | Observed Cost | Narrative Style | Status | Superseded by | Is Deprecated ƒ | Is Superseded ƒ | Domain Name ƒ | Is Retired ƒ | Domain is Toy ƒ | Is Retired Toy Story ƒ | Is Live Story ƒ | Story State ƒ | Is Current Story ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Substrate Drift (cross-rulebook progression) / CustomerFullName (root) | 1 | Substrate Drift (cross-rulebook progression) | CustomerFullName (root) | Start at the simplest rulebook in the tree — one table, one CONCAT formula. Every substrate emits its analog. Conformance is 100% across the board. | The contract is observable at minimum scale. A 1-table rulebook is enough to exercise inject + execute + grade end-to-end. | All substrates < 1s; English regeneration ~30s. | cross-rulebook | active | — | false | false | Customer FullName | false | true | false | true | live | true |
| Substrate Drift (cross-rulebook progression) / Talisman BASIC (child of root) | 2 | Substrate Drift (cross-rulebook progression) | Talisman BASIC (child of root) | Walk down the progression tree to Talisman BASIC — adds relationships, aggregations, role/agent separation. Every substrate handles the elaboration with no substrate-side edits. [Referenced demo talisman-basic has been removed from the repo.] | Walking the tree of rulebooks (ParentDomainId) IS the demo — no git rewind required. The viewer can see N rulebooks side-by-side rather than replaying commits. | Python/Go/Postgres < 1s, OWL ~10s, English ~5min. | cross-rulebook | active | — | false | false | — | false | — | false | false | retired | false |
| Substrate Drift (cross-rulebook progression) / Talisman ADVANCED (child of BASIC) | 3 | Substrate Drift (cross-rulebook progression) | Talisman ADVANCED (child of BASIC) | Walk further down: Talisman ADVANCED elaborates BASIC with cross-entity lookups and conditional IF logic. Conformance still 100% across deterministic substrates. [Referenced demo talisman-advanced has been removed from the repo.] | Elaboration within a tree of rulebooks costs the SAME as elaboration within a commit history — proving that 'commits' was never the load-bearing thing; the progression structure was. | Cost profile unchanged from BASIC. | cross-rulebook | active | — | false | false | — | false | — | false | false | retired | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Glossary** | Authoritative glossary for the ERB platform. Every term used in orchestration code, docs, the admin portal UI, or rulebook tables appears here EXACTLY ONCE, with a definition AND an ImplementedAs pointer back into this rulebook (or to source files when the implementation is code rather than data). If a term appears in repo prose but has no row here, that's a documentation bug. If a term has a row here but no ImplementedAs target, that's an architecture bug — every concept should be data, code, or a value. | — |
| Name | The same as its term. | _Order 1. Display alias (calculated). Order 1._ |
| Term | A defined attribute. | _The canonical word/phrase as it appears in code and docs._ |
| Category | A defined attribute. | _concept \| role \| artifact \| phase \| substrate \| dimension \| pattern \| tool \| location \| invariant — what KIND of thing this term refers to._ |
| Definition | A defined attribute. | _One precise sentence. Do not restate the term itself._ |
| Implemented As | A defined attribute. | _Pointer to where this term is realized: 'table:X', 'column:X.Y', 'value:X.Y=Z', 'file:path/to/file', or 'axiom:axiom-id'. The promise is that a reader can follow this pointer and find the concept's actual realization._ |
| Aliases | A defined attribute. | _Comma-separated other names that should resolve to this term. The canonical spelling is in Term; aliases redirect to it._ |
| Notes | A defined attribute. | — |
| Alias Count | Determined by priority: 0 if the aliases is blank; in all other cases, the length of the aliases minus the length of the aliases with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Number of aliases listed._ |
| Has Implementation | True when the implemented as has a value. | _Order 1. Term points at a concrete implementation._ |
| Implementation Kind | Determined by priority: an empty string if the length of the implemented as (a missing value counts as an empty string) is the length of the implemented as (a missing value counts as an empty string) with every “:” replaced by an empty string; in all other cases, the first the position of “:” within the implemented as minus 1 character(s) of the implemented as. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Prefix of ImplementedAs before the colon (file, table, script ...); blank when none._ |
| Is File Backed | True when the implementation kind is “file”. | _Order 2. Implemented as a file path._ |
| Is Rich Term | True when all of the following hold: the alias count is greater than 0 and the implementation flag is set. | _Order 2. Has aliases and an implementation pointer._ |
| Term Quality | Determined by priority: “anchored” if the file backed flag is set, in all other cases “rich” if the rich term flag is set; “implemented” if the implementation flag is set; in all other cases, “definition-only”. | _Order 3. anchored / rich / implemented / definition-only._ |
| Is Anchored | True when the term quality is “anchored”. | _Order 4. Rich term anchored to a file._ |
| Glossary Tier | Determined by priority: “tier-1” if the anchored flag is set; “tier-2” if the term quality is “rich”; in all other cases, “tier-3”. | _Order 5. tier-1 / tier-2 / tier-3._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Term | Category | Definition | Implemented As | Aliases | Notes | Alias Count ƒ | Has Implementation ƒ | Implementation Kind ƒ | Is File Backed ƒ | Is Rich Term ƒ | Term Quality ƒ | Is Anchored ƒ | Glossary Tier ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Active Domain | Active Domain | concept | The currently-selected demo rulebook project. Recorded in orchestration/active-domain.txt; consulted by every orchestration script. | file:orchestration/active-domain.txt | active project, current rulebook | — | 2 | true | file | true | true | anchored | true | tier-1 |
| Add Tool | Add Tool | concept | Catalog of transpilers the developer can install into the active project from the admin portal. | table:AddToolCatalog | — | — | 0 | true | table | false | false | implemented | false | tier-3 |
| Admin Portal | Admin Portal | tool | Local web app on :7777 that edits the active project's rulebook. Categorically NOT a domain — like Word vs. a .docx (see CLAUDE.md). | table:AdminPortalRuntime; table:AppScreens; table:AppNavigation | portal, admin tool | — | 2 | true | table | false | true | rich | false | tier-2 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Rulebook Tag** | Tag catalog for RulebookFlavors. Each tag has a color and emoji so it renders as a visible chip in the portal. Tags are flexible attributes — a flavor can have many tags. Browse/filter the flavors grid by any combination of tags. | — |
| Name | The same as its label. | _Order 1. Display alias (calculated). Order 1._ |
| Label | A defined attribute. | _Short human-readable label shown as the chip text._ |
| Category | A defined attribute. | _source \| substrate \| purpose \| complexity \| feature \| flavor — groups tags in the filter panel._ |
| Color | A defined attribute. | _Hex color for the chip background, e.g. #18BFFF._ |
| Emoji | A defined attribute. | _Emoji or icon character shown as the leading icon on the chip._ |
| Description | A defined attribute. | _One sentence: what this tag means and when to apply it._ |
| Flavor Tags | A defined attribute. | _Reverse relationship: FlavorTags rows whose Tag points here._ |
| Usage Count | The number of flavor tags related to the rulebook tag. | _Order 1. Flavor cards carrying this tag._ |
| Is Source Tag | True when the category is “source”. | _Order 1. Tag describes the rulebook's source spoke._ |
| Is Unused | True when the usage count is 0. | _Order 2. No flavor card uses this tag._ |
| Unused Flag | Determined by priority: 1 if the usage count is 0; in all other cases, 0. | _Order 2. 1 when unused — rollup carrier._ |
| Tag Health | Determined by priority: “unused” if the unused flag is set; “common” if the usage count is at least 5; in all other cases, “rare”. | _Order 3. unused / common / rare._ |
| Is Retirement Candidate | True when the tag health is “unused”. | _Order 4. No card uses the tag._ |
| Tag Action | Determined by priority: “retire” if the retirement candidate flag is set; in all other cases, “keep”. | _Order 5. retire / keep._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Category | Color | Emoji | Description | Usage Count ƒ | Is Source Tag ƒ | Is Unused ƒ | Unused Flag ƒ | Tag Health ƒ | Is Retirement Candidate ƒ | Tag Action ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Advanced | Advanced | complexity | #FF6900 | 🔶 | Many entities, deep aggregations, or complex formula logic. | 9.0 | false | false | 0.0 | common | false | keep |
| Airtable First | Airtable First | source | #18BFFF | 🌐 | Airtable is the SSoT; effortless build pulls from Airtable and overwrites the local JSON. | 4.0 | true | false | 0.0 | rare | false | keep |
| Basic | Basic | complexity | #7BDCB5 | 🔸 | A handful of related entities; demonstrates relationships and simple lookups. | 7.0 | false | false | 0.0 | common | false | keep |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Flavor Tag** | Junction table linking RulebookFlavors to RulebookTags (many-to-many via junction). A flavor can have any number of tags; a tag can apply to any number of flavors. The portal renders each flavor's tags as colored chip rows in the grid and uses them to drive the filter panel. | — |
| Name | Computed as the flavor, followed by “:”, followed by the tag. | _Order 1. Display alias (calculated). Order 1._ |
| Flavor | A defined attribute. | _FK to RulebookFlavors.FlavorId._ |
| Tag | A defined attribute. | _FK to RulebookTags.TagId._ |
| Tag Label | Taken from the linked tag. | _Order 1. Label of the tag._ |
| Tag Category | Taken from the linked tag. | _Order 1. Category of the tag._ |
| Flavor Display Name | Taken from the linked flavor. | _Order 1. Display name of the flavor card._ |
| Is Source Tagging | True when the tag category is “source”. | _Order 2. Tag records the source spoke._ |
| Flavor Tag Count | Taken from the linked flavor. | _Order 2. How many tags the card carries in total._ |
| Is Sole Tag | True when the flavor tag count (a missing value counts as 0) is 1. | _Order 3. The only tag on its card._ |
| Tag Share | Determined by priority: 0 if the flavor tag count (a missing value counts as 0) is 0; in all other cases, 100 divided by the flavor tag count rounded to 0 decimal place(s). | _Order 3. Percent of the card's tag weight this tag holds._ |
| Is Defining Tag | True when all of the following hold: the sole tag flag is set and the source tagging flag is set. | _Order 4. Sole tag on the card and it names the source spoke._ |
| Tag Weight | Determined by priority: 2 if the defining tag flag is set; in all other cases, 1. | _Order 5. Defining tags weigh double in card summaries._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Tag Label ƒ | Tag Category ƒ | Flavor Display Name ƒ | Is Source Tagging ƒ | Flavor Tag Count ƒ | Is Sole Tag ƒ | Tag Share ƒ | Is Defining Tag ƒ | Tag Weight ƒ |
|---|---|---|---|---|---|---|---|---|---|
| flav-001:tag-rulebook-first | Rulebook First | source | ACME Corporation | true | 5.0 | false | 20.0 | false | 1.0 |
| flav-001:tag-postgres | Postgres | substrate | ACME Corporation | false | 5.0 | false | 20.0 | false | 1.0 |
| flav-001:tag-excel | Excel / XLSX | substrate | ACME Corporation | false | 5.0 | false | 20.0 | false | 1.0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Claude Skill** | The catalog of Claude Code skills that make up the effortless-skills skill set (repo renamed from effortless-claude). Each skill is a loadable instruction set that pre-teaches Claude everything it needs to work in an ERB project — naming conventions, pipeline mechanics, formula semantics, etc. Skills are the answer to the LLM learning-curve problem: instead of every user teaching Claude from scratch, the learning is encoded once and loaded on demand. LocalMirrorPath is a derived artifact: clone-skills.sh pulls a live copy of each skill from the source repo so the docs/skills/ mirror stays current. | — |
| Name | A defined attribute. | _Skill directory name, matches the slash command without the leading /_ |
| Slash Command | Computed as a slash, followed by the name. | _Order 1. The slash command users invoke, e.g. /effortless-cmcc_ |
| Category | A defined attribute. | _theory \| modeling \| pipeline \| setup \| tooling \| data \| ecosystem \| features_ |
| Load Gate | A defined attribute. | _When this skill may load: effortless-project (dual-marker gate), explicit-request, evaluative-question, entry-point (may also load to create the marker), or proactive._ |
| Is Entry Point | A defined attribute. | _True for skills allowed to load outside a marked Effortless project because their job is to create or manage the tooling itself._ |
| Status | A defined attribute. | _active or deprecated. Deprecated skills remain modeled so the catalog explains what replaced them._ |
| One Line Summary | A defined attribute. | _One sentence describing when to use this skill_ |
| Audience | A defined attribute. | _customer \| general — who this skill is written for_ |
| Local Mirror Path | Computed as “docs/skills/”, followed by the name, followed by “/SKILL.md”. | _Order 1. Path to the derived local mirror of this skill. Generated by clone-skills.sh; DO NOT EDIT by hand._ |
| Clone URL | A defined attribute. | _Raw GitHub URL from which clone-skills.sh pulls a fresh copy of this skill_ |
| Highlight in Readme | A defined attribute. | _True if this skill should appear in the README skills highlights table — the ones most directly relevant to building with this repo_ |
| Project | A defined attribute. | _FK to ProjectMetadata — roots this catalog row to the platform row so repo-wide rollups exist on one dashboard record._ |
| Outbound Routes | A defined attribute. | _Reverse relationship: routes leaving this skill._ |
| Inbound Routes | A defined attribute. | _Reverse relationship: routes arriving at this skill._ |
| Is Deprecated | True when the status is “deprecated”. | _Order 1. Skill is deprecated._ |
| Deprecated Flag | Determined by priority: 1 if the status is “deprecated”; in all other cases, 0. | _Order 1. 1 when deprecated — rollup carrier._ |
| Outbound Route Count | The number of skill routes related to the claude skill. | _Order 1. Routes leaving this skill._ |
| Inbound Route Count | The number of skill routes related to the claude skill. | _Order 1. Routes arriving at this skill._ |
| Is Customer Facing | True when the audience is “customer”. | _Order 1. Audience is customer._ |
| Is Isolated | True when all of the following hold: the outbound route count is 0 and the inbound route count is 0. | _Order 2. No routing edge touches this skill._ |
| Isolated Flag | Determined by priority: 1 if all of the following hold: the outbound route count is 0 and the inbound route count is 0; in all other cases, 0. | _Order 2. 1 when isolated — rollup carrier._ |
| Is Hub | True when the outbound route count is at least 5. | _Order 2. Routes to five or more skills._ |
| Route Degree | Computed as the outbound route count plus the inbound route count. | _Order 2. Total routing edges._ |
| Skill Role | Determined by priority: “isolated” if the isolated flag is set; “hub” if the hub flag is set; “leaf” if the inbound route count is greater than 0; in all other cases, “source”. | _Order 3. isolated / hub / leaf / source._ |
| Is Live Hub | True when all of the following hold: the hub flag is set and the deprecated flag is not set. | _Order 3. Active hub skill._ |
| Is Deprecated But Routed | True when all of the following hold: the deprecated flag is set and the route degree is greater than 0. | _Order 3. Deprecated yet still wired into the routing graph._ |
| Catalog State | Determined by priority: “deprecated-routed” if the deprecated but routed flag is set; “hub” if the live hub flag is set; in all other cases, the skill role. | _Order 4. deprecated-routed / hub / role._ |
| Healthy Flag | Determined by priority: 0 if at least one of the following holds: the deprecated but routed flag is set or the isolated flag is set; in all other cases, 1. | _Order 4. 1 when the catalog entry is healthy — rollup carrier._ |
| Needs Catalog Action | True when the healthy flag is 0. | _Order 5. Isolated or deprecated-but-routed — needs a catalog decision._ |
| Catalog Label | Computed as the name, followed by “ [”, followed by the catalog state, followed by “]”. | _Order 5. Display label with catalog state._ |

<details open>
<summary>Example data</summary>

| Name | Slash Command ƒ | Category | Load Gate | Is Entry Point | Status | One Line Summary | Audience | Local Mirror Path ƒ | Clone URL | Highlight in Readme | Is Deprecated ƒ | Deprecated Flag ƒ | Outbound Route Count ƒ | Inbound Route Count ƒ | Is Customer Facing ƒ | Is Isolated ƒ | Isolated Flag ƒ | Is Hub ƒ | Route Degree ƒ | Skill Role ƒ | Is Live Hub ƒ | Is Deprecated But Routed ƒ | Catalog State ƒ | Healthy Flag ƒ | Needs Catalog Action ƒ | Catalog Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| effortless-airtable | /effortless-airtable | data | effortless-project | false | active | Use when making schema or data changes via the Airtable API in an ERB project — adding fields, creating tables, modifying existing fields, or when you need to understand Airtable API limitations (e. | customer | docs/skills/effortless-airtable/SKILL.md | https://raw.githubusercontent.com/EffortlessAPI/effortless-skills/main/skills/effortless-airtable/SKILL.md | false | false | 0.0 | 0.0 | 1.0 | true | false | 0.0 | false | 1.0 | leaf | false | false | leaf | 1.0 | false | effortless-airtable [leaf] |
| effortless-airtable-omni | /effortless-airtable-omni | data | effortless-project | false | active | Use ONLY for Airtable schema changes that the API cannot handle — formula fields, lookup fields, rollup fields, and new table creation (which requires the Name formula). | customer | docs/skills/effortless-airtable-omni/SKILL.md | https://raw.githubusercontent.com/EffortlessAPI/effortless-skills/main/skills/effortless-airtable-omni/SKILL.md | false | false | 0.0 | 0.0 | 2.0 | true | false | 0.0 | false | 2.0 | leaf | false | false | leaf | 1.0 | false | effortless-airtable-omni [leaf] |
| effortless-bases | /effortless-bases | setup | explicit-request | false | active | Use when the user wants to spin up a Postgres base on bases. | customer | docs/skills/effortless-bases/SKILL.md | https://raw.githubusercontent.com/EffortlessAPI/effortless-skills/main/skills/effortless-bases/SKILL.md | false | false | 0.0 | 0.0 | 1.0 | true | false | 0.0 | false | 1.0 | leaf | false | false | leaf | 1.0 | false | effortless-bases [leaf] |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Build Phase** | Delivery phases of the repo-consistency programme. Contract table for rulebook-to-progress-report. QuotedPrice values are illustrative planning weights, not invoices. | — |
| Name | The same as its title. | _Order 1. Display alias (calculated). Order 1._ |
| Phase Number | A defined attribute. | _Ordinal position of the phase in the programme._ |
| Title | A defined attribute. | _Human title of the phase._ |
| Quoted Price | A defined attribute. | _Illustrative planning weight in currency units. Progress-report contract: any phase carrying a price must contain stories that carry criteria._ |
| Duration Months | A defined attribute. | _Planned duration in months._ |
| Phase Kind | A defined attribute. | _fixed-price \| priced-option. Progress-report mirrors IsInBaseBid/IsFixedPrice from this._ |
| Is Current Bid | A defined attribute. | _Exactly one phase carries TRUE (progress-report hard requirement)._ |
| Summary | A defined attribute. | _One-paragraph scope of the phase._ |
| Project | A defined attribute. | _FK to ProjectMetadata — roots the phase to the platform dashboard row._ |
| ERB Packages | A defined attribute. | _Reverse relationship: packages landing primarily in this phase._ |
| User Stories | A defined attribute. | _Reverse relationship: stories scheduled in this phase._ |
| Story Count | The number of user stories related to the build phase. | _Order 1. Stories scheduled in this phase._ |
| Package Count | The number of ERB packages related to the build phase. | _Order 1. Packages landing primarily in this phase._ |
| Is Priced | True when the quoted price (a missing value counts as 0) is greater than 0. | _Order 1. Phase carries a quoted price._ |
| Priced Flag | Determined by priority: 1 if the quoted price (a missing value counts as 0) is greater than 0; in all other cases, 0. | _Order 1. 1 when priced — rollup carrier._ |
| Is Fixed Price | True when the phase kind is “fixed-price”. | _Order 1. Phase kind is fixed-price._ |
| Done Story Count | The total done flag across the user stories related to the build phase. | _Order 2. Stories asserted done in this phase._ |
| Effort Weight Sum | The total effort weight across the user stories related to the build phase. | _Order 2. Sum of effort weights of the phase's stories._ |
| Has Stories | True when the story count is greater than 0. | _Order 2. Phase has at least one story._ |
| Done Percent | Determined by priority: 0 if the story count is 0; in all other cases, 100 times the done story count divided by the story count rounded to 0 decimal place(s). | _Order 3. Percent of stories asserted done._ |
| Weighted Done Sum | The total weighted done across the user stories related to the build phase. | _Order 3. Effort weight earned by done stories._ |
| Is Priced With Stories | True when all of the following hold: the priced flag is set and the stories flag is set. | _Order 3. Priced phase that carries stories (progress-report guard)._ |
| Weighted Done Percent | Determined by priority: 0 if the effort weight sum is 0; in all other cases, 100 times the weighted done sum divided by the effort weight sum rounded to 0 decimal place(s). | _Order 4. Effort-weighted percent of the phase asserted done._ |
| Avg Story Progress | The average derived progress percent across the user stories related to the build phase. | _Order 4. Mean criteria-derived progress of the phase's stories._ |
| Is Contract Safe | True when at least one of the following holds: the priced flag is not set or the priced with stories flag is set. | _Order 4. Will not trip the progress-report priced-phase refusal._ |
| Phase State | Determined by priority: “complete” if the weighted done percent is 100; “in-progress” if the weighted done percent is greater than 0; “bid” if the current bid flag is set; in all other cases, “planned”. | _Order 5. complete / in-progress / bid / planned._ |
| Is Report Safe | True when all of the following hold: the contract safe flag is set and the stories flag is set. | _Order 5. Passes every progress-report phase guard._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Phase Number | Title | Quoted Price | Duration Months | Phase Kind | Is Current Bid | Summary | Story Count ƒ | Package Count ƒ | Is Priced ƒ | Priced Flag ƒ | Is Fixed Price ƒ | Done Story Count ƒ | Effort Weight Sum ƒ | Has Stories ƒ | Done Percent ƒ | Weighted Done Sum ƒ | Is Priced With Stories ƒ | Weighted Done Percent ƒ | Avg Story Progress ƒ | Is Contract Safe ƒ | Phase State ƒ | Is Report Safe ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Semantic Foundation | 1 | Semantic Foundation | 12000 | 1 | fixed-price | false | Build the governing meta-rulebook: lift every repo concept into tables, materialize the FK graph, run five breadth-first inference loops to a ~50/50 raw/derived split. | 8.0 | 1.0 | true | 1.0 | true | 8.0 | 23.0 | true | 100.0 | 23.0 | true | 100.0 | 100.0 | true | complete | true |
| Consistency Sweep | 2 | Consistency Sweep | 18000 | 2 | fixed-price | true | Work the ConsistencyFindings queue to zero: canonical rulebook paths, effortless.json baselines, READMEs with bus sections, __meta__ coverage, container hygiene. | 16.0 | 1.0 | true | 1.0 | true | 16.0 | 40.0 | true | 100.0 | 40.0 | true | 100.0 | 96.875 | true | complete | true |
| Progress Instrumentation | 3 | Progress Instrumentation | 9000 | 1 | fixed-price | false | Wire rulebook-to-progress-report into the platform pipeline; keep the story corpus and rollups live. | 7.0 | 1.0 | true | 1.0 | true | 7.0 | 13.0 | true | 100.0 | 13.0 | true | 100.0 | 100.0 | true | complete | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Effort Class** | Effort/complexity classes for user stories (progress-report contract; the most demanding class must be literally named G3). | — |
| Name | The same as its title. | _Order 1. Display alias (calculated). Order 1._ |
| Title | A defined attribute. | _Human label of the class._ |
| Complexity Weight | A defined attribute. | _Non-zero weight used in effort-weighted rollups (progress-report hard requirement)._ |
| Sort Order | A defined attribute. | _Ascending complexity order._ |
| User Stories | A defined attribute. | _Reverse relationship: stories in this effort class._ |
| Story Count | The number of user stories related to the effort class. | _Order 1. Stories in this effort class._ |
| Weighted Story Load | Computed as the story count times the complexity weight. | _Order 2. Story count times complexity weight._ |
| Is Heavy Load | True when the weighted story load is at least 20. | _Order 3. Weighted load of 20 or more._ |
| Load Band | Determined by priority: “heavy” if the heavy load flag is set; in all other cases, “light”. | _Order 4. heavy / light._ |
| Class Label | Computed as the title, followed by “ (”, followed by the load band, followed by “)”. | _Order 5. Display label with load band._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Complexity Weight | Sort Order | Story Count ƒ | Weighted Story Load ƒ | Is Heavy Load ƒ | Load Band ƒ | Class Label ƒ |
|---|---|---|---|---|---|---|---|---|
| Routine | Routine | 1 | 1 | 24.0 | 24.0 | true | heavy | Routine (heavy) |
| Substantial | Substantial | 3 | 2 | 24.0 | 72.0 | true | heavy | Substantial (heavy) |
| Demanding | Demanding | 8 | 3 | 6.0 | 48.0 | true | heavy | Demanding (heavy) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Delivery Discipline** | Delivery disciplines splitting programme effort. Client-visible SharePercent must sum to 100 (progress-report hard requirement). | — |
| Name | The same as its title. | _Order 1. Display alias (calculated). Order 1._ |
| Title | A defined attribute. | _Discipline label._ |
| Share Percent | A defined attribute. | _Share of total effort. Client-visible rows sum to exactly 100._ |
| Description | A defined attribute. | _What work belongs to this discipline._ |
| Client Visible | A defined attribute. | _Included in the client-facing 100% split._ |
| Sort Order | A defined attribute. | _Display order._ |
| Visible Share | Determined by priority: the share percent if the client visible flag is set; in all other cases, 0. | _Order 1. SharePercent when client-visible, else 0 (the client split must sum to 100)._ |
| Is Major Discipline | True when the share percent is at least 20. | _Order 1. Discipline takes at least a fifth of effort._ |
| Is Visible Major | True when all of the following hold: the client visible flag is set and the major discipline flag is set. | _Order 2. Client-visible and major._ |
| Discipline Tier | Determined by priority: “major” if the visible major flag is set; “minor” if the client visible flag is set; in all other cases, “internal”. | _Order 3. major / minor / internal._ |
| Is Client Headline | True when the discipline tier is “major”. | _Order 4. Major client-visible discipline._ |
| Discipline Label | Determined by priority: the title, followed by “ *” if the client headline flag is set; in all other cases, the title. | _Order 5. Display label starring headline disciplines._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Share Percent | Description | Client Visible | Sort Order | Visible Share ƒ | Is Major Discipline ƒ | Is Visible Major ƒ | Discipline Tier ƒ | Is Client Headline ƒ | Discipline Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Application Integration | Application Integration | 15 | Portal and mobile surfaces consuming the vw_ views. | true | 3 | 15.0 | false | false | minor | false | Application Integration |
| Conformance Verification | Conformance Verification | 15 | Balance checks, DAG validation, substrate conformance runs. | true | 4 | 15.0 | false | false | minor | false | Conformance Verification |
| Documentation & DevX | Documentation & DevX | 15 | READMEs, rulespeak, doctrine files, skill catalog upkeep. | true | 5 | 15.0 | false | false | minor | false | Documentation & DevX |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Package** | Capability packages of the platform programme (progress-report contract). | — |
| Name | The same as its title. | _Order 1. Display alias (calculated). Order 1._ |
| Title | A defined attribute. | _Package title._ |
| Primary Phase | A defined attribute. | _FK to BuildPhases — the phase where the bulk of this package lands._ |
| Sort Order | A defined attribute. | _Display order._ |
| Summary | A defined attribute. | _What the package delivers._ |
| Project | A defined attribute. | _FK to ProjectMetadata._ |
| ERB Feature Categories | A defined attribute. | _Reverse relationship: epics in this package._ |
| ERB Features | A defined attribute. | _Reverse relationship: features in this package._ |
| Category Count | The number of ERB feature categories related to the ERB package. | _Order 1. Epics in this package._ |
| Feature Count | The number of ERB features related to the ERB package. | _Order 1. Features in this package._ |
| Phase Title | Taken from the linked primary phase. | _Order 1. Title of the primary phase._ |
| Phase Number | Taken from the linked primary phase. | _Order 1. Number of the primary phase._ |
| Story Count | The total story count across the ERB features related to the ERB package. | _Order 2. Stories across the package's features._ |
| Phase is Priced | True when the linked primary phase is priced. | _Order 2. Whether the primary phase is priced._ |
| Done Story Count | The total done story count across the ERB features related to the ERB package. | _Order 3. Done stories across the package's features._ |
| Is Priced Package | True when all of the following hold: the phase is priced (a missing value counts as false) and the story count is greater than 0. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Lands in a priced phase and has stories._ |
| Done Percent | Determined by priority: 0 if the story count is 0; in all other cases, 100 times the done story count divided by the story count rounded to 0 decimal place(s). | _Order 4. Percent of the package's stories asserted done._ |
| Avg Feature Done Percent | The average done percent across the ERB features related to the ERB package. | _Order 4. Mean of feature done percentages._ |
| Is Complete | True when the done percent is 100. | _Order 5. Every story in the package is done._ |
| Package State | Determined by priority: “complete” if the done percent is 100; “in-progress” if the avg feature done percent (a missing value counts as 0) is greater than 0; in all other cases, “planned”. | _Order 5. complete / in-progress / planned._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Sort Order | Summary | Category Count ƒ | Feature Count ƒ | Phase Title ƒ | Phase Number ƒ | Story Count ƒ | Phase is Priced ƒ | Done Story Count ƒ | Is Priced Package ƒ | Done Percent ƒ | Avg Feature Done Percent ƒ | Is Complete ƒ | Package State ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Catalog & Skills Unification | Catalog & Skills Unification | 6 | Domains, flavors, tags and the Claude skill catalog reconciled and cross-linked. | 2.0 | 4.0 | Catalog, Skills & Legacy Succession | 5 | 8.0 | true | 4.0 | true | 50.0 | 50.0 | false | in-progress |
| Repo Consistency Governance | Repo Consistency Governance | 2 | Consistency rules as data, findings as a work queue, sweep to zero open findings. | 4.0 | 9.0 | Consistency Sweep | 2 | 17.0 | true | 17.0 | true | 100.0 | 100.0 | true | complete |
| Meta-Rulebook Foundation | Meta-Rulebook Foundation | 1 | The governing rulebook itself: full semantic inventory plus the five-loop inference fabric. | 2.0 | 4.0 | Semantic Foundation | 1 | 8.0 | true | 8.0 | true | 100.0 | 100.0 | true | complete |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Feature Category** | Feature categories (epics) of the programme (progress-report contract). | — |
| Name | The same as its title. | _Order 1. Display alias (calculated). Order 1._ |
| Title | A defined attribute. | _Epic title._ |
| ERB Package | A defined attribute. | _FK to ERBPackages._ |
| Sort Order | A defined attribute. | _Display order._ |
| Summary | A defined attribute. | _Scope of the epic._ |
| ERB Features | A defined attribute. | _Reverse relationship: features in this epic._ |
| User Stories | A defined attribute. | _Reverse relationship: stories under this epic._ |
| Feature Count | The number of ERB features related to the ERB feature category. | _Order 1. Features in this epic._ |
| Story Count | The number of user stories related to the ERB feature category. | _Order 1. Stories under this epic._ |
| Package Title | Taken from the linked ERB package. | _Order 1. Title of the owning package._ |
| Has Stories | True when the story count is greater than 0. | _Order 2. Epic has at least one story._ |
| Package Feature Count | Taken from the linked ERB package. | _Order 2. Features in the owning package._ |
| Feature Done Story Count | The total done story count across the ERB features related to the ERB feature category. | _Order 3. Done stories across the epic's features._ |
| Share of Package Features | Determined by priority: 0 if the package feature count is 0; in all other cases, 100 times the feature count divided by the package feature count rounded to 0 decimal place(s). | _Order 3. Percent of the package's features in this epic._ |
| Done Percent | Determined by priority: 0 if the story count is 0; in all other cases, 100 times the feature done story count divided by the story count rounded to 0 decimal place(s). | _Order 4. Percent of the epic's stories asserted done._ |
| Avg Story Progress | The average derived progress percent across the user stories related to the ERB feature category. | _Order 4. Mean criteria-derived progress of the epic's stories._ |
| Epic State | Determined by priority: “complete” if the done percent is 100; “in-progress” if the avg story progress (a missing value counts as 0) is greater than 0; in all other cases, “planned”. | _Order 5. complete / in-progress / planned._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Sort Order | Summary | Feature Count ƒ | Story Count ƒ | Package Title ƒ | Has Stories ƒ | Package Feature Count ƒ | Feature Done Story Count ƒ | Share of Package Features ƒ | Done Percent ƒ | Avg Story Progress ƒ | Epic State ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Catalog Reconciliation | Catalog Reconciliation | 11 | Domains, flavor cards and tags aligned with the filesystem. | 2.0 | 4.0 | Catalog & Skills Unification | true | 4.0 | 2.0 | 50.0 | 50.0 | 50.0 | in-progress |
| Documentation Conformance | Documentation Conformance | 5 | READMEs, bus sections, __meta__ coverage. | 2.0 | 3.0 | Repo Consistency Governance | true | 9.0 | 3.0 | 22.0 | 100.0 | 100.0 | complete |
| Inference Fabric | Inference Fabric | 2 | FK materialization plus five breadth-first inference loops. | 2.0 | 4.0 | Meta-Rulebook Foundation | true | 4.0 | 4.0 | 50.0 | 100.0 | 100.0 | complete |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Feature** | Individual features of the programme (progress-report contract). | — |
| Name | The same as its title. | _Order 1. Display alias (calculated). Order 1._ |
| Title | A defined attribute. | _Feature title._ |
| Category | A defined attribute. | _FK to ERBFeatureCategories (the epic)._ |
| ERB Package | A defined attribute. | _FK to ERBPackages. Redundant one-hop copy of the epic's package so package rollups stay 1-hop (SDLAF flattening)._ |
| Summary | A defined attribute. | _What the feature delivers._ |
| User Stories | A defined attribute. | _Reverse relationship: stories delivering this feature._ |
| Story Count | The number of user stories related to the ERB feature. | _Order 1. Stories delivering this feature._ |
| Category Title | Taken from the linked category. | _Order 1. Title of the epic._ |
| Package Title | Taken from the linked ERB package. | _Order 1. Title of the package._ |
| Done Story Count | The total done flag across the user stories related to the ERB feature. | _Order 2. Stories asserted done for this feature._ |
| Has Stories | True when the story count is greater than 0. | _Order 2. Feature has at least one story._ |
| Category Story Count | Taken from the linked category. | _Order 2. Stories under the owning epic._ |
| Done Percent | Determined by priority: 0 if the story count is 0; in all other cases, 100 times the done story count divided by the story count rounded to 0 decimal place(s). | _Order 3. Percent of stories asserted done._ |
| Share of Epic Stories | Determined by priority: 0 if the category story count is 0; in all other cases, 100 times the story count divided by the category story count rounded to 0 decimal place(s). | _Order 3. Percent of the epic's stories in this feature._ |
| Avg Story Progress | The average derived progress percent across the user stories related to the ERB feature. | _Order 4. Mean criteria-derived progress of the feature's stories._ |
| Is Complete | True when the done percent is 100. | _Order 4. Every story asserted done._ |
| Feature State | Determined by priority: “complete” if the complete flag is set; “in-progress” if the avg story progress (a missing value counts as 0) is greater than 0; in all other cases, “planned”. | _Order 5. complete / in-progress / planned._ |
| ERB Epic | A defined attribute. | _The epic this feature belongs to._ |
| Sort Order | A defined attribute. | _Display order within the epic._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Summary | Story Count ƒ | Category Title ƒ | Package Title ƒ | Done Story Count ƒ | Has Stories ƒ | Category Story Count ƒ | Done Percent ƒ | Share of Epic Stories ƒ | Avg Story Progress ƒ | Is Complete ƒ | Feature State ƒ | Sort Order |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Concept Tables | Concept Tables | Substrates, proxy routes, tools, skills, glossary, axioms, invariants each in one table. | 2.0 | Semantic Inventory | Meta-Rulebook Foundation | 2.0 | true | 4.0 | 100.0 | 50.0 | 100.0 | true | complete | — |
| Config Standard | Config Standard | Every project carries a real effortless.json; legacy ssotme.json retired. | 2.0 | Pipeline Conformance | Repo Consistency Governance | 2.0 | true | 4.0 | 100.0 | 50.0 | 100.0 | true | complete | — |
| Consistency Dashboard | Consistency Dashboard | Per-domain conformance scores from derived fields, at a glance. | 1.0 | Explorer Governance Surfaces | Explorer Governance Surfaces | 1.0 | true | 2.0 | 100.0 | 50.0 | 100.0 | true | complete | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **User Story** | User stories of the repo-consistency programme (progress-report contract). | — |
| Name | The same as its req ID. | _Order 1. Display alias (calculated). Order 1._ |
| Req ID | A defined attribute. | _Requirement code shown in the report (US-001 ...)._ |
| Story Text | A defined attribute. | _As a <persona>, I want <capability>, so <outcome>._ |
| Build Phase | A defined attribute. | _FK to BuildPhases._ |
| Epic | A defined attribute. | _FK to ERBFeatureCategories. Read directly by the report (not inferred via Feature)._ |
| Feature | A defined attribute. | _FK to ERBFeatures._ |
| Effort Class | A defined attribute. | _FK to EffortClasses (G1/G2/G3)._ |
| Status | A defined attribute. | _todo \| in-progress \| done (asserted by the team)._ |
| Dev Progress Percent | A defined attribute. | _Asserted developer progress 0-100 (read by the progress-report tool)._ |
| Acceptance Criteria | A defined attribute. | _Reverse relationship: criteria of this story._ |
| Criterion Count | The number of acceptance criteria related to the user story. | _Order 1. Acceptance criteria attached._ |
| Is Done | True when the status is “done”. | _Order 1. Team asserts the story is done._ |
| Done Flag | Determined by priority: 1 if the status is “done”; in all other cases, 0. | _Order 1. 1 when done — rollup carrier._ |
| Effort Weight | The complexity weight of the user story's effort class. | _Order 1. Complexity weight of the effort class._ |
| Phase Number | Taken from the linked build phase. | _Order 1. Number of the scheduled phase._ |
| Feature Title | Taken from the linked feature. | _Order 1. Title of the feature._ |
| Met Criterion Count | The total met flag across the acceptance criteria related to the user story. | _Order 2. Acceptance criteria currently met._ |
| Has Criteria | True when the criterion count is greater than 0. | _Order 2. Story carries acceptance criteria._ |
| Weighted Done | Computed as the done flag times the effort weight. | _Order 2. Effort weight earned if done, else 0._ |
| Derived Progress Percent | Determined by priority: 100 times the met criterion count divided by the criterion count rounded to 0 decimal place(s) if the criteria flag is set; in all other cases, the dev progress percent. | _Order 3. Progress derived from met criteria; falls back to the asserted percent only when a story has no criteria._ |
| Is Acceptance Complete | True when all of the following hold: the criteria flag is set and the met criterion count is the criterion count. | _Order 3. Every criterion is met._ |
| Has Status Drift | True when all of the following hold: the done flag is set and the met criterion count is not the criterion count. | _Order 3. Asserted done while criteria remain unmet._ |
| Weighted Progress | Computed as the derived progress percent times the effort weight (a missing value counts as 0). | _Order 4. Derived progress times effort weight._ |
| Progress State | Determined by priority: “drift” if the status drift flag is set; “accepted” if the acceptance complete flag is set; “in-flight” if the derived progress percent is greater than 0; in all other cases, “not-started”. | _Order 4. drift / accepted / in-flight / not-started._ |
| Priority Band | Determined by priority: “fix-first” if the progress state is “drift”; “continue” if the progress state is “in-flight”; in all other cases, “queue”. | _Order 5. fix-first / continue / queue._ |
| Report Label | Computed as the req ID, followed by a space, followed by the progress state. | _Order 5. Display label with progress state._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Req ID | Story Text | Status | Dev Progress Percent | Criterion Count ƒ | Is Done ƒ | Done Flag ƒ | Effort Weight ƒ | Phase Number ƒ | Feature Title ƒ | Met Criterion Count ƒ | Has Criteria ƒ | Weighted Done ƒ | Derived Progress Percent ƒ | Is Acceptance Complete ƒ | Has Status Drift ƒ | Weighted Progress ƒ | Progress State ƒ | Priority Band ƒ | Report Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | US-001 | As a platform maintainer, I want every project directory under rulebook-examples/ and toy-rulebooks/ modeled as a RulebookDomains row keyed by its slug, so the catalog and the filesystem can never silently diverge. | done | 100 | 3.0 | true | 1.0 | 3.0 | 1 | Domain Registry | 3.0 | true | 3.0 | 100.0 | true | false | 300.0 | accepted | queue | US-001 accepted |
| US-002 | US-002 | As a demo author, I want each domain row to carry its actual rulebook path and table count, so stale documentation references are queryable facts instead of folklore. | done | 100 | 2.0 | true | 1.0 | 1.0 | 1 | Domain Registry | 2.0 | true | 1.0 | 100.0 | true | false | 100.0 | accepted | queue | US-002 accepted |
| US-003 | US-003 | As a platform maintainer, I want substrates, proxy routes, transpiler tools, skills, glossary terms, axioms and framing invariants each in a first-class table, so every semantic concept in the repo has exactly one home. | done | 100 | 2.0 | true | 1.0 | 3.0 | 1 | Concept Tables | 2.0 | true | 3.0 | 100.0 | true | false | 300.0 | accepted | queue | US-003 accepted |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Acceptance Criterion** | Acceptance criteria per user story (progress-report contract). | — |
| Name | The same as its acceptance criterion ID. | _Order 1. Display alias (calculated). Order 1._ |
| User Story | A defined attribute. | _FK to UserStories._ |
| Criterion | A defined attribute. | _Testable statement that must hold for the story to be accepted._ |
| Is Met | A defined attribute. | _Witnessed: the criterion currently holds._ |
| Met Flag | Determined by priority: 1 if the met flag is set; in all other cases, 0. | _Order 1. 1 when met — rollup carrier._ |
| Story Req ID | Taken from the linked user story. | _Order 1. ReqId of the owning story._ |
| Story Status | Taken from the linked user story. | _Order 1. Asserted status of the owning story._ |
| Story is Done | True when the linked user story is done. | _Order 2. Whether the owning story is asserted done._ |
| Story Criterion Count | Taken from the linked user story. | _Order 2. Sibling criteria count._ |
| Is Inconsistent With Story | True when all of the following hold: the story is done (a missing value counts as false) and the met flag is not set. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Story says done but this criterion is not met._ |
| Share of Story | Determined by priority: 0 if the story criterion count (a missing value counts as 0) is 0; in all other cases, 100 divided by the story criterion count rounded to 0 decimal place(s). | _Order 3. Percent of the story this criterion represents._ |
| Story Derived Progress | The derived progress percent of the acceptance criterion's user story. | _Order 4. Criteria-derived progress of the owning story._ |
| Criterion State | Determined by priority: “contradicts-story” if the inconsistent with story flag is set; “met” if the met flag is set; in all other cases, “pending”. | _Order 4. contradicts-story / met / pending._ |
| Needs Review | True when the criterion state is “contradicts-story”. | _Order 5. Contradicts the story's asserted status._ |
| Story is Ahead of Criterion | True when all of the following hold: the met flag is not set and the story derived progress (a missing value counts as 0) is at least 50. | _Order 5. Story is over half done while this criterion is still pending._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Criterion | Is Met | Met Flag ƒ | Story Req ID ƒ | Story Status ƒ | Story is Done ƒ | Story Criterion Count ƒ | Is Inconsistent With Story ƒ | Share of Story ƒ | Story Derived Progress ƒ | Criterion State ƒ | Needs Review ƒ | Story is Ahead of Criterion ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| us-001-ac1 | RulebookDomains contains the root plus every direct directory under rulebook-examples/ and toy-rulebooks/ (41 governed rows in the 2026-08-30 scan), and no missing filesystem paths. | true | 1.0 | US-001 | done | true | 3.0 | false | 33.0 | 100.0 | met | false | false |
| us-001-ac2 | DomainId is domain-<slug>; Area records rulebook-examples vs toy-rulebooks. | true | 1.0 | US-001 | done | true | 3.0 | false | 33.0 | 100.0 | met | false | false |
| us-001-ac3 | The two doctrine-sanctioned exception containers are flagged IsIntentionalException = TRUE. | true | 1.0 | US-001 | done | true | 3.0 | false | 33.0 | 100.0 | met | false | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Consistency Rule** | Repo-wide consistency invariants as data. Each row is a checkable rule with a fix playbook; ConsistencyFindings rows are its violations. | — |
| Name | The same as its rule code. | _Order 1. Display alias (calculated). Order 1._ |
| Rule Code | A defined attribute. | _Short slug code of the rule._ |
| Severity | A defined attribute. | _critical \| major \| minor._ |
| Scope | A defined attribute. | _demo (per project directory) \| repo (whole repository)._ |
| Statement | A defined attribute. | _The invariant in one sentence._ |
| Check Mechanism | A defined attribute. | _How the rule is verified (shell/jq sketch or derived-field reference)._ |
| Fix Playbook | A defined attribute. | _How to bring a violating project into conformance._ |
| Source Doctrine | A defined attribute. | _Where the rule is stated (CLAUDE.md section or skill)._ |
| Is Scanner Derived | A defined attribute. | _True when this rule's findings are re-derived by scripts/scan-project-slots.py; they close by re-running the scan, never by hand._ |
| Project | A defined attribute. | _FK to ProjectMetadata._ |
| Consistency Findings | A defined attribute. | _Reverse relationship: findings of this rule._ |
| Finding Count | The number of consistency findings related to the consistency rule. | _Order 1. Findings recorded under this rule (any status)._ |
| Is Critical | True when the severity is “critical”. | _Order 1. Severity is critical._ |
| Is Repo Scope | True when the scope is not “demo”. | _Order 1. Rule applies to the repo/platform rather than per demo._ |
| Open Finding Count | The total open flag across the consistency findings related to the consistency rule. | _Order 2. Open findings under this rule._ |
| Has Findings | True when the finding count is greater than 0. | _Order 2. Rule has ever been violated._ |
| Is Satisfied | True when the open finding count is 0. | _Order 3. No open findings under this rule._ |
| Satisfied Flag | Determined by priority: 1 if the open finding count is 0; in all other cases, 0. | _Order 3. 1 when satisfied — rollup carrier._ |
| Accepted or Fixed Count | Computed as the finding count minus the open finding count. | _Order 3. Findings that are fixed or accepted exceptions._ |
| Open Critical Flag | Determined by priority: 1 if all of the following hold: the critical flag is set and the open finding count is greater than 0; in all other cases, 0. | _Order 3. 1 when a critical rule has open findings._ |
| Rule State | Determined by priority: “satisfied” if the satisfied flag is set; “critical-open” if the open critical flag is 1; in all other cases, “open”. | _Order 4. satisfied / critical-open / open._ |
| Resolution Percent | Determined by priority: 100 if the finding count is 0; in all other cases, 100 times the accepted or fixed count divided by the finding count rounded to 0 decimal place(s). | _Order 4. Percent of findings resolved (fixed or accepted)._ |
| Rule Label | Computed as the rule code, followed by “ [”, followed by the rule state, followed by “]”. | _Order 5. Display label with rule state._ |
| Is Sweep Priority | True when all of the following hold: the rule state is not “satisfied” and the resolution percent is less than 50. | _Order 5. Unsatisfied and less than half resolved — sweep here first._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Rule Code | Severity | Scope | Statement | Check Mechanism | Fix Playbook | Source Doctrine | Is Scanner Derived | Finding Count ƒ | Is Critical ƒ | Is Repo Scope ƒ | Open Finding Count ƒ | Has Findings ƒ | Is Satisfied ƒ | Satisfied Flag ƒ | Accepted or Fixed Count ƒ | Open Critical Flag ƒ | Rule State ƒ | Resolution Percent ƒ | Rule Label ƒ | Is Sweep Priority ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| canonical-rulebook-path | canonical-rulebook-path | major | demo | Every project's rulebook lives directly in <project>/effortless-rulebook/, named either effortless-rulebook.json or <slug>-rulebook.json (both valid; the protocol does not dictate one). | Compare RulebookDomains.RulebookPath against RelativePath + "effortless-rulebook/" + either accepted filename (RulebookDomains.IsStandardLayout). | git mv the file into effortless-rulebook/ under either accepted name; update effortless.json -i/-o arguments; rebuild. | CLAUDE.md § Two categorically different kinds of rulebooks | false | 5.0 | false | false | 0.0 | true | true | 1.0 | 5.0 | 0.0 | satisfied | 100.0 | canonical-rulebook-path [satisfied] | false |
| effortless-json-present | effortless-json-present | major | demo | Every project directory carries a real effortless.json build configuration. | test -f <project>/effortless.json and confirm it has a ProjectTranspilers array. | effortless -init from the project root, then register transpilers with effortless -install. | effortless-init skill | false | 4.0 | false | false | 0.0 | true | true | 1.0 | 4.0 | 0.0 | satisfied | 100.0 | effortless-json-present [satisfied] | false |
| rulespeak-registered | rulespeak-registered | major | demo | Every demo effortless.json includes a rulebooktorulespeak ProjectTranspilers entry. | jq '.ProjectTranspilers[].Name' effortless.json \| grep rulebooktorulespeak | cd rulespeak && effortless -install rulebook-to-rulespeak -i ../effortless-rulebook/<slug>-rulebook.json | CLAUDE.md § Required transpilers for every new example project | false | 5.0 | false | false | 0.0 | true | true | 1.0 | 5.0 | 0.0 | satisfied | 100.0 | rulespeak-registered [satisfied] | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Consistency Finding** | Witnessed violations of ConsistencyRules, one row per (domain, rule) occurrence. This is the sweep work queue. | — |
| Name | Computed as the domain (a missing value counts as “repo”), followed by “ x ”, followed by the rule. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Display alias (calculated). Order 1._ |
| Rule | A defined attribute. | _FK to ConsistencyRules._ |
| Domain | A defined attribute. | _FK to RulebookDomains; null for repo-scope findings._ |
| Detail | A defined attribute. | _What exactly was observed._ |
| Status | A defined attribute. | _open \| fixed \| accepted-exception._ |
| Detected on | A defined attribute. | _ISO date the finding was witnessed._ |
| Is Open | True when the status is “open”. | _Order 1. Finding is still open._ |
| Open Flag | Determined by priority: 1 if the status is “open”; in all other cases, 0. | _Order 1. 1 when open — rollup carrier._ |
| Is Repo Scope | True when the domain is blank. | _Order 1. Finding is not tied to a single domain._ |
| Rule Severity | Taken from the linked rule. | _Order 1. Severity of the violated rule._ |
| Rule is Scanner Derived | True when the linked rule is scanner derived. | _Order 1. Whether the violated rule's findings are scanner-derived._ |
| Rule Code | Taken from the linked rule. | _Order 1. Code of the violated rule._ |
| Domain Name | Taken from the linked domain. | _Order 1. Name of the domain (blank for repo scope)._ |
| Is Open Critical | True when all of the following hold: the open flag is set and the rule severity is “critical”. | _Order 2. Open and critical._ |
| Is Hand Closable | True when all of the following hold: the open flag is set and the rule is scanner derived flag is not set. | _Order 2. Open and not scanner-derived: the work queue may mark it fixed or accepted-exception by hand._ |
| Domain Finding Count | Taken from the linked domain. | _Order 2. Total findings on the same domain._ |
| Rule Finding Count | Taken from the linked rule. | _Order 2. Total findings under the same rule._ |
| Domain Open Finding Count | Taken from the linked domain. | _Order 3. Open findings on the same domain._ |
| Rule Open Finding Count | Taken from the linked rule. | _Order 3. Open findings under the same rule._ |
| Is Sole Finding on Domain | True when the domain finding count (a missing value counts as 0) is 1. | _Order 3. The only finding ever recorded on its domain._ |
| Is Sole Blocker | True when all of the following hold: the open flag is set and the domain open finding count (a missing value counts as 0) is 1. | _Order 4. The one open finding keeping its domain from clean._ |
| Rule is Satisfied | True when the linked rule is satisfied. | _Order 4. Whether the rule is now fully satisfied._ |
| Domain Grade | The consistency grade of the consistency finding's domain. | _Order 4. Consistency grade of the domain._ |
| Priority | Determined by priority: “P1” if the open critical flag is set; “P2” if the sole blocker flag is set; “P3” if the open flag is set; in all other cases, “closed”. | _Order 5. P1 / P2 / P3 / closed._ |
| Is Last Mile | True when all of the following hold: the sole blocker flag is set and the domain grade (a missing value counts as an empty string) is “minor”. | _Order 5. Fixing this one finding makes its domain clean._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Detail | Status | Detected on | Is Open ƒ | Open Flag ƒ | Is Repo Scope ƒ | Rule Severity ƒ | Rule is Scanner Derived ƒ | Rule Code ƒ | Domain Name ƒ | Is Open Critical ƒ | Is Hand Closable ƒ | Domain Finding Count ƒ | Rule Finding Count ƒ | Domain Open Finding Count ƒ | Rule Open Finding Count ƒ | Is Sole Finding on Domain ƒ | Is Sole Blocker ƒ | Rule is Satisfied ƒ | Domain Grade ƒ | Priority ƒ | Is Last Mile ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| domain-effortless-rulebooks x cr-01 | Filename typo: effortless-rulesbooks-rulebook.json. | fixed | 2026-08-30T00:00:00.000Z | false | 0.0 | false | major | false | canonical-rulebook-path | Effortless Rulebooks | false | false | 7.0 | 5.0 | 1.0 | 0.0 | false | false | true | minor | closed | false |
| domain-naive-set-theory x cr-01 | Rulebook sits at the project root as effortless-rulebook.json; no effortless-rulebook/ directory. | fixed | 2026-08-30T00:00:00.000Z | false | 0.0 | false | major | false | canonical-rulebook-path | Naive Set Theory | false | false | 18.0 | 5.0 | 1.0 | 0.0 | false | false | true | minor | closed | false |
| domain-veritasium-power-laws-and-fractals x cr-01 | Rulebook is ssot/ERB_veritasium-power-laws-and-fractals.json. | fixed | 2026-08-30T00:00:00.000Z | false | 0.0 | false | major | false | canonical-rulebook-path | Veritasium Power Laws And Fractals | false | false | 17.0 | 5.0 | 1.0 | 0.0 | false | false | true | minor | closed | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Mobile Nav Tab** | Primary navigation groups of the root explorer (app/). Rendered as a top navigation bar at desktop width and a bottom tab bar at phone width; each group roots a MobileRoutes subtree. The table name is historical: there is no separate /m mobile shell. | — |
| Name | The same as its label. | _Order 1. Display alias (calculated). Order 1._ |
| Label | A defined attribute. | _Tab label._ |
| Icon | A defined attribute. | _Icon name from the lucide icon set._ |
| Root Path | A defined attribute. | _Path of the group's root route._ |
| Sort Order | A defined attribute. | _Left-to-right order in the navigation bar._ |
| Purpose | A defined attribute. | _What the navigation group is for._ |
| Project | A defined attribute. | _FK to ProjectMetadata._ |
| Mobile Routes | A defined attribute. | _Reverse relationship: routes under this navigation group._ |
| Route Count | The number of mobile routes related to the mobile nav tab. | _Order 1. Routes under this tab._ |
| Unbuilt Route Count | The total unbuilt flag across the mobile routes related to the mobile nav tab. | _Order 2. Routes under this tab with no screen yet._ |
| Has Routes | True when the route count is greater than 0. | _Order 2. Tab roots at least one route._ |
| Build Coverage Percent | Determined by priority: 0 if the route count is 0; in all other cases, 100 times the route count minus the unbuilt route count divided by the route count rounded to 0 decimal place(s). | _Order 3. Percent of routes backed by an existing screen._ |
| Is Plan Only | True when all of the following hold: the routes flag is set and the unbuilt route count is the route count. | _Order 3. Every route is still unbuilt._ |
| Is Shippable | True when the build coverage percent is 100. | _Order 4. Every route has a screen._ |
| Shippable Flag | Determined by priority: 1 if the build coverage percent is 100; in all other cases, 0. | _Order 4. 1 when shippable — rollup carrier._ |
| Tab State | Determined by priority: “shippable” if the shippable flag is set; “plan-only” if the plan only flag is set; in all other cases, “partial”. | _Order 5. shippable / plan-only / partial._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Label | Icon | Root Path | Sort Order | Purpose | Route Count ƒ | Unbuilt Route Count ƒ | Has Routes ƒ | Build Coverage Percent ƒ | Is Plan Only ƒ | Is Shippable ƒ | Shippable Flag ƒ | Tab State ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Health | Health | Activity | /consistency | 4 | Consistency rules, the findings work queue, and delivery progress read from the generated views. | 4.0 | 0.0 | true | 100.0 | false | true | 1.0 | shippable |
| Home | Home | Home | / | 1 | The platform story, the shortest getting-started path, and how the root rulebook governs the repository. | 3.0 | 0.0 | true | 100.0 | false | true | 1.0 | shippable |
| Learn | Learn | BookOpen | /concepts | 2 | Concepts (ERB, CMCC, SDLAF, the loop, views, rules, glossary) and the Claude skill catalog with its routes. | 4.0 | 0.0 | true | 100.0 | false | true | 1.0 | shippable |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Mobile Route** | Route surface of the root explorer (PLATFORM-EXPLORER-PLAN.md §3): deep-linkable routes under each navigation group. Screen names the React component (pages/<File>.jsx:<Export> under app/src/) that implements the route and stays blank until it exists, so the derived unbuilt counts are the Phase 3 build backlog. | — |
| Name | The same as its path. | _Order 1. Display alias (calculated). Order 1._ |
| Path | A defined attribute. | _Route path; :param segments mark detail routes._ |
| Title | A defined attribute. | _Screen title shown in the app bar._ |
| Tab | A defined attribute. | _FK to MobileNavTabs — the navigation group that owns this route._ |
| Parent Route | A defined attribute. | _FK to MobileRoutes — the breadcrumb parent; null for a group's root and for sibling lists._ |
| Screen | A defined attribute. | _React component implementing this route, as pages/<File>.jsx:<Export> under app/src/; blank until built._ |
| Route Kind | A defined attribute. | _dashboard \| list \| detail \| action \| settings._ |
| Sort Order | A defined attribute. | _Order within the tab._ |
| Reads Entities | A defined attribute. | _Comma list of tables the route reads (through vw_ views)._ |
| Description | A defined attribute. | _What the route shows._ |
| Child Routes | A defined attribute. | _Reverse relationship: routes whose back button returns here._ |
| Depth | Determined by priority: 0 if the path is a slash; in all other cases, the length of the path minus the length of the path with every a slash replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Number of path segments; the root path / is depth 0._ |
| Is Detail | True when the length of the path is not the length of the path with every “:” replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Route carries a :param (detail route)._ |
| Has Screen | True when the screen has a value. | _Order 1. Route is implemented by a React component._ |
| Unbuilt Flag | Determined by priority: 1 if the screen is blank; in all other cases, 0. | _Order 1. 1 when no component exists yet — rollup carrier for the Phase 3 backlog._ |
| Child Route Count | The number of mobile routes related to the mobile route. | _Order 1. Routes whose back button returns here._ |
| Tab Label | Taken from the linked tab. | _Order 1. Label of the owning tab._ |
| Entity Count | Determined by priority: 0 if the reads entities is blank; in all other cases, the length of the reads entities minus the length of the reads entities with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Number of tables the route reads._ |
| Parent Depth | Taken from the linked parent route. | _Order 2. Depth of the parent route._ |
| Is Leaf Route | True when the child route count is 0. | _Order 2. No route returns to this one._ |
| Tab Route Count | Taken from the linked tab. | _Order 2. Routes in the owning tab._ |
| Is Depth Consistent | True when the depth is at most 1 if the parent route is blank, in all other cases the depth is the parent depth plus 1. | _Order 3. A route without a parent is at most one segment deep; a child is exactly one segment deeper than its parent._ |
| Tab Unbuilt Count | The unbuilt route count of the mobile route's tab. | _Order 3. Unbuilt routes in the owning tab._ |
| Share of Tab | Determined by priority: 0 if the tab route count (a missing value counts as 0) is 0; in all other cases, 100 divided by the tab route count rounded to 0 decimal place(s). | _Order 3. Percent of the tab this route represents._ |
| Tab Coverage Percent | The build coverage percent of the mobile route's tab. | _Order 4. Build coverage of the owning tab._ |
| Route State | Determined by priority: “misparented” if the depth consistent flag is not set; “built” if the screen flag is set; in all other cases, “planned”. | _Order 4. misparented / built / planned._ |
| Is on Shippable Tab | True when the tab coverage percent (a missing value counts as 0) is 100. | _Order 5. Owning tab is fully built._ |
| Route Label | Computed as the path, followed by “ [”, followed by the route state, followed by “]”. | _Order 5. Display label with route state._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Path | Title | Screen | Route Kind | Sort Order | Reads Entities | Description | Depth ƒ | Is Detail ƒ | Has Screen ƒ | Unbuilt Flag ƒ | Child Route Count ƒ | Tab Label ƒ | Entity Count ƒ | Parent Depth ƒ | Is Leaf Route ƒ | Tab Route Count ƒ | Is Depth Consistent ƒ | Tab Unbuilt Count ƒ | Share of Tab ƒ | Tab Coverage Percent ƒ | Route State ƒ | Is on Shippable Tab ƒ | Route Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| /about-the-rulebook | /about-the-rulebook | About the Rulebook | pages/Home.jsx:AboutRulebook | detail | 3 | ProjectMetadata,OntologyAxioms,FramingInvariants,ProjectLayoutSlots,ConsistencyRules | How the root rulebook governs and explains the repository: axioms, framing invariants, the canonical project shape, and the rules derived from it. | 1 | false | true | 0.0 | 0.0 | Home | 5 | 0 | true | 3.0 | true | 0.0 | 33.0 | 100.0 | built | true | /about-the-rulebook [built] |
| /concepts/:concept | /concepts/:concept | Concept | pages/Learn.jsx:ConceptDetail | detail | 2 | Glossary,OntologyAxioms,FramingInvariants | One concept or glossary term with its definition and related terms. | 2 | true | true | 0.0 | 0.0 | Learn | 3 | 1 | true | 4.0 | true | 0.0 | 25.0 | 100.0 | built | true | /concepts/:concept [built] |
| /concepts | /concepts | Concepts | pages/Learn.jsx:Concepts | list | 1 | Glossary,OntologyAxioms,FramingInvariants,CMCCSummary | ERB, CMCC, SDLAF, the loop, views, rules, and the glossary. | 1 | false | true | 0.0 | 1.0 | Learn | 4 | — | false | 4.0 | true | 0.0 | 25.0 | 100.0 | built | true | /concepts [built] |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Skill Route** | Directed edges of the skill meta-conversation: which skill routes to which, and why (orchestrator routing table + see-also cross-references). | — |
| Name | Computed as the from skill, followed by “ -> ”, followed by the to skill. | _Order 1. Display alias (calculated). Order 1._ |
| From Skill | A defined attribute. | _FK to ClaudeSkills — the skill that routes._ |
| To Skill | A defined attribute. | _FK to ClaudeSkills — the skill routed to._ |
| Route Reason | A defined attribute. | _Why the routing exists, as stated in the source skill._ |
| From Status | Taken from the linked from skill. | _Order 1. Status of the routing skill._ |
| To Status | Taken from the linked to skill. | _Order 1. Status of the routed-to skill._ |
| Is Orchestrator Route | True when the from skill is “effortless-orchestrator”. | _Order 1. Edge comes from the orchestrator routing table._ |
| Is Deprecated Target | True when the to status is “deprecated”. | _Order 2. Routes to a deprecated skill._ |
| To Inbound Count | The inbound route count of the skill route's to skill. | _Order 2. Inbound degree of the target skill._ |
| From Outbound Count | The outbound route count of the skill route's from skill. | _Order 2. Outbound degree of the source skill._ |
| Is Hub Edge | True when the from outbound count (a missing value counts as 0) is at least 5. | _Order 3. Leaves a hub skill._ |
| Is Into Leaf | True when the to inbound count (a missing value counts as 0) is 1. | _Order 3. The only edge into its target._ |
| Is Stale | True when at least one of the following holds: the deprecated target flag is set or the from status is “deprecated”. | _Order 3. Touches a deprecated skill at either end._ |
| Edge Class | Determined by priority: “stale” if the stale flag is set; “hub-to-leaf” if the into leaf flag is set, in all other cases “hub-fanout” if the hub edge flag is set; in all other cases, “peer”. | _Order 4. stale / hub-to-leaf / hub-fanout / peer._ |
| Route Label | Computed as the from skill, followed by “ -> ”, followed by the to skill, followed by “ [”, followed by the edge class, followed by “]”. | _Order 5. Display label with edge class._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Route Reason | From Status ƒ | To Status ƒ | Is Orchestrator Route ƒ | Is Deprecated Target ƒ | To Inbound Count ƒ | From Outbound Count ƒ | Is Hub Edge ƒ | Is Into Leaf ƒ | Is Stale ƒ | Edge Class ƒ | Route Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| effortless-orchestrator -> effortless-cli | orchestrator routing table: CLI commands and install/update of the binary | active | active | true | false | 1.0 | 31.0 | true | true | false | hub-to-leaf | effortless-orchestrator -> effortless-cli [hub-to-leaf] |
| effortless-orchestrator -> effortless-init | orchestrator routing table: initializing a new project | active | active | true | false | 1.0 | 31.0 | true | true | false | hub-to-leaf | effortless-orchestrator -> effortless-init [hub-to-leaf] |
| effortless-orchestrator -> effortless-setup-postgres | orchestrator routing table: first-run Postgres setup | active | active | true | false | 1.0 | 31.0 | true | true | false | hub-to-leaf | effortless-orchestrator -> effortless-setup-postgres [hub-to-leaf] |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Layout Slot** | The canonical root/example/toy project shape as first-class, scan-witnessed data. | — |
| Name | The same as its title. | _Order 1. Human display alias._ |
| Title | A defined attribute. | _Human label of the slot._ |
| Kind | A defined attribute. | _file \| directory \| executable \| manifest \| rulebook \| rulebook-table \| readme-final-section \| transpiler \| init-db \| one-of-directories \| start-script-syntax \| start-script-restart \| start-script-urls \| start-script-health._ |
| Pattern | A defined attribute. | _The exact path or manifest condition checked._ |
| Required for Root | A defined attribute. | _The repository root must fill this slot._ |
| Required for Example | A defined attribute. | _A fully implemented example must fill this slot._ |
| Required for Toy | A defined attribute. | _Every governed toy must fill this universal slot._ |
| Description | A defined attribute. | _Why the slot exists._ |
| Project | A defined attribute. | _FK to the root ProjectMetadata row._ |
| Witnesses | A defined attribute. | _Reverse relationship: project scans of this slot._ |
| Witness Count | The number of project slot witnesses related to the project layout slot. | _Order 1. Projects scanned for this slot._ |
| Present Count | The total present flag across the project slot witnesses related to the project layout slot. | _Order 2. Projects that currently fill this slot._ |
| Implementation Gap Count | The total implementation gap flag across the project slot witnesses related to the project layout slot. | _Order 3. Projects missing this slot when required for full implementation._ |
| Coverage Percent | Determined by priority: 0 if the witness count is 0; in all other cases, 100 times the present count divided by the witness count rounded to 0 decimal place(s). | _Order 3. Percent of scanned projects that fill this slot._ |
| Is Universally Filled | True when the coverage percent is 100. | _Order 4. Every scanned project fills this slot._ |
| Slot Health | Determined by priority: “clean” if the implementation gap count is 0; “few-gaps” if the implementation gap count is at most 3; in all other cases, “widespread”. | _Order 4. clean \| few-gaps \| widespread._ |
| Slot Label | Computed as the title, followed by “ [”, followed by the slot health, followed by “]”. | _Order 5. Display label with current health._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Kind | Pattern | Required for Root | Required for Example | Required for Toy | Description | Witness Count ƒ | Present Count ƒ | Implementation Gap Count ƒ | Coverage Percent ƒ | Is Universally Filled ƒ | Slot Health ƒ | Slot Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| effortless.json | effortless.json | manifest | effortless.json | true | true | true | A valid project build manifest with a ProjectTranspilers array. | 44.0 | 43.0 | 0.0 | 98.0 | false | clean | effortless.json [clean] |
| effortless-rulebook/ | effortless-rulebook/ | directory | effortless-rulebook/ | true | true | true | The folder containing the project's authoritative rulebook hub. | 44.0 | 42.0 | 0.0 | 95.0 | false | clean | effortless-rulebook/ [clean] |
| rulebook JSON | rulebook JSON | rulebook | effortless-rulebook/{effortless-rulebook.json\|<slug>-rulebook.json} | true | true | true | Exactly one accepted hub file directly inside effortless-rulebook/. | 44.0 | 42.0 | 0.0 | 95.0 | false | clean | rulebook JSON [clean] |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Slot Witness** | Strict filesystem/manifest witnesses for every governed project x canonical slot. Refresh with scripts/scan-project-slots.py. | — |
| Name | The same as its project slot witness ID. | _Order 1. Display alias._ |
| Domain | A defined attribute. | _FK to the governed project row._ |
| Slot | A defined attribute. | _FK to the canonical layout slot._ |
| Is Present | A defined attribute. | _The strict scan currently passes this slot._ |
| Witnessed Path | A defined attribute. | _The matched repository-relative path or transpiler Name._ |
| Witnessed Detail | A defined attribute. | _Exact observed success or failure._ |
| Witnessed on | A defined attribute. | _ISO date of the scan._ |
| Present Flag | Determined by priority: 1 if the present flag is set; in all other cases, 0. | _Order 1. 1 when present._ |
| Slot Required for Root | True when the linked slot is required for root. | _Order 1. Whether the slot is required of the repository root._ |
| Slot Required for Example | True when the linked slot is required for example. | _Order 1. Whether the slot is required for full example implementation._ |
| Slot Required for Toy | True when the linked slot is required for toy. | _Order 1. Whether the slot is universal for toys._ |
| Domain Area | Taken from the linked domain. | _Order 1. Physical project area._ |
| Domain Kind | Taken from the linked domain. | _Order 1. The declared Kind (root \| toy \| example) of the witnessed project._ |
| Domain is Exception | True when the project slot witness's domain is an intentional exception. | _Order 1. Whether the row is a doctrine-sanctioned non-project container._ |
| Is Required Here | True when all of the following hold: it is not the case that the domain is exception (a missing value counts as false) and at least one of the following holds: all of the following hold: the domain kind is “root” and the slot required for root (a missing value counts as false); all of the following hold: the domain kind is “example” and the slot required for example (a missing value counts as false); or all of the following hold: the domain kind is “toy” and the slot required for toy (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 2. The slot is required for this row's declared Kind._ |
| Implementation Gap Flag | Determined by priority: 1 if all of the following hold: the present flag is not set; it is not the case that the domain is exception (a missing value counts as false); and at least one of the following holds: all of the following hold: the domain kind is “root” and the slot required for root (a missing value counts as false) or all of the following hold: the domain kind is not “root” and the slot required for example (a missing value counts as false); in all other cases, 0. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 2. 1 when this absence prevents full implementation._ |
| Universal Gap Flag | Determined by priority: 1 if all of the following hold: the present flag is not set; it is not the case that the domain is exception (a missing value counts as false); and the slot required for toy (a missing value counts as false); in all other cases, 0. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 2. 1 when a universal slot is absent._ |
| Is Gap | True when all of the following hold: the present flag is not set and the required here flag is set. | _Order 3. Required here and absent._ |
| Gap Flag | Determined by priority: 1 if all of the following hold: the present flag is not set and the required here flag is set; in all other cases, 0. | _Order 3. 1 when this required-here slot is absent._ |
| Required Here Flag | Determined by priority: 1 if the required here flag is set; in all other cases, 0. | _Order 3. 1 when this slot is required here._ |
| Required Present Flag | Determined by priority: 1 if all of the following hold: the present flag is set and the required here flag is set; in all other cases, 0. | _Order 3. 1 when a required-here slot is present._ |
| Witness State | Determined by priority: “gap” if the gap flag is set; “filled” if the present flag is set; in all other cases, “optional-empty”. | _Order 4. gap \| filled \| optional-empty._ |
| Is Blocking Gap | True when the witness state is “gap”. | _Order 5. A current required-here conformance blocker._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Is Present | Witnessed Path | Witnessed Detail | Witnessed on | Present Flag ƒ | Slot Required for Root ƒ | Slot Required for Example ƒ | Slot Required for Toy ƒ | Domain Area ƒ | Domain Kind ƒ | Domain is Exception ƒ | Is Required Here ƒ | Implementation Gap Flag ƒ | Universal Gap Flag ƒ | Is Gap ƒ | Gap Flag ƒ | Required Here Flag ƒ | Required Present Flag ƒ | Witness State ƒ | Is Blocking Gap ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| domain-acme-corporation:slot-effortless-json | true | toy-rulebooks/acme-corporation/effortless.json | valid manifest with ProjectTranspilers | 2026-12-17 | 1.0 | true | true | true | toy-rulebooks | toy | false | true | 0.0 | 0.0 | false | 0.0 | 1.0 | 1.0 | filled | false |
| domain-acme-corporation:slot-rulebook-dir | true | toy-rulebooks/acme-corporation/effortless-rulebook | found effortless-rulebook/ | 2026-12-17 | 1.0 | true | true | true | toy-rulebooks | toy | false | true | 0.0 | 0.0 | false | 0.0 | 1.0 | 1.0 | filled | false |
| domain-acme-corporation:slot-rulebook-file | true | toy-rulebooks/acme-corporation/effortless-rulebook/acme-corporation-rulebook.json | exactly one accepted hub file | 2026-12-17 | 1.0 | true | true | true | toy-rulebooks | toy | false | true | 0.0 | 0.0 | false | 0.0 | 1.0 | 1.0 | filled | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **CMCC Summary** | One-line CMCC framing for the platform rulebook itself: what it is, what it generates, and what conformance it claims. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | Top-level rulebook describing the ERB project itself: rulebook-as-hub SSoT, the CLI-hosted local transpiler bus (11 substrate routes), admin portal (Viewer/Developer roles, navigation, screens, APIs, write-through invariant), AppUsers + permissions, build pipeline, conformance testing. | 286 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Goal** | The primary goal of the platform: the load-bearing claim the project is built to demonstrate. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | Demonstrate that a single declarative rulebook (effortless-rulebook.json) can generate working, conformant code in 10+ execution substrates that all produce identical results — AND that the developer experience on top of it (the admin portal) is itself driven entirely by rulebook entities (navigation, roles, screens, permissions, users). | 339 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Architectural Highlight** | The architectural pattern that makes the platform work: input spokes write to the rulebook, output spokes read from it, conformance binds them. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | effortless-rulebook.json is the DURABLE SSoT. Input spokes (admin portal, Airtable, LLM, manual JSON) all write into it. Output spokes (Python, Go, Postgres, Excel, OWL, PlantUML, Explain-DAG, English, COBOL, ARM64, Entity Framework, Airtable reverse-sync) all read from it. Every substrate passes the same conformance tests. | 325 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Execution Substrate** | Runtime environments that execute business rules derived from the rulebook | — |
| Name | A defined attribute. | _Human-readable substrate name_ |
| Technology | A defined attribute. | _Language/platform (PostgreSQL, Python, Go, Excel, OWL, PlantUML, etc.)_ |
| Relative Path | A defined attribute. | _Path within repo: execution-substrates/{technology}/_ |
| Injector Script | A defined attribute. | _Code generation script: inject-into-{technology}.py_ |
| Test Script | A defined attribute. | _Conformance test script: take-test.py_ |
| Transpiler Source | A defined attribute. | _licensed-effortless-tool \| local-injector \| external. WHO BUILT THE GENERATOR — provenance, not trustworthiness. Replaces the old IsProduction column. See FramingInvariants.framing-003._ |
| Maturity | A defined attribute. | _prototype \| demonstrating \| reference-quality — how complete THIS substrate's implementation is. Independent of TranspilerSource._ |
| Expressive Completeness | A defined attribute. | _full \| partial-aggregation \| partial-formula \| shape-only — which formula classes this substrate can faithfully evaluate. A factual property of the substrate engine._ |
| Can Be Answer Key | A defined attribute. | _Can serve as the oracle (SSoT) in a conformance run if the user designates it. True for any substrate whose output is fully witnessable. NOT an authority ranking — see ax-002._ |
| Determinism | A defined attribute. | _deterministic \| stochastic \| externally-influenced — pure-function reproducibility class of the substrate_ |
| Runtime Kind | A defined attribute. | _database \| spreadsheet \| binary \| text-emit \| graph \| docs — what kind of artifact this substrate produces / runs as_ |
| Status | A defined attribute. | _Operational status (active, proof-of-concept, deprecated). Lifecycle, not trustworthiness._ |
| Description | A defined attribute. | _Purpose and capabilities_ |
| Catalog Tools | A defined attribute. | _Reverse relationship: AddToolCatalog rows whose SubstrateId points here._ |
| Local Tool Routes | A defined attribute. | _Reverse relationship: LocalToolRoutes rows whose SubstrateId points here._ |
| Tradeoffs | A defined attribute. | _Reverse relationship: SubstrateTradeoffs rows whose SubstrateId points here._ |
| Project | A defined attribute. | _FK to ProjectMetadata — roots this catalog row to the platform row so repo-wide rollups exist on one dashboard record._ |
| Is Fully Expressive | True when the expressive completeness is “full”. | _Order 1. Substrate expresses every formula type (Expressive = full)._ |
| Fully Expressive Flag | Determined by priority: 1 if the expressive completeness is “full”; in all other cases, 0. | _Order 1. 1 when fully expressive — rollup carrier._ |
| Is Reference Quality | True when the maturity is “reference-quality”. | _Order 1. Maturity is reference-quality._ |
| Tradeoff Count | The number of substrate tradeoffs related to the execution substrate. | _Order 1. Tradeoff rows recorded for this substrate._ |
| Proxy Route Count | The number of local tool routes related to the execution substrate. | _Order 1. Local transpiler routes that produce this substrate._ |
| Catalog Tool Count | The number of add tool catalog related to the execution substrate. | _Order 1. Add-tool catalog entries targeting this substrate._ |
| Is Peer Complete | True when all of the following hold: the fully expressive flag is set and the can be answer key flag is set. | _Order 2. Fully expressive and eligible as an answer key — a peer-complete substrate._ |
| Peer Complete Flag | Determined by priority: 1 if all of the following hold: the fully expressive flag is set and the can be answer key flag is set; in all other cases, 0. | _Order 2. 1 when peer-complete — rollup carrier._ |
| Has Proxy Route | True when the proxy route count is greater than 0. | _Order 2. Reachable through the local transpiler bus._ |
| Is Cataloged | True when the catalog tool count is greater than 0. | _Order 2. Installable from the add-tool catalog._ |
| Is Bus Reachable Peer | True when all of the following hold: the peer complete flag is set and the proxy route flag is set. | _Order 3. Peer-complete and reachable on the local bus._ |
| Is Installable Peer | True when all of the following hold: the peer complete flag is set and the cataloged flag is set. | _Order 3. Peer-complete and installable from the catalog._ |
| Readiness Score | Computed as the count of the following that hold: the peer complete flag is set; the proxy route flag is set; and the cataloged flag is set. | _Order 3. Peer-complete + bus route + catalog entry (0-3)._ |
| Readiness Band | Determined by priority: “ready” if the readiness score is 3; “partial” if the readiness score is at least 1; in all other cases, “absent”. | _Order 4. ready / partial / absent._ |
| Ready Flag | Determined by priority: 1 if the readiness score is 3; in all other cases, 0. | _Order 4. 1 when ready — rollup carrier._ |
| Is Showcase Substrate | True when all of the following hold: the readiness band is “ready” and the reference quality flag is set. | _Order 5. Ready on every axis and reference-quality._ |

<details open>
<summary>Example data</summary>

| Name | Technology | Relative Path | Injector Script | Test Script | Transpiler Source | Maturity | Expressive Completeness | Can Be Answer Key | Determinism | Runtime Kind | Status | Description | Is Fully Expressive ƒ | Fully Expressive Flag ƒ | Is Reference Quality ƒ | Tradeoff Count ƒ | Proxy Route Count ƒ | Catalog Tool Count ƒ | Is Peer Complete ƒ | Peer Complete Flag ƒ | Has Proxy Route ƒ | Is Cataloged ƒ | Is Bus Reachable Peer ƒ | Is Installable Peer ƒ | Readiness Score ƒ | Readiness Band ƒ | Ready Flag ƒ | Is Showcase Substrate ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Binary (ARM64) | ARM64 Assembly | execution-substrates/binary/ | inject-into-binary.py | take-test.py | local-injector | prototype | partial-formula | false | deterministic | binary | proof-of-concept | ARM64 assembly proof-of-concept; demonstrates lowest-level code generation | false | 0.0 | false | 8.0 | 1.0 | 1.0 | false | 0.0 | true | true | false | false | 2.0 | partial | 0.0 | false |
| Python | Python | execution-substrates/python/ | inject-into-python.py | take-test.py | local-injector | demonstrating | full | true | deterministic | text-emit | active | Local Python implementation: dataclasses + calculated field functions | true | 1.0 | false | 8.0 | 1.0 | 1.0 | true | 1.0 | true | true | true | true | 3.0 | ready | 1.0 | false |
| Go | Go | execution-substrates/golang/ | inject-into-golang.py | take-test.py | local-injector | demonstrating | full | true | deterministic | text-emit | active | Local Go implementation: structs + business logic | true | 1.0 | false | 8.0 | 1.0 | 1.0 | true | 1.0 | true | true | true | true | 3.0 | ready | 1.0 | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Orchestration Component** | Central orchestration logic that coordinates rulebook loading, injection, and testing | — |
| Name | A defined attribute. | — |
| File Path | A defined attribute. | _Relative path from repo root_ |
| Language | A defined attribute. | — |
| Purpose | A defined attribute. | — |
| Dependencies | A defined attribute. | _Comma-separated list of other components_ |
| Dependency Count | Determined by priority: 0 if the dependencies is blank; in all other cases, the length of the dependencies minus the length of the dependencies with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Number of comma-separated dependencies listed (lossy parse of the Dependencies string)._ |
| Is Shell Script | True when the language is “Bash”. | _Order 1. Component is a Bash script._ |
| Dependency Band | Determined by priority: “leaf” if the dependency count is 0; “light” if the dependency count is at most 2; in all other cases, “heavy”. | _Order 2. leaf / light / heavy by dependency count._ |
| Is Heavy Shell | True when all of the following hold: the shell script flag is set and the dependency band is “heavy”. | _Order 3. Bash script with a heavy dependency fan-in._ |
| Review Priority | Determined by priority: “review” if the heavy shell flag is set; “watch” if the dependency band is “heavy”; in all other cases, “ok”. | _Order 4. review / watch / ok._ |
| Needs Review | True when the review priority is “review”. | _Order 5. Flagged for dependency review._ |

<details open>
<summary>Example data</summary>

| Name | File Path | Language | Purpose | Dependencies | Dependency Count ƒ | Is Shell Script ƒ | Dependency Band ƒ | Is Heavy Shell ƒ | Review Priority ƒ | Needs Review ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| Start Entry | start.sh | Bash | Top-level entry point: boots the admin portal (web UI) for the active rulebook project; falls back to legacy CLI menu with --cli flag | run-web-portal.sh, orchestrate.sh | 2 | true | light | false | ok | false |
| Shared Utilities | orchestration/shared.py | Python | Common functions: load_rulebook(), parse formulas, type mapping | None | 1 | false | light | false | ok | false |
| Formula Parser | orchestration/formula_parser.py | Python | Parse and execute Excel-style formulas (IF, AND, OR, CONCAT, LEFT, RIGHT, etc.) | shared.py | 1 | false | light | false | ok | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Local Tool Route** | The repo's local transpiler routes, hosted by the effortless CLI itself (`effortless serve -port 4242` over effortless-tools/ at the repo root). Each tool is a folder whose transpiler.py calls orchestration/local_tool_shim.py, which translates the CLI's EFFORTLESS_INPUT_DIR/EFFORTLESS_OUTPUT_DIR contract into the injectors' ERB_RULEBOOK_PATH/ERB_OUTPUT_DIR one. Replaced the hand-rolled ssotme-proxy on 2026-09-12. | — |
| Name | The same as its route. | _Order 1. Display alias (calculated). Order 1._ |
| Route | A defined attribute. | _POST /{route-name}_ |
| Substrate ID | A defined attribute. | _FK to ExecutionSubstrates.SubstrateId_ |
| Injector Script | A defined attribute. | _Backing script that the route runs; null for upstream Effortless tools (e.g. airtable-to-rulebook)_ |
| Description | A defined attribute. | — |
| Http Method | Computed as the first the position of a space within the route minus 1 character(s) of the route. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. HTTP verb parsed from the Route string._ |
| Route Path | Computed as the position of a space within the route plus 1 character(s) of the route starting at position 200. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Path portion of the Route string._ |
| Has Substrate | True when the substrate ID has a value. | _Order 1. Route is bound to an execution substrate._ |
| Is Post | True when the http method is “POST”. | _Order 2. Route is invoked with POST._ |
| Route Slug | Computed as the route path with every a slash replaced by an empty string. | _Order 2. Transpiler name (path without the leading slash)._ |
| Substrate is Fully Expressive | True when the linked substrate ID is fully expressive. | _Order 2. Whether the bound substrate is fully expressive._ |
| Is Full Bus Route | True when all of the following hold: the substrate flag is set and the substrate is fully expressive (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Route produces a fully expressive substrate._ |
| Is Post Spoke | True when all of the following hold: the post flag is set and the substrate flag is not set. | _Order 3. POST route that is a hub spoke rather than a substrate._ |
| Route Class | Determined by priority: “full-substrate” if the full bus route flag is set; “partial-substrate” if the substrate flag is set; “spoke” if the post spoke flag is set; in all other cases, “other”. | _Order 4. full-substrate / partial-substrate / spoke / other._ |
| Is Bus Headline | True when the route class is “full-substrate”. | _Order 5. A route worth listing first in the bus section._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Route | Injector Script | Description | Http Method ƒ | Route Path ƒ | Has Substrate ƒ | Is Post ƒ | Route Slug ƒ | Substrate is Fully Expressive ƒ | Is Full Bus Route ƒ | Is Post Spoke ƒ | Route Class ƒ | Is Bus Headline ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| POST /oss-rulebook-to-python | POST /oss-rulebook-to-python | execution-substrates/python/inject-into-python.py | Generate Python dataclass + calc library from rulebook | POST | /oss-rulebook-to-python | true | true | oss-rulebook-to-python | true | true | false | full-substrate | true |
| POST /oss-rulebook-to-golang | POST /oss-rulebook-to-golang | execution-substrates/golang/inject-into-golang.py | Generate Go structs + business logic from rulebook | POST | /oss-rulebook-to-golang | true | true | oss-rulebook-to-golang | true | true | false | full-substrate | true |
| POST /oss-rulebook-to-binary | POST /oss-rulebook-to-binary | execution-substrates/binary/inject-into-binary.py | Generate ARM64 assembly calculation stub from rulebook | POST | /oss-rulebook-to-binary | true | true | oss-rulebook-to-binary | false | false | false | partial-substrate | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Testing Framework** | Conformance testing: prove all substrates compute identically | — |
| Name | A defined attribute. | — |
| File Path | A defined attribute. | — |
| Purpose | A defined attribute. | — |
| Scope | A defined attribute. | _global (all substrates) or per-substrate_ |
| Is Global | True when the scope is “global”. | _Order 1. Scope is global (not per-domain)._ |
| Is Glob Pattern | True when the length of the file path (a missing value counts as an empty string) is not the length of the file path (a missing value counts as an empty string) with every “*” replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. FilePath is a glob rather than a single file._ |
| Is Global Glob | True when all of the following hold: the global flag is set and the glob pattern flag is set. | _Order 2. Global-scope component matched by glob._ |
| Scope Label | Determined by priority: “global-glob” if the global glob flag is set; “global-file” if the global flag is set; in all other cases, “domain”. | _Order 3. global-glob / global-file / domain._ |
| Is Domain Agnostic | True when the scope label is not “domain”. | _Order 4. Not bound to a single domain._ |
| Agnostic Label | Determined by priority: “domain-agnostic” if the domain agnostic flag is set; in all other cases, “domain-bound”. | _Order 5. domain-agnostic / domain-bound._ |

<details open>
<summary>Example data</summary>

| Name | File Path | Purpose | Scope | Is Global ƒ | Is Glob Pattern ƒ | Is Global Glob ƒ | Scope Label ƒ | Is Domain Agnostic ƒ | Agnostic Label ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Test Case Definitions | test-cases/*.yaml | YAML scenarios defining inputs and expected outputs; shared across all substrates | global | true | true | true | global-glob | true | domain-agnostic |
| Substrate-Specific Take-Test | execution-substrates/{technology}/take-test.py | Load rulebook, execute test cases, compare results against expected | per-substrate | false | false | false | domain | false | domain-bound |
| Test Orchestrator | orchestration/test-orchestrator.py | Run all substrate tests; aggregate pass/fail; identify conformance gaps | global | true | false | false | global-file | true | domain-agnostic |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Core Data Flow** | End-to-end flows from rulebook to execution and testing | — |
| Name | A defined attribute. | — |
| Steps | A defined attribute. | _Pipe-delimited sequence of steps_ |
| Triggers | A defined attribute. | _When this flow runs_ |
| Outputs | A defined attribute. | _Artifacts produced_ |
| Invariant | A defined attribute. | _Hard rule the flow must preserve (e.g. write-through, SSoT precedence)_ |
| Step Count | Determined by priority: 0 if the steps is blank; in all other cases, the length of the steps minus the length of the steps with every “|” replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Number of pipe-separated steps._ |
| Has Invariant | True when the invariant has a value. | _Order 1. Flow states an invariant it preserves._ |
| Is Multi Step | True when the step count is greater than 1. | _Order 2. Flow has more than one step._ |
| Is Invariant Backed | True when all of the following hold: the invariant flag is set and the step count is greater than 0. | _Order 2. Has steps and states the invariant they preserve._ |
| Flow Maturity | Determined by priority: “pipeline” if the multi step flag is set, in all other cases “atomic” if the invariant backed flag is set; in all other cases, “undocumented”. | _Order 3. pipeline / atomic / undocumented._ |
| Is Pipeline | True when the flow maturity is “pipeline”. | _Order 4. Multi-step, invariant-backed flow._ |
| Flow Label | Determined by priority: the name, followed by “ [pipeline]” if the pipeline flag is set; in all other cases, the name. | _Order 5. Display label marking pipelines._ |

<details open>
<summary>Example data</summary>

| Name | Steps | Triggers | Outputs | Invariant | Step Count ƒ | Has Invariant ƒ | Is Multi Step ƒ | Is Invariant Backed ƒ | Flow Maturity ƒ | Is Pipeline ƒ | Flow Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Start → Admin Portal | User runs ./start.sh \| Detect active rulebook project \| Start the local transpiler host on :4242 if not running \| Launch the CLI orchestrator menu (./start.sh --portal instead brings up the React explorer + generated rulebook editor) | User runs `./start.sh` (default entry point) | CLI orchestrator menu (or the React explorer with --portal), local transpiler host running | — | 4 | false | true | false | undocumented | false | Start → Admin Portal |
| Project Build (via the local transpiler host) | User triggers build in admin portal OR runs `effortless build` in active project \| effortless CLI walks ProjectTranspilers in active project's effortless.json \| For each transpiler with proxy URL, POST rulebook to localhost:4242 \| Proxy invokes injector script \| Generated files written to project's output folders | Admin portal Build button, CLI `effortless build`, or post-save hook after rulebook edit | Substrate code generated under rulebook-examples/{project}/{substrate}/ | — | 5 | false | true | false | undocumented | false | Project Build (via the local transpiler host) |
| Pull from Airtable (optional input spoke) | User chooses 'Pull from Airtable' in admin portal \| Call airtable-to-rulebook \| Write effortless-rulebook.json \| Reload portal Postgres editor from JSON | Admin portal action OR legacy CLI menu | Updated effortless-rulebook.json, portal Postgres rehydrated | — | 4 | false | true | false | undocumented | false | Pull from Airtable (optional input spoke) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Dependency** | External tools and their roles | — |
| Name | A defined attribute. | — |
| Version | A defined attribute. | — |
| Type | A defined attribute. | _Language, tool, service, or external API_ |
| Purpose | A defined attribute. | — |
| Required | A defined attribute. | — |
| Is Language | True when the type is “Language”. | _Order 1. Dependency is a language runtime._ |
| Required Flag | Determined by priority: 1 if the required flag is set; in all other cases, 0. | _Order 1. 1 when required — rollup carrier._ |
| Is Required Language | True when all of the following hold: the language flag is set and the required flag is set. | _Order 2. A language runtime the repo cannot run without._ |
| Criticality | Determined by priority: “core” if the required language flag is set; “required” if the required flag is set; in all other cases, “optional”. | _Order 3. core / required / optional._ |
| Is Core | True when the criticality is “core”. | _Order 4. Required language runtime._ |
| Bootstrap Tier | Determined by priority: “tier-0” if the core flag is set; “tier-1” if the required flag is set; in all other cases, “tier-2”. | _Order 5. tier-0 / tier-1 / tier-2 install order._ |

<details open>
<summary>Example data</summary>

| Name | Version | Type | Purpose | Required | Is Language ƒ | Required Flag ƒ | Is Required Language ƒ | Criticality ƒ | Is Core ƒ | Bootstrap Tier ƒ |
|---|---|---|---|---|---|---|---|---|---|---|
| Python | 3.8+ | Language | Orchestration scripts, injectors, test runners | true | true | 1.0 | true | core | true | tier-0 |
| Bash | latest | Language | Menu orchestration, subprocess management | true | true | 1.0 | true | core | true | tier-0 |
| Go | 1.19+ | Language | Go substrate code generation and testing | false | true | 0.0 | false | optional | false | tier-2 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Add Tool Catalog** | Tools the developer can install into the active project via the Add Tool screen. Same catalog the `effortless -install` CLI consumes; the portal is just a thin UI over the CLI so behaviour stays canonical. | — |
| Name | A defined attribute. | — |
| Category | A defined attribute. | _substrate \| spoke-input \| spoke-output \| docs_ |
| Source | A defined attribute. | _local-proxy \| effortless-registry_ |
| Install URL | A defined attribute. | _URL passed to `effortless -install`_ |
| Output Path | A defined attribute. | _Default RelativePath under the project (e.g. /python, /golang)_ |
| Substrate ID | A defined attribute. | _FK to ExecutionSubstrates for code-gen tools_ |
| Description | A defined attribute. | — |
| Is Local Proxy | True when the source is “local-proxy”. | _Order 1. Tool is served by the local transpiler host._ |
| Substrate Name | Taken from the linked substrate ID. | _Order 1. Name of the target substrate._ |
| Substrate Maturity | Taken from the linked substrate ID. | _Order 1. Maturity of the target substrate._ |
| Is Proxy Backed Reference | True when all of the following hold: the local proxy flag is set and the substrate maturity is “reference-quality”. | _Order 2. Local-proxy tool whose substrate is reference-quality._ |
| Substrate is Fully Expressive | True when the linked substrate ID is fully expressive. | _Order 2. Whether the substrate is fully expressive._ |
| Substrate is Peer Complete | True when the linked substrate ID is a peer complete. | _Order 3. Whether the substrate is peer-complete._ |
| Is Peer Complete Tool | True when all of the following hold: the substrate is fully expressive (a missing value counts as false) and the proxy backed reference flag is set. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Local-proxy tool for a fully expressive reference substrate._ |
| Tool Tier | Determined by priority: “tier-1” if the peer complete tool flag is set; “tier-2” if the substrate is peer complete (a missing value counts as false); in all other cases, “tier-3”. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 4. tier-1 / tier-2 / tier-3._ |
| Is Recommended Install | True when all of the following hold: the tool tier is “tier-1” and the local proxy flag is set. | _Order 5. Tier-1 tool served by the local bus._ |

<details open>
<summary>Example data</summary>

| Name | Category | Source | Install URL | Output Path | Description | Is Local Proxy ƒ | Substrate Name ƒ | Substrate Maturity ƒ | Is Proxy Backed Reference ƒ | Substrate is Fully Expressive ƒ | Substrate is Peer Complete ƒ | Is Peer Complete Tool ƒ | Tool Tier ƒ | Is Recommended Install ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| oss-rulebook-to-python | substrate | local-proxy | http://localhost:4242/oss-rulebook-to-python | /python | Python dataclasses + calc library | true | Python | demonstrating | false | true | true | false | tier-2 | false |
| oss-rulebook-to-golang | substrate | local-proxy | http://localhost:4242/oss-rulebook-to-golang | /golang | Go structs + business logic | true | Go | demonstrating | false | true | true | false | tier-2 | false |
| oss-rulebook-to-binary | substrate | local-proxy | http://localhost:4242/oss-rulebook-to-binary | /binary | ARM64 assembly calc stub | true | Binary (ARM64) | prototype | false | false | false | false | tier-3 | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Substrate Contract Phase** | The three-phase contract every execution substrate implements. Inject is structural (schema → SDK), Execute is functional (compute), Grade is comparison. All three are 100% domain-agnostic — they translate whatever the rulebook defines without knowing what it means. Together with EvaluationSteps (the substeps within each phase) and EvaluationArtifacts (the JSON files that flow between phases), this forms the full evaluation subgraph: Phase → Steps → Artifacts. | — |
| Order | A defined attribute. | — |
| Name | A defined attribute. | — |
| Domain Agnostic | A defined attribute. | _Whether this phase's code is generic across all rulebooks. All three are true by design._ |
| Input | A defined attribute. | — |
| Output | A defined attribute. | — |
| Script Pattern | A defined attribute. | _Filename pattern under each execution-substrates/<technology>/ folder._ |
| Description | A defined attribute. | — |
| Why Domain Agnostic | A defined attribute. | _Explains how this phase remains generic — i.e. what it must NOT contain._ |
| Input Artifact ID | A defined attribute. | _FK to EvaluationArtifacts.ArtifactId — the canonical input artifact this phase consumes. [Soft reference to EvaluationArtifacts.ArtifactId; kept raw because EvaluationArtifacts.Produced/ConsumedByPhaseId already point artifacts -> phases and a FK here would create a table-level cycle.]_ |
| Output Artifact ID | A defined attribute. | _FK to EvaluationArtifacts.ArtifactId — the canonical output artifact this phase produces. [Soft reference to EvaluationArtifacts.ArtifactId; kept raw because EvaluationArtifacts.Produced/ConsumedByPhaseId already point artifacts -> phases and a FK here would create a table-level cycle.]_ |
| Failure Mode | A defined attribute. | _What going wrong in this phase actually looks like — e.g. injector emits a domain word, execute calls a hand-written helper, grader hides field-level disagreement._ |
| Evaluation Steps | A defined attribute. | _Reverse relationship: EvaluationSteps rows whose PhaseId points here._ |
| Produced Artifacts | A defined attribute. | _Reverse relationship: EvaluationArtifacts rows whose ProducedByPhaseId points here._ |
| Consumed Artifacts | A defined attribute. | _Reverse relationship: EvaluationArtifacts rows whose ConsumedByPhaseId points here._ |
| Step Count | The number of evaluation steps related to the substrate contract phase. | _Order 1. Evaluation steps in this phase._ |
| Produced Artifact Count | The number of evaluation artifacts related to the substrate contract phase. | _Order 1. Artifacts produced by this phase._ |
| Consumed Artifact Count | The number of evaluation artifacts related to the substrate contract phase. | _Order 1. Artifacts consumed by this phase._ |
| Is First Phase | True when the order is 1. | _Order 1. First phase of the contract._ |
| Is Productive | True when the produced artifact count is greater than 0. | _Order 2. Produces at least one artifact._ |
| Artifact Throughput | Computed as the produced artifact count plus the consumed artifact count. | _Order 2. Artifacts touched by the phase._ |
| Has Steps | True when the step count is greater than 0. | _Order 2. Phase is decomposed into evaluation steps._ |
| Is Fully Modeled | True when all of the following hold: the productive flag is set and the steps flag is set. | _Order 3. Produces artifacts and is decomposed into steps._ |
| Throughput Per Step | Determined by priority: 0 if the step count is 0; in all other cases, the artifact throughput divided by the step count rounded to 2 decimal place(s). | _Order 3. Artifacts touched per step._ |
| Phase Health | Determined by priority: “dense” if the throughput per step is at least 1, in all other cases “modeled” if the fully modeled flag is set; in all other cases, “sparse”. | _Order 4. dense / modeled / sparse._ |
| Is Dense Phase | True when the phase health is “dense”. | _Order 5. Fully modeled with at least one artifact per step._ |

<details open>
<summary>Example data</summary>

| Order | Name | Domain Agnostic | Input | Output | Script Pattern | Description | Why Domain Agnostic | Input Artifact ID | Output Artifact ID | Failure Mode | Step Count ƒ | Produced Artifact Count ƒ | Consumed Artifact Count ƒ | Is First Phase ƒ | Is Productive ƒ | Artifact Throughput ƒ | Has Steps ƒ | Is Fully Modeled ƒ | Throughput Per Step ƒ | Phase Health ƒ | Is Dense Phase ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | Execute | true | blank-test.json (raw fields + null computed fields) | test-answers.json (all fields, including computed) | execution-substrates/<technology>/take-test.{py,go,sh} | Reads blank-test.json, populates the generated entity structures, calls the generated Calc*() functions to fill in computed columns, emits test-answers.json. | The test runner does NOT know what fields mean. It just unmarshals JSON, calls the generated functions, and remarshal the result. Same main() pattern works for every rulebook. | artifact-blank-test | artifact-test-answers | take-test calls a hand-written helper instead of a generated Calc*() function — substrate now encodes business logic instead of just hosting it. | 4.0 | 1.0 | 2.0 | false | true | 3.0 | true | true | 0.75 | modeled | false |
| 3 | Grade | true | test-answers.json (substrate output) + answer-key.json (from rulebook seed data) | test-results.md (per-substrate) + all-tests-results.md (aggregate) | orchestration/test-orchestrator.py | Field-by-field, row-by-row comparison of every substrate's test-answers.json against the canonical answer-key.json derived from the rulebook seed data. No substrate holds a privileged position; answer keys come from the rulebook, not from any one substrate. | The grader compares JSON structures. It has no opinion about which fields exist or what they mean — disagreement is reported field-by-field. | artifact-test-answers | artifact-test-results | Grader pre-decides which substrate is authoritative — that's a privileged-substrate bug (violates ax-002). Or it aggregates pass/fail without preserving the field-level diff. | 4.0 | 1.0 | 2.0 | false | true | 3.0 | true | true | 0.75 | modeled | false |
| 1 | Inject | true | effortless-rulebook.json (schema + formulas) | Runnable substrate artifact (SDK / schema / workbook / ontology / DDL) | execution-substrates/<technology>/inject-into-<technology>.py | Reads the rulebook schema and generates entity structures (1:1 with entities) plus computation functions (1:1 with computed columns). When the rulebook changes, re-running the injector regenerates the substrate artifact — the injector itself never changes. | The injector script must contain ZERO domain words (no 'language', 'workflow', 'syntax', 'customer'). It only translates generic rulebook structures into target-language constructs. | artifact-rulebook | artifact-substrate | Injector mentions any domain word — that's the signature of a leak. The fix is in the injector, never in a hand-edit to the substrate output. | 4.0 | 1.0 | 1.0 | true | true | 2.0 | true | true | 0.5 | modeled | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Evaluation Step** | Substeps within each SubstrateContractPhase. Inject, Execute, and Grade each decompose into a small number of concrete substeps the orchestrator executes in order. This is the layer below SubstrateContractPhases — it answers 'what specifically happens inside phase-execute?' Used by the admin portal's Tests screen to render the actual stages a substrate run goes through. | — |
| Phase ID | A defined attribute. | _FK to SubstrateContractPhases.PhaseId._ |
| Order | A defined attribute. | _Order within the parent phase._ |
| Name | A defined attribute. | — |
| Description | A defined attribute. | — |
| Mechanism | A defined attribute. | _The actual code path — script file, function, or pipeline stage._ |
| Invariant | A defined attribute. | _A rule this step must preserve to remain domain-agnostic / conformance-preserving._ |
| Phase Name | Taken from the linked phase ID. | _Order 1. Name of the owning phase._ |
| Phase Order | Taken from the linked phase ID. | _Order 1. Order of the owning phase._ |
| Is First Step | True when the order is 1. | _Order 1. First step within its phase._ |
| Phase Step Count | Taken from the linked phase ID. | _Order 2. How many steps the owning phase has._ |
| Is in First Phase | True when the phase order is 1. | _Order 2. Belongs to the first contract phase._ |
| Is Last Step | True when the order is the phase step count (a missing value counts as 0). | _Order 3. Final step of its phase._ |
| Position Percent | Determined by priority: 0 if the phase step count (a missing value counts as 0) is 0; in all other cases, 100 times the order divided by the phase step count rounded to 0 decimal place(s). | _Order 3. Position within the phase as a percent._ |
| Step Role | Determined by priority: “entry” if the first step flag is set; “exit” if the last step flag is set; in all other cases, “middle”. | _Order 4. entry / exit / middle._ |
| Is Boundary Step | True when the step role is not “middle”. | _Order 5. Entry or exit step of its phase._ |

<details open>
<summary>Example data</summary>

| Order | Name | Description | Mechanism | Invariant | Phase Name ƒ | Phase Order ƒ | Is First Step ƒ | Phase Step Count ƒ | Is in First Phase ƒ | Is Last Step ƒ | Position Percent ƒ | Step Role ƒ | Is Boundary Step ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Load blank-test | Read blank-test.json — rows with raw fields populated and all calculated fields nulled out. | take-test.<lang> JSON unmarshal | Blank-test is the SAME file for every substrate in a given run — substrates do not pre-process it. | Execute | 2 | true | 4.0 | false | false | 25.0 | entry | true |
| 2 | Hydrate entities | Construct in-memory entity instances from the rows, using the substrate's generated structures. | Generated constructor / DDL insert / workbook row | Hydration uses only generated code; no manual entity construction. | Execute | 2 | false | 4.0 | false | false | 50.0 | middle | false |
| 3 | Compute calculated fields | Invoke each generated Calc<Field>() function to fill in calculated, lookup, and aggregation fields. | Per-substrate Calc* dispatch | Substrate executes generated functions only — it does NOT recompute formulas itself or inline business logic. | Execute | 2 | false | 4.0 | false | false | 75.0 | middle | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Evaluation Artifact** | The JSON / Markdown files that flow between SubstrateContractPhases. Each artifact is a contract: a file with a known schema produced by one phase and consumed by the next. This table is the artifact registry — what each file IS, where it lives, who writes it, who reads it. Together with SubstrateContractPhases.InputArtifactId/OutputArtifactId, this gives the evaluation pipeline a fully-witnessed data-flow graph. | — |
| Name | A defined attribute. | — |
| Format | A defined attribute. | _json \| markdown \| html \| binary \| source-tree_ |
| Path Pattern | A defined attribute. | _Where the artifact lives on disk, with <placeholders> for variable parts._ |
| Produced by Phase ID | A defined attribute. | _FK to SubstrateContractPhases.PhaseId — the phase that writes this artifact. Null for inputs that come from outside the evaluation pipeline (e.g. the rulebook itself)._ |
| Consumed by Phase ID | A defined attribute. | _FK to SubstrateContractPhases.PhaseId — the phase that reads this artifact. Null for terminal outputs (e.g. the human-facing report)._ |
| Derived From | A defined attribute. | _Plain-text description of how this artifact is derived — important for proving no substrate is privileged._ |
| Description | A defined attribute. | — |
| Is Source Artifact | True when the produced by phase ID is blank. | _Order 1. Not produced by any phase (an input to the contract)._ |
| Is JSON | True when the format is “json”. | _Order 1. Artifact format is JSON._ |
| Producer Phase Name | Taken from the linked produced by phase ID. | _Order 1. Producing phase name._ |
| Consumer Phase Name | Taken from the linked consumed by phase ID. | _Order 1. Consuming phase name._ |
| Producer Step Count | Taken from the linked produced by phase ID. | _Order 2. Steps in the producing phase._ |
| Is JSON Source | True when all of the following hold: the source artifact flag is set and the JSON flag is set. | _Order 2. A JSON input to the contract._ |
| Producer is Productive | True when the linked produced by phase ID is productive. | _Order 3. Whether the producing phase is productive._ |
| Is Pipeline Handoff | True when all of the following hold: the JSON source flag is not set and the producer step count (a missing value counts as 0) is greater than 0. | _Order 3. Produced by a decomposed phase and passed onward._ |
| Artifact Role | Determined by priority: “seed” if the JSON source flag is set; “handoff” if the pipeline handoff flag is set; in all other cases, “terminal”. | _Order 4. seed / handoff / terminal._ |
| Is Seed Artifact | True when the artifact role is “seed”. | _Order 5. JSON input that seeds the contract._ |

<details open>
<summary>Example data</summary>

| Name | Format | Path Pattern | Derived From | Description | Is Source Artifact ƒ | Is JSON ƒ | Producer Phase Name ƒ | Consumer Phase Name ƒ | Producer Step Count ƒ | Is JSON Source ƒ | Producer is Productive ƒ | Is Pipeline Handoff ƒ | Artifact Role ƒ | Is Seed Artifact ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| answer-key.json | json | rulebook-examples/<domain>/testing/answer-key.json | Rulebook seed data — every field including computed ones, evaluated FROM THE RULEBOOK (not from any substrate). The canonical oracle. | The grader's reference. Rulebook-derived so no substrate is privileged. If you find yourself sourcing answer-key from one substrate's output, that's a bug (violates ax-002). | true | true | — | Grade | — | true | — | false | seed | true |
| blank-test.json | json | rulebook-examples/<domain>/testing/blank-test.json | Rulebook seed data with all calculated/lookup/aggregation fields nulled out. Produced by orchestration, not by any substrate. | The exam: rows with raw fields populated and computed fields blank. Every substrate gets the SAME blank-test for a given run. | true | true | — | Execute | — | true | — | false | seed | true |
| Rulebook JSON | json | rulebook-examples/<domain>/effortless-rulebook/<domain>-rulebook.json (or effortless-platform/effortless-rulebook/effortless-rulebook.json for the platform itself) | Hand-authored OR pulled from Airtable via airtable-to-rulebook (an input spoke, not a phase output). | The single durable SSoT for a project. All other artifacts in this table are mechanically derivable from this one. | true | true | — | Inject | — | true | — | false | seed | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Substrate Tradeoff Dimension** | The fixed taxonomy of dimensions used to characterize every substrate. Pro/con statements in SubstrateTradeoffs are scoped to one of these dimensions, so substrates can be compared apples-to-apples (e.g. 'who's fastest?' = filter SubstrateTradeoffs by DimensionId=dim-speed). Adding a dimension here means committing to fill it in for every substrate. | — |
| Name | A defined attribute. | — |
| Description | A defined attribute. | — |
| Order | A defined attribute. | _Display order in UI._ |
| Tradeoffs | A defined attribute. | _Reverse relationship: SubstrateTradeoffs rows whose DimensionId points here._ |
| Tradeoff Count | The number of substrate tradeoffs related to the substrate tradeoff dimension. | _Order 1. Tradeoff rows on this dimension._ |
| Has Tradeoffs | True when the tradeoff count is greater than 0. | _Order 2. At least one substrate is assessed on this dimension._ |
| Fully Expressive Tradeoff Count | The total substrate full flag across the substrate tradeoffs related to the substrate tradeoff dimension. | _Order 3. Tradeoffs on this dimension from fully expressive substrates._ |
| Full Coverage Percent | Determined by priority: 0 if the tradeoff count is 0; in all other cases, 100 times the fully expressive tradeoff count divided by the tradeoff count rounded to 0 decimal place(s). | _Order 4. Percent of tradeoffs on this dimension from fully expressive substrates._ |
| Is Fully Covered | True when the full coverage percent is 100. | _Order 5. Only fully expressive substrates are assessed here._ |

<details open>
<summary>Example data</summary>

| Name | Description | Order | Tradeoff Count ƒ | Has Tradeoffs ƒ | Fully Expressive Tradeoff Count ƒ | Full Coverage Percent ƒ | Is Fully Covered ƒ |
|---|---|---|---|---|---|---|---|
| Accuracy | Observed conformance rate on the answer-key — deterministic substrates are 100% by construction; stochastic substrates are bounded by their grading model. | 2 | 10.0 | true | 6.0 | 60.0 | false |
| Debuggability | How easy it is to investigate a failure: stepping through generated code, inspecting intermediate state, reading the artifact in a familiar tool. | 6 | 10.0 | true | 6.0 | 60.0 | false |
| Expressive completeness | Which formula classes the substrate can faithfully evaluate: full \| partial-aggregation \| partial-formula \| shape-only. | 3 | 10.0 | true | 6.0 | 60.0 | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Substrate Tradeoff** | Per-(Substrate × Dimension) Pro/Con/Note. The same fixed dimension set (see SubstrateTradeoffDimensions) is applied to every substrate, so 'why pick Postgres over Python?' or 'why does English cost so much?' is answerable by filtering this table. NOT a ranking — see ax-002 (no privileged substrate). Each row records a factual property along one comparable axis. | — |
| Name | Computed as the substrate ID, followed by “:”, followed by the dimension ID. | _Order 1. Display alias (calculated). Order 1._ |
| Substrate ID | A defined attribute. | _FK to ExecutionSubstrates.SubstrateId._ |
| Dimension ID | A defined attribute. | _FK to SubstrateTradeoffDimensions.DimensionId._ |
| Pro | A defined attribute. | _What this substrate does WELL along this dimension. Null if neutral or weak._ |
| Con | A defined attribute. | _What this substrate does POORLY along this dimension. Null if neutral or strong._ |
| Note | A defined attribute. | _Additional context — e.g. quantitative observation, edge case, source of measurement._ |
| Substrate Name | Taken from the linked substrate ID. | _Order 1. Substrate name._ |
| Dimension Name | Taken from the linked dimension ID. | _Order 1. Dimension name._ |
| Dimension Order | Taken from the linked dimension ID. | _Order 1. Dimension display order._ |
| Has Note | True when the note has a value. | _Order 1. A qualifying note is recorded._ |
| Substrate is Fully Expressive | True when the linked substrate ID is fully expressive. | _Order 2. Whether the substrate is fully expressive._ |
| Substrate Full Flag | The fully expressive flag of the substrate tradeoff's substrate ID. | _Order 2. 1 when the substrate is fully expressive — rollup carrier._ |
| Dimension Tradeoff Count | Taken from the linked dimension ID. | _Order 2. How many tradeoffs share this dimension._ |
| Is Full Substrate Noted | True when all of the following hold: the substrate is fully expressive (a missing value counts as false) and the note flag is set. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 3. Fully expressive substrate with a qualifying note._ |
| Dimension Full Count | The fully expressive tradeoff count of the substrate tradeoff's dimension ID. | _Order 4. Fully expressive entries sharing this dimension._ |
| Is Dominant Dimension Entry | True when all of the following hold: the substrate is fully expressive (a missing value counts as false) and the dimension full count (a missing value counts as 0) is at least 5. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 5. Fully expressive entry on a dimension dominated by fully expressive substrates._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Pro | Con | Note | Substrate Name ƒ | Dimension Name ƒ | Dimension Order ƒ | Has Note ƒ | Substrate is Fully Expressive ƒ | Substrate Full Flag ƒ | Dimension Tradeoff Count ƒ | Is Full Substrate Noted ƒ | Dimension Full Count ƒ | Is Dominant Dimension Entry ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| substrate-001:dim-accuracy | Deterministic — same input always produces same output. | Partial-formula coverage means it fails conformance on formula classes it doesn't yet handle. | — | Binary (ARM64) | Accuracy | 2 | false | false | 0.0 | 10.0 | false | 6.0 | false |
| substrate-001:dim-runtime-cost | Effectively free per run. | — | — | Binary (ARM64) | Runtime cost | 8 | false | false | 0.0 | 10.0 | false | 6.0 | false |
| substrate-001:dim-debuggability | — | Stepping through ARM64 assembly is impractical for business-rule debugging. | — | Binary (ARM64) | Debuggability | 6 | false | false | 0.0 | 10.0 | false | 6.0 | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Fuzzy Grading Provider** | LLM providers usable for fuzzy grading of the English substrate — the ONLY non-deterministic substrate. All other substrates execute formulas deterministically; English requires an LLM to interpret prose into computed values. Use low temperature (0.1) for repeatability. | — |
| Name | A defined attribute. | — |
| Model | A defined attribute. | — |
| Env Var | A defined attribute. | _Environment variable holding the API key. Null for local providers._ |
| Determinism | A defined attribute. | _'non-deterministic' for all LLMs; low temperature reduces variance but does not eliminate it._ |
| Typical Accuracy | A defined attribute. | _Observed conformance on the English substrate against deterministic answer keys._ |
| Speed Relative to Deterministic | A defined attribute. | _Order-of-magnitude slowdown vs. a deterministic substrate like Python or Postgres._ |
| Local Runtime | A defined attribute. | _True if runnable without network._ |
| Notes | A defined attribute. | — |
| Is Deterministic | True when the determinism is “deterministic”. | _Order 1. Provider grades deterministically._ |
| Requires API Key | True when the env var has a value. | _Order 1. Provider needs an API key from the environment._ |
| Is Local Deterministic | True when all of the following hold: the local runtime flag is set and the deterministic flag is set. | _Order 2. Runs locally and deterministically._ |
| Is Cloud Keyed | True when all of the following hold: the local runtime flag is not set and the requires API key flag is set. | _Order 2. Remote provider gated by an API key._ |
| Provider Class | Determined by priority: “local-deterministic” if the local deterministic flag is set; “cloud-llm” if the cloud keyed flag is set; in all other cases, “other”. | _Order 3. local-deterministic / cloud-llm / other._ |
| Is Preferred Provider | True when the provider class is “local-deterministic”. | _Order 4. Local and deterministic — the preferred grader._ |
| Provider Label | Determined by priority: the name, followed by “ (preferred)” if the preferred provider flag is set; in all other cases, the name. | _Order 5. Display label marking the preferred grader._ |

<details open>
<summary>Example data</summary>

| Name | Model | Env Var | Determinism | Typical Accuracy | Speed Relative to Deterministic | Local Runtime | Notes | Is Deterministic ƒ | Requires API Key ƒ | Is Local Deterministic ƒ | Is Cloud Keyed ƒ | Provider Class ƒ | Is Preferred Provider ƒ | Provider Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Anthropic | Claude Sonnet | ANTHROPIC_API_KEY | non-deterministic | ~85% on rulebook English specs | 2-3 orders of magnitude slower | false | Alternative to OpenAI. Comparable accuracy on this task. | false | true | false | true | cloud-llm | false | Anthropic |
| Ollama (local) | Llama 3.2 | — | non-deterministic | lower than hosted models | 3-4 orders of magnitude slower on CPU; less on GPU | true | Runs against localhost:11434. Useful for offline / no-cost runs at the cost of accuracy. | false | false | false | false | other | false | Ollama (local) |
| OpenAI | GPT-4o | OPENAI_API_KEY | non-deterministic | ~85% on rulebook English specs | 2-3 orders of magnitude slower | false | Default provider for llm-fuzzy-grader.py. | false | true | false | true | cloud-llm | false | OpenAI |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Project Configuration** | Configuration files and their purposes | — |
| Name | The same as its file name. | _Order 1. Display alias (calculated). Order 1._ |
| File Name | A defined attribute. | — |
| File Path | A defined attribute. | — |
| Format | A defined attribute. | — |
| Purpose | A defined attribute. | — |
| Maintained by | A defined attribute. | _human (manual edits) or tool (auto-generated)_ |
| Is Human Maintained | True when the maintained by is “human”. | _Order 1. File is hand-maintained rather than generated._ |
| Is JSON | True when the format is “JSON”. | _Order 1. File format is JSON._ |
| Is Human JSON | True when all of the following hold: the human maintained flag is set and the JSON flag is set. | _Order 2. Hand-maintained JSON config (the kind that drifts)._ |
| Drift Risk | Determined by priority: “high” if the human JSON flag is set; “medium” if the human maintained flag is set; in all other cases, “low”. | _Order 3. Likelihood the file drifts from the rulebook._ |
| Needs Guard | True when the drift risk is “high”. | _Order 4. Hand-maintained JSON that deserves a build-time validator._ |
| Guard Label | Determined by priority: “guard: validate on build” if the needs guard flag is set; in all other cases, “no guard needed”. | _Order 5. Recommended guard for the file._ |

<details open>
<summary>Example data</summary>

| Name ƒ | File Name | File Path | Format | Purpose | Maintained by | Is Human Maintained ƒ | Is JSON ƒ | Is Human JSON ƒ | Drift Risk ƒ | Needs Guard ƒ | Guard Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| effortless.json | effortless.json | ./effortless.json | JSON | SSoTme project definition: transpilers, versions, base IDs, API keys | human | true | true | true | high | true | guard: validate on build |
| CLAUDE.md | CLAUDE.md | ./CLAUDE.md | Markdown | Project instructions and architecture overview for Claude Code | human | true | false | false | medium | false | no guard needed |
| bases.json | bases.json | orchestration/bases.json | JSON | Catalog of swappable Airtable bases with IDs, names, complexity levels | human | true | true | true | high | true | guard: validate on build |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Build Pipeline** | The effortless.json contract that both the admin portal and the CLI consume. There is ONE pipeline definition per project; both surfaces are thin wrappers around `effortless build` so they stay in lockstep. | — |
| Name | The same as its aspect. | _Order 1. Display alias (calculated). Order 1._ |
| Aspect | A defined attribute. | — |
| Portal Location | A defined attribute. | _Where in the portal this aspect surfaces_ |
| Cli Equivalent | A defined attribute. | — |
| Authority | A defined attribute. | _File or system that holds the canonical state_ |
| Has Cli Equivalent | True when the cli equivalent has a value. | _Order 1. A CLI equivalent is documented for this portal aspect._ |
| Is Project Scoped | True when the length of the authority (a missing value counts as an empty string) is not the length of the authority (a missing value counts as an empty string) with every “{active-project}” replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> | _Order 1. Authority is resolved per active project._ |
| Is Cli Parity Gap | True when the cli equivalent flag is not set. | _Order 2. Portal-only aspect with no CLI equivalent (a PortalCliParity violation)._ |
| Is Scoped With Cli | True when all of the following hold: the project scoped flag is set and the cli equivalent flag is set. | _Order 2. Project-scoped and mirrored on the CLI._ |
| Parity State | Determined by priority: “portal-only” if the cli parity gap flag is set; “scoped-parity” if the scoped with cli flag is set; in all other cases, “global-parity”. | _Order 3. portal-only / scoped-parity / global-parity._ |
| Is Parity Violation | True when the parity state is “portal-only”. | _Order 4. Breaks the PortalCliParity claim._ |
| Parity Flag | Determined by priority: 0 if the parity violation flag is set; in all other cases, 1. | _Order 5. 1 when portal and CLI agree — rollup carrier._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Aspect | Portal Location | Cli Equivalent | Authority | Has Cli Equivalent ƒ | Is Project Scoped ƒ | Is Cli Parity Gap ƒ | Is Scoped With Cli ƒ | Parity State ƒ | Is Parity Violation ƒ | Parity Flag ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| List installed transpilers | List installed transpilers | n/a (admin portal retired; see CliEquivalent) | cat effortless.json \| jq .ProjectTranspilers | {active-project}/effortless.json (ProjectTranspilers array) | true | true | false | true | scoped-parity | false | 1.0 |
| Add a transpiler | Add a transpiler | n/a (admin portal retired; see CliEquivalent) | effortless -install <proxy-url> -i <rulebook> | Both invoke the same `effortless -install` command — portal shells out so behaviour matches CLI exactly. | true | false | false | false | global-parity | false | 1.0 |
| Remove a transpiler | Remove a transpiler | n/a (admin portal retired; see CliEquivalent) | edit effortless.json or `effortless -uninstall <name>` | {active-project}/effortless.json | true | true | false | true | scoped-parity | false | 1.0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Portal Cli Parity** | The portal and the `./start.sh --cli` interface are peer interfaces to the same effortless.json pipeline; portal behaviour cannot drift from CLI behaviour. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | The React explorer (`--portal`) and `./start.sh`'s CLI orchestrator menu are peer interfaces to the SAME effortless.json pipeline. Install Tool, Build, Clean, Test, and project switching all shell out to the same `effortless` CLI commands — so portal behaviour cannot drift from CLI behaviour. | 293 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Write Through Invariant** | The portal-vs-rulebook write-through invariant: Postgres is the live editor, JSON is the durable SSoT, every save writes to both. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | The generated rulebook editor's Postgres database is the LIVE EDITOR; the rulebook JSON is the DURABLE SSOT. Every save in the editor must write to BOTH (in the same logical transaction). If Postgres is dropped, the editor rebuilds from JSON. If JSON is lost, the editor has no source of truth. | 294 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Bootstrap Story** | The cold-start story: from `git clone` to a running portal with a default user landing on Home. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | Cold start: `git clone && ./start.sh` → launches the CLI orchestrator menu (`orchestration/orchestrate.sh`) by default. `./start.sh --portal` instead boots the local transpiler host on :4242, brings up the generated rulebook editor (Postgres + API + UI), and starts the React explorer on :42440, opening the browser there. The whole story unfolds from one command either way. | 375 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Developer Journey** | The intended developer path through the portal: Home → project → Rulebook → Substrates → Builds → Tests → Input Spokes → Users. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | CLI: pick a project from the orchestrator menu → build it → run its substrates → grade conformance → open the report. Portal (`--portal`): Home → pick a project (or accept the active one) → Rulebook to see what the project means → Substrates to see what it generates → Builds to see how it built → Tests to verify conformance → Input Spokes to see where edits come from. Both surfaces tell the same story; the CLI is the default, the explorer is `--portal`. | 457 | true | ready | true | primary (ready) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Resilience Claim** | The resilience claim: dropping the Postgres editor at any time is safe, because `./start.sh` rebuilds it from JSON. | — |
| Name | A defined attribute. | _Identifier for this narrative entry (single-row tables use 'primary')._ |
| Description | A defined attribute. | _The full narrative content for this concept._ |
| Description Length | Computed as the length of the description. | _Order 1. Character length of the narrative text._ |
| Is Substantive | True when the description length is at least 200. | _Order 2. Narrative is at least 200 characters (not a placeholder)._ |
| Narrative State | Determined by priority: “ready” if the substantive flag is set; in all other cases, “stub”. | _Order 3. ready / stub._ |
| Is Ready | True when the narrative state is “ready”. | _Order 4. Narrative is ready for publication._ |
| Section Label | Determined by priority: the name, followed by “ (ready)” if the ready flag is set; in all other cases, the name, followed by “ (stub)”. | _Order 5. Display label with readiness._ |

<details open>
<summary>Example data</summary>

| Name | Description | Description Length ƒ | Is Substantive ƒ | Narrative State ƒ | Is Ready ƒ | Section Label ƒ |
|---|---|---|---|---|---|---|
| primary | Drop the entire Postgres editor any time. `./start.sh --portal` rebuilds it from JSON. The rulebook JSON travels with the repo; the editor DB does not. | 151 | false | stub | false | primary (stub) |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Table** | One row per table in this rulebook, mirrored from its structure by the Sync step. Security permissions and delivery features point at these rows rather than at bare table names. | — |
| Table Name | A defined attribute. | _The rulebook table name again, kept as a plain column so it can be displayed and filtered like any other field._ |
| Description | A defined attribute. | _What this table holds. Copied from the rulebook on first sync and never overwritten afterwards, so edits made here stick._ |
| Is Meta Table | A defined attribute. | _True when this table exists to serve the editor or a module (an ERB table, a settings bag) rather than the domain. Set by sync._ |
| Is Tenant Scoped | A defined attribute. | _True when rows of this table belong to one tenant and must be filtered by tenant for every non-exempt role._ |
| Tenant Parent Table | A defined attribute. | _For a tenant-scoped table with no tenant column of its own: the parent table the tenant is reached through._ |
| Tenant Parent Field | A defined attribute. | _The field on this table that points at TenantParentTable, when tenancy is inherited from a parent._ |
| Sort Order | A defined attribute. | _Display order in lists and reports._ |

<details open>
<summary>Example data</summary>

| Table Name | Description | Is Meta Table | Is Tenant Scoped | Tenant Parent Field | Sort Order |
|---|---|---|---|---|---|
| AcceptanceCriteria | Acceptance criteria per user story (progress-report contract). | false | — | — | 30 |
| AddToolCatalog | Tools the developer can install into the active project via the Add Tool screen. Same catalog the `effortless -install` CLI consumes; the portal is just a thin UI over the CLI so behaviour stays canonical. | false | — | — | 47 |
| ArchitecturalHighlight | The architectural pattern that makes the platform work: input spokes write to the rulebook, output spokes read from it, conformance binds them. | false | — | — | 40 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Field** | One row per field of every table in this rulebook, mirrored by the Sync step. Field-level permissions point at these rows. | — |
| ERB Table | A defined attribute. | _The table this field belongs to._ |
| Field Name | A defined attribute. | _The field name as it appears in the rulebook schema._ |
| Field Type | A defined attribute. | _How the value is produced: raw, calculated, lookup, relationship or aggregation. Only raw and relationship fields are real columns on the base table._ |
| Datatype | A defined attribute. | _The rulebook datatype: string, integer, number, boolean, datetime._ |
| Is Primary Key | A defined attribute. | _True for the field that identifies a row of its table._ |
| Description | A defined attribute. | _What this field means. Copied from the rulebook on first sync and never overwritten afterwards._ |

<details open>
<summary>Example data</summary>

| Field Name | Field Type | Datatype | Is Primary Key | Description |
|---|---|---|---|---|
| AcceptanceCriterionId | raw | string | true | PK. |
| Criterion | raw | string | false | Testable statement that must hold for the story to be accepted. |
| CriterionState | calculated | string | false | Order 4. contradicts-story / met / pending. |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role** | A named role that users hold. Its default CRUD and default row filter apply to every table unless an ERBRoleTablePermissions row overrides them. Each role becomes a database role and gets its own schema of permitted views. | — |
| Title | A defined attribute. | _Human-readable name shown in the editor._ |
| Description | A defined attribute. | _What this role is for and who typically holds it._ |
| Default CRUD | A defined attribute. | _Default permissions as any subset of the letters C, R, U and D, for example R or CRUD. Applies to every table with no override._ |
| Default Row Filter | A defined attribute. | _Default row restriction as a predicate, for example customer_email = {{email}}. Empty means every row. Overridden per table by ERBRoleTablePermissions.RowFilter._ |
| Is Admin Equivalent | A defined attribute. | _True for a role that bypasses every restriction and sees every table and row._ |
| Is Tenant Exempt | A defined attribute. | _True for a role allowed to see across tenants; tenant-scoped tables then need no row filter for it._ |
| Sort Order | A defined attribute. | _Display order._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB User** | The people and service accounts that sign in to the application, each holding one role. Identity helpers can resolve a signed-in user to a row here by email or external id. | — |
| Email Address | A defined attribute. | _The email address the user signs in with. Unique._ |
| Display Name | A defined attribute. | _Name shown in the application._ |
| ERB Role | A defined attribute. | _The role this user holds._ |
| External User ID | A defined attribute. | _The subject (sub) claim of the identity provider token, when the application resolves users by id rather than email._ |
| Is Active | A defined attribute. | _False disables the account without deleting its history._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role Table Permission** | A per-table override of one role default CRUD and row filter. A table with no row here inherits the role defaults. | — |
| ERB Role | A defined attribute. | _The role this override belongs to._ |
| ERB Table | A defined attribute. | _The table being overridden._ |
| CRUD | A defined attribute. | _Permissions for this table as a subset of C, R, U and D. Empty means no access._ |
| Row Filter | A defined attribute. | _Row restriction for this table as a predicate; may use {{variable}} placeholders. Empty falls back to the role default filter._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Role Field Permission** | A per-field override for one role, used to hide or protect individual columns such as cost, margin or personal data that the table-level grant would otherwise expose. | — |
| ERB Role | A defined attribute. | _The role this override belongs to._ |
| ERB Field | A defined attribute. | _The field being overridden._ |
| CRUD | A defined attribute. | _Permissions for this field as a subset of C, R, U and D. Omitting R removes the column from the role view; omitting U removes it from the role update grant._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Context Variable** | The identity facts a row filter may refer to as {{name}}. Each becomes a generated helper function app.name() that reads the current transaction token or resolves from other helpers. Seeded with user_id, email and role. | — |
| Datatype | A defined attribute. | _The value type: string, integer, number or boolean. Drives the cast applied in generated SQL._ |
| Source | A defined attribute. | _jwt-claim to read a claim from the transaction token, or resolver to compute the value with ResolverSql._ |
| Claim Path | A defined attribute. | _For jwt-claim: the claim to read, for example email or app_metadata.tenant._ |
| Resolver SQL | A defined attribute. | _For resolver: a SQL expression returning one value; may call other helpers such as app.email()._ |
| Description | A defined attribute. | _What this variable represents and where its value ultimately comes from._ |

<details open>
<summary>Example data</summary>

| Datatype | Source | Claim Path | Resolver SQL | Description |
|---|---|---|---|---|
| string | jwt-claim | email | — | The email address of the signed-in user. |
| string | resolver | — | select erb_role from public.vw_erb_users where lower(email_address) = lower(app.email()) limit 1 | The role of the signed-in user, looked up in ERBUsers by email. |
| string | jwt-claim | sub | — | The identity provider subject of the signed-in user. |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Epic** | The large themes user stories are grouped under. Each epic belongs to one package. | — |
| Title | A defined attribute. | _Epic name shown in the report._ |
| ERB Package | A defined attribute. | _The package this epic is sold as part of._ |
| Sort Order | A defined attribute. | _Display order within the package._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Effort Class** | Complexity bands a story is placed in. The weight multiplies acceptance criteria into units of work, so it moves the price. The most demanding band must be named G3. | — |
| Title | A defined attribute. | _Band name such as Routine or Demanding._ |
| Complexity Weight | A defined attribute. | _Multiplier applied per acceptance criterion. Must be non-zero for any band a story uses._ |
| Sort Order | A defined attribute. | _Display order from easiest to hardest._ |

<details open>
<summary>Example data</summary>

| Title | Complexity Weight | Sort Order |
|---|---|---|
| Routine | 1 | 1 |
| Involved | 1.6 | 2 |
| Demanding | 2.5 | 3 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Delivery Discipline** | How every quoted price divides across kinds of work. The client-visible shares must sum to 100. | — |
| Title | A defined attribute. | _Discipline name._ |
| Share Percent | A defined attribute. | _Percentage of every price attributed to this discipline._ |
| Description | A defined attribute. | _What this discipline covers._ |
| Client Visible | A defined attribute. | _False hides the discipline from the client-facing report and from the sum-to-100 check._ |
| Sort Order | A defined attribute. | _Display order._ |

<details open>
<summary>Example data</summary>

| Title | Share Percent | Description | Client Visible | Sort Order |
|---|---|---|---|---|
| Assurance | 30 | Testing and acceptance. | true | 2 |
| Build | 70 | Modelling and generation. | true | 1 |

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Build Phase** | The phases work is scheduled and priced in. Exactly one phase is the current bid. | — |
| Phase Number | A defined attribute. | _Ordinal of this phase in the plan._ |
| Title | A defined attribute. | _Phase name shown in the report._ |
| Quoted Price | A defined attribute. | _The price quoted for this phase, in the currency of the proposal._ |
| Duration Months | A defined attribute. | _Planned duration in months._ |
| Phase Kind | A defined attribute. | _fixed-price, time-and-materials or priced-option. Drives the commercial grouping._ |
| Is Current Bid | A defined attribute. | _True for the single phase this document is asking for._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB User Story** | The atom of scope: one selectable piece of work, placed in a phase, an epic, a feature and an effort class. | — |
| Req ID | A defined attribute. | _The requirement identifier shown to the client, for example ACC-01._ |
| Story Text | A defined attribute. | _The story in the form: as a role I can do something so that outcome._ |
| ERB Build Phase | A defined attribute. | _The phase this story is delivered in._ |
| ERB Epic | A defined attribute. | _The epic this story sits under. Read directly, not inferred through the feature._ |
| ERB Feature | A defined attribute. | _The feature this story implements._ |
| ERB Effort Class | A defined attribute. | _The complexity band, chosen by what the work is._ |
| Depends on Story | A defined attribute. | _A story that must exist before this one. Drives the scope cascade; must be acyclic._ |
| Needs New Rulebook Modelling | A defined attribute. | _True when delivering this story requires new core modelling in the rulebook._ |
| Spike Coverage Percent | A defined attribute. | _How much of this story was prototyped before the bid, as a percentage._ |
| Rulebook Gap Note | A defined attribute. | _The note shown when the story needs new modelling._ |
| Roadblock | A defined attribute. | _When set, the story is waiting on someone outside the build._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Acceptance Criterion** | What is being committed to for a story, one testable statement per row. The unit of pricing and the acceptance ledger. | — |
| ERB User Story | A defined attribute. | _The story this criterion belongs to._ |
| Criterion | A defined attribute. | _The testable statement._ |
| Sort Order | A defined attribute. | _The order criteria are read in._ |
| Depends on Criterion | A defined attribute. | _A criterion that must pass before this one is meaningful._ |
| Is Accepted | A defined attribute. | _True once the client has accepted this criterion as met._ |

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **ERB Proposal Section** | Your own prose for the Progress Report, keyed by section. A meta table that drives the document only. | — |
| Section Key | A defined attribute. | _Which section this targets, for example what-this-is or cost-curve._ |
| Title | A defined attribute. | _Heading override; blank keeps the shipped heading._ |
| Body | A defined attribute. | _The prose. Supports **bold**, *italic* and {placeholder} facts._ |
| Mode | A defined attribute. | _replace, append or prepend; default append._ |
| Sort Order | A defined attribute. | _Order within a section key._ |
| Client Visible | A defined attribute. | _False hides this row from the client-facing document._ |

## 2 Fact Types

- a **framing invariant** may reference one **ontology axiom**
- a **platform feature** may reference one **ontology axiom**
- a **rulebook domain** may reference one **rulebook domain**
- a **rulebook domain** may reference one **rulebook flavor**
- a **rulebook domain** references exactly one **project metadata**
- a **rulebook domain** may reference one **project slot witness**
- a **rulebook domain** may reference one **project launch profile**
- a **project launch profile** references exactly one **rulebook domain**
- a **project launch profile** may reference one **project local service**
- a **project local service** references exactly one **project launch profile**
- a **legacy runner capability** references exactly one **project metadata**
- a **conformance run** references exactly one **rulebook domain**
- a **conformance result** references exactly one **conformance run**
- an **outside judgement** references exactly one **conformance run**
- a **test suite** may reference one **rulebook domain**
- a **corpus run** may reference one **corpus domain run**
- a **corpus domain run** references exactly one **corpus run**
- a **corpus domain run** references exactly one **rulebook domain**
- a **corpus domain run** may reference one **test suite**
- a **corpus domain run** may reference one **conformance run**
- a **rulebook flavor** may reference one **rulebook domain**
- a **demo narrative** may reference one **rulebook domain**
- a **flavor tag** references exactly one **rulebook flavor**
- a **flavor tag** references exactly one **rulebook tag**
- a **claude skill** references exactly one **project metadata**
- a **claude skill** may reference one **skill route**
- a **build phase** references exactly one **project metadata**
- an **ERB package** may reference one **build phase**
- an **ERB package** references exactly one **project metadata**
- an **ERB feature category** references exactly one **ERB package**
- an **ERB feature** references exactly one **ERB feature category**
- an **ERB feature** references exactly one **ERB package**
- an **ERB feature** may reference one **ERB epic**
- a **user story** references exactly one **build phase**
- a **user story** references exactly one **ERB feature category**
- a **user story** references exactly one **ERB feature**
- a **user story** references exactly one **effort class**
- an **acceptance criterion** references exactly one **user story**
- a **consistency rule** references exactly one **project metadata**
- a **consistency finding** references exactly one **consistency rule**
- a **consistency finding** may reference one **rulebook domain**
- a **mobile nav tab** references exactly one **project metadata**
- a **mobile route** references exactly one **mobile nav tab**
- a **mobile route** may reference one **mobile route**
- a **skill route** references exactly one **claude skill**
- a **project layout slot** references exactly one **project metadata**
- a **project layout slot** may reference one **project slot witness**
- a **project slot witness** references exactly one **rulebook domain**
- a **project slot witness** references exactly one **project layout slot**
- an **execution substrate** may reference one **add tool catalog**
- an **execution substrate** may reference one **substrate tradeoff**
- an **execution substrate** references exactly one **project metadata**
- a **local tool route** may reference one **execution substrate**
- an **add tool catalog** may reference one **execution substrate**
- a **substrate contract phase** may reference one **evaluation artifact**
- an **evaluation step** references exactly one **substrate contract phase**
- an **evaluation artifact** may reference one **substrate contract phase**
- a **substrate tradeoff dimension** may reference one **substrate tradeoff**
- a **substrate tradeoff** references exactly one **execution substrate**
- a **substrate tradeoff** references exactly one **substrate tradeoff dimension**
- an **ERB table** may reference one **ERB table**
- an **ERB field** may reference one **ERB table**
- an **ERB user** may reference one **ERB role**
- an **ERB role table permission** may reference one **ERB role**
- an **ERB role table permission** may reference one **ERB table**
- an **ERB role field permission** may reference one **ERB role**
- an **ERB role field permission** may reference one **ERB field**
- an **ERB epic** may reference one **ERB package**
- an **ERB user story** may reference one **ERB build phase**
- an **ERB user story** may reference one **ERB epic**
- an **ERB user story** may reference one **ERB feature**
- an **ERB user story** may reference one **ERB effort class**
- an **ERB user story** may reference one **ERB user story**
- an **ERB acceptance criterion** may reference one **ERB user story**
- an **ERB acceptance criterion** may reference one **ERB acceptance criterion**

## 3 Operative Rules

_Operative rules state what the business **obliges**, **prohibits**, or
advises (**should**). Structural rules come from required fields and foreign keys;
semantic rules come from the Constraints table, each keyed on a boolean the rulebook
already computes (cross-referenced as DR-N in the Definitional Rules below)._

### Structural Constraints (from the schema)

- A project metadata **must** have a name and a purpose.
- An ontology axiom **must** have a short name; a statement; a why; and a status.
- A framing invariant **must** have a name; a category; a wrong framing; a correct framing; a why; a severity; and a status.
- A platform feature **must** have a name; a short name; a tier; a priority; a one line summary; a readme file path; a readme stub content; and a status.
- A rulebook source spoke **must** have a name; a kind; a direction; and a purpose, and record whether it is required.
- A rulebook domain **must** reference exactly one project metadata as its project.
- A rulebook domain **must** have an area; a kind; a domain name; a relative path; and a rulebook path, and record whether it is an intentional exception.
- A project launch profile **must** reference exactly one rulebook domain as its domain.
- A project launch profile **must** have a working directory; a start command; an experience description; a prerequisite notes; and an experience kind, and record whether it is start required and whether it requires local URL.
- A project local service **must** reference exactly one project launch profile as its launch profile.
- A project local service **must** have a service role; a local URL; a health URL; a sort order; and an is primary flag.
- A legacy runner capability **must** reference exactly one project metadata as its project.
- A legacy runner capability **must** have a title; a decision; a destination; and a status.
- A conformance run **must** reference exactly one rulebook domain as its domain.
- A conformance run **must** have a ran on.
- A conformance result **must** reference exactly one conformance run as its run.
- A conformance result **must** have a substrate name and a status.
- An outside judgement **must** reference exactly one conformance run as its run.
- An outside judgement **must** have a judge, and record whether it was run.
- A test suite **must** have a suite kind; a runner; and an expected substrate count, and record whether it is registered.
- A corpus run **must** have a mode and a started on, and record whether it is a latest.
- A corpus domain run **must** reference exactly one corpus run.
- A corpus domain run **must** reference exactly one rulebook domain as its domain.
- A corpus domain run **must** have a build status; a db status; and a conformance status.
- A rulebook flavor **must** have a sort order; a project slug; a display name; a tagline; a logo path; a flavor; a complexity; an entity count; a calculated count; an aggregation count; a lookup count; and a learning focus.
- A field type taxonomy **must** have a type name; an intent; a storage mode; and an expressive tier, and record whether it is read only in ui.
- A formula dialect **must** have a name; an origin; a field ref syntax; a string concat; and a status, and record whether it is case sensitive.
- A demo narrative **must** have an order; a narrative name; a step name; a what happens; and a key lesson.
- A glossary **must** have a term; a category; a definition; and an implemented as.
- A rulebook tag **must** have a label; a category; a color; an emoji; and a description.
- A flavor tag **must** reference exactly one rulebook flavor as its flavor.
- A flavor tag **must** reference exactly one rulebook tag as its tag.
- A claude skill **must** reference exactly one project metadata as its project.
- A claude skill **must** have a name; a category; a load gate; a status; a one line summary; an audience; and a clone URL, and record whether it is an entry point and whether it is highlight in readme.
- A build phase **must** reference exactly one project metadata as its project.
- A build phase **must** have a phase number; a title; and a phase kind, and record whether it is a current bid.
- An effort class **must** have a title; a complexity weight; and a sort order.
- A delivery discipline **must** have a title; a share percent; and a sort order, and record whether it is client visible.
- An ERB package **must** reference exactly one project metadata as its project.
- An ERB package **must** have a title and a sort order.
- An ERB feature category **must** reference exactly one ERB package.
- An ERB feature category **must** have a title and a sort order.
- An ERB feature **must** reference exactly one ERB feature category as its category.
- An ERB feature **must** reference exactly one ERB package.
- An ERB feature **must** have a title.
- A user story **must** reference exactly one build phase.
- A user story **must** reference exactly one ERB feature category as its epic.
- A user story **must** reference exactly one ERB feature as its feature.
- A user story **must** reference exactly one effort class.
- A user story **must** have a req ID; a story text; a status; and a dev progress percent.
- An acceptance criterion **must** reference exactly one user story.
- An acceptance criterion **must** have a criterion, and record whether it is met.
- A consistency rule **must** reference exactly one project metadata as its project.
- A consistency rule **must** have a rule code; a severity; a scope; and a statement, and record whether it is scanner derived.
- A consistency finding **must** reference exactly one consistency rule as its rule.
- A consistency finding **must** have a detail; a status; and a detected on.
- A mobile nav tab **must** reference exactly one project metadata as its project.
- A mobile nav tab **must** have a label; an icon; a root path; and a sort order.
- A mobile route **must** reference exactly one mobile nav tab as its tab.
- A mobile route **must** have a path; a title; a route kind; and a sort order.
- A skill route **must** reference exactly one claude skill as its from skill.
- A skill route **must** reference exactly one claude skill as its to skill.
- A project layout slot **must** reference exactly one project metadata as its project.
- A project layout slot **must** have a title; a kind; a pattern; and a description, and record whether it is required for root; whether it is required for example; and whether it is required for toy.
- A project slot witness **must** reference exactly one rulebook domain as its domain.
- A project slot witness **must** reference exactly one project layout slot as its slot.
- A project slot witness **must** have a witnessed detail and a witnessed on, and record whether it is present.
- A CMCC summary **must** have a name and a description.
- A project goal **must** have a name and a description.
- An architectural highlight **must** have a name and a description.
- An execution substrate **must** reference exactly one project metadata as its project.
- An execution substrate **must** have a name; a technology; a relative path; an injector script; a transpiler source; a maturity; an expressive completeness; a determinism; and a runtime kind, and record whether it can be answer key.
- An orchestration component **must** have a name; a file path; a language; and a purpose.
- A local tool route **must** have a route and a description.
- A testing framework **must** have a name; a file path; and a purpose.
- A core data flow **must** have a name and a steps.
- A dependency **must** have a name; a type; and a purpose, and record whether it is required.
- An add tool catalog **must** have a name; a category; a source; an install URL; and a description.
- A substrate contract phase **must** have an order; a name; an input; an output; and a description, and record whether it is domain agnostic.
- An evaluation step **must** reference exactly one substrate contract phase as its phase ID.
- An evaluation step **must** have an order; a name; and a description.
- An evaluation artifact **must** have a name; a format; a path pattern; and a description.
- A substrate tradeoff dimension **must** have a name; a description; and an order.
- A substrate tradeoff **must** reference exactly one execution substrate as its substrate ID.
- A substrate tradeoff **must** reference exactly one substrate tradeoff dimension as its dimension ID.
- A fuzzy grading provider **must** have a name; a model; and a determinism, and record whether it is local runtime.
- A project configuration **must** have a file name; a file path; a format; and a purpose.
- A build pipeline **must** have an aspect and an authority.
- A portal cli parity **must** have a name and a description.
- A write through invariant **must** have a name and a description.
- A bootstrap story **must** have a name and a description.
- A developer journey **must** have a name and a description.
- A resilience claim **must** have a name and a description.

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Domain Count** | A project metadata's domain count is the number of rulebook domains related to the project metadata. |
| **DR-2 Skill Count** | A project metadata's skill count is the number of claude skills related to the project metadata. |
| **DR-3 Consistency Rule Count** | A project metadata's consistency rule count is the number of consistency rules related to the project metadata. |
| **DR-4 Phase Count** | A project metadata's phase count is the number of build phases related to the project metadata. |
| **DR-5 Toy Domain Count** | A project metadata's toy domain count is the total toy flag across the rulebook domains related to the project metadata. |
| **DR-6 Deprecated Skill Count** | A project metadata's deprecated skill count is the total deprecated flag across the claude skills related to the project metadata. |
| **DR-7 Priced Phase Count** | A project metadata's priced phase count is the total priced flag across the build phases related to the project metadata. |
| **DR-8 Story Total** | A project metadata's story total is the total story count across the build phases related to the project metadata. |
| **DR-9 Open Finding Total** | A project metadata's open finding total is the total open finding count across the consistency rules related to the project metadata. |
| **DR-10 Isolated Skill Count** | A project metadata's isolated skill count is the total isolated flag across the claude skills related to the project metadata. |
| **DR-11 Done Story Total** | A project metadata's done story total is the total done story count across the build phases related to the project metadata. |
| **DR-12 Toy Share** | The project metadata's toy share is determined by the following priority:<br>1. 0, if the domain count is 0;<br>2. in all other cases, 100 times the toy domain count divided by the domain count rounded to 0 decimal place(s). |
| **DR-13 Clean Domain Count** | A project metadata's clean domain count is the total clean flag across the rulebook domains related to the project metadata. |
| **DR-14 Satisfied Rule Count** | A project metadata's satisfied rule count is the total satisfied flag across the consistency rules related to the project metadata. |
| **DR-15 Cardless Domain Count** | A project metadata's cardless domain count is the total needs flavor flag across the rulebook domains related to the project metadata. |
| **DR-16 Weighted Done Total** | A project metadata's weighted done total is the total weighted done sum across the build phases related to the project metadata. |
| **DR-17 Avg Phase Done Percent** | A project metadata's avg phase done percent is the average done percent across the build phases related to the project metadata. |
| **DR-18 Consistency Percent** | The project metadata's consistency percent is determined by the following priority:<br>1. 0, if the domain count is 0;<br>2. in all other cases, 100 times the clean domain count divided by the domain count rounded to 0 decimal place(s). |
| **DR-19 Rule Compliance Percent** | The project metadata's rule compliance percent is determined by the following priority:<br>1. 0, if the consistency rule count is 0;<br>2. in all other cases, 100 times the satisfied rule count divided by the consistency rule count rounded to 0 decimal place(s). |
| **DR-20 Shippable Tab Count** | A project metadata's shippable tab count is the total shippable flag across the mobile nav tabs related to the project metadata. |
| **DR-21 Healthy Skill Count** | A project metadata's healthy skill count is the total healthy flag across the claude skills related to the project metadata. |
| **DR-22 Programme Progress Percent** | A project metadata's programme progress percent is the average weighted done percent across the build phases related to the project metadata. |
| **DR-23 Is Repo Consistent** | A project metadata is considered repo-consistent if the clean domain count is the domain count. |
| **DR-24 Layout Slot Count** | A project metadata's layout slot count is the number of project layout slots related to the project metadata. |
| **DR-25 Fully Implemented Count** | A project metadata's fully implemented count is the total fully implemented flag across the rulebook domains related to the project metadata. |
| **DR-26 Runner Capability Count** | A project metadata's runner capability count is the number of legacy runner capabilities related to the project metadata. |
| **DR-27 Decided Capability Count** | A project metadata's decided capability count is the total decided flag across the legacy runner capabilities related to the project metadata. |
| **DR-28 Resolved Capability Count** | A project metadata's resolved capability count is the total resolved flag across the legacy runner capabilities related to the project metadata. |
| **DR-29 Is Runner Inventory Complete** | A project metadata is considered a runner inventory complete if all of the following hold: the runner capability count is greater than 0 and the decided capability count is the runner capability count. |
| **DR-30 Is Runner Succession Complete** | A project metadata is considered a runner succession complete if all of the following hold: the runner inventory complete flag is set and the resolved capability count is the runner capability count. |
| **DR-31 Name** | An ontology axiom's name is the same as its short name. |
| **DR-32 Invariant Count** | An ontology axiom's invariant count is the number of framing invariants related to the ontology axiom. |
| **DR-33 Feature Count** | An ontology axiom's feature count is the number of platform features related to the ontology axiom. |
| **DR-34 Is Active** | An ontology axiom is considered active if the status is “active”. |
| **DR-35 Critical Invariant Count** | An ontology axiom's critical invariant count is the total critical flag across the framing invariants related to the ontology axiom. |
| **DR-36 Shipped Feature Count** | An ontology axiom's shipped feature count is the total shipped flag across the platform features related to the ontology axiom. |
| **DR-37 Is Load Bearing** | An ontology axiom is considered load-bearing if at least one of the following holds: the invariant count is greater than 0 or the feature count is greater than 0. |
| **DR-38 Is Well Guarded** | An ontology axiom is considered well-guarded if all of the following hold: the load bearing flag is set and the critical invariant count is greater than 0. |
| **DR-39 Guard Ratio** | The ontology axiom's guard ratio is determined by the following priority:<br>1. 0, if the invariant count is 0;<br>2. in all other cases, the critical invariant count divided by the invariant count rounded to 2 decimal place(s). |
| **DR-40 Guard State** | The ontology axiom's guard state is determined by the following priority:<br>1. “guarded”, if the well guarded flag is set;<br>2. “exposed”, if the load bearing flag is set;<br>3. in all other cases, “dormant”. |
| **DR-41 Is Exposed Foundation** | An ontology axiom is considered an exposed foundation if the guard state is “exposed”. |
| **DR-42 Is Critical** | A framing invariant is considered critical if the severity is “critical”. |
| **DR-43 Critical Flag** | The framing invariant's critical flag is determined by the following priority:<br>1. 1, if the severity is “critical”;<br>2. in all other cases, 0. |
| **DR-44 Axiom Short Name** | A framing invariant's axiom short name — taken from the linked violated axiom ID. |
| **DR-45 Axiom is Active** | A framing invariant's axiom is active when the linked violated axiom ID is active. |
| **DR-46 Is Active Critical** | A framing invariant is considered active-critical if all of the following hold: the critical flag is set and the status is “active”. |
| **DR-47 Is Enforceable** | A framing invariant is considered enforceable if all of the following hold: the active critical flag is set and the axiom is active (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-48 Axiom is Load Bearing** | A framing invariant's axiom is load bearing when the linked violated axiom ID is load bearing. |
| **DR-49 Enforcement State** | The framing invariant's enforcement state is determined by the following priority:<br>1. “enforced”, if the enforceable flag is set;<br>2. “advisory”, if the axiom is load bearing (a missing value counts as false);<br>3. in all other cases, “orphan”. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-50 Needs Attention** | A framing invariant is considered to need an attention if the enforcement state is “orphan”. |
| **DR-51 Is Readme Stub** | A platform feature is considered a readme stub if the readme length (a missing value counts as 0) is less than 400. |
| **DR-52 Is Headline** | A platform feature is considered a headline if the tier is “headline”. |
| **DR-53 Is Shipped** | A platform feature is considered shipped if the status is “shipped”. |
| **DR-54 Shipped Flag** | The platform feature's shipped flag is determined by the following priority:<br>1. 1, if the status is “shipped”;<br>2. in all other cases, 0. |
| **DR-55 Axiom Short Name** | A platform feature's axiom short name — taken from the linked related axiom ID. |
| **DR-56 Needs Readme Work** | A platform feature is considered to need a readme work if all of the following hold: the shipped flag is set and the readme stub flag is set. |
| **DR-57 Axiom Invariant Count** | A platform feature's axiom invariant count — taken from the linked related axiom ID. |
| **DR-58 Axiom is Load Bearing** | A platform feature's axiom is load bearing when the linked related axiom ID is load bearing. |
| **DR-59 Is Headline Gap** | A platform feature is considered a headline gap if all of the following hold: the headline flag is set and the needs readme work flag is set. |
| **DR-60 Doc State** | The platform feature's doc state is determined by the following priority:<br>1. “headline-gap”, if the headline gap flag is set;<br>2. “gap”, if the needs readme work flag is set;<br>3. “documented”, if the shipped flag is set;<br>4. in all other cases, “pending”. |
| **DR-61 Is Axiom Backed** | A platform feature is considered axiom-backed if all of the following hold: the axiom is load bearing (a missing value counts as false) and the shipped flag is set. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-62 Is Showcase Feature** | A platform feature is considered a showcase feature if all of the following hold: the axiom backed flag is set and the doc state is “documented”. |
| **DR-63 Is Bidirectional** | A rulebook source spoke is considered bidirectional if the direction is “bidirectional”. |
| **DR-64 Is Optional** | A rulebook source spoke is considered optional if the required flag is not set. |
| **DR-65 Is Optional Bidirectional** | A rulebook source spoke is considered optional-bidirectional if all of the following hold: the optional flag is set and the bidirectional flag is set. |
| **DR-66 Spoke Kind** | The rulebook source spoke's spoke kind is determined by the following priority:<br>1. “editing-surface”, if the optional bidirectional flag is set;<br>2. “required-sync”, if the bidirectional flag is set;<br>3. in all other cases, “one-way”. |
| **DR-67 Is Advertised Surface** | A rulebook source spoke is considered an advertised surface if all of the following hold: the spoke kind is “editing-surface” and the required flag is not set. |
| **DR-68 Surface Label** | The rulebook source spoke's surface label is determined by the following priority:<br>1. the name, followed by “ (optional surface)”, if the advertised surface flag is set;<br>2. in all other cases, the name. |
| **DR-69 Name** | A rulebook domain's name is the same as its domain name. |
| **DR-70 Slug** | A rulebook domain's slug is computed as 8 character(s) of the domain ID starting at position 200. |
| **DR-71 Is Toy** | A rulebook domain is considered a toy if the kind is “toy”. |
| **DR-72 Toy Flag** | The rulebook domain's toy flag is determined by the following priority:<br>1. 1, if the toy flag is set;<br>2. in all other cases, 0. |
| **DR-73 Has Rulebook** | A rulebook domain is considered to have a rulebook if the rulebook path has a value. |
| **DR-74 Finding Count** | A rulebook domain's finding count is the number of consistency findings related to the rulebook domain. |
| **DR-75 Flavor Card Count** | A rulebook domain's flavor card count is the number of rulebook flavors related to the rulebook domain. |
| **DR-76 Child Domain Count** | A rulebook domain's child domain count is the number of rulebook domains related to the rulebook domain. |
| **DR-77 Expected Rulebook Path** | A rulebook domain's expected rulebook path is computed as the relative path, followed by “effortless-rulebook/”, followed by the slug, followed by “-rulebook.json”. |
| **DR-78 Open Finding Count** | A rulebook domain's open finding count is the total open flag across the consistency findings related to the rulebook domain. |
| **DR-79 Has Flavor Card** | A rulebook domain is considered to have a flavor card if the flavor card count is greater than 0. |
| **DR-80 Is Progression Root** | A rulebook domain is considered a progression root if all of the following hold: the parent domain ID is blank and the child domain count is greater than 0. |
| **DR-81 Is Standard Layout** | A rulebook domain is considered a standard layout if at least one of the following holds: the rulebook path (a missing value counts as an empty string) is the expected rulebook path or the rulebook path (a missing value counts as an empty string) is the relative path, followed by “effortless-rulebook/effortless-rulebook.json”. |
| **DR-82 Is Fully Consistent** | A rulebook domain is considered fully-consistent if the open finding count is 0. |
| **DR-83 Clean Flag** | The rulebook domain's clean flag is determined by the following priority:<br>1. 1, if the open finding count is 0;<br>2. in all other cases, 0. |
| **DR-84 Consistency Grade** | The rulebook domain's consistency grade is determined by the following priority:<br>1. “clean”, if the open finding count is 0;<br>2. “minor”, if the open finding count is at most 2;<br>3. in all other cases, “major”. |
| **DR-85 Needs Flavor Card** | A rulebook domain is considered to need a flavor card if all of the following hold: the area is not “root”; the intentional exception flag is not set; and the flavor card flag is not set. |
| **DR-86 Needs Flavor Flag** | The rulebook domain's needs flavor flag is determined by the following priority:<br>1. 1, if all of the following hold: the area is not “root”; the intentional exception flag is not set; and the flavor card flag is not set;<br>2. in all other cases, 0. |
| **DR-87 Layout Flag** | The rulebook domain's layout flag is determined by the following priority:<br>1. 1, if the standard layout flag is set;<br>2. in all other cases, 0. |
| **DR-88 Conformance Score** | A rulebook domain's conformance score is computed as the count of the following that hold: the fully consistent flag is set; the standard layout flag is set; the flavor card flag is set; and the rulebook flag is set. |
| **DR-89 Is Showcase Ready** | A rulebook domain is considered showcase-ready if all of the following hold: the fully consistent flag is set; the standard layout flag is set; and the toy flag is not set. |
| **DR-90 Conformance Band** | The rulebook domain's conformance band is determined by the following priority:<br>1. “exemplary”, if the conformance score is 4;<br>2. “acceptable”, if the conformance score is at least 2;<br>3. in all other cases, “needs-work”. |
| **DR-91 Showcase Flag** | The rulebook domain's showcase flag is determined by the following priority:<br>1. 1, if the showcase ready flag is set;<br>2. in all other cases, 0. |
| **DR-92 Slot Witness Count** | A rulebook domain's slot witness count is the number of project slot witnesses related to the rulebook domain. |
| **DR-93 Conformance Run Count** | A rulebook domain's conformance run count is the number of conformance runs related to the rulebook domain. |
| **DR-94 Present Slot Count** | A rulebook domain's present slot count is the total present flag across the project slot witnesses related to the rulebook domain. |
| **DR-95 Implementation Gap Count** | A rulebook domain's implementation gap count is the total implementation gap flag across the project slot witnesses related to the rulebook domain. |
| **DR-96 Universal Gap Count** | A rulebook domain's universal gap count is the total universal gap flag across the project slot witnesses related to the rulebook domain. |
| **DR-97 Slot Coverage Percent** | The rulebook domain's slot coverage percent is determined by the following priority:<br>1. 0, if the slot witness count is 0;<br>2. in all other cases, 100 times the present slot count divided by the slot witness count rounded to 0 decimal place(s). |
| **DR-98 Required Slot Count** | A rulebook domain's required slot count is the total required here flag across the project slot witnesses related to the rulebook domain. |
| **DR-99 Required Present Count** | A rulebook domain's required present count is the total required present flag across the project slot witnesses related to the rulebook domain. |
| **DR-100 Required Gap Count** | A rulebook domain's required gap count is the total gap flag across the project slot witnesses related to the rulebook domain. |
| **DR-101 Is Fully Implemented** | A rulebook domain is considered fully-implemented if all of the following hold: the implementation gap count is 0 and the intentional exception flag is not set. |
| **DR-102 Fully Implemented Flag** | The rulebook domain's fully implemented flag is determined by the following priority:<br>1. 1, if all of the following hold: the implementation gap count is 0 and the intentional exception flag is not set;<br>2. in all other cases, 0. |
| **DR-103 Required Slot Coverage Percent** | The rulebook domain's required slot coverage percent is determined by the following priority:<br>1. 100, if the required slot count is 0;<br>2. in all other cases, 100 times the required present count divided by the required slot count rounded to 0 decimal place(s). |
| **DR-104 Expected Area** | The rulebook domain's expected area is determined by the following priority:<br>1. “root”, if the kind is “root”;<br>2. “toy-rulebooks”, if the toy flag is set;<br>3. in all other cases, “rulebook-examples”. |
| **DR-105 Is Misfiled** | A rulebook domain is considered misfiled if all of the following hold: the intentional exception flag is not set and the area is not the expected area. |
| **DR-106 Readiness State** | The rulebook domain's readiness state is determined by the following priority:<br>1. “intentional-exception”, if the intentional exception flag is set;<br>2. “root-ready” if the fully implemented flag is set, in all other cases “root-incomplete”, if the kind is “root”;<br>3. “toy”, if the toy flag is set;<br>4. “example-ready”, if the fully implemented flag is set;<br>5. in all other cases, “example-incomplete”. |
| **DR-107 Test Suite Count** | A rulebook domain's test suite count is the number of test suites related to the rulebook domain. |
| **DR-108 Runnable Suite Count** | A rulebook domain's runnable suite count is the total runnable flag across the test suites related to the rulebook domain. |
| **DR-109 Gradable Suite Count** | A rulebook domain's gradable suite count is the total gradable flag across the test suites related to the rulebook domain. |
| **DR-110 Corpus Attempt Count** | A rulebook domain's corpus attempt count is the number of corpus domain runs related to the rulebook domain. |
| **DR-111 Latest Attempt Count** | A rulebook domain's latest attempt count is the total latest attempt flag across the corpus domain runs related to the rulebook domain. |
| **DR-112 Latest Green Count** | A rulebook domain's latest green count is the total latest green flag across the corpus domain runs related to the rulebook domain. |
| **DR-113 Latest Fully Green Count** | A rulebook domain's latest fully green count is the total latest fully green flag across the corpus domain runs related to the rulebook domain. |
| **DR-114 Is Green in Latest Corpus Run** | A rulebook domain is considered a green in latest corpus run if the latest green count is greater than 0. |
| **DR-115 Corpus Test State** | The rulebook domain's corpus test state is determined by the following priority:<br>1. “not-run”, if the latest attempt count is 0;<br>2. “fully-green”, if the latest fully green count is greater than 0;<br>3. “green”, if the latest green count is greater than 0;<br>4. in all other cases, “red”. |
| **DR-116 Name** | A project launch profile's name is computed as the domain, followed by “ launch”. |
| **DR-117 Primary Service Count** | A project launch profile's primary service count is the total is primary flag across the project local services related to the project launch profile. |
| **DR-118 Service Count** | A project launch profile's service count is the number of project local services related to the project launch profile. |
| **DR-119 Has Complete Instructions** | A project launch profile is considered to have a complete instructions if all of the following hold: the working directory has a value; the start command has a value; and the experience description has a value. |
| **DR-120 Has Primary Service** | A project launch profile is considered to have a primary service if the primary service count is 1. |
| **DR-121 Is Launch Contract Complete** | A project launch profile is considered a launch contract complete if all of the following hold: the complete instructions flag is set and at least one of the following holds: the requires local URL flag is not set or the primary service flag is set. |
| **DR-122 Name** | A project local service's name is computed as the launch profile, followed by a space, followed by the service role. |
| **DR-123 Has Health URL** | A project local service is considered to have a health URL if the health URL has a value. |
| **DR-124 Is Http Service** | A project local service is considered a http service if at least one of the following holds: the first 7 character(s) of the local URL is “http://” or the first 8 character(s) of the local URL is “https://”. |
| **DR-125 Is Complete** | A project local service is considered a complete if all of the following hold: the local URL has a value and the health URL has a value. |
| **DR-126 Name** | A legacy runner capability's name is the same as its title. |
| **DR-127 Is Decided** | A legacy runner capability is considered decided if all of the following hold: the decision has a value and the destination has a value. |
| **DR-128 Decided Flag** | The legacy runner capability's decided flag is determined by the following priority:<br>1. 1, if all of the following hold: the decision has a value and the destination has a value;<br>2. in all other cases, 0. |
| **DR-129 Is Kept** | A legacy runner capability is considered kept if at least one of the following holds: the decision is “promote” or the decision is “separate”. |
| **DR-130 Is Resolved** | A legacy runner capability is considered resolved if the status is “done”. |
| **DR-131 Resolved Flag** | The legacy runner capability's resolved flag is determined by the following priority:<br>1. 1, if the status is “done”;<br>2. in all other cases, 0. |
| **DR-132 Capability State** | The legacy runner capability's capability state is determined by the following priority:<br>1. “undecided”, if the decided flag is not set;<br>2. “resolved”, if the resolved flag is set;<br>3. in all other cases, “decided”. |
| **DR-133 Capability Label** | A legacy runner capability's capability label is computed as the title, followed by “ [”, followed by the decision, followed by “]”. |
| **DR-134 Name** | A conformance run's name is the same as its conformance run ID. |
| **DR-135 Domain Name** | A conformance run's domain name — taken from the linked domain. |
| **DR-136 Total Substrates** | A conformance run's total substrates is the number of conformance results related to the conformance run. |
| **DR-137 Passing Substrate Count** | A conformance run's passing substrate count is the total is passing flag across the conformance results related to the conformance run. |
| **DR-138 Failing Substrate Count** | A conformance run's failing substrate count is computed as the total substrates minus the passing substrate count. |
| **DR-139 Overall Score** | A conformance run's overall score is the average score across the conformance results related to the conformance run. |
| **DR-140 Overall Status** | The conformance run's overall status is determined by the following priority:<br>1. “no-results”, if the total substrates is 0;<br>2. “all-passing”, if the failing substrate count is 0;<br>3. in all other cases, “has-failures”. |
| **DR-141 Name** | A conformance result's name is the same as its conformance result ID. |
| **DR-142 Is Passing** | A conformance result is considered passing if all of the following hold: the status is “success” and the score is at least 100. |
| **DR-143 Is Passing Flag** | A conformance result is considered a passing flag if all of the following hold: the status is “success” and the score is at least 100. |
| **DR-144 Run Domain Name** | A conformance result's run domain name — taken from the linked run. |
| **DR-145 Name** | An outside judgement's name is the same as its outside judgement ID. |
| **DR-146 Values Judged** | An outside judgement's values judged is computed as the values agreed plus the values disagreed. |
| **DR-147 Name** | A test suite's name is the same as its test suite ID. |
| **DR-148 Domain Name** | A test suite's domain name — taken from the linked domain. |
| **DR-149 Domain Kind** | A test suite's domain kind — taken from the linked domain. |
| **DR-150 Has Answer Keys** | A test suite is considered to have an answer keys if the answer key count is greater than 0. |
| **DR-151 Is Runnable** | A test suite is considered runnable if all of the following hold: the registered flag is set and at least one of the following holds: all of the following hold: the suite kind is “pytest” and the test file count is greater than 0 or all of the following hold: the suite kind is not “pytest” and the effortless JSON flag is set. |
| **DR-152 Runnable Flag** | The test suite's runnable flag is determined by the following priority:<br>1. 1, if all of the following hold: the registered flag is set and at least one of the following holds: all of the following hold: the suite kind is “pytest” and the test file count is greater than 0 or all of the following hold: the suite kind is not “pytest” and the effortless JSON flag is set;<br>2. in all other cases, 0. |
| **DR-153 Is Gradable** | A test suite is considered gradable if all of the following hold: the registered flag is set and at least one of the following holds: the suite kind is “pytest” or all of the following hold: the effortless JSON flag is set and the answer key count is greater than 0. |
| **DR-154 Gradable Flag** | The test suite's gradable flag is determined by the following priority:<br>1. 1, if all of the following hold: the registered flag is set and at least one of the following holds: the suite kind is “pytest” or all of the following hold: the effortless JSON flag is set and the answer key count is greater than 0;<br>2. in all other cases, 0. |
| **DR-155 Registration State** | The test suite's registration state is determined by the following priority:<br>1. “unregistered”, if the registered flag is not set;<br>2. “no-test-files” if the test file count is 0, in all other cases “ready”, if the suite kind is “pytest”;<br>3. “no-effortless-json”, if the effortless JSON flag is not set;<br>4. “never-exercised”, if the answer key count is 0;<br>5. in all other cases, “ready”. |
| **DR-156 Corpus Domain Run Count** | A test suite's corpus domain run count is the number of corpus domain runs related to the test suite. |
| **DR-157 Has Been Exercised** | A test suite is considered to have been exercised if at least one of the following holds: the answer key count is greater than 0 or the postgres bootstrap flag is set. |
| **DR-158 Name** | A corpus run's name is the same as its corpus run ID. |
| **DR-159 Domain Run Count** | A corpus run's domain run count is the number of corpus domain runs related to the corpus run. |
| **DR-160 Green Domain Count** | A corpus run's green domain count is the total green flag across the corpus domain runs related to the corpus run. |
| **DR-161 Fully Green Domain Count** | A corpus run's fully green domain count is the total fully green flag across the corpus domain runs related to the corpus run. |
| **DR-162 Build Failure Count** | A corpus run's build failure count is the total build failed flag across the corpus domain runs related to the corpus run. |
| **DR-163 Db Failure Count** | A corpus run's db failure count is the total db failed flag across the corpus domain runs related to the corpus run. |
| **DR-164 Conformance Failure Count** | A corpus run's conformance failure count is the total conformance failed flag across the corpus domain runs related to the corpus run. |
| **DR-165 Total Duration Seconds** | A corpus run's total duration seconds is the total duration seconds across the corpus domain runs related to the corpus run. |
| **DR-166 Red Domain Count** | A corpus run's red domain count is computed as the domain run count minus the green domain count. |
| **DR-167 Green Percent** | The corpus run's green percent is determined by the following priority:<br>1. 0, if the domain run count is 0;<br>2. in all other cases, 100 times the green domain count divided by the domain run count rounded to 1 decimal place(s). |
| **DR-168 Fully Green Percent** | The corpus run's fully green percent is determined by the following priority:<br>1. 0, if the domain run count is 0;<br>2. in all other cases, 100 times the fully green domain count divided by the domain run count rounded to 1 decimal place(s). |
| **DR-169 Is Complete** | A corpus run is considered a complete if the finished on has a value. |
| **DR-170 Is Corpus Green** | A corpus run is considered a corpus green if all of the following hold: the domain run count is greater than 0 and the red domain count is 0. |
| **DR-171 Overall Status** | The corpus run's overall status is determined by the following priority:<br>1. “running”, if the finished on is blank;<br>2. “no-targets”, if the domain run count is 0;<br>3. “green”, if the red domain count is 0;<br>4. in all other cases, “red”. |
| **DR-172 Name** | A corpus domain run's name is the same as its corpus domain run ID. |
| **DR-173 Domain Name** | A corpus domain run's domain name — taken from the linked domain. |
| **DR-174 Domain Kind** | A corpus domain run's domain kind — taken from the linked domain. |
| **DR-175 Corpus Run Mode** | A corpus domain run's corpus run mode — taken from the linked corpus run. |
| **DR-176 Corpus Run is Latest** | A corpus domain run's corpus run is latest when the linked corpus run is a latest. |
| **DR-177 Is Green** | A corpus domain run is considered a green if all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is not “fail”. |
| **DR-178 Green Flag** | The corpus domain run's green flag is determined by the following priority:<br>1. 1, if all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is not “fail”;<br>2. in all other cases, 0. |
| **DR-179 Is Fully Green** | A corpus domain run is considered a fully green if all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is “pass”. |
| **DR-180 Fully Green Flag** | The corpus domain run's fully green flag is determined by the following priority:<br>1. 1, if all of the following hold: the build status is not “fail”; the db status is not “fail”; and the conformance status is “pass”;<br>2. in all other cases, 0. |
| **DR-181 Build Failed Flag** | The corpus domain run's build failed flag is determined by the following priority:<br>1. 1, if the build status is “fail”;<br>2. in all other cases, 0. |
| **DR-182 Db Failed Flag** | The corpus domain run's db failed flag is determined by the following priority:<br>1. 1, if the db status is “fail”;<br>2. in all other cases, 0. |
| **DR-183 Conformance Failed Flag** | The corpus domain run's conformance failed flag is determined by the following priority:<br>1. 1, if the conformance status is “fail”;<br>2. in all other cases, 0. |
| **DR-184 Failing Phase** | The corpus domain run's failing phase is determined by the following priority:<br>1. “build”, if the build status is “fail”;<br>2. “db”, if the db status is “fail”;<br>3. “conformance”, if the conformance status is “fail”;<br>4. in all other cases, an empty string. |
| **DR-185 Latest Green Flag** | The corpus domain run's latest green flag is determined by the following priority:<br>1. 1, if all of the following hold: the corpus run is latest flag is set; the build status is not “fail”; the db status is not “fail”; and the conformance status is not “fail”;<br>2. in all other cases, 0. |
| **DR-186 Latest Fully Green Flag** | The corpus domain run's latest fully green flag is determined by the following priority:<br>1. 1, if all of the following hold: the corpus run is latest flag is set; the build status is not “fail”; the db status is not “fail”; and the conformance status is “pass”;<br>2. in all other cases, 0. |
| **DR-187 Latest Attempt Flag** | The corpus domain run's latest attempt flag is determined by the following priority:<br>1. 1, if the corpus run is latest flag is set;<br>2. in all other cases, 0. |
| **DR-188 Name** | A rulebook flavor's name is the same as its display name. |
| **DR-189 Derived Field Count** | A rulebook flavor's derived field count is computed as the calculated count plus the aggregation count plus the lookup count. |
| **DR-190 Has Domain** | A rulebook flavor is considered to have a domain if the domain has a value. |
| **DR-191 Tag Count** | A rulebook flavor's tag count is the number of flavor tags related to the rulebook flavor. |
| **DR-192 Answer Key Target Count** | The rulebook flavor's answer key target count is determined by the following priority:<br>1. 0, if the good answer key for is blank;<br>2. in all other cases, the length of the good answer key for minus the length of the good answer key for with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-193 Domain Area** | A rulebook flavor's domain area — taken from the linked domain. |
| **DR-194 Derived Ratio** | The rulebook flavor's derived ratio is determined by the following priority:<br>1. 0, if the entity count is 0;<br>2. in all other cases, the derived field count divided by the entity count rounded to 2 decimal place(s). |
| **DR-195 Is Tagged** | A rulebook flavor is considered tagged if the tag count is greater than 0. |
| **DR-196 Is Toy Flavor** | A rulebook flavor is considered a toy flavor if the domain area is “toy-rulebooks”. |
| **DR-197 Domain Finding Count** | A rulebook flavor's domain finding count — taken from the linked domain. |
| **DR-198 Domain Open Finding Count** | A rulebook flavor's domain open finding count — taken from the linked domain. |
| **DR-199 Is Dense Derivation** | A rulebook flavor is considered a dense derivation if the derived ratio is at least 1. |
| **DR-200 Is Catalog Complete** | A rulebook flavor is considered a catalog complete if all of the following hold: the domain flag is set and the tagged flag is set. |
| **DR-201 Domain is Consistent** | A rulebook flavor's domain is consistent is true when the rulebook flavor's domain is fully consistent. |
| **DR-202 Domain is Standard Layout** | A rulebook flavor's domain is standard layout when the linked domain is a standard layout. |
| **DR-203 Is Showcase Card** | A rulebook flavor is considered a showcase card if all of the following hold: the catalog complete flag is set and the domain open finding count (a missing value counts as 1) is 0. |
| **DR-204 Is Catalog Ready** | A rulebook flavor is considered catalog-ready if all of the following hold: the showcase card flag is set and the domain is consistent (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-205 Domain Conformance Score** | A rulebook flavor's domain conformance score — taken from the linked domain. |
| **DR-206 Name** | A field type taxonomy's name is the same as its type name. |
| **DR-207 Is Stored** | A field type taxonomy is considered stored if the storage mode is “stored”. |
| **DR-208 Is Fully Expressive Tier** | A field type taxonomy is considered a fully expressive tier if the expressive tier is “full”. |
| **DR-209 Is Stored and Editable** | A field type taxonomy is considered stored-and-editable if all of the following hold: the stored flag is set and the read only in ui flag is not set. |
| **DR-210 Tier Label** | The field type taxonomy's tier label is determined by the following priority:<br>1. “input”, if the stored and editable flag is set;<br>2. “derived-full”, if the fully expressive tier flag is set;<br>3. in all other cases, “derived-partial”. |
| **DR-211 Is Input Tier** | A field type taxonomy is considered an input tier if the tier label is “input”. |
| **DR-212 Ui Hint** | The field type taxonomy's ui hint is determined by the following priority:<br>1. “editable”, if the input tier flag is set;<br>2. in all other cases, “read-only”. |
| **DR-213 Is Active** | A formula dialect is considered active if the status is “active”. |
| **DR-214 Primary Substrate Count** | The formula dialect's primary substrate count is determined by the following priority:<br>1. 0, if the primary substrates is blank;<br>2. in all other cases, the length of the primary substrates minus the length of the primary substrates with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-215 Is Active Multi Substrate** | A formula dialect is considered an active multi substrate if all of the following hold: the active flag is set and the primary substrate count is greater than 1. |
| **DR-216 Dialect Role** | The formula dialect's dialect role is determined by the following priority:<br>1. “primary”, if the active multi substrate flag is set;<br>2. “niche”, if the active flag is set;<br>3. in all other cases, “retired”. |
| **DR-217 Is Primary Dialect** | A formula dialect is considered a primary dialect if the dialect role is “primary”. |
| **DR-218 Dialect Label** | The formula dialect's dialect label is determined by the following priority:<br>1. the name, followed by “ (primary)”, if the primary dialect flag is set;<br>2. in all other cases, the name. |
| **DR-219 Name** | A demo narrative's name is computed as the narrative name, followed by “ / ”, followed by the step name. |
| **DR-220 Is Deprecated** | A demo narrative is considered deprecated if the status is “deprecated”. |
| **DR-221 Is Superseded** | A demo narrative is considered superseded if the superseded by has a value. |
| **DR-222 Domain Name** | A demo narrative's domain name — taken from the linked related domain ID. |
| **DR-223 Is Retired** | A demo narrative is considered retired if at least one of the following holds: the deprecated flag is set or the superseded flag is set. |
| **DR-224 Domain is Toy** | A demo narrative's domain is toy when the linked related domain ID is a toy. |
| **DR-225 Is Retired Toy Story** | A demo narrative is considered a retired toy story if all of the following hold: the retired flag is set and the domain is toy (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-226 Is Live Story** | A demo narrative is considered a live story if all of the following hold: the retired flag is not set and the related domain ID has a value. |
| **DR-227 Story State** | The demo narrative's story state is determined by the following priority:<br>1. “live”, if the live story flag is set;<br>2. “retired-toy”, if the retired toy story flag is set;<br>3. in all other cases, “retired”. |
| **DR-228 Is Current Story** | A demo narrative is considered a current story if the story state is “live”. |
| **DR-229 Name** | A glossary's name is the same as its term. |
| **DR-230 Alias Count** | The glossary's alias count is determined by the following priority:<br>1. 0, if the aliases is blank;<br>2. in all other cases, the length of the aliases minus the length of the aliases with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-231 Has Implementation** | A glossary is considered to have an implementation if the implemented as has a value. |
| **DR-232 Implementation Kind** | The glossary's implementation kind is determined by the following priority:<br>1. an empty string, if the length of the implemented as (a missing value counts as an empty string) is the length of the implemented as (a missing value counts as an empty string) with every “:” replaced by an empty string;<br>2. in all other cases, the first the position of “:” within the implemented as minus 1 character(s) of the implemented as. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-233 Is File Backed** | A glossary is considered file-backed if the implementation kind is “file”. |
| **DR-234 Is Rich Term** | A glossary is considered a rich term if all of the following hold: the alias count is greater than 0 and the implementation flag is set. |
| **DR-235 Term Quality** | The glossary's term quality is determined by the following priority:<br>1. “anchored” if the file backed flag is set, in all other cases “rich”, if the rich term flag is set;<br>2. “implemented”, if the implementation flag is set;<br>3. in all other cases, “definition-only”. |
| **DR-236 Is Anchored** | A glossary is considered anchored if the term quality is “anchored”. |
| **DR-237 Glossary Tier** | The glossary's glossary tier is determined by the following priority:<br>1. “tier-1”, if the anchored flag is set;<br>2. “tier-2”, if the term quality is “rich”;<br>3. in all other cases, “tier-3”. |
| **DR-238 Name** | A rulebook tag's name is the same as its label. |
| **DR-239 Usage Count** | A rulebook tag's usage count is the number of flavor tags related to the rulebook tag. |
| **DR-240 Is Source Tag** | A rulebook tag is considered a source tag if the category is “source”. |
| **DR-241 Is Unused** | A rulebook tag is considered unused if the usage count is 0. |
| **DR-242 Unused Flag** | The rulebook tag's unused flag is determined by the following priority:<br>1. 1, if the usage count is 0;<br>2. in all other cases, 0. |
| **DR-243 Tag Health** | The rulebook tag's tag health is determined by the following priority:<br>1. “unused”, if the unused flag is set;<br>2. “common”, if the usage count is at least 5;<br>3. in all other cases, “rare”. |
| **DR-244 Is Retirement Candidate** | A rulebook tag is considered a retirement candidate if the tag health is “unused”. |
| **DR-245 Tag Action** | The rulebook tag's tag action is determined by the following priority:<br>1. “retire”, if the retirement candidate flag is set;<br>2. in all other cases, “keep”. |
| **DR-246 Name** | A flavor tag's name is computed as the flavor, followed by “:”, followed by the tag. |
| **DR-247 Tag Label** | A flavor tag's tag label — taken from the linked tag. |
| **DR-248 Tag Category** | A flavor tag's tag category — taken from the linked tag. |
| **DR-249 Flavor Display Name** | A flavor tag's flavor display name — taken from the linked flavor. |
| **DR-250 Is Source Tagging** | A flavor tag is considered source-tagging if the tag category is “source”. |
| **DR-251 Flavor Tag Count** | A flavor tag's flavor tag count — taken from the linked flavor. |
| **DR-252 Is Sole Tag** | A flavor tag is considered a sole tag if the flavor tag count (a missing value counts as 0) is 1. |
| **DR-253 Tag Share** | The flavor tag's tag share is determined by the following priority:<br>1. 0, if the flavor tag count (a missing value counts as 0) is 0;<br>2. in all other cases, 100 divided by the flavor tag count rounded to 0 decimal place(s). |
| **DR-254 Is Defining Tag** | A flavor tag is considered a defining tag if all of the following hold: the sole tag flag is set and the source tagging flag is set. |
| **DR-255 Tag Weight** | The flavor tag's tag weight is determined by the following priority:<br>1. 2, if the defining tag flag is set;<br>2. in all other cases, 1. |
| **DR-256 Slash Command** | A claude skill's slash command is computed as a slash, followed by the name. |
| **DR-257 Local Mirror Path** | A claude skill's local mirror path is computed as “docs/skills/”, followed by the name, followed by “/SKILL.md”. |
| **DR-258 Is Deprecated** | A claude skill is considered deprecated if the status is “deprecated”. |
| **DR-259 Deprecated Flag** | The claude skill's deprecated flag is determined by the following priority:<br>1. 1, if the status is “deprecated”;<br>2. in all other cases, 0. |
| **DR-260 Outbound Route Count** | A claude skill's outbound route count is the number of skill routes related to the claude skill. |
| **DR-261 Inbound Route Count** | A claude skill's inbound route count is the number of skill routes related to the claude skill. |
| **DR-262 Is Customer Facing** | A claude skill is considered customer-facing if the audience is “customer”. |
| **DR-263 Is Isolated** | A claude skill is considered isolated if all of the following hold: the outbound route count is 0 and the inbound route count is 0. |
| **DR-264 Isolated Flag** | The claude skill's isolated flag is determined by the following priority:<br>1. 1, if all of the following hold: the outbound route count is 0 and the inbound route count is 0;<br>2. in all other cases, 0. |
| **DR-265 Is Hub** | A claude skill is considered a hub if the outbound route count is at least 5. |
| **DR-266 Route Degree** | A claude skill's route degree is computed as the outbound route count plus the inbound route count. |
| **DR-267 Skill Role** | The claude skill's skill role is determined by the following priority:<br>1. “isolated”, if the isolated flag is set;<br>2. “hub”, if the hub flag is set;<br>3. “leaf”, if the inbound route count is greater than 0;<br>4. in all other cases, “source”. |
| **DR-268 Is Live Hub** | A claude skill is considered a live hub if all of the following hold: the hub flag is set and the deprecated flag is not set. |
| **DR-269 Is Deprecated But Routed** | A claude skill is considered deprecated-but-routed if all of the following hold: the deprecated flag is set and the route degree is greater than 0. |
| **DR-270 Catalog State** | The claude skill's catalog state is determined by the following priority:<br>1. “deprecated-routed”, if the deprecated but routed flag is set;<br>2. “hub”, if the live hub flag is set;<br>3. in all other cases, the skill role. |
| **DR-271 Healthy Flag** | The claude skill's healthy flag is determined by the following priority:<br>1. 0, if at least one of the following holds: the deprecated but routed flag is set or the isolated flag is set;<br>2. in all other cases, 1. |
| **DR-272 Needs Catalog Action** | A claude skill is considered to need a catalog action if the healthy flag is 0. |
| **DR-273 Catalog Label** | A claude skill's catalog label is computed as the name, followed by “ [”, followed by the catalog state, followed by “]”. |
| **DR-274 Name** | A build phase's name is the same as its title. |
| **DR-275 Story Count** | A build phase's story count is the number of user stories related to the build phase. |
| **DR-276 Package Count** | A build phase's package count is the number of ERB packages related to the build phase. |
| **DR-277 Is Priced** | A build phase is considered priced if the quoted price (a missing value counts as 0) is greater than 0. |
| **DR-278 Priced Flag** | The build phase's priced flag is determined by the following priority:<br>1. 1, if the quoted price (a missing value counts as 0) is greater than 0;<br>2. in all other cases, 0. |
| **DR-279 Is Fixed Price** | A build phase is considered a fixed price if the phase kind is “fixed-price”. |
| **DR-280 Done Story Count** | A build phase's done story count is the total done flag across the user stories related to the build phase. |
| **DR-281 Effort Weight Sum** | A build phase's effort weight sum is the total effort weight across the user stories related to the build phase. |
| **DR-282 Has Stories** | A build phase is considered to have a stories if the story count is greater than 0. |
| **DR-283 Done Percent** | The build phase's done percent is determined by the following priority:<br>1. 0, if the story count is 0;<br>2. in all other cases, 100 times the done story count divided by the story count rounded to 0 decimal place(s). |
| **DR-284 Weighted Done Sum** | A build phase's weighted done sum is the total weighted done across the user stories related to the build phase. |
| **DR-285 Is Priced With Stories** | A build phase is considered a priced with stories if all of the following hold: the priced flag is set and the stories flag is set. |
| **DR-286 Weighted Done Percent** | The build phase's weighted done percent is determined by the following priority:<br>1. 0, if the effort weight sum is 0;<br>2. in all other cases, 100 times the weighted done sum divided by the effort weight sum rounded to 0 decimal place(s). |
| **DR-287 Avg Story Progress** | A build phase's avg story progress is the average derived progress percent across the user stories related to the build phase. |
| **DR-288 Is Contract Safe** | A build phase is considered a contract safe if at least one of the following holds: the priced flag is not set or the priced with stories flag is set. |
| **DR-289 Phase State** | The build phase's phase state is determined by the following priority:<br>1. “complete”, if the weighted done percent is 100;<br>2. “in-progress”, if the weighted done percent is greater than 0;<br>3. “bid”, if the current bid flag is set;<br>4. in all other cases, “planned”. |
| **DR-290 Is Report Safe** | A build phase is considered a report safe if all of the following hold: the contract safe flag is set and the stories flag is set. |
| **DR-291 Name** | An effort class's name is the same as its title. |
| **DR-292 Story Count** | An effort class's story count is the number of user stories related to the effort class. |
| **DR-293 Weighted Story Load** | An effort class's weighted story load is computed as the story count times the complexity weight. |
| **DR-294 Is Heavy Load** | An effort class is considered a heavy load if the weighted story load is at least 20. |
| **DR-295 Load Band** | The effort class's load band is determined by the following priority:<br>1. “heavy”, if the heavy load flag is set;<br>2. in all other cases, “light”. |
| **DR-296 Class Label** | An effort class's class label is computed as the title, followed by “ (”, followed by the load band, followed by “)”. |
| **DR-297 Name** | A delivery discipline's name is the same as its title. |
| **DR-298 Visible Share** | The delivery discipline's visible share is determined by the following priority:<br>1. the share percent, if the client visible flag is set;<br>2. in all other cases, 0. |
| **DR-299 Is Major Discipline** | A delivery discipline is considered a major discipline if the share percent is at least 20. |
| **DR-300 Is Visible Major** | A delivery discipline is considered a visible major if all of the following hold: the client visible flag is set and the major discipline flag is set. |
| **DR-301 Discipline Tier** | The delivery discipline's discipline tier is determined by the following priority:<br>1. “major”, if the visible major flag is set;<br>2. “minor”, if the client visible flag is set;<br>3. in all other cases, “internal”. |
| **DR-302 Is Client Headline** | A delivery discipline is considered a client headline if the discipline tier is “major”. |
| **DR-303 Discipline Label** | The delivery discipline's discipline label is determined by the following priority:<br>1. the title, followed by “ *”, if the client headline flag is set;<br>2. in all other cases, the title. |
| **DR-304 Name** | An ERB package's name is the same as its title. |
| **DR-305 Category Count** | An ERB package's category count is the number of ERB feature categories related to the ERB package. |
| **DR-306 Feature Count** | An ERB package's feature count is the number of ERB features related to the ERB package. |
| **DR-307 Phase Title** | An ERB package's phase title — taken from the linked primary phase. |
| **DR-308 Phase Number** | An ERB package's phase number — taken from the linked primary phase. |
| **DR-309 Story Count** | An ERB package's story count is the total story count across the ERB features related to the ERB package. |
| **DR-310 Phase is Priced** | An ERB package's phase is priced when the linked primary phase is priced. |
| **DR-311 Done Story Count** | An ERB package's done story count is the total done story count across the ERB features related to the ERB package. |
| **DR-312 Is Priced Package** | An ERB package is considered a priced package if all of the following hold: the phase is priced (a missing value counts as false) and the story count is greater than 0. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-313 Done Percent** | The ERB package's done percent is determined by the following priority:<br>1. 0, if the story count is 0;<br>2. in all other cases, 100 times the done story count divided by the story count rounded to 0 decimal place(s). |
| **DR-314 Avg Feature Done Percent** | An ERB package's avg feature done percent is the average done percent across the ERB features related to the ERB package. |
| **DR-315 Is Complete** | An ERB package is considered a complete if the done percent is 100. |
| **DR-316 Package State** | The ERB package's package state is determined by the following priority:<br>1. “complete”, if the done percent is 100;<br>2. “in-progress”, if the avg feature done percent (a missing value counts as 0) is greater than 0;<br>3. in all other cases, “planned”. |
| **DR-317 Name** | An ERB feature category's name is the same as its title. |
| **DR-318 Feature Count** | An ERB feature category's feature count is the number of ERB features related to the ERB feature category. |
| **DR-319 Story Count** | An ERB feature category's story count is the number of user stories related to the ERB feature category. |
| **DR-320 Package Title** | An ERB feature category's package title — taken from the linked ERB package. |
| **DR-321 Has Stories** | An ERB feature category is considered to have a stories if the story count is greater than 0. |
| **DR-322 Package Feature Count** | An ERB feature category's package feature count — taken from the linked ERB package. |
| **DR-323 Feature Done Story Count** | An ERB feature category's feature done story count is the total done story count across the ERB features related to the ERB feature category. |
| **DR-324 Share of Package Features** | The ERB feature category's share of package features is determined by the following priority:<br>1. 0, if the package feature count is 0;<br>2. in all other cases, 100 times the feature count divided by the package feature count rounded to 0 decimal place(s). |
| **DR-325 Done Percent** | The ERB feature category's done percent is determined by the following priority:<br>1. 0, if the story count is 0;<br>2. in all other cases, 100 times the feature done story count divided by the story count rounded to 0 decimal place(s). |
| **DR-326 Avg Story Progress** | An ERB feature category's avg story progress is the average derived progress percent across the user stories related to the ERB feature category. |
| **DR-327 Epic State** | The ERB feature category's epic state is determined by the following priority:<br>1. “complete”, if the done percent is 100;<br>2. “in-progress”, if the avg story progress (a missing value counts as 0) is greater than 0;<br>3. in all other cases, “planned”. |
| **DR-328 Name** | An ERB feature's name is the same as its title. |
| **DR-329 Story Count** | An ERB feature's story count is the number of user stories related to the ERB feature. |
| **DR-330 Category Title** | An ERB feature's category title — taken from the linked category. |
| **DR-331 Package Title** | An ERB feature's package title — taken from the linked ERB package. |
| **DR-332 Done Story Count** | An ERB feature's done story count is the total done flag across the user stories related to the ERB feature. |
| **DR-333 Has Stories** | An ERB feature is considered to have a stories if the story count is greater than 0. |
| **DR-334 Category Story Count** | An ERB feature's category story count — taken from the linked category. |
| **DR-335 Done Percent** | The ERB feature's done percent is determined by the following priority:<br>1. 0, if the story count is 0;<br>2. in all other cases, 100 times the done story count divided by the story count rounded to 0 decimal place(s). |
| **DR-336 Share of Epic Stories** | The ERB feature's share of epic stories is determined by the following priority:<br>1. 0, if the category story count is 0;<br>2. in all other cases, 100 times the story count divided by the category story count rounded to 0 decimal place(s). |
| **DR-337 Avg Story Progress** | An ERB feature's avg story progress is the average derived progress percent across the user stories related to the ERB feature. |
| **DR-338 Is Complete** | An ERB feature is considered a complete if the done percent is 100. |
| **DR-339 Feature State** | The ERB feature's feature state is determined by the following priority:<br>1. “complete”, if the complete flag is set;<br>2. “in-progress”, if the avg story progress (a missing value counts as 0) is greater than 0;<br>3. in all other cases, “planned”. |
| **DR-340 Name** | A user story's name is the same as its req ID. |
| **DR-341 Criterion Count** | A user story's criterion count is the number of acceptance criteria related to the user story. |
| **DR-342 Is Done** | A user story is considered done if the status is “done”. |
| **DR-343 Done Flag** | The user story's done flag is determined by the following priority:<br>1. 1, if the status is “done”;<br>2. in all other cases, 0. |
| **DR-344 Effort Weight** | A user story's effort weight is the complexity weight of the user story's effort class. |
| **DR-345 Phase Number** | A user story's phase number — taken from the linked build phase. |
| **DR-346 Feature Title** | A user story's feature title — taken from the linked feature. |
| **DR-347 Met Criterion Count** | A user story's met criterion count is the total met flag across the acceptance criteria related to the user story. |
| **DR-348 Has Criteria** | A user story is considered to have a criteria if the criterion count is greater than 0. |
| **DR-349 Weighted Done** | A user story's weighted done is computed as the done flag times the effort weight. |
| **DR-350 Derived Progress Percent** | The user story's derived progress percent is determined by the following priority:<br>1. 100 times the met criterion count divided by the criterion count rounded to 0 decimal place(s), if the criteria flag is set;<br>2. in all other cases, the dev progress percent. |
| **DR-351 Is Acceptance Complete** | A user story is considered an acceptance complete if all of the following hold: the criteria flag is set and the met criterion count is the criterion count. |
| **DR-352 Has Status Drift** | A user story is considered to have a status drift if all of the following hold: the done flag is set and the met criterion count is not the criterion count. |
| **DR-353 Weighted Progress** | A user story's weighted progress is computed as the derived progress percent times the effort weight (a missing value counts as 0). |
| **DR-354 Progress State** | The user story's progress state is determined by the following priority:<br>1. “drift”, if the status drift flag is set;<br>2. “accepted”, if the acceptance complete flag is set;<br>3. “in-flight”, if the derived progress percent is greater than 0;<br>4. in all other cases, “not-started”. |
| **DR-355 Priority Band** | The user story's priority band is determined by the following priority:<br>1. “fix-first”, if the progress state is “drift”;<br>2. “continue”, if the progress state is “in-flight”;<br>3. in all other cases, “queue”. |
| **DR-356 Report Label** | A user story's report label is computed as the req ID, followed by a space, followed by the progress state. |
| **DR-357 Name** | An acceptance criterion's name is the same as its acceptance criterion ID. |
| **DR-358 Met Flag** | The acceptance criterion's met flag is determined by the following priority:<br>1. 1, if the met flag is set;<br>2. in all other cases, 0. |
| **DR-359 Story Req ID** | An acceptance criterion's story req ID — taken from the linked user story. |
| **DR-360 Story Status** | An acceptance criterion's story status — taken from the linked user story. |
| **DR-361 Story is Done** | An acceptance criterion's story is done when the linked user story is done. |
| **DR-362 Story Criterion Count** | An acceptance criterion's story criterion count — taken from the linked user story. |
| **DR-363 Is Inconsistent With Story** | An acceptance criterion is considered an inconsistent with story if all of the following hold: the story is done (a missing value counts as false) and the met flag is not set. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-364 Share of Story** | The acceptance criterion's share of story is determined by the following priority:<br>1. 0, if the story criterion count (a missing value counts as 0) is 0;<br>2. in all other cases, 100 divided by the story criterion count rounded to 0 decimal place(s). |
| **DR-365 Story Derived Progress** | An acceptance criterion's story derived progress is the derived progress percent of the acceptance criterion's user story. |
| **DR-366 Criterion State** | The acceptance criterion's criterion state is determined by the following priority:<br>1. “contradicts-story”, if the inconsistent with story flag is set;<br>2. “met”, if the met flag is set;<br>3. in all other cases, “pending”. |
| **DR-367 Needs Review** | An acceptance criterion is considered to need a review if the criterion state is “contradicts-story”. |
| **DR-368 Story is Ahead of Criterion** | An acceptance criterion is flagged story is ahead of criterion if all of the following hold: the met flag is not set and the story derived progress (a missing value counts as 0) is at least 50. |
| **DR-369 Name** | A consistency rule's name is the same as its rule code. |
| **DR-370 Finding Count** | A consistency rule's finding count is the number of consistency findings related to the consistency rule. |
| **DR-371 Is Critical** | A consistency rule is considered critical if the severity is “critical”. |
| **DR-372 Is Repo Scope** | A consistency rule is considered a repo scope if the scope is not “demo”. |
| **DR-373 Open Finding Count** | A consistency rule's open finding count is the total open flag across the consistency findings related to the consistency rule. |
| **DR-374 Has Findings** | A consistency rule is considered to have a findings if the finding count is greater than 0. |
| **DR-375 Is Satisfied** | A consistency rule is considered satisfied if the open finding count is 0. |
| **DR-376 Satisfied Flag** | The consistency rule's satisfied flag is determined by the following priority:<br>1. 1, if the open finding count is 0;<br>2. in all other cases, 0. |
| **DR-377 Accepted or Fixed Count** | A consistency rule's accepted or fixed count is computed as the finding count minus the open finding count. |
| **DR-378 Open Critical Flag** | The consistency rule's open critical flag is determined by the following priority:<br>1. 1, if all of the following hold: the critical flag is set and the open finding count is greater than 0;<br>2. in all other cases, 0. |
| **DR-379 Rule State** | The consistency rule's rule state is determined by the following priority:<br>1. “satisfied”, if the satisfied flag is set;<br>2. “critical-open”, if the open critical flag is 1;<br>3. in all other cases, “open”. |
| **DR-380 Resolution Percent** | The consistency rule's resolution percent is determined by the following priority:<br>1. 100, if the finding count is 0;<br>2. in all other cases, 100 times the accepted or fixed count divided by the finding count rounded to 0 decimal place(s). |
| **DR-381 Rule Label** | A consistency rule's rule label is computed as the rule code, followed by “ [”, followed by the rule state, followed by “]”. |
| **DR-382 Is Sweep Priority** | A consistency rule is considered sweep-priority if all of the following hold: the rule state is not “satisfied” and the resolution percent is less than 50. |
| **DR-383 Name** | A consistency finding's name is computed as the domain (a missing value counts as “repo”), followed by “ x ”, followed by the rule. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-384 Is Open** | A consistency finding is considered open if the status is “open”. |
| **DR-385 Open Flag** | The consistency finding's open flag is determined by the following priority:<br>1. 1, if the status is “open”;<br>2. in all other cases, 0. |
| **DR-386 Is Repo Scope** | A consistency finding is considered a repo scope if the domain is blank. |
| **DR-387 Rule Severity** | A consistency finding's rule severity — taken from the linked rule. |
| **DR-388 Rule is Scanner Derived** | A consistency finding's rule is scanner derived when the linked rule is scanner derived. |
| **DR-389 Rule Code** | A consistency finding's rule code — taken from the linked rule. |
| **DR-390 Domain Name** | A consistency finding's domain name — taken from the linked domain. |
| **DR-391 Is Open Critical** | A consistency finding is considered open-critical if all of the following hold: the open flag is set and the rule severity is “critical”. |
| **DR-392 Is Hand Closable** | A consistency finding is considered hand-closable if all of the following hold: the open flag is set and the rule is scanner derived flag is not set. |
| **DR-393 Domain Finding Count** | A consistency finding's domain finding count — taken from the linked domain. |
| **DR-394 Rule Finding Count** | A consistency finding's rule finding count — taken from the linked rule. |
| **DR-395 Domain Open Finding Count** | A consistency finding's domain open finding count — taken from the linked domain. |
| **DR-396 Rule Open Finding Count** | A consistency finding's rule open finding count — taken from the linked rule. |
| **DR-397 Is Sole Finding on Domain** | A consistency finding is considered a sole finding on domain if the domain finding count (a missing value counts as 0) is 1. |
| **DR-398 Is Sole Blocker** | A consistency finding is considered a sole blocker if all of the following hold: the open flag is set and the domain open finding count (a missing value counts as 0) is 1. |
| **DR-399 Rule is Satisfied** | A consistency finding's rule is satisfied when the linked rule is satisfied. |
| **DR-400 Domain Grade** | A consistency finding's domain grade is the consistency grade of the consistency finding's domain. |
| **DR-401 Priority** | The consistency finding's priority is determined by the following priority:<br>1. “P1”, if the open critical flag is set;<br>2. “P2”, if the sole blocker flag is set;<br>3. “P3”, if the open flag is set;<br>4. in all other cases, “closed”. |
| **DR-402 Is Last Mile** | A consistency finding is considered a last mile if all of the following hold: the sole blocker flag is set and the domain grade (a missing value counts as an empty string) is “minor”. |
| **DR-403 Name** | A mobile nav tab's name is the same as its label. |
| **DR-404 Route Count** | A mobile nav tab's route count is the number of mobile routes related to the mobile nav tab. |
| **DR-405 Unbuilt Route Count** | A mobile nav tab's unbuilt route count is the total unbuilt flag across the mobile routes related to the mobile nav tab. |
| **DR-406 Has Routes** | A mobile nav tab is considered to have a routes if the route count is greater than 0. |
| **DR-407 Build Coverage Percent** | The mobile nav tab's build coverage percent is determined by the following priority:<br>1. 0, if the route count is 0;<br>2. in all other cases, 100 times the route count minus the unbuilt route count divided by the route count rounded to 0 decimal place(s). |
| **DR-408 Is Plan Only** | A mobile nav tab is considered a plan only if all of the following hold: the routes flag is set and the unbuilt route count is the route count. |
| **DR-409 Is Shippable** | A mobile nav tab is considered shippable if the build coverage percent is 100. |
| **DR-410 Shippable Flag** | The mobile nav tab's shippable flag is determined by the following priority:<br>1. 1, if the build coverage percent is 100;<br>2. in all other cases, 0. |
| **DR-411 Tab State** | The mobile nav tab's tab state is determined by the following priority:<br>1. “shippable”, if the shippable flag is set;<br>2. “plan-only”, if the plan only flag is set;<br>3. in all other cases, “partial”. |
| **DR-412 Name** | A mobile route's name is the same as its path. |
| **DR-413 Depth** | The mobile route's depth is determined by the following priority:<br>1. 0, if the path is a slash;<br>2. in all other cases, the length of the path minus the length of the path with every a slash replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-414 Is Detail** | A mobile route is considered a detail if the length of the path is not the length of the path with every “:” replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-415 Has Screen** | A mobile route is considered to have a screen if the screen has a value. |
| **DR-416 Unbuilt Flag** | The mobile route's unbuilt flag is determined by the following priority:<br>1. 1, if the screen is blank;<br>2. in all other cases, 0. |
| **DR-417 Child Route Count** | A mobile route's child route count is the number of mobile routes related to the mobile route. |
| **DR-418 Tab Label** | A mobile route's tab label — taken from the linked tab. |
| **DR-419 Entity Count** | The mobile route's entity count is determined by the following priority:<br>1. 0, if the reads entities is blank;<br>2. in all other cases, the length of the reads entities minus the length of the reads entities with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-420 Parent Depth** | A mobile route's parent depth — taken from the linked parent route. |
| **DR-421 Is Leaf Route** | A mobile route is considered a leaf route if the child route count is 0. |
| **DR-422 Tab Route Count** | A mobile route's tab route count — taken from the linked tab. |
| **DR-423 Is Depth Consistent** | A mobile route is considered depth-consistent if the depth is at most 1 if the parent route is blank, in all other cases the depth is the parent depth plus 1. |
| **DR-424 Tab Unbuilt Count** | A mobile route's tab unbuilt count is the unbuilt route count of the mobile route's tab. |
| **DR-425 Share of Tab** | The mobile route's share of tab is determined by the following priority:<br>1. 0, if the tab route count (a missing value counts as 0) is 0;<br>2. in all other cases, 100 divided by the tab route count rounded to 0 decimal place(s). |
| **DR-426 Tab Coverage Percent** | A mobile route's tab coverage percent is the build coverage percent of the mobile route's tab. |
| **DR-427 Route State** | The mobile route's route state is determined by the following priority:<br>1. “misparented”, if the depth consistent flag is not set;<br>2. “built”, if the screen flag is set;<br>3. in all other cases, “planned”. |
| **DR-428 Is on Shippable Tab** | A mobile route is considered on-shippable-tab if the tab coverage percent (a missing value counts as 0) is 100. |
| **DR-429 Route Label** | A mobile route's route label is computed as the path, followed by “ [”, followed by the route state, followed by “]”. |
| **DR-430 Name** | A skill route's name is computed as the from skill, followed by “ -> ”, followed by the to skill. |
| **DR-431 From Status** | A skill route's from status — taken from the linked from skill. |
| **DR-432 To Status** | A skill route's to status — taken from the linked to skill. |
| **DR-433 Is Orchestrator Route** | A skill route is considered an orchestrator route if the from skill is “effortless-orchestrator”. |
| **DR-434 Is Deprecated Target** | A skill route is considered a deprecated target if the to status is “deprecated”. |
| **DR-435 To Inbound Count** | A skill route's to inbound count is the inbound route count of the skill route's to skill. |
| **DR-436 From Outbound Count** | A skill route's from outbound count is the outbound route count of the skill route's from skill. |
| **DR-437 Is Hub Edge** | A skill route is considered a hub edge if the from outbound count (a missing value counts as 0) is at least 5. |
| **DR-438 Is Into Leaf** | A skill route is considered an into leaf if the to inbound count (a missing value counts as 0) is 1. |
| **DR-439 Is Stale** | A skill route is considered a stale if at least one of the following holds: the deprecated target flag is set or the from status is “deprecated”. |
| **DR-440 Edge Class** | The skill route's edge class is determined by the following priority:<br>1. “stale”, if the stale flag is set;<br>2. “hub-to-leaf” if the into leaf flag is set, in all other cases “hub-fanout”, if the hub edge flag is set;<br>3. in all other cases, “peer”. |
| **DR-441 Route Label** | A skill route's route label is computed as the from skill, followed by “ -> ”, followed by the to skill, followed by “ [”, followed by the edge class, followed by “]”. |
| **DR-442 Name** | A project layout slot's name is the same as its title. |
| **DR-443 Witness Count** | A project layout slot's witness count is the number of project slot witnesses related to the project layout slot. |
| **DR-444 Present Count** | A project layout slot's present count is the total present flag across the project slot witnesses related to the project layout slot. |
| **DR-445 Implementation Gap Count** | A project layout slot's implementation gap count is the total implementation gap flag across the project slot witnesses related to the project layout slot. |
| **DR-446 Coverage Percent** | The project layout slot's coverage percent is determined by the following priority:<br>1. 0, if the witness count is 0;<br>2. in all other cases, 100 times the present count divided by the witness count rounded to 0 decimal place(s). |
| **DR-447 Is Universally Filled** | A project layout slot is considered universally-filled if the coverage percent is 100. |
| **DR-448 Slot Health** | The project layout slot's slot health is determined by the following priority:<br>1. “clean”, if the implementation gap count is 0;<br>2. “few-gaps”, if the implementation gap count is at most 3;<br>3. in all other cases, “widespread”. |
| **DR-449 Slot Label** | A project layout slot's slot label is computed as the title, followed by “ [”, followed by the slot health, followed by “]”. |
| **DR-450 Name** | A project slot witness's name is the same as its project slot witness ID. |
| **DR-451 Present Flag** | The project slot witness's present flag is determined by the following priority:<br>1. 1, if the present flag is set;<br>2. in all other cases, 0. |
| **DR-452 Slot Required for Root** | A project slot witness's slot required for root when the linked slot is required for root. |
| **DR-453 Slot Required for Example** | A project slot witness's slot required for example when the linked slot is required for example. |
| **DR-454 Slot Required for Toy** | A project slot witness's slot required for toy when the linked slot is required for toy. |
| **DR-455 Domain Area** | A project slot witness's domain area — taken from the linked domain. |
| **DR-456 Domain Kind** | A project slot witness's domain kind — taken from the linked domain. |
| **DR-457 Domain is Exception** | A project slot witness's domain is exception is true when the project slot witness's domain is an intentional exception. |
| **DR-458 Is Required Here** | A project slot witness is considered a required here if all of the following hold: it is not the case that the domain is exception (a missing value counts as false) and at least one of the following holds: all of the following hold: the domain kind is “root” and the slot required for root (a missing value counts as false); all of the following hold: the domain kind is “example” and the slot required for example (a missing value counts as false); or all of the following hold: the domain kind is “toy” and the slot required for toy (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-459 Implementation Gap Flag** | The project slot witness's implementation gap flag is determined by the following priority:<br>1. 1, if all of the following hold: the present flag is not set; it is not the case that the domain is exception (a missing value counts as false); and at least one of the following holds: all of the following hold: the domain kind is “root” and the slot required for root (a missing value counts as false) or all of the following hold: the domain kind is not “root” and the slot required for example (a missing value counts as false);<br>2. in all other cases, 0. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-460 Universal Gap Flag** | The project slot witness's universal gap flag is determined by the following priority:<br>1. 1, if all of the following hold: the present flag is not set; it is not the case that the domain is exception (a missing value counts as false); and the slot required for toy (a missing value counts as false);<br>2. in all other cases, 0. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-461 Is Gap** | A project slot witness is considered a gap if all of the following hold: the present flag is not set and the required here flag is set. |
| **DR-462 Gap Flag** | The project slot witness's gap flag is determined by the following priority:<br>1. 1, if all of the following hold: the present flag is not set and the required here flag is set;<br>2. in all other cases, 0. |
| **DR-463 Required Here Flag** | The project slot witness's required here flag is determined by the following priority:<br>1. 1, if the required here flag is set;<br>2. in all other cases, 0. |
| **DR-464 Required Present Flag** | The project slot witness's required present flag is determined by the following priority:<br>1. 1, if all of the following hold: the present flag is set and the required here flag is set;<br>2. in all other cases, 0. |
| **DR-465 Witness State** | The project slot witness's witness state is determined by the following priority:<br>1. “gap”, if the gap flag is set;<br>2. “filled”, if the present flag is set;<br>3. in all other cases, “optional-empty”. |
| **DR-466 Is Blocking Gap** | A project slot witness is considered a blocking gap if the witness state is “gap”. |
| **DR-467 Description Length** | A CMCC summary's description length is computed as the length of the description. |
| **DR-468 Is Substantive** | A CMCC summary is considered substantive if the description length is at least 200. |
| **DR-469 Narrative State** | The CMCC summary's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-470 Is Ready** | A CMCC summary is considered ready if the narrative state is “ready”. |
| **DR-471 Section Label** | The CMCC summary's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-472 Description Length** | A project goal's description length is computed as the length of the description. |
| **DR-473 Is Substantive** | A project goal is considered substantive if the description length is at least 200. |
| **DR-474 Narrative State** | The project goal's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-475 Is Ready** | A project goal is considered ready if the narrative state is “ready”. |
| **DR-476 Section Label** | The project goal's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-477 Description Length** | An architectural highlight's description length is computed as the length of the description. |
| **DR-478 Is Substantive** | An architectural highlight is considered substantive if the description length is at least 200. |
| **DR-479 Narrative State** | The architectural highlight's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-480 Is Ready** | An architectural highlight is considered ready if the narrative state is “ready”. |
| **DR-481 Section Label** | The architectural highlight's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-482 Is Fully Expressive** | An execution substrate is considered fully-expressive if the expressive completeness is “full”. |
| **DR-483 Fully Expressive Flag** | The execution substrate's fully expressive flag is determined by the following priority:<br>1. 1, if the expressive completeness is “full”;<br>2. in all other cases, 0. |
| **DR-484 Is Reference Quality** | An execution substrate is considered reference-quality if the maturity is “reference-quality”. |
| **DR-485 Tradeoff Count** | An execution substrate's tradeoff count is the number of substrate tradeoffs related to the execution substrate. |
| **DR-486 Proxy Route Count** | An execution substrate's proxy route count is the number of local tool routes related to the execution substrate. |
| **DR-487 Catalog Tool Count** | An execution substrate's catalog tool count is the number of add tool catalog related to the execution substrate. |
| **DR-488 Is Peer Complete** | An execution substrate is considered a peer complete if all of the following hold: the fully expressive flag is set and the can be answer key flag is set. |
| **DR-489 Peer Complete Flag** | The execution substrate's peer complete flag is determined by the following priority:<br>1. 1, if all of the following hold: the fully expressive flag is set and the can be answer key flag is set;<br>2. in all other cases, 0. |
| **DR-490 Has Proxy Route** | An execution substrate is considered to have a proxy route if the proxy route count is greater than 0. |
| **DR-491 Is Cataloged** | An execution substrate is considered cataloged if the catalog tool count is greater than 0. |
| **DR-492 Is Bus Reachable Peer** | An execution substrate is considered a bus reachable peer if all of the following hold: the peer complete flag is set and the proxy route flag is set. |
| **DR-493 Is Installable Peer** | An execution substrate is considered an installable peer if all of the following hold: the peer complete flag is set and the cataloged flag is set. |
| **DR-494 Readiness Score** | An execution substrate's readiness score is computed as the count of the following that hold: the peer complete flag is set; the proxy route flag is set; and the cataloged flag is set. |
| **DR-495 Readiness Band** | The execution substrate's readiness band is determined by the following priority:<br>1. “ready”, if the readiness score is 3;<br>2. “partial”, if the readiness score is at least 1;<br>3. in all other cases, “absent”. |
| **DR-496 Ready Flag** | The execution substrate's ready flag is determined by the following priority:<br>1. 1, if the readiness score is 3;<br>2. in all other cases, 0. |
| **DR-497 Is Showcase Substrate** | An execution substrate is considered a showcase substrate if all of the following hold: the readiness band is “ready” and the reference quality flag is set. |
| **DR-498 Dependency Count** | The orchestration component's dependency count is determined by the following priority:<br>1. 0, if the dependencies is blank;<br>2. in all other cases, the length of the dependencies minus the length of the dependencies with every a comma replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-499 Is Shell Script** | An orchestration component is considered a shell script if the language is “Bash”. |
| **DR-500 Dependency Band** | The orchestration component's dependency band is determined by the following priority:<br>1. “leaf”, if the dependency count is 0;<br>2. “light”, if the dependency count is at most 2;<br>3. in all other cases, “heavy”. |
| **DR-501 Is Heavy Shell** | An orchestration component is considered a heavy shell if all of the following hold: the shell script flag is set and the dependency band is “heavy”. |
| **DR-502 Review Priority** | The orchestration component's review priority is determined by the following priority:<br>1. “review”, if the heavy shell flag is set;<br>2. “watch”, if the dependency band is “heavy”;<br>3. in all other cases, “ok”. |
| **DR-503 Needs Review** | An orchestration component is considered to need a review if the review priority is “review”. |
| **DR-504 Name** | A local tool route's name is the same as its route. |
| **DR-505 Http Method** | A local tool route's http method is computed as the first the position of a space within the route minus 1 character(s) of the route. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-506 Route Path** | A local tool route's route path is computed as the position of a space within the route plus 1 character(s) of the route starting at position 200. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-507 Has Substrate** | A local tool route is considered to have a substrate if the substrate ID has a value. |
| **DR-508 Is Post** | A local tool route is considered a post if the http method is “POST”. |
| **DR-509 Route Slug** | A local tool route's route slug is computed as the route path with every a slash replaced by an empty string. |
| **DR-510 Substrate is Fully Expressive** | A local tool route's substrate is fully expressive when the linked substrate ID is fully expressive. |
| **DR-511 Is Full Bus Route** | A local tool route is considered a full bus route if all of the following hold: the substrate flag is set and the substrate is fully expressive (a missing value counts as false). ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-512 Is Post Spoke** | A local tool route is considered a post spoke if all of the following hold: the post flag is set and the substrate flag is not set. |
| **DR-513 Route Class** | The local tool route's route class is determined by the following priority:<br>1. “full-substrate”, if the full bus route flag is set;<br>2. “partial-substrate”, if the substrate flag is set;<br>3. “spoke”, if the post spoke flag is set;<br>4. in all other cases, “other”. |
| **DR-514 Is Bus Headline** | A local tool route is considered a bus headline if the route class is “full-substrate”. |
| **DR-515 Is Global** | A testing framework is considered global if the scope is “global”. |
| **DR-516 Is Glob Pattern** | A testing framework is considered a glob pattern if the length of the file path (a missing value counts as an empty string) is not the length of the file path (a missing value counts as an empty string) with every “*” replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-517 Is Global Glob** | A testing framework is considered a global glob if all of the following hold: the global flag is set and the glob pattern flag is set. |
| **DR-518 Scope Label** | The testing framework's scope label is determined by the following priority:<br>1. “global-glob”, if the global glob flag is set;<br>2. “global-file”, if the global flag is set;<br>3. in all other cases, “domain”. |
| **DR-519 Is Domain Agnostic** | A testing framework is considered domain-agnostic if the scope label is not “domain”. |
| **DR-520 Agnostic Label** | The testing framework's agnostic label is determined by the following priority:<br>1. “domain-agnostic”, if the domain agnostic flag is set;<br>2. in all other cases, “domain-bound”. |
| **DR-521 Step Count** | The core data flow's step count is determined by the following priority:<br>1. 0, if the steps is blank;<br>2. in all other cases, the length of the steps minus the length of the steps with every “|” replaced by an empty string plus 1. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-522 Has Invariant** | A core data flow is considered to have invariant if the invariant has a value. |
| **DR-523 Is Multi Step** | A core data flow is considered a multi step if the step count is greater than 1. |
| **DR-524 Is Invariant Backed** | A core data flow is considered invariant-backed if all of the following hold: the invariant flag is set and the step count is greater than 0. |
| **DR-525 Flow Maturity** | The core data flow's flow maturity is determined by the following priority:<br>1. “pipeline” if the multi step flag is set, in all other cases “atomic”, if the invariant backed flag is set;<br>2. in all other cases, “undocumented”. |
| **DR-526 Is Pipeline** | A core data flow is considered a pipeline if the flow maturity is “pipeline”. |
| **DR-527 Flow Label** | The core data flow's flow label is determined by the following priority:<br>1. the name, followed by “ [pipeline]”, if the pipeline flag is set;<br>2. in all other cases, the name. |
| **DR-528 Is Language** | A dependency is considered a language if the type is “Language”. |
| **DR-529 Required Flag** | The dependency's required flag is determined by the following priority:<br>1. 1, if the required flag is set;<br>2. in all other cases, 0. |
| **DR-530 Is Required Language** | A dependency is considered a required language if all of the following hold: the language flag is set and the required flag is set. |
| **DR-531 Criticality** | The dependency's criticality is determined by the following priority:<br>1. “core”, if the required language flag is set;<br>2. “required”, if the required flag is set;<br>3. in all other cases, “optional”. |
| **DR-532 Is Core** | A dependency is considered a core if the criticality is “core”. |
| **DR-533 Bootstrap Tier** | The dependency's bootstrap tier is determined by the following priority:<br>1. “tier-0”, if the core flag is set;<br>2. “tier-1”, if the required flag is set;<br>3. in all other cases, “tier-2”. |
| **DR-534 Is Local Proxy** | An add tool catalog is considered local-proxy if the source is “local-proxy”. |
| **DR-535 Substrate Name** | An add tool catalog's substrate name — taken from the linked substrate ID. |
| **DR-536 Substrate Maturity** | An add tool catalog's substrate maturity — taken from the linked substrate ID. |
| **DR-537 Is Proxy Backed Reference** | An add tool catalog is considered a proxy backed reference if all of the following hold: the local proxy flag is set and the substrate maturity is “reference-quality”. |
| **DR-538 Substrate is Fully Expressive** | An add tool catalog's substrate is fully expressive when the linked substrate ID is fully expressive. |
| **DR-539 Substrate is Peer Complete** | An add tool catalog's substrate is peer complete when the linked substrate ID is a peer complete. |
| **DR-540 Is Peer Complete Tool** | An add tool catalog is considered a peer complete tool if all of the following hold: the substrate is fully expressive (a missing value counts as false) and the proxy backed reference flag is set. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-541 Tool Tier** | The add tool catalog's tool tier is determined by the following priority:<br>1. “tier-1”, if the peer complete tool flag is set;<br>2. “tier-2”, if the substrate is peer complete (a missing value counts as false);<br>3. in all other cases, “tier-3”. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-542 Is Recommended Install** | An add tool catalog is considered a recommended install if all of the following hold: the tool tier is “tier-1” and the local proxy flag is set. |
| **DR-543 Step Count** | A substrate contract phase's step count is the number of evaluation steps related to the substrate contract phase. |
| **DR-544 Produced Artifact Count** | A substrate contract phase's produced artifact count is the number of evaluation artifacts related to the substrate contract phase. |
| **DR-545 Consumed Artifact Count** | A substrate contract phase's consumed artifact count is the number of evaluation artifacts related to the substrate contract phase. |
| **DR-546 Is First Phase** | A substrate contract phase is considered a first phase if the order is 1. |
| **DR-547 Is Productive** | A substrate contract phase is considered productive if the produced artifact count is greater than 0. |
| **DR-548 Artifact Throughput** | A substrate contract phase's artifact throughput is computed as the produced artifact count plus the consumed artifact count. |
| **DR-549 Has Steps** | A substrate contract phase is considered to have a steps if the step count is greater than 0. |
| **DR-550 Is Fully Modeled** | A substrate contract phase is considered fully-modeled if all of the following hold: the productive flag is set and the steps flag is set. |
| **DR-551 Throughput Per Step** | The substrate contract phase's throughput per step is determined by the following priority:<br>1. 0, if the step count is 0;<br>2. in all other cases, the artifact throughput divided by the step count rounded to 2 decimal place(s). |
| **DR-552 Phase Health** | The substrate contract phase's phase health is determined by the following priority:<br>1. “dense” if the throughput per step is at least 1, in all other cases “modeled”, if the fully modeled flag is set;<br>2. in all other cases, “sparse”. |
| **DR-553 Is Dense Phase** | A substrate contract phase is considered a dense phase if the phase health is “dense”. |
| **DR-554 Phase Name** | An evaluation step's phase name — taken from the linked phase ID. |
| **DR-555 Phase Order** | An evaluation step's phase order — taken from the linked phase ID. |
| **DR-556 Is First Step** | An evaluation step is considered a first step if the order is 1. |
| **DR-557 Phase Step Count** | An evaluation step's phase step count — taken from the linked phase ID. |
| **DR-558 Is in First Phase** | An evaluation step is considered in-first-phase if the phase order is 1. |
| **DR-559 Is Last Step** | An evaluation step is considered a last step if the order is the phase step count (a missing value counts as 0). |
| **DR-560 Position Percent** | The evaluation step's position percent is determined by the following priority:<br>1. 0, if the phase step count (a missing value counts as 0) is 0;<br>2. in all other cases, 100 times the order divided by the phase step count rounded to 0 decimal place(s). |
| **DR-561 Step Role** | The evaluation step's step role is determined by the following priority:<br>1. “entry”, if the first step flag is set;<br>2. “exit”, if the last step flag is set;<br>3. in all other cases, “middle”. |
| **DR-562 Is Boundary Step** | An evaluation step is considered a boundary step if the step role is not “middle”. |
| **DR-563 Is Source Artifact** | An evaluation artifact is considered a source artifact if the produced by phase ID is blank. |
| **DR-564 Is JSON** | An evaluation artifact is considered a JSON if the format is “json”. |
| **DR-565 Producer Phase Name** | An evaluation artifact's producer phase name — taken from the linked produced by phase ID. |
| **DR-566 Consumer Phase Name** | An evaluation artifact's consumer phase name — taken from the linked consumed by phase ID. |
| **DR-567 Producer Step Count** | An evaluation artifact's producer step count — taken from the linked produced by phase ID. |
| **DR-568 Is JSON Source** | An evaluation artifact is considered a JSON source if all of the following hold: the source artifact flag is set and the JSON flag is set. |
| **DR-569 Producer is Productive** | An evaluation artifact's producer is productive when the linked produced by phase ID is productive. |
| **DR-570 Is Pipeline Handoff** | An evaluation artifact is considered a pipeline handoff if all of the following hold: the JSON source flag is not set and the producer step count (a missing value counts as 0) is greater than 0. |
| **DR-571 Artifact Role** | The evaluation artifact's artifact role is determined by the following priority:<br>1. “seed”, if the JSON source flag is set;<br>2. “handoff”, if the pipeline handoff flag is set;<br>3. in all other cases, “terminal”. |
| **DR-572 Is Seed Artifact** | An evaluation artifact is considered a seed artifact if the artifact role is “seed”. |
| **DR-573 Tradeoff Count** | A substrate tradeoff dimension's tradeoff count is the number of substrate tradeoffs related to the substrate tradeoff dimension. |
| **DR-574 Has Tradeoffs** | A substrate tradeoff dimension is considered to have a tradeoffs if the tradeoff count is greater than 0. |
| **DR-575 Fully Expressive Tradeoff Count** | A substrate tradeoff dimension's fully expressive tradeoff count is the total substrate full flag across the substrate tradeoffs related to the substrate tradeoff dimension. |
| **DR-576 Full Coverage Percent** | The substrate tradeoff dimension's full coverage percent is determined by the following priority:<br>1. 0, if the tradeoff count is 0;<br>2. in all other cases, 100 times the fully expressive tradeoff count divided by the tradeoff count rounded to 0 decimal place(s). |
| **DR-577 Is Fully Covered** | A substrate tradeoff dimension is considered fully-covered if the full coverage percent is 100. |
| **DR-578 Name** | A substrate tradeoff's name is computed as the substrate ID, followed by “:”, followed by the dimension ID. |
| **DR-579 Substrate Name** | A substrate tradeoff's substrate name — taken from the linked substrate ID. |
| **DR-580 Dimension Name** | A substrate tradeoff's dimension name — taken from the linked dimension ID. |
| **DR-581 Dimension Order** | A substrate tradeoff's dimension order — taken from the linked dimension ID. |
| **DR-582 Has Note** | A substrate tradeoff is considered to have a note if the note has a value. |
| **DR-583 Substrate is Fully Expressive** | A substrate tradeoff's substrate is fully expressive when the linked substrate ID is fully expressive. |
| **DR-584 Substrate Full Flag** | A substrate tradeoff's substrate full flag is the fully expressive flag of the substrate tradeoff's substrate ID. |
| **DR-585 Dimension Tradeoff Count** | A substrate tradeoff's dimension tradeoff count — taken from the linked dimension ID. |
| **DR-586 Is Full Substrate Noted** | A substrate tradeoff is considered full-substrate-noted if all of the following hold: the substrate is fully expressive (a missing value counts as false) and the note flag is set. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-587 Dimension Full Count** | A substrate tradeoff's dimension full count is the fully expressive tradeoff count of the substrate tradeoff's dimension ID. |
| **DR-588 Is Dominant Dimension Entry** | A substrate tradeoff is considered dominant-dimension-entry if all of the following hold: the substrate is fully expressive (a missing value counts as false) and the dimension full count (a missing value counts as 0) is at least 5. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-589 Is Deterministic** | A fuzzy grading provider is considered deterministic if the determinism is “deterministic”. |
| **DR-590 Requires API Key** | A fuzzy grading provider is considered to require an API key if the env var has a value. |
| **DR-591 Is Local Deterministic** | A fuzzy grading provider is considered local-deterministic if all of the following hold: the local runtime flag is set and the deterministic flag is set. |
| **DR-592 Is Cloud Keyed** | A fuzzy grading provider is considered cloud-keyed if all of the following hold: the local runtime flag is not set and the requires API key flag is set. |
| **DR-593 Provider Class** | The fuzzy grading provider's provider class is determined by the following priority:<br>1. “local-deterministic”, if the local deterministic flag is set;<br>2. “cloud-llm”, if the cloud keyed flag is set;<br>3. in all other cases, “other”. |
| **DR-594 Is Preferred Provider** | A fuzzy grading provider is considered a preferred provider if the provider class is “local-deterministic”. |
| **DR-595 Provider Label** | The fuzzy grading provider's provider label is determined by the following priority:<br>1. the name, followed by “ (preferred)”, if the preferred provider flag is set;<br>2. in all other cases, the name. |
| **DR-596 Name** | A project configuration's name is the same as its file name. |
| **DR-597 Is Human Maintained** | A project configuration is considered human-maintained if the maintained by is “human”. |
| **DR-598 Is JSON** | A project configuration is considered a JSON if the format is “JSON”. |
| **DR-599 Is Human JSON** | A project configuration is considered a human JSON if all of the following hold: the human maintained flag is set and the JSON flag is set. |
| **DR-600 Drift Risk** | The project configuration's drift risk is determined by the following priority:<br>1. “high”, if the human JSON flag is set;<br>2. “medium”, if the human maintained flag is set;<br>3. in all other cases, “low”. |
| **DR-601 Needs Guard** | A project configuration is considered to need a guard if the drift risk is “high”. |
| **DR-602 Guard Label** | The project configuration's guard label is determined by the following priority:<br>1. “guard: validate on build”, if the needs guard flag is set;<br>2. in all other cases, “no guard needed”. |
| **DR-603 Name** | A build pipeline's name is the same as its aspect. |
| **DR-604 Has Cli Equivalent** | A build pipeline is considered to have cli equivalent if the cli equivalent has a value. |
| **DR-605 Is Project Scoped** | A build pipeline is considered project-scoped if the length of the authority (a missing value counts as an empty string) is not the length of the authority (a missing value counts as an empty string) with every “{active-project}” replaced by an empty string. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-606 Is Cli Parity Gap** | A build pipeline is considered a cli parity gap if the cli equivalent flag is not set. |
| **DR-607 Is Scoped With Cli** | A build pipeline is considered a scoped with cli if all of the following hold: the project scoped flag is set and the cli equivalent flag is set. |
| **DR-608 Parity State** | The build pipeline's parity state is determined by the following priority:<br>1. “portal-only”, if the cli parity gap flag is set;<br>2. “scoped-parity”, if the scoped with cli flag is set;<br>3. in all other cases, “global-parity”. |
| **DR-609 Is Parity Violation** | A build pipeline is considered a parity violation if the parity state is “portal-only”. |
| **DR-610 Parity Flag** | The build pipeline's parity flag is determined by the following priority:<br>1. 0, if the parity violation flag is set;<br>2. in all other cases, 1. |
| **DR-611 Description Length** | A portal cli parity's description length is computed as the length of the description. |
| **DR-612 Is Substantive** | A portal cli parity is considered substantive if the description length is at least 200. |
| **DR-613 Narrative State** | The portal cli parity's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-614 Is Ready** | A portal cli parity is considered ready if the narrative state is “ready”. |
| **DR-615 Section Label** | The portal cli parity's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-616 Description Length** | A write through invariant's description length is computed as the length of the description. |
| **DR-617 Is Substantive** | A write through invariant is considered substantive if the description length is at least 200. |
| **DR-618 Narrative State** | The write through invariant's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-619 Is Ready** | A write through invariant is considered ready if the narrative state is “ready”. |
| **DR-620 Section Label** | The write through invariant's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-621 Description Length** | A bootstrap story's description length is computed as the length of the description. |
| **DR-622 Is Substantive** | A bootstrap story is considered substantive if the description length is at least 200. |
| **DR-623 Narrative State** | The bootstrap story's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-624 Is Ready** | A bootstrap story is considered ready if the narrative state is “ready”. |
| **DR-625 Section Label** | The bootstrap story's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-626 Description Length** | A developer journey's description length is computed as the length of the description. |
| **DR-627 Is Substantive** | A developer journey is considered substantive if the description length is at least 200. |
| **DR-628 Narrative State** | The developer journey's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-629 Is Ready** | A developer journey is considered ready if the narrative state is “ready”. |
| **DR-630 Section Label** | The developer journey's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |
| **DR-631 Description Length** | A resilience claim's description length is computed as the length of the description. |
| **DR-632 Is Substantive** | A resilience claim is considered substantive if the description length is at least 200. |
| **DR-633 Narrative State** | The resilience claim's narrative state is determined by the following priority:<br>1. “ready”, if the substantive flag is set;<br>2. in all other cases, “stub”. |
| **DR-634 Is Ready** | A resilience claim is considered ready if the narrative state is “ready”. |
| **DR-635 Section Label** | The resilience claim's section label is determined by the following priority:<br>1. the name, followed by “ (ready)”, if the ready flag is set;<br>2. in all other cases, the name, followed by “ (stub)”. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **ProjectMetadata.DomainCount** | rollup | `Count(RulebookDomains via Project)` |
| **ProjectMetadata.SkillCount** | rollup | `Count(ClaudeSkills via Project)` |
| **ProjectMetadata.ConsistencyRuleCount** | rollup | `Count(ConsistencyRules via Project)` |
| **ProjectMetadata.PhaseCount** | rollup | `Count(BuildPhases via Project)` |
| **ProjectMetadata.ToyDomainCount** | rollup | `Sum(RulebookDomains.ToyFlag via Project)` |
| **ProjectMetadata.DeprecatedSkillCount** | rollup | `Sum(ClaudeSkills.DeprecatedFlag via Project)` |
| **ProjectMetadata.PricedPhaseCount** | rollup | `Sum(BuildPhases.PricedFlag via Project)` |
| **ProjectMetadata.StoryTotal** | rollup | `Sum(BuildPhases.StoryCount via Project)` |
| **ProjectMetadata.OpenFindingTotal** | rollup | `Sum(ConsistencyRules.OpenFindingCount via Project)` |
| **ProjectMetadata.IsolatedSkillCount** | rollup | `Sum(ClaudeSkills.IsolatedFlag via Project)` |
| **ProjectMetadata.DoneStoryTotal** | rollup | `Sum(BuildPhases.DoneStoryCount via Project)` |
| **ProjectMetadata.ToyShare** | formula | `If(DomainCount = 0, 0, Round(100 * ToyDomainCount / DomainCount, 0))` |
| **ProjectMetadata.CleanDomainCount** | rollup | `Sum(RulebookDomains.CleanFlag via Project)` |
| **ProjectMetadata.SatisfiedRuleCount** | rollup | `Sum(ConsistencyRules.SatisfiedFlag via Project)` |
| **ProjectMetadata.CardlessDomainCount** | rollup | `Sum(RulebookDomains.NeedsFlavorFlag via Project)` |
| **ProjectMetadata.WeightedDoneTotal** | rollup | `Sum(BuildPhases.WeightedDoneSum via Project)` |
| **ProjectMetadata.AvgPhaseDonePercent** | rollup | `Average(BuildPhases.DonePercent via Project)` |
| **ProjectMetadata.ConsistencyPercent** | formula | `If(DomainCount = 0, 0, Round(100 * CleanDomainCount / DomainCount, 0))` |
| **ProjectMetadata.RuleCompliancePercent** | formula | `If(ConsistencyRuleCount = 0, 0, Round(100 * SatisfiedRuleCount / ConsistencyRuleCount, 0))` |
| **ProjectMetadata.ShippableTabCount** | rollup | `Sum(MobileNavTabs.ShippableFlag via Project)` |
| **ProjectMetadata.HealthySkillCount** | rollup | `Sum(ClaudeSkills.HealthyFlag via Project)` |
| **ProjectMetadata.ProgrammeProgressPercent** | rollup | `Average(BuildPhases.WeightedDonePercent via Project)` |
| **ProjectMetadata.IsRepoConsistent** | formula | `CleanDomainCount = DomainCount` |
| **ProjectMetadata.LayoutSlotCount** | rollup | `Count(ProjectLayoutSlots via Project)` |
| **ProjectMetadata.FullyImplementedCount** | rollup | `Sum(RulebookDomains.FullyImplementedFlag via Project)` |
| **ProjectMetadata.RunnerCapabilityCount** | rollup | `Count(LegacyRunnerCapabilities via Project)` |
| **ProjectMetadata.DecidedCapabilityCount** | rollup | `Sum(LegacyRunnerCapabilities.DecidedFlag via Project)` |
| **ProjectMetadata.ResolvedCapabilityCount** | rollup | `Sum(LegacyRunnerCapabilities.ResolvedFlag via Project)` |
| **ProjectMetadata.IsRunnerInventoryComplete** | formula | `And(RunnerCapabilityCount > 0, DecidedCapabilityCount = RunnerCapabilityCount)` |
| **ProjectMetadata.IsRunnerSuccessionComplete** | formula | `And(IsRunnerInventoryComplete, ResolvedCapabilityCount = RunnerCapabilityCount)` |
| **OntologyAxioms.Name** | formula | `ShortName` |
| **OntologyAxioms.InvariantCount** | rollup | `Count(FramingInvariants via ViolatedAxiomId)` |
| **OntologyAxioms.FeatureCount** | rollup | `Count(PlatformFeatures via RelatedAxiomId)` |
| **OntologyAxioms.IsActive** | formula | `Status = "active"` |
| **OntologyAxioms.CriticalInvariantCount** | rollup | `Sum(FramingInvariants.CriticalFlag via ViolatedAxiomId)` |
| **OntologyAxioms.ShippedFeatureCount** | rollup | `Sum(PlatformFeatures.ShippedFlag via RelatedAxiomId)` |
| **OntologyAxioms.IsLoadBearing** | formula | `Or(InvariantCount > 0, FeatureCount > 0)` |
| **OntologyAxioms.IsWellGuarded** | formula | `And(IsLoadBearing, CriticalInvariantCount > 0)` |
| **OntologyAxioms.GuardRatio** | formula | `If(InvariantCount = 0, 0, Round(CriticalInvariantCount / InvariantCount, 2))` |
| **OntologyAxioms.GuardState** | formula | `If(IsWellGuarded, "guarded", If(IsLoadBearing, "exposed", "dormant"))` |
| **OntologyAxioms.IsExposedFoundation** | formula | `GuardState = "exposed"` |
| **FramingInvariants.IsCritical** | formula | `Severity = "critical"` |
| **FramingInvariants.CriticalFlag** | formula | `If(Severity = "critical", 1, 0)` |
| **FramingInvariants.AxiomShortName** | lookup | `Lookup(OntologyAxioms.ShortName via ViolatedAxiomId)` |
| **FramingInvariants.AxiomIsActive** | lookup | `Lookup(OntologyAxioms.IsActive via ViolatedAxiomId)` |
| **FramingInvariants.IsActiveCritical** | formula | `And(IsCritical, Status = "active")` |
| **FramingInvariants.IsEnforceable** | formula | `And(IsActiveCritical, Coalesce(AxiomIsActive, False()))` |
| **FramingInvariants.AxiomIsLoadBearing** | lookup | `Lookup(OntologyAxioms.IsLoadBearing via ViolatedAxiomId)` |
| **FramingInvariants.EnforcementState** | formula | `If(IsEnforceable, "enforced", If(Coalesce(AxiomIsLoadBearing, False()), "advisory", "orphan"))` |
| **FramingInvariants.NeedsAttention** | formula | `EnforcementState = "orphan"` |
| **PlatformFeatures.IsReadmeStub** | formula | `Coalesce(ReadmeLength, 0) < 400` |
| **PlatformFeatures.IsHeadline** | formula | `Tier = "headline"` |
| **PlatformFeatures.IsShipped** | formula | `Status = "shipped"` |
| **PlatformFeatures.ShippedFlag** | formula | `If(Status = "shipped", 1, 0)` |
| **PlatformFeatures.AxiomShortName** | lookup | `Lookup(OntologyAxioms.ShortName via RelatedAxiomId)` |
| **PlatformFeatures.NeedsReadmeWork** | formula | `And(IsShipped, IsReadmeStub)` |
| **PlatformFeatures.AxiomInvariantCount** | lookup | `Lookup(OntologyAxioms.InvariantCount via RelatedAxiomId)` |
| **PlatformFeatures.AxiomIsLoadBearing** | lookup | `Lookup(OntologyAxioms.IsLoadBearing via RelatedAxiomId)` |
| **PlatformFeatures.IsHeadlineGap** | formula | `And(IsHeadline, NeedsReadmeWork)` |
| **PlatformFeatures.DocState** | formula | `If(IsHeadlineGap, "headline-gap", If(NeedsReadmeWork, "gap", If(IsShipped, "documented", "pending")))` |
| **PlatformFeatures.IsAxiomBacked** | formula | `And(Coalesce(AxiomIsLoadBearing, False()), IsShipped)` |
| **PlatformFeatures.IsShowcaseFeature** | formula | `And(IsAxiomBacked, DocState = "documented")` |
| **RulebookSourceSpokes.IsBidirectional** | formula | `Direction = "bidirectional"` |
| **RulebookSourceSpokes.IsOptional** | formula | `Not(Required)` |
| **RulebookSourceSpokes.IsOptionalBidirectional** | formula | `And(IsOptional, IsBidirectional)` |
| **RulebookSourceSpokes.SpokeKind** | formula | `If(IsOptionalBidirectional, "editing-surface", If(IsBidirectional, "required-sync", "one-way"))` |
| **RulebookSourceSpokes.IsAdvertisedSurface** | formula | `And(SpokeKind = "editing-surface", Not(Required))` |
| **RulebookSourceSpokes.SurfaceLabel** | formula | `If(IsAdvertisedSurface, Concat(Name, " (optional surface)"), Name)` |
| **RulebookDomains.Name** | formula | `DomainName` |
| **RulebookDomains.Slug** | formula | `Mid(DomainId, 8, 200)` |
| **RulebookDomains.IsToy** | formula | `Kind = "toy"` |
| **RulebookDomains.ToyFlag** | formula | `If(IsToy, 1, 0)` |
| **RulebookDomains.HasRulebook** | formula | `RulebookPath <> ""` |
| **RulebookDomains.FindingCount** | rollup | `Count(ConsistencyFindings via Domain)` |
| **RulebookDomains.FlavorCardCount** | rollup | `Count(RulebookFlavors via Domain)` |
| **RulebookDomains.ChildDomainCount** | rollup | `Count(RulebookDomains via ParentDomainId)` |
| **RulebookDomains.ExpectedRulebookPath** | formula | `Concat(RelativePath, "effortless-rulebook/", Slug, "-rulebook.json")` |
| **RulebookDomains.OpenFindingCount** | rollup | `Sum(ConsistencyFindings.OpenFlag via Domain)` |
| **RulebookDomains.HasFlavorCard** | formula | `FlavorCardCount > 0` |
| **RulebookDomains.IsProgressionRoot** | formula | `And(ParentDomainId = "", ChildDomainCount > 0)` |
| **RulebookDomains.IsStandardLayout** | formula | `Or(Coalesce(RulebookPath, "") = ExpectedRulebookPath, Coalesce(RulebookPath, "") = Concat(RelativePath, "effortless-rulebook/effortless-rulebook.json"))` |
| **RulebookDomains.IsFullyConsistent** | formula | `OpenFindingCount = 0` |
| **RulebookDomains.CleanFlag** | formula | `If(OpenFindingCount = 0, 1, 0)` |
| **RulebookDomains.ConsistencyGrade** | formula | `If(OpenFindingCount = 0, "clean", If(OpenFindingCount <= 2, "minor", "major"))` |
| **RulebookDomains.NeedsFlavorCard** | formula | `And(Area <> "root", Not(IsIntentionalException), Not(HasFlavorCard))` |
| **RulebookDomains.NeedsFlavorFlag** | formula | `If(And(Area <> "root", Not(IsIntentionalException), Not(HasFlavorCard)), 1, 0)` |
| **RulebookDomains.LayoutFlag** | formula | `If(IsStandardLayout, 1, 0)` |
| **RulebookDomains.ConformanceScore** | formula | `If(IsFullyConsistent, 1, 0) + If(IsStandardLayout, 1, 0) + If(HasFlavorCard, 1, 0) + If(HasRulebook, 1, 0)` |
| **RulebookDomains.IsShowcaseReady** | formula | `And(IsFullyConsistent, IsStandardLayout, Not(IsToy))` |
| **RulebookDomains.ConformanceBand** | formula | `If(ConformanceScore = 4, "exemplary", If(ConformanceScore >= 2, "acceptable", "needs-work"))` |
| **RulebookDomains.ShowcaseFlag** | formula | `If(IsShowcaseReady, 1, 0)` |
| **RulebookDomains.SlotWitnessCount** | rollup | `Count(ProjectSlotWitnesses via Domain)` |
| **RulebookDomains.ConformanceRunCount** | rollup | `Count(ConformanceRuns via Domain)` |
| **RulebookDomains.PresentSlotCount** | rollup | `Sum(ProjectSlotWitnesses.PresentFlag via Domain)` |
| **RulebookDomains.ImplementationGapCount** | rollup | `Sum(ProjectSlotWitnesses.ImplementationGapFlag via Domain)` |
| **RulebookDomains.UniversalGapCount** | rollup | `Sum(ProjectSlotWitnesses.UniversalGapFlag via Domain)` |
| **RulebookDomains.SlotCoveragePercent** | formula | `If(SlotWitnessCount = 0, 0, Round(100 * PresentSlotCount / SlotWitnessCount, 0))` |
| **RulebookDomains.RequiredSlotCount** | rollup | `Sum(ProjectSlotWitnesses.RequiredHereFlag via Domain)` |
| **RulebookDomains.RequiredPresentCount** | rollup | `Sum(ProjectSlotWitnesses.RequiredPresentFlag via Domain)` |
| **RulebookDomains.RequiredGapCount** | rollup | `Sum(ProjectSlotWitnesses.GapFlag via Domain)` |
| **RulebookDomains.IsFullyImplemented** | formula | `And(ImplementationGapCount = 0, Not(IsIntentionalException))` |
| **RulebookDomains.FullyImplementedFlag** | formula | `If(And(ImplementationGapCount = 0, Not(IsIntentionalException)), 1, 0)` |
| **RulebookDomains.RequiredSlotCoveragePercent** | formula | `If(RequiredSlotCount = 0, 100, Round(100 * RequiredPresentCount / RequiredSlotCount, 0))` |
| **RulebookDomains.ExpectedArea** | formula | `If(Kind = "root", "root", If(IsToy, "toy-rulebooks", "rulebook-examples"))` |
| **RulebookDomains.IsMisfiled** | formula | `And(Not(IsIntentionalException), Area <> ExpectedArea)` |
| **RulebookDomains.ReadinessState** | formula | `If(IsIntentionalException, "intentional-exception", If(Kind = "root", If(IsFullyImplemented, "root-ready", "root-incomplete"), If(IsToy, "toy", If(IsFullyImplemented, "example-ready", "example-incomplete"))))` |
| **RulebookDomains.TestSuiteCount** | rollup | `Count(TestSuites via Domain)` |
| **RulebookDomains.RunnableSuiteCount** | rollup | `Sum(TestSuites.RunnableFlag via Domain)` |
| **RulebookDomains.GradableSuiteCount** | rollup | `Sum(TestSuites.GradableFlag via Domain)` |
| **RulebookDomains.CorpusAttemptCount** | rollup | `Count(CorpusDomainRuns via Domain)` |
| **RulebookDomains.LatestAttemptCount** | rollup | `Sum(CorpusDomainRuns.LatestAttemptFlag via Domain)` |
| **RulebookDomains.LatestGreenCount** | rollup | `Sum(CorpusDomainRuns.LatestGreenFlag via Domain)` |
| **RulebookDomains.LatestFullyGreenCount** | rollup | `Sum(CorpusDomainRuns.LatestFullyGreenFlag via Domain)` |
| **RulebookDomains.IsGreenInLatestCorpusRun** | formula | `LatestGreenCount > 0` |
| **RulebookDomains.CorpusTestState** | formula | `If(LatestAttemptCount = 0, "not-run", If(LatestFullyGreenCount > 0, "fully-green", If(LatestGreenCount > 0, "green", "red")))` |
| **ProjectLaunchProfiles.Name** | formula | `Concat(Domain, " launch")` |
| **ProjectLaunchProfiles.PrimaryServiceCount** | rollup | `Sum(ProjectLocalServices.IsPrimaryFlag via LaunchProfile)` |
| **ProjectLaunchProfiles.ServiceCount** | rollup | `Count(ProjectLocalServices via LaunchProfile)` |
| **ProjectLaunchProfiles.HasCompleteInstructions** | formula | `And(WorkingDirectory <> "", StartCommand <> "", ExperienceDescription <> "")` |
| **ProjectLaunchProfiles.HasPrimaryService** | formula | `PrimaryServiceCount = 1` |
| **ProjectLaunchProfiles.IsLaunchContractComplete** | formula | `And(HasCompleteInstructions, Or(Not(RequiresLocalUrl), HasPrimaryService))` |
| **ProjectLocalServices.Name** | formula | `Concat(LaunchProfile, " ", ServiceRole)` |
| **ProjectLocalServices.HasHealthUrl** | formula | `HealthUrl <> ""` |
| **ProjectLocalServices.IsHttpService** | formula | `Or(Left(LocalUrl, 7) = "http://", Left(LocalUrl, 8) = "https://")` |
| **ProjectLocalServices.IsComplete** | formula | `And(LocalUrl <> "", HealthUrl <> "")` |
| **LegacyRunnerCapabilities.Name** | formula | `Title` |
| **LegacyRunnerCapabilities.IsDecided** | formula | `And(Decision <> "", Destination <> "")` |
| **LegacyRunnerCapabilities.DecidedFlag** | formula | `If(And(Decision <> "", Destination <> ""), 1, 0)` |
| **LegacyRunnerCapabilities.IsKept** | formula | `Or(Decision = "promote", Decision = "separate")` |
| **LegacyRunnerCapabilities.IsResolved** | formula | `Status = "done"` |
| **LegacyRunnerCapabilities.ResolvedFlag** | formula | `If(Status = "done", 1, 0)` |
| **LegacyRunnerCapabilities.CapabilityState** | formula | `If(Not(IsDecided), "undecided", If(IsResolved, "resolved", "decided"))` |
| **LegacyRunnerCapabilities.CapabilityLabel** | formula | `Concat(Title, " [", Decision, "]")` |
| **ConformanceRuns.Name** | formula | `ConformanceRunId` |
| **ConformanceRuns.DomainName** | lookup | `Lookup(RulebookDomains.DomainName via Domain)` |
| **ConformanceRuns.TotalSubstrates** | rollup | `Count(ConformanceResults via Run)` |
| **ConformanceRuns.PassingSubstrateCount** | rollup | `Sum(ConformanceResults.IsPassingFlag via Run)` |
| **ConformanceRuns.FailingSubstrateCount** | formula | `TotalSubstrates - PassingSubstrateCount` |
| **ConformanceRuns.OverallScore** | rollup | `Average(ConformanceResults.Score via Run)` |
| **ConformanceRuns.OverallStatus** | formula | `If(TotalSubstrates = 0, "no-results", If(FailingSubstrateCount = 0, "all-passing", "has-failures"))` |
| **ConformanceResults.Name** | formula | `ConformanceResultId` |
| **ConformanceResults.IsPassing** | formula | `And(Status = "success", Score >= 100)` |
| **ConformanceResults.IsPassingFlag** | formula | `If(And(Status = "success", Score >= 100), 1, 0)` |
| **ConformanceResults.RunDomainName** | lookup | `Lookup(ConformanceRuns.DomainName via Run)` |
| **OutsideJudgements.Name** | formula | `OutsideJudgementId` |
| **OutsideJudgements.ValuesJudged** | formula | `ValuesAgreed + ValuesDisagreed` |
| **TestSuites.Name** | formula | `TestSuiteId` |
| **TestSuites.DomainName** | lookup | `Lookup(RulebookDomains.DomainName via Domain)` |
| **TestSuites.DomainKind** | lookup | `Lookup(RulebookDomains.Kind via Domain)` |
| **TestSuites.HasAnswerKeys** | formula | `AnswerKeyCount > 0` |
| **TestSuites.IsRunnable** | formula | `And(IsRegistered, Or(And(SuiteKind = "pytest", TestFileCount > 0), And(SuiteKind <> "pytest", HasEffortlessJson)))` |
| **TestSuites.RunnableFlag** | formula | `If(And(IsRegistered, Or(And(SuiteKind = "pytest", TestFileCount > 0), And(SuiteKind <> "pytest", HasEffortlessJson))), 1, 0)` |
| **TestSuites.IsGradable** | formula | `And(IsRegistered, Or(SuiteKind = "pytest", And(HasEffortlessJson, AnswerKeyCount > 0)))` |
| **TestSuites.GradableFlag** | formula | `If(And(IsRegistered, Or(SuiteKind = "pytest", And(HasEffortlessJson, AnswerKeyCount > 0))), 1, 0)` |
| **TestSuites.RegistrationState** | formula | `If(Not(IsRegistered), "unregistered", If(SuiteKind = "pytest", If(TestFileCount = 0, "no-test-files", "ready"), If(Not(HasEffortlessJson), "no-effortless-json", If(AnswerKeyCount = 0, "never-exercised", "ready"))))` |
| **TestSuites.CorpusDomainRunCount** | rollup | `Count(CorpusDomainRuns via Suite)` |
| **TestSuites.HasBeenExercised** | formula | `Or(AnswerKeyCount > 0, HasPostgresBootstrap)` |
| **CorpusRuns.Name** | formula | `CorpusRunId` |
| **CorpusRuns.DomainRunCount** | rollup | `Count(CorpusDomainRuns via CorpusRun)` |
| **CorpusRuns.GreenDomainCount** | rollup | `Sum(CorpusDomainRuns.GreenFlag via CorpusRun)` |
| **CorpusRuns.FullyGreenDomainCount** | rollup | `Sum(CorpusDomainRuns.FullyGreenFlag via CorpusRun)` |
| **CorpusRuns.BuildFailureCount** | rollup | `Sum(CorpusDomainRuns.BuildFailedFlag via CorpusRun)` |
| **CorpusRuns.DbFailureCount** | rollup | `Sum(CorpusDomainRuns.DbFailedFlag via CorpusRun)` |
| **CorpusRuns.ConformanceFailureCount** | rollup | `Sum(CorpusDomainRuns.ConformanceFailedFlag via CorpusRun)` |
| **CorpusRuns.TotalDurationSeconds** | rollup | `Sum(CorpusDomainRuns.DurationSeconds via CorpusRun)` |
| **CorpusRuns.RedDomainCount** | formula | `DomainRunCount - GreenDomainCount` |
| **CorpusRuns.GreenPercent** | formula | `If(DomainRunCount = 0, 0, Round(100 * GreenDomainCount / DomainRunCount, 1))` |
| **CorpusRuns.FullyGreenPercent** | formula | `If(DomainRunCount = 0, 0, Round(100 * FullyGreenDomainCount / DomainRunCount, 1))` |
| **CorpusRuns.IsComplete** | formula | `FinishedOn <> ""` |
| **CorpusRuns.IsCorpusGreen** | formula | `And(DomainRunCount > 0, RedDomainCount = 0)` |
| **CorpusRuns.OverallStatus** | formula | `If(FinishedOn = "", "running", If(DomainRunCount = 0, "no-targets", If(RedDomainCount = 0, "green", "red")))` |
| **CorpusDomainRuns.Name** | formula | `CorpusDomainRunId` |
| **CorpusDomainRuns.DomainName** | lookup | `Lookup(RulebookDomains.DomainName via Domain)` |
| **CorpusDomainRuns.DomainKind** | lookup | `Lookup(RulebookDomains.Kind via Domain)` |
| **CorpusDomainRuns.CorpusRunMode** | lookup | `Lookup(CorpusRuns.Mode via CorpusRun)` |
| **CorpusDomainRuns.CorpusRunIsLatest** | lookup | `Lookup(CorpusRuns.IsLatest via CorpusRun)` |
| **CorpusDomainRuns.IsGreen** | formula | `And(BuildStatus <> "fail", DbStatus <> "fail", ConformanceStatus <> "fail")` |
| **CorpusDomainRuns.GreenFlag** | formula | `If(And(BuildStatus <> "fail", DbStatus <> "fail", ConformanceStatus <> "fail"), 1, 0)` |
| **CorpusDomainRuns.IsFullyGreen** | formula | `And(BuildStatus <> "fail", DbStatus <> "fail", ConformanceStatus = "pass")` |
| **CorpusDomainRuns.FullyGreenFlag** | formula | `If(And(BuildStatus <> "fail", DbStatus <> "fail", ConformanceStatus = "pass"), 1, 0)` |
| **CorpusDomainRuns.BuildFailedFlag** | formula | `If(BuildStatus = "fail", 1, 0)` |
| **CorpusDomainRuns.DbFailedFlag** | formula | `If(DbStatus = "fail", 1, 0)` |
| **CorpusDomainRuns.ConformanceFailedFlag** | formula | `If(ConformanceStatus = "fail", 1, 0)` |
| **CorpusDomainRuns.FailingPhase** | formula | `If(BuildStatus = "fail", "build", If(DbStatus = "fail", "db", If(ConformanceStatus = "fail", "conformance", "")))` |
| **CorpusDomainRuns.LatestGreenFlag** | formula | `If(And(CorpusRunIsLatest, BuildStatus <> "fail", DbStatus <> "fail", ConformanceStatus <> "fail"), 1, 0)` |
| **CorpusDomainRuns.LatestFullyGreenFlag** | formula | `If(And(CorpusRunIsLatest, BuildStatus <> "fail", DbStatus <> "fail", ConformanceStatus = "pass"), 1, 0)` |
| **CorpusDomainRuns.LatestAttemptFlag** | formula | `If(CorpusRunIsLatest, 1, 0)` |
| **RulebookFlavors.Name** | formula | `DisplayName` |
| **RulebookFlavors.DerivedFieldCount** | formula | `CalculatedCount + AggregationCount + LookupCount` |
| **RulebookFlavors.HasDomain** | formula | `Domain <> ""` |
| **RulebookFlavors.TagCount** | rollup | `Count(FlavorTags via Flavor)` |
| **RulebookFlavors.AnswerKeyTargetCount** | formula | `If(GoodAnswerKeyFor = "", 0, Len(GoodAnswerKeyFor) - Len(Replace(GoodAnswerKeyFor, ",", "")) + 1)` |
| **RulebookFlavors.DomainArea** | lookup | `Lookup(RulebookDomains.Area via Domain)` |
| **RulebookFlavors.DerivedRatio** | formula | `If(EntityCount = 0, 0, Round(DerivedFieldCount / EntityCount, 2))` |
| **RulebookFlavors.IsTagged** | formula | `TagCount > 0` |
| **RulebookFlavors.IsToyFlavor** | formula | `DomainArea = "toy-rulebooks"` |
| **RulebookFlavors.DomainFindingCount** | lookup | `Lookup(RulebookDomains.FindingCount via Domain)` |
| **RulebookFlavors.DomainOpenFindingCount** | lookup | `Lookup(RulebookDomains.OpenFindingCount via Domain)` |
| **RulebookFlavors.IsDenseDerivation** | formula | `DerivedRatio >= 1` |
| **RulebookFlavors.IsCatalogComplete** | formula | `And(HasDomain, IsTagged)` |
| **RulebookFlavors.DomainIsConsistent** | lookup | `Lookup(RulebookDomains.IsFullyConsistent via Domain)` |
| **RulebookFlavors.DomainIsStandardLayout** | lookup | `Lookup(RulebookDomains.IsStandardLayout via Domain)` |
| **RulebookFlavors.IsShowcaseCard** | formula | `And(IsCatalogComplete, Coalesce(DomainOpenFindingCount, 1) = 0)` |
| **RulebookFlavors.IsCatalogReady** | formula | `And(IsShowcaseCard, Coalesce(DomainIsConsistent, False()))` |
| **RulebookFlavors.DomainConformanceScore** | lookup | `Lookup(RulebookDomains.ConformanceScore via Domain)` |
| **FieldTypeTaxonomy.Name** | formula | `TypeName` |
| **FieldTypeTaxonomy.IsStored** | formula | `StorageMode = "stored"` |
| **FieldTypeTaxonomy.IsFullyExpressiveTier** | formula | `ExpressiveTier = "full"` |
| **FieldTypeTaxonomy.IsStoredAndEditable** | formula | `And(IsStored, Not(ReadOnlyInUi))` |
| **FieldTypeTaxonomy.TierLabel** | formula | `If(IsStoredAndEditable, "input", If(IsFullyExpressiveTier, "derived-full", "derived-partial"))` |
| **FieldTypeTaxonomy.IsInputTier** | formula | `TierLabel = "input"` |
| **FieldTypeTaxonomy.UiHint** | formula | `If(IsInputTier, "editable", "read-only")` |
| **FormulaDialects.IsActive** | formula | `Status = "active"` |
| **FormulaDialects.PrimarySubstrateCount** | formula | `If(PrimarySubstrates = "", 0, Len(PrimarySubstrates) - Len(Replace(PrimarySubstrates, ",", "")) + 1)` |
| **FormulaDialects.IsActiveMultiSubstrate** | formula | `And(IsActive, PrimarySubstrateCount > 1)` |
| **FormulaDialects.DialectRole** | formula | `If(IsActiveMultiSubstrate, "primary", If(IsActive, "niche", "retired"))` |
| **FormulaDialects.IsPrimaryDialect** | formula | `DialectRole = "primary"` |
| **FormulaDialects.DialectLabel** | formula | `If(IsPrimaryDialect, Concat(Name, " (primary)"), Name)` |
| **DemoNarratives.Name** | formula | `Concat(NarrativeName, " / ", StepName)` |
| **DemoNarratives.IsDeprecated** | formula | `Status = "deprecated"` |
| **DemoNarratives.IsSuperseded** | formula | `SupersededBy <> ""` |
| **DemoNarratives.DomainName** | lookup | `Lookup(RulebookDomains.DomainName via RelatedDomainId)` |
| **DemoNarratives.IsRetired** | formula | `Or(IsDeprecated, IsSuperseded)` |
| **DemoNarratives.DomainIsToy** | lookup | `Lookup(RulebookDomains.IsToy via RelatedDomainId)` |
| **DemoNarratives.IsRetiredToyStory** | formula | `And(IsRetired, Coalesce(DomainIsToy, False()))` |
| **DemoNarratives.IsLiveStory** | formula | `And(Not(IsRetired), RelatedDomainId <> "")` |
| **DemoNarratives.StoryState** | formula | `If(IsLiveStory, "live", If(IsRetiredToyStory, "retired-toy", "retired"))` |
| **DemoNarratives.IsCurrentStory** | formula | `StoryState = "live"` |
| **Glossary.Name** | formula | `Term` |
| **Glossary.AliasCount** | formula | `If(Aliases = "", 0, Len(Aliases) - Len(Replace(Aliases, ",", "")) + 1)` |
| **Glossary.HasImplementation** | formula | `ImplementedAs <> ""` |
| **Glossary.ImplementationKind** | formula | `If(Len(Coalesce(ImplementedAs, "")) = Len(Replace(Coalesce(ImplementedAs, ""), ":", "")), "", Left(ImplementedAs, Find(":", ImplementedAs) - 1))` |
| **Glossary.IsFileBacked** | formula | `ImplementationKind = "file"` |
| **Glossary.IsRichTerm** | formula | `And(AliasCount > 0, HasImplementation)` |
| **Glossary.TermQuality** | formula | `If(IsRichTerm, If(IsFileBacked, "anchored", "rich"), If(HasImplementation, "implemented", "definition-only"))` |
| **Glossary.IsAnchored** | formula | `TermQuality = "anchored"` |
| **Glossary.GlossaryTier** | formula | `If(IsAnchored, "tier-1", If(TermQuality = "rich", "tier-2", "tier-3"))` |
| **RulebookTags.Name** | formula | `Label` |
| **RulebookTags.UsageCount** | rollup | `Count(FlavorTags via Tag)` |
| **RulebookTags.IsSourceTag** | formula | `Category = "source"` |
| **RulebookTags.IsUnused** | formula | `UsageCount = 0` |
| **RulebookTags.UnusedFlag** | formula | `If(UsageCount = 0, 1, 0)` |
| **RulebookTags.TagHealth** | formula | `If(IsUnused, "unused", If(UsageCount >= 5, "common", "rare"))` |
| **RulebookTags.IsRetirementCandidate** | formula | `TagHealth = "unused"` |
| **RulebookTags.TagAction** | formula | `If(IsRetirementCandidate, "retire", "keep")` |
| **FlavorTags.Name** | formula | `Concat(Flavor, ":", Tag)` |
| **FlavorTags.TagLabel** | lookup | `Lookup(RulebookTags.Label via Tag)` |
| **FlavorTags.TagCategory** | lookup | `Lookup(RulebookTags.Category via Tag)` |
| **FlavorTags.FlavorDisplayName** | lookup | `Lookup(RulebookFlavors.DisplayName via Flavor)` |
| **FlavorTags.IsSourceTagging** | formula | `TagCategory = "source"` |
| **FlavorTags.FlavorTagCount** | lookup | `Lookup(RulebookFlavors.TagCount via Flavor)` |
| **FlavorTags.IsSoleTag** | formula | `Coalesce(FlavorTagCount, 0) = 1` |
| **FlavorTags.TagShare** | formula | `If(Coalesce(FlavorTagCount, 0) = 0, 0, Round(100 / FlavorTagCount, 0))` |
| **FlavorTags.IsDefiningTag** | formula | `And(IsSoleTag, IsSourceTagging)` |
| **FlavorTags.TagWeight** | formula | `If(IsDefiningTag, 2, 1)` |
| **ClaudeSkills.SlashCommand** | formula | `Concat("/", Name)` |
| **ClaudeSkills.LocalMirrorPath** | formula | `Concat("docs/skills/", Name, "/SKILL.md")` |
| **ClaudeSkills.IsDeprecated** | formula | `Status = "deprecated"` |
| **ClaudeSkills.DeprecatedFlag** | formula | `If(Status = "deprecated", 1, 0)` |
| **ClaudeSkills.OutboundRouteCount** | rollup | `Count(SkillRoutes via FromSkill)` |
| **ClaudeSkills.InboundRouteCount** | rollup | `Count(SkillRoutes via ToSkill)` |
| **ClaudeSkills.IsCustomerFacing** | formula | `Audience = "customer"` |
| **ClaudeSkills.IsIsolated** | formula | `And(OutboundRouteCount = 0, InboundRouteCount = 0)` |
| **ClaudeSkills.IsolatedFlag** | formula | `If(And(OutboundRouteCount = 0, InboundRouteCount = 0), 1, 0)` |
| **ClaudeSkills.IsHub** | formula | `OutboundRouteCount >= 5` |
| **ClaudeSkills.RouteDegree** | formula | `OutboundRouteCount + InboundRouteCount` |
| **ClaudeSkills.SkillRole** | formula | `If(IsIsolated, "isolated", If(IsHub, "hub", If(InboundRouteCount > 0, "leaf", "source")))` |
| **ClaudeSkills.IsLiveHub** | formula | `And(IsHub, Not(IsDeprecated))` |
| **ClaudeSkills.IsDeprecatedButRouted** | formula | `And(IsDeprecated, RouteDegree > 0)` |
| **ClaudeSkills.CatalogState** | formula | `If(IsDeprecatedButRouted, "deprecated-routed", If(IsLiveHub, "hub", SkillRole))` |
| **ClaudeSkills.HealthyFlag** | formula | `If(Or(IsDeprecatedButRouted, IsIsolated), 0, 1)` |
| **ClaudeSkills.NeedsCatalogAction** | formula | `HealthyFlag = 0` |
| **ClaudeSkills.CatalogLabel** | formula | `Concat(Name, " [", CatalogState, "]")` |
| **BuildPhases.Name** | formula | `Title` |
| **BuildPhases.StoryCount** | rollup | `Count(UserStories via BuildPhase)` |
| **BuildPhases.PackageCount** | rollup | `Count(ERBPackages via PrimaryPhase)` |
| **BuildPhases.IsPriced** | formula | `Coalesce(QuotedPrice, 0) > 0` |
| **BuildPhases.PricedFlag** | formula | `If(Coalesce(QuotedPrice, 0) > 0, 1, 0)` |
| **BuildPhases.IsFixedPrice** | formula | `PhaseKind = "fixed-price"` |
| **BuildPhases.DoneStoryCount** | rollup | `Sum(UserStories.DoneFlag via BuildPhase)` |
| **BuildPhases.EffortWeightSum** | rollup | `Sum(UserStories.EffortWeight via BuildPhase)` |
| **BuildPhases.HasStories** | formula | `StoryCount > 0` |
| **BuildPhases.DonePercent** | formula | `If(StoryCount = 0, 0, Round(100 * DoneStoryCount / StoryCount, 0))` |
| **BuildPhases.WeightedDoneSum** | rollup | `Sum(UserStories.WeightedDone via BuildPhase)` |
| **BuildPhases.IsPricedWithStories** | formula | `And(IsPriced, HasStories)` |
| **BuildPhases.WeightedDonePercent** | formula | `If(EffortWeightSum = 0, 0, Round(100 * WeightedDoneSum / EffortWeightSum, 0))` |
| **BuildPhases.AvgStoryProgress** | rollup | `Average(UserStories.DerivedProgressPercent via BuildPhase)` |
| **BuildPhases.IsContractSafe** | formula | `Or(Not(IsPriced), IsPricedWithStories)` |
| **BuildPhases.PhaseState** | formula | `If(WeightedDonePercent = 100, "complete", If(WeightedDonePercent > 0, "in-progress", If(IsCurrentBid, "bid", "planned")))` |
| **BuildPhases.IsReportSafe** | formula | `And(IsContractSafe, HasStories)` |
| **EffortClasses.Name** | formula | `Title` |
| **EffortClasses.StoryCount** | rollup | `Count(UserStories via EffortClass)` |
| **EffortClasses.WeightedStoryLoad** | formula | `StoryCount * ComplexityWeight` |
| **EffortClasses.IsHeavyLoad** | formula | `WeightedStoryLoad >= 20` |
| **EffortClasses.LoadBand** | formula | `If(IsHeavyLoad, "heavy", "light")` |
| **EffortClasses.ClassLabel** | formula | `Concat(Title, " (", LoadBand, ")")` |
| **DeliveryDisciplines.Name** | formula | `Title` |
| **DeliveryDisciplines.VisibleShare** | formula | `If(ClientVisible, SharePercent, 0)` |
| **DeliveryDisciplines.IsMajorDiscipline** | formula | `SharePercent >= 20` |
| **DeliveryDisciplines.IsVisibleMajor** | formula | `And(ClientVisible, IsMajorDiscipline)` |
| **DeliveryDisciplines.DisciplineTier** | formula | `If(IsVisibleMajor, "major", If(ClientVisible, "minor", "internal"))` |
| **DeliveryDisciplines.IsClientHeadline** | formula | `DisciplineTier = "major"` |
| **DeliveryDisciplines.DisciplineLabel** | formula | `If(IsClientHeadline, Concat(Title, " *"), Title)` |
| **ERBPackages.Name** | formula | `Title` |
| **ERBPackages.CategoryCount** | rollup | `Count(ERBFeatureCategories via ERBPackage)` |
| **ERBPackages.FeatureCount** | rollup | `Count(ERBFeatures via ERBPackage)` |
| **ERBPackages.PhaseTitle** | lookup | `Lookup(BuildPhases.Title via PrimaryPhase)` |
| **ERBPackages.PhaseNumber** | lookup | `Lookup(BuildPhases.PhaseNumber via PrimaryPhase)` |
| **ERBPackages.StoryCount** | rollup | `Sum(ERBFeatures.StoryCount via ERBPackage)` |
| **ERBPackages.PhaseIsPriced** | lookup | `Lookup(BuildPhases.IsPriced via PrimaryPhase)` |
| **ERBPackages.DoneStoryCount** | rollup | `Sum(ERBFeatures.DoneStoryCount via ERBPackage)` |
| **ERBPackages.IsPricedPackage** | formula | `And(Coalesce(PhaseIsPriced, False()), StoryCount > 0)` |
| **ERBPackages.DonePercent** | formula | `If(StoryCount = 0, 0, Round(100 * DoneStoryCount / StoryCount, 0))` |
| **ERBPackages.AvgFeatureDonePercent** | rollup | `Average(ERBFeatures.DonePercent via ERBPackage)` |
| **ERBPackages.IsComplete** | formula | `DonePercent = 100` |
| **ERBPackages.PackageState** | formula | `If(DonePercent = 100, "complete", If(Coalesce(AvgFeatureDonePercent, 0) > 0, "in-progress", "planned"))` |
| **ERBFeatureCategories.Name** | formula | `Title` |
| **ERBFeatureCategories.FeatureCount** | rollup | `Count(ERBFeatures via Category)` |
| **ERBFeatureCategories.StoryCount** | rollup | `Count(UserStories via Epic)` |
| **ERBFeatureCategories.PackageTitle** | lookup | `Lookup(ERBPackages.Title via ERBPackage)` |
| **ERBFeatureCategories.HasStories** | formula | `StoryCount > 0` |
| **ERBFeatureCategories.PackageFeatureCount** | lookup | `Lookup(ERBPackages.FeatureCount via ERBPackage)` |
| **ERBFeatureCategories.FeatureDoneStoryCount** | rollup | `Sum(ERBFeatures.DoneStoryCount via Category)` |
| **ERBFeatureCategories.ShareOfPackageFeatures** | formula | `If(PackageFeatureCount = 0, 0, Round(100 * FeatureCount / PackageFeatureCount, 0))` |
| **ERBFeatureCategories.DonePercent** | formula | `If(StoryCount = 0, 0, Round(100 * FeatureDoneStoryCount / StoryCount, 0))` |
| **ERBFeatureCategories.AvgStoryProgress** | rollup | `Average(UserStories.DerivedProgressPercent via Epic)` |
| **ERBFeatureCategories.EpicState** | formula | `If(DonePercent = 100, "complete", If(Coalesce(AvgStoryProgress, 0) > 0, "in-progress", "planned"))` |
| **ERBFeatures.Name** | formula | `Title` |
| **ERBFeatures.StoryCount** | rollup | `Count(UserStories via Feature)` |
| **ERBFeatures.CategoryTitle** | lookup | `Lookup(ERBFeatureCategories.Title via Category)` |
| **ERBFeatures.PackageTitle** | lookup | `Lookup(ERBPackages.Title via ERBPackage)` |
| **ERBFeatures.DoneStoryCount** | rollup | `Sum(UserStories.DoneFlag via Feature)` |
| **ERBFeatures.HasStories** | formula | `StoryCount > 0` |
| **ERBFeatures.CategoryStoryCount** | lookup | `Lookup(ERBFeatureCategories.StoryCount via Category)` |
| **ERBFeatures.DonePercent** | formula | `If(StoryCount = 0, 0, Round(100 * DoneStoryCount / StoryCount, 0))` |
| **ERBFeatures.ShareOfEpicStories** | formula | `If(CategoryStoryCount = 0, 0, Round(100 * StoryCount / CategoryStoryCount, 0))` |
| **ERBFeatures.AvgStoryProgress** | rollup | `Average(UserStories.DerivedProgressPercent via Feature)` |
| **ERBFeatures.IsComplete** | formula | `DonePercent = 100` |
| **ERBFeatures.FeatureState** | formula | `If(IsComplete, "complete", If(Coalesce(AvgStoryProgress, 0) > 0, "in-progress", "planned"))` |
| **UserStories.Name** | formula | `ReqId` |
| **UserStories.CriterionCount** | rollup | `Count(AcceptanceCriteria via UserStory)` |
| **UserStories.IsDone** | formula | `Status = "done"` |
| **UserStories.DoneFlag** | formula | `If(Status = "done", 1, 0)` |
| **UserStories.EffortWeight** | lookup | `Lookup(EffortClasses.ComplexityWeight via EffortClass)` |
| **UserStories.PhaseNumber** | lookup | `Lookup(BuildPhases.PhaseNumber via BuildPhase)` |
| **UserStories.FeatureTitle** | lookup | `Lookup(ERBFeatures.Title via Feature)` |
| **UserStories.MetCriterionCount** | rollup | `Sum(AcceptanceCriteria.MetFlag via UserStory)` |
| **UserStories.HasCriteria** | formula | `CriterionCount > 0` |
| **UserStories.WeightedDone** | formula | `DoneFlag * EffortWeight` |
| **UserStories.DerivedProgressPercent** | formula | `If(HasCriteria, Round(100 * MetCriterionCount / CriterionCount, 0), DevProgressPercent)` |
| **UserStories.IsAcceptanceComplete** | formula | `And(HasCriteria, MetCriterionCount = CriterionCount)` |
| **UserStories.HasStatusDrift** | formula | `And(IsDone, MetCriterionCount <> CriterionCount)` |
| **UserStories.WeightedProgress** | formula | `DerivedProgressPercent * Coalesce(EffortWeight, 0)` |
| **UserStories.ProgressState** | formula | `If(HasStatusDrift, "drift", If(IsAcceptanceComplete, "accepted", If(DerivedProgressPercent > 0, "in-flight", "not-started")))` |
| **UserStories.PriorityBand** | formula | `If(ProgressState = "drift", "fix-first", If(ProgressState = "in-flight", "continue", "queue"))` |
| **UserStories.ReportLabel** | formula | `Concat(ReqId, " ", ProgressState)` |
| **AcceptanceCriteria.Name** | formula | `AcceptanceCriterionId` |
| **AcceptanceCriteria.MetFlag** | formula | `If(IsMet, 1, 0)` |
| **AcceptanceCriteria.StoryReqId** | lookup | `Lookup(UserStories.ReqId via UserStory)` |
| **AcceptanceCriteria.StoryStatus** | lookup | `Lookup(UserStories.Status via UserStory)` |
| **AcceptanceCriteria.StoryIsDone** | lookup | `Lookup(UserStories.IsDone via UserStory)` |
| **AcceptanceCriteria.StoryCriterionCount** | lookup | `Lookup(UserStories.CriterionCount via UserStory)` |
| **AcceptanceCriteria.IsInconsistentWithStory** | formula | `And(Coalesce(StoryIsDone, False()), Not(IsMet))` |
| **AcceptanceCriteria.ShareOfStory** | formula | `If(Coalesce(StoryCriterionCount, 0) = 0, 0, Round(100 / StoryCriterionCount, 0))` |
| **AcceptanceCriteria.StoryDerivedProgress** | lookup | `Lookup(UserStories.DerivedProgressPercent via UserStory)` |
| **AcceptanceCriteria.CriterionState** | formula | `If(IsInconsistentWithStory, "contradicts-story", If(IsMet, "met", "pending"))` |
| **AcceptanceCriteria.NeedsReview** | formula | `CriterionState = "contradicts-story"` |
| **AcceptanceCriteria.StoryIsAheadOfCriterion** | formula | `And(Not(IsMet), Coalesce(StoryDerivedProgress, 0) >= 50)` |
| **ConsistencyRules.Name** | formula | `RuleCode` |
| **ConsistencyRules.FindingCount** | rollup | `Count(ConsistencyFindings via Rule)` |
| **ConsistencyRules.IsCritical** | formula | `Severity = "critical"` |
| **ConsistencyRules.IsRepoScope** | formula | `Scope <> "demo"` |
| **ConsistencyRules.OpenFindingCount** | rollup | `Sum(ConsistencyFindings.OpenFlag via Rule)` |
| **ConsistencyRules.HasFindings** | formula | `FindingCount > 0` |
| **ConsistencyRules.IsSatisfied** | formula | `OpenFindingCount = 0` |
| **ConsistencyRules.SatisfiedFlag** | formula | `If(OpenFindingCount = 0, 1, 0)` |
| **ConsistencyRules.AcceptedOrFixedCount** | formula | `FindingCount - OpenFindingCount` |
| **ConsistencyRules.OpenCriticalFlag** | formula | `If(And(IsCritical, OpenFindingCount > 0), 1, 0)` |
| **ConsistencyRules.RuleState** | formula | `If(IsSatisfied, "satisfied", If(OpenCriticalFlag = 1, "critical-open", "open"))` |
| **ConsistencyRules.ResolutionPercent** | formula | `If(FindingCount = 0, 100, Round(100 * AcceptedOrFixedCount / FindingCount, 0))` |
| **ConsistencyRules.RuleLabel** | formula | `Concat(RuleCode, " [", RuleState, "]")` |
| **ConsistencyRules.IsSweepPriority** | formula | `And(RuleState <> "satisfied", ResolutionPercent < 50)` |
| **ConsistencyFindings.Name** | formula | `Concat(Coalesce(Domain, "repo"), " x ", Rule)` |
| **ConsistencyFindings.IsOpen** | formula | `Status = "open"` |
| **ConsistencyFindings.OpenFlag** | formula | `If(Status = "open", 1, 0)` |
| **ConsistencyFindings.IsRepoScope** | formula | `Domain = ""` |
| **ConsistencyFindings.RuleSeverity** | lookup | `Lookup(ConsistencyRules.Severity via Rule)` |
| **ConsistencyFindings.RuleIsScannerDerived** | lookup | `Lookup(ConsistencyRules.IsScannerDerived via Rule)` |
| **ConsistencyFindings.RuleCode** | lookup | `Lookup(ConsistencyRules.RuleCode via Rule)` |
| **ConsistencyFindings.DomainName** | lookup | `Lookup(RulebookDomains.DomainName via Domain)` |
| **ConsistencyFindings.IsOpenCritical** | formula | `And(IsOpen, RuleSeverity = "critical")` |
| **ConsistencyFindings.IsHandClosable** | formula | `And(IsOpen, Not(RuleIsScannerDerived))` |
| **ConsistencyFindings.DomainFindingCount** | lookup | `Lookup(RulebookDomains.FindingCount via Domain)` |
| **ConsistencyFindings.RuleFindingCount** | lookup | `Lookup(ConsistencyRules.FindingCount via Rule)` |
| **ConsistencyFindings.DomainOpenFindingCount** | lookup | `Lookup(RulebookDomains.OpenFindingCount via Domain)` |
| **ConsistencyFindings.RuleOpenFindingCount** | lookup | `Lookup(ConsistencyRules.OpenFindingCount via Rule)` |
| **ConsistencyFindings.IsSoleFindingOnDomain** | formula | `Coalesce(DomainFindingCount, 0) = 1` |
| **ConsistencyFindings.IsSoleBlocker** | formula | `And(IsOpen, Coalesce(DomainOpenFindingCount, 0) = 1)` |
| **ConsistencyFindings.RuleIsSatisfied** | lookup | `Lookup(ConsistencyRules.IsSatisfied via Rule)` |
| **ConsistencyFindings.DomainGrade** | lookup | `Lookup(RulebookDomains.ConsistencyGrade via Domain)` |
| **ConsistencyFindings.Priority** | formula | `If(IsOpenCritical, "P1", If(IsSoleBlocker, "P2", If(IsOpen, "P3", "closed")))` |
| **ConsistencyFindings.IsLastMile** | formula | `And(IsSoleBlocker, Coalesce(DomainGrade, "") = "minor")` |
| **MobileNavTabs.Name** | formula | `Label` |
| **MobileNavTabs.RouteCount** | rollup | `Count(MobileRoutes via Tab)` |
| **MobileNavTabs.UnbuiltRouteCount** | rollup | `Sum(MobileRoutes.UnbuiltFlag via Tab)` |
| **MobileNavTabs.HasRoutes** | formula | `RouteCount > 0` |
| **MobileNavTabs.BuildCoveragePercent** | formula | `If(RouteCount = 0, 0, Round(100 * RouteCount - UnbuiltRouteCount / RouteCount, 0))` |
| **MobileNavTabs.IsPlanOnly** | formula | `And(HasRoutes, UnbuiltRouteCount = RouteCount)` |
| **MobileNavTabs.IsShippable** | formula | `BuildCoveragePercent = 100` |
| **MobileNavTabs.ShippableFlag** | formula | `If(BuildCoveragePercent = 100, 1, 0)` |
| **MobileNavTabs.TabState** | formula | `If(IsShippable, "shippable", If(IsPlanOnly, "plan-only", "partial"))` |
| **MobileRoutes.Name** | formula | `Path` |
| **MobileRoutes.Depth** | formula | `If(Path = "/", 0, Len(Path) - Len(Replace(Path, "/", "")))` |
| **MobileRoutes.IsDetail** | formula | `Len(Path) <> Len(Replace(Path, ":", ""))` |
| **MobileRoutes.HasScreen** | formula | `Screen <> ""` |
| **MobileRoutes.UnbuiltFlag** | formula | `If(Screen = "", 1, 0)` |
| **MobileRoutes.ChildRouteCount** | rollup | `Count(MobileRoutes via ParentRoute)` |
| **MobileRoutes.TabLabel** | lookup | `Lookup(MobileNavTabs.Label via Tab)` |
| **MobileRoutes.EntityCount** | formula | `If(ReadsEntities = "", 0, Len(ReadsEntities) - Len(Replace(ReadsEntities, ",", "")) + 1)` |
| **MobileRoutes.ParentDepth** | lookup | `Lookup(MobileRoutes.Depth via ParentRoute)` |
| **MobileRoutes.IsLeafRoute** | formula | `ChildRouteCount = 0` |
| **MobileRoutes.TabRouteCount** | lookup | `Lookup(MobileNavTabs.RouteCount via Tab)` |
| **MobileRoutes.IsDepthConsistent** | formula | `If(ParentRoute = "", Depth <= 1, Depth = ParentDepth + 1)` |
| **MobileRoutes.TabUnbuiltCount** | lookup | `Lookup(MobileNavTabs.UnbuiltRouteCount via Tab)` |
| **MobileRoutes.ShareOfTab** | formula | `If(Coalesce(TabRouteCount, 0) = 0, 0, Round(100 / TabRouteCount, 0))` |
| **MobileRoutes.TabCoveragePercent** | lookup | `Lookup(MobileNavTabs.BuildCoveragePercent via Tab)` |
| **MobileRoutes.RouteState** | formula | `If(Not(IsDepthConsistent), "misparented", If(HasScreen, "built", "planned"))` |
| **MobileRoutes.IsOnShippableTab** | formula | `Coalesce(TabCoveragePercent, 0) = 100` |
| **MobileRoutes.RouteLabel** | formula | `Concat(Path, " [", RouteState, "]")` |
| **SkillRoutes.Name** | formula | `Concat(FromSkill, " -> ", ToSkill)` |
| **SkillRoutes.FromStatus** | lookup | `Lookup(ClaudeSkills.Status via FromSkill)` |
| **SkillRoutes.ToStatus** | lookup | `Lookup(ClaudeSkills.Status via ToSkill)` |
| **SkillRoutes.IsOrchestratorRoute** | formula | `FromSkill = "effortless-orchestrator"` |
| **SkillRoutes.IsDeprecatedTarget** | formula | `ToStatus = "deprecated"` |
| **SkillRoutes.ToInboundCount** | lookup | `Lookup(ClaudeSkills.InboundRouteCount via ToSkill)` |
| **SkillRoutes.FromOutboundCount** | lookup | `Lookup(ClaudeSkills.OutboundRouteCount via FromSkill)` |
| **SkillRoutes.IsHubEdge** | formula | `Coalesce(FromOutboundCount, 0) >= 5` |
| **SkillRoutes.IsIntoLeaf** | formula | `Coalesce(ToInboundCount, 0) = 1` |
| **SkillRoutes.IsStale** | formula | `Or(IsDeprecatedTarget, FromStatus = "deprecated")` |
| **SkillRoutes.EdgeClass** | formula | `If(IsStale, "stale", If(IsHubEdge, If(IsIntoLeaf, "hub-to-leaf", "hub-fanout"), "peer"))` |
| **SkillRoutes.RouteLabel** | formula | `Concat(FromSkill, " -> ", ToSkill, " [", EdgeClass, "]")` |
| **ProjectLayoutSlots.Name** | formula | `Title` |
| **ProjectLayoutSlots.WitnessCount** | rollup | `Count(ProjectSlotWitnesses via Slot)` |
| **ProjectLayoutSlots.PresentCount** | rollup | `Sum(ProjectSlotWitnesses.PresentFlag via Slot)` |
| **ProjectLayoutSlots.ImplementationGapCount** | rollup | `Sum(ProjectSlotWitnesses.ImplementationGapFlag via Slot)` |
| **ProjectLayoutSlots.CoveragePercent** | formula | `If(WitnessCount = 0, 0, Round(100 * PresentCount / WitnessCount, 0))` |
| **ProjectLayoutSlots.IsUniversallyFilled** | formula | `CoveragePercent = 100` |
| **ProjectLayoutSlots.SlotHealth** | formula | `If(ImplementationGapCount = 0, "clean", If(ImplementationGapCount <= 3, "few-gaps", "widespread"))` |
| **ProjectLayoutSlots.SlotLabel** | formula | `Concat(Title, " [", SlotHealth, "]")` |
| **ProjectSlotWitnesses.Name** | formula | `ProjectSlotWitnessId` |
| **ProjectSlotWitnesses.PresentFlag** | formula | `If(IsPresent, 1, 0)` |
| **ProjectSlotWitnesses.SlotRequiredForRoot** | lookup | `Lookup(ProjectLayoutSlots.RequiredForRoot via Slot)` |
| **ProjectSlotWitnesses.SlotRequiredForExample** | lookup | `Lookup(ProjectLayoutSlots.RequiredForExample via Slot)` |
| **ProjectSlotWitnesses.SlotRequiredForToy** | lookup | `Lookup(ProjectLayoutSlots.RequiredForToy via Slot)` |
| **ProjectSlotWitnesses.DomainArea** | lookup | `Lookup(RulebookDomains.Area via Domain)` |
| **ProjectSlotWitnesses.DomainKind** | lookup | `Lookup(RulebookDomains.Kind via Domain)` |
| **ProjectSlotWitnesses.DomainIsException** | lookup | `Lookup(RulebookDomains.IsIntentionalException via Domain)` |
| **ProjectSlotWitnesses.IsRequiredHere** | formula | `And(Not(Coalesce(DomainIsException, False())), Or(And(DomainKind = "root", Coalesce(SlotRequiredForRoot, False())), And(DomainKind = "example", Coalesce(SlotRequiredForExample, False())), And(DomainKind = "toy", Coalesce(SlotRequiredForToy, False()))))` |
| **ProjectSlotWitnesses.ImplementationGapFlag** | formula | `If(And(Not(IsPresent), Not(Coalesce(DomainIsException, False())), Or(And(DomainKind = "root", Coalesce(SlotRequiredForRoot, False())), And(DomainKind <> "root", Coalesce(SlotRequiredForExample, False())))), 1, 0)` |
| **ProjectSlotWitnesses.UniversalGapFlag** | formula | `If(And(Not(IsPresent), Not(Coalesce(DomainIsException, False())), Coalesce(SlotRequiredForToy, False())), 1, 0)` |
| **ProjectSlotWitnesses.IsGap** | formula | `And(Not(IsPresent), IsRequiredHere)` |
| **ProjectSlotWitnesses.GapFlag** | formula | `If(And(Not(IsPresent), IsRequiredHere), 1, 0)` |
| **ProjectSlotWitnesses.RequiredHereFlag** | formula | `If(IsRequiredHere, 1, 0)` |
| **ProjectSlotWitnesses.RequiredPresentFlag** | formula | `If(And(IsPresent, IsRequiredHere), 1, 0)` |
| **ProjectSlotWitnesses.WitnessState** | formula | `If(IsGap, "gap", If(IsPresent, "filled", "optional-empty"))` |
| **ProjectSlotWitnesses.IsBlockingGap** | formula | `WitnessState = "gap"` |
| **CMCCSummary.DescriptionLength** | formula | `Len(Description)` |
| **CMCCSummary.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **CMCCSummary.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **CMCCSummary.IsReady** | formula | `NarrativeState = "ready"` |
| **CMCCSummary.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **ProjectGoal.DescriptionLength** | formula | `Len(Description)` |
| **ProjectGoal.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **ProjectGoal.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **ProjectGoal.IsReady** | formula | `NarrativeState = "ready"` |
| **ProjectGoal.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **ArchitecturalHighlight.DescriptionLength** | formula | `Len(Description)` |
| **ArchitecturalHighlight.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **ArchitecturalHighlight.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **ArchitecturalHighlight.IsReady** | formula | `NarrativeState = "ready"` |
| **ArchitecturalHighlight.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **ExecutionSubstrates.IsFullyExpressive** | formula | `ExpressiveCompleteness = "full"` |
| **ExecutionSubstrates.FullyExpressiveFlag** | formula | `If(ExpressiveCompleteness = "full", 1, 0)` |
| **ExecutionSubstrates.IsReferenceQuality** | formula | `Maturity = "reference-quality"` |
| **ExecutionSubstrates.TradeoffCount** | rollup | `Count(SubstrateTradeoffs via SubstrateId)` |
| **ExecutionSubstrates.ProxyRouteCount** | rollup | `Count(LocalToolRoutes via SubstrateId)` |
| **ExecutionSubstrates.CatalogToolCount** | rollup | `Count(AddToolCatalog via SubstrateId)` |
| **ExecutionSubstrates.IsPeerComplete** | formula | `And(IsFullyExpressive, CanBeAnswerKey)` |
| **ExecutionSubstrates.PeerCompleteFlag** | formula | `If(And(IsFullyExpressive, CanBeAnswerKey), 1, 0)` |
| **ExecutionSubstrates.HasProxyRoute** | formula | `ProxyRouteCount > 0` |
| **ExecutionSubstrates.IsCataloged** | formula | `CatalogToolCount > 0` |
| **ExecutionSubstrates.IsBusReachablePeer** | formula | `And(IsPeerComplete, HasProxyRoute)` |
| **ExecutionSubstrates.IsInstallablePeer** | formula | `And(IsPeerComplete, IsCataloged)` |
| **ExecutionSubstrates.ReadinessScore** | formula | `If(IsPeerComplete, 1, 0) + If(HasProxyRoute, 1, 0) + If(IsCataloged, 1, 0)` |
| **ExecutionSubstrates.ReadinessBand** | formula | `If(ReadinessScore = 3, "ready", If(ReadinessScore >= 1, "partial", "absent"))` |
| **ExecutionSubstrates.ReadyFlag** | formula | `If(ReadinessScore = 3, 1, 0)` |
| **ExecutionSubstrates.IsShowcaseSubstrate** | formula | `And(ReadinessBand = "ready", IsReferenceQuality)` |
| **OrchestrationComponents.DependencyCount** | formula | `If(Dependencies = "", 0, Len(Dependencies) - Len(Replace(Dependencies, ",", "")) + 1)` |
| **OrchestrationComponents.IsShellScript** | formula | `Language = "Bash"` |
| **OrchestrationComponents.DependencyBand** | formula | `If(DependencyCount = 0, "leaf", If(DependencyCount <= 2, "light", "heavy"))` |
| **OrchestrationComponents.IsHeavyShell** | formula | `And(IsShellScript, DependencyBand = "heavy")` |
| **OrchestrationComponents.ReviewPriority** | formula | `If(IsHeavyShell, "review", If(DependencyBand = "heavy", "watch", "ok"))` |
| **OrchestrationComponents.NeedsReview** | formula | `ReviewPriority = "review"` |
| **LocalToolRoutes.Name** | formula | `Route` |
| **LocalToolRoutes.HttpMethod** | formula | `Left(Route, Find(" ", Route) - 1)` |
| **LocalToolRoutes.RoutePath** | formula | `Mid(Route, Find(" ", Route) + 1, 200)` |
| **LocalToolRoutes.HasSubstrate** | formula | `SubstrateId <> ""` |
| **LocalToolRoutes.IsPost** | formula | `HttpMethod = "POST"` |
| **LocalToolRoutes.RouteSlug** | formula | `Replace(RoutePath, "/", "")` |
| **LocalToolRoutes.SubstrateIsFullyExpressive** | lookup | `Lookup(ExecutionSubstrates.IsFullyExpressive via SubstrateId)` |
| **LocalToolRoutes.IsFullBusRoute** | formula | `And(HasSubstrate, Coalesce(SubstrateIsFullyExpressive, False()))` |
| **LocalToolRoutes.IsPostSpoke** | formula | `And(IsPost, Not(HasSubstrate))` |
| **LocalToolRoutes.RouteClass** | formula | `If(IsFullBusRoute, "full-substrate", If(HasSubstrate, "partial-substrate", If(IsPostSpoke, "spoke", "other")))` |
| **LocalToolRoutes.IsBusHeadline** | formula | `RouteClass = "full-substrate"` |
| **TestingFramework.IsGlobal** | formula | `Scope = "global"` |
| **TestingFramework.IsGlobPattern** | formula | `Len(Coalesce(FilePath, "")) <> Len(Replace(Coalesce(FilePath, ""), "*", ""))` |
| **TestingFramework.IsGlobalGlob** | formula | `And(IsGlobal, IsGlobPattern)` |
| **TestingFramework.ScopeLabel** | formula | `If(IsGlobalGlob, "global-glob", If(IsGlobal, "global-file", "domain"))` |
| **TestingFramework.IsDomainAgnostic** | formula | `ScopeLabel <> "domain"` |
| **TestingFramework.AgnosticLabel** | formula | `If(IsDomainAgnostic, "domain-agnostic", "domain-bound")` |
| **CoreDataFlows.StepCount** | formula | `If(Steps = "", 0, Len(Steps) - Len(Replace(Steps, "\|", "")) + 1)` |
| **CoreDataFlows.HasInvariant** | formula | `Invariant <> ""` |
| **CoreDataFlows.IsMultiStep** | formula | `StepCount > 1` |
| **CoreDataFlows.IsInvariantBacked** | formula | `And(HasInvariant, StepCount > 0)` |
| **CoreDataFlows.FlowMaturity** | formula | `If(IsInvariantBacked, If(IsMultiStep, "pipeline", "atomic"), "undocumented")` |
| **CoreDataFlows.IsPipeline** | formula | `FlowMaturity = "pipeline"` |
| **CoreDataFlows.FlowLabel** | formula | `If(IsPipeline, Concat(Name, " [pipeline]"), Name)` |
| **Dependencies.IsLanguage** | formula | `Type = "Language"` |
| **Dependencies.RequiredFlag** | formula | `If(Required, 1, 0)` |
| **Dependencies.IsRequiredLanguage** | formula | `And(IsLanguage, Required)` |
| **Dependencies.Criticality** | formula | `If(IsRequiredLanguage, "core", If(Required, "required", "optional"))` |
| **Dependencies.IsCore** | formula | `Criticality = "core"` |
| **Dependencies.BootstrapTier** | formula | `If(IsCore, "tier-0", If(Required, "tier-1", "tier-2"))` |
| **AddToolCatalog.IsLocalProxy** | formula | `Source = "local-proxy"` |
| **AddToolCatalog.SubstrateName** | lookup | `Lookup(ExecutionSubstrates.Name via SubstrateId)` |
| **AddToolCatalog.SubstrateMaturity** | lookup | `Lookup(ExecutionSubstrates.Maturity via SubstrateId)` |
| **AddToolCatalog.IsProxyBackedReference** | formula | `And(IsLocalProxy, SubstrateMaturity = "reference-quality")` |
| **AddToolCatalog.SubstrateIsFullyExpressive** | lookup | `Lookup(ExecutionSubstrates.IsFullyExpressive via SubstrateId)` |
| **AddToolCatalog.SubstrateIsPeerComplete** | lookup | `Lookup(ExecutionSubstrates.IsPeerComplete via SubstrateId)` |
| **AddToolCatalog.IsPeerCompleteTool** | formula | `And(Coalesce(SubstrateIsFullyExpressive, False()), IsProxyBackedReference)` |
| **AddToolCatalog.ToolTier** | formula | `If(IsPeerCompleteTool, "tier-1", If(Coalesce(SubstrateIsPeerComplete, False()), "tier-2", "tier-3"))` |
| **AddToolCatalog.IsRecommendedInstall** | formula | `And(ToolTier = "tier-1", IsLocalProxy)` |
| **SubstrateContractPhases.StepCount** | rollup | `Count(EvaluationSteps via PhaseId)` |
| **SubstrateContractPhases.ProducedArtifactCount** | rollup | `Count(EvaluationArtifacts via ProducedByPhaseId)` |
| **SubstrateContractPhases.ConsumedArtifactCount** | rollup | `Count(EvaluationArtifacts via ConsumedByPhaseId)` |
| **SubstrateContractPhases.IsFirstPhase** | formula | `Order = 1` |
| **SubstrateContractPhases.IsProductive** | formula | `ProducedArtifactCount > 0` |
| **SubstrateContractPhases.ArtifactThroughput** | formula | `ProducedArtifactCount + ConsumedArtifactCount` |
| **SubstrateContractPhases.HasSteps** | formula | `StepCount > 0` |
| **SubstrateContractPhases.IsFullyModeled** | formula | `And(IsProductive, HasSteps)` |
| **SubstrateContractPhases.ThroughputPerStep** | formula | `If(StepCount = 0, 0, Round(ArtifactThroughput / StepCount, 2))` |
| **SubstrateContractPhases.PhaseHealth** | formula | `If(IsFullyModeled, If(ThroughputPerStep >= 1, "dense", "modeled"), "sparse")` |
| **SubstrateContractPhases.IsDensePhase** | formula | `PhaseHealth = "dense"` |
| **EvaluationSteps.PhaseName** | lookup | `Lookup(SubstrateContractPhases.Name via PhaseId)` |
| **EvaluationSteps.PhaseOrder** | lookup | `Lookup(SubstrateContractPhases.Order via PhaseId)` |
| **EvaluationSteps.IsFirstStep** | formula | `Order = 1` |
| **EvaluationSteps.PhaseStepCount** | lookup | `Lookup(SubstrateContractPhases.StepCount via PhaseId)` |
| **EvaluationSteps.IsInFirstPhase** | formula | `PhaseOrder = 1` |
| **EvaluationSteps.IsLastStep** | formula | `Order = Coalesce(PhaseStepCount, 0)` |
| **EvaluationSteps.PositionPercent** | formula | `If(Coalesce(PhaseStepCount, 0) = 0, 0, Round(100 * Order / PhaseStepCount, 0))` |
| **EvaluationSteps.StepRole** | formula | `If(IsFirstStep, "entry", If(IsLastStep, "exit", "middle"))` |
| **EvaluationSteps.IsBoundaryStep** | formula | `StepRole <> "middle"` |
| **EvaluationArtifacts.IsSourceArtifact** | formula | `ProducedByPhaseId = ""` |
| **EvaluationArtifacts.IsJson** | formula | `Format = "json"` |
| **EvaluationArtifacts.ProducerPhaseName** | lookup | `Lookup(SubstrateContractPhases.Name via ProducedByPhaseId)` |
| **EvaluationArtifacts.ConsumerPhaseName** | lookup | `Lookup(SubstrateContractPhases.Name via ConsumedByPhaseId)` |
| **EvaluationArtifacts.ProducerStepCount** | lookup | `Lookup(SubstrateContractPhases.StepCount via ProducedByPhaseId)` |
| **EvaluationArtifacts.IsJsonSource** | formula | `And(IsSourceArtifact, IsJson)` |
| **EvaluationArtifacts.ProducerIsProductive** | lookup | `Lookup(SubstrateContractPhases.IsProductive via ProducedByPhaseId)` |
| **EvaluationArtifacts.IsPipelineHandoff** | formula | `And(Not(IsJsonSource), Coalesce(ProducerStepCount, 0) > 0)` |
| **EvaluationArtifacts.ArtifactRole** | formula | `If(IsJsonSource, "seed", If(IsPipelineHandoff, "handoff", "terminal"))` |
| **EvaluationArtifacts.IsSeedArtifact** | formula | `ArtifactRole = "seed"` |
| **SubstrateTradeoffDimensions.TradeoffCount** | rollup | `Count(SubstrateTradeoffs via DimensionId)` |
| **SubstrateTradeoffDimensions.HasTradeoffs** | formula | `TradeoffCount > 0` |
| **SubstrateTradeoffDimensions.FullyExpressiveTradeoffCount** | rollup | `Sum(SubstrateTradeoffs.SubstrateFullFlag via DimensionId)` |
| **SubstrateTradeoffDimensions.FullCoveragePercent** | formula | `If(TradeoffCount = 0, 0, Round(100 * FullyExpressiveTradeoffCount / TradeoffCount, 0))` |
| **SubstrateTradeoffDimensions.IsFullyCovered** | formula | `FullCoveragePercent = 100` |
| **SubstrateTradeoffs.Name** | formula | `Concat(SubstrateId, ":", DimensionId)` |
| **SubstrateTradeoffs.SubstrateName** | lookup | `Lookup(ExecutionSubstrates.Name via SubstrateId)` |
| **SubstrateTradeoffs.DimensionName** | lookup | `Lookup(SubstrateTradeoffDimensions.Name via DimensionId)` |
| **SubstrateTradeoffs.DimensionOrder** | lookup | `Lookup(SubstrateTradeoffDimensions.Order via DimensionId)` |
| **SubstrateTradeoffs.HasNote** | formula | `Note <> ""` |
| **SubstrateTradeoffs.SubstrateIsFullyExpressive** | lookup | `Lookup(ExecutionSubstrates.IsFullyExpressive via SubstrateId)` |
| **SubstrateTradeoffs.SubstrateFullFlag** | lookup | `Lookup(ExecutionSubstrates.FullyExpressiveFlag via SubstrateId)` |
| **SubstrateTradeoffs.DimensionTradeoffCount** | lookup | `Lookup(SubstrateTradeoffDimensions.TradeoffCount via DimensionId)` |
| **SubstrateTradeoffs.IsFullSubstrateNoted** | formula | `And(Coalesce(SubstrateIsFullyExpressive, False()), HasNote)` |
| **SubstrateTradeoffs.DimensionFullCount** | lookup | `Lookup(SubstrateTradeoffDimensions.FullyExpressiveTradeoffCount via DimensionId)` |
| **SubstrateTradeoffs.IsDominantDimensionEntry** | formula | `And(Coalesce(SubstrateIsFullyExpressive, False()), Coalesce(DimensionFullCount, 0) >= 5)` |
| **FuzzyGradingProviders.IsDeterministic** | formula | `Determinism = "deterministic"` |
| **FuzzyGradingProviders.RequiresApiKey** | formula | `EnvVar <> ""` |
| **FuzzyGradingProviders.IsLocalDeterministic** | formula | `And(LocalRuntime, IsDeterministic)` |
| **FuzzyGradingProviders.IsCloudKeyed** | formula | `And(Not(LocalRuntime), RequiresApiKey)` |
| **FuzzyGradingProviders.ProviderClass** | formula | `If(IsLocalDeterministic, "local-deterministic", If(IsCloudKeyed, "cloud-llm", "other"))` |
| **FuzzyGradingProviders.IsPreferredProvider** | formula | `ProviderClass = "local-deterministic"` |
| **FuzzyGradingProviders.ProviderLabel** | formula | `If(IsPreferredProvider, Concat(Name, " (preferred)"), Name)` |
| **ProjectConfiguration.Name** | formula | `FileName` |
| **ProjectConfiguration.IsHumanMaintained** | formula | `MaintainedBy = "human"` |
| **ProjectConfiguration.IsJson** | formula | `Format = "JSON"` |
| **ProjectConfiguration.IsHumanJson** | formula | `And(IsHumanMaintained, IsJson)` |
| **ProjectConfiguration.DriftRisk** | formula | `If(IsHumanJson, "high", If(IsHumanMaintained, "medium", "low"))` |
| **ProjectConfiguration.NeedsGuard** | formula | `DriftRisk = "high"` |
| **ProjectConfiguration.GuardLabel** | formula | `If(NeedsGuard, "guard: validate on build", "no guard needed")` |
| **BuildPipeline.Name** | formula | `Aspect` |
| **BuildPipeline.HasCliEquivalent** | formula | `CliEquivalent <> ""` |
| **BuildPipeline.IsProjectScoped** | formula | `Len(Coalesce(Authority, "")) <> Len(Replace(Coalesce(Authority, ""), "{active-project}", ""))` |
| **BuildPipeline.IsCliParityGap** | formula | `Not(HasCliEquivalent)` |
| **BuildPipeline.IsScopedWithCli** | formula | `And(IsProjectScoped, HasCliEquivalent)` |
| **BuildPipeline.ParityState** | formula | `If(IsCliParityGap, "portal-only", If(IsScopedWithCli, "scoped-parity", "global-parity"))` |
| **BuildPipeline.IsParityViolation** | formula | `ParityState = "portal-only"` |
| **BuildPipeline.ParityFlag** | formula | `If(IsParityViolation, 0, 1)` |
| **PortalCliParity.DescriptionLength** | formula | `Len(Description)` |
| **PortalCliParity.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **PortalCliParity.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **PortalCliParity.IsReady** | formula | `NarrativeState = "ready"` |
| **PortalCliParity.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **WriteThroughInvariant.DescriptionLength** | formula | `Len(Description)` |
| **WriteThroughInvariant.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **WriteThroughInvariant.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **WriteThroughInvariant.IsReady** | formula | `NarrativeState = "ready"` |
| **WriteThroughInvariant.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **BootstrapStory.DescriptionLength** | formula | `Len(Description)` |
| **BootstrapStory.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **BootstrapStory.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **BootstrapStory.IsReady** | formula | `NarrativeState = "ready"` |
| **BootstrapStory.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **DeveloperJourney.DescriptionLength** | formula | `Len(Description)` |
| **DeveloperJourney.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **DeveloperJourney.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **DeveloperJourney.IsReady** | formula | `NarrativeState = "ready"` |
| **DeveloperJourney.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |
| **ResilienceClaim.DescriptionLength** | formula | `Len(Description)` |
| **ResilienceClaim.IsSubstantive** | formula | `DescriptionLength >= 200` |
| **ResilienceClaim.NarrativeState** | formula | `If(IsSubstantive, "ready", "stub")` |
| **ResilienceClaim.IsReady** | formula | `NarrativeState = "ready"` |
| **ResilienceClaim.SectionLabel** | formula | `If(IsReady, Concat(Name, " (ready)"), Concat(Name, " (stub)"))` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
