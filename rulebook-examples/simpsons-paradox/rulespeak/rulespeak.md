# 📘 simpsons-paradox — Docs

_Digital mirror of the Simpson's Paradox domain. The entities are Studies, Treatments, Strata, and CaseCells (raw patient counts). SuccessRates, TreatmentSummaries, and TreatmentRankings are derived. The paradox falls out of the DAG as an emergent derived fact — it is never modeled directly._

> Declarative business rules rendered from the rulebook. Every statement
> below expresses truth in the business domain — it is neither a procedure
> nor an imperative. The rulebook's formulas are the single source of truth;
> this document is their plain-language reading.

## 1 Business Vocabulary

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Loop** | A loop is identified by its name. | — |
| Name | The same as its loop ID. | _Display label._ |
| Title | A defined attribute. | _Short title for what this loop adds to the domain model._ |
| Status | A defined attribute. | _planned \| in-progress \| complete_ |
| New Concept | A defined attribute. | _The new first-class domain concept introduced this loop._ |
| Domain Question | A defined attribute. | _The natural-language question this loop's concept answers FROM the domain data._ |
| Mock Data Note | A defined attribute. | _What the seed data is designed to show._ |
| Next Suggestion | A defined attribute. | _Suggestion for the next loop, written after witnessing the DAG at this loop's end._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId. The scholarly tradition whose conceptual vocabulary this loop primarily draws on — tracks which tradition has driven each stage of the instrument's development._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Core Conern | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern]). | _Lookup: ResearchTraditions.CoreConcern via TraditionId — which intellectual concern drove this loop._ |
| Commit Hash | A defined attribute. | _Full git SHA where this loop row first landed in effortless-rulebook.json — the replay anchor for this turn of the Effortless loop._ |
| Commit Short | Computed as the first 7 character(s) of the commit hash. | _First 7 characters of CommitHash for display and git checkout._ |
| Commit Date | A defined attribute. | _ISO date (YYYY-MM-DD) of the commit where this loop landed._ |
| Commit Message | A defined attribute. | _Git commit subject line for this loop's landing commit._ |
| Git Tag | A defined attribute. | _Optional milestone tag pointing at this loop's landing commit (sp-loop-milestone-*). Used for discovery replay without memorizing SHAs._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Status | New Concept | Domain Question | Mock Data Note | Next Suggestion | Tradition ID | Tradition Name ƒ | Tradition Core Conern ƒ | Commit Hash | Commit Short ƒ | Commit Date | Commit Message | Git Tag |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| loop-01 | Core domain: Study, Treatment, Stratum, CaseCell → SuccessRate falls out | complete | Studies, Treatments, Strata, CaseCells | For each (stratum, treatment) cell in a study, what is the success rate? | Kidney stone study (Charig 1986): 2 strata (small/large), 2 treatments (A/B), 4 cells. CellSuccessRate is the first derived fact. | Ask: for each treatment, what is its pooled (across all strata) success rate? That requires TreatmentSummary — aggregating CaseCells by treatment, ignoring stratum. | tradition-historical | — | — | b96e0fe6e3402d85b16e9772518d9241c64c1b1e | b96e0fe | 2026-06-27 | loop-05: StratumVariables + IsParadoxExplained — the DAG witnesses its own explanation | sp-loop-milestone-01-loops-01-10 |
| loop-02 | TreatmentSummary: pooled rate per treatment across all strata | complete | TreatmentSummaries | If you ignore stratum entirely, what is each treatment's overall success rate? | Pooled: A=273/350=78%, B=289/350=83%. B looks better — this is the misleading aggregate view. | Ask: for each (stratum, treatment) pair, what is the success rate WITHIN that stratum? That requires StratumSummary — the view that contradicts the pooled view. | tradition-historical | — | — | b96e0fe6e3402d85b16e9772518d9241c64c1b1e | b96e0fe | 2026-06-27 | loop-05: StratumVariables + IsParadoxExplained — the DAG witnesses its own explanation | sp-loop-milestone-01-loops-01-10 |
| loop-03 | StratumSummary: per-stratum rate per treatment — the true picture | complete | StratumSummaries | Within each stratum, which treatment has the higher success rate? | Small: A=93.1% > B=86.7%. Large: A=73.0% > B=68.8%. A wins in BOTH strata. Contradiction with pooled view is now visible. | Ask: for each treatment pair in a study, does the pooled winner match the per-stratum winner? That requires TreatmentRanking — the node where the paradox either exists or doesn't. | tradition-historical | — | — | b96e0fe6e3402d85b16e9772518d9241c64c1b1e | b96e0fe | 2026-06-27 | loop-05: StratumVariables + IsParadoxExplained — the DAG witnesses its own explanation | sp-loop-milestone-01-loops-01-10 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Study** | A study is identified by its name. | — |
| Name | The same as its study ID. | _Display label, mirrors StudyId._ |
| Title | A defined attribute. | _Human-readable title of the study._ |
| Source | A defined attribute. | _Citation or description of the original data source._ |
| Source URL | A defined attribute. | _URL to the original source._ |
| Publication Year | A defined attribute. | _Year the study was published. Used for temporal stratification and pre-registration dating._ |
| Domain | A defined attribute. | _Research domain: medicine \| epidemiology \| social-science \| education \| legal \| sports \| economics \| synthetic. Enables cross-domain SignalPurity stratification._ |
| Is Synthetic | True when an empty string. | _TRUE for constructed/counterfactual studies; FALSE for real published studies. Filters the corpus for empirical claims._ |
| Total Cases | The total cases across the case cells related to the study. | _Total number of cases (trials) across all CaseCells in this study._ |
| Cell Count | The number of case cells related to the study. | _Number of CaseCell rows for this study._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId. The scholarly tradition whose framing best characterizes this study's paradox type. Synthetic studies inherit the tradition of their conceptual origin._ |
| Primary Researcher ID | A defined attribute. | _FK → Researchers.ResearcherId. The researcher most associated with first surfacing or canonically citing this study in the Simpson's Paradox literature._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Core Conern | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern]). | _Lookup: ResearchTraditions.CoreConcern via TraditionId._ |
| Primary Researcher Name | The value of LOOKUP(PrimaryResearcherId, Researchers[ResearcherId], Researchers[Name]). | _Lookup: Researchers.Name via PrimaryResearcherId._ |
| Primary Researcher Affiliation | The value of LOOKUP(PrimaryResearcherId, Researchers[ResearcherId], Researchers[Affiliation]). | _Lookup: Researchers.Affiliation via PrimaryResearcherId._ |
| Distortion Type | The value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). | _Lookup: TreatmentRankings.DistortionType for this study — the geometric classification of its paradox._ |
| Policy Implication | The value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedPolicyImplication]). | _Lookup: TreatmentRankings.CorrectedPolicyImplication for this study._ |
| Allocation Distortion | The value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[AllocationDistortion]). | _Lookup: TreatmentRankings.AllocationDistortion for this study — the scalar severity of allocation-induced distortion._ |
| Signal Purity | The value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[SignalPurity]). | _Lookup: TreatmentRankings.SignalPurity for this study — ratio of true signal to total gap width._ |
| Is Sign Flip | The value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[IsSignFlip]). | _Lookup: TreatmentRankings.IsSignFlip for this study — true if the paradox satisfies the continuous sign-flip definition._ |
| Corrected Winner | The value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedWinner]). | _Lookup: TreatmentRankings.CorrectedWinner for this study — which treatment wins after allocation correction._ |
| Confounding Variable | The value of LOOKUP(StudyId, StratumVariables[Study], StratumVariables[VariableName]). | _Lookup: StratumVariables.VariableName for this study — the named stratifying variable._ |
| Causal Role | The value of LOOKUP(StudyId, StratumVariables[Study], StratumVariables[CausalRole]). | _Lookup: StratumVariables.CausalRole for this study — confounder, mediator, collider, proxy, or contested._ |
| Ingestion Cell Parity | True when the value of AND(LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[StratumCount]) >= 2, CellCount = LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[StratumCount]) * 2). | _TRUE when CellCount = 2 x StratumCount._ |
| Ingestion Compliance | Computed as the value of IF(IsSynthetic, "exempt-synthetic", IF(AND(IngestionCellParity, LOOKUP(StudyId, StratumVariables[Study], StratumVariables[VariableName]) <> ""), "all", "partial")). | _all \| partial \| exempt-synthetic._ |
| Is Control Study | True when an empty string. | _TRUE if this study is a control (no Simpson's paradox expected/found); FALSE for the main Simpson's Paradox corpus._ |
| Control Domain | A defined attribute. | _Domain slug for control studies (e.g. medicine-rct, education-higher). NULL for non-control studies._ |
| Valid Time Start | A defined attribute. | _First year of the real-world cohort period this study's data covers (valid-time, not publication year). Defaults to PublicationYear when the true cohort window is not independently known._ |
| Valid Time End | A defined attribute. | _Last year of the real-world cohort period this study's data covers (valid-time, not publication year). Defaults to PublicationYear when the true cohort window is not independently known._ |
| Valid Time Midpoint | Determined by priority: the valid time start plus the valid time end divided by 2 if all of the following hold: the valid time start has a value and the valid time end has a value; in all other cases, the publication year. | _Midpoint year of the valid-time cohort window, used to bucket studies by when their underlying data actually occurred rather than when the paper was published._ |
| Valid Time Decade | Determined by priority: an empty string if the valid time midpoint is blank; in all other cases, the valid time midpoint divided by 10 rounded down to a whole number times 10. | _ValidTimeMidpoint floored to the decade (e.g. 1973 -> 1970). The bucket key ConfounderDistortionTimeline aggregates over._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Source | Source URL | Publication Year | Domain | Is Synthetic | Total Cases ƒ | Cell Count ƒ | Tradition ID | Primary Researcher ID | Tradition Name ƒ | Tradition Core Conern ƒ | Primary Researcher Name ƒ | Primary Researcher Affiliation ƒ | Distortion Type ƒ | Policy Implication ƒ | Allocation Distortion ƒ | Signal Purity ƒ | Is Sign Flip ƒ | Corrected Winner ƒ | Confounding Variable ƒ | Causal Role ƒ | Ingestion Cell Parity ƒ | Ingestion Compliance ƒ | Is Control Study | Control Domain | Valid Time Start | Valid Time End | Valid Time Midpoint ƒ | Valid Time Decade ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986 | Kidney Stone Treatment Study (Charig et al. 1986) | Charig CR et al. Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy. Br Med J. 1986;292:879. | https://www.bmj.com/content/292/6524/879 | 1986 | medicine | false | 700 | 4 | tradition-historical | researcher-blyth | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | — | 1986 | 1986 | 1986.0 | 1980 |
| balanced-synthetic | Balanced Synthetic Study (degenerate case — reversal structurally impossible) | Synthetic dataset constructed to demonstrate that perfectly balanced treatment allocation across strata algebraically prevents Simpson's Paradox. Not based on real data. | — | — | synthetic | true | 400 | 4 | tradition-historical | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | — | — | — | — | — |
| kidney-balanced | Kidney Stone Counterfactual (balanced allocation — reversal algebraically impossible) | Synthetic dataset derived from Charig 1986 kidney stone rates but with equal treatment allocation across strata (175 cases per cell). Demonstrates that the reversal in the original study is purely an allocation artifact. | — | — | synthetic | true | 700 | 4 | tradition-historical | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | false | — | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Treatment** | A treatment is identified by its name and is related to a study. | — |
| Name | The same as its treatment ID. | _Display label._ |
| Study | A defined attribute. | _FK to the parent Study._ |
| Treatment Label | A defined attribute. | _Short label used in CaseCells and comparisons (e.g. A, B)._ |
| Description | A defined attribute. | _Plain-language description of what this treatment is._ |
| Total Cases | The total cases across the case cells related to the treatment. | _Total cases for this treatment across all strata._ |
| Total Successes | The total successes across the case cells related to the treatment. | _Total successes for this treatment across all strata._ |
| Pooled Success Rate | Determined by priority: an empty string if the total cases is 0; in all other cases, the total successes divided by the total cases. | _Pooled (across all strata) success rate for this treatment: TotalSuccesses / TotalCases._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Treatment Label | Description | Total Cases ƒ | Total Successes ƒ | Pooled Success Rate ƒ |
|---|---|---|---|---|---|
| kidney-1986-A | A | Open surgery / percutaneous nephrolithotomy (PCNL) — the more invasive procedure, used preferentially for large stones. | 350 | 273 | 0.78 |
| kidney-1986-B | B | Extracorporeal shock wave lithotripsy (ESWL) — the less invasive procedure, used more for small stones. | 350 | 289 | 0.8257142857142857 |
| kidney-balanced-A | A | Open surgery / PCNL — same per-stratum rates as kidney-1986 (small:93.1%, large:73.0%) but now allocated equally (50%) to each stratum. Counterfactual treatment A. | 350 | 291 | 0.8314285714285714 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Strata** | A strata is identified by its name and is related to a study. | — |
| Name | The same as its stratum ID. | _Display label._ |
| Study | A defined attribute. | _FK to the parent Study._ |
| Stratum Label | A defined attribute. | _Short label used in CaseCells (e.g. small, large, dept-A)._ |
| Description | A defined attribute. | _Plain-language description of what defines this stratum._ |
| Total Cases | The total cases across the case cells related to the strata. | _Total cases in this stratum across all treatments._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Stratum Label | Description | Total Cases ƒ |
|---|---|---|---|
| kidney-1986-small | small | Patients with small kidney stones — easier to treat, higher baseline success rate regardless of treatment. | 357 |
| kidney-1986-large | large | Patients with large kidney stones — harder to treat, lower baseline success rate regardless of treatment. Preferentially assigned to Treatment A. | 343 |
| kidney-balanced-small | small | Small kidney stones — same baseline rates as kidney-1986 small stratum but now receiving exactly 50% of each treatment's cases. Counterfactual stratum. | 350 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Case Cell** | A case cell is identified by its name and is related to a study. | — |
| Name | The same as its case cell ID. | _Display label._ |
| Study | A defined attribute. | _FK to the parent Study._ |
| Stratum Label | A defined attribute. | _The stratum this cell belongs to (matches Strata.StratumLabel)._ |
| Treatment Label | A defined attribute. | _The treatment applied in this cell (matches Treatments.TreatmentLabel)._ |
| Successes | A defined attribute. | _Number of patients in this cell who had a successful outcome. RAW INPUT — never derived._ |
| Cases | A defined attribute. | _Total number of patients in this cell. RAW INPUT — never derived._ |
| Cell Success Rate | Determined by priority: 0 if the cases is 0; in all other cases, the successes divided by the cases. | _Success rate within this cell: Successes / Cases. The first derived fact in the DAG. Fixed loop-90: this rulebook's IF(x=0,"",...) idiom transpiles to a bare ''::numeric cast that errors at runtime for the one CaseCells row with Cases=0 (surfaced only once _erb_tr_metrics stopped masking it). Returns 0 for the degenerate zero-cases cell instead._ |
| Total Cases for Treatment | The total cases across the case cells related to the case cell. | _Total cases across ALL strata for this treatment in this study — the denominator for TreatmentExposureFraction._ |
| Treatment Exposure Fraction | Determined by priority: an empty string if the total cases for treatment is 0; in all other cases, the cases divided by the total cases for treatment. | _Fraction of this treatment's total cases that fall in this stratum: Cases / TotalCasesForTreatment. High imbalance across strata is the mechanism of confounding — when treatments are allocated very differently across strata, the pooled rate conflates treatment effect with stratum difficulty._ |
| Is Valid Ingestion Cell | True when all of the following hold: the cases is at least 0; the successes is at least 0; and the successes is at most the cases. | _TRUE when Cases>=0, Successes>=0, and Successes<=Cases (loop-92: a stratum-treatment combination can legitimately have zero observed cases in real source data -- e.g. rdatasets-mtcars-engine has zero 8-cylinder straight-engine cars -- so Cases=0 is a valid ingestion cell, not a defect)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Stratum Label | Treatment Label | Successes | Cases | Cell Success Rate ƒ | Total Cases for Treatment ƒ | Treatment Exposure Fraction ƒ | Is Valid Ingestion Cell ƒ |
|---|---|---|---|---|---|---|---|---|
| kidney-1986-small-A | small | A | 81 | 87 | 0.9310344827586207 | 350 | 0.24857142857142858 | true |
| kidney-1986-small-B | small | B | 234 | 270 | 0.8666666666666667 | 350 | 0.7714285714285715 | true |
| kidney-1986-large-A | large | A | 192 | 263 | 0.7300380228136882 | 350 | 0.7514285714285714 | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Stratum Summary** | A stratum summary is identified by its name and is related to a study. | — |
| Name | The same as its stratum summary ID. | _Display label._ |
| Study | A defined attribute. | _FK to the parent Study._ |
| Stratum Label | A defined attribute. | _Which stratum (matches Strata.StratumLabel)._ |
| Treatment Label | A defined attribute. | _Which treatment (matches Treatments.TreatmentLabel)._ |
| Stratum Successes | The total successes across the case cells related to the stratum summary. | _Total successes in this (stratum, treatment) cell for this study._ |
| Stratum Cases | The total cases across the case cells related to the stratum summary. | _Total cases in this (stratum, treatment) cell for this study._ |
| Stratum Success Rate | Determined by priority: an empty string if the stratum cases is 0; in all other cases, the stratum successes divided by the stratum cases. | _Success rate within this stratum for this treatment: StratumSuccesses / StratumCases. The true per-stratum picture._ |
| Stratum Successes a | The total successes across the case cells related to the stratum summary. | _Successes for treatment A in this (study, stratum) — used to determine the per-stratum winner._ |
| Stratum Cases a | The total cases across the case cells related to the stratum summary. | _Cases for treatment A in this (study, stratum)._ |
| Stratum Rate a | Determined by priority: an empty string if the stratum cases a is 0; in all other cases, the stratum successes a divided by the stratum cases a. | _Success rate for treatment A in this stratum._ |
| Stratum Successes B | The total successes across the case cells related to the stratum summary. | _Successes for treatment B in this (study, stratum)._ |
| Stratum Cases B | The total cases across the case cells related to the stratum summary. | _Cases for treatment B in this (study, stratum)._ |
| Stratum Rate B | Determined by priority: an empty string if the stratum cases b is 0; in all other cases, the stratum successes b divided by the stratum cases b. | _Success rate for treatment B in this stratum._ |
| Stratum Winner | Determined by priority: “A” if the stratum rate a is greater than the stratum rate b; in all other cases, “B”. | _Which treatment wins in this stratum: 'A' if StratumRateA > StratumRateB, else 'B'. Used by TreatmentRankings to detect paradox._ |
| Study Total Cases | The total cases across the case cells related to the stratum summary. | _Total cases across ALL strata and ALL treatments in this study. The denominator for StratumFraction._ |
| Stratum Total Cases | The total cases across the case cells related to the stratum summary. | _Total cases in this stratum across both treatments (A + B combined). Numerator for StratumFraction._ |
| Stratum Fraction | Determined by priority: an empty string if the study total cases is 0; in all other cases, the stratum total cases divided by the study total cases. | _Fraction of the study's total cases that fall in this stratum: StratumTotalCases / StudyTotalCases. The weight the confounder assigns to each stratum. A large StratumFraction on a low-success stratum pulls the pooled rate down; when that stratum is also over-allocated to one treatment, it creates the reversal._ |
| Weighted Stratum Rate | Determined by priority: an empty string if the stratum fraction is blank; in all other cases, the stratum fraction times the stratum success rate. | _StratumFraction × StratumSuccessRate. The contribution of this (stratum, treatment) row to the study-level pooled rate. Summing WeightedStratumRate across all strata for a given treatment reconstructs that treatment's pooled rate from stratum weights — witnessing the mechanism equation._ |
| Treatment a Cases Here | The total cases across the case cells related to the stratum summary. | _Cases for treatment A in this stratum — used to compute TreatmentA's allocation fraction in this stratum._ |
| Treatment B Cases Here | The total cases across the case cells related to the stratum summary. | _Cases for treatment B in this stratum — used to compute TreatmentB's allocation fraction in this stratum._ |
| Treatment a Total Cases | The total cases across the stratum summary's case cells that have a treatment label of “A”. | _Total cases for treatment A across all strata in this study — denominator for AllocationFractionA._ |
| Treatment B Total Cases | The total cases across the stratum summary's case cells that have a treatment label of “B”. | _Total cases for treatment B across all strata in this study — denominator for AllocationFractionB._ |
| Allocation Fraction a | Determined by priority: an empty string if the treatment a total cases is 0; in all other cases, the treatment a cases here divided by the treatment a total cases. | _Fraction of treatment A's total cases that land in this stratum: TreatmentACasesHere / TreatmentATotalCases. Equivalent to TreatmentExposureFraction for A._ |
| Allocation Fraction B | Determined by priority: an empty string if the treatment b total cases is 0; in all other cases, the treatment b cases here divided by the treatment b total cases. | _Fraction of treatment B's total cases that land in this stratum: TreatmentBCasesHere / TreatmentBTotalCases._ |
| Allocation Bias | Determined by priority: an empty string if the allocation fraction a is blank; in all other cases, the allocation fraction a minus the allocation fraction b. | _AllocationFractionA minus AllocationFractionB: how much more of treatment A (relative to B) is concentrated in this stratum. Positive = A is over-allocated here; negative = B is over-allocated here. When AllocationBias is large and negative in a low-success stratum, treatment A is under-represented in the hard cases — making A look worse in the pooled view than it is in any stratum. This is the confounder's fingerprint as a signed number._ |
| Stratum Gap | Determined by priority: an empty string if the stratum rate a is blank; in all other cases, the stratum rate a minus the stratum rate b. | _Signed rate difference within this stratum: StratumRateA minus StratumRateB. Positive = A wins here; negative = B wins here; zero = tied. When every stratum has StratumGap > 0 but the pooled gap is negative, the contradiction IS Simpson's Paradox made arithmetically visible in one column. Multiply StratumGap × StratumFraction and sum across strata to get the equal-weight pooled gap (the signal allocation would produce without confounding)._ |
| Weighted Stratum Gap | Determined by priority: an empty string if the stratum gap is blank; in all other cases, the stratum gap times the stratum fraction. | _StratumGap × StratumFraction: the contribution of this stratum's treatment-rate difference to the equal-weight pooled gap. Summing WeightedStratumGap across all TreatmentA rows for a study gives WeightedStratumGapSum — the pooled gap the study would show under balanced allocation. This is the per-stratum building block of the sign-flip test._ |
| Abs Allocation Bias | Determined by priority: an empty string if the allocation bias is blank; in all other cases, the absolute value of the allocation bias. | _ABS(AllocationBias). MAXIFS-friendly unsigned magnitude so TreatmentRankings.MaxStratumImbalance can compute live via MAXIFS instead of a hand-written cache._ |
| Abs Stratum Gap | Determined by priority: an empty string if the stratum gap is blank; in all other cases, the absolute value of the stratum gap. | _ABS(StratumGap). MAXIFS-friendly unsigned magnitude so TreatmentRankings.MaxStratumGap can compute live via MAXIFS instead of a hand-written cache._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Stratum Label | Treatment Label | Stratum Successes ƒ | Stratum Cases ƒ | Stratum Success Rate ƒ | Stratum Successes a ƒ | Stratum Cases a ƒ | Stratum Rate a ƒ | Stratum Successes B ƒ | Stratum Cases B ƒ | Stratum Rate B ƒ | Stratum Winner ƒ | Study Total Cases ƒ | Stratum Total Cases ƒ | Stratum Fraction ƒ | Weighted Stratum Rate ƒ | Treatment a Cases Here ƒ | Treatment B Cases Here ƒ | Treatment a Total Cases ƒ | Treatment B Total Cases ƒ | Allocation Fraction a ƒ | Allocation Fraction B ƒ | Allocation Bias ƒ | Stratum Gap ƒ | Weighted Stratum Gap ƒ | Abs Allocation Bias ƒ | Abs Stratum Gap ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986-small-A | small | A | 81 | 87 | 0.9310344827586207 | 81 | 87 | 0.9310344827586207 | 234 | 270 | 0.8666666666666667 | A | 700 | 357 | 0.51 | 0.4748275862068965 | 87 | 270 | 350 | 350 | 0.24857142857142858 | 0.7714285714285715 | -0.5228571428571429 | 0.06436781609195397 | 0.03282758620689653 | 0.5228571428571429 | 0.06436781609195397 |
| kidney-1986-small-B | small | B | 234 | 270 | 0.8666666666666667 | 81 | 87 | 0.9310344827586207 | 234 | 270 | 0.8666666666666667 | A | 700 | 357 | 0.51 | 0.442 | 87 | 270 | 350 | 350 | 0.24857142857142858 | 0.7714285714285715 | -0.5228571428571429 | 0.06436781609195397 | 0.03282758620689653 | 0.5228571428571429 | 0.06436781609195397 |
| kidney-1986-large-A | large | A | 192 | 263 | 0.7300380228136882 | 192 | 263 | 0.7300380228136882 | 55 | 80 | 0.6875 | A | 700 | 343 | 0.49 | 0.3577186311787072 | 263 | 80 | 350 | 350 | 0.7514285714285714 | 0.22857142857142856 | 0.5228571428571429 | 0.04253802281368824 | 0.020843631178707234 | 0.5228571428571429 | 0.04253802281368824 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Model Summary** | A model summary is identified by its name. | — |
| Name | The same as its model summary ID. | _Display label._ |
| Reversal Count | The number of treatment rankings related to the model summary. | _Number of studies with IsReversal=TRUE (sign-flip / allocation-driven reversal)._ |
| Non Reversal Count | The number of treatment rankings related to the model summary. | _Number of studies with IsReversal=FALSE._ |
| Study Count | Computed as the reversal count plus the non reversal count. | _Total number of TreatmentRankings in this model: ReversalCount + NonReversalCount._ |
| Explained Count | The number of treatment rankings related to the model summary. | _Number of studies with IsParadoxExplained=TRUE (reversal AND confirmed confounder)._ |
| Total Paradox Strength | The total paradox strength across the treatment rankings related to the model summary. | _Sum of ParadoxStrength across all studies. Used to compute average._ |
| Avg Paradox Strength | Determined by priority: an empty string if the study count is 0; in all other cases, the total paradox strength divided by the study count. | _Average ParadoxStrength across all studies: TotalParadoxStrength / StudyCount. A scalar summary of how paradox-rich this dataset is._ |
| Type a Count | The number of treatment rankings related to the model summary. | _Studies classified as Type-A: sign flip AND full reversal (ReversalIntensity=1). The canonical Simpson's Paradox — allocation distortion reverses the pooled winner._ |
| Danger Tier Count | The number of treatment rankings related to the model summary. | _Studies where TreatmentRankings.ScreeningTier = DANGER — pooled sign is wrong (DistortionType A or B)._ |
| Caution Tier Count | The number of treatment rankings related to the model summary. | _Studies where TreatmentRankings.ScreeningTier = CAUTION — pooled sign holds but magnitude is distorted (DistortionType C+ or C-)._ |
| Safe Tier Count | The number of treatment rankings related to the model summary. | _Studies where TreatmentRankings.ScreeningTier = SAFE — pooling is trustworthy (DistortionType D)._ |
| Type B Count | The number of treatment rankings related to the model summary. | _Studies classified as Type-B: sign flip but partial reversal (ReversalIntensity<1). Allocation distortion creates a sign flip but the pooled signal partially reflects per-stratum reality._ |
| Type D Count | The number of treatment rankings related to the model summary. | _Studies classified as Type-D: no sign flip, negligible distortion. Pooled analysis is trustworthy — allocation is sufficiently balanced._ |
| Type C Plus Count | The number of treatment rankings related to the model summary. | _Studies classified as Type-C+: sign flip with amplification (ReversalIntensity>1). Pooled effect overstates the true per-stratum effect._ |
| Type C Minus Count | The number of treatment rankings related to the model summary. | _Studies classified as Type-C-: sign flip with attenuation. Pooled effect understates or masks the true per-stratum effect._ |
| Type a Fraction | Determined by priority: an empty string if the study count is 0; in all other cases, the type a count divided by the study count. | _Fraction of studies that are Type-A (full canonical reversals). TypeACount / StudyCount._ |
| Distortion Taxonomy Coverage | Computed as “A:”, followed by the type a count, followed by “ B:”, followed by the type b count, followed by “ C+:”, followed by the c amplification count, followed by “ C-:”, followed by the c compression count, followed by “ D:”, followed by the type d count. | _Human-readable summary of the four-type distribution: e.g. 'A:2 B:1 C:1 D:0'. The model's self-portrait of its own distortion geometry._ |
| Distortion Only Count | Computed as the c amplification count plus the c compression count. | _Number of studies with real allocation distortion but no sign flip: TypeCCount. The pooled winner is correct but the effect size is biased. Distinct from ZeroStrengthCount, which conflates Type-C (real distortion) with Type-D (neutral)._ |
| C Amplification Count | The number of treatment rankings related to the model summary. | _Number of studies classified as type C+ (allocation-amplified): pooled winner is correct but pooled gap overstates true advantage. Causes researcher overconfidence — may accept higher cost/risk than true effect warrants._ |
| C Compression Count | The number of treatment rankings related to the model summary. | _Number of studies classified as type C- (allocation-compressed): pooled winner is correct but pooled gap understates true advantage. Causes researcher underconfidence — effective treatment may be prematurely abandoned._ |
| Avg Signal Purity | An aggregated value computed across the model summary's related records. | _Average SignalPurity across all TreatmentRankings. Below 0.5 means allocation noise exceeds true signal on average — the corpus is predominantly misleading at the pooled level. Above 0.5 means the corpus is predominantly trustworthy. Fixed loop-90: COUNTIFS(...,"<>")/SUMIFS(...,"<>") mistranslate to a literal '<>' string-equality filter (a known transpiler bug), always returning 0/NULL; replaced with SUM/COUNT, both of which transpile correctly._ |
| Sweep Corrected Gap Max | The largest sweep corrected gap across the allocation sweep related to the model summary. | _Maximum SweepCorrectedGap across all AllocationSweep rows. Should equal SweepCorrectedGapMin — the invariant._ |
| Sweep Corrected Gap Min | The smallest sweep corrected gap across the allocation sweep related to the model summary. | _Minimum SweepCorrectedGap across all AllocationSweep rows. Should equal SweepCorrectedGapMax — the invariant._ |
| Sweep Corrected Gap Range | Determined by priority: an empty string if the sweep corrected gap max is blank; in all other cases, the sweep corrected gap max minus the sweep corrected gap min. | _SweepCorrectedGapMax − SweepCorrectedGapMin. The allocation-invariance witness: this should be zero (up to floating-point rounding). If nonzero, the corrected gap is not allocation-free._ |
| Sweep Pooled Gap Range | An aggregated value computed across the model summary's related records. | _MAX(SweepPooledGap) − MIN(SweepPooledGap) across all AllocationSweep rows. Expected to be large (≈0.21) — the pooled gap wanders as allocation shifts._ |
| Real Study Count | The number of studies related to the model summary. | _Number of real (non-synthetic) published studies in the corpus. Retyped loop-90: was mis-declared raw with a formula, which is why the transpiler emitted no native function and 02b had to hand-write calc_model_summary_real_study_count._ |
| Avg Signal Purity Reversal | The average signal purity across the treatment rankings related to the model summary. | _Average SignalPurity across reversal studies (type A and B). Theorem predicts this must be < 0.5. Retyped loop-90 (see RealStudyCount); rewritten from SUMIFS/COUNTIFS division to AVERAGEIFS because the SUMIFS/COUNTIFS division form transpiled with a mangled cross-table alias._ |
| Avg Signal Purity Non Reversal | The average signal purity across the treatment rankings related to the model summary. | _Average SignalPurity across non-reversal studies (type C+, C-, D). Theorem predicts this must be >= 0.5 except edge cases. Retyped loop-90 (see RealStudyCount); rewritten from SUMIFS/COUNTIFS division to AVERAGEIFS (see AvgSignalPurityReversal)._ |
| Signal Purity Gap | Computed as the avg signal purity non reversal minus the avg signal purity reversal. | _Separation between reversal and non-reversal average SignalPurity. The larger this gap, the more discriminating the threshold at 0.5. Retyped loop-90 (see RealStudyCount)._ |
| Medicine Study Count | The number of the model summary's studies that are not synthetic. | _Real published studies in the medicine domain. Retyped loop-90 (see RealStudyCount)._ |
| Epidemiology Study Count | The number of the model summary's studies that are not synthetic. | _Real published studies in the epidemiology domain. Retyped loop-90 (see RealStudyCount)._ |
| Other Domain Study Count | Computed as the real study count minus the medicine study count minus the epidemiology study count. | _Real published studies outside medicine and epidemiology (sports, legal, education, social-science). Retyped loop-90 (see RealStudyCount)._ |
| Domain Diversity Note | Computed as “real=”, followed by the real study count, followed by “ studies; wave2=”, followed by the expansion wave2 study count, followed by “; eduLatent=”, followed by the education latent fraction times 100 rounded to 0 decimal place(s), followed by “%; sportsLatent=”, followed by the sports latent fraction times 100 rounded to 0 decimal place(s), followed by “%; econFlipRate=”, followed by the economics sign flip rate times 100 rounded to 0 decimal place(s), followed by “%”. ⚠︎ mechanical <!-- rulespeak:reword --> | _Human-readable domain breakdown. Witnesses corpus diversity — a prerequisite for cross-domain SignalPurity claims. Retyped loop-90 (see RealStudyCount); TEXT(...,"0%") is not a supported transpiler function, replaced with ROUND(x*100,0) + literal '%'._ |
| Synthetic Phase Count | A defined attribute. | _Number of parameter grid points in SyntheticPhase. Refreshed from vw_phase_diagram_summary by 05b-customize-data.sql._ |
| Phase Diagram Complete | True when an empty string. | _TRUE when all five DistortionType cells are populated in the synthetic phase grid. Refreshed from vw_phase_diagram_summary by 05b._ |
| Phase Taxonomy Coverage | A defined attribute. | _Type counts across the synthetic phase grid. Refreshed from vw_phase_diagram_summary by 05b._ |
| Ingestion Protocol Item Count | The number of ingestion protocol related to the model summary. | _Number of rows in IngestionProtocol — the documented contract items. Fixed loop-90 (see IngestionSummary.ProtocolItemCount for why COUNTIFS(...,"<>") is unsafe)._ |
| Corpus Passes Ingestion Contract | The value of LOOKUP("ingestion-v1", IngestionSummary[IngestionSummaryId], IngestionSummary[IngestionContractPasses]). | _Lookup: IngestionSummary.IngestionContractPasses._ |
| Ingestion Witness Note | The value of LOOKUP("ingestion-v1", IngestionSummary[IngestionSummaryId], IngestionSummary[IngestionWitnessNote]). | _Human-readable ingestion contract witness from IngestionSummary._ |
| Catalog Entry Count | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TotalCatalogEntries]). | _Total catalog rows._ |
| Pending Import Count | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CandidateCount]). | _Candidate studies queued._ |
| Ready to Encode Count | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[ReadyToEncodeCount]). | _Encode-ready candidates._ |
| Import Session Ready | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[ImportSessionReady]). | _Bulk import session readiness flag._ |
| Catalog Witness Note | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CatalogWitnessNote]). | _Import backlog witness string._ |
| Latent Type D Count | The number of treatment rankings related to the model summary. | _Type-D studies with LatentFlipPotential=TRUE._ |
| Stable Type D Count | The number of the model summary's treatment rankings that are not latent flip potential. | _Type-D studies without latent flip potential (allocation-stable at observed and counterfactual sweep)._ |
| Latent Type D Fraction | Determined by priority: an empty string if the type d count is 0; in all other cases, the latent type d count divided by the type d count. | _Fraction of Type-D studies with latent flip potential._ |
| Cross Zero Count | The number of treatment rankings related to the model summary. | _Studies whose pooled gap crosses zero under allocation sweep._ |
| Sign Flip Signal Purity Max | The largest signal purity across the treatment rankings related to the model summary. | _Maximum SignalPurity among sign-flip studies. Must stay below 0.5 for the signal-purity theorem._ |
| Economics Sign Flip Count | The number of the model summary's treatment rankings that are sign flips. | _Sign-flip count in economics domain._ |
| Sum Pooled Gap Latent D | The total pooled gap across the treatment rankings related to the model summary. | _SUM(PooledGap) among Type-D studies with latent flip potential — a bare, unwrapped SUMIFS split out as its own field because nesting a cross-table SUMIFS/AVERAGEIFS as an operand inside another IF/division expression transpiles with a mangled WHERE-clause column alias (e.g. rankings_latent_flip_potential) that errors at runtime; a bare top-level SUMIFS transpiles correctly (loop-90)._ |
| Avg Pooled Gap Latent D | Determined by priority: 0 if the latent type d count is 0; in all other cases, the sum pooled gap latent d divided by the latent type d count. | _Average PooledGap among Type-D studies with latent flip potential. Fixed loop-90 (see SumPooledGapLatentD for why the sum is split into its own field)._ |
| Sum Pooled Gap Stable D | The total pooled gap across the model summary's treatment rankings that are not latent flip potential. | _SUM(PooledGap) among allocation-stable Type-D studies — split out as a bare field for the same reason as SumPooledGapLatentD._ |
| Avg Pooled Gap Stable D | Determined by priority: 0 if the stable type d count is 0; in all other cases, the sum pooled gap stable d divided by the stable type d count. | _Average PooledGap among allocation-stable Type-D studies. Fixed loop-90 (see SumPooledGapLatentD)._ |
| Epidemiology Avg Distortion | The average allocation distortion across the treatment rankings related to the model summary. | _Mean AllocationDistortion in epidemiology studies._ |
| Education Avg Distortion | The average allocation distortion across the treatment rankings related to the model summary. | _Mean AllocationDistortion in education studies._ |
| Confounder Sign Flip Count | The number of the model summary's treatment rankings that are sign flips. | _Sign-flip count among confounder-labeled studies._ |
| Confounder Latent Only Count | The number of the model summary's treatment rankings that are latent only flips. | _Latent-only flip count among confounder-labeled studies._ |
| Collider Selection Count | Computed as the number of treatment rankings related to the model summary plus the number of treatment rankings related to the model summary. | _Studies tagged collider or selection on StratumVariables._ |
| Collider Selection Manifest Count | Computed as the number of the model summary's treatment rankings that are sign flips plus the number of the model summary's treatment rankings that are sign flips. | _Manifest sign-flips among collider/selection studies._ |
| Collider Selection Latent Only Count | Computed as the number of the model summary's treatment rankings that are latent only flips plus the number of the model summary's treatment rankings that are latent only flips. | _Latent-only flips among collider/selection studies._ |
| Explained Confounder Count | The number of treatment rankings related to the model summary. | _Count of TreatmentRankings rows where IsParadoxExplained=TRUE (should equal ConfounderSignFlipCount)._ |
| Contested or Mediator Explained Count | The number of the model summary's treatment rankings that are paradox-explained and are not adjustment appropriate. | _Count of contested or mediator sign-flip rows where IsParadoxExplained=TRUE (should be zero)._ |
| Discovery Witness Note | Computed as “sweep: latentD=”, followed by the latent type d fraction, followed by “ purityMax=”, followed by the sign flip signal purity max, followed by “ catalogExact=”, followed by the type prediction match rate, followed by “ identities=”, followed by the confounder identity count. | _Research sweep synthesis rollup (loops 61–66)._ |
| Type Prediction Match Count | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMatchCount]). | _Lookup: CorpusCatalogSummary.TypePredictionMatchCount._ |
| Type Prediction Mismatch Count | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMismatchCount]). | _Lookup: CorpusCatalogSummary.TypePredictionMismatchCount._ |
| Type Prediction Match Rate | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMatchRate]). | _Lookup: CorpusCatalogSummary.TypePredictionMatchRate._ |
| Sign Flip Prediction Match Rate | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[SignFlipPredictionMatchRate]). | _Lookup: CorpusCatalogSummary.SignFlipPredictionMatchRate._ |
| Catalog Prediction Witness Note | The value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CatalogPredictionWitnessNote]). | _Lookup: CorpusCatalogSummary.CatalogPredictionWitnessNote._ |
| High Imbalance Sign Flip Threshold | A defined attribute. | _max_stratum_imbalance cutoff for geometry-controlled domain screening (loop-66). Set from corpus median by customize SQL._ |
| Economics High Imbalance Sign Flip Count | A defined attribute. | _Sign-flip count among economics studies with max_stratum_imbalance >= threshold._ |
| Epidemiology High Imbalance Sign Flip Rate | A defined attribute. | _Sign-flip rate among high-imbalance epidemiology studies._ |
| Legal High Imbalance Sign Flip Rate | A defined attribute. | _Sign-flip rate among high-imbalance legal studies._ |
| Sports High Imbalance Sign Flip Rate | A defined attribute. | _Sign-flip rate among high-imbalance sports studies._ |
| C Plus Avg Distortion | The average allocation distortion across the treatment rankings related to the model summary. | _Mean AllocationDistortion among Type-C+ studies._ |
| C Minus Avg Distortion | The average allocation distortion across the treatment rankings related to the model summary. | _Mean AllocationDistortion among Type-C- studies._ |
| Type D Avg Distortion | The average allocation distortion across the treatment rankings related to the model summary. | _Mean AllocationDistortion among Type-D studies._ |
| Sweep Fragile Count | The number of treatment rankings related to the model summary. | _Count of TreatmentRankings with IsSweepFragile=TRUE._ |
| Expansion Wave1 Economics Expected a Count | The number of the model summary's candidate study catalog that are imported; have a domain of “economics”; and have a expected distortion type of “A”. | _Imported expansion-wave-1 economics catalog rows tagged Expected A._ |
| Expansion Wave1 Economics Expected AD Count | The number of the model summary's candidate study catalog that are imported; have a domain of “economics”; have a expected distortion type of “A”; and have a observed distortion type of “D”. | _Expansion-wave-1 economics Expected-A imports observed as Type D._ |
| Economics Expected a Mismatch Rate | Determined by priority: an empty string if the expansion wave1 economics expected a count is 0; in all other cases, the expansion wave1 economics expected AD count divided by the expansion wave1 economics expected a count. | _Fraction of expansion-wave-1 economics Expected-A imports observed as Type D._ |
| Unanimous Sign Flip Count | The number of the model summary's treatment rankings that are stratum-unanimous. | _Sign-flip studies with unanimous stratum direction (IsSignFlip AND IsStratumUnanimous)._ |
| Max Study Sweep Corrected Gap Range | The largest sweep corrected gap range across the sweep study summary related to the model summary. | _MAX(SweepStudySummary.SweepCorrectedGapRange) — must stay below 0.0001 for CorrectedGap invariance theorem._ |
| Corrected Gap Invariant Fail Count | The number of sweep study summary related to the model summary. | _Count of SweepStudySummary rows where SweepCorrectedGapRange >= 0.0001._ |
| False Positive Explained Count | The number of the model summary's false positive explaineds. | _IsParadoxExplained=TRUE rows that are not confounder manifest sign-flips — must be 0 for explained↔confounder theorem._ |
| Unexplained Confounder Sign Flip Count | The number of the model summary's treatment rankings that are not paradox-explained and have a stratum causal role of “confounder”. | _Confounder sign-flips with IsParadoxExplained=FALSE — must be 0 for explained↔confounder theorem._ |
| Theorem Count | The number of the model summary's conclusions that have a status of “witnessed”. | _Count of witnessed Conclusions with Category=corpus-theorem (portfolio rollup for loop-76; category renamed from theorem in loop-91)._ |
| Education Latent Fraction | Determined by priority: an empty string if the model summary has no treatment rankings that have a distortion type of “D”; in all other cases, the number of the model summary's treatment rankings that are latent only flips and have a distortion type of “D” divided by the number of the model summary's treatment rankings that have a distortion type of “D”. | _Fraction of education Type-D studies with LatentFlipPotential=TRUE._ |
| Sports Latent Fraction | Determined by priority: an empty string if the model summary has no treatment rankings that have a distortion type of “D”; in all other cases, the number of the model summary's treatment rankings that are latent only flips and have a distortion type of “D” divided by the number of the model summary's treatment rankings that have a distortion type of “D”. | _Fraction of sports Type-D studies with LatentFlipPotential=TRUE._ |
| Economics Sign Flip Rate | Determined by priority: an empty string if the model summary has no treatment rankings; in all other cases, the number of the model summary's treatment rankings that are sign flips divided by the number of treatment rankings related to the model summary. | _Manifest sign-flip rate among economics studies._ |
| Education Type D Count | The number of the model summary's treatment rankings that have a distortion type of “D”. | _Type-D studies in education domain._ |
| Education Latent D Count | The number of the model summary's treatment rankings that are latent flip potential and have a distortion type of “D”. | _Education Type-D studies with LatentFlipPotential._ |
| Sports Type D Count | The number of the model summary's treatment rankings that have a distortion type of “D”. | _Type-D studies in sports domain._ |
| Sports Latent D Count | The number of the model summary's treatment rankings that are latent flip potential and have a distortion type of “D”. | _Sports Type-D studies with LatentFlipPotential._ |
| Economics Study Count | The number of the model summary's studies that are not synthetic. | _Real economics studies in corpus._ |
| Expansion Wave2 Study Count | The number of the model summary's candidate study catalog that are imported. | _Studies imported in expansion wave 2._ |
| Confounder Identity Count | The number of confounder identities related to the model summary. | _Canonical ConfounderIdentity archetypes in ontology (loop-80)._ |
| Mapped Stratum Variable Count | The number of stratum variable identity maps related to the model summary. | _Stratum variables with an identity map row._ |
| Unmapped Stratum Variable Count | Computed as the number of stratum variables related to the model summary minus the mapped stratum variable count. | _Stratum variables lacking identity map (should be 0)._ |
| Age Identity Manifest Flip Rate | Computed as the value of LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[ManifestFlipRate]). | _Manifest flip rate for id-age-composition cluster (loop-81)._ |
| Age Identity Study Count | Computed as the value of LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[StudyCount]). | _Real-study count in id-age-composition cluster (loop-81)._ |
| Age Identity Latent Fraction Among Type D | Computed as the value of LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[LatentFractionAmongTypeD]). | _Type-D latent fraction for id-age-composition cluster (loop-81)._ |
| Severity Identity Latent Fraction Among Type D | Computed as the value of LOOKUP("id-disease-severity", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[LatentFractionAmongTypeD]). | _Type-D latent fraction for id-disease-severity cluster (loop-81)._ |
| Identity Map Coverage Rate | Determined by priority: an empty string if the real study count is 0; in all other cases, the mapped stratum variable count divided by the real study count. | _Fraction of real-study StratumVariables with a ConfounderIdentity map (loop-81 customize SQL)._ |
| Identity Cluster Witness Note | A defined attribute. | _Loop-80 identity layer witness rollup (customize SQL)._ |
| Severity Medicine Manifest Flip Rate | Computed as the value of LOOKUP("cell-id-disease-severity-x-medicine", IdentityDomainCells[CellId], IdentityDomainCells[ManifestFlipRate]). | _Severity identity manifest flip rate in medicine domain._ |
| Severity Epi Manifest Flip Count | Computed as the value of LOOKUP("cell-id-disease-severity-x-epidemiology", IdentityDomainCells[CellId], IdentityDomainCells[ManifestFlipCount]). | _Severity identity manifest flip count in epidemiology domain._ |
| Identity Domain Cell Count | The number of identity domain cells related to the model summary. | _Number of identity×domain cells._ |
| Selection Frailty Manifest Flip Count | Computed as the value of LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]). | _Manifest flip count for selection-frailty identity._ |
| Selection Frailty Study Count | Computed as the value of LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]). | _Study count for selection-frailty identity cluster._ |
| Collider Identity Manifest Flip Rate | Computed as the value of LOOKUP("cluster-id-collider-proxy", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipRate]). | _Manifest flip rate for collider-proxy identity._ |
| Geographic Type D Fraction | Computed as the value of IF(LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])=0, "", LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[TypeDCount]) / LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])). | _Type-D fraction for geographic-composition identity._ |
| Severity Drift Direction | Computed as the value of LOOKUP("id-disease-severity", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). | _loop-92: ConfounderDistortionTimeline.DriftDirection for id-disease-severity (severity-case-mix archetype), valid-time Type-D drift. Overridden in 02b-customize-functions.sql: native transpiler mistranslates LOOKUP(constant, Table[NonPKColumn], Table[TargetColumn]) into a lookup keyed on the table's PK instead of the specified match column._ |
| Geographic Drift Direction | Computed as the value of LOOKUP("id-geographic-composition", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). | _loop-92: ConfounderDistortionTimeline.DriftDirection for id-geographic-composition (geography archetype), valid-time Type-D drift. Overridden in 02b-customize-functions.sql: native transpiler mistranslates LOOKUP(constant, Table[NonPKColumn], Table[TargetColumn]) into a lookup keyed on the table's PK instead of the specified match column._ |
| Situational Drift Direction | Computed as the value of LOOKUP("id-situational-context", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). | _loop-92: ConfounderDistortionTimeline.DriftDirection for id-situational-context (sports-situation archetype), valid-time Type-D drift. Overridden in 02b-customize-functions.sql: native transpiler mistranslates LOOKUP(constant, Table[NonPKColumn], Table[TargetColumn]) into a lookup keyed on the table's PK instead of the specified match column._ |
| Age Drift Direction | Computed as the value of LOOKUP("id-age-composition", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). | _loop-92: ConfounderDistortionTimeline.DriftDirection for id-age-composition (demographic-composition archetype), valid-time Type-D drift. Overridden in 02b-customize-functions.sql: native transpiler mistranslates LOOKUP(constant, Table[NonPKColumn], Table[TargetColumn]) into a lookup keyed on the table's PK instead of the specified match column._ |
| Institutional Drift Direction | Computed as the value of LOOKUP("id-institutional-unit", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). | _loop-92: ConfounderDistortionTimeline.DriftDirection for id-institutional-unit (organizational-unit archetype), valid-time Type-D drift. Overridden in 02b-customize-functions.sql: native transpiler mistranslates LOOKUP(constant, Table[NonPKColumn], Table[TargetColumn]) into a lookup keyed on the table's PK instead of the specified match column._ |
| Socioeconomic Drift Direction | Computed as the value of LOOKUP("id-socioeconomic-status", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). | _loop-92: ConfounderDistortionTimeline.DriftDirection for id-socioeconomic-status (ses-income archetype), valid-time Type-D drift. Overridden in 02b-customize-functions.sql: native transpiler mistranslates LOOKUP(constant, Table[NonPKColumn], Table[TargetColumn]) into a lookup keyed on the table's PK instead of the specified match column._ |
| Domain Flip Gap Survives Geometry Control | True when all of the following hold: the economics high imbalance sign flip count is 0 and the epidemiology high imbalance sign flip rate is greater than 0.15. | _TRUE when the economics-vs-epidemiology sign-flip-rate gap for H-domain-flip-geometry-controlled survives after restricting to high-imbalance studies (loop-90 native promotion of the former 02b hand function)._ |
| Corpus Pattern Superseded Fail Count | Computed as the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed. | _Count of DiscoveryFindings rows for the 6 superseded-pattern hypotheses (H-econ-zero, H-domain-dist, H-catalog-flip-prediction, H-domain-flip-geometry-controlled, H-econ-encoding-selection, H-domain-profiles-stable) where IsConfirmed=FALSE. Six separate COUNTIFS summed with '+' because this rulebook's formula vocabulary has no IN-list/pipe-delimited OR criterion for COUNTIFS (loop-90 native promotion of the former 02b hand function)._ |
| Expansion Wave3 Discovery Note | Computed as “superseded=”, followed by the corpus pattern superseded fail count, followed by “; econFlips=”, followed by the economics sign flip count, followed by “; flipPred=”, followed by the sign flip prediction match rate, followed by “; catalogExact=”, followed by the type prediction match rate, followed by “; theorems=”, followed by the theorem count. | _Expansion-wave-3 supersession-audit synthesis rollup (loop-78, promoted to native loop-90)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Reversal Count ƒ | Non Reversal Count ƒ | Study Count ƒ | Explained Count ƒ | Total Paradox Strength ƒ | Avg Paradox Strength ƒ | Type a Count ƒ | Danger Tier Count ƒ | Caution Tier Count ƒ | Safe Tier Count ƒ | Type B Count ƒ | Type D Count ƒ | Type C Plus Count ƒ | Type C Minus Count ƒ | Type a Fraction ƒ | Distortion Taxonomy Coverage ƒ | Distortion Only Count ƒ | C Amplification Count ƒ | C Compression Count ƒ | Avg Signal Purity ƒ | Sweep Corrected Gap Max ƒ | Sweep Corrected Gap Min ƒ | Sweep Corrected Gap Range ƒ | Sweep Pooled Gap Range ƒ | Real Study Count ƒ | Avg Signal Purity Reversal ƒ | Avg Signal Purity Non Reversal ƒ | Signal Purity Gap ƒ | Medicine Study Count ƒ | Epidemiology Study Count ƒ | Other Domain Study Count ƒ | Domain Diversity Note ƒ | Synthetic Phase Count | Phase Diagram Complete | Phase Taxonomy Coverage | Ingestion Protocol Item Count ƒ | Corpus Passes Ingestion Contract ƒ | Ingestion Witness Note ƒ | Catalog Entry Count ƒ | Pending Import Count ƒ | Ready to Encode Count ƒ | Import Session Ready ƒ | Catalog Witness Note ƒ | Latent Type D Count ƒ | Stable Type D Count ƒ | Latent Type D Fraction ƒ | Cross Zero Count ƒ | Sign Flip Signal Purity Max ƒ | Economics Sign Flip Count ƒ | Sum Pooled Gap Latent D ƒ | Avg Pooled Gap Latent D ƒ | Sum Pooled Gap Stable D ƒ | Avg Pooled Gap Stable D ƒ | Epidemiology Avg Distortion ƒ | Education Avg Distortion ƒ | Confounder Sign Flip Count ƒ | Confounder Latent Only Count ƒ | Collider Selection Count ƒ | Collider Selection Manifest Count ƒ | Collider Selection Latent Only Count ƒ | Explained Confounder Count ƒ | Contested or Mediator Explained Count ƒ | Discovery Witness Note ƒ | Type Prediction Match Count ƒ | Type Prediction Mismatch Count ƒ | Type Prediction Match Rate ƒ | Sign Flip Prediction Match Rate ƒ | Catalog Prediction Witness Note ƒ | High Imbalance Sign Flip Threshold | Economics High Imbalance Sign Flip Count | Epidemiology High Imbalance Sign Flip Rate | Legal High Imbalance Sign Flip Rate | Sports High Imbalance Sign Flip Rate | C Plus Avg Distortion ƒ | C Minus Avg Distortion ƒ | Type D Avg Distortion ƒ | Sweep Fragile Count ƒ | Expansion Wave1 Economics Expected a Count ƒ | Expansion Wave1 Economics Expected AD Count ƒ | Economics Expected a Mismatch Rate ƒ | Unanimous Sign Flip Count ƒ | Max Study Sweep Corrected Gap Range ƒ | Corrected Gap Invariant Fail Count ƒ | False Positive Explained Count ƒ | Unexplained Confounder Sign Flip Count ƒ | Theorem Count ƒ | Education Latent Fraction ƒ | Sports Latent Fraction ƒ | Economics Sign Flip Rate ƒ | Education Type D Count ƒ | Education Latent D Count ƒ | Sports Type D Count ƒ | Sports Latent D Count ƒ | Economics Study Count ƒ | Expansion Wave2 Study Count ƒ | Confounder Identity Count ƒ | Mapped Stratum Variable Count ƒ | Unmapped Stratum Variable Count ƒ | Age Identity Manifest Flip Rate ƒ | Age Identity Study Count ƒ | Age Identity Latent Fraction Among Type D ƒ | Severity Identity Latent Fraction Among Type D ƒ | Identity Map Coverage Rate ƒ | Identity Cluster Witness Note | Severity Medicine Manifest Flip Rate ƒ | Severity Epi Manifest Flip Count ƒ | Identity Domain Cell Count ƒ | Selection Frailty Manifest Flip Count ƒ | Selection Frailty Study Count ƒ | Collider Identity Manifest Flip Rate ƒ | Geographic Type D Fraction ƒ | Severity Drift Direction ƒ | Geographic Drift Direction ƒ | Situational Drift Direction ƒ | Age Drift Direction ƒ | Institutional Drift Direction ƒ | Socioeconomic Drift Direction ƒ | Domain Flip Gap Survives Geometry Control ƒ | Corpus Pattern Superseded Fail Count ƒ | Expansion Wave3 Discovery Note ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| simpsons-paradox-v1 | 89 | 153 | 242 | 85 | 3.32859356515711 | 0.01375451886428558 | 79 | 89 | 15 | 138 | 10 | 138 | 8 | 7 | 0.32644628099173556 | A:79 B:10 C+:8 C-:7 D:138 | 15 | 8 | 7 | — | 0.0 | 0.0 | 0.0 | 0.0 | 290 | — | — | 0.0 | 47 | 46 | 197 | real=290 studies; wave2=; eduLatent=0%; sportsLatent=0%; econFlipRate=0% | — | — | — | 17 | — | — | — | — | — | — | — | — | — | 0.0 | — | — | — | 0.0 | 0.0 | 5.210535331210709 | 0.0 | — | — | — | — | — | — | — | 85 | 0 | sweep: latentD=0 purityMax= catalogExact= identities=19 | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | 0.0 | 0 | 0 | 0 | — | — | — | — | — | — | — | — | — | — | 19 | 238 | — | — | — | — | — | 0.8206896551724138 | — | — | — | 8 | — | — | — | — | — | — | — | — | — | — | false | — | superseded=; econFlips=; flipPred=; catalogExact=; theorems= |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Stratum Variable** | A stratum variable is identified by its name and is related to a study. | — |
| Name | The same as its stratum variable ID. | _Display label._ |
| Study | A defined attribute. | _FK to the parent Study._ |
| Variable Name | A defined attribute. | _The name of the stratifying variable (e.g. stone_size, department, age_group)._ |
| Causal Role | A defined attribute. | _The variable's causal role: 'confounder' (affects both assignment and outcome), 'mediator' (downstream of treatment), 'contested' (causal role disputed), 'unknown'._ |
| Affects Treatment Assignment | True when an empty string. | _TRUE if this variable causally influences which treatment a patient receives. Required for confounding._ |
| Affects Outcome | True when an empty string. | _TRUE if this variable causally influences the outcome independently of treatment. Required for confounding._ |
| Is Confounder | True when all of the following hold: the affects treatment assignment flag is set; the affects outcome flag is set; and the causal role is “confounder”. | _TRUE when AffectsTreatmentAssignment AND AffectsOutcome AND CausalRole = 'confounder'. A confounder is the classic driver of Simpson's Paradox._ |
| Mechanism Note | A defined attribute. | _Plain-language description of how this variable creates the confounding: why it affects both assignment and outcome._ |
| Conditioning Risk | A defined attribute. | _The causal hazard posed by conditioning on this variable. Values: confounder (safe to condition — removes bias), mediator (conditioning blocks the causal path of interest — harmful), collider (conditioning opens a spurious backdoor — harmful), proxy (conditioning on a noisy proxy of the true confounder — risky), none (no conditioning risk identified). NULL means unclassified._ |
| Confounder Identity | The value of LOOKUP(StratumVariableId, StratumVariableIdentityMaps[StratumVariable], StratumVariableIdentityMaps[ConfounderIdentity]). | _Canonical cross-study identity via StratumVariableIdentityMaps (loop-80)._ |
| Annotation Commit Hash | A defined attribute. | _Full git SHA of the commit that first introduced this row's CausalRole/MechanismNote — derived via `git log -S` pickaxe search on this row's StratumVariableId (loop-98 audit-trail backfill). Real repo history, not a hand-entered label._ |
| Annotation Commit Date | A defined attribute. | _ISO date (YYYY-MM-DD) of AnnotationCommitHash._ |
| Annotation Commit Subject | A defined attribute. | _Git commit subject line of AnnotationCommitHash — the loop/change that landed this row's causal-role judgment call._ |
| Causal Role Ever Revised | True when an empty string. | _TRUE if this row's CausalRole value differs across any two points in its git history (a real reclassification); FALSE if the value has been identical since AnnotationCommitHash. Computed once at loop-97 backfill via full-history diff, not re-derived live — re-run the backfill script after any future CausalRole edit to keep this accurate._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Variable Name | Causal Role | Affects Treatment Assignment | Affects Outcome | Is Confounder ƒ | Mechanism Note | Conditioning Risk | Confounder Identity ƒ | Annotation Commit Hash | Annotation Commit Date | Annotation Commit Subject | Causal Role Ever Revised |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986-stone-size | stone_size | confounder | true | true | true | Large kidney stones were preferentially assigned to Treatment A (the more aggressive procedure), while small stones more often received Treatment B. Independently, large stones have lower baseline cure rates regardless of treatment. This dual influence — on both assignment and on outcome — is what drives the pooled reversal. | confounder | — | b96e0fe6e3402d85b16e9772518d9241c64c1b1e | 2026-06-27 | loop-05: StratumVariables + IsParadoxExplained — the DAG witnesses its own explanation | false |
| berkeley-1973-department | department | contested | true | true | false | Department choice correlates with both gender (women applied disproportionately to competitive departments) and admission rate (competitive departments admit fewer applicants regardless of gender). However, department choice may itself be downstream of gender — if women systematically self-select into harder departments due to societal factors, then department is a mediator, not a confounder. The causal role is genuinely contested in the literature. IsConfounder=FALSE because CausalRole='contested', not because the flags are false. | confounder | — | 29337f5cd3855ee5aa53d969d59a67994458059b | 2026-06-27 | loop-10: ModelSummary — the DAG witnesses its own epistemic state | false |
| kidney-balanced-stone-size | stone_size | confounder | false | true | false | In this counterfactual, stone size still affects outcome (hard cases have lower success rates) but does NOT affect treatment assignment — both treatments receive exactly 50% of their cases in each stratum. Because treatment assignment is now independent of stone size, no confounding occurs and AllocationBias=0 everywhere. IsConfounder=FALSE (AffectsTreatmentAssignment=false). The reversal is impossible by construction. | confounder | — | 49f01e7cafcdb6b529db5743081ee7b32d708b01 | 2026-06-27 | loop-15: ReversalThreshold — intensity and margin witness paradox robustness vs fragility | false |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Treatment Ranking** | A treatment ranking is identified by its name and is related to a study. | — |
| Name | The same as its treatment ranking ID. | _Display label._ |
| Study | A defined attribute. | _FK to the parent Study._ |
| Treatment a | A defined attribute. | _Label for the first treatment in the comparison (matches Treatments.TreatmentLabel)._ |
| Treatment B | A defined attribute. | _Label for the second treatment in the comparison._ |
| Total Cases a | The total cases across the case cells related to the treatment ranking. | _Total cases for TreatmentA across all strata in this study._ |
| Total Successes a | The total successes across the case cells related to the treatment ranking. | _Total successes for TreatmentA across all strata._ |
| Pooled Rate a | Determined by priority: an empty string if the total cases a is 0; in all other cases, the total successes a divided by the total cases a. | _Pooled success rate for TreatmentA: TotalSuccessesA / TotalCasesA._ |
| Total Cases B | The total cases across the case cells related to the treatment ranking. | _Total cases for TreatmentB across all strata._ |
| Total Successes B | The total successes across the case cells related to the treatment ranking. | _Total successes for TreatmentB across all strata._ |
| Pooled Rate B | Determined by priority: an empty string if the total cases b is 0; in all other cases, the total successes b divided by the total cases b. | _Pooled success rate for TreatmentB: TotalSuccessesB / TotalCasesB._ |
| Pooled Winner | Determined by priority: an empty string if at least one of the following holds: the pooled rate a is blank or the pooled rate b is blank; “tie” if the absolute value of the pooled rate a minus the pooled rate b is less than 0.0000001; the treatment a if the pooled rate a is greater than the pooled rate b; in all other cases, the treatment b. | _Which treatment wins when strata are ignored. Returns tie when pooled rates are equal within floating-point tolerance._ |
| Stratum Count | The number of stratum summaries related to the treatment ranking. | _Number of strata in this study. Counted from StratumSummaries filtered to TreatmentA rows (one row per stratum)._ |
| Strata Won by a | The number of stratum summaries related to the treatment ranking. | _Number of strata where A wins: count StratumSummaries rows whose TreatmentLabel=TreatmentA AND StratumWinner=TreatmentA. These are the one-per-stratum sentinel rows._ |
| Strata Won by B | The number of stratum summaries related to the treatment ranking. | _Number of strata where B wins: count StratumSummaries rows whose TreatmentLabel=TreatmentA AND StratumWinner=TreatmentB._ |
| Per Stratum Winner | Determined by priority: the treatment a if the strata won by a is the stratum count; the treatment b if the strata won by b is the stratum count; in all other cases, “none”. | _The treatment that wins in every stratum — 'A' if StrataWonByA = StratumCount, 'B' if StrataWonByB = StratumCount, else 'none' (no unanimous per-stratum winner)._ |
| Is Stratum Unanimous | True when at least one of the following holds: the strata won by a is the stratum count or the strata won by b is the stratum count. | _TRUE when one treatment wins every stratum (StrataWonByA = StratumCount OR StrataWonByB = StratumCount). Maps A/B policy split: unanimous → stratify-immediately geometry; heterogeneous → investigate-confounder._ |
| Is Reversal | True when the sign flip flag is set. | _TRUE when the equal-weight pooled signal (WeightedStratumGapSum) and the actual pooled signal (SignedPooledGap) point in opposite directions — allocation has flipped the direction of the aggregate conclusion. This is Simpson's Paradox as a derived fact._ |
| Confounders in Study | The number of the treatment ranking's stratum variables that are confounders. | _Count of StratumVariables in this study whose IsConfounder = TRUE. When > 0, the paradox has a causal explanation._ |
| Is Paradox Explained | True when all of the following hold: the reversal flag is set and the confounders in study is greater than 0. | _TRUE when IsReversal is present AND at least one confirmed confounder exists in the study._ |
| Pooled Gap | Determined by priority: an empty string if the pooled rate a is blank; in all other cases, the absolute value of the pooled rate a minus the pooled rate b. | _Absolute difference between the two pooled rates: \|PooledRateA - PooledRateB\|. The size of the aggregate misleading signal._ |
| Strata Won by Loser | Determined by priority: the strata won by b if the pooled winner is the treatment a; in all other cases, the strata won by a. | _Number of strata won by the pooled loser — the counter-signal. For full reversals this equals StratumCount; for partial paradoxes it is between 0 and StratumCount._ |
| Paradox Strength | Determined by priority: an empty string if the stratum count is 0; in all other cases, the pooled gap times the strata won by loser divided by the stratum count. | _Scalar severity of the paradox: PooledGap × (StrataWonByLoser / StratumCount). Zero when no strata go against the pooled winner. Positive for partial paradoxes. Maximum when every stratum contradicts the pooled result._ |
| Pooled Rate From Weights a | The total weighted stratum rate across the stratum summaries related to the treatment ranking. | _Pooled rate for TreatmentA reconstructed as a weighted average of stratum rates: SUM(WeightedStratumRate) across all stratum rows for TreatmentA. Must match PooledRateA — this witnesses the mechanism equation: the pooled rate IS a weighted average of stratum rates, weighted by StratumFraction._ |
| Pooled Rate From Weights B | The total weighted stratum rate across the stratum summaries related to the treatment ranking. | _Pooled rate for TreatmentB reconstructed as a weighted average. Must match PooledRateB. If it does, the mechanism equation is verified: reversal is purely a consequence of differential weighting._ |
| Reversal Intensity | Determined by priority: an empty string if the stratum count is 0; in all other cases, the strata won by loser divided by the stratum count. | _StrataWonByLoser / StratumCount: the fraction of strata that go against the pooled winner. Zero for no paradox, 1.0 for full reversal, between 0 and 1 for partial. This is the allocation-side measure of how deeply the confounding has penetrated the stratified view._ |
| Threshold Margin | Determined by priority: an empty string if the stratum count is 0; in all other cases, the reversal intensity minus 0.5. | _ReversalIntensity minus 0.5: positive when more than half the strata go against the pooled winner (reversal is robust), zero at the tipping point (exactly half), negative when fewer than half oppose the pooled winner (reversal is fragile or absent). A study with ThresholdMargin > 0 is robustly paradoxical; one with ThresholdMargin < 0 has a weak or absent paradox._ |
| Signed Pooled Gap | Determined by priority: an empty string if the pooled rate a is blank; in all other cases, the pooled rate a minus the pooled rate b. | _Signed difference between pooled rates: PooledRateA minus PooledRateB. Positive = A wins pooled; negative = B wins pooled. Unlike PooledGap (which is absolute), this preserves direction — essential for detecting sign flips between the equal-weight and actual pooled signals._ |
| Weighted Stratum Gap Sum | The total weighted stratum gap across the stratum summaries related to the treatment ranking. | _Sum of WeightedStratumGap (= StratumGap × StratumFraction) across all StratumSummaries rows where TreatmentLabel = TreatmentA for this study. This is the equal-weight pooled gap — the gap the pooled analysis would produce if allocation were perfectly balanced across strata. When this has the opposite sign to SignedPooledGap, the allocation has not merely compressed the signal: it has flipped it entirely._ |
| Is Sign Flip | True when the signed pooled gap is less than 0 if the weighted stratum gap sum is greater than 0, in all other cases the signed pooled gap is greater than 0. | _TRUE when WeightedStratumGapSum and SignedPooledGap have opposite signs. Same condition as IsReversal; retained as the coordinate-level name in the DAG._ |
| Allocation Distortion | Determined by priority: an empty string if the weighted stratum gap sum is blank; in all other cases, the absolute value of the weighted stratum gap sum minus the signed pooled gap. | _The magnitude of how far the allocation has bent the pooled signal: \|WeightedStratumGapSum − SignedPooledGap\|. Zero means the allocation is neutral — the pooled analysis faithfully represents the equal-weight stratum evidence. A large AllocationDistortion means the allocation is doing most of the work: the pooled number is mostly noise from how cases were assigned, not signal about which treatment is better. This measure does NOT require a sign flip to be nonzero — it captures any allocation-induced distortion, not just reversals._ |
| Distortion Type | Determined by priority: an empty string if the allocation distortion is blank; “A” if the stratum unanimous flag is set, in all other cases “B” if the sign flip flag is set; “C+” if all of the following hold: the sign flip flag is not set; the allocation distortion is greater than 0.01; and the absolute value of the signed pooled gap is greater than the absolute value of the corrected gap plus 0.001; “C-” if all of the following hold: the sign flip flag is not set; the allocation distortion is greater than 0.01; and the absolute value of the signed pooled gap is less than the absolute value of the corrected gap minus 0.001; in all other cases, “D”. | _Geometric classification (five types A/B/C+/C-/D). Sign-flip types: A = unanimous stratum direction (IsStratumUnanimous); B = heterogeneous stratum directions. Non-flip: C+/C-/D by distortion ratio._ |
| Policy Implication | Determined by priority: an empty string if the distortion type is blank; “stratify-immediately” if the distortion type is “A”; “investigate-confounder” if the distortion type is “B”; “check-allocation-bias” if at least one of the following holds: the distortion type is “C+” or the distortion type is “C-”; in all other cases, “pooled-analysis-trustworthy”. | _The researcher action implied by the geometric classification. Derived from DistortionType: type A (full reversal) → 'stratify-immediately' — the pooled conclusion is directionally wrong; do not act on it without stratifying. Type B (partial sign-flip) → 'investigate-confounder' — the equal-weight signal opposes the pooled signal, but the per-stratum picture is mixed; the causal mechanism needs examination before trusting either estimate. Type C (compression without flip) → 'check-allocation-bias' — the pooled winner is probably correct but the effect size is distorted; report adjusted or standardized margins rather than the raw pooled gap. Type D (neutral) → 'pooled-analysis-trustworthy' — allocation is not materially distorting the signal; the pooled conclusion is safe with respect to this stratification._ |
| Corrected Gap | The same as its weighted stratum gap sum. | _The allocation-corrected treatment gap: WeightedStratumGapSum, i.e. what SignedPooledGap would be if allocation were equal across strata. Positive means A is favoured in the corrected world; negative means B is favoured._ |
| Corrected Winner | Determined by priority: an empty string if the corrected gap is blank; “tie” if the absolute value of the corrected gap is less than 0.0001; the treatment a if the corrected gap is greater than 0; the treatment b if the corrected gap is less than 0; in all other cases, “tie”. | _Which treatment wins once allocation bias is removed. Derived from CorrectedGap: positive → TreatmentA; negative → TreatmentB; near-zero → tie._ |
| Corrected Vs Pooled Agreement | True when the corrected winner is the pooled winner. | _TRUE when the allocation-corrected winner matches the pooled winner. FALSE when removing allocation bias would change which treatment appears to win — the machine-readable definition of a reversal recovery._ |
| Corrected Policy Implication | Determined by priority: an empty string if the distortion type is blank; “use-corrected-winner” if the distortion type is “A”; “use-corrected-winner-with-caution” if the distortion type is “B”; “check-allocation-bias” if at least one of the following holds: the distortion type is “C+” or the distortion type is “C-”; in all other cases, “pooled-analysis-trustworthy”. | _The allocation-aware researcher action: what to do when the corrected verdict is available. Derived from DistortionType and CorrectedWinner together, making the instrument self-consistent with Reversal Recovery (loop-27). Type A (full sign-flip, unanimous per-stratum reversal): CorrectedWinner is the true signal — 'use-corrected-winner'. The pooled analysis was directionally wrong; act on CorrectedWinner, not PooledWinner. Type B (partial sign-flip, non-unanimous): CorrectedWinner points against the pooled signal but strata disagree among themselves — 'use-corrected-winner-with-caution'. Trust the corrected direction but acknowledge residual uncertainty. Type C (compression, no sign flip): PooledWinner is directionally correct; the distortion is in the magnitude, not the direction — 'check-allocation-bias'. Same as PolicyImplication. Type D (neutral): allocation is not materially distorting the signal — 'pooled-analysis-trustworthy'. Same as PolicyImplication. For Types C and D, CorrectedPolicyImplication and PolicyImplication always agree; for Types A and B, CorrectedPolicyImplication supersedes PolicyImplication with the allocation-corrected verdict._ |
| Allocation Direction | Determined by priority: an empty string if the corrected gap is blank; “reversal” if the sign flip flag is set; “amplification” if the absolute value of the signed pooled gap is greater than the absolute value of the corrected gap plus 0.001; “compression” if the absolute value of the signed pooled gap is less than the absolute value of the corrected gap minus 0.001; in all other cases, “neutral”. | _Whether the allocation is reversing, amplifying, or compressing the true treatment signal (CorrectedGap). 'reversal': allocation changed the sign of the pooled gap relative to CorrectedGap — worst case; pooled winner is wrong (types A and B). 'amplification': allocation inflated the pooled gap beyond CorrectedGap in the same direction — pooled winner is correct but effect size is overstated (type C+). 'compression': allocation shrank the pooled gap below CorrectedGap in the same direction — pooled winner is correct but effect size is understated (type C-). 'neutral': allocation had negligible effect on the pooled gap (type D). Policy consequences: reversal → wrong decision; amplification → overconfidence; compression → underconfidence / premature abandonment; neutral → trustworthy._ |
| Signal Purity | Determined by priority: an empty string if the corrected gap is blank; 1 if the absolute value of the corrected gap plus the allocation distortion is 0; in all other cases, the absolute value of the corrected gap divided by the absolute value of the corrected gap plus the allocation distortion. | _The fraction of total observed variation (\|CorrectedGap\| + AllocationDistortion) that is genuine treatment signal rather than allocation noise. SignalPurity = \|CorrectedGap\| / (\|CorrectedGap\| + AllocationDistortion). Range [0,1]: 1.0 = allocation contributed nothing (type D); 0 = corrected gap is zero (pure noise). Critical threshold is 0.5: SignalPurity < 0.5 means allocation noise exceeds true signal. The signal-purity theorem (loop-44): AllocationDirection='reversal' → SignalPurity < 0.5. Equivalently: a sign flip requires the confound to produce more distortion than the treatment produced signal. This is the mechanistic account of why reversals happen: not study-design accidents but algebraic necessities._ |
| Pooled Gap Crosses Zero | True when the value of LOOKUP(Study, SweepStudySummary[SweepStudyId], SweepStudySummary[PooledGapCrossesZero]). | _Lookup: SweepStudySummary.PooledGapCrossesZero via Study. TRUE when reweighting allocation would change the sign of the pooled gap._ |
| Sweep Pooled Gap Range | Computed as the value of LOOKUP(Study, SweepStudySummary[SweepStudyId], SweepStudySummary[SweepPooledGapRange]). | _Lookup: SweepStudySummary.SweepPooledGapRange via Study. Width of pooled-gap wander under allocation sweep._ |
| Latent Flip Potential | True when all of the following hold: the distortion type is “D” and the pooled gap crosses zero is true. | _TRUE when DistortionType=D but PooledGapCrossesZero=TRUE — SAFE at observed allocation but flip-capable under counterfactual reweighting._ |
| Allocation Fragility | Determined by priority: 0 if at least one of the following holds: the sweep pooled gap range is blank; the pooled gap is blank; or the pooled gap is 0; in all other cases, the sweep pooled gap range divided by the absolute value of the pooled gap. | _SweepPooledGapRange divided by \|PooledGap\|. High values mean small observed effect but wide counterfactual wander. Fixed loop-90: this rulebook's IF(x="","",...) blank-on-degenerate idiom transpiles to a bare ''::numeric cast that errors at runtime the moment a live row genuinely has PooledGap=0 (surfaced only once _erb_tr_metrics, which masked this row, was eliminated). Returns 0 for the degenerate case instead — see TreatmentRankings.DistortionRatio for the same fix pattern._ |
| Max Stratum Imbalance | The largest abs allocation bias across the treatment ranking's stratum summaries that have a treatment label of “A”. | _MAXIFS(StratumSummaries.AbsAllocationBias) over rows where Study matches and TreatmentLabel='A' — the largest allocation-share skew any single stratum shows for this study. Live aggregation; replaces the former hand-written _erb_tr_metrics cache column of the same name._ |
| Max Stratum Gap | The largest abs stratum gap across the treatment ranking's stratum summaries that have a treatment label of “A”. | _MAXIFS(StratumSummaries.AbsStratumGap) over rows where Study matches and TreatmentLabel='A' — the largest within-stratum rate gap for this study. Live aggregation; replaces the former hand-written _erb_tr_metrics cache column of the same name._ |
| Is Sweep Fragile | True when all of the following hold: the distortion type is “D”; the signal purity is 1; the allocation distortion is 0; the sweep pooled gap range is greater than 0.3; and the allocation fragility is at least 10. | _Type-D study that is pooled-safe but ultra-fragile under allocation reweighting: signal_purity=1, allocation_distortion=0, sweep_pooled_gap_range>0.3, allocation_fragility>=10._ |
| Study Domain | Computed as the value of LOOKUP(Study, Studies[StudyId], Studies[Domain]). | _Lookup: Studies.Domain via Study._ |
| Stratum Causal Role | The value of LOOKUP(Study, StratumVariables[Study], StratumVariables[CausalRole]). | _Lookup: StratumVariables.CausalRole for this study — confounder, mediator, collider, selection, contested, etc._ |
| Is Latent Only Flip | True when all of the following hold: the pooled gap crosses zero is true and the is sign flip is false. | _TRUE when allocation sweep crosses zero but observed allocation shows no sign flip — latent-only reversal._ |
| Confirmed Causal Role Count | The number of the treatment ranking's stratum variables that have a causal role of “confounder”. | _Count of StratumVariables in this study whose CausalRole is "confounder" — includes variables that confound the outcome regardless of whether allocation was balanced._ |
| Mediator Risk Count | The number of the treatment ranking's mediator risks. | _Count of StratumVariables in this study whose ConditioningRisk is mediator or collider — the hazardous conditioning types._ |
| Contested Stratum Count | The number of the treatment ranking's stratum variables that have a causal role of “contested”. | _Count of StratumVariables in this study whose CausalRole is contested — the causal interpretation is disputed._ |
| Unknown Causal Role Count | The number of the treatment ranking's stratum variables that have a causal role of “unknown”. | _Count of StratumVariables in this study whose CausalRole is unknown — no causal account has been established._ |
| Causal Claim Status | Determined by priority: “contested” if the contested stratum count is greater than 0; “geometric-only” if the unknown causal role count is greater than 0; “established” if the confirmed causal role count is greater than 0; in all other cases, “geometric-only”. | _The epistemic status of the causal interpretation for this study. Values: established (all stratum variables are confirmed confounders with known mechanisms), contested (at least one stratum variable has a disputed causal role — e.g. Berkeley 1973 where department choice may be endogenous), geometric-only (no stratum variable has an established causal role — the distortion is a geometric fact, not a causal claim). Derived from StratumVariables.CausalRole and ConditioningRisk._ |
| Adjustment Appropriate | True when all of the following hold: the mediator risk count is 0 and the causal claim status is “established”. | _TRUE only when it is epistemically safe to act on CorrectedGap as the causal treatment effect estimate: no mediator/collider conditioning risk AND causal claim is established (not contested or geometric-only). FALSE for the birth-weight paradox (mediator), berkeley-1973 (contested), and synthetic/degenerate studies (geometric-only)._ |
| Adjustment Rationale | A defined attribute. | _Human-authored note explaining why AdjustmentAppropriate is TRUE or FALSE for this study. Covers mediator/collider hazards, contested causal roles, and cases where geometric correction is valid but causal interpretation is uncertain._ |
| Purity Trap Flag | True when an empty string. | _TRUE when SignalPurity >= 0.90 AND the study's confounder identity has PolicyDefault IN ('do-not-condition','do-not-naively-adjust'). Marks the purity trap: data appears cleanest where naive stratification is most harmful._ |
| Distortion Ratio | Determined by priority: 0 if the weighted stratum gap sum is 0; in all other cases, the signed pooled gap divided by the weighted stratum gap sum. | _SignedPooledGap / WeightedStratumGapSum. Promoted loop-90 from a 03b-customize-views.sql presentation-layer bolt-on to a first-class rulebook field. The IF(x=0,"",...) blank-on-zero-denominator idiom used elsewhere in this rulebook is unsafe here: NULLIF is not a supported transpiler function, and the transpiler's translation of the "" branch for a numeric-typed field is a bare ''::numeric cast that errors at runtime the moment a live row actually hits it (4 of 242 TreatmentRankings rows have WeightedStratumGapSum=0). Returns 0 in that case instead — WeightedStratumGapSum=0 means there is no equal-weight baseline signal to compare against, so a 0 ratio (no distortion multiplier) is the defensible convention, not a guess._ |
| Screening Tier | Determined by priority: “DANGER” if at least one of the following holds: the distortion type is “A” or the distortion type is “B”; “CAUTION” if at least one of the following holds: the distortion type is “C+” or the distortion type is “C-”; “SAFE” if the distortion type is “D”; in all other cases, an empty string. | _DANGER when DistortionType is A or B, CAUTION when C+/C-, SAFE when D. Promoted loop-90 (see DistortionRatio)._ |
| Arm Size Ratio | Determined by priority: 0 if the total cases a plus the total cases b is 0; in all other cases, the total cases a divided by the total cases a plus the total cases b. | _TotalCasesA / (TotalCasesA + TotalCasesB) — the share of total cases allocated to TreatmentA. Promoted loop-90 (see DistortionRatio for why the empty-string zero-denominator idiom is unsafe on a numeric field). Returns 0 for the degenerate zero-case-count edge (never occurs in this corpus, kept for defensive symmetry with DistortionRatio)._ |
| Symmetry Departure | Computed as the absolute value of the arm size ratio minus 0.5. | _ABS(ArmSizeRatio - 0.5) — how far the case allocation departs from a balanced 50/50 split. Promoted loop-90 (see DistortionRatio)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Treatment a | Treatment B | Total Cases a ƒ | Total Successes a ƒ | Pooled Rate a ƒ | Total Cases B ƒ | Total Successes B ƒ | Pooled Rate B ƒ | Pooled Winner ƒ | Stratum Count ƒ | Strata Won by a ƒ | Strata Won by B ƒ | Per Stratum Winner ƒ | Is Stratum Unanimous ƒ | Is Reversal ƒ | Confounders in Study ƒ | Is Paradox Explained ƒ | Pooled Gap ƒ | Strata Won by Loser ƒ | Paradox Strength ƒ | Pooled Rate From Weights a ƒ | Pooled Rate From Weights B ƒ | Reversal Intensity ƒ | Threshold Margin ƒ | Signed Pooled Gap ƒ | Weighted Stratum Gap Sum ƒ | Is Sign Flip ƒ | Allocation Distortion ƒ | Distortion Type ƒ | Policy Implication ƒ | Corrected Gap ƒ | Corrected Winner ƒ | Corrected Vs Pooled Agreement ƒ | Corrected Policy Implication ƒ | Allocation Direction ƒ | Signal Purity ƒ | Pooled Gap Crosses Zero ƒ | Sweep Pooled Gap Range ƒ | Latent Flip Potential ƒ | Allocation Fragility ƒ | Max Stratum Imbalance ƒ | Max Stratum Gap ƒ | Is Sweep Fragile ƒ | Study Domain ƒ | Stratum Causal Role ƒ | Is Latent Only Flip ƒ | Confirmed Causal Role Count ƒ | Mediator Risk Count ƒ | Contested Stratum Count ƒ | Unknown Causal Role Count ƒ | Causal Claim Status ƒ | Adjustment Appropriate ƒ | Adjustment Rationale | Purity Trap Flag ƒ | Distortion Ratio ƒ | Screening Tier ƒ | Arm Size Ratio ƒ | Symmetry Departure ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986-A-vs-B | A | B | 350 | 273 | 0.78 | 350 | 289 | 0.8257142857142857 | B | 2 | 2 | 0 | A | true | true | 1 | true | 0.04571428571428571 | 2 | 0.04571428571428571 | 0.8325462173856037 | 0.778875 | 1.0 | 0.5 | -0.04571428571428571 | 0.053671217385603764 | true | 0.09938550309988947 | A | stratify-immediately | 0.053671217385603764 | A | false | use-corrected-winner | reversal | 0.35066227223057966 | — | — | false | 0.0 | 0.5228571428571429 | 0.06436781609195397 | false | — | — | — | 1 | 0 | 0 | 0 | established | true | Stone size is a confirmed confounder (affects both assignment and outcome via baseline severity). Conditioning recovers the true per-stratum treatment effect. | — | -0.8517467637420808 | DANGER | 0.5 | 0.0 |
| kidney-balanced-A-vs-B | A | B | 350 | 291 | 0.8314285714285714 | 350 | 272 | 0.7771428571428571 | A | 2 | 2 | 0 | A | true | false | 0 | false | 0.05428571428571427 | 0 | 0.0 | 0.8314285714285714 | 0.7771428571428571 | 0.0 | -0.5 | 0.05428571428571427 | 0.05428571428571427 | false | 0.0 | D | pooled-analysis-trustworthy | 0.05428571428571427 | A | true | pooled-analysis-trustworthy | neutral | 1.0 | — | — | false | 0.0 | 0.0 | 0.06285714285714283 | false | — | — | — | 1 | 0 | 0 | 0 | established | true | Balanced allocation; stone size is a confounder but allocation distortion is negligible (Type D). CorrectedGap = SignedPooledGap. Adjustment appropriate but immaterial. | — | 1.0 | SAFE | 0.5 | 0.0 |
| balanced-synthetic-A-vs-B | A | B | 200 | 120 | 0.6 | 200 | 100 | 0.5 | A | 2 | 2 | 0 | A | true | false | 0 | false | 0.09999999999999998 | 0 | 0.0 | 0.6 | 0.5 | 0.0 | -0.5 | 0.09999999999999998 | 0.09999999999999998 | false | 0.0 | D | pooled-analysis-trustworthy | 0.09999999999999998 | A | true | pooled-analysis-trustworthy | neutral | 1.0 | — | — | false | 0.0 | 0.0 | 0.09999999999999998 | false | — | — | — | 0 | 0 | 0 | 1 | geometric-only | false | Synthetic study with balanced allocation and unknown causal role. No causal warrant for adjustment — CorrectedGap is a geometric identity here. | — | 1.0 | SAFE | 0.5 | 0.0 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Invariant Check** | An invariant check is identified by its name. | — |
| Name | The same as its invariant check ID. | _Display label._ |
| Algebraic Statement | A defined attribute. | _The mathematical assertion in compact symbolic form._ |
| Natural Language | A defined attribute. | _Plain-English statement of what property must hold and why it is an invariant of the model._ |
| Source Table | A defined attribute. | _The DAG table whose rows are checked (TreatmentRankings or StratumSummaries)._ |
| Filter Expression | A defined attribute. | _Condition selecting the universe of rows this invariant applies to. Empty means all rows._ |
| Assertion Expression | A defined attribute. | _The per-row condition that must be TRUE for every row in scope._ |
| SQL Filter | A defined attribute. | _Optional SQL WHERE clause that selects the universe of rows in scope for this invariant (e.g. distortion_type = 'D'). Empty string means all rows._ |
| SQL Assertion | A defined attribute. | _The SQL WHERE clause (without WHERE keyword) that counts PASSING rows from vw_treatment_rankings for this invariant. Used by run_invariant_checks() to evaluate each assertion dynamically from the rulebook table._ |
| Pass Count | A defined attribute. | _Rows where the invariant holds. Populated by 05b-customize-data.sql from a live query against vw_treatment_rankings._ |
| Fail Count | A defined attribute. | _Rows where the invariant is violated. Any FailCount > 0 is a build-breaking bug._ |
| Universe Count | Computed as the pass count plus the fail count. | _Total rows in scope (PassCount + FailCount)._ |
| Is Green | True when the fail count is 0. | _TRUE when FailCount = 0._ |
| Status Label | Determined by priority: “PASS” if the green flag is set; in all other cases, “FAIL(”, followed by the fail count, followed by “)”. | _PASS or FAIL(n) summary for display._ |
| Severity | A defined attribute. | _critical \| warning — critical means any FailCount > 0 is a build-breaking bug._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId. The tradition whose theoretical commitments this algebraic invariant protects — a failed invariant would falsify that tradition's key claim._ |
| Protects Conclusion | A defined attribute. | _FK → Conclusions.ConclusionId. The conclusion whose witness depends on this invariant holding. If this invariant fails, that conclusion is undermined._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Key Claim Summary | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim]). | _Lookup: ResearchTraditions.KeyClaim via TraditionId — a failed invariant would falsify this tradition's key claim._ |
| Protects Conclusion Title | The value of LOOKUP(ProtectsConclusion, Conclusions[ConclusionId], Conclusions[Title]). | _Lookup: Conclusions.Title via ProtectsConclusion._ |
| Protects Conclusion Category | The value of LOOKUP(ProtectsConclusion, Conclusions[ConclusionId], Conclusions[Category]). | _Lookup: Conclusions.Category via ProtectsConclusion._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Algebraic Statement | Natural Language | Source Table | Filter Expression | Assertion Expression | SQL Filter | SQL Assertion | Pass Count | Fail Count | Universe Count ƒ | Is Green ƒ | Status Label ƒ | Severity | Tradition ID | Protects Conclusion | Tradition Name ƒ | Tradition Key Claim Summary ƒ | Protects Conclusion Title ƒ | Protects Conclusion Category ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| inv-taxonomy-complete | DistortionType ∈ {A,B,C+,C-,D} for all rows | Every TreatmentRanking row in the 40-study corpus must have a non-null five-type DistortionType. A blank classification means the DAG has a gap. | TreatmentRankings | — | DistortionType IS NOT NULL AND DistortionType <> '' | — | distortion_type IS NOT NULL AND distortion_type <> '' | 40 | 0 | 40 | true | PASS | critical | tradition-historical | conc-01-paradox-is-derived | — | — | — | — |
| inv-type-ab-sign-flip | DistortionType ∈ {A,B} → IsSignFlip=TRUE | Types A and B are sign-flip reversals. A study classified A or B where IsSignFlip is FALSE violates the type definition. | TreatmentRankings | DistortionType IN ('A','B') | IsSignFlip = TRUE | distortion_type IN ('A','B') | is_sign_flip = TRUE | 12 | 0 | 12 | true | PASS | critical | tradition-historical | conc-03-binary-excludes-partial | — | — | — | — |
| inv-type-cd-no-sign-flip | DistortionType ∈ {C+,C-,D} → IsSignFlip=FALSE | Types C+, C-, and D are non-reversal types. Any such study where IsSignFlip is TRUE is a classification contradiction. | TreatmentRankings | DistortionType IN ('C+','C-','D') | IsSignFlip = FALSE | distortion_type LIKE 'C%' OR distortion_type = 'D' | (is_sign_flip = FALSE OR is_sign_flip IS NULL) | 28 | 0 | 28 | true | PASS | critical | tradition-historical | conc-04-type-c-exists | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Materialized Entity** | A materialized entity is identified by its name. | — |
| Name | The same as its materialized entity ID. | _Display label, mirrors MaterializedEntityId._ |
| Entity Table | A defined attribute. | _The rulebook table whose fields are materialized (e.g. SweepStudySummary)._ |
| Refresh Contract | A defined attribute. | _eager-on-write \| on-demand \| scheduled — when the refresh function is invoked relative to writes on the upstream data._ |
| Refresh Function | A defined attribute. | _The SQL function (in the customize-* override files) that recomputes this entity's materialized fields from its upstream SSoT tables._ |
| Upstream Tables | A defined attribute. | _Comma-separated list of the tables this materialization is derived from — its sealed/stable upstream._ |
| Justification | A defined attribute. | _The measured cost or evidence that justified materializing this entity instead of leaving it as a live calculated/aggregation field._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Entity Table | Refresh Contract | Refresh Function | Upstream Tables | Justification |
|---|---|---|---|---|---|
| mat-sweep-study-summary | SweepStudySummary | eager-on-write | refresh_sweep_study_summary() | AllocationSweep, SweepStudyConfig | Loop-93: computing calc_model_summary_latent_type_d_count (or any ModelSummary/DiscoveryFindings field touching PooledGapCrossesZero/SweepPooledGapRange) fanned a 242-study TreatmentRankings scan out into 242 independent 10-row AllocationSweep sub-scans with zero memoization, measured at 22.5s for a single field (single-study sub-scan alone: 67.7ms). AllocationSweep/SweepStudyConfig are both sealed per build (raw sweep-simulation input, unchanged unless the sweep is re-run), so materializing SweepStudySummary once collapses every downstream consumer (TreatmentRankings.PooledGapCrossesZero/SweepPooledGapRange, 37+ ModelSummary aggregates, DiscoveryFindings rows keyed to H-latent-d and related hypotheses) from a nested function fan-out to a single indexed row read. |
| mat-identity-cluster-summaries | IdentityClusterSummaries | eager-on-write | refresh_identity_cluster_summaries() | StratumVariableIdentityMaps, StratumVariables, Studies, TreatmentRankings | Loop-81 (retroactively recorded here in loop-93): an N-way join over a sealed set of stratum-variable identity maps, refreshed as an explicit container-level action rather than recomputed per read. Pre-existing principled materialization; this row documents it under the same governance convention introduced for SweepStudySummary. |
| mat-identity-domain-cells | IdentityDomainCells | eager-on-write | refresh_identity_domain_cells() | StratumVariableIdentityMaps, StratumVariables, Studies, TreatmentRankings | Loop-82 (retroactively recorded here in loop-93): domain × identity cross-tabulation over the same sealed identity-map set as IdentityClusterSummaries, same refresh-on-write contract. Pre-existing principled materialization; this row documents it under the same governance convention introduced for SweepStudySummary. |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Methodology** | A methodology is identified by its name. | — |
| Name | The same as its methodology ID. | _Display label, mirrors MethodologyId._ |
| Phase | A defined attribute. | _Broad phase: axiom \| decomposition \| derivation \| hydration \| validation \| taxonomy \| conclusion_ |
| Title | A defined attribute. | _Short title of the methodological principle or step._ |
| Statement | A defined attribute. | _One-to-three sentence statement of the principle, precise enough to be applied or falsified._ |
| Why It Matters | A defined attribute. | _Why this step or principle is load-bearing for this model — what breaks if you skip it._ |
| Illustrated by Loop | A defined attribute. | _LoopId(s) where this principle was concretely demonstrated (comma-separated)._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId. The scholarly tradition that introduced or most relies on this methodological approach._ |
| Pioneering Researcher | A defined attribute. | _FK → Researchers.ResearcherId. The researcher most associated with developing or popularising this methodological principle in the Simpson's Paradox context._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Primary Venue | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[PrimaryVenue]). | _Lookup: ResearchTraditions.PrimaryVenue via TraditionId._ |
| Pioneering Researcher Name | The value of LOOKUP(PioneeringResearcher, Researchers[ResearcherId], Researchers[Name]). | _Lookup: Researchers.Name via PioneeringResearcher._ |
| Pioneering Researcher Affiliation | The value of LOOKUP(PioneeringResearcher, Researchers[ResearcherId], Researchers[Affiliation]). | _Lookup: Researchers.Affiliation via PioneeringResearcher._ |
| Loop Count | The number of loops related to the methodology. | _Count of Loops whose TraditionId matches this methodology entry's TraditionId — how many build iterations this methodological tradition has driven._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Phase | Title | Statement | Why It Matters | Illustrated by Loop | Tradition ID | Pioneering Researcher | Tradition Name ƒ | Tradition Primary Venue ƒ | Pioneering Researcher Name ƒ | Pioneering Researcher Affiliation ƒ | Loop Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| method-01-cmcc | axiom | CMCC: any sufficiently crisp conceptual world decomposes into a DAG of S/D/L/A/F primitives | The Conceptual Model Conjecture (CMCC) holds that every domain can be decomposed into Schema, Data, Lookups, Aggregations, and Functions arranged as a directed acyclic graph. Each node is locally simple; complexity emerges from composition, not from any single node. This is the working assumption for the entire model, not a hypothesis to relitigate each turn. | If CMCC holds, the paradox can be derived rather than modeled. The model does not need a 'ReversalDetection' entity — it just needs the right leaf data and the right DAG edges. The paradox falls out as a consequence. | loop-01 | tradition-historical | — | — | — | — | — | 29 |
| method-02-dag-first | decomposition | Model the domain entities first; derived facts emerge from the DAG | Start with the empirical leaf data: Cases and Successes in each (Study, Stratum, Treatment) cell. Never model the phenomenon of interest (the paradox) directly. The paradox is a derived fact — it emerges when you ask the right questions of a correctly-shaped DAG. | Modeling the paradox directly (e.g. a 'ReversalDetection' table) would conflate the phenomenon with the domain. The domain is Studies, Treatments, Strata, and CaseCells. The paradox is a read on that domain. | loop-01, loop-04 | tradition-dag | researcher-spirtes-glymour-scheines | — | — | — | — | 38 |
| method-03-effortless-loops | decomposition | Build the model incrementally via Effortless Loops — one new concept per loop | Each loop introduces exactly one new first-class concept and asks the natural-language question that concept answers. The loop ends when the new derived fact is witnessed in the database. Loop N's NextSuggestion seeds Loop N+1. | Introducing multiple concepts per loop makes it hard to witness whether each concept earns its place. One concept per loop forces the question: 'what new thing can I now ask that I couldn't before?' | loop-01, loop-02, loop-03, loop-04, loop-05 | tradition-historical | — | — | — | — | — | 29 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Conclusion** | A conclusion is identified by its name. | — |
| Name | The same as its conclusion ID. | _Display label, mirrors ConclusionId._ |
| Category | A defined attribute. | _domain \| instrument \| methodology \| open-question \| corpus-theorem_ |
| Status | A defined attribute. | _witnessed \| planned \| open_ |
| Report Tier | A defined attribute. | _critical \| supporting \| transient — controls how much space this conclusion gets in the generated PDF/summary report. critical = full section with evidence + chart; supporting = 1-2 line bullet; transient = folded into a single compact list._ |
| Validating Hypothesis | A defined attribute. | _FK → DiscoveryHypotheses.HypothesisId. The pre-registered hypothesis whose live DiscoveryFindings.IsConfirmed value is the current-truth check for this conclusion — set on theorem/corpus-theorem conclusions so a report can distinguish a conclusion's archived prose (may say 'Proved') from its live status (may since be contradicted by corpus growth). Null when no single hypothesis tests this exact claim._ |
| Live Status Confirmed | The value of LOOKUP(ValidatingHypothesis, DiscoveryFindings[HypothesisId], DiscoveryFindings[IsConfirmed]). | _Lookup: DiscoveryFindings.IsConfirmed via ValidatingHypothesis — the current pass/fail state of the hypothesis backing this conclusion, recomputed on every build from live corpus data. NULL when ValidatingHypothesis is not set (no live check exists for this conclusion)._ |
| Live Status Observed Metric | The value of LOOKUP(ValidatingHypothesis, DiscoveryFindings[HypothesisId], DiscoveryFindings[ObservedMetric]). | _Lookup: DiscoveryFindings.ObservedMetric via ValidatingHypothesis — the current observed values for the hypothesis backing this conclusion, so a reader can see exactly why it currently passes or fails._ |
| Title | A defined attribute. | _One-line statement of the conclusion._ |
| Evidence | A defined attribute. | _The specific DB query result, loop outcome, or argument that establishes or will establish this conclusion._ |
| Witnessed in Loop | A defined attribute. | _LoopId where this conclusion was first witnessed (if status=witnessed)._ |
| Target Loop | A defined attribute. | _LoopId that is designed to witness this conclusion (if status=planned)._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId. The tradition whose theoretical framework this conclusion primarily vindicates, refines, or challenges._ |
| Researcher ID | A defined attribute. | _FK → Researchers.ResearcherId. The researcher whose specific claim, definition, or framework this conclusion directly affirms._ |
| Challenges Researcher | A defined attribute. | _FK → Researchers.ResearcherId. A researcher whose position this conclusion refutes or qualifies (e.g. conc-03 refutes Blyth's unanimity criterion as the primary definition)._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Key Claim Summary | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim]). | _Lookup: ResearchTraditions.KeyClaim via TraditionId — shows which tradition's central claim this conclusion validates or refines._ |
| Researcher Name | The value of LOOKUP(ResearcherId, Researchers[ResearcherId], Researchers[Name]). | _Lookup: Researchers.Name via ResearcherId._ |
| Researcher Affiliation | The value of LOOKUP(ResearcherId, Researchers[ResearcherId], Researchers[Affiliation]). | _Lookup: Researchers.Affiliation via ResearcherId._ |
| Challenges Researcher Name | The value of LOOKUP(ChallengesResearcher, Researchers[ResearcherId], Researchers[Name]). | _Lookup: Researchers.Name via ChallengesResearcher._ |
| Witnessed in Loop Title | The value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[Title]). | _Lookup: Loops.Title via WitnessedInLoop._ |
| Witnessed in Loop Commit Hash | The value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitHash]). | _Lookup: Loops.CommitHash via WitnessedInLoop — git checkout this SHA to replay the instrument state when this conclusion was first witnessed._ |
| Witnessed in Loop Commit Short | The value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitShort]). | _Lookup: Loops.CommitShort via WitnessedInLoop._ |
| Witnessed in Loop Commit Date | The value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitDate]). | _Lookup: Loops.CommitDate via WitnessedInLoop._ |
| Witnessed in Loop Git Tag | The value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[GitTag]). | _Lookup: Loops.GitTag via WitnessedInLoop — preferred replay entry point when a milestone tag exists._ |
| Invariant Protecting Count | The number of invariant checks related to the conclusion. | _Count of InvariantChecks whose ProtectsConclusion FK points to this conclusion — how many algebraic invariants stand behind this finding._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Category | Status | Report Tier | Validating Hypothesis | Live Status Confirmed ƒ | Live Status Observed Metric ƒ | Title | Evidence | Witnessed in Loop | Target Loop | Tradition ID | Researcher ID | Challenges Researcher | Tradition Name ƒ | Tradition Key Claim Summary ƒ | Researcher Name ƒ | Researcher Affiliation ƒ | Challenges Researcher Name ƒ | Witnessed in Loop Title ƒ | Witnessed in Loop Commit Hash ƒ | Witnessed in Loop Commit Short ƒ | Witnessed in Loop Commit Date ƒ | Witnessed in Loop Git Tag ƒ | Invariant Protecting Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| conc-01-paradox-is-derived | domain | witnessed | supporting | — | — | — | Simpson's Paradox is a derived fact from the DAG, not a modeled entity | IsReversal (and later IsSignFlip) falls out as a calculated field on TreatmentRankings, derived from aggregated CaseCell counts. No 'ReversalDetection' entity was ever needed. | loop-04 | — | tradition-historical | researcher-blyth | — | — | — | — | — | — | — | — | — | — | — | 2 |
| conc-02-reversal-from-allocation | domain | witnessed | supporting | — | — | — | The reversal in kidney-1986 is entirely an allocation artifact — same rates with balanced allocation produce no reversal | kidney-balanced uses identical stratum success rates to kidney-1986 but with equal allocation (175 cases per cell). IsReversal=FALSE, AllocationDistortion=0. The paradox is algebraically isolated as a property of allocation, not of treatment efficacy. | loop-14 | — | tradition-historical | researcher-pearson | — | — | — | — | — | — | — | — | — | — | — | 3 |
| conc-03-binary-excludes-partial | instrument | witnessed | supporting | — | — | — | The unanimity criterion (IsReversal) incorrectly excludes Berkeley 1973 despite its being a Simpson-type paradox | Berkeley: WSGSUM=−0.0642, SignedPooledGap=+0.1292, IsSignFlip=TRUE, AllocationDistortion=0.1934 — greater distortion than kidney-1986. But IsReversal=FALSE because dept-C marginally favors male. The unanimity criterion is a strict subtype, not the primary definition. | loop-17 | — | tradition-historical | researcher-blyth | researcher-cohen-nagel | — | — | — | — | — | — | — | — | — | — | 5 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **UI Screen** | A UI screen is identified by its name. | — |
| Name | The same as its screen ID. | _Display label, mirrors ScreenId._ |
| Title | A defined attribute. | _Human-readable screen title shown in the UI._ |
| Route | A defined attribute. | _URL path pattern (e.g. /, /study/:studyId, /compare)._ |
| Primary Entity | A defined attribute. | _The main rulebook entity this screen reads from (the vw_* view name without prefix)._ |
| Purpose | A defined attribute. | _One sentence: what a user can learn or do on this screen._ |
| Key Fields | A defined attribute. | _Comma-separated list of the most important fields displayed on this screen._ |
| User Action | A defined attribute. | _Primary user action available on this screen (e.g. select a study, drill into a stratum)._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId. The scholarly tradition whose lens this screen primarily serves — determines which framing language and which fields are most prominent._ |
| Primary Conclusion | A defined attribute. | _FK → Conclusions.ConclusionId. The conclusion this screen most directly visualises or communicates to the user._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Core Conern | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern]). | _Lookup: ResearchTraditions.CoreConcern via TraditionId — the lens this screen applies._ |
| Primary Conclusion Title | The value of LOOKUP(PrimaryConclusion, Conclusions[ConclusionId], Conclusions[Title]). | _Lookup: Conclusions.Title via PrimaryConclusion._ |
| Primary Conclusion Evidence | The value of LOOKUP(PrimaryConclusion, Conclusions[ConclusionId], Conclusions[Evidence]). | _Lookup: Conclusions.Evidence via PrimaryConclusion._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Title | Route | Primary Entity | Purpose | Key Fields | User Action | Tradition ID | Primary Conclusion | Tradition Name ƒ | Tradition Core Conern ƒ | Primary Conclusion Title ƒ | Primary Conclusion Evidence ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| screen-01-study-list | Study List | / | Studies | Show all studies with their DistortionType badge and AllocationDistortion magnitude so a user can immediately see which studies exhibit the paradox and how severely. | Title, DistortionType (from TreatmentRankings), AllocationDistortion, PolicyImplication, IsSignFlip, TotalCases | Click a study row to navigate to the Study Detail screen. | tradition-historical | conc-05-real-data-generalizes | — | — | — | — |
| screen-02-study-detail | Study Detail | /study/:studyId | TreatmentRankings | Show one study's complete geometry: pooled rates, per-stratum rates, allocation fractions, AllocationDistortion, DistortionType, and PolicyImplication — the full causal picture for this study. | PooledRateA, PooledRateB, PooledWinner, PerStratumWinner, IsReversal, IsSignFlip, WeightedStratumGapSum, SignedPooledGap, AllocationDistortion, DistortionType, PolicyImplication, ConfoundersInStudy, IsParadoxExplained | Expand strata panel to see per-stratum breakdown; navigate to Strata Detail. | tradition-historical | conc-01-paradox-is-derived | — | — | — | — |
| screen-03-strata-detail | Strata Detail | /study/:studyId/strata | StratumSummaries | Show every (stratum, treatment) cell for a study: StratumSuccessRate, AllocationBias, StratumGap, WeightedStratumGap — the leaf-level evidence for why the pooled conclusion is or isn't misleading. | StratumLabel, TreatmentLabel, StratumSuccessRate, StratumRateA, StratumRateB, StratumWinner, AllocationBias, AllocationFractionA, AllocationFractionB, StratumGap, WeightedStratumGap, StratumFraction | Hover a cell for the raw Successes/Cases count from CaseCells. | tradition-epidemiology | conc-02-reversal-from-allocation | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **UI Component** | A UI component is identified by its name. | — |
| Name | The same as its component ID. | _Display label, mirrors ComponentId._ |
| Component Name | A defined attribute. | _Code-level component name (PascalCase, e.g. DistortionBadge)._ |
| Used on Screens | A defined attribute. | _Comma-separated ScreenIds where this component appears._ |
| Primary Entity | A defined attribute. | _The rulebook entity this component reads (the vw_* view)._ |
| Description | A defined attribute. | _What this component renders and what decisions a developer must make to implement it._ |
| Required Fields | A defined attribute. | _Comma-separated rulebook fields this component must receive as props._ |
| Visual Spec | A defined attribute. | _Plain-English description of the visual output: shape, color coding, interactivity._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Component Name | Used on Screens | Primary Entity | Description | Required Fields | Visual Spec |
|---|---|---|---|---|---|---|
| comp-01-distortion-badge | DistortionBadge | screen-01-study-list, screen-02-study-detail, screen-05-distortion-plane | TreatmentRankings | A colored pill/chip that shows DistortionType (A/B/C/D) and PolicyImplication for one study. Color-coded: A=red (stratify-immediately), B=orange (investigate-confounder), C=yellow (check-allocation-bias), D=green (pooled-analysis-trustworthy). | DistortionType, PolicyImplication | Pill shape, 2–3 chars for the type letter, tooltip on hover showing PolicyImplication text. Consistent color across all screens. |
| comp-02-rate-comparison-bar | RateComparisonBar | screen-02-study-detail, screen-03-strata-detail | TreatmentRankings | A side-by-side horizontal bar chart comparing PooledRateA vs PooledRateB (or StratumRateA vs StratumRateB for strata). The bar for the loser under equal-weight allocation is visually distinguished from the bar for the pooled loser. | PooledRateA, PooledRateB, PooledWinner, WeightedStratumGapSum, SignedPooledGap, IsSignFlip | Two horizontal bars, labeled A and B. Arrow or bracket showing the gap. IsSignFlip=TRUE triggers a 'reversal' annotation. Width proportional to rate (0–1 scale). |
| comp-03-allocation-heatmap | AllocationHeatmap | screen-03-strata-detail | StratumSummaries | A grid of (Stratum × Treatment) cells where cell color encodes AllocationBias magnitude and sign. Positive bias (A over-allocated here) in one color; negative (B over-allocated) in another. Cell text shows AllocationFractionA and AllocationFractionB. | StratumLabel, TreatmentLabel, AllocationBias, AllocationFractionA, AllocationFractionB, StratumSuccessRate | Matrix layout: rows=strata, cols=treatments. Diverging color scale centered at 0. Tooltip shows raw Cases and Successes from CaseCells. |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Instrument Spec** | An instrument spec is identified by its name. | — |
| Name | The same as its spec ID. | _Display label._ |
| Component Type | A defined attribute. | _input \| derived \| classification \| adapter-requirement_ |
| Field Name | A defined attribute. | _The field or variable name in the DAG._ |
| Data Type | A defined attribute. | _integer \| decimal \| boolean \| string \| categorical_ |
| Source Table | A defined attribute. | _The DAG table where this field is computed or stored._ |
| Formula | A defined attribute. | _The ERB formula or derivation rule for this component._ |
| Natural Language | A defined attribute. | _Plain-English statement of what this component represents or requires._ |
| Adapter Note | A defined attribute. | _What a researcher must supply or verify to satisfy this component when hydrating a new study._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Component Type | Field Name | Data Type | Source Table | Formula | Natural Language | Adapter Note |
|---|---|---|---|---|---|---|---|
| input-study | input | Study | string | CaseCells | — | A unique identifier for the study being classified (e.g. 'kidney-1986'). | Assign a slug that is stable and unique. All rows for a study share this value. |
| input-stratum | input | StratumLabel | string | CaseCells | — | The label of the subgroup (stratum) for this cell — the variable being stratified on (e.g. 'large', 'high-risk', 'male'). | Must be consistent across the A and B cells within the same stratum. At least 2 strata required. |
| input-treatment | input | TreatmentLabel | string | CaseCells | — | Which treatment (exposure, group, class) this cell belongs to — 'A' or 'B'. | Exactly two treatment labels per study. Encode the group you want to investigate as 'A'; comparator as 'B'. |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Allocation Sweep** | An allocation sweep is identified by its name. | — |
| Name | The same as its sweep ID. | _Display label._ |
| Study ID | A defined attribute. | _The study being swept — all 238 studies in the corpus._ |
| Alloc Fraction a | A defined attribute. | _Fraction of the sweep-stratum cases assigned to treatment A. Ranges from 0.05 to 0.95. The sweep stratum is the one whose allocation was most confounded in the original study._ |
| Is Original | True when the value of ABS(AllocFractionA - LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[OriginalAllocFractionA])) < 0.03. | _TRUE for the row closest to the actual original study allocation._ |
| N Sweep Stratum Total | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NSweepStratumTotal]). | _Total cases in the sweep stratum (the stratum whose allocation is being varied). Fixed per study._ |
| N Sweep a | Computed as the n sweep stratum total times the alloc fraction a rounded to the nearest whole number. | _Cases in the sweep stratum assigned to treatment A = ROUND(NSweepStratumTotal * AllocFractionA)._ |
| N Sweep B | Computed as the n sweep stratum total minus the n sweep a. | _Cases in the sweep stratum assigned to treatment B = NSweepStratumTotal - NSweepA._ |
| N Fixed a | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NFixedA]). | _Total A-treatment cases in all NON-swept strata (held fixed across sweep rows). For kidney-1986 = 87 (small-stratum A). For berkeley-1973 = 1302 (depts B+C+D male). For compressed-synthetic = 80 (easy-stratum A). For balanced-synthetic = 100 (hard-stratum A)._ |
| N Fixed B | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NFixedB]). | _Total B-treatment cases in all NON-swept strata (held fixed across sweep rows). For kidney-1986 = 270 (small-stratum B). For berkeley-1973 = 993 (depts B+C+D female). For compressed-synthetic = 120 (easy-stratum B). For balanced-synthetic = 100 (hard-stratum B)._ |
| Sweep Rate a | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepRateA]). | _Per-cell success rate for treatment A in the sweep stratum. Fixed per study._ |
| Sweep Rate B | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepRateB]). | _Per-cell success rate for treatment B in the sweep stratum. Fixed per study._ |
| Fixed Rate a | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[FixedRateA]). | _Weighted success rate for treatment A across all fixed (non-swept) strata. Constant per study._ |
| Fixed Rate B | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[FixedRateB]). | _Weighted success rate for treatment B across all fixed (non-swept) strata. Constant per study._ |
| Sweep Pooled Rate a | Determined by priority: an empty string if the n sweep a plus the n fixed a is 0; in all other cases, the n sweep a times the sweep rate a plus the n fixed a times the fixed rate a divided by the n sweep a plus the n fixed a. | _Pooled success rate for treatment A = (NSweepA * SweepRateA + NFixedA * FixedRateA) / (NSweepA + NFixedA). Changes as AllocFractionA varies._ |
| Sweep Pooled Rate B | Determined by priority: an empty string if the n sweep b plus the n fixed b is 0; in all other cases, the n sweep b times the sweep rate b plus the n fixed b times the fixed rate b divided by the n sweep b plus the n fixed b. | _Pooled success rate for treatment B = (NSweepB * SweepRateB + NFixedB * FixedRateB) / (NSweepB + NFixedB). Changes as AllocFractionA varies._ |
| Sweep Pooled Gap | Determined by priority: an empty string if the sweep pooled rate a is blank; in all other cases, the sweep pooled rate a minus the sweep pooled rate b. | _SweepPooledRateA minus SweepPooledRateB. Wanders as AllocFractionA varies because pooled rates mix stratum sizes unequally. Crosses zero at some allocation (the paradox reversal point)._ |
| Sweep Corrected Gap | Computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepCorrectedGap]). | _Allocation-free signal: sum over strata of (n_s/N) * (rate_As - rate_Bs). Constant across the sweep by construction — the allocation variable does not appear. This is the conserved quantity under re-stratification._ |
| Allocation Distortion Witness | Determined by priority: an empty string if the sweep pooled gap is blank; in all other cases, the sweep pooled gap minus the sweep corrected gap. | _SweepPooledGap minus SweepCorrectedGap. The allocation distortion: how much the pooled signal has been inflated or deflated by differential stratum allocation. Zero only when allocation is balanced._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Study ID | Alloc Fraction a | Is Original ƒ | N Sweep Stratum Total ƒ | N Sweep a ƒ | N Sweep B ƒ | N Fixed a ƒ | N Fixed B ƒ | Sweep Rate a ƒ | Sweep Rate B ƒ | Fixed Rate a ƒ | Fixed Rate B ƒ | Sweep Pooled Rate a ƒ | Sweep Pooled Rate B ƒ | Sweep Pooled Gap ƒ | Sweep Corrected Gap ƒ | Allocation Distortion Witness ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986-f005 | kidney-1986 | 0.05 | — | — | 0.0 | 0.0 | — | — | — | — | — | — | — | — | — | — | — |
| kidney-1986-f015 | kidney-1986 | 0.15 | — | — | 0.0 | 0.0 | — | — | — | — | — | — | — | — | — | — | — |
| kidney-1986-f025 | kidney-1986 | 0.25 | — | — | 0.0 | 0.0 | — | — | — | — | — | — | — | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Sweep Study Summary** | A sweep study summary is identified by its name. | — |
| Name | The same as its sweep study ID. | _Display label._ |
| Distortion Type Label | Computed as the value of LOOKUP(SweepStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). | _DistortionType for this study (A, B, C, or D) — provides context for what the sweep should show._ |
| Corrected Gap Constant | A defined attribute. | _Principled materialization (refresh_sweep_study_summary(), 03b/05b customize SQL). The allocation-free corrected gap for this study = MINIFS(AllocationSweep[SweepCorrectedGap], AllocationSweep[StudyId], SweepStudyId). Upstream (AllocationSweep, SweepStudyConfig) is sealed/stable per build; recomputing this per-row via nested calc_* calls was measured to fan out to 22.5s for a 242-study corpus scan with zero memoization — materialized here instead of left as a live calculated field. See MaterializedEntities._ |
| Sweep Corrected Gap Max | A defined attribute. | _Principled materialization (refresh_sweep_study_summary()). Maximum SweepCorrectedGap across all allocation fractions for this study = MAXIFS(AllocationSweep[SweepCorrectedGap], AllocationSweep[StudyId], SweepStudyId). See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Sweep Corrected Gap Min | A defined attribute. | _Principled materialization (refresh_sweep_study_summary()). Minimum SweepCorrectedGap across all allocation fractions for this study = MINIFS(AllocationSweep[SweepCorrectedGap], AllocationSweep[StudyId], SweepStudyId). See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Sweep Corrected Gap Range | A defined attribute. | _Principled materialization (refresh_sweep_study_summary()). Range of SweepCorrectedGap across the sweep = SweepCorrectedGapMax - SweepCorrectedGapMin. Should be effectively zero (< 0.0001) for all studies if CorrectedGap is truly allocation-free. See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Sweep Pooled Gap Max | A defined attribute. | _Principled materialization (refresh_sweep_study_summary()). Maximum SweepPooledGap across all allocation fractions for this study = MAXIFS(AllocationSweep[SweepPooledGap], AllocationSweep[StudyId], SweepStudyId). See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Sweep Pooled Gap Min | A defined attribute. | _Principled materialization (refresh_sweep_study_summary()). Minimum SweepPooledGap across all allocation fractions for this study = MINIFS(AllocationSweep[SweepPooledGap], AllocationSweep[StudyId], SweepStudyId). See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Sweep Pooled Gap Range | A defined attribute. | _Principled materialization (refresh_sweep_study_summary()). Range of SweepPooledGap across the sweep = SweepPooledGapMax - SweepPooledGapMin. Should be large for Type A/B studies (pooled gap wanders) and smaller for Type D (balanced allocation = less wandering). See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Pooled Gap Crosses Zero | True when an empty string. | _Principled materialization (refresh_sweep_study_summary()). TRUE when SweepPooledGapMin < 0 and SweepPooledGapMax > 0 — the pooled gap changes sign somewhere in the sweep, meaning the paradox can be created or destroyed by pure allocation. See CorrectedGapConstant for why this is materialized rather than calculated._ |
| Invariant Witness | Determined by priority: “PASS: CorrectedGap invariant across allocation sweep” if the sweep corrected gap range is less than 0.0001; in all other cases, “FAIL: CorrectedGap varies — formula error”. | _Summary witness statement: PASS if CorrectedGap is invariant (range < 0.0001), FAIL otherwise._ |
| Sweep Stratum Label | Computed as the value of LOOKUP(SweepStudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepStratumLabel]). | _Which stratum is being swept for this study._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Distortion Type Label ƒ | Corrected Gap Constant | Sweep Corrected Gap Max | Sweep Corrected Gap Min | Sweep Corrected Gap Range | Sweep Pooled Gap Max | Sweep Pooled Gap Min | Sweep Pooled Gap Range | Pooled Gap Crosses Zero | Invariant Witness ƒ | Sweep Stratum Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986 | — | — | — | — | — | — | — | — | — | PASS: CorrectedGap invariant across allocation sweep | — |
| balanced-synthetic | — | — | — | — | — | — | — | — | — | PASS: CorrectedGap invariant across allocation sweep | — |
| kidney-balanced | — | — | — | — | — | — | — | — | — | PASS: CorrectedGap invariant across allocation sweep | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Research Tradition** | A research tradition is identified by its name. | — |
| Name | A defined attribute. | _Short display name for the tradition._ |
| Era | A defined attribute. | _Approximate active period, e.g. "1899–1972"._ |
| Core Concern | A defined attribute. | _The central question this tradition asks about the paradox._ |
| Primary Venue | A defined attribute. | _Where this tradition publishes (journal, conference, book series)._ |
| Key Claim | A defined attribute. | _The tradition's signature thesis or resolution strategy._ |
| Open Question | A defined attribute. | _What this tradition leaves unresolved or contested._ |
| Verified by Deep Research | True when an empty string. | _True if the 2026-06-28 adversarial deep-research pass confirmed the tradition at high confidence._ |
| Illustrated by Study | A defined attribute. | _FK → Studies.StudyId. The study in this model that most vividly illustrates this tradition's characteristic concern or resolution strategy._ |
| Supporting Conclusion | A defined attribute. | _FK → Conclusions.ConclusionId. The conclusion in this model that most directly validates or advances this tradition's central claim about Simpson's Paradox._ |
| Illustrated by Study Title | The value of LOOKUP(IllustratedByStudy, Studies[StudyId], Studies[Title]). | _Lookup: Studies.Title via IllustratedByStudy._ |
| Illustrated by Study Source | The value of LOOKUP(IllustratedByStudy, Studies[StudyId], Studies[Source]). | _Lookup: Studies.Source via IllustratedByStudy — the citation for the study that best illustrates this tradition._ |
| Illustrated by Study Distortion Type | The value of LOOKUP(IllustratedByStudy, TreatmentRankings[Study], TreatmentRankings[DistortionType]). | _Lookup: TreatmentRankings.DistortionType for the illustrated study._ |
| Supporting Conclusion Title | The value of LOOKUP(SupportingConclusion, Conclusions[ConclusionId], Conclusions[Title]). | _Lookup: Conclusions.Title via SupportingConclusion._ |
| Supporting Conclusion Category | The value of LOOKUP(SupportingConclusion, Conclusions[ConclusionId], Conclusions[Category]). | _Lookup: Conclusions.Category via SupportingConclusion._ |
| Researcher Count | The number of researchers related to the research tradition. | _Count of researchers in this tradition._ |
| Study Count | The number of studies related to the research tradition. | _Count of studies in this model whose TraditionId matches this tradition._ |
| Loop Count | The number of loops related to the research tradition. | _Count of Effortless Loops that drew primarily on this tradition's conceptual vocabulary._ |

<details open>
<summary>Example data</summary>

| Name | Era | Core Concern | Primary Venue | Key Claim | Open Question | Verified by Deep Research | Illustrated by Study | Supporting Conclusion | Illustrated by Study Title ƒ | Illustrated by Study Source ƒ | Illustrated by Study Distortion Type ƒ | Supporting Conclusion Title ƒ | Supporting Conclusion Category ƒ | Researcher Count ƒ | Study Count ƒ | Loop Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Historical Statistical Origins | 1899–1972 | Documenting that aggregate and partial associations can differ or reverse | Biometrika; Journal of the Royal Statistical Society | The reversal is a well-defined mathematical property of weighted averages, not a logical paradox — formalised by Blyth (1972) | Whether "disappearing association" (Pearson/Yule) and "sign reversal" (Cohen/Nagel) are the same phenomenon or two distinct effects | true | kidney-1986 | conc-01-paradox-is-derived | — | — | — | — | — | 5 | 97 | 29 |
| Philosophy of Science / Probabilistic Causality | 1956–present | Whether probabilistic associations alone can ground causal claims — the paradox is the stress test | Philosophy of Science; Nous; Cambridge studies in probability/induction | Cartwright (1979): causes must raise probabilities relative to ALL background contexts, not just the aggregate. Statistical accounts of causation fail without this constraint. | Whether the probabilistic causality framework is ultimately reducible to a causal graph account (Pearl) or remains genuinely distinct | true | berkeley-1973 | conc-09-causal-vs-geometric | — | — | — | — | — | 4 | 0 | 0 |
| Causal Graphical / DAG Tradition | 1988–present | Identifying the structural (graph) conditions under which stratification resolves or worsens the paradox | JMLR; UAI; Artificial Intelligence; MIT Press books | The paradox is a confounding problem solvable via the back-door criterion; a DAG over observed variables determines which table (pooled or stratified) is the correct one | Dong, Cai & Zhao (2024): confounding is not the universal source — inter-unit causation and accidental associations also produce the paradox, so DAG adjustment alone is insufficient | true | birth-weight-paradox | conc-09-causal-vs-geometric | — | — | — | — | — | 2 | 65 | 38 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Researcher** | A researcher is identified by its name. | — |
| Name | A defined attribute. | _Full name as commonly cited._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId_ |
| Active Period | A defined attribute. | _Approximate years of relevant work, e.g. "1899"._ |
| Affiliation | A defined attribute. | _Primary institutional affiliation for the relevant work._ |
| Key Contribution | A defined attribute. | _One-sentence description of their specific contribution to the paradox literature._ |
| Signature Work | A defined attribute. | _The canonical paper or book most associated with their contribution._ |
| Relation to Hannan Pearl | A defined attribute. | _How this researcher's line of work relates to or differs from Hannan (aggregation bias) and Pearl (DAG/do-calculus)._ |
| Verified by Deep Research | True when an empty string. | _True if the 2026-06-28 adversarial deep-research pass confirmed this person at high confidence._ |
| Confidence Level | A defined attribute. | _high \| medium \| unverified — matches deep-research vote outcome._ |
| Canonical Study ID | A defined attribute. | _FK → Studies.StudyId. The study in this model that best illustrates this researcher's specific contribution to the Simpson's Paradox literature._ |
| Illustrates Conclusion | A defined attribute. | _FK → Conclusions.ConclusionId. The conclusion in this model that this researcher's work directly supports, challenges, or frames._ |
| Tradition Name | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). | _Lookup: ResearchTraditions.Name via TraditionId._ |
| Tradition Era | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Era]). | _Lookup: ResearchTraditions.Era via TraditionId._ |
| Canonical Study Title | The value of LOOKUP(CanonicalStudyId, Studies[StudyId], Studies[Title]). | _Lookup: Studies.Title via CanonicalStudyId._ |
| Canonical Study Distortion Type | The value of LOOKUP(CanonicalStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). | _Lookup: TreatmentRankings.DistortionType for the canonical study — the geometric type of paradox this researcher's work exemplifies._ |
| Canonical Study Policy Implication | The value of LOOKUP(CanonicalStudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedPolicyImplication]). | _Lookup: TreatmentRankings.CorrectedPolicyImplication for the canonical study._ |
| Illustrates Conclusion Title | The value of LOOKUP(IllustratesConclusion, Conclusions[ConclusionId], Conclusions[Title]). | _Lookup: Conclusions.Title via IllustratesConclusion._ |
| Tradition Key Claim Summary | The value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim]). | _Lookup: ResearchTraditions.KeyClaim via TraditionId — the tradition's signature thesis this researcher contributed to._ |

<details open>
<summary>Example data</summary>

| Name | Tradition ID | Active Period | Affiliation | Key Contribution | Signature Work | Relation to Hannan Pearl | Verified by Deep Research | Confidence Level | Canonical Study ID | Illustrates Conclusion | Tradition Name ƒ | Tradition Era ƒ | Canonical Study Title ƒ | Canonical Study Distortion Type ƒ | Canonical Study Policy Implication ƒ | Illustrates Conclusion Title ƒ | Tradition Key Claim Summary ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Karl Pearson | tradition-historical | 1899 | University College London | First (1899) observed that marginal and partial associations between continuous variables can differ, producing spurious correlations — the pre-Simpson precursor. | Pearson et al. (1899) — early work on genetic inheritance and spurious correlation | Predates both; Pearl's DAG tradition explicitly cites Pearson as the origin point of the confusion his framework resolves | true | high | kidney-1986 | — | — | — | — | — | — | — | — |
| G. Udny Yule | tradition-historical | 1903 | University of Cambridge | Extended Pearson's observation (1903) to categorical data; the phenomenon is sometimes called the Yule–Simpson effect. | Yule (1903) — Notes on the theory of association of attributes in statistics | Provides the categorical-data framing that Hannan's aggregation bias literature builds on; Pearl's back-door criterion addresses exactly what Yule's correlations could not distinguish | true | high | kidney-1986 | — | — | — | — | — | — | — | — |
| Cohen & Nagel | tradition-historical | 1934 | Columbia University | First documented sign reversal specifically (association flipping direction, not merely disappearing), predating Simpson's 1951 paper. | Cohen & Nagel (1934) — An Introduction to Logic and Scientific Method | Provided the logical/philosophical framing that the philosophy-of-science tradition (Cartwright, Eells) built on | true | high | berkeley-1973 | conc-03-binary-excludes-partial | — | — | — | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Synthetic Phase** | A synthetic phase is identified by its name. | — |
| Name | The same as its phase ID. | _Display label._ |
| Param Stratum Fraction | A defined attribute. | _w — fraction of total cases in the hard (stratum-1) subgroup. Range 0.30–0.75 in this grid._ |
| Param Stratum Gap1 | A defined attribute. | _g1 — signed treatment advantage (rate_A − rate_B) in the hard stratum. Positive means A wins stratum 1._ |
| Param Stratum Gap2 | A defined attribute. | _g2 — signed treatment advantage in the easy stratum. Negative g2 enables type-B (partial reversal) cells._ |
| Param Allocation Bias | A defined attribute. | _b — allocation bias in stratum 1: extra fraction of stratum-1 cases assigned to treatment A above 50/50. Range 0.00–0.95._ |
| Phase S1 Total | Computed as 200 times the param stratum fraction rounded to the nearest whole number. | _Total cases in stratum 1 = ROUND(200 × ParamStratumFraction)._ |
| Phase NA1 | Computed as the phase s1 total times 0.5 plus the param allocation bias divided by 2 rounded to the nearest whole number. | _Treatment-A cases in stratum 1._ |
| Phase NB1 | Computed as the phase s1 total minus the phase NA1. | _Treatment-B cases in stratum 1._ |
| Phase NA2 | Computed as 100 minus the phase NA1. | _Treatment-A cases in stratum 2._ |
| Phase NB2 | Computed as 100 minus the phase NB1. | _Treatment-B cases in stratum 2._ |
| Phase Rate A1 | Computed as 0.45 plus the param stratum gap1 divided by 2. | _Success rate for A in hard stratum._ |
| Phase Rate B1 | Computed as 0.45 minus the param stratum gap1 divided by 2. | _Success rate for B in hard stratum._ |
| Phase Rate A2 | Computed as 0.75 plus the param stratum gap2 divided by 2. | _Success rate for A in easy stratum._ |
| Phase Rate B2 | Computed as 0.75 minus the param stratum gap2 divided by 2. | _Success rate for B in easy stratum._ |
| Phase Pooled Rate a | Computed as the phase NA1 times the phase rate a1 plus the phase NA2 times the phase rate a2 divided by 100. | _Pooled success rate for treatment A._ |
| Phase Pooled Rate B | Computed as the phase NB1 times the phase rate b1 plus the phase NB2 times the phase rate b2 divided by 100. | _Pooled success rate for treatment B._ |
| Phase Signed Pooled Gap | Computed as the phase pooled rate a minus the phase pooled rate b. | _Pooled rate gap (A minus B)._ |
| Phase Corrected Gap | Computed as the param stratum fraction times the param stratum gap1 plus 1 minus the param stratum fraction times the param stratum gap2. | _Allocation-free equal-weight gap = w×g1 + (1−w)×g2._ |
| Phase Strata Won by Loser | Determined by priority: the count of the following that hold: the param stratum gap1 is less than 0 and the param stratum gap2 is less than 0 if the phase signed pooled gap is greater than 0; in all other cases, the count of the following that hold: the param stratum gap1 is greater than 0 and the param stratum gap2 is greater than 0. | _Count of strata whose per-stratum winner disagrees with the pooled winner._ |
| Phase Reversal Intensity | Computed as the phase strata won by loser divided by 2. | _PhaseStrataWonByLoser / 2 for this 2-stratum template._ |
| Phase is Sign Flip | True when the phase signed pooled gap is less than 0 if the phase corrected gap is greater than 0, in all other cases the phase signed pooled gap is greater than 0. | _TRUE when equal-weight and pooled gaps have opposite signs._ |
| Phase Allocation Distortion | Computed as the absolute value of the phase corrected gap minus the phase signed pooled gap. | _\|PhaseCorrectedGap − PhaseSignedPooledGap\|._ |
| Phase Distortion Type | Determined by priority: “A” if all of the following hold: the phase is sign flip flag is set and the phase reversal intensity is 1; “B” if all of the following hold: the phase is sign flip flag is set and the phase reversal intensity is less than 1; “C+” if all of the following hold: the phase is sign flip flag is not set; the phase allocation distortion is greater than 0.01; and the absolute value of the phase signed pooled gap is greater than the absolute value of the phase corrected gap plus 0.001; “C-” if all of the following hold: the phase is sign flip flag is not set; the phase allocation distortion is greater than 0.01; and the absolute value of the phase signed pooled gap is less than the absolute value of the phase corrected gap minus 0.001; in all other cases, “D”. | _Five-type geometric classification at this parameter point._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Param Stratum Fraction | Param Stratum Gap1 | Param Stratum Gap2 | Param Allocation Bias | Phase S1 Total ƒ | Phase NA1 ƒ | Phase NB1 ƒ | Phase NA2 ƒ | Phase NB2 ƒ | Phase Rate A1 ƒ | Phase Rate B1 ƒ | Phase Rate A2 ƒ | Phase Rate B2 ƒ | Phase Pooled Rate a ƒ | Phase Pooled Rate B ƒ | Phase Signed Pooled Gap ƒ | Phase Corrected Gap ƒ | Phase Strata Won by Loser ƒ | Phase Reversal Intensity ƒ | Phase is Sign Flip ƒ | Phase Allocation Distortion ƒ | Phase Distortion Type ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| phase-w30-g104-g200-b00 | 0.3 | 0.04 | -0.08 | 0.0 | 60.0 | 30.0 | 30.0 | 70.0 | 70.0 | 0.47000000000000003 | 0.43 | 0.71 | 0.79 | 0.638 | 0.682 | -0.04400000000000004 | -0.044 | 1.0 | 0.5 | false | 4.163336342344337e-17 | D |
| phase-w30-g104-g200-b30 | 0.3 | 0.04 | -0.08 | 0.3 | 60.0 | 39.0 | 21.0 | 61.0 | 79.0 | 0.47000000000000003 | 0.43 | 0.71 | 0.79 | 0.6164000000000001 | 0.7143999999999999 | -0.09799999999999986 | -0.044 | 1.0 | 0.5 | false | 0.05399999999999987 | C+ |
| phase-w30-g104-g200-b60 | 0.3 | 0.04 | -0.08 | 0.6 | 60.0 | 48.0 | 12.0 | 52.0 | 88.0 | 0.47000000000000003 | 0.43 | 0.71 | 0.79 | 0.5948 | 0.7468 | -0.15200000000000002 | -0.044 | 1.0 | 0.5 | false | 0.10800000000000003 | C+ |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Phase Diagram Summary** | A phase diagram summary is identified by its name. | — |
| Name | The same as its phase diagram ID. | _Display label._ |
| Phase Point Count | Computed as the phase type a count plus the phase type b count plus the phase type c plus count plus the phase type c minus count plus the phase type d count. | _Total grid points in SyntheticPhase (sum of type counts). Refreshed from vw_synthetic_phase by 05b-customize-data.sql._ |
| Phase Type a Count | A defined attribute. | _Grid points classified as type A. Populated from vw_synthetic_phase by 05b-customize-data.sql._ |
| Phase Type B Count | A defined attribute. | _Grid points classified as type B. Populated from vw_synthetic_phase by 05b-customize-data.sql._ |
| Phase Type C Plus Count | A defined attribute. | _Grid points classified as type C+. Populated from vw_synthetic_phase by 05b-customize-data.sql._ |
| Phase Type C Minus Count | A defined attribute. | _Grid points classified as type C-. Populated from vw_synthetic_phase by 05b-customize-data.sql._ |
| Phase Type D Count | A defined attribute. | _Grid points classified as type D. Populated from vw_synthetic_phase by 05b-customize-data.sql._ |
| All Five Types Present | True when all of the following hold: the phase type a count is greater than 0; the phase type b count is greater than 0; the phase type c plus count is greater than 0; the phase type c minus count is greater than 0; and the phase type d count is greater than 0. | _TRUE when every DistortionType cell has at least one grid point._ |
| Phase Taxonomy Witness | Computed as “A:”, followed by the phase type a count, followed by “ B:”, followed by the phase type b count, followed by “ C+:”, followed by the phase type c plus count, followed by “ C-:”, followed by the phase type c minus count, followed by “ D:”, followed by the phase type d count. | _Human-readable witness string of type counts across the grid._ |
| Phase Witness Note | Determined by priority: “PASS: all five distortion types populated in parameter space” if the all five types present flag is set; in all other cases, “FAIL: missing distortion type in grid”. | _PASS/FAIL summary for taxonomy completeness._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Phase Point Count ƒ | Phase Type a Count | Phase Type B Count | Phase Type C Plus Count | Phase Type C Minus Count | Phase Type D Count | All Five Types Present ƒ | Phase Taxonomy Witness ƒ | Phase Witness Note ƒ |
|---|---|---|---|---|---|---|---|---|---|
| phase-diagram-v1 | 0 | 0 | 0 | 0 | 0 | 0 | false | A:0 B:0 C+:0 C-:0 D:0 | FAIL: missing distortion type in grid |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Ingestion Protocol** | An ingestion protocol is identified by its name. | — |
| Name | The same as its protocol ID. | _Display label._ |
| Rule Type | A defined attribute. | _required-input \| structural \| inclusion \| exclusion \| adapter-metadata_ |
| Target Table | A defined attribute. | _Rulebook table this item applies to._ |
| Field Name | A defined attribute. | _Column name when RuleType=required-input._ |
| Requirement Statement | A defined attribute. | _Plain-English statement of the requirement._ |
| Mechanical Check | A defined attribute. | _How to verify compliance before classification._ |
| Sort Order | A defined attribute. | _Display order in the ingestion checklist._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Rule Type | Target Table | Field Name | Requirement Statement | Mechanical Check | Sort Order |
|---|---|---|---|---|---|---|
| ingest-input-study | required-input | CaseCells | Study | Every cell row must name its parent study with a stable unique slug. | Non-empty string; identical across all cells in the study; matches Studies.StudyId. | 1 |
| ingest-input-stratum | required-input | CaseCells | StratumLabel | Every cell must name its stratum — the subgroup being stratified on. | Non-empty string; consistent label for both A and B cells within the same stratum. | 2 |
| ingest-input-treatment | required-input | CaseCells | TreatmentLabel | Every cell must be labeled A or B — exactly two treatments per study. | Value in {A, B}; both labels appear. | 3 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Ingestion Summary** | An ingestion summary is identified by its name. | — |
| Name | The same as its ingestion summary ID. | _Display label._ |
| Protocol Item Count | The number of ingestion protocol related to the ingestion summary. | _Total contract items. Fixed loop-90: COUNTIFS(...,"<>") mistranslates to a literal '<>' string-equality filter (a known transpiler bug) instead of IS NOT NULL, always returning 0; replaced with bare COUNT(), which transpiles correctly._ |
| Corpus Cell Count | The number of case cells related to the ingestion summary. | _Total CaseCell rows. Fixed loop-90 (see ProtocolItemCount)._ |
| Valid Cell Count | The number of case cells related to the ingestion summary. | _Valid CaseCells._ |
| All Cells Valid | True when the valid cell count is the corpus cell count. | _Every cell passes validity predicate._ |
| Study Count | The number of studies related to the ingestion summary. | _Count of studies subject to the ingestion contract (excludes control studies, loop-92 -- control studies were never encoded with paired treatment arms, so IngestionCellParity is structurally undefined for them, not a real ingestion defect)._ |
| Structural Compliant Count | The number of studies related to the ingestion summary. | _Studies with IngestionCellParity._ |
| All Studies Structural | True when the structural compliant count is the study count. | _All studies structurally valid._ |
| Real Study Count | The number of the ingestion summary's studies that are not control-study. | _Non-synthetic, non-control studies (loop-92 -- control studies were never encoded with paired treatment arms, so they are outside the ingestion contract's scope, same as StructuralCompliantCount's StudyCount)._ |
| Real Fully Compliant Count | The number of studies related to the ingestion summary. | _Real studies with IngestionCompliance=all._ |
| All Real Studies Compliant | True when the real fully compliant count is the real study count. | _All real studies fully compliant._ |
| Ingestion Contract Passes | True when all of the following hold: the all cells valid flag is set; the all studies structural flag is set; and the all real studies compliant flag is set. | _Full contract passes._ |
| Ingestion Witness Note | Determined by priority: “PASS: ”, followed by the protocol item count, followed by “ contract items; ”, followed by the corpus cell count, followed by “ cells valid; ”, followed by the real fully compliant count, followed by a slash, followed by the real study count, followed by “ real studies fully compliant” if the ingestion contract passes flag is set; in all other cases, “FAIL: ingestion contract violated”. | _PASS/FAIL summary._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Protocol Item Count ƒ | Corpus Cell Count ƒ | Valid Cell Count ƒ | All Cells Valid ƒ | Study Count ƒ | Structural Compliant Count ƒ | All Studies Structural ƒ | Real Study Count ƒ | Real Fully Compliant Count ƒ | All Real Studies Compliant ƒ | Ingestion Contract Passes ƒ | Ingestion Witness Note ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ingestion-v1 | 17 | 1524 | 1524 | true | 242 | 0 | false | 233 | 0 | false | false | FAIL: ingestion contract violated |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Candidate Study Catalog** | A candidate study catalog is identified by its name. | — |
| Name | The same as its candidate ID. | _Display label._ |
| Proposed Study ID | A defined attribute. | _Stable slug to assign in Studies when imported._ |
| Title | A defined attribute. | _Human-readable study title._ |
| Citation | A defined attribute. | _Primary publication citation._ |
| Source URL | A defined attribute. | _URL to source paper or data._ |
| Domain | A defined attribute. | _Domain tag: medicine, epidemiology, legal, sports, education, economics, social-science._ |
| Stratum Variable Name | A defined attribute. | _Pre-registered stratifying variable name for encoding._ |
| Expected Distortion Type | A defined attribute. | _Hypothesized DistortionType after classification: A, B, C+, C-, D, or unknown._ |
| Ingestion Status | A defined attribute. | _imported \| candidate \| blocked \| rejected_ |
| Priority | A defined attribute. | _1=high priority encode next; 5=blocked/duplicate._ |
| Stratum Count Estimate | A defined attribute. | _Expected number of strata (minimum 2)._ |
| Data Source Note | A defined attribute. | _Where to find cell counts and encoding notes._ |
| Linked Study ID | A defined attribute. | _Studies.StudyId when IngestionStatus=imported._ |
| Publication Year | A defined attribute. | _Publication year when known._ |
| Is Ready to Encode | True when all of the following hold: the ingestion status is “candidate”; the proposed study ID has a value; the citation has a value; and the stratum variable name has a value. | _TRUE when candidate has citation, proposed id, and stratum variable — ready for an import session._ |
| Is Imported | True when the ingestion status is “imported”. | _TRUE when already in corpus._ |
| Observed Distortion Type | The value of LOOKUP(LinkedStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). | _Actual DistortionType from TreatmentRankings when imported._ |
| Type Prediction Match | True when the imported flag is set and the observed distortion type is the expected distortion type. | _TRUE when observed type matches expected (imported rows only)._ |
| Expected Sign Flip | True when at least one of the following holds: the expected distortion type is “A” or the expected distortion type is “B”. | _TRUE when curator tagged ExpectedDistortionType as A or B (sign-flip expectation)._ |
| Observed Sign Flip Type | True when the imported flag is set and at least one of the following holds: the observed distortion type is “A” or the observed distortion type is “B”. | _TRUE when observed DistortionType is A or B (imported rows only)._ |
| Sign Flip Prediction Match | True when all of the following hold: the imported flag is set and the expected sign flip flag is set and the observed sign flip type flag is set. | _TRUE when Expected A∪B and observed is A∪B — weaker flip-type prediction test._ |
| Data Acquisition Status | A defined attribute. | _not_started \| downloaded \| manual_only \| blocked_ |
| Reversal Mechanism | A defined attribute. | _Plain-language reversal mechanism from expansion plan._ |
| Paradox Confirmation | A defined attribute. | _confirmed \| plausible \| pending \| not_applicable_ |
| Expansion Wave | A defined attribute. | _Catalog wave tag; loop-67 expansion rows = expansion-wave-1._ |
| Is Data Ready | True when at least one of the following holds: the data acquisition status is “downloaded” or the data acquisition status is “manual_only”. | _TRUE when stratified data is downloaded or available from published tables._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Proposed Study ID | Title | Citation | Source URL | Domain | Stratum Variable Name | Expected Distortion Type | Ingestion Status | Priority | Stratum Count Estimate | Data Source Note | Linked Study ID | Publication Year | Is Ready to Encode ƒ | Is Imported ƒ | Observed Distortion Type ƒ | Type Prediction Match ƒ | Expected Sign Flip ƒ | Observed Sign Flip Type ƒ | Sign Flip Prediction Match ƒ | Data Acquisition Status | Reversal Mechanism | Paradox Confirmation | Expansion Wave | Is Data Ready ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| cand-kidney-1986 | kidney-1986 | Kidney Stone Treatment (Charig 1986) | Charig CR et al. BMJ 1986;292:879. | https://www.bmj.com/content/292/6524/879 | medicine | stone_size | A | imported | 0 | 2 | Already in corpus. | kidney-1986 | 1986 | false | true | — | false | true | false | false | manual_only | Encoded in prior import wave. | confirmed | — | true |
| cand-berkeley-1973 | berkeley-1973 | UC Berkeley Admissions (Bickel 1975) | Bickel PJ et al. Science 1975;187:398-404. | https://www.science.org/doi/10.1126/science.187.4175.398 | social-science | department | B | imported | 0 | 2 | Already in corpus. | berkeley-1973 | 1975 | false | true | — | false | true | false | false | manual_only | Encoded in prior import wave. | confirmed | — | true |
| cand-reintjes-2000 | reintjes-2000 | Antibiotic Prophylaxis UTI (Reintjes 2000) | Reintjes R et al. Epidemiology 2000;11(1):81-83. | https://pubmed.ncbi.nlm.nih.gov/10615849/ | epidemiology | hospital_incidence_level | A | imported | 0 | 2 | Already in corpus. | reintjes-2000 | 2000 | false | true | — | false | true | false | false | manual_only | Encoded in prior import wave. | confirmed | — | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Corpus Catalog Summary** | A corpus catalog summary is identified by its name. | — |
| Name | The same as its catalog summary ID. | _Display label._ |
| Total Catalog Entries | The number of candidate study catalog related to the corpus catalog summary. | _All catalog rows. Fixed loop-90 (see IngestionSummary.ProtocolItemCount for why COUNTIFS(...,"<>") is unsafe)._ |
| Imported Count | The number of candidate study catalog related to the corpus catalog summary. | _Rows already imported._ |
| Candidate Count | The number of candidate study catalog related to the corpus catalog summary. | _Rows queued for import._ |
| Blocked Count | The number of candidate study catalog related to the corpus catalog summary. | _Duplicate or blocked rows._ |
| Ready to Encode Count | The number of candidate study catalog related to the corpus catalog summary. | _Candidates passing IsReadyToEncode._ |
| High Priority Count | The number of the corpus catalog summary's high priorities. | _Candidates with Priority <= 2._ |
| Import Session Ready | True when all of the following hold: the candidate count is at least 20 and the ready to encode count is at least 15. | _TRUE when backlog is large enough for a bulk import session._ |
| Type Prediction Match Count | The number of candidate study catalog related to the corpus catalog summary. | _Imported catalog rows where ObservedDistortionType exactly matches ExpectedDistortionType._ |
| Type Prediction Mismatch Count | The number of the corpus catalog summary's candidate study catalog that are not type prediction match. | _Imported catalog rows where exact type prediction failed._ |
| Sign Flip Prediction Eligible Count | The number of the corpus catalog summary's candidate study catalog that are expected sign flip. | _Imported rows where ExpectedDistortionType was A or B._ |
| Sign Flip Prediction Match Count | The number of candidate study catalog related to the corpus catalog summary. | _Expected A∪B rows where observed type is also A∪B._ |
| Type Prediction Match Rate | Determined by priority: an empty string if the imported count is 0; in all other cases, the type prediction match count divided by the imported count. | _Exact-match rate across imported catalog rows._ |
| Sign Flip Prediction Match Rate | Determined by priority: an empty string if the sign flip prediction eligible count is 0; in all other cases, the sign flip prediction match count divided by the sign flip prediction eligible count. | _Sign-flip-type match rate among Expected A∪B rows._ |
| Catalog Witness Note | Determined by priority: “READY: ”, followed by the ready to encode count, followed by “ encode-ready (”, followed by the data ready count, followed by “ data-ready) of ”, followed by the candidate count, followed by “ candidates” if the import session ready flag is set; in all other cases, “BUILDING: ”, followed by the candidate count, followed by “ candidates — ”, followed by the data ready count, followed by “ data-ready, ”, followed by the ready to encode count, followed by “ encode-ready”. | _Human-readable readiness summary._ |
| Catalog Prediction Witness Note | Computed as “exact=”, followed by the type prediction match count, followed by a slash, followed by the imported count, followed by “ (”, followed by the type prediction match rate times 100 rounded to 1 decimal place(s), followed by “%); flipPred=”, followed by the sign flip prediction match count, followed by a slash, followed by the sign flip prediction eligible count, followed by “ (”, followed by the sign flip prediction match rate times 100 rounded to 1 decimal place(s), followed by “%)”. ⚠︎ mechanical <!-- rulespeak:reword --> | _Loop-65 type-prediction audit summary._ |
| Data Ready Count | The number of the corpus catalog summary's candidate study catalog that have a ingestion status of “candidate”. | _Candidates with IsDataReady=TRUE._ |
| Encode Pipeline Ready Count | The number of the corpus catalog summary's candidate study catalog that are data-ready. | _Candidates both data-ready and encode-ready._ |
| Expansion Candidate Count | The number of candidate study catalog related to the corpus catalog summary. | _Loop-67 expansion-wave-1 candidates._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Total Catalog Entries ƒ | Imported Count ƒ | Candidate Count ƒ | Blocked Count ƒ | Ready to Encode Count ƒ | High Priority Count ƒ | Import Session Ready ƒ | Type Prediction Match Count ƒ | Type Prediction Mismatch Count ƒ | Sign Flip Prediction Eligible Count ƒ | Sign Flip Prediction Match Count ƒ | Type Prediction Match Rate ƒ | Sign Flip Prediction Match Rate ƒ | Catalog Witness Note ƒ | Catalog Prediction Witness Note ƒ | Data Ready Count ƒ | Encode Pipeline Ready Count ƒ | Expansion Candidate Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| catalog-v1 | 237 | 235 | 0 | 2 | 0 | 0 | false | 0 | 235 | 159 | 0 | 0.0 | 0.0 | BUILDING: 0 candidates — 0 data-ready, 0 encode-ready | exact=0/235 (0%); flipPred=0/159 (0%) | 0 | 0 | 130 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Domain Expansion Target** | A domain expansion target is identified by its name. | — |
| Name | The same as its domain target ID. | _Display label._ |
| Domain | A defined attribute. | _Domain tag matching Studies.Domain._ |
| Legacy Domain Alias | A defined attribute. | _Studies.Domain slug for legacy imported corpus rows._ |
| Target Min Count | A defined attribute. | _Minimum real studies desired in this domain._ |
| Current Imported Count | The number of the domain expansion target's studies that are not synthetic. | _Real studies in corpus matching LegacyDomainAlias (or Domain when no alias)._ |
| Candidate Queued Count | The number of the domain expansion target's candidate study catalog that have a ingestion status of “candidate”. | _Catalog candidates in this domain._ |
| Projected Count | Computed as the current imported count plus the candidate queued count. | _Current + queued candidates._ |
| Gap Count | Computed as the largest of 0 and the target min count minus the projected count. | _Studies still needed to hit target after queued imports._ |
| Is Under Represented | True when the projected count is less than the target min count. | _TRUE when projected count still below target._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Domain | Legacy Domain Alias | Target Min Count | Current Imported Count ƒ | Candidate Queued Count ƒ | Projected Count ƒ | Gap Count ƒ | Is Under Represented ƒ |
|---|---|---|---|---|---|---|---|---|
| domain-target-economics | economics | economics | 25 | — | 0 | 0 | 25 | true |
| domain-target-criminal-justice | criminal-justice | legal | 15 | — | 0 | 0 | 15 | true |
| domain-target-higher-education | higher-education | education | 15 | — | 0 | 0 | 15 | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Study Import Template** | A study import template is identified by its name. | — |
| Name | The same as its template step ID. | _Display label._ |
| Sort Order | A defined attribute. | _Order to execute during import._ |
| Target Table | A defined attribute. | _Rulebook table to write._ |
| Row Description | A defined attribute. | _What rows to create._ |
| Required Fields | A defined attribute. | _Key columns that must be populated._ |
| Mechanical Check | A defined attribute. | _How to verify step complete._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Sort Order | Target Table | Row Description | Required Fields | Mechanical Check |
|---|---|---|---|---|---|
| import-step-studies | 1 | Studies | One Studies row with StudyId, Title, Source, SourceUrl, Domain, PublicationYear, IsSynthetic=FALSE. | StudyId, Title, Source, SourceUrl | StudyId unique; Source is citation string. |
| import-step-stratum-var | 2 | StratumVariables | One StratumVariables row naming the confounder before classification. | VariableName, CausalRole, MechanismNote | CausalRole in {confounder, mediator, contested, unknown}. |
| import-step-treatments | 3 | Treatments | Two Treatments rows (A and B) with human-readable descriptions. | TreatmentId, Study, TreatmentLabel, Description | Exactly two rows per study. |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Sweep Study Config** | A sweep study config is identified by its name. | — |
| Name | The same as its config ID. | _Display label._ |
| Study ID | A defined attribute. | _FK to Studies.StudyId._ |
| Sweep Stratum Label | A defined attribute. | _Stratum whose A/B allocation is swept (highest \|AllocationBias\| in original data)._ |
| N Sweep Stratum Total | A defined attribute. | _Total cases in the sweep stratum (fixed across sweep rows)._ |
| Sweep Rate a | A defined attribute. | _Success rate for treatment A in the sweep stratum._ |
| Sweep Rate B | A defined attribute. | _Success rate for treatment B in the sweep stratum._ |
| N Fixed a | A defined attribute. | _A cases in all non-swept strata (fixed)._ |
| N Fixed B | A defined attribute. | _B cases in all non-swept strata (fixed)._ |
| Fixed Rate a | A defined attribute. | _Weighted success rate for A in fixed strata._ |
| Fixed Rate B | A defined attribute. | _Weighted success rate for B in fixed strata._ |
| Original Alloc Fraction a | A defined attribute. | _Observed fraction of sweep-stratum cases assigned to treatment A._ |
| Sweep Corrected Gap | A defined attribute. | _Allocation-free gap: sum_s (n_s/N)*(rate_As-rate_Bs). Invariant under within-stratum reallocation._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Study ID | Sweep Stratum Label | N Sweep Stratum Total | Sweep Rate a | Sweep Rate B | N Fixed a | N Fixed B | Fixed Rate a | Fixed Rate B | Original Alloc Fraction a | Sweep Corrected Gap |
|---|---|---|---|---|---|---|---|---|---|---|---|
| kidney-1986 | kidney-1986 | large | 343.0 | 0.730038 | 0.6875 | 87.0 | 270.0 | 0.931034 | 0.866667 | 0.766764 | 0.053671 |
| balanced-synthetic | balanced-synthetic | easy | 200.0 | 0.6 | 0.5 | 100.0 | 100.0 | 0.6 | 0.5 | 0.5 | 0.1 |
| kidney-balanced | kidney-balanced | small | 350.0 | 0.931429 | 0.868571 | 175.0 | 175.0 | 0.731429 | 0.685714 | 0.5 | 0.054286 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Substrate Conformance Field** | A substrate conformance field is identified by its name. | — |
| Name | The same as its field ID. | _Display label._ |
| Source Table | A defined attribute. | _TreatmentRankings \| StratumSummaries \| StratumVariables_ |
| Field Name | A defined attribute. | _PascalCase rulebook field name._ |
| Pg Column | A defined attribute. | _snake_case vw_* column._ |
| Owl Local Name | A defined attribute. | _camelCase OWL property local name._ |
| Data Type | A defined attribute. | _float \| int \| bool \| str_ |
| Assert From Postgres | True when an empty string. | _TRUE when OWL cannot derive this field yet and Postgres value is asserted before SHACL fixpoint._ |
| In Compare Set | True when an empty string. | _TRUE when reason.py diffs this field between substrates._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Source Table | Field Name | Pg Column | Owl Local Name | Data Type | Assert From Postgres | In Compare Set |
|---|---|---|---|---|---|---|---|
| tr-pooled-rate-a | TreatmentRankings | PooledRateA | pooled_rate_a | pooledRateA | float | false | true |
| tr-pooled-rate-b | TreatmentRankings | PooledRateB | pooled_rate_b | pooledRateB | float | false | true |
| tr-pooled-winner | TreatmentRankings | PooledWinner | pooled_winner | pooledWinner | str | true | true |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Discovery Hypothesis** | A discovery hypothesis is identified by its name. | — |
| Name | The same as its hypothesis ID. | _Display label._ |
| Statement | A defined attribute. | _Natural-language claim under test._ |
| Expected Outcome | A defined attribute. | _Pass criterion in plain language._ |
| Registered in Loop | A defined attribute. | _LoopId where this hypothesis was registered._ |
| Tradition ID | A defined attribute. | _FK → ResearchTraditions.TraditionId._ |
| Epistemic Tier | A defined attribute. | _consistency-check (definition-linked regression) \| corpus-hypothesis (contingent corpus pattern)_ |

<details open>
<summary>Example data</summary>

| Name ƒ | Statement | Expected Outcome | Registered in Loop | Tradition ID | Epistemic Tier |
|---|---|---|---|---|---|
| H-latent-d | More than half of Type-D (SAFE) studies would flip their pooled winner under counterfactual allocation reweighting. | LatentTypeDFraction > 0.5 | loop-61 | tradition-historical | corpus-hypothesis |
| H-purity | Every sign-flip study has SignalPurity strictly below 0.5. | SignFlipSignalPurityMax < 0.5 | loop-61 | tradition-dag | consistency-check |
| H-small-effect | Allocation-stable Type-D studies carry larger observed pooled gaps than latent Type-D studies. | AvgPooledGapStableD > AvgPooledGapLatentD | loop-61 | tradition-epidemiology | corpus-hypothesis |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Discovery Finding** | A discovery finding is identified by its name. | — |
| Name | The same as its finding ID. | _Display label._ |
| Hypothesis ID | A defined attribute. | _FK → DiscoveryHypotheses.HypothesisId._ |
| Hypothesis Statement | The value of LOOKUP(HypothesisId, DiscoveryHypotheses[HypothesisId], DiscoveryHypotheses[Statement]). | _Lookup: DiscoveryHypotheses.Statement._ |
| Observed Metric | Computed as the value of IF(HypothesisId = "H-latent-d", CONCAT("fraction=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LatentTypeDFraction])), IF(HypothesisId = "H-purity", CONCAT("maxPurity=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipSignalPurityMax])), IF(HypothesisId = "H-small-effect", CONCAT("stable=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapStableD]), " latent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapLatentD])), IF(HypothesisId = "H-econ-zero", CONCAT("flips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipCount])), IF(HypothesisId = "H-domain-dist", CONCAT("epi=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyAvgDistortion]), " edu=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationAvgDistortion])), IF(HypothesisId = "H-causal-manifest", CONCAT("confFlip=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), " collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-causal-latent", CONCAT("collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]), " collLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionLatentOnlyCount]), " collN=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount])), IF(HypothesisId = "H-explained-confounder", CONCAT("ExplainedConfounderCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]), ", ConfounderSignFlipCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount])), IF(HypothesisId = "H-unexplained-nonconfounder", CONCAT("ContestedOrMediatorExplainedCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ContestedOrMediatorExplainedCount])), IF(HypothesisId = "H-catalog-exact-match", CONCAT("exactRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypePredictionMatchRate])), IF(HypothesisId = "H-catalog-flip-prediction", CONCAT("flipPredRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipPredictionMatchRate])), IF(HypothesisId = "H-domain-flip-geometry-controlled", CONCAT("econHighImbFlips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsHighImbalanceSignFlipCount]), "; epiRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyHighImbalanceSignFlipRate]), "; legal=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LegalHighImbalanceSignFlipRate]), "; sports=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsHighImbalanceSignFlipRate])), IF(HypothesisId = "H-collider-no-manifest-v2", CONCAT("collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-cplus-magnitude", CONCAT("C+=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]), " C-=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CMinusAvgDistortion]), " D=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypeDAvgDistortion])), IF(HypothesisId = "H-econ-encoding-selection", CONCAT("EconExpectedAMismatchRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsExpectedAMismatchRate])), IF(HypothesisId = "H-domain-profiles-stable", CONCAT("eduLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationLatentFraction]), " sportsLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsLatentFraction]), " econFlipRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipRate])), IF(HypothesisId = "H-corrected-gap-invariant", CONCAT("maxRange=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[MaxStudySweepCorrectedGapRange]), " fails=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CorrectedGapInvariantFailCount])), IF(HypothesisId = "H-explained-bidirectional", CONCAT("explained=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]), " confFlip=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), " falsePos=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[FalsePositiveExplainedCount]), " unexplained=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount])), IF(HypothesisId = "H-collider-no-manifest-theorem", CONCAT("collN=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount]), " collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-theorem-portfolio", CONCAT("theoremCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TheoremCount])), IF(HypothesisId = "H-age-identity-flip-rate", CONCAT("rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityManifestFlipRate]), ", n=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityStudyCount])), IF(HypothesisId = "H-identity-map-coverage", CONCAT("coverage=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[IdentityMapCoverageRate])), IF(HypothesisId = "H-severity-medicine-manifest", CONCAT("medicine_flip_rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityMedicineManifestFlipRate])), IF(HypothesisId = "H-severity-epi-latent-only", CONCAT("epi_manifest_count=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityEpiManifestFlipCount])), IF(HypothesisId = "H-mechanism-other-drain", CONCAT("other_count=", LOOKUP("cluster-id-mechanism-other", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])), IF(HypothesisId = "H-selection-frailty-zero-manifest", CONCAT("manifest=", LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]), ", n=", LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])), IF(HypothesisId = "H-collider-identity-low-manifest", CONCAT("rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderIdentityManifestFlipRate])), IF(HypothesisId = "H-geographic-stable-type-d", CONCAT("type_d_frac=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicTypeDFraction])), IF(HypothesisId = "H-unexplained-flips-only-nonconfounders", CONCAT("unexplained_confounder_flips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount])), IF(HypothesisId = "H-confounder-drift-type-d", CONCAT("severity=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]), " geography=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]), " situational=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]), " age=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeDriftDirection]), " institutional=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[InstitutionalDriftDirection]), " socioeconomic=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SocioeconomicDriftDirection])), ""))))))))))))))))))))))))))))). | _Witnessed metric value from ModelSummary for this hypothesis._ |
| Is Confirmed | True when the value of IF(HypothesisId = "H-latent-d", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LatentTypeDFraction]) > 0.5, IF(HypothesisId = "H-purity", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipSignalPurityMax]) < 0.5, IF(HypothesisId = "H-small-effect", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapStableD]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapLatentD]), IF(HypothesisId = "H-econ-zero", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipCount]) = 0, IF(HypothesisId = "H-domain-dist", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationAvgDistortion]), IF(HypothesisId = "H-causal-manifest", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]) >= 10), IF(HypothesisId = "H-causal-latent", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionLatentOnlyCount]) >= 5), IF(HypothesisId = "H-explained-confounder", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) = LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) >= 10), IF(HypothesisId = "H-unexplained-nonconfounder", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ContestedOrMediatorExplainedCount]) = 0, IF(HypothesisId = "H-catalog-exact-match", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypePredictionMatchRate]) < 0.5, IF(HypothesisId = "H-catalog-flip-prediction", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipPredictionMatchRate]) < 0.5, IF(HypothesisId = "H-domain-flip-geometry-controlled", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsHighImbalanceSignFlipCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyHighImbalanceSignFlipRate]) > 0.15), IF(HypothesisId = "H-collider-no-manifest-v2", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, IF(HypothesisId = "H-cplus-magnitude", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CMinusAvgDistortion]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypeDAvgDistortion])), IF(HypothesisId = "H-econ-encoding-selection", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsExpectedAMismatchRate]) > 0.5, IF(HypothesisId = "H-domain-profiles-stable", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationLatentFraction]) > 0.5, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsLatentFraction]) > 0.5, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipRate]) < 0.05), IF(HypothesisId = "H-corrected-gap-invariant", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[MaxStudySweepCorrectedGapRange]) < 0.0001, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CorrectedGapInvariantFailCount]) = 0), IF(HypothesisId = "H-explained-bidirectional", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) = LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[FalsePositiveExplainedCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount]) = 0), IF(HypothesisId = "H-collider-no-manifest-theorem", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount]) >= 10), IF(HypothesisId = "H-theorem-portfolio", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TheoremCount]) >= 4, IF(HypothesisId = "H-age-identity-flip-rate", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityManifestFlipRate]) >= 0.40, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityStudyCount]) >= 10), IF(HypothesisId = "H-identity-map-coverage", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[IdentityMapCoverageRate]) >= 0.95, IF(HypothesisId = "H-severity-medicine-manifest", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityMedicineManifestFlipRate]) >= 0.45, IF(HypothesisId = "H-severity-epi-latent-only", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityEpiManifestFlipCount]) = 0, IF(HypothesisId = "H-mechanism-other-drain", LOOKUP("cluster-id-mechanism-other", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) <= 5, IF(HypothesisId = "H-selection-frailty-zero-manifest", AND(LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]) = 0, LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 3), IF(HypothesisId = "H-collider-identity-low-manifest", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderIdentityManifestFlipRate]) <= 0.15, LOOKUP("cluster-id-collider-proxy", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 5), IF(HypothesisId = "H-geographic-stable-type-d", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicTypeDFraction]) >= 0.25, LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 3), IF(HypothesisId = "H-unexplained-flips-only-nonconfounders", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount]) = 0, IF(HypothesisId = "H-confounder-drift-type-d", AND(OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]) = "single-decade"), OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]) = "single-decade"), OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]) = "single-decade"), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeDriftDirection]) <> "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[InstitutionalDriftDirection]) <> "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SocioeconomicDriftDirection]) <> "rising"), FALSE())))))))))))))))))))))))))))))). | _TRUE when the witnessed metric satisfies the pre-registered ExpectedOutcome._ |
| Evidence | Determined by priority: “PASS: ”, followed by the observed metric if the is confirmed is true; “FAIL: ”, followed by the observed metric if the is confirmed is false; in all other cases, an empty string. | _Pass/fail witness string for UI and conclusions._ |
| Witnessed in Loop | A defined attribute. | _LoopId where this finding was witnessed._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Hypothesis ID | Hypothesis Statement ƒ | Observed Metric ƒ | Is Confirmed ƒ | Evidence ƒ | Witnessed in Loop |
|---|---|---|---|---|---|---|
| find-H-latent-d | H-latent-d | — | — | — | FAIL:  | loop-61 |
| find-H-purity | H-purity | — | SignFlipSignalPurityMax=0.4827 (<0.5); melanoma-altman-1991 near-miss: purity=0.479, is_sign_flip=FALSE | true | FAIL:  | loop-64 |
| find-H-small-effect | H-small-effect | — | — | — | FAIL:  | loop-61 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Corpus Domain** | A corpus domain is identified by its name. | — |
| Name | The same as its domain ID. | _Display label._ |
| Display Name | A defined attribute. | _Human-readable domain name._ |
| Expansion Target | A defined attribute. | _Target study count from corpus-expansion-plan.md._ |
| Legacy Studies Domain | A defined attribute. | _Studies.Domain alias for counting already-imported corpus rows._ |
| Plan Source Section | A defined attribute. | _Section heading in corpus-expansion-plan.md._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Display Name | Expansion Target | Legacy Studies Domain | Plan Source Section |
|---|---|---|---|---|
| economics | Economics | 25 | economics | Domain 1: Economics |
| criminal-justice | Criminal Justice | 15 | legal | Domain 2: Criminal Justice |
| higher-education | Higher Education | 15 | education | Domain 3: Higher Education |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Confounder Identity** | A confounder identity is identified by its name. | — |
| Name | The same as its confounder identity ID. | _Display label._ |
| Display Name | A defined attribute. | _Human-readable archetype name._ |
| Mechanism Class | A defined attribute. | _Mechanism taxonomy token._ |
| Description | A defined attribute. | _Narrative description of confounding mechanism._ |
| Policy Default | A defined attribute. | _Default analytic policy for this confounding archetype._ |
| Study Count | The number of stratum variable identity maps related to the confounder identity. | _Studies with a StratumVariable mapped to this identity._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Display Name | Mechanism Class | Description | Policy Default | Study Count ƒ |
|---|---|---|---|---|---|
| id-age-composition | Age Composition | demographic-composition | Age or cohort stratification shifts treatment exposure and baseline outcome rates independently — classic demographic confounding (CFR by age, trial subgroups, school entry age). | stratify-by-age | 35 |
| id-disease-severity | Disease Severity / Case Mix | severity-case-mix | Illness severity, stage, or case-mix drives both treatment selection and prognosis — dominant in medicine and epidemiology reversals. | stratify-by-severity | 23 |
| id-institutional-unit | Institutional Unit | organizational-unit | School, department, hospital, or center choice correlates with both treatment exposure and outcomes — admissions and quality comparisons. | investigate-unit-choice | 34 |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Stratum Variable Identity Map** | A stratum variable identity map is identified by its name and is related to a stratum variable and a confounder identity. | — |
| Name | The same as its map ID. | _Display label._ |
| Stratum Variable | A defined attribute. | _FK → StratumVariables._ |
| Confounder Identity | A defined attribute. | _FK → ConfounderIdentities._ |
| Variable Name Normalized | A defined attribute. | _Lowercase normalized variable token for dedup audit._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Variable Name Normalized |
|---|---|
| map-kidney-1986-stone-size | stone_size |
| map-berkeley-1973-department | department |
| map-kidney-balanced-stone-size | stone_size |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Identity Cluster Summary** | An identity cluster summary is identified by its name and is related to a confounder identity. | — |
| Name | The same as its identity cluster ID. | _Display label._ |
| Confounder Identity | A defined attribute. | _FK → ConfounderIdentities._ |
| Display Name | The value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName]). | _Lookup archetype display name._ |
| Study Count | A defined attribute. | _Real studies in cluster (customize SQL)._ |
| Manifest Flip Count | A defined attribute. | _IsSignFlip=TRUE count in cluster._ |
| Latent Flip Count | A defined attribute. | _LatentFlipPotential=TRUE without manifest flip._ |
| Type D Count | A defined attribute. | _Type-D studies in cluster._ |
| Avg Allocation Distortion | A defined attribute. | _Mean allocation distortion in cluster._ |
| Latent Fraction Among Type D | A defined attribute. | _Fraction of Type-D rows with LatentFlipPotential._ |
| Domain Count | A defined attribute. | _Distinct Studies.Domain values in cluster._ |
| Manifest Flip Rate | Determined by priority: an empty string if the study count is 0; in all other cases, the manifest flip count divided by the study count. | _ManifestFlipCount / StudyCount._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Display Name ƒ | Study Count | Manifest Flip Count | Latent Flip Count | Type D Count | Avg Allocation Distortion | Latent Fraction Among Type D | Domain Count | Manifest Flip Rate ƒ |
|---|---|---|---|---|---|---|---|---|---|
| cluster-id-age-composition | — | — | — | — | — | — | — | — | — |
| cluster-id-disease-severity | — | — | — | — | — | — | — | — | — |
| cluster-id-institutional-unit | — | — | — | — | — | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Identity Domain Cell** | An identity domain cell is identified by its name and is related to a confounder identity. | — |
| Name | The same as its cell ID. | _Display label._ |
| Confounder Identity | A defined attribute. | _FK → ConfounderIdentities._ |
| Domain | A defined attribute. | _Studies.Domain value (e.g. medicine, epidemiology)._ |
| Study Count | A defined attribute. | _Studies with this identity in this domain (customize SQL)._ |
| Manifest Flip Count | A defined attribute. | _IsSignFlip=TRUE count in cell._ |
| Latent Flip Count | A defined attribute. | _LatentFlipPotential=TRUE without manifest flip._ |
| Type D Count | A defined attribute. | _Type-D studies in cell._ |
| Latent Fraction Among Type D | A defined attribute. | _Fraction of Type-D rows with LatentFlipPotential in cell._ |
| Manifest Flip Rate | Determined by priority: an empty string if the study count is 0; in all other cases, the manifest flip count divided by the study count. | _ManifestFlipCount / StudyCount._ |
| Identity Display Name | The value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName]). | _Lookup archetype display name._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Domain | Study Count | Manifest Flip Count | Latent Flip Count | Type D Count | Latent Fraction Among Type D | Manifest Flip Rate ƒ | Identity Display Name ƒ |
|---|---|---|---|---|---|---|---|---|
| cell-id-disease-severity-x-medicine | medicine | — | — | — | — | — | — | — |
| cell-id-disease-severity-x-epidemiology | epidemiology | — | — | — | — | — | — | — |
| cell-id-disease-severity-x-education | education | — | — | — | — | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Confounder Distortion Timeline** | A confounder distortion timeline is identified by its name and is related to a confounder identity. | — |
| Name | The same as its cell ID. | _Display label._ |
| Confounder Identity | A defined attribute. | _FK -> ConfounderIdentities._ |
| Valid Time Decade | A defined attribute. | _Studies.ValidTimeDecade bucket this cell aggregates over (e.g. 1980 covers valid-time midpoints 1980-1989)._ |
| Study Count | A defined attribute. | _Studies carrying this ConfounderIdentity whose ValidTimeDecade falls in this bucket (refresh_confounder_distortion_timeline())._ |
| Type D Count | A defined attribute. | _Of those, count with TreatmentRankings.DistortionType = 'D' (clean, non-reversing)._ |
| Sign Flip Count | A defined attribute. | _Of those, count with TreatmentRankings.IsSignFlip = TRUE._ |
| Sum Signal Purity | A defined attribute. | _Sum of TreatmentRankings.SignalPurity across cell studies (numerator for MeanSignalPurity; summed rather than pre-averaged so the aggregate survives refresh re-runs without drift)._ |
| Sum Allocation Distortion | A defined attribute. | _Sum of TreatmentRankings.AllocationDistortion across cell studies (numerator for MeanAllocationDistortion)._ |
| Type D Fraction | Determined by priority: an empty string if at least one of the following holds: the study count is blank or the study count is 0; in all other cases, the type d count divided by the study count. | _TypeDCount / StudyCount._ |
| Sign Flip Fraction | Determined by priority: an empty string if at least one of the following holds: the study count is blank or the study count is 0; in all other cases, the sign flip count divided by the study count. | _SignFlipCount / StudyCount._ |
| Mean Signal Purity | Determined by priority: an empty string if at least one of the following holds: the study count is blank or the study count is 0; in all other cases, the sum signal purity divided by the study count. | _SumSignalPurity / StudyCount._ |
| Mean Allocation Distortion | Determined by priority: an empty string if at least one of the following holds: the study count is blank or the study count is 0; in all other cases, the sum allocation distortion divided by the study count. | _SumAllocationDistortion / StudyCount._ |
| Identity Display Name | The value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName]). | _Lookup: ConfounderIdentities.DisplayName via ConfounderIdentity._ |
| Mechanism Class | The value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[MechanismClass]). | _Lookup: ConfounderIdentities.MechanismClass via ConfounderIdentity — the archetype group used to test whether Type-D drift is confounder-specific._ |
| Identity Earliest Decade | The smallest valid time decade across the confounder distortion timeline related to the confounder distortion timeline. | _Earliest ValidTimeDecade present in this table for this ConfounderIdentity._ |
| Identity Latest Decade | The largest valid time decade across the confounder distortion timeline related to the confounder distortion timeline. | _Latest ValidTimeDecade present in this table for this ConfounderIdentity._ |
| Identity Earliest Type D Fraction | The value of LOOKUP(CONCAT(ConfounderIdentity, "-x-", IdentityEarliestDecade), ConfounderDistortionTimeline[CellId], ConfounderDistortionTimeline[TypeDFraction]). | _TypeDFraction of this ConfounderIdentity's earliest decade cell -- the start point for the drift comparison._ |
| Identity Latest Type D Fraction | The value of LOOKUP(CONCAT(ConfounderIdentity, "-x-", IdentityLatestDecade), ConfounderDistortionTimeline[CellId], ConfounderDistortionTimeline[TypeDFraction]). | _TypeDFraction of this ConfounderIdentity's latest decade cell -- the end point for the drift comparison._ |
| Drift Direction | Determined by priority: “single-decade” if the identity earliest decade is the identity latest decade; an empty string if at least one of the following holds: the identity earliest type d fraction is blank or the identity latest type d fraction is blank; “rising” if the identity latest type d fraction is greater than the identity earliest type d fraction plus 0.05; “falling” if the identity latest type d fraction is less than the identity earliest type d fraction minus 0.05; in all other cases, “flat”. | _rising \| falling \| flat \| single-decade -- compares this ConfounderIdentity's earliest-decade TypeDFraction to its latest-decade TypeDFraction across the whole table (same value on every row for a given ConfounderIdentity by construction)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Valid Time Decade | Study Count | Type D Count | Sign Flip Count | Sum Signal Purity | Sum Allocation Distortion | Type D Fraction ƒ | Sign Flip Fraction ƒ | Mean Signal Purity ƒ | Mean Allocation Distortion ƒ | Identity Display Name ƒ | Mechanism Class ƒ | Identity Earliest Decade ƒ | Identity Latest Decade ƒ | Identity Earliest Type D Fraction ƒ | Identity Latest Type D Fraction ƒ | Drift Direction ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| id-age-composition-x-1900 | 1900 | — | — | — | — | — | — | — | — | — | — | — | 1900 | 2020 | — | — | — |
| id-age-composition-x-1950 | 1950 | — | — | — | — | — | — | — | — | — | — | — | 1900 | 2020 | — | — | — |
| id-age-composition-x-1960 | 1960 | — | — | — | — | — | — | — | — | — | — | — | 1900 | 2020 | — | — | — |

_ƒ marks a computed column._

</details>

| Term | Description | Narrative Comment |
|------|-------------|-------------------|
| **Corpus Balance** | A corpus balance is identified by its name. | — |
| Name | The same as its balance ID. | _=BalanceId_ |
| Total Study Count | Computed as the simpson study count plus the control study count. | _Total studies in corpus (Simpson + control). Fixed loop-90: was authored with COUNTA/bareword refs and an uppercase Formula key, which the transpiler cannot parse. COUNTIFS(...,"<>") also mistranslates (known transpiler bug: literal '<>' string instead of IS NOT NULL), so this is expressed as SimpsonStudyCount + ControlStudyCount instead._ |
| Simpson Study Count | The number of studies related to the corpus balance. | _Studies where IsControlStudy=FALSE. Fixed loop-90 (see TotalStudyCount)._ |
| Control Study Count | The number of studies related to the corpus balance. | _Studies where IsControlStudy=TRUE. Fixed loop-90 (see TotalStudyCount)._ |
| Control Fraction | Determined by priority: 0 if the total study count is 0; in all other cases, the control study count divided by the total study count. | _ControlStudyCount / TotalStudyCount. Fixed loop-90 (see TotalStudyCount); returns 0 for the degenerate empty-corpus edge instead of "" (see TreatmentRankings.DistortionRatio for why IF(x=0,"",...) is unsafe on a numeric-typed field)._ |

<details open>
<summary>Example data</summary>

| Name ƒ | Total Study Count ƒ | Simpson Study Count ƒ | Control Study Count ƒ | Control Fraction ƒ |
|---|---|---|---|---|
| corpus-balance | 299 | 242 | 57 | 0.19063545150501673 |

_ƒ marks a computed column._

</details>

## 2 Fact Types

- a **treatment** references exactly one **study**
- a **strata** references exactly one **study**
- a **case cell** references exactly one **study**
- a **stratum summary** references exactly one **study**
- a **stratum variable** references exactly one **study**
- a **treatment ranking** references exactly one **study**
- a **stratum variable identity map** references exactly one **stratum variable**
- a **stratum variable identity map** references exactly one **confounder identity**
- an **identity cluster summary** references exactly one **confounder identity**
- an **identity domain cell** references exactly one **confounder identity**
- a **confounder distortion timeline** references exactly one **confounder identity**

## 3 Operative Rules

_Operative rules state what the business **obliges**, **prohibits**, or
advises (**should**). Structural rules come from required fields and foreign keys;
semantic rules come from the Constraints table, each keyed on a boolean the rulebook
already computes (cross-referenced as DR-N in the Definitional Rules below)._

### Structural Constraints (from the schema)

- A loop **must** have a title and a status.
- A study **must** record whether it is control study.
- A treatment **must** reference exactly one study.
- A treatment **must** have a treatment label.
- A strata **must** reference exactly one study.
- A strata **must** have a stratum label.
- A case cell **must** reference exactly one study.
- A case cell **must** have a stratum label; a treatment label; a successes; and a cases.
- A stratum summary **must** reference exactly one study.
- A stratum summary **must** have a stratum label and a treatment label.
- A stratum variable **must** reference exactly one study.
- A stratum variable **must** have a variable name and a causal role, and record whether it is affects treatment assignment and whether it is affects outcome.
- A treatment ranking **must** reference exactly one study.
- A treatment ranking **must** have a treatment a and a treatment b.
- An invariant check **must** have an algebraic statement; a natural language; a source table; an assertion expression; an SQL assertion; a pass count; a fail count; and a severity.
- A materialized entity **must** have an entity table; a refresh contract; a refresh function; and an upstream tables.
- A methodology **must** have a phase; a title; and a statement.
- A conclusion **must** have a category; a status; a report tier; and a title.
- A UI screen **must** have a title; a route; a primary entity; and a purpose.
- A UI component **must** have a component name; a primary entity; and a description.
- An instrument spec **must** have a component type; a field name; and a natural language.
- An allocation sweep **must** have a study ID and an alloc fraction a.
- A research tradition **must** have a name, and record whether it is verified by deep research.
- A researcher **must** have a name; a tradition ID; and a key contribution, and record whether it is verified by deep research.
- A synthetic phase **must** have a param stratum fraction; a param stratum gap1; a param stratum gap2; and a param allocation bias.
- A phase diagram summary **must** have a phase type a count; a phase type b count; a phase type c plus count; a phase type c minus count; and a phase type d count.
- An ingestion protocol **must** have a rule type; a target table; a requirement statement; a mechanical check; and a sort order.
- A candidate study catalog **must** have a proposed study ID; a title; a citation; a domain; a stratum variable name; an expected distortion type; an ingestion status; a priority; a stratum count estimate; a data source note; a data acquisition status; a reversal mechanism; and a paradox confirmation.
- A domain expansion target **must** have a domain and a target min count.
- A study import template **must** have a sort order; a target table; a row description; a required fields; and a mechanical check.
- A sweep study config **must** have a study ID; a sweep stratum label; a n sweep stratum total; a sweep rate a; a sweep rate b; a n fixed a; a n fixed b; a fixed rate a; a fixed rate b; an original alloc fraction a; and a sweep corrected gap.
- A substrate conformance field **must** have a source table; a field name; a pg column; an owl local name; and a data type, and record whether it is assert from postgres and whether it is in compare set.
- A discovery hypothesis **must** have a statement; an expected outcome; a registered in loop; and an epistemic tier.
- A discovery finding **must** have a hypothesis ID and a witnessed in loop.
- A corpus domain **must** have a display name; an expansion target; and a plan source section.
- A confounder identity **must** have a display name and a mechanism class.
- A stratum variable identity map **must** reference exactly one stratum variable.
- A stratum variable identity map **must** reference exactly one confounder identity.
- A stratum variable identity map **must** have a variable name normalized.
- An identity cluster summary **must** reference exactly one confounder identity.
- An identity domain cell **must** reference exactly one confounder identity.
- An identity domain cell **must** have a domain.
- A confounder distortion timeline **must** reference exactly one confounder identity.
- A confounder distortion timeline **must** have a valid time decade.

## 4 Definitional Rules

_All statements express truth in the business domain; they are neither
procedures nor imperatives. "iff" is avoided in favor of "only if" so a
one-directional necessity is not mistaken for an equivalence. A
**⚠︎ mechanical** chip marks a rule whose deterministic wording is faithful
but clunky — a flag for an optional downstream reword pass, not a defect._

| ID | Declarative rule |
|----|------------------|
| **DR-1 Name** | A loop's name is the same as its loop ID. |
| **DR-2 Tradition Name** | A loop's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-3 Tradition Core Conern** | A loop's tradition core conern is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern]). |
| **DR-4 Commit Short** | A loop's commit short is computed as the first 7 character(s) of the commit hash. |
| **DR-5 Name** | A study's name is the same as its study ID. |
| **DR-6 Total Cases** | A study's total cases is the total cases across the case cells related to the study. |
| **DR-7 Cell Count** | A study's cell count is the number of case cells related to the study. |
| **DR-8 Tradition Name** | A study's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-9 Tradition Core Conern** | A study's tradition core conern is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern]). |
| **DR-10 Primary Researcher Name** | A study's primary researcher name is the value of LOOKUP(PrimaryResearcherId, Researchers[ResearcherId], Researchers[Name]). |
| **DR-11 Primary Researcher Affiliation** | A study's primary researcher affiliation is the value of LOOKUP(PrimaryResearcherId, Researchers[ResearcherId], Researchers[Affiliation]). |
| **DR-12 Distortion Type** | A study's distortion type is the value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). |
| **DR-13 Policy Implication** | A study's policy implication is the value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedPolicyImplication]). |
| **DR-14 Allocation Distortion** | A study's allocation distortion is the value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[AllocationDistortion]). |
| **DR-15 Signal Purity** | A study's signal purity is the value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[SignalPurity]). |
| **DR-16 Is Sign Flip** | A study's is sign flip is the value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[IsSignFlip]). |
| **DR-17 Corrected Winner** | A study's corrected winner is the value of LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedWinner]). |
| **DR-18 Confounding Variable** | A study's confounding variable is the value of LOOKUP(StudyId, StratumVariables[Study], StratumVariables[VariableName]). |
| **DR-19 Causal Role** | A study's causal role is the value of LOOKUP(StudyId, StratumVariables[Study], StratumVariables[CausalRole]). |
| **DR-20 Ingestion Cell Parity** | A study is flagged ingestion cell parity if the value of AND(LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[StratumCount]) >= 2, CellCount = LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[StratumCount]) * 2). |
| **DR-21 Ingestion Compliance** | A study's ingestion compliance is computed as the value of IF(IsSynthetic, "exempt-synthetic", IF(AND(IngestionCellParity, LOOKUP(StudyId, StratumVariables[Study], StratumVariables[VariableName]) <> ""), "all", "partial")). |
| **DR-22 Valid Time Midpoint** | The study's valid time midpoint is determined by the following priority:<br>1. the valid time start plus the valid time end divided by 2, if all of the following hold: the valid time start has a value and the valid time end has a value;<br>2. in all other cases, the publication year. |
| **DR-23 Valid Time Decade** | The study's valid time decade is determined by the following priority:<br>1. an empty string, if the valid time midpoint is blank;<br>2. in all other cases, the valid time midpoint divided by 10 rounded down to a whole number times 10. |
| **DR-24 Name** | A treatment's name is the same as its treatment ID. |
| **DR-25 Total Cases** | A treatment's total cases is the total cases across the case cells related to the treatment. |
| **DR-26 Total Successes** | A treatment's total successes is the total successes across the case cells related to the treatment. |
| **DR-27 Pooled Success Rate** | The treatment's pooled success rate is determined by the following priority:<br>1. an empty string, if the total cases is 0;<br>2. in all other cases, the total successes divided by the total cases. |
| **DR-28 Name** | A strata's name is the same as its stratum ID. |
| **DR-29 Total Cases** | A strata's total cases is the total cases across the case cells related to the strata. |
| **DR-30 Name** | A case cell's name is the same as its case cell ID. |
| **DR-31 Cell Success Rate** | The case cell's cell success rate is determined by the following priority:<br>1. 0, if the cases is 0;<br>2. in all other cases, the successes divided by the cases. |
| **DR-32 Total Cases for Treatment** | A case cell's total cases for treatment is the total cases across the case cells related to the case cell. |
| **DR-33 Treatment Exposure Fraction** | The case cell's treatment exposure fraction is determined by the following priority:<br>1. an empty string, if the total cases for treatment is 0;<br>2. in all other cases, the cases divided by the total cases for treatment. |
| **DR-34 Is Valid Ingestion Cell** | A case cell is considered a valid ingestion cell if all of the following hold: the cases is at least 0; the successes is at least 0; and the successes is at most the cases. |
| **DR-35 Name** | A stratum summary's name is the same as its stratum summary ID. |
| **DR-36 Stratum Successes** | A stratum summary's stratum successes is the total successes across the case cells related to the stratum summary. |
| **DR-37 Stratum Cases** | A stratum summary's stratum cases is the total cases across the case cells related to the stratum summary. |
| **DR-38 Stratum Success Rate** | The stratum summary's stratum success rate is determined by the following priority:<br>1. an empty string, if the stratum cases is 0;<br>2. in all other cases, the stratum successes divided by the stratum cases. |
| **DR-39 Stratum Successes a** | A stratum summary's stratum successes a is the total successes across the case cells related to the stratum summary. |
| **DR-40 Stratum Cases a** | A stratum summary's stratum cases a is the total cases across the case cells related to the stratum summary. |
| **DR-41 Stratum Rate a** | The stratum summary's stratum rate a is determined by the following priority:<br>1. an empty string, if the stratum cases a is 0;<br>2. in all other cases, the stratum successes a divided by the stratum cases a. |
| **DR-42 Stratum Successes B** | A stratum summary's stratum successes b is the total successes across the case cells related to the stratum summary. |
| **DR-43 Stratum Cases B** | A stratum summary's stratum cases b is the total cases across the case cells related to the stratum summary. |
| **DR-44 Stratum Rate B** | The stratum summary's stratum rate b is determined by the following priority:<br>1. an empty string, if the stratum cases b is 0;<br>2. in all other cases, the stratum successes b divided by the stratum cases b. |
| **DR-45 Stratum Winner** | The stratum summary's stratum winner is determined by the following priority:<br>1. “A”, if the stratum rate a is greater than the stratum rate b;<br>2. in all other cases, “B”. |
| **DR-46 Study Total Cases** | A stratum summary's study total cases is the total cases across the case cells related to the stratum summary. |
| **DR-47 Stratum Total Cases** | A stratum summary's stratum total cases is the total cases across the case cells related to the stratum summary. |
| **DR-48 Stratum Fraction** | The stratum summary's stratum fraction is determined by the following priority:<br>1. an empty string, if the study total cases is 0;<br>2. in all other cases, the stratum total cases divided by the study total cases. |
| **DR-49 Weighted Stratum Rate** | The stratum summary's weighted stratum rate is determined by the following priority:<br>1. an empty string, if the stratum fraction is blank;<br>2. in all other cases, the stratum fraction times the stratum success rate. |
| **DR-50 Treatment a Cases Here** | A stratum summary's treatment a cases here is the total cases across the case cells related to the stratum summary. |
| **DR-51 Treatment B Cases Here** | A stratum summary's treatment b cases here is the total cases across the case cells related to the stratum summary. |
| **DR-52 Treatment a Total Cases** | A stratum summary's treatment a total cases is the total cases across the stratum summary's case cells that have a treatment label of “A”. |
| **DR-53 Treatment B Total Cases** | A stratum summary's treatment b total cases is the total cases across the stratum summary's case cells that have a treatment label of “B”. |
| **DR-54 Allocation Fraction a** | The stratum summary's allocation fraction a is determined by the following priority:<br>1. an empty string, if the treatment a total cases is 0;<br>2. in all other cases, the treatment a cases here divided by the treatment a total cases. |
| **DR-55 Allocation Fraction B** | The stratum summary's allocation fraction b is determined by the following priority:<br>1. an empty string, if the treatment b total cases is 0;<br>2. in all other cases, the treatment b cases here divided by the treatment b total cases. |
| **DR-56 Allocation Bias** | The stratum summary's allocation bias is determined by the following priority:<br>1. an empty string, if the allocation fraction a is blank;<br>2. in all other cases, the allocation fraction a minus the allocation fraction b. |
| **DR-57 Stratum Gap** | The stratum summary's stratum gap is determined by the following priority:<br>1. an empty string, if the stratum rate a is blank;<br>2. in all other cases, the stratum rate a minus the stratum rate b. |
| **DR-58 Weighted Stratum Gap** | The stratum summary's weighted stratum gap is determined by the following priority:<br>1. an empty string, if the stratum gap is blank;<br>2. in all other cases, the stratum gap times the stratum fraction. |
| **DR-59 Abs Allocation Bias** | The stratum summary's abs allocation bias is determined by the following priority:<br>1. an empty string, if the allocation bias is blank;<br>2. in all other cases, the absolute value of the allocation bias. |
| **DR-60 Abs Stratum Gap** | The stratum summary's abs stratum gap is determined by the following priority:<br>1. an empty string, if the stratum gap is blank;<br>2. in all other cases, the absolute value of the stratum gap. |
| **DR-61 Name** | A model summary's name is the same as its model summary ID. |
| **DR-62 Reversal Count** | A model summary's reversal count is the number of treatment rankings related to the model summary. |
| **DR-63 Non Reversal Count** | A model summary's non reversal count is the number of treatment rankings related to the model summary. |
| **DR-64 Study Count** | A model summary's study count is computed as the reversal count plus the non reversal count. |
| **DR-65 Explained Count** | A model summary's explained count is the number of treatment rankings related to the model summary. |
| **DR-66 Total Paradox Strength** | A model summary's total paradox strength is the total paradox strength across the treatment rankings related to the model summary. |
| **DR-67 Avg Paradox Strength** | The model summary's avg paradox strength is determined by the following priority:<br>1. an empty string, if the study count is 0;<br>2. in all other cases, the total paradox strength divided by the study count. |
| **DR-68 Type a Count** | A model summary's type a count is the number of treatment rankings related to the model summary. |
| **DR-69 Danger Tier Count** | A model summary's danger tier count is the number of treatment rankings related to the model summary. |
| **DR-70 Caution Tier Count** | A model summary's caution tier count is the number of treatment rankings related to the model summary. |
| **DR-71 Safe Tier Count** | A model summary's safe tier count is the number of treatment rankings related to the model summary. |
| **DR-72 Type B Count** | A model summary's type b count is the number of treatment rankings related to the model summary. |
| **DR-73 Type D Count** | A model summary's type d count is the number of treatment rankings related to the model summary. |
| **DR-74 Type C Plus Count** | A model summary's type c plus count is the number of treatment rankings related to the model summary. |
| **DR-75 Type C Minus Count** | A model summary's type c minus count is the number of treatment rankings related to the model summary. |
| **DR-76 Type a Fraction** | The model summary's type a fraction is determined by the following priority:<br>1. an empty string, if the study count is 0;<br>2. in all other cases, the type a count divided by the study count. |
| **DR-77 Distortion Taxonomy Coverage** | A model summary's distortion taxonomy coverage is computed as “A:”, followed by the type a count, followed by “ B:”, followed by the type b count, followed by “ C+:”, followed by the c amplification count, followed by “ C-:”, followed by the c compression count, followed by “ D:”, followed by the type d count. |
| **DR-78 Distortion Only Count** | A model summary's distortion only count is computed as the c amplification count plus the c compression count. |
| **DR-79 C Amplification Count** | A model summary's c amplification count is the number of treatment rankings related to the model summary. |
| **DR-80 C Compression Count** | A model summary's c compression count is the number of treatment rankings related to the model summary. |
| **DR-81 Avg Signal Purity** | A model summary's avg signal purity is an aggregated value computed across the model summary's related records. |
| **DR-82 Sweep Corrected Gap Max** | A model summary's sweep corrected gap max is the largest sweep corrected gap across the allocation sweep related to the model summary. |
| **DR-83 Sweep Corrected Gap Min** | A model summary's sweep corrected gap min is the smallest sweep corrected gap across the allocation sweep related to the model summary. |
| **DR-84 Sweep Corrected Gap Range** | The model summary's sweep corrected gap range is determined by the following priority:<br>1. an empty string, if the sweep corrected gap max is blank;<br>2. in all other cases, the sweep corrected gap max minus the sweep corrected gap min. |
| **DR-85 Sweep Pooled Gap Range** | A model summary's sweep pooled gap range is an aggregated value computed across the model summary's related records. |
| **DR-86 Real Study Count** | A model summary's real study count is the number of studies related to the model summary. |
| **DR-87 Avg Signal Purity Reversal** | A model summary's avg signal purity reversal is the average signal purity across the treatment rankings related to the model summary. |
| **DR-88 Avg Signal Purity Non Reversal** | A model summary's avg signal purity non reversal is the average signal purity across the treatment rankings related to the model summary. |
| **DR-89 Signal Purity Gap** | A model summary's signal purity gap is computed as the avg signal purity non reversal minus the avg signal purity reversal. |
| **DR-90 Medicine Study Count** | A model summary's medicine study count is the number of the model summary's studies that are not synthetic. |
| **DR-91 Epidemiology Study Count** | A model summary's epidemiology study count is the number of the model summary's studies that are not synthetic. |
| **DR-92 Other Domain Study Count** | A model summary's other domain study count is computed as the real study count minus the medicine study count minus the epidemiology study count. |
| **DR-93 Domain Diversity Note** | A model summary's domain diversity note is computed as “real=”, followed by the real study count, followed by “ studies; wave2=”, followed by the expansion wave2 study count, followed by “; eduLatent=”, followed by the education latent fraction times 100 rounded to 0 decimal place(s), followed by “%; sportsLatent=”, followed by the sports latent fraction times 100 rounded to 0 decimal place(s), followed by “%; econFlipRate=”, followed by the economics sign flip rate times 100 rounded to 0 decimal place(s), followed by “%”. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-94 Ingestion Protocol Item Count** | A model summary's ingestion protocol item count is the number of ingestion protocol related to the model summary. |
| **DR-95 Corpus Passes Ingestion Contract** | A model summary's corpus passes ingestion contract is the value of LOOKUP("ingestion-v1", IngestionSummary[IngestionSummaryId], IngestionSummary[IngestionContractPasses]). |
| **DR-96 Ingestion Witness Note** | A model summary's ingestion witness note is the value of LOOKUP("ingestion-v1", IngestionSummary[IngestionSummaryId], IngestionSummary[IngestionWitnessNote]). |
| **DR-97 Catalog Entry Count** | A model summary's catalog entry count is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TotalCatalogEntries]). |
| **DR-98 Pending Import Count** | A model summary's pending import count is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CandidateCount]). |
| **DR-99 Ready to Encode Count** | A model summary's ready to encode count is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[ReadyToEncodeCount]). |
| **DR-100 Import Session Ready** | A model summary's import session ready is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[ImportSessionReady]). |
| **DR-101 Catalog Witness Note** | A model summary's catalog witness note is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CatalogWitnessNote]). |
| **DR-102 Latent Type D Count** | A model summary's latent type d count is the number of treatment rankings related to the model summary. |
| **DR-103 Stable Type D Count** | A model summary's stable type d count is the number of the model summary's treatment rankings that are not latent flip potential. |
| **DR-104 Latent Type D Fraction** | The model summary's latent type d fraction is determined by the following priority:<br>1. an empty string, if the type d count is 0;<br>2. in all other cases, the latent type d count divided by the type d count. |
| **DR-105 Cross Zero Count** | A model summary's cross zero count is the number of treatment rankings related to the model summary. |
| **DR-106 Sign Flip Signal Purity Max** | A model summary's sign flip signal purity max is the largest signal purity across the treatment rankings related to the model summary. |
| **DR-107 Economics Sign Flip Count** | A model summary's economics sign flip count is the number of the model summary's treatment rankings that are sign flips. |
| **DR-108 Sum Pooled Gap Latent D** | A model summary's sum pooled gap latent d is the total pooled gap across the treatment rankings related to the model summary. |
| **DR-109 Avg Pooled Gap Latent D** | The model summary's avg pooled gap latent d is determined by the following priority:<br>1. 0, if the latent type d count is 0;<br>2. in all other cases, the sum pooled gap latent d divided by the latent type d count. |
| **DR-110 Sum Pooled Gap Stable D** | A model summary's sum pooled gap stable d is the total pooled gap across the model summary's treatment rankings that are not latent flip potential. |
| **DR-111 Avg Pooled Gap Stable D** | The model summary's avg pooled gap stable d is determined by the following priority:<br>1. 0, if the stable type d count is 0;<br>2. in all other cases, the sum pooled gap stable d divided by the stable type d count. |
| **DR-112 Epidemiology Avg Distortion** | A model summary's epidemiology avg distortion is the average allocation distortion across the treatment rankings related to the model summary. |
| **DR-113 Education Avg Distortion** | A model summary's education avg distortion is the average allocation distortion across the treatment rankings related to the model summary. |
| **DR-114 Confounder Sign Flip Count** | A model summary's confounder sign flip count is the number of the model summary's treatment rankings that are sign flips. |
| **DR-115 Confounder Latent Only Count** | A model summary's confounder latent only count is the number of the model summary's treatment rankings that are latent only flips. |
| **DR-116 Collider Selection Count** | A model summary's collider selection count is computed as the number of treatment rankings related to the model summary plus the number of treatment rankings related to the model summary. |
| **DR-117 Collider Selection Manifest Count** | A model summary's collider selection manifest count is computed as the number of the model summary's treatment rankings that are sign flips plus the number of the model summary's treatment rankings that are sign flips. |
| **DR-118 Collider Selection Latent Only Count** | A model summary's collider selection latent only count is computed as the number of the model summary's treatment rankings that are latent only flips plus the number of the model summary's treatment rankings that are latent only flips. |
| **DR-119 Explained Confounder Count** | A model summary's explained confounder count is the number of treatment rankings related to the model summary. |
| **DR-120 Contested or Mediator Explained Count** | A model summary's contested or mediator explained count is the number of the model summary's treatment rankings that are paradox-explained and are not adjustment appropriate. |
| **DR-121 Discovery Witness Note** | A model summary's discovery witness note is computed as “sweep: latentD=”, followed by the latent type d fraction, followed by “ purityMax=”, followed by the sign flip signal purity max, followed by “ catalogExact=”, followed by the type prediction match rate, followed by “ identities=”, followed by the confounder identity count. |
| **DR-122 Type Prediction Match Count** | A model summary's type prediction match count is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMatchCount]). |
| **DR-123 Type Prediction Mismatch Count** | A model summary's type prediction mismatch count is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMismatchCount]). |
| **DR-124 Type Prediction Match Rate** | A model summary's type prediction match rate is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMatchRate]). |
| **DR-125 Sign Flip Prediction Match Rate** | A model summary's sign flip prediction match rate is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[SignFlipPredictionMatchRate]). |
| **DR-126 Catalog Prediction Witness Note** | A model summary's catalog prediction witness note is the value of LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CatalogPredictionWitnessNote]). |
| **DR-127 C Plus Avg Distortion** | A model summary's c plus avg distortion is the average allocation distortion across the treatment rankings related to the model summary. |
| **DR-128 C Minus Avg Distortion** | A model summary's c minus avg distortion is the average allocation distortion across the treatment rankings related to the model summary. |
| **DR-129 Type D Avg Distortion** | A model summary's type d avg distortion is the average allocation distortion across the treatment rankings related to the model summary. |
| **DR-130 Sweep Fragile Count** | A model summary's sweep fragile count is the number of treatment rankings related to the model summary. |
| **DR-131 Expansion Wave1 Economics Expected a Count** | A model summary's expansion wave1 economics expected a count is the number of the model summary's candidate study catalog that are imported; have a domain of “economics”; and have a expected distortion type of “A”. |
| **DR-132 Expansion Wave1 Economics Expected AD Count** | A model summary's expansion wave1 economics expected AD count is the number of the model summary's candidate study catalog that are imported; have a domain of “economics”; have a expected distortion type of “A”; and have a observed distortion type of “D”. |
| **DR-133 Economics Expected a Mismatch Rate** | The model summary's economics expected a mismatch rate is determined by the following priority:<br>1. an empty string, if the expansion wave1 economics expected a count is 0;<br>2. in all other cases, the expansion wave1 economics expected AD count divided by the expansion wave1 economics expected a count. |
| **DR-134 Unanimous Sign Flip Count** | A model summary's unanimous sign flip count is the number of the model summary's treatment rankings that are stratum-unanimous. |
| **DR-135 Max Study Sweep Corrected Gap Range** | A model summary's max study sweep corrected gap range is the largest sweep corrected gap range across the sweep study summary related to the model summary. |
| **DR-136 Corrected Gap Invariant Fail Count** | A model summary's corrected gap invariant fail count is the number of sweep study summary related to the model summary. |
| **DR-137 False Positive Explained Count** | A model summary's false positive explained count is the number of the model summary's false positive explaineds. |
| **DR-138 Unexplained Confounder Sign Flip Count** | A model summary's unexplained confounder sign flip count is the number of the model summary's treatment rankings that are not paradox-explained and have a stratum causal role of “confounder”. |
| **DR-139 Theorem Count** | A model summary's theorem count is the number of the model summary's conclusions that have a status of “witnessed”. |
| **DR-140 Education Latent Fraction** | The model summary's education latent fraction is determined by the following priority:<br>1. an empty string, if the model summary has no treatment rankings that have a distortion type of “D”;<br>2. in all other cases, the number of the model summary's treatment rankings that are latent only flips and have a distortion type of “D” divided by the number of the model summary's treatment rankings that have a distortion type of “D”. |
| **DR-141 Sports Latent Fraction** | The model summary's sports latent fraction is determined by the following priority:<br>1. an empty string, if the model summary has no treatment rankings that have a distortion type of “D”;<br>2. in all other cases, the number of the model summary's treatment rankings that are latent only flips and have a distortion type of “D” divided by the number of the model summary's treatment rankings that have a distortion type of “D”. |
| **DR-142 Economics Sign Flip Rate** | The model summary's economics sign flip rate is determined by the following priority:<br>1. an empty string, if the model summary has no treatment rankings;<br>2. in all other cases, the number of the model summary's treatment rankings that are sign flips divided by the number of treatment rankings related to the model summary. |
| **DR-143 Education Type D Count** | A model summary's education type d count is the number of the model summary's treatment rankings that have a distortion type of “D”. |
| **DR-144 Education Latent D Count** | A model summary's education latent d count is the number of the model summary's treatment rankings that are latent flip potential and have a distortion type of “D”. |
| **DR-145 Sports Type D Count** | A model summary's sports type d count is the number of the model summary's treatment rankings that have a distortion type of “D”. |
| **DR-146 Sports Latent D Count** | A model summary's sports latent d count is the number of the model summary's treatment rankings that are latent flip potential and have a distortion type of “D”. |
| **DR-147 Economics Study Count** | A model summary's economics study count is the number of the model summary's studies that are not synthetic. |
| **DR-148 Expansion Wave2 Study Count** | A model summary's expansion wave2 study count is the number of the model summary's candidate study catalog that are imported. |
| **DR-149 Confounder Identity Count** | A model summary's confounder identity count is the number of confounder identities related to the model summary. |
| **DR-150 Mapped Stratum Variable Count** | A model summary's mapped stratum variable count is the number of stratum variable identity maps related to the model summary. |
| **DR-151 Unmapped Stratum Variable Count** | A model summary's unmapped stratum variable count is computed as the number of stratum variables related to the model summary minus the mapped stratum variable count. |
| **DR-152 Age Identity Manifest Flip Rate** | A model summary's age identity manifest flip rate is computed as the value of LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[ManifestFlipRate]). |
| **DR-153 Age Identity Study Count** | A model summary's age identity study count is computed as the value of LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[StudyCount]). |
| **DR-154 Age Identity Latent Fraction Among Type D** | A model summary's age identity latent fraction among type d is computed as the value of LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[LatentFractionAmongTypeD]). |
| **DR-155 Severity Identity Latent Fraction Among Type D** | A model summary's severity identity latent fraction among type d is computed as the value of LOOKUP("id-disease-severity", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[LatentFractionAmongTypeD]). |
| **DR-156 Identity Map Coverage Rate** | The model summary's identity map coverage rate is determined by the following priority:<br>1. an empty string, if the real study count is 0;<br>2. in all other cases, the mapped stratum variable count divided by the real study count. |
| **DR-157 Severity Medicine Manifest Flip Rate** | A model summary's severity medicine manifest flip rate is computed as the value of LOOKUP("cell-id-disease-severity-x-medicine", IdentityDomainCells[CellId], IdentityDomainCells[ManifestFlipRate]). |
| **DR-158 Severity Epi Manifest Flip Count** | A model summary's severity epi manifest flip count is computed as the value of LOOKUP("cell-id-disease-severity-x-epidemiology", IdentityDomainCells[CellId], IdentityDomainCells[ManifestFlipCount]). |
| **DR-159 Identity Domain Cell Count** | A model summary's identity domain cell count is the number of identity domain cells related to the model summary. |
| **DR-160 Selection Frailty Manifest Flip Count** | A model summary's selection frailty manifest flip count is computed as the value of LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]). |
| **DR-161 Selection Frailty Study Count** | A model summary's selection frailty study count is computed as the value of LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]). |
| **DR-162 Collider Identity Manifest Flip Rate** | A model summary's collider identity manifest flip rate is computed as the value of LOOKUP("cluster-id-collider-proxy", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipRate]). |
| **DR-163 Geographic Type D Fraction** | A model summary's geographic type d fraction is computed as the value of IF(LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])=0, "", LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[TypeDCount]) / LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])). |
| **DR-164 Severity Drift Direction** | A model summary's severity drift direction is computed as the value of LOOKUP("id-disease-severity", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). |
| **DR-165 Geographic Drift Direction** | A model summary's geographic drift direction is computed as the value of LOOKUP("id-geographic-composition", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). |
| **DR-166 Situational Drift Direction** | A model summary's situational drift direction is computed as the value of LOOKUP("id-situational-context", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). |
| **DR-167 Age Drift Direction** | A model summary's age drift direction is computed as the value of LOOKUP("id-age-composition", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). |
| **DR-168 Institutional Drift Direction** | A model summary's institutional drift direction is computed as the value of LOOKUP("id-institutional-unit", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). |
| **DR-169 Socioeconomic Drift Direction** | A model summary's socioeconomic drift direction is computed as the value of LOOKUP("id-socioeconomic-status", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection]). |
| **DR-170 Domain Flip Gap Survives Geometry Control** | A model summary is flagged domain flip gap survives geometry control if all of the following hold: the economics high imbalance sign flip count is 0 and the epidemiology high imbalance sign flip rate is greater than 0.15. |
| **DR-171 Corpus Pattern Superseded Fail Count** | A model summary's corpus pattern superseded fail count is computed as the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed plus the number of the model summary's discovery findings that are not confirmed. |
| **DR-172 Expansion Wave3 Discovery Note** | A model summary's expansion wave3 discovery note is computed as “superseded=”, followed by the corpus pattern superseded fail count, followed by “; econFlips=”, followed by the economics sign flip count, followed by “; flipPred=”, followed by the sign flip prediction match rate, followed by “; catalogExact=”, followed by the type prediction match rate, followed by “; theorems=”, followed by the theorem count. |
| **DR-173 Name** | A stratum variable's name is the same as its stratum variable ID. |
| **DR-174 Is Confounder** | A stratum variable is considered a confounder if all of the following hold: the affects treatment assignment flag is set; the affects outcome flag is set; and the causal role is “confounder”. |
| **DR-175 Confounder Identity** | A stratum variable's confounder identity is the value of LOOKUP(StratumVariableId, StratumVariableIdentityMaps[StratumVariable], StratumVariableIdentityMaps[ConfounderIdentity]). |
| **DR-176 Name** | A treatment ranking's name is the same as its treatment ranking ID. |
| **DR-177 Total Cases a** | A treatment ranking's total cases a is the total cases across the case cells related to the treatment ranking. |
| **DR-178 Total Successes a** | A treatment ranking's total successes a is the total successes across the case cells related to the treatment ranking. |
| **DR-179 Pooled Rate a** | The treatment ranking's pooled rate a is determined by the following priority:<br>1. an empty string, if the total cases a is 0;<br>2. in all other cases, the total successes a divided by the total cases a. |
| **DR-180 Total Cases B** | A treatment ranking's total cases b is the total cases across the case cells related to the treatment ranking. |
| **DR-181 Total Successes B** | A treatment ranking's total successes b is the total successes across the case cells related to the treatment ranking. |
| **DR-182 Pooled Rate B** | The treatment ranking's pooled rate b is determined by the following priority:<br>1. an empty string, if the total cases b is 0;<br>2. in all other cases, the total successes b divided by the total cases b. |
| **DR-183 Pooled Winner** | The treatment ranking's pooled winner is determined by the following priority:<br>1. an empty string, if at least one of the following holds: the pooled rate a is blank or the pooled rate b is blank;<br>2. “tie”, if the absolute value of the pooled rate a minus the pooled rate b is less than 0.0000001;<br>3. the treatment a, if the pooled rate a is greater than the pooled rate b;<br>4. in all other cases, the treatment b. |
| **DR-184 Stratum Count** | A treatment ranking's stratum count is the number of stratum summaries related to the treatment ranking. |
| **DR-185 Strata Won by a** | A treatment ranking's strata won by a is the number of stratum summaries related to the treatment ranking. |
| **DR-186 Strata Won by B** | A treatment ranking's strata won by b is the number of stratum summaries related to the treatment ranking. |
| **DR-187 Per Stratum Winner** | The treatment ranking's per stratum winner is determined by the following priority:<br>1. the treatment a, if the strata won by a is the stratum count;<br>2. the treatment b, if the strata won by b is the stratum count;<br>3. in all other cases, “none”. |
| **DR-188 Is Stratum Unanimous** | A treatment ranking is considered stratum-unanimous if at least one of the following holds: the strata won by a is the stratum count or the strata won by b is the stratum count. |
| **DR-189 Is Reversal** | A treatment ranking is considered reversal if the sign flip flag is set. |
| **DR-190 Confounders in Study** | A treatment ranking's confounders in study is the number of the treatment ranking's stratum variables that are confounders. |
| **DR-191 Is Paradox Explained** | A treatment ranking is considered paradox-explained if all of the following hold: the reversal flag is set and the confounders in study is greater than 0. |
| **DR-192 Pooled Gap** | The treatment ranking's pooled gap is determined by the following priority:<br>1. an empty string, if the pooled rate a is blank;<br>2. in all other cases, the absolute value of the pooled rate a minus the pooled rate b. |
| **DR-193 Strata Won by Loser** | The treatment ranking's strata won by loser is determined by the following priority:<br>1. the strata won by b, if the pooled winner is the treatment a;<br>2. in all other cases, the strata won by a. |
| **DR-194 Paradox Strength** | The treatment ranking's paradox strength is determined by the following priority:<br>1. an empty string, if the stratum count is 0;<br>2. in all other cases, the pooled gap times the strata won by loser divided by the stratum count. |
| **DR-195 Pooled Rate From Weights a** | A treatment ranking's pooled rate from weights a is the total weighted stratum rate across the stratum summaries related to the treatment ranking. |
| **DR-196 Pooled Rate From Weights B** | A treatment ranking's pooled rate from weights b is the total weighted stratum rate across the stratum summaries related to the treatment ranking. |
| **DR-197 Reversal Intensity** | The treatment ranking's reversal intensity is determined by the following priority:<br>1. an empty string, if the stratum count is 0;<br>2. in all other cases, the strata won by loser divided by the stratum count. |
| **DR-198 Threshold Margin** | The treatment ranking's threshold margin is determined by the following priority:<br>1. an empty string, if the stratum count is 0;<br>2. in all other cases, the reversal intensity minus 0.5. |
| **DR-199 Signed Pooled Gap** | The treatment ranking's signed pooled gap is determined by the following priority:<br>1. an empty string, if the pooled rate a is blank;<br>2. in all other cases, the pooled rate a minus the pooled rate b. |
| **DR-200 Weighted Stratum Gap Sum** | A treatment ranking's weighted stratum gap sum is the total weighted stratum gap across the stratum summaries related to the treatment ranking. |
| **DR-201 Is Sign Flip** | A treatment ranking is considered a sign flip if the signed pooled gap is less than 0 if the weighted stratum gap sum is greater than 0, in all other cases the signed pooled gap is greater than 0. |
| **DR-202 Allocation Distortion** | The treatment ranking's allocation distortion is determined by the following priority:<br>1. an empty string, if the weighted stratum gap sum is blank;<br>2. in all other cases, the absolute value of the weighted stratum gap sum minus the signed pooled gap. |
| **DR-203 Distortion Type** | The treatment ranking's distortion type is determined by the following priority:<br>1. an empty string, if the allocation distortion is blank;<br>2. “A” if the stratum unanimous flag is set, in all other cases “B”, if the sign flip flag is set;<br>3. “C+”, if all of the following hold: the sign flip flag is not set; the allocation distortion is greater than 0.01; and the absolute value of the signed pooled gap is greater than the absolute value of the corrected gap plus 0.001;<br>4. “C-”, if all of the following hold: the sign flip flag is not set; the allocation distortion is greater than 0.01; and the absolute value of the signed pooled gap is less than the absolute value of the corrected gap minus 0.001;<br>5. in all other cases, “D”. |
| **DR-204 Policy Implication** | The treatment ranking's policy implication is determined by the following priority:<br>1. an empty string, if the distortion type is blank;<br>2. “stratify-immediately”, if the distortion type is “A”;<br>3. “investigate-confounder”, if the distortion type is “B”;<br>4. “check-allocation-bias”, if at least one of the following holds: the distortion type is “C+” or the distortion type is “C-”;<br>5. in all other cases, “pooled-analysis-trustworthy”. |
| **DR-205 Corrected Gap** | A treatment ranking's corrected gap is the same as its weighted stratum gap sum. |
| **DR-206 Corrected Winner** | The treatment ranking's corrected winner is determined by the following priority:<br>1. an empty string, if the corrected gap is blank;<br>2. “tie”, if the absolute value of the corrected gap is less than 0.0001;<br>3. the treatment a, if the corrected gap is greater than 0;<br>4. the treatment b, if the corrected gap is less than 0;<br>5. in all other cases, “tie”. |
| **DR-207 Corrected Vs Pooled Agreement** | A treatment ranking is flagged corrected vs pooled agreement if the corrected winner is the pooled winner. |
| **DR-208 Corrected Policy Implication** | The treatment ranking's corrected policy implication is determined by the following priority:<br>1. an empty string, if the distortion type is blank;<br>2. “use-corrected-winner”, if the distortion type is “A”;<br>3. “use-corrected-winner-with-caution”, if the distortion type is “B”;<br>4. “check-allocation-bias”, if at least one of the following holds: the distortion type is “C+” or the distortion type is “C-”;<br>5. in all other cases, “pooled-analysis-trustworthy”. |
| **DR-209 Allocation Direction** | The treatment ranking's allocation direction is determined by the following priority:<br>1. an empty string, if the corrected gap is blank;<br>2. “reversal”, if the sign flip flag is set;<br>3. “amplification”, if the absolute value of the signed pooled gap is greater than the absolute value of the corrected gap plus 0.001;<br>4. “compression”, if the absolute value of the signed pooled gap is less than the absolute value of the corrected gap minus 0.001;<br>5. in all other cases, “neutral”. |
| **DR-210 Signal Purity** | The treatment ranking's signal purity is determined by the following priority:<br>1. an empty string, if the corrected gap is blank;<br>2. 1, if the absolute value of the corrected gap plus the allocation distortion is 0;<br>3. in all other cases, the absolute value of the corrected gap divided by the absolute value of the corrected gap plus the allocation distortion. |
| **DR-211 Pooled Gap Crosses Zero** | A treatment ranking is flagged pooled gap crosses zero if the value of LOOKUP(Study, SweepStudySummary[SweepStudyId], SweepStudySummary[PooledGapCrossesZero]). |
| **DR-212 Sweep Pooled Gap Range** | A treatment ranking's sweep pooled gap range is computed as the value of LOOKUP(Study, SweepStudySummary[SweepStudyId], SweepStudySummary[SweepPooledGapRange]). |
| **DR-213 Latent Flip Potential** | A treatment ranking is flagged latent flip potential if all of the following hold: the distortion type is “D” and the pooled gap crosses zero is true. |
| **DR-214 Allocation Fragility** | The treatment ranking's allocation fragility is determined by the following priority:<br>1. 0, if at least one of the following holds: the sweep pooled gap range is blank; the pooled gap is blank; or the pooled gap is 0;<br>2. in all other cases, the sweep pooled gap range divided by the absolute value of the pooled gap. |
| **DR-215 Max Stratum Imbalance** | A treatment ranking's max stratum imbalance is the largest abs allocation bias across the treatment ranking's stratum summaries that have a treatment label of “A”. |
| **DR-216 Max Stratum Gap** | A treatment ranking's max stratum gap is the largest abs stratum gap across the treatment ranking's stratum summaries that have a treatment label of “A”. |
| **DR-217 Is Sweep Fragile** | A treatment ranking is considered a sweep fragile if all of the following hold: the distortion type is “D”; the signal purity is 1; the allocation distortion is 0; the sweep pooled gap range is greater than 0.3; and the allocation fragility is at least 10. |
| **DR-218 Study Domain** | A treatment ranking's study domain is computed as the value of LOOKUP(Study, Studies[StudyId], Studies[Domain]). |
| **DR-219 Stratum Causal Role** | A treatment ranking's stratum causal role is the value of LOOKUP(Study, StratumVariables[Study], StratumVariables[CausalRole]). |
| **DR-220 Is Latent Only Flip** | A treatment ranking is considered a latent only flip if all of the following hold: the pooled gap crosses zero is true and the is sign flip is false. |
| **DR-221 Confirmed Causal Role Count** | A treatment ranking's confirmed causal role count is the number of the treatment ranking's stratum variables that have a causal role of “confounder”. |
| **DR-222 Mediator Risk Count** | A treatment ranking's mediator risk count is the number of the treatment ranking's mediator risks. |
| **DR-223 Contested Stratum Count** | A treatment ranking's contested stratum count is the number of the treatment ranking's stratum variables that have a causal role of “contested”. |
| **DR-224 Unknown Causal Role Count** | A treatment ranking's unknown causal role count is the number of the treatment ranking's stratum variables that have a causal role of “unknown”. |
| **DR-225 Causal Claim Status** | The treatment ranking's causal claim status is determined by the following priority:<br>1. “contested”, if the contested stratum count is greater than 0;<br>2. “geometric-only”, if the unknown causal role count is greater than 0;<br>3. “established”, if the confirmed causal role count is greater than 0;<br>4. in all other cases, “geometric-only”. |
| **DR-226 Adjustment Appropriate** | A treatment ranking is flagged adjustment appropriate if all of the following hold: the mediator risk count is 0 and the causal claim status is “established”. |
| **DR-227 Purity Trap Flag** | A treatment ranking's purity trap flag is a defined attribute of the treatment ranking. |
| **DR-228 Distortion Ratio** | The treatment ranking's distortion ratio is determined by the following priority:<br>1. 0, if the weighted stratum gap sum is 0;<br>2. in all other cases, the signed pooled gap divided by the weighted stratum gap sum. |
| **DR-229 Screening Tier** | The treatment ranking's screening tier is determined by the following priority:<br>1. “DANGER”, if at least one of the following holds: the distortion type is “A” or the distortion type is “B”;<br>2. “CAUTION”, if at least one of the following holds: the distortion type is “C+” or the distortion type is “C-”;<br>3. “SAFE”, if the distortion type is “D”;<br>4. in all other cases, an empty string. |
| **DR-230 Arm Size Ratio** | The treatment ranking's arm size ratio is determined by the following priority:<br>1. 0, if the total cases a plus the total cases b is 0;<br>2. in all other cases, the total cases a divided by the total cases a plus the total cases b. |
| **DR-231 Symmetry Departure** | A treatment ranking's symmetry departure is computed as the absolute value of the arm size ratio minus 0.5. |
| **DR-232 Name** | An invariant check's name is the same as its invariant check ID. |
| **DR-233 Universe Count** | An invariant check's universe count is computed as the pass count plus the fail count. |
| **DR-234 Is Green** | An invariant check is considered a green if the fail count is 0. |
| **DR-235 Status Label** | The invariant check's status label is determined by the following priority:<br>1. “PASS”, if the green flag is set;<br>2. in all other cases, “FAIL(”, followed by the fail count, followed by “)”. |
| **DR-236 Tradition Name** | An invariant check's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-237 Tradition Key Claim Summary** | An invariant check's tradition key claim summary is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim]). |
| **DR-238 Protects Conclusion Title** | An invariant check's protects conclusion title is the value of LOOKUP(ProtectsConclusion, Conclusions[ConclusionId], Conclusions[Title]). |
| **DR-239 Protects Conclusion Category** | An invariant check's protects conclusion category is the value of LOOKUP(ProtectsConclusion, Conclusions[ConclusionId], Conclusions[Category]). |
| **DR-240 Name** | A materialized entity's name is the same as its materialized entity ID. |
| **DR-241 Name** | A methodology's name is the same as its methodology ID. |
| **DR-242 Tradition Name** | A methodology's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-243 Tradition Primary Venue** | A methodology's tradition primary venue is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[PrimaryVenue]). |
| **DR-244 Pioneering Researcher Name** | A methodology's pioneering researcher name is the value of LOOKUP(PioneeringResearcher, Researchers[ResearcherId], Researchers[Name]). |
| **DR-245 Pioneering Researcher Affiliation** | A methodology's pioneering researcher affiliation is the value of LOOKUP(PioneeringResearcher, Researchers[ResearcherId], Researchers[Affiliation]). |
| **DR-246 Loop Count** | A methodology's loop count is the number of loops related to the methodology. |
| **DR-247 Name** | A conclusion's name is the same as its conclusion ID. |
| **DR-248 Live Status Confirmed** | A conclusion's live status confirmed is the value of LOOKUP(ValidatingHypothesis, DiscoveryFindings[HypothesisId], DiscoveryFindings[IsConfirmed]). |
| **DR-249 Live Status Observed Metric** | A conclusion's live status observed metric is the value of LOOKUP(ValidatingHypothesis, DiscoveryFindings[HypothesisId], DiscoveryFindings[ObservedMetric]). |
| **DR-250 Tradition Name** | A conclusion's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-251 Tradition Key Claim Summary** | A conclusion's tradition key claim summary is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim]). |
| **DR-252 Researcher Name** | A conclusion's researcher name is the value of LOOKUP(ResearcherId, Researchers[ResearcherId], Researchers[Name]). |
| **DR-253 Researcher Affiliation** | A conclusion's researcher affiliation is the value of LOOKUP(ResearcherId, Researchers[ResearcherId], Researchers[Affiliation]). |
| **DR-254 Challenges Researcher Name** | A conclusion's challenges researcher name is the value of LOOKUP(ChallengesResearcher, Researchers[ResearcherId], Researchers[Name]). |
| **DR-255 Witnessed in Loop Title** | A conclusion's witnessed in loop title is the value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[Title]). |
| **DR-256 Witnessed in Loop Commit Hash** | A conclusion's witnessed in loop commit hash is the value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitHash]). |
| **DR-257 Witnessed in Loop Commit Short** | A conclusion's witnessed in loop commit short is the value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitShort]). |
| **DR-258 Witnessed in Loop Commit Date** | A conclusion's witnessed in loop commit date is the value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitDate]). |
| **DR-259 Witnessed in Loop Git Tag** | A conclusion's witnessed in loop git tag is the value of LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[GitTag]). |
| **DR-260 Invariant Protecting Count** | A conclusion's invariant protecting count is the number of invariant checks related to the conclusion. |
| **DR-261 Name** | A UI screen's name is the same as its screen ID. |
| **DR-262 Tradition Name** | A UI screen's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-263 Tradition Core Conern** | A UI screen's tradition core conern is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern]). |
| **DR-264 Primary Conclusion Title** | A UI screen's primary conclusion title is the value of LOOKUP(PrimaryConclusion, Conclusions[ConclusionId], Conclusions[Title]). |
| **DR-265 Primary Conclusion Evidence** | A UI screen's primary conclusion evidence is the value of LOOKUP(PrimaryConclusion, Conclusions[ConclusionId], Conclusions[Evidence]). |
| **DR-266 Name** | A UI component's name is the same as its component ID. |
| **DR-267 Name** | An instrument spec's name is the same as its spec ID. |
| **DR-268 Name** | An allocation sweep's name is the same as its sweep ID. |
| **DR-269 Is Original** | An allocation sweep is considered original if the value of ABS(AllocFractionA - LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[OriginalAllocFractionA])) < 0.03. |
| **DR-270 N Sweep Stratum Total** | An allocation sweep's n sweep stratum total is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NSweepStratumTotal]). |
| **DR-271 N Sweep a** | An allocation sweep's n sweep a is computed as the n sweep stratum total times the alloc fraction a rounded to the nearest whole number. |
| **DR-272 N Sweep B** | An allocation sweep's n sweep b is computed as the n sweep stratum total minus the n sweep a. |
| **DR-273 N Fixed a** | An allocation sweep's n fixed a is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NFixedA]). |
| **DR-274 N Fixed B** | An allocation sweep's n fixed b is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NFixedB]). |
| **DR-275 Sweep Rate a** | An allocation sweep's sweep rate a is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepRateA]). |
| **DR-276 Sweep Rate B** | An allocation sweep's sweep rate b is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepRateB]). |
| **DR-277 Fixed Rate a** | An allocation sweep's fixed rate a is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[FixedRateA]). |
| **DR-278 Fixed Rate B** | An allocation sweep's fixed rate b is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[FixedRateB]). |
| **DR-279 Sweep Pooled Rate a** | The allocation sweep's sweep pooled rate a is determined by the following priority:<br>1. an empty string, if the n sweep a plus the n fixed a is 0;<br>2. in all other cases, the n sweep a times the sweep rate a plus the n fixed a times the fixed rate a divided by the n sweep a plus the n fixed a. |
| **DR-280 Sweep Pooled Rate B** | The allocation sweep's sweep pooled rate b is determined by the following priority:<br>1. an empty string, if the n sweep b plus the n fixed b is 0;<br>2. in all other cases, the n sweep b times the sweep rate b plus the n fixed b times the fixed rate b divided by the n sweep b plus the n fixed b. |
| **DR-281 Sweep Pooled Gap** | The allocation sweep's sweep pooled gap is determined by the following priority:<br>1. an empty string, if the sweep pooled rate a is blank;<br>2. in all other cases, the sweep pooled rate a minus the sweep pooled rate b. |
| **DR-282 Sweep Corrected Gap** | An allocation sweep's sweep corrected gap is computed as the value of LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepCorrectedGap]). |
| **DR-283 Allocation Distortion Witness** | The allocation sweep's allocation distortion witness is determined by the following priority:<br>1. an empty string, if the sweep pooled gap is blank;<br>2. in all other cases, the sweep pooled gap minus the sweep corrected gap. |
| **DR-284 Name** | A sweep study summary's name is the same as its sweep study ID. |
| **DR-285 Distortion Type Label** | A sweep study summary's distortion type label is computed as the value of LOOKUP(SweepStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). |
| **DR-286 Invariant Witness** | The sweep study summary's invariant witness is determined by the following priority:<br>1. “PASS: CorrectedGap invariant across allocation sweep”, if the sweep corrected gap range is less than 0.0001;<br>2. in all other cases, “FAIL: CorrectedGap varies — formula error”. |
| **DR-287 Sweep Stratum Label** | A sweep study summary's sweep stratum label is computed as the value of LOOKUP(SweepStudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepStratumLabel]). |
| **DR-288 Illustrated by Study Title** | A research tradition's illustrated by study title is the value of LOOKUP(IllustratedByStudy, Studies[StudyId], Studies[Title]). |
| **DR-289 Illustrated by Study Source** | A research tradition's illustrated by study source is the value of LOOKUP(IllustratedByStudy, Studies[StudyId], Studies[Source]). |
| **DR-290 Illustrated by Study Distortion Type** | A research tradition's illustrated by study distortion type is the value of LOOKUP(IllustratedByStudy, TreatmentRankings[Study], TreatmentRankings[DistortionType]). |
| **DR-291 Supporting Conclusion Title** | A research tradition's supporting conclusion title is the value of LOOKUP(SupportingConclusion, Conclusions[ConclusionId], Conclusions[Title]). |
| **DR-292 Supporting Conclusion Category** | A research tradition's supporting conclusion category is the value of LOOKUP(SupportingConclusion, Conclusions[ConclusionId], Conclusions[Category]). |
| **DR-293 Researcher Count** | A research tradition's researcher count is the number of researchers related to the research tradition. |
| **DR-294 Study Count** | A research tradition's study count is the number of studies related to the research tradition. |
| **DR-295 Loop Count** | A research tradition's loop count is the number of loops related to the research tradition. |
| **DR-296 Tradition Name** | A researcher's tradition name is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name]). |
| **DR-297 Tradition Era** | A researcher's tradition era is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Era]). |
| **DR-298 Canonical Study Title** | A researcher's canonical study title is the value of LOOKUP(CanonicalStudyId, Studies[StudyId], Studies[Title]). |
| **DR-299 Canonical Study Distortion Type** | A researcher's canonical study distortion type is the value of LOOKUP(CanonicalStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). |
| **DR-300 Canonical Study Policy Implication** | A researcher's canonical study policy implication is the value of LOOKUP(CanonicalStudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedPolicyImplication]). |
| **DR-301 Illustrates Conclusion Title** | A researcher's illustrates conclusion title is the value of LOOKUP(IllustratesConclusion, Conclusions[ConclusionId], Conclusions[Title]). |
| **DR-302 Tradition Key Claim Summary** | A researcher's tradition key claim summary is the value of LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim]). |
| **DR-303 Name** | A synthetic phase's name is the same as its phase ID. |
| **DR-304 Phase S1 Total** | A synthetic phase's phase s1 total is computed as 200 times the param stratum fraction rounded to the nearest whole number. |
| **DR-305 Phase NA1** | A synthetic phase's phase NA1 is computed as the phase s1 total times 0.5 plus the param allocation bias divided by 2 rounded to the nearest whole number. |
| **DR-306 Phase NB1** | A synthetic phase's phase NB1 is computed as the phase s1 total minus the phase NA1. |
| **DR-307 Phase NA2** | A synthetic phase's phase NA2 is computed as 100 minus the phase NA1. |
| **DR-308 Phase NB2** | A synthetic phase's phase NB2 is computed as 100 minus the phase NB1. |
| **DR-309 Phase Rate A1** | A synthetic phase's phase rate a1 is computed as 0.45 plus the param stratum gap1 divided by 2. |
| **DR-310 Phase Rate B1** | A synthetic phase's phase rate b1 is computed as 0.45 minus the param stratum gap1 divided by 2. |
| **DR-311 Phase Rate A2** | A synthetic phase's phase rate a2 is computed as 0.75 plus the param stratum gap2 divided by 2. |
| **DR-312 Phase Rate B2** | A synthetic phase's phase rate b2 is computed as 0.75 minus the param stratum gap2 divided by 2. |
| **DR-313 Phase Pooled Rate a** | A synthetic phase's phase pooled rate a is computed as the phase NA1 times the phase rate a1 plus the phase NA2 times the phase rate a2 divided by 100. |
| **DR-314 Phase Pooled Rate B** | A synthetic phase's phase pooled rate b is computed as the phase NB1 times the phase rate b1 plus the phase NB2 times the phase rate b2 divided by 100. |
| **DR-315 Phase Signed Pooled Gap** | A synthetic phase's phase signed pooled gap is computed as the phase pooled rate a minus the phase pooled rate b. |
| **DR-316 Phase Corrected Gap** | A synthetic phase's phase corrected gap is computed as the param stratum fraction times the param stratum gap1 plus 1 minus the param stratum fraction times the param stratum gap2. |
| **DR-317 Phase Strata Won by Loser** | The synthetic phase's phase strata won by loser is determined by the following priority:<br>1. the count of the following that hold: the param stratum gap1 is less than 0 and the param stratum gap2 is less than 0, if the phase signed pooled gap is greater than 0;<br>2. in all other cases, the count of the following that hold: the param stratum gap1 is greater than 0 and the param stratum gap2 is greater than 0. |
| **DR-318 Phase Reversal Intensity** | A synthetic phase's phase reversal intensity is computed as the phase strata won by loser divided by 2. |
| **DR-319 Phase is Sign Flip** | A synthetic phase is flagged phase is sign flip if the phase signed pooled gap is less than 0 if the phase corrected gap is greater than 0, in all other cases the phase signed pooled gap is greater than 0. |
| **DR-320 Phase Allocation Distortion** | A synthetic phase's phase allocation distortion is computed as the absolute value of the phase corrected gap minus the phase signed pooled gap. |
| **DR-321 Phase Distortion Type** | The synthetic phase's phase distortion type is determined by the following priority:<br>1. “A”, if all of the following hold: the phase is sign flip flag is set and the phase reversal intensity is 1;<br>2. “B”, if all of the following hold: the phase is sign flip flag is set and the phase reversal intensity is less than 1;<br>3. “C+”, if all of the following hold: the phase is sign flip flag is not set; the phase allocation distortion is greater than 0.01; and the absolute value of the phase signed pooled gap is greater than the absolute value of the phase corrected gap plus 0.001;<br>4. “C-”, if all of the following hold: the phase is sign flip flag is not set; the phase allocation distortion is greater than 0.01; and the absolute value of the phase signed pooled gap is less than the absolute value of the phase corrected gap minus 0.001;<br>5. in all other cases, “D”. |
| **DR-322 Name** | A phase diagram summary's name is the same as its phase diagram ID. |
| **DR-323 Phase Point Count** | A phase diagram summary's phase point count is computed as the phase type a count plus the phase type b count plus the phase type c plus count plus the phase type c minus count plus the phase type d count. |
| **DR-324 All Five Types Present** | A phase diagram summary is flagged all five types present if all of the following hold: the phase type a count is greater than 0; the phase type b count is greater than 0; the phase type c plus count is greater than 0; the phase type c minus count is greater than 0; and the phase type d count is greater than 0. |
| **DR-325 Phase Taxonomy Witness** | A phase diagram summary's phase taxonomy witness is computed as “A:”, followed by the phase type a count, followed by “ B:”, followed by the phase type b count, followed by “ C+:”, followed by the phase type c plus count, followed by “ C-:”, followed by the phase type c minus count, followed by “ D:”, followed by the phase type d count. |
| **DR-326 Phase Witness Note** | The phase diagram summary's phase witness note is determined by the following priority:<br>1. “PASS: all five distortion types populated in parameter space”, if the all five types present flag is set;<br>2. in all other cases, “FAIL: missing distortion type in grid”. |
| **DR-327 Name** | An ingestion protocol's name is the same as its protocol ID. |
| **DR-328 Name** | An ingestion summary's name is the same as its ingestion summary ID. |
| **DR-329 Protocol Item Count** | An ingestion summary's protocol item count is the number of ingestion protocol related to the ingestion summary. |
| **DR-330 Corpus Cell Count** | An ingestion summary's corpus cell count is the number of case cells related to the ingestion summary. |
| **DR-331 Valid Cell Count** | An ingestion summary's valid cell count is the number of case cells related to the ingestion summary. |
| **DR-332 All Cells Valid** | An ingestion summary is flagged all cells valid if the valid cell count is the corpus cell count. |
| **DR-333 Study Count** | An ingestion summary's study count is the number of studies related to the ingestion summary. |
| **DR-334 Structural Compliant Count** | An ingestion summary's structural compliant count is the number of studies related to the ingestion summary. |
| **DR-335 All Studies Structural** | An ingestion summary is flagged all studies structural if the structural compliant count is the study count. |
| **DR-336 Real Study Count** | An ingestion summary's real study count is the number of the ingestion summary's studies that are not control-study. |
| **DR-337 Real Fully Compliant Count** | An ingestion summary's real fully compliant count is the number of studies related to the ingestion summary. |
| **DR-338 All Real Studies Compliant** | An ingestion summary is flagged all real studies compliant if the real fully compliant count is the real study count. |
| **DR-339 Ingestion Contract Passes** | An ingestion summary is flagged ingestion contract passes if all of the following hold: the all cells valid flag is set; the all studies structural flag is set; and the all real studies compliant flag is set. |
| **DR-340 Ingestion Witness Note** | The ingestion summary's ingestion witness note is determined by the following priority:<br>1. “PASS: ”, followed by the protocol item count, followed by “ contract items; ”, followed by the corpus cell count, followed by “ cells valid; ”, followed by the real fully compliant count, followed by a slash, followed by the real study count, followed by “ real studies fully compliant”, if the ingestion contract passes flag is set;<br>2. in all other cases, “FAIL: ingestion contract violated”. |
| **DR-341 Name** | A candidate study catalog's name is the same as its candidate ID. |
| **DR-342 Is Ready to Encode** | A candidate study catalog is considered a ready to encode if all of the following hold: the ingestion status is “candidate”; the proposed study ID has a value; the citation has a value; and the stratum variable name has a value. |
| **DR-343 Is Imported** | A candidate study catalog is considered imported if the ingestion status is “imported”. |
| **DR-344 Observed Distortion Type** | A candidate study catalog's observed distortion type is the value of LOOKUP(LinkedStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType]). |
| **DR-345 Type Prediction Match** | A candidate study catalog is flagged type prediction match if the imported flag is set and the observed distortion type is the expected distortion type. |
| **DR-346 Expected Sign Flip** | A candidate study catalog is flagged expected sign flip if at least one of the following holds: the expected distortion type is “A” or the expected distortion type is “B”. |
| **DR-347 Observed Sign Flip Type** | A candidate study catalog is flagged observed sign flip type if the imported flag is set and at least one of the following holds: the observed distortion type is “A” or the observed distortion type is “B”. |
| **DR-348 Sign Flip Prediction Match** | A candidate study catalog is flagged sign flip prediction match if all of the following hold: the imported flag is set and the expected sign flip flag is set and the observed sign flip type flag is set. |
| **DR-349 Is Data Ready** | A candidate study catalog is considered data-ready if at least one of the following holds: the data acquisition status is “downloaded” or the data acquisition status is “manual_only”. |
| **DR-350 Name** | A corpus catalog summary's name is the same as its catalog summary ID. |
| **DR-351 Total Catalog Entries** | A corpus catalog summary's total catalog entries is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-352 Imported Count** | A corpus catalog summary's imported count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-353 Candidate Count** | A corpus catalog summary's candidate count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-354 Blocked Count** | A corpus catalog summary's blocked count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-355 Ready to Encode Count** | A corpus catalog summary's ready to encode count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-356 High Priority Count** | A corpus catalog summary's high priority count is the number of the corpus catalog summary's high priorities. |
| **DR-357 Import Session Ready** | A corpus catalog summary is flagged import session ready if all of the following hold: the candidate count is at least 20 and the ready to encode count is at least 15. |
| **DR-358 Type Prediction Match Count** | A corpus catalog summary's type prediction match count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-359 Type Prediction Mismatch Count** | A corpus catalog summary's type prediction mismatch count is the number of the corpus catalog summary's candidate study catalog that are not type prediction match. |
| **DR-360 Sign Flip Prediction Eligible Count** | A corpus catalog summary's sign flip prediction eligible count is the number of the corpus catalog summary's candidate study catalog that are expected sign flip. |
| **DR-361 Sign Flip Prediction Match Count** | A corpus catalog summary's sign flip prediction match count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-362 Type Prediction Match Rate** | The corpus catalog summary's type prediction match rate is determined by the following priority:<br>1. an empty string, if the imported count is 0;<br>2. in all other cases, the type prediction match count divided by the imported count. |
| **DR-363 Sign Flip Prediction Match Rate** | The corpus catalog summary's sign flip prediction match rate is determined by the following priority:<br>1. an empty string, if the sign flip prediction eligible count is 0;<br>2. in all other cases, the sign flip prediction match count divided by the sign flip prediction eligible count. |
| **DR-364 Catalog Witness Note** | The corpus catalog summary's catalog witness note is determined by the following priority:<br>1. “READY: ”, followed by the ready to encode count, followed by “ encode-ready (”, followed by the data ready count, followed by “ data-ready) of ”, followed by the candidate count, followed by “ candidates”, if the import session ready flag is set;<br>2. in all other cases, “BUILDING: ”, followed by the candidate count, followed by “ candidates — ”, followed by the data ready count, followed by “ data-ready, ”, followed by the ready to encode count, followed by “ encode-ready”. |
| **DR-365 Catalog Prediction Witness Note** | A corpus catalog summary's catalog prediction witness note is computed as “exact=”, followed by the type prediction match count, followed by a slash, followed by the imported count, followed by “ (”, followed by the type prediction match rate times 100 rounded to 1 decimal place(s), followed by “%); flipPred=”, followed by the sign flip prediction match count, followed by a slash, followed by the sign flip prediction eligible count, followed by “ (”, followed by the sign flip prediction match rate times 100 rounded to 1 decimal place(s), followed by “%)”. ⚠︎ mechanical <!-- rulespeak:reword --> |
| **DR-366 Data Ready Count** | A corpus catalog summary's data ready count is the number of the corpus catalog summary's candidate study catalog that have a ingestion status of “candidate”. |
| **DR-367 Encode Pipeline Ready Count** | A corpus catalog summary's encode pipeline ready count is the number of the corpus catalog summary's candidate study catalog that are data-ready. |
| **DR-368 Expansion Candidate Count** | A corpus catalog summary's expansion candidate count is the number of candidate study catalog related to the corpus catalog summary. |
| **DR-369 Name** | A domain expansion target's name is the same as its domain target ID. |
| **DR-370 Current Imported Count** | A domain expansion target's current imported count is the number of the domain expansion target's studies that are not synthetic. |
| **DR-371 Candidate Queued Count** | A domain expansion target's candidate queued count is the number of the domain expansion target's candidate study catalog that have a ingestion status of “candidate”. |
| **DR-372 Projected Count** | A domain expansion target's projected count is computed as the current imported count plus the candidate queued count. |
| **DR-373 Gap Count** | A domain expansion target's gap count is computed as the largest of 0 and the target min count minus the projected count. |
| **DR-374 Is Under Represented** | A domain expansion target is considered under-represented if the projected count is less than the target min count. |
| **DR-375 Name** | A study import template's name is the same as its template step ID. |
| **DR-376 Name** | A sweep study config's name is the same as its config ID. |
| **DR-377 Name** | A substrate conformance field's name is the same as its field ID. |
| **DR-378 Name** | A discovery hypothesis's name is the same as its hypothesis ID. |
| **DR-379 Name** | A discovery finding's name is the same as its finding ID. |
| **DR-380 Hypothesis Statement** | A discovery finding's hypothesis statement is the value of LOOKUP(HypothesisId, DiscoveryHypotheses[HypothesisId], DiscoveryHypotheses[Statement]). |
| **DR-381 Observed Metric** | A discovery finding's observed metric is computed as the value of IF(HypothesisId = "H-latent-d", CONCAT("fraction=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LatentTypeDFraction])), IF(HypothesisId = "H-purity", CONCAT("maxPurity=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipSignalPurityMax])), IF(HypothesisId = "H-small-effect", CONCAT("stable=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapStableD]), " latent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapLatentD])), IF(HypothesisId = "H-econ-zero", CONCAT("flips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipCount])), IF(HypothesisId = "H-domain-dist", CONCAT("epi=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyAvgDistortion]), " edu=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationAvgDistortion])), IF(HypothesisId = "H-causal-manifest", CONCAT("confFlip=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), " collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-causal-latent", CONCAT("collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]), " collLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionLatentOnlyCount]), " collN=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount])), IF(HypothesisId = "H-explained-confounder", CONCAT("ExplainedConfounderCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]), ", ConfounderSignFlipCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount])), IF(HypothesisId = "H-unexplained-nonconfounder", CONCAT("ContestedOrMediatorExplainedCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ContestedOrMediatorExplainedCount])), IF(HypothesisId = "H-catalog-exact-match", CONCAT("exactRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypePredictionMatchRate])), IF(HypothesisId = "H-catalog-flip-prediction", CONCAT("flipPredRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipPredictionMatchRate])), IF(HypothesisId = "H-domain-flip-geometry-controlled", CONCAT("econHighImbFlips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsHighImbalanceSignFlipCount]), "; epiRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyHighImbalanceSignFlipRate]), "; legal=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LegalHighImbalanceSignFlipRate]), "; sports=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsHighImbalanceSignFlipRate])), IF(HypothesisId = "H-collider-no-manifest-v2", CONCAT("collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-cplus-magnitude", CONCAT("C+=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]), " C-=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CMinusAvgDistortion]), " D=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypeDAvgDistortion])), IF(HypothesisId = "H-econ-encoding-selection", CONCAT("EconExpectedAMismatchRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsExpectedAMismatchRate])), IF(HypothesisId = "H-domain-profiles-stable", CONCAT("eduLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationLatentFraction]), " sportsLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsLatentFraction]), " econFlipRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipRate])), IF(HypothesisId = "H-corrected-gap-invariant", CONCAT("maxRange=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[MaxStudySweepCorrectedGapRange]), " fails=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CorrectedGapInvariantFailCount])), IF(HypothesisId = "H-explained-bidirectional", CONCAT("explained=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]), " confFlip=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), " falsePos=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[FalsePositiveExplainedCount]), " unexplained=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount])), IF(HypothesisId = "H-collider-no-manifest-theorem", CONCAT("collN=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount]), " collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-theorem-portfolio", CONCAT("theoremCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TheoremCount])), IF(HypothesisId = "H-age-identity-flip-rate", CONCAT("rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityManifestFlipRate]), ", n=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityStudyCount])), IF(HypothesisId = "H-identity-map-coverage", CONCAT("coverage=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[IdentityMapCoverageRate])), IF(HypothesisId = "H-severity-medicine-manifest", CONCAT("medicine_flip_rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityMedicineManifestFlipRate])), IF(HypothesisId = "H-severity-epi-latent-only", CONCAT("epi_manifest_count=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityEpiManifestFlipCount])), IF(HypothesisId = "H-mechanism-other-drain", CONCAT("other_count=", LOOKUP("cluster-id-mechanism-other", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])), IF(HypothesisId = "H-selection-frailty-zero-manifest", CONCAT("manifest=", LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]), ", n=", LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])), IF(HypothesisId = "H-collider-identity-low-manifest", CONCAT("rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderIdentityManifestFlipRate])), IF(HypothesisId = "H-geographic-stable-type-d", CONCAT("type_d_frac=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicTypeDFraction])), IF(HypothesisId = "H-unexplained-flips-only-nonconfounders", CONCAT("unexplained_confounder_flips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount])), IF(HypothesisId = "H-confounder-drift-type-d", CONCAT("severity=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]), " geography=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]), " situational=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]), " age=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeDriftDirection]), " institutional=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[InstitutionalDriftDirection]), " socioeconomic=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SocioeconomicDriftDirection])), ""))))))))))))))))))))))))))))). |
| **DR-382 Is Confirmed** | A discovery finding is considered confirmed if the value of IF(HypothesisId = "H-latent-d", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LatentTypeDFraction]) > 0.5, IF(HypothesisId = "H-purity", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipSignalPurityMax]) < 0.5, IF(HypothesisId = "H-small-effect", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapStableD]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapLatentD]), IF(HypothesisId = "H-econ-zero", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipCount]) = 0, IF(HypothesisId = "H-domain-dist", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationAvgDistortion]), IF(HypothesisId = "H-causal-manifest", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]) >= 10), IF(HypothesisId = "H-causal-latent", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionLatentOnlyCount]) >= 5), IF(HypothesisId = "H-explained-confounder", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) = LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) >= 10), IF(HypothesisId = "H-unexplained-nonconfounder", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ContestedOrMediatorExplainedCount]) = 0, IF(HypothesisId = "H-catalog-exact-match", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypePredictionMatchRate]) < 0.5, IF(HypothesisId = "H-catalog-flip-prediction", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipPredictionMatchRate]) < 0.5, IF(HypothesisId = "H-domain-flip-geometry-controlled", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsHighImbalanceSignFlipCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyHighImbalanceSignFlipRate]) > 0.15), IF(HypothesisId = "H-collider-no-manifest-v2", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, IF(HypothesisId = "H-cplus-magnitude", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CMinusAvgDistortion]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypeDAvgDistortion])), IF(HypothesisId = "H-econ-encoding-selection", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsExpectedAMismatchRate]) > 0.5, IF(HypothesisId = "H-domain-profiles-stable", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationLatentFraction]) > 0.5, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsLatentFraction]) > 0.5, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipRate]) < 0.05), IF(HypothesisId = "H-corrected-gap-invariant", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[MaxStudySweepCorrectedGapRange]) < 0.0001, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CorrectedGapInvariantFailCount]) = 0), IF(HypothesisId = "H-explained-bidirectional", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) = LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[FalsePositiveExplainedCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount]) = 0), IF(HypothesisId = "H-collider-no-manifest-theorem", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount]) >= 10), IF(HypothesisId = "H-theorem-portfolio", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TheoremCount]) >= 4, IF(HypothesisId = "H-age-identity-flip-rate", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityManifestFlipRate]) >= 0.40, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityStudyCount]) >= 10), IF(HypothesisId = "H-identity-map-coverage", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[IdentityMapCoverageRate]) >= 0.95, IF(HypothesisId = "H-severity-medicine-manifest", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityMedicineManifestFlipRate]) >= 0.45, IF(HypothesisId = "H-severity-epi-latent-only", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityEpiManifestFlipCount]) = 0, IF(HypothesisId = "H-mechanism-other-drain", LOOKUP("cluster-id-mechanism-other", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) <= 5, IF(HypothesisId = "H-selection-frailty-zero-manifest", AND(LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]) = 0, LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 3), IF(HypothesisId = "H-collider-identity-low-manifest", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderIdentityManifestFlipRate]) <= 0.15, LOOKUP("cluster-id-collider-proxy", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 5), IF(HypothesisId = "H-geographic-stable-type-d", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicTypeDFraction]) >= 0.25, LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 3), IF(HypothesisId = "H-unexplained-flips-only-nonconfounders", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount]) = 0, IF(HypothesisId = "H-confounder-drift-type-d", AND(OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]) = "single-decade"), OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]) = "single-decade"), OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]) = "single-decade"), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeDriftDirection]) <> "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[InstitutionalDriftDirection]) <> "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SocioeconomicDriftDirection]) <> "rising"), FALSE())))))))))))))))))))))))))))))). |
| **DR-383 Evidence** | The discovery finding's evidence is determined by the following priority:<br>1. “PASS: ”, followed by the observed metric, if the is confirmed is true;<br>2. “FAIL: ”, followed by the observed metric, if the is confirmed is false;<br>3. in all other cases, an empty string. |
| **DR-384 Name** | A corpus domain's name is the same as its domain ID. |
| **DR-385 Name** | A confounder identity's name is the same as its confounder identity ID. |
| **DR-386 Study Count** | A confounder identity's study count is the number of stratum variable identity maps related to the confounder identity. |
| **DR-387 Name** | A stratum variable identity map's name is the same as its map ID. |
| **DR-388 Name** | An identity cluster summary's name is the same as its identity cluster ID. |
| **DR-389 Display Name** | An identity cluster summary's display name is the value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName]). |
| **DR-390 Manifest Flip Rate** | The identity cluster summary's manifest flip rate is determined by the following priority:<br>1. an empty string, if the study count is 0;<br>2. in all other cases, the manifest flip count divided by the study count. |
| **DR-391 Name** | An identity domain cell's name is the same as its cell ID. |
| **DR-392 Manifest Flip Rate** | The identity domain cell's manifest flip rate is determined by the following priority:<br>1. an empty string, if the study count is 0;<br>2. in all other cases, the manifest flip count divided by the study count. |
| **DR-393 Identity Display Name** | An identity domain cell's identity display name is the value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName]). |
| **DR-394 Name** | A confounder distortion timeline's name is the same as its cell ID. |
| **DR-395 Type D Fraction** | The confounder distortion timeline's type d fraction is determined by the following priority:<br>1. an empty string, if at least one of the following holds: the study count is blank or the study count is 0;<br>2. in all other cases, the type d count divided by the study count. |
| **DR-396 Sign Flip Fraction** | The confounder distortion timeline's sign flip fraction is determined by the following priority:<br>1. an empty string, if at least one of the following holds: the study count is blank or the study count is 0;<br>2. in all other cases, the sign flip count divided by the study count. |
| **DR-397 Mean Signal Purity** | The confounder distortion timeline's mean signal purity is determined by the following priority:<br>1. an empty string, if at least one of the following holds: the study count is blank or the study count is 0;<br>2. in all other cases, the sum signal purity divided by the study count. |
| **DR-398 Mean Allocation Distortion** | The confounder distortion timeline's mean allocation distortion is determined by the following priority:<br>1. an empty string, if at least one of the following holds: the study count is blank or the study count is 0;<br>2. in all other cases, the sum allocation distortion divided by the study count. |
| **DR-399 Identity Display Name** | A confounder distortion timeline's identity display name is the value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName]). |
| **DR-400 Mechanism Class** | A confounder distortion timeline's mechanism class is the value of LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[MechanismClass]). |
| **DR-401 Identity Earliest Decade** | A confounder distortion timeline's identity earliest decade is the smallest valid time decade across the confounder distortion timeline related to the confounder distortion timeline. |
| **DR-402 Identity Latest Decade** | A confounder distortion timeline's identity latest decade is the largest valid time decade across the confounder distortion timeline related to the confounder distortion timeline. |
| **DR-403 Identity Earliest Type D Fraction** | A confounder distortion timeline's identity earliest type d fraction is the value of LOOKUP(CONCAT(ConfounderIdentity, "-x-", IdentityEarliestDecade), ConfounderDistortionTimeline[CellId], ConfounderDistortionTimeline[TypeDFraction]). |
| **DR-404 Identity Latest Type D Fraction** | A confounder distortion timeline's identity latest type d fraction is the value of LOOKUP(CONCAT(ConfounderIdentity, "-x-", IdentityLatestDecade), ConfounderDistortionTimeline[CellId], ConfounderDistortionTimeline[TypeDFraction]). |
| **DR-405 Drift Direction** | The confounder distortion timeline's drift direction is determined by the following priority:<br>1. “single-decade”, if the identity earliest decade is the identity latest decade;<br>2. an empty string, if at least one of the following holds: the identity earliest type d fraction is blank or the identity latest type d fraction is blank;<br>3. “rising”, if the identity latest type d fraction is greater than the identity earliest type d fraction plus 0.05;<br>4. “falling”, if the identity latest type d fraction is less than the identity earliest type d fraction minus 0.05;<br>5. in all other cases, “flat”. |
| **DR-406 Name** | A corpus balance's name is the same as its balance ID. |
| **DR-407 Total Study Count** | A corpus balance's total study count is computed as the simpson study count plus the control study count. |
| **DR-408 Simpson Study Count** | A corpus balance's simpson study count is the number of studies related to the corpus balance. |
| **DR-409 Control Study Count** | A corpus balance's control study count is the number of studies related to the corpus balance. |
| **DR-410 Control Fraction** | The corpus balance's control fraction is determined by the following priority:<br>1. 0, if the total study count is 0;<br>2. in all other cases, the control study count divided by the total study count. |

## 5 Traceability to Schema

_The expression column is the rule's definition in Docs notation —
the same logic the rulebook stores, written for a business reader._

| Schema element | Kind | Expression |
|----------------|------|------------|
| **Loops.Name** | formula | `LoopId` |
| **Loops.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **Loops.TraditionCoreConern** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern])` |
| **Loops.CommitShort** | formula | `Left(CommitHash, 7)` |
| **Studies.Name** | formula | `StudyId` |
| **Studies.TotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **Studies.CellCount** | rollup | `Count(CaseCells via Study)` |
| **Studies.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **Studies.TraditionCoreConern** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern])` |
| **Studies.PrimaryResearcherName** | lookup | `LOOKUP(PrimaryResearcherId, Researchers[ResearcherId], Researchers[Name])` |
| **Studies.PrimaryResearcherAffiliation** | lookup | `LOOKUP(PrimaryResearcherId, Researchers[ResearcherId], Researchers[Affiliation])` |
| **Studies.DistortionType** | lookup | `LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType])` |
| **Studies.PolicyImplication** | lookup | `LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedPolicyImplication])` |
| **Studies.AllocationDistortion** | lookup | `LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[AllocationDistortion])` |
| **Studies.SignalPurity** | lookup | `LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[SignalPurity])` |
| **Studies.IsSignFlip** | lookup | `LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[IsSignFlip])` |
| **Studies.CorrectedWinner** | lookup | `LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedWinner])` |
| **Studies.ConfoundingVariable** | lookup | `LOOKUP(StudyId, StratumVariables[Study], StratumVariables[VariableName])` |
| **Studies.CausalRole** | lookup | `LOOKUP(StudyId, StratumVariables[Study], StratumVariables[CausalRole])` |
| **Studies.IngestionCellParity** | formula | `AND(LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[StratumCount]) >= 2, CellCount = LOOKUP(StudyId, TreatmentRankings[Study], TreatmentRankings[StratumCount]) * 2)` |
| **Studies.IngestionCompliance** | formula | `IF(IsSynthetic, "exempt-synthetic", IF(AND(IngestionCellParity, LOOKUP(StudyId, StratumVariables[Study], StratumVariables[VariableName]) <> ""), "all", "partial"))` |
| **Studies.ValidTimeMidpoint** | formula | `If(And(ValidTimeStart <> "", ValidTimeEnd <> ""), ValidTimeStart + ValidTimeEnd / 2, PublicationYear)` |
| **Studies.ValidTimeDecade** | formula | `If(ValidTimeMidpoint = "", "", Floor(ValidTimeMidpoint / 10) * 10)` |
| **Treatments.Name** | formula | `TreatmentId` |
| **Treatments.TotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **Treatments.TotalSuccesses** | rollup | `Sum(CaseCells.Successes via Study)` |
| **Treatments.PooledSuccessRate** | formula | `If(TotalCases = 0, "", TotalSuccesses / TotalCases)` |
| **Strata.Name** | formula | `StratumId` |
| **Strata.TotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **CaseCells.Name** | formula | `CaseCellId` |
| **CaseCells.CellSuccessRate** | formula | `If(Cases = 0, 0, Successes / Cases)` |
| **CaseCells.TotalCasesForTreatment** | rollup | `Sum(CaseCells.Cases via Study)` |
| **CaseCells.TreatmentExposureFraction** | formula | `If(TotalCasesForTreatment = 0, "", Cases / TotalCasesForTreatment)` |
| **CaseCells.IsValidIngestionCell** | formula | `And(Cases >= 0, Successes >= 0, Successes <= Cases)` |
| **StratumSummaries.Name** | formula | `StratumSummaryId` |
| **StratumSummaries.StratumSuccesses** | rollup | `Sum(CaseCells.Successes via Study)` |
| **StratumSummaries.StratumCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.StratumSuccessRate** | formula | `If(StratumCases = 0, "", StratumSuccesses / StratumCases)` |
| **StratumSummaries.StratumSuccessesA** | rollup | `Sum(CaseCells.Successes via Study)` |
| **StratumSummaries.StratumCasesA** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.StratumRateA** | formula | `If(StratumCasesA = 0, "", StratumSuccessesA / StratumCasesA)` |
| **StratumSummaries.StratumSuccessesB** | rollup | `Sum(CaseCells.Successes via Study)` |
| **StratumSummaries.StratumCasesB** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.StratumRateB** | formula | `If(StratumCasesB = 0, "", StratumSuccessesB / StratumCasesB)` |
| **StratumSummaries.StratumWinner** | formula | `If(StratumRateA > StratumRateB, "A", "B")` |
| **StratumSummaries.StudyTotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.StratumTotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.StratumFraction** | formula | `If(StudyTotalCases = 0, "", StratumTotalCases / StudyTotalCases)` |
| **StratumSummaries.WeightedStratumRate** | formula | `If(StratumFraction = "", "", StratumFraction * StratumSuccessRate)` |
| **StratumSummaries.TreatmentACasesHere** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.TreatmentBCasesHere** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.TreatmentATotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.TreatmentBTotalCases** | rollup | `Sum(CaseCells.Cases via Study)` |
| **StratumSummaries.AllocationFractionA** | formula | `If(TreatmentATotalCases = 0, "", TreatmentACasesHere / TreatmentATotalCases)` |
| **StratumSummaries.AllocationFractionB** | formula | `If(TreatmentBTotalCases = 0, "", TreatmentBCasesHere / TreatmentBTotalCases)` |
| **StratumSummaries.AllocationBias** | formula | `If(AllocationFractionA = "", "", AllocationFractionA - AllocationFractionB)` |
| **StratumSummaries.StratumGap** | formula | `If(StratumRateA = "", "", StratumRateA - StratumRateB)` |
| **StratumSummaries.WeightedStratumGap** | formula | `If(StratumGap = "", "", StratumGap * StratumFraction)` |
| **StratumSummaries.AbsAllocationBias** | formula | `If(AllocationBias = "", "", Abs(AllocationBias))` |
| **StratumSummaries.AbsStratumGap** | formula | `If(StratumGap = "", "", Abs(StratumGap))` |
| **ModelSummary.Name** | formula | `ModelSummaryId` |
| **ModelSummary.ReversalCount** | rollup | `Count(TreatmentRankings via IsReversal)` |
| **ModelSummary.NonReversalCount** | rollup | `Count(TreatmentRankings via IsReversal)` |
| **ModelSummary.StudyCount** | formula | `ReversalCount + NonReversalCount` |
| **ModelSummary.ExplainedCount** | rollup | `Count(TreatmentRankings via IsParadoxExplained)` |
| **ModelSummary.TotalParadoxStrength** | rollup | `Sum(TreatmentRankings.ParadoxStrength via TreatmentA)` |
| **ModelSummary.AvgParadoxStrength** | formula | `If(StudyCount = 0, "", TotalParadoxStrength / StudyCount)` |
| **ModelSummary.TypeACount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.DangerTierCount** | rollup | `Count(TreatmentRankings via ScreeningTier)` |
| **ModelSummary.CautionTierCount** | rollup | `Count(TreatmentRankings via ScreeningTier)` |
| **ModelSummary.SafeTierCount** | rollup | `Count(TreatmentRankings via ScreeningTier)` |
| **ModelSummary.TypeBCount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.TypeDCount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.TypeCPlusCount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.TypeCMinusCount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.TypeAFraction** | formula | `If(StudyCount = 0, "", TypeACount / StudyCount)` |
| **ModelSummary.DistortionTaxonomyCoverage** | formula | `Concat("A:", TypeACount, " B:", TypeBCount, " C+:", CAmplificationCount, " C-:", CCompressionCount, " D:", TypeDCount)` |
| **ModelSummary.DistortionOnlyCount** | formula | `CAmplificationCount + CCompressionCount` |
| **ModelSummary.CAmplificationCount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.CCompressionCount** | rollup | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.AvgSignalPurity** | rollup | `Sum(TreatmentRankings.SignalPurity) / Count(TreatmentRankings)` |
| **ModelSummary.SweepCorrectedGapMax** | rollup | `Max(AllocationSweep.SweepCorrectedGap via StudyId)` |
| **ModelSummary.SweepCorrectedGapMin** | rollup | `Min(AllocationSweep.SweepCorrectedGap via StudyId)` |
| **ModelSummary.SweepCorrectedGapRange** | formula | `If(SweepCorrectedGapMax = "", "", SweepCorrectedGapMax - SweepCorrectedGapMin)` |
| **ModelSummary.SweepPooledGapRange** | rollup | `Max(AllocationSweep.SweepPooledGap via StudyId) - Min(AllocationSweep.SweepPooledGap via StudyId)` |
| **ModelSummary.RealStudyCount** | rollup | `Count(Studies via IsSynthetic)` |
| **ModelSummary.AvgSignalPurityReversal** | formula | `Average(TreatmentRankings.SignalPurity via AllocationDirection)` |
| **ModelSummary.AvgSignalPurityNonReversal** | formula | `Average(TreatmentRankings.SignalPurity via AllocationDirection)` |
| **ModelSummary.SignalPurityGap** | formula | `AvgSignalPurityNonReversal - AvgSignalPurityReversal` |
| **ModelSummary.MedicineStudyCount** | rollup | `Count(Studies via Domain)` |
| **ModelSummary.EpidemiologyStudyCount** | rollup | `Count(Studies via Domain)` |
| **ModelSummary.OtherDomainStudyCount** | formula | `RealStudyCount - MedicineStudyCount - EpidemiologyStudyCount` |
| **ModelSummary.DomainDiversityNote** | formula | `Concat("real=", RealStudyCount, " studies; wave2=", ExpansionWave2StudyCount, "; eduLatent=", Round(EducationLatentFraction * 100, 0), "%; sportsLatent=", Round(SportsLatentFraction * 100, 0), "%; econFlipRate=", Round(EconomicsSignFlipRate * 100, 0), "%")` |
| **ModelSummary.IngestionProtocolItemCount** | rollup | `Count(IngestionProtocol)` |
| **ModelSummary.CorpusPassesIngestionContract** | lookup | `LOOKUP("ingestion-v1", IngestionSummary[IngestionSummaryId], IngestionSummary[IngestionContractPasses])` |
| **ModelSummary.IngestionWitnessNote** | lookup | `LOOKUP("ingestion-v1", IngestionSummary[IngestionSummaryId], IngestionSummary[IngestionWitnessNote])` |
| **ModelSummary.CatalogEntryCount** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TotalCatalogEntries])` |
| **ModelSummary.PendingImportCount** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CandidateCount])` |
| **ModelSummary.ReadyToEncodeCount** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[ReadyToEncodeCount])` |
| **ModelSummary.ImportSessionReady** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[ImportSessionReady])` |
| **ModelSummary.CatalogWitnessNote** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CatalogWitnessNote])` |
| **ModelSummary.LatentTypeDCount** | formula | `Count(TreatmentRankings via LatentFlipPotential)` |
| **ModelSummary.StableTypeDCount** | formula | `Count(TreatmentRankings via DistortionType)` |
| **ModelSummary.LatentTypeDFraction** | formula | `If(TypeDCount = 0, "", LatentTypeDCount / TypeDCount)` |
| **ModelSummary.CrossZeroCount** | formula | `Count(TreatmentRankings via PooledGapCrossesZero)` |
| **ModelSummary.SignFlipSignalPurityMax** | formula | `Max(TreatmentRankings.SignalPurity via IsSignFlip)` |
| **ModelSummary.EconomicsSignFlipCount** | formula | `Count(TreatmentRankings via StudyDomain)` |
| **ModelSummary.SumPooledGapLatentD** | rollup | `Sum(TreatmentRankings.PooledGap via LatentFlipPotential)` |
| **ModelSummary.AvgPooledGapLatentD** | formula | `If(LatentTypeDCount = 0, 0, SumPooledGapLatentD / LatentTypeDCount)` |
| **ModelSummary.SumPooledGapStableD** | rollup | `Sum(TreatmentRankings.PooledGap via DistortionType)` |
| **ModelSummary.AvgPooledGapStableD** | formula | `If(StableTypeDCount = 0, 0, SumPooledGapStableD / StableTypeDCount)` |
| **ModelSummary.EpidemiologyAvgDistortion** | formula | `Average(TreatmentRankings.AllocationDistortion via StudyDomain)` |
| **ModelSummary.EducationAvgDistortion** | formula | `Average(TreatmentRankings.AllocationDistortion via StudyDomain)` |
| **ModelSummary.ConfounderSignFlipCount** | formula | `Count(TreatmentRankings via StratumCausalRole)` |
| **ModelSummary.ConfounderLatentOnlyCount** | formula | `Count(TreatmentRankings via StratumCausalRole)` |
| **ModelSummary.ColliderSelectionCount** | formula | `Count(TreatmentRankings via StratumCausalRole) + Count(TreatmentRankings via StratumCausalRole)` |
| **ModelSummary.ColliderSelectionManifestCount** | formula | `Count(TreatmentRankings via StratumCausalRole) + Count(TreatmentRankings via StratumCausalRole)` |
| **ModelSummary.ColliderSelectionLatentOnlyCount** | formula | `Count(TreatmentRankings via StratumCausalRole) + Count(TreatmentRankings via StratumCausalRole)` |
| **ModelSummary.ExplainedConfounderCount** | rollup | `Count(TreatmentRankings via IsParadoxExplained)` |
| **ModelSummary.ContestedOrMediatorExplainedCount** | rollup | `Count(TreatmentRankings via IsSignFlip)` |
| **ModelSummary.DiscoveryWitnessNote** | formula | `Concat("sweep: latentD=", LatentTypeDFraction, " purityMax=", SignFlipSignalPurityMax, " catalogExact=", TypePredictionMatchRate, " identities=", ConfounderIdentityCount)` |
| **ModelSummary.TypePredictionMatchCount** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMatchCount])` |
| **ModelSummary.TypePredictionMismatchCount** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMismatchCount])` |
| **ModelSummary.TypePredictionMatchRate** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[TypePredictionMatchRate])` |
| **ModelSummary.SignFlipPredictionMatchRate** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[SignFlipPredictionMatchRate])` |
| **ModelSummary.CatalogPredictionWitnessNote** | lookup | `LOOKUP("catalog-v1", CorpusCatalogSummary[CatalogSummaryId], CorpusCatalogSummary[CatalogPredictionWitnessNote])` |
| **ModelSummary.CPlusAvgDistortion** | formula | `Average(TreatmentRankings.AllocationDistortion via DistortionType)` |
| **ModelSummary.CMinusAvgDistortion** | formula | `Average(TreatmentRankings.AllocationDistortion via DistortionType)` |
| **ModelSummary.TypeDAvgDistortion** | formula | `Average(TreatmentRankings.AllocationDistortion via DistortionType)` |
| **ModelSummary.SweepFragileCount** | formula | `Count(TreatmentRankings via IsSweepFragile)` |
| **ModelSummary.ExpansionWave1EconomicsExpectedACount** | formula | `Count(CandidateStudyCatalog via ExpansionWave)` |
| **ModelSummary.ExpansionWave1EconomicsExpectedADCount** | formula | `Count(CandidateStudyCatalog via ExpansionWave)` |
| **ModelSummary.EconomicsExpectedAMismatchRate** | formula | `If(ExpansionWave1EconomicsExpectedACount = 0, "", ExpansionWave1EconomicsExpectedADCount / ExpansionWave1EconomicsExpectedACount)` |
| **ModelSummary.UnanimousSignFlipCount** | formula | `Count(TreatmentRankings via IsSignFlip)` |
| **ModelSummary.MaxStudySweepCorrectedGapRange** | rollup | `Max(SweepStudySummary.SweepCorrectedGapRange)` |
| **ModelSummary.CorrectedGapInvariantFailCount** | rollup | `Count(SweepStudySummary via SweepCorrectedGapRange)` |
| **ModelSummary.FalsePositiveExplainedCount** | rollup | `Count(TreatmentRankings via IsParadoxExplained) + Count(TreatmentRankings via IsParadoxExplained)` |
| **ModelSummary.UnexplainedConfounderSignFlipCount** | rollup | `Count(TreatmentRankings via IsSignFlip)` |
| **ModelSummary.TheoremCount** | formula | `Count(Conclusions via Category)` |
| **ModelSummary.EducationLatentFraction** | formula | `If(Count(TreatmentRankings via StudyDomain) = 0, "", Count(TreatmentRankings via StudyDomain) / Count(TreatmentRankings via StudyDomain))` |
| **ModelSummary.SportsLatentFraction** | formula | `If(Count(TreatmentRankings via StudyDomain) = 0, "", Count(TreatmentRankings via StudyDomain) / Count(TreatmentRankings via StudyDomain))` |
| **ModelSummary.EconomicsSignFlipRate** | formula | `If(Count(TreatmentRankings via StudyDomain) = 0, "", Count(TreatmentRankings via StudyDomain) / Count(TreatmentRankings via StudyDomain))` |
| **ModelSummary.EducationTypeDCount** | formula | `Count(TreatmentRankings via StudyDomain)` |
| **ModelSummary.EducationLatentDCount** | formula | `Count(TreatmentRankings via StudyDomain)` |
| **ModelSummary.SportsTypeDCount** | formula | `Count(TreatmentRankings via StudyDomain)` |
| **ModelSummary.SportsLatentDCount** | formula | `Count(TreatmentRankings via StudyDomain)` |
| **ModelSummary.EconomicsStudyCount** | formula | `Count(Studies via Domain)` |
| **ModelSummary.ExpansionWave2StudyCount** | formula | `Count(CandidateStudyCatalog via ExpansionWave)` |
| **ModelSummary.ConfounderIdentityCount** | rollup | `Count(ConfounderIdentities)` |
| **ModelSummary.MappedStratumVariableCount** | rollup | `Count(StratumVariableIdentityMaps)` |
| **ModelSummary.UnmappedStratumVariableCount** | formula | `Count(StratumVariables) - MappedStratumVariableCount` |
| **ModelSummary.AgeIdentityManifestFlipRate** | formula | `LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[ManifestFlipRate])` |
| **ModelSummary.AgeIdentityStudyCount** | formula | `LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[StudyCount])` |
| **ModelSummary.AgeIdentityLatentFractionAmongTypeD** | formula | `LOOKUP("id-age-composition", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[LatentFractionAmongTypeD])` |
| **ModelSummary.SeverityIdentityLatentFractionAmongTypeD** | formula | `LOOKUP("id-disease-severity", IdentityClusterSummaries[ConfounderIdentity], IdentityClusterSummaries[LatentFractionAmongTypeD])` |
| **ModelSummary.IdentityMapCoverageRate** | formula | `If(RealStudyCount = 0, "", MappedStratumVariableCount / RealStudyCount)` |
| **ModelSummary.SeverityMedicineManifestFlipRate** | formula | `LOOKUP("cell-id-disease-severity-x-medicine", IdentityDomainCells[CellId], IdentityDomainCells[ManifestFlipRate])` |
| **ModelSummary.SeverityEpiManifestFlipCount** | formula | `LOOKUP("cell-id-disease-severity-x-epidemiology", IdentityDomainCells[CellId], IdentityDomainCells[ManifestFlipCount])` |
| **ModelSummary.IdentityDomainCellCount** | rollup | `Count(IdentityDomainCells)` |
| **ModelSummary.SelectionFrailtyManifestFlipCount** | formula | `LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount])` |
| **ModelSummary.SelectionFrailtyStudyCount** | formula | `LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])` |
| **ModelSummary.ColliderIdentityManifestFlipRate** | formula | `LOOKUP("cluster-id-collider-proxy", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipRate])` |
| **ModelSummary.GeographicTypeDFraction** | formula | `IF(LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])=0, "", LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[TypeDCount]) / LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]))` |
| **ModelSummary.SeverityDriftDirection** | formula | `LOOKUP("id-disease-severity", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection])` |
| **ModelSummary.GeographicDriftDirection** | formula | `LOOKUP("id-geographic-composition", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection])` |
| **ModelSummary.SituationalDriftDirection** | formula | `LOOKUP("id-situational-context", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection])` |
| **ModelSummary.AgeDriftDirection** | formula | `LOOKUP("id-age-composition", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection])` |
| **ModelSummary.InstitutionalDriftDirection** | formula | `LOOKUP("id-institutional-unit", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection])` |
| **ModelSummary.SocioeconomicDriftDirection** | formula | `LOOKUP("id-socioeconomic-status", ConfounderDistortionTimeline[ConfounderIdentity], ConfounderDistortionTimeline[DriftDirection])` |
| **ModelSummary.DomainFlipGapSurvivesGeometryControl** | formula | `And(EconomicsHighImbalanceSignFlipCount = 0, EpidemiologyHighImbalanceSignFlipRate > 0.15)` |
| **ModelSummary.CorpusPatternSupersededFailCount** | formula | `Count(DiscoveryFindings via HypothesisId) + Count(DiscoveryFindings via HypothesisId) + Count(DiscoveryFindings via HypothesisId) + Count(DiscoveryFindings via HypothesisId) + Count(DiscoveryFindings via HypothesisId) + Count(DiscoveryFindings via HypothesisId)` |
| **ModelSummary.ExpansionWave3DiscoveryNote** | formula | `Concat("superseded=", CorpusPatternSupersededFailCount, "; econFlips=", EconomicsSignFlipCount, "; flipPred=", SignFlipPredictionMatchRate, "; catalogExact=", TypePredictionMatchRate, "; theorems=", TheoremCount)` |
| **StratumVariables.Name** | formula | `StratumVariableId` |
| **StratumVariables.IsConfounder** | formula | `And(AffectsTreatmentAssignment, AffectsOutcome, CausalRole = "confounder")` |
| **StratumVariables.ConfounderIdentity** | lookup | `LOOKUP(StratumVariableId, StratumVariableIdentityMaps[StratumVariable], StratumVariableIdentityMaps[ConfounderIdentity])` |
| **TreatmentRankings.Name** | formula | `TreatmentRankingId` |
| **TreatmentRankings.TotalCasesA** | rollup | `Sum(CaseCells.Cases via Study)` |
| **TreatmentRankings.TotalSuccessesA** | rollup | `Sum(CaseCells.Successes via Study)` |
| **TreatmentRankings.PooledRateA** | formula | `If(TotalCasesA = 0, "", TotalSuccessesA / TotalCasesA)` |
| **TreatmentRankings.TotalCasesB** | rollup | `Sum(CaseCells.Cases via Study)` |
| **TreatmentRankings.TotalSuccessesB** | rollup | `Sum(CaseCells.Successes via Study)` |
| **TreatmentRankings.PooledRateB** | formula | `If(TotalCasesB = 0, "", TotalSuccessesB / TotalCasesB)` |
| **TreatmentRankings.PooledWinner** | formula | `If(Or(PooledRateA = "", PooledRateB = ""), "", If(Abs(PooledRateA - PooledRateB) < 0.0000001, "tie", If(PooledRateA > PooledRateB, TreatmentA, TreatmentB)))` |
| **TreatmentRankings.StratumCount** | rollup | `Count(StratumSummaries via Study)` |
| **TreatmentRankings.StrataWonByA** | rollup | `Count(StratumSummaries via Study)` |
| **TreatmentRankings.StrataWonByB** | rollup | `Count(StratumSummaries via Study)` |
| **TreatmentRankings.PerStratumWinner** | formula | `If(StrataWonByA = StratumCount, TreatmentA, If(StrataWonByB = StratumCount, TreatmentB, "none"))` |
| **TreatmentRankings.IsStratumUnanimous** | formula | `Or(StrataWonByA = StratumCount, StrataWonByB = StratumCount)` |
| **TreatmentRankings.IsReversal** | formula | `If(IsSignFlip = "", "", IsSignFlip)` |
| **TreatmentRankings.ConfoundersInStudy** | rollup | `Count(StratumVariables via Study)` |
| **TreatmentRankings.IsParadoxExplained** | formula | `And(IsReversal, ConfoundersInStudy > 0)` |
| **TreatmentRankings.PooledGap** | formula | `If(PooledRateA = "", "", Abs(PooledRateA - PooledRateB))` |
| **TreatmentRankings.StrataWonByLoser** | formula | `If(PooledWinner = TreatmentA, StrataWonByB, StrataWonByA)` |
| **TreatmentRankings.ParadoxStrength** | formula | `If(StratumCount = 0, "", PooledGap * StrataWonByLoser / StratumCount)` |
| **TreatmentRankings.PooledRateFromWeightsA** | rollup | `Sum(StratumSummaries.WeightedStratumRate via Study)` |
| **TreatmentRankings.PooledRateFromWeightsB** | rollup | `Sum(StratumSummaries.WeightedStratumRate via Study)` |
| **TreatmentRankings.ReversalIntensity** | formula | `If(StratumCount = 0, "", StrataWonByLoser / StratumCount)` |
| **TreatmentRankings.ThresholdMargin** | formula | `If(StratumCount = 0, "", ReversalIntensity - 0.5)` |
| **TreatmentRankings.SignedPooledGap** | formula | `If(PooledRateA = "", "", PooledRateA - PooledRateB)` |
| **TreatmentRankings.WeightedStratumGapSum** | rollup | `Sum(StratumSummaries.WeightedStratumGap via Study)` |
| **TreatmentRankings.IsSignFlip** | formula | `If(WeightedStratumGapSum = "", "", If(WeightedStratumGapSum > 0, SignedPooledGap < 0, SignedPooledGap > 0))` |
| **TreatmentRankings.AllocationDistortion** | formula | `If(WeightedStratumGapSum = "", "", Abs(WeightedStratumGapSum - SignedPooledGap))` |
| **TreatmentRankings.DistortionType** | formula | `If(AllocationDistortion = "", "", If(IsSignFlip, If(IsStratumUnanimous, "A", "B"), If(And(Not(IsSignFlip), AllocationDistortion > 0.01, Abs(SignedPooledGap) > Abs(CorrectedGap) + 0.001), "C+", If(And(Not(IsSignFlip), AllocationDistortion > 0.01, Abs(SignedPooledGap) < Abs(CorrectedGap) - 0.001), "C-", "D"))))` |
| **TreatmentRankings.PolicyImplication** | formula | `If(DistortionType = "", "", If(DistortionType = "A", "stratify-immediately", If(DistortionType = "B", "investigate-confounder", If(Or(DistortionType = "C+", DistortionType = "C-"), "check-allocation-bias", "pooled-analysis-trustworthy"))))` |
| **TreatmentRankings.CorrectedGap** | formula | `WeightedStratumGapSum` |
| **TreatmentRankings.CorrectedWinner** | formula | `If(CorrectedGap = "", "", If(Abs(CorrectedGap) < 0.0001, "tie", If(CorrectedGap > 0, TreatmentA, If(CorrectedGap < 0, TreatmentB, "tie"))))` |
| **TreatmentRankings.CorrectedVsPooledAgreement** | formula | `If(CorrectedWinner = "", "", CorrectedWinner = PooledWinner)` |
| **TreatmentRankings.CorrectedPolicyImplication** | formula | `If(DistortionType = "", "", If(DistortionType = "A", "use-corrected-winner", If(DistortionType = "B", "use-corrected-winner-with-caution", If(Or(DistortionType = "C+", DistortionType = "C-"), "check-allocation-bias", "pooled-analysis-trustworthy"))))` |
| **TreatmentRankings.AllocationDirection** | formula | `If(CorrectedGap = "", "", If(IsSignFlip, "reversal", If(Abs(SignedPooledGap) > Abs(CorrectedGap) + 0.001, "amplification", If(Abs(SignedPooledGap) < Abs(CorrectedGap) - 0.001, "compression", "neutral"))))` |
| **TreatmentRankings.SignalPurity** | formula | `If(CorrectedGap = "", "", If(Abs(CorrectedGap) + AllocationDistortion = 0, 1, Abs(CorrectedGap) / Abs(CorrectedGap) + AllocationDistortion))` |
| **TreatmentRankings.PooledGapCrossesZero** | formula | `LOOKUP(Study, SweepStudySummary[SweepStudyId], SweepStudySummary[PooledGapCrossesZero])` |
| **TreatmentRankings.SweepPooledGapRange** | formula | `LOOKUP(Study, SweepStudySummary[SweepStudyId], SweepStudySummary[SweepPooledGapRange])` |
| **TreatmentRankings.LatentFlipPotential** | formula | `If(DistortionType = "", "", And(DistortionType = "D", PooledGapCrossesZero = TRUE))` |
| **TreatmentRankings.AllocationFragility** | formula | `If(Or(SweepPooledGapRange = "", PooledGap = "", PooledGap = 0), 0, SweepPooledGapRange / Abs(PooledGap))` |
| **TreatmentRankings.MaxStratumImbalance** | rollup | `Max(StratumSummaries.AbsAllocationBias via Study)` |
| **TreatmentRankings.MaxStratumGap** | rollup | `Max(StratumSummaries.AbsStratumGap via Study)` |
| **TreatmentRankings.IsSweepFragile** | formula | `And(DistortionType = "D", SignalPurity = 1, AllocationDistortion = 0, SweepPooledGapRange > 0.3, AllocationFragility >= 10)` |
| **TreatmentRankings.StudyDomain** | formula | `LOOKUP(Study, Studies[StudyId], Studies[Domain])` |
| **TreatmentRankings.StratumCausalRole** | lookup | `LOOKUP(Study, StratumVariables[Study], StratumVariables[CausalRole])` |
| **TreatmentRankings.IsLatentOnlyFlip** | formula | `If(PooledGapCrossesZero = "", "", And(PooledGapCrossesZero = True(), IsSignFlip = False()))` |
| **TreatmentRankings.ConfirmedCausalRoleCount** | rollup | `Count(StratumVariables via Study)` |
| **TreatmentRankings.MediatorRiskCount** | rollup | `Count(StratumVariables via Study) + Count(StratumVariables via Study)` |
| **TreatmentRankings.ContestedStratumCount** | rollup | `Count(StratumVariables via Study)` |
| **TreatmentRankings.UnknownCausalRoleCount** | rollup | `Count(StratumVariables via Study)` |
| **TreatmentRankings.CausalClaimStatus** | formula | `If(ContestedStratumCount > 0, "contested", If(UnknownCausalRoleCount > 0, "geometric-only", If(ConfirmedCausalRoleCount > 0, "established", "geometric-only")))` |
| **TreatmentRankings.AdjustmentAppropriate** | formula | `And(MediatorRiskCount = 0, CausalClaimStatus = "established")` |
| **TreatmentRankings.PurityTrapFlag** | formula | — |
| **TreatmentRankings.DistortionRatio** | formula | `If(WeightedStratumGapSum = 0, 0, SignedPooledGap / WeightedStratumGapSum)` |
| **TreatmentRankings.ScreeningTier** | formula | `If(Or(DistortionType = "A", DistortionType = "B"), "DANGER", If(Or(DistortionType = "C+", DistortionType = "C-"), "CAUTION", If(DistortionType = "D", "SAFE", "")))` |
| **TreatmentRankings.ArmSizeRatio** | formula | `If(TotalCasesA + TotalCasesB = 0, 0, TotalCasesA / TotalCasesA + TotalCasesB)` |
| **TreatmentRankings.SymmetryDeparture** | formula | `Abs(ArmSizeRatio - 0.5)` |
| **InvariantChecks.Name** | formula | `InvariantCheckId` |
| **InvariantChecks.UniverseCount** | formula | `PassCount + FailCount` |
| **InvariantChecks.IsGreen** | formula | `FailCount = 0` |
| **InvariantChecks.StatusLabel** | formula | `If(IsGreen, "PASS", Concat("FAIL(", FailCount, ")"))` |
| **InvariantChecks.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **InvariantChecks.TraditionKeyClaimSummary** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim])` |
| **InvariantChecks.ProtectsConclusionTitle** | lookup | `LOOKUP(ProtectsConclusion, Conclusions[ConclusionId], Conclusions[Title])` |
| **InvariantChecks.ProtectsConclusionCategory** | lookup | `LOOKUP(ProtectsConclusion, Conclusions[ConclusionId], Conclusions[Category])` |
| **MaterializedEntities.Name** | formula | `MaterializedEntityId` |
| **Methodology.Name** | formula | `MethodologyId` |
| **Methodology.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **Methodology.TraditionPrimaryVenue** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[PrimaryVenue])` |
| **Methodology.PioneeringResearcherName** | lookup | `LOOKUP(PioneeringResearcher, Researchers[ResearcherId], Researchers[Name])` |
| **Methodology.PioneeringResearcherAffiliation** | lookup | `LOOKUP(PioneeringResearcher, Researchers[ResearcherId], Researchers[Affiliation])` |
| **Methodology.LoopCount** | rollup | `Count(Loops via TraditionId)` |
| **Conclusions.Name** | formula | `ConclusionId` |
| **Conclusions.LiveStatusConfirmed** | lookup | `LOOKUP(ValidatingHypothesis, DiscoveryFindings[HypothesisId], DiscoveryFindings[IsConfirmed])` |
| **Conclusions.LiveStatusObservedMetric** | lookup | `LOOKUP(ValidatingHypothesis, DiscoveryFindings[HypothesisId], DiscoveryFindings[ObservedMetric])` |
| **Conclusions.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **Conclusions.TraditionKeyClaimSummary** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim])` |
| **Conclusions.ResearcherName** | lookup | `LOOKUP(ResearcherId, Researchers[ResearcherId], Researchers[Name])` |
| **Conclusions.ResearcherAffiliation** | lookup | `LOOKUP(ResearcherId, Researchers[ResearcherId], Researchers[Affiliation])` |
| **Conclusions.ChallengesResearcherName** | lookup | `LOOKUP(ChallengesResearcher, Researchers[ResearcherId], Researchers[Name])` |
| **Conclusions.WitnessedInLoopTitle** | lookup | `LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[Title])` |
| **Conclusions.WitnessedInLoopCommitHash** | lookup | `LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitHash])` |
| **Conclusions.WitnessedInLoopCommitShort** | lookup | `LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitShort])` |
| **Conclusions.WitnessedInLoopCommitDate** | lookup | `LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[CommitDate])` |
| **Conclusions.WitnessedInLoopGitTag** | lookup | `LOOKUP(WitnessedInLoop, Loops[LoopId], Loops[GitTag])` |
| **Conclusions.InvariantProtectingCount** | rollup | `Count(InvariantChecks via ProtectsConclusion)` |
| **UIScreens.Name** | formula | `ScreenId` |
| **UIScreens.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **UIScreens.TraditionCoreConern** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[CoreConcern])` |
| **UIScreens.PrimaryConclusionTitle** | lookup | `LOOKUP(PrimaryConclusion, Conclusions[ConclusionId], Conclusions[Title])` |
| **UIScreens.PrimaryConclusionEvidence** | lookup | `LOOKUP(PrimaryConclusion, Conclusions[ConclusionId], Conclusions[Evidence])` |
| **UIComponents.Name** | formula | `ComponentId` |
| **InstrumentSpec.Name** | formula | `SpecId` |
| **AllocationSweep.Name** | formula | `SweepId` |
| **AllocationSweep.IsOriginal** | formula | `ABS(AllocFractionA - LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[OriginalAllocFractionA])) < 0.03` |
| **AllocationSweep.NSweepStratumTotal** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NSweepStratumTotal])` |
| **AllocationSweep.NSweepA** | formula | `Round(NSweepStratumTotal * AllocFractionA)` |
| **AllocationSweep.NSweepB** | formula | `NSweepStratumTotal - NSweepA` |
| **AllocationSweep.NFixedA** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NFixedA])` |
| **AllocationSweep.NFixedB** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[NFixedB])` |
| **AllocationSweep.SweepRateA** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepRateA])` |
| **AllocationSweep.SweepRateB** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepRateB])` |
| **AllocationSweep.FixedRateA** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[FixedRateA])` |
| **AllocationSweep.FixedRateB** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[FixedRateB])` |
| **AllocationSweep.SweepPooledRateA** | formula | `If(NSweepA + NFixedA = 0, "", NSweepA * SweepRateA + NFixedA * FixedRateA / NSweepA + NFixedA)` |
| **AllocationSweep.SweepPooledRateB** | formula | `If(NSweepB + NFixedB = 0, "", NSweepB * SweepRateB + NFixedB * FixedRateB / NSweepB + NFixedB)` |
| **AllocationSweep.SweepPooledGap** | formula | `If(SweepPooledRateA = "", "", SweepPooledRateA - SweepPooledRateB)` |
| **AllocationSweep.SweepCorrectedGap** | formula | `LOOKUP(StudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepCorrectedGap])` |
| **AllocationSweep.AllocationDistortionWitness** | formula | `If(SweepPooledGap = "", "", SweepPooledGap - SweepCorrectedGap)` |
| **SweepStudySummary.Name** | formula | `SweepStudyId` |
| **SweepStudySummary.DistortionTypeLabel** | formula | `LOOKUP(SweepStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType])` |
| **SweepStudySummary.InvariantWitness** | formula | `If(SweepCorrectedGapRange < 0.0001, "PASS: CorrectedGap invariant across allocation sweep", "FAIL: CorrectedGap varies — formula error")` |
| **SweepStudySummary.SweepStratumLabel** | formula | `LOOKUP(SweepStudyId, SweepStudyConfig[StudyId], SweepStudyConfig[SweepStratumLabel])` |
| **ResearchTraditions.IllustratedByStudyTitle** | lookup | `LOOKUP(IllustratedByStudy, Studies[StudyId], Studies[Title])` |
| **ResearchTraditions.IllustratedByStudySource** | lookup | `LOOKUP(IllustratedByStudy, Studies[StudyId], Studies[Source])` |
| **ResearchTraditions.IllustratedByStudyDistortionType** | lookup | `LOOKUP(IllustratedByStudy, TreatmentRankings[Study], TreatmentRankings[DistortionType])` |
| **ResearchTraditions.SupportingConclusionTitle** | lookup | `LOOKUP(SupportingConclusion, Conclusions[ConclusionId], Conclusions[Title])` |
| **ResearchTraditions.SupportingConclusionCategory** | lookup | `LOOKUP(SupportingConclusion, Conclusions[ConclusionId], Conclusions[Category])` |
| **ResearchTraditions.ResearcherCount** | rollup | `Count(Researchers via TraditionId)` |
| **ResearchTraditions.StudyCount** | rollup | `Count(Studies via TraditionId)` |
| **ResearchTraditions.LoopCount** | rollup | `Count(Loops via TraditionId)` |
| **Researchers.TraditionName** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Name])` |
| **Researchers.TraditionEra** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[Era])` |
| **Researchers.CanonicalStudyTitle** | lookup | `LOOKUP(CanonicalStudyId, Studies[StudyId], Studies[Title])` |
| **Researchers.CanonicalStudyDistortionType** | lookup | `LOOKUP(CanonicalStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType])` |
| **Researchers.CanonicalStudyPolicyImplication** | lookup | `LOOKUP(CanonicalStudyId, TreatmentRankings[Study], TreatmentRankings[CorrectedPolicyImplication])` |
| **Researchers.IllustratesConclusionTitle** | lookup | `LOOKUP(IllustratesConclusion, Conclusions[ConclusionId], Conclusions[Title])` |
| **Researchers.TraditionKeyClaimSummary** | lookup | `LOOKUP(TraditionId, ResearchTraditions[TraditionId], ResearchTraditions[KeyClaim])` |
| **SyntheticPhase.Name** | formula | `PhaseId` |
| **SyntheticPhase.PhaseS1Total** | formula | `Round(200 * ParamStratumFraction)` |
| **SyntheticPhase.PhaseNA1** | formula | `Round(PhaseS1Total * 0.5 + ParamAllocationBias / 2)` |
| **SyntheticPhase.PhaseNB1** | formula | `PhaseS1Total - PhaseNA1` |
| **SyntheticPhase.PhaseNA2** | formula | `100 - PhaseNA1` |
| **SyntheticPhase.PhaseNB2** | formula | `100 - PhaseNB1` |
| **SyntheticPhase.PhaseRateA1** | formula | `0.45 + ParamStratumGap1 / 2` |
| **SyntheticPhase.PhaseRateB1** | formula | `0.45 - ParamStratumGap1 / 2` |
| **SyntheticPhase.PhaseRateA2** | formula | `0.75 + ParamStratumGap2 / 2` |
| **SyntheticPhase.PhaseRateB2** | formula | `0.75 - ParamStratumGap2 / 2` |
| **SyntheticPhase.PhasePooledRateA** | formula | `PhaseNA1 * PhaseRateA1 + PhaseNA2 * PhaseRateA2 / 100` |
| **SyntheticPhase.PhasePooledRateB** | formula | `PhaseNB1 * PhaseRateB1 + PhaseNB2 * PhaseRateB2 / 100` |
| **SyntheticPhase.PhaseSignedPooledGap** | formula | `PhasePooledRateA - PhasePooledRateB` |
| **SyntheticPhase.PhaseCorrectedGap** | formula | `ParamStratumFraction * ParamStratumGap1 + 1 - ParamStratumFraction * ParamStratumGap2` |
| **SyntheticPhase.PhaseStrataWonByLoser** | formula | `If(PhaseSignedPooledGap > 0, If(ParamStratumGap1 < 0, 1, 0) + If(ParamStratumGap2 < 0, 1, 0), If(ParamStratumGap1 > 0, 1, 0) + If(ParamStratumGap2 > 0, 1, 0))` |
| **SyntheticPhase.PhaseReversalIntensity** | formula | `PhaseStrataWonByLoser / 2` |
| **SyntheticPhase.PhaseIsSignFlip** | formula | `If(PhaseCorrectedGap > 0, PhaseSignedPooledGap < 0, PhaseSignedPooledGap > 0)` |
| **SyntheticPhase.PhaseAllocationDistortion** | formula | `Abs(PhaseCorrectedGap - PhaseSignedPooledGap)` |
| **SyntheticPhase.PhaseDistortionType** | formula | `If(And(PhaseIsSignFlip, PhaseReversalIntensity = 1), "A", If(And(PhaseIsSignFlip, PhaseReversalIntensity < 1), "B", If(And(Not(PhaseIsSignFlip), PhaseAllocationDistortion > 0.01, Abs(PhaseSignedPooledGap) > Abs(PhaseCorrectedGap) + 0.001), "C+", If(And(Not(PhaseIsSignFlip), PhaseAllocationDistortion > 0.01, Abs(PhaseSignedPooledGap) < Abs(PhaseCorrectedGap) - 0.001), "C-", "D"))))` |
| **PhaseDiagramSummary.Name** | formula | `PhaseDiagramId` |
| **PhaseDiagramSummary.PhasePointCount** | formula | `PhaseTypeACount + PhaseTypeBCount + PhaseTypeCPlusCount + PhaseTypeCMinusCount + PhaseTypeDCount` |
| **PhaseDiagramSummary.AllFiveTypesPresent** | formula | `And(PhaseTypeACount > 0, PhaseTypeBCount > 0, PhaseTypeCPlusCount > 0, PhaseTypeCMinusCount > 0, PhaseTypeDCount > 0)` |
| **PhaseDiagramSummary.PhaseTaxonomyWitness** | formula | `Concat("A:", PhaseTypeACount, " B:", PhaseTypeBCount, " C+:", PhaseTypeCPlusCount, " C-:", PhaseTypeCMinusCount, " D:", PhaseTypeDCount)` |
| **PhaseDiagramSummary.PhaseWitnessNote** | formula | `If(AllFiveTypesPresent, "PASS: all five distortion types populated in parameter space", "FAIL: missing distortion type in grid")` |
| **IngestionProtocol.Name** | formula | `ProtocolId` |
| **IngestionSummary.Name** | formula | `IngestionSummaryId` |
| **IngestionSummary.ProtocolItemCount** | rollup | `Count(IngestionProtocol)` |
| **IngestionSummary.CorpusCellCount** | rollup | `Count(CaseCells)` |
| **IngestionSummary.ValidCellCount** | rollup | `Count(CaseCells via IsValidIngestionCell)` |
| **IngestionSummary.AllCellsValid** | formula | `ValidCellCount = CorpusCellCount` |
| **IngestionSummary.StudyCount** | rollup | `Count(Studies via IsControlStudy)` |
| **IngestionSummary.StructuralCompliantCount** | rollup | `Count(Studies via IngestionCellParity)` |
| **IngestionSummary.AllStudiesStructural** | formula | `StructuralCompliantCount = StudyCount` |
| **IngestionSummary.RealStudyCount** | rollup | `Count(Studies via IsSynthetic)` |
| **IngestionSummary.RealFullyCompliantCount** | rollup | `Count(Studies via IngestionCompliance)` |
| **IngestionSummary.AllRealStudiesCompliant** | formula | `RealFullyCompliantCount = RealStudyCount` |
| **IngestionSummary.IngestionContractPasses** | formula | `And(AllCellsValid, AllStudiesStructural, AllRealStudiesCompliant)` |
| **IngestionSummary.IngestionWitnessNote** | formula | `If(IngestionContractPasses, Concat("PASS: ", ProtocolItemCount, " contract items; ", CorpusCellCount, " cells valid; ", RealFullyCompliantCount, "/", RealStudyCount, " real studies fully compliant"), "FAIL: ingestion contract violated")` |
| **CandidateStudyCatalog.Name** | formula | `CandidateId` |
| **CandidateStudyCatalog.IsReadyToEncode** | formula | `And(IngestionStatus = "candidate", ProposedStudyId <> "", Citation <> "", StratumVariableName <> "")` |
| **CandidateStudyCatalog.IsImported** | formula | `IngestionStatus = "imported"` |
| **CandidateStudyCatalog.ObservedDistortionType** | lookup | `LOOKUP(LinkedStudyId, TreatmentRankings[Study], TreatmentRankings[DistortionType])` |
| **CandidateStudyCatalog.TypePredictionMatch** | formula | `If(IsImported, ObservedDistortionType = ExpectedDistortionType, "")` |
| **CandidateStudyCatalog.ExpectedSignFlip** | formula | `Or(ExpectedDistortionType = "A", ExpectedDistortionType = "B")` |
| **CandidateStudyCatalog.ObservedSignFlipType** | formula | `If(IsImported, Or(ObservedDistortionType = "A", ObservedDistortionType = "B"), "")` |
| **CandidateStudyCatalog.SignFlipPredictionMatch** | formula | `If(And(IsImported, ExpectedSignFlip), ObservedSignFlipType, "")` |
| **CandidateStudyCatalog.IsDataReady** | formula | `Or(DataAcquisitionStatus = "downloaded", DataAcquisitionStatus = "manual_only")` |
| **CorpusCatalogSummary.Name** | formula | `CatalogSummaryId` |
| **CorpusCatalogSummary.TotalCatalogEntries** | rollup | `Count(CandidateStudyCatalog)` |
| **CorpusCatalogSummary.ImportedCount** | rollup | `Count(CandidateStudyCatalog via IngestionStatus)` |
| **CorpusCatalogSummary.CandidateCount** | rollup | `Count(CandidateStudyCatalog via IngestionStatus)` |
| **CorpusCatalogSummary.BlockedCount** | rollup | `Count(CandidateStudyCatalog via IngestionStatus)` |
| **CorpusCatalogSummary.ReadyToEncodeCount** | rollup | `Count(CandidateStudyCatalog via IsReadyToEncode)` |
| **CorpusCatalogSummary.HighPriorityCount** | rollup | `Count(CandidateStudyCatalog via IngestionStatus) + Count(CandidateStudyCatalog via IngestionStatus)` |
| **CorpusCatalogSummary.ImportSessionReady** | formula | `And(CandidateCount >= 20, ReadyToEncodeCount >= 15)` |
| **CorpusCatalogSummary.TypePredictionMatchCount** | rollup | `Count(CandidateStudyCatalog via TypePredictionMatch)` |
| **CorpusCatalogSummary.TypePredictionMismatchCount** | rollup | `Count(CandidateStudyCatalog via IsImported)` |
| **CorpusCatalogSummary.SignFlipPredictionEligibleCount** | rollup | `Count(CandidateStudyCatalog via IsImported)` |
| **CorpusCatalogSummary.SignFlipPredictionMatchCount** | rollup | `Count(CandidateStudyCatalog via SignFlipPredictionMatch)` |
| **CorpusCatalogSummary.TypePredictionMatchRate** | formula | `If(ImportedCount = 0, "", TypePredictionMatchCount / ImportedCount)` |
| **CorpusCatalogSummary.SignFlipPredictionMatchRate** | formula | `If(SignFlipPredictionEligibleCount = 0, "", SignFlipPredictionMatchCount / SignFlipPredictionEligibleCount)` |
| **CorpusCatalogSummary.CatalogWitnessNote** | formula | `If(ImportSessionReady, Concat("READY: ", ReadyToEncodeCount, " encode-ready (", DataReadyCount, " data-ready) of ", CandidateCount, " candidates"), Concat("BUILDING: ", CandidateCount, " candidates — ", DataReadyCount, " data-ready, ", ReadyToEncodeCount, " encode-ready"))` |
| **CorpusCatalogSummary.CatalogPredictionWitnessNote** | formula | `Concat("exact=", TypePredictionMatchCount, "/", ImportedCount, " (", Round(TypePredictionMatchRate * 100, 1), "%); flipPred=", SignFlipPredictionMatchCount, "/", SignFlipPredictionEligibleCount, " (", Round(SignFlipPredictionMatchRate * 100, 1), "%)")` |
| **CorpusCatalogSummary.DataReadyCount** | rollup | `Count(CandidateStudyCatalog via IsDataReady)` |
| **CorpusCatalogSummary.EncodePipelineReadyCount** | rollup | `Count(CandidateStudyCatalog via IsReadyToEncode)` |
| **CorpusCatalogSummary.ExpansionCandidateCount** | rollup | `Count(CandidateStudyCatalog via ExpansionWave)` |
| **DomainExpansionTargets.Name** | formula | `DomainTargetId` |
| **DomainExpansionTargets.CurrentImportedCount** | rollup | `Count(Studies via Domain)` |
| **DomainExpansionTargets.CandidateQueuedCount** | rollup | `Count(CandidateStudyCatalog via Domain)` |
| **DomainExpansionTargets.ProjectedCount** | formula | `CurrentImportedCount + CandidateQueuedCount` |
| **DomainExpansionTargets.GapCount** | formula | `Max(0, TargetMinCount - ProjectedCount)` |
| **DomainExpansionTargets.IsUnderRepresented** | formula | `ProjectedCount < TargetMinCount` |
| **StudyImportTemplate.Name** | formula | `TemplateStepId` |
| **SweepStudyConfig.Name** | formula | `ConfigId` |
| **SubstrateConformanceFields.Name** | formula | `FieldId` |
| **DiscoveryHypotheses.Name** | formula | `HypothesisId` |
| **DiscoveryFindings.Name** | formula | `FindingId` |
| **DiscoveryFindings.HypothesisStatement** | lookup | `LOOKUP(HypothesisId, DiscoveryHypotheses[HypothesisId], DiscoveryHypotheses[Statement])` |
| **DiscoveryFindings.ObservedMetric** | formula | `IF(HypothesisId = "H-latent-d", CONCAT("fraction=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LatentTypeDFraction])), IF(HypothesisId = "H-purity", CONCAT("maxPurity=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipSignalPurityMax])), IF(HypothesisId = "H-small-effect", CONCAT("stable=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapStableD]), " latent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapLatentD])), IF(HypothesisId = "H-econ-zero", CONCAT("flips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipCount])), IF(HypothesisId = "H-domain-dist", CONCAT("epi=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyAvgDistortion]), " edu=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationAvgDistortion])), IF(HypothesisId = "H-causal-manifest", CONCAT("confFlip=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), " collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-causal-latent", CONCAT("collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]), " collLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionLatentOnlyCount]), " collN=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount])), IF(HypothesisId = "H-explained-confounder", CONCAT("ExplainedConfounderCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]), ", ConfounderSignFlipCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount])), IF(HypothesisId = "H-unexplained-nonconfounder", CONCAT("ContestedOrMediatorExplainedCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ContestedOrMediatorExplainedCount])), IF(HypothesisId = "H-catalog-exact-match", CONCAT("exactRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypePredictionMatchRate])), IF(HypothesisId = "H-catalog-flip-prediction", CONCAT("flipPredRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipPredictionMatchRate])), IF(HypothesisId = "H-domain-flip-geometry-controlled", CONCAT("econHighImbFlips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsHighImbalanceSignFlipCount]), "; epiRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyHighImbalanceSignFlipRate]), "; legal=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LegalHighImbalanceSignFlipRate]), "; sports=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsHighImbalanceSignFlipRate])), IF(HypothesisId = "H-collider-no-manifest-v2", CONCAT("collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-cplus-magnitude", CONCAT("C+=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]), " C-=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CMinusAvgDistortion]), " D=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypeDAvgDistortion])), IF(HypothesisId = "H-econ-encoding-selection", CONCAT("EconExpectedAMismatchRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsExpectedAMismatchRate])), IF(HypothesisId = "H-domain-profiles-stable", CONCAT("eduLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationLatentFraction]), " sportsLatent=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsLatentFraction]), " econFlipRate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipRate])), IF(HypothesisId = "H-corrected-gap-invariant", CONCAT("maxRange=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[MaxStudySweepCorrectedGapRange]), " fails=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CorrectedGapInvariantFailCount])), IF(HypothesisId = "H-explained-bidirectional", CONCAT("explained=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]), " confFlip=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), " falsePos=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[FalsePositiveExplainedCount]), " unexplained=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount])), IF(HypothesisId = "H-collider-no-manifest-theorem", CONCAT("collN=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount]), " collManifest=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount])), IF(HypothesisId = "H-theorem-portfolio", CONCAT("theoremCount=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TheoremCount])), IF(HypothesisId = "H-age-identity-flip-rate", CONCAT("rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityManifestFlipRate]), ", n=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityStudyCount])), IF(HypothesisId = "H-identity-map-coverage", CONCAT("coverage=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[IdentityMapCoverageRate])), IF(HypothesisId = "H-severity-medicine-manifest", CONCAT("medicine_flip_rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityMedicineManifestFlipRate])), IF(HypothesisId = "H-severity-epi-latent-only", CONCAT("epi_manifest_count=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityEpiManifestFlipCount])), IF(HypothesisId = "H-mechanism-other-drain", CONCAT("other_count=", LOOKUP("cluster-id-mechanism-other", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])), IF(HypothesisId = "H-selection-frailty-zero-manifest", CONCAT("manifest=", LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]), ", n=", LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount])), IF(HypothesisId = "H-collider-identity-low-manifest", CONCAT("rate=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderIdentityManifestFlipRate])), IF(HypothesisId = "H-geographic-stable-type-d", CONCAT("type_d_frac=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicTypeDFraction])), IF(HypothesisId = "H-unexplained-flips-only-nonconfounders", CONCAT("unexplained_confounder_flips=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount])), IF(HypothesisId = "H-confounder-drift-type-d", CONCAT("severity=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]), " geography=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]), " situational=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]), " age=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeDriftDirection]), " institutional=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[InstitutionalDriftDirection]), " socioeconomic=", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SocioeconomicDriftDirection])), "")))))))))))))))))))))))))))))` |
| **DiscoveryFindings.IsConfirmed** | formula | `IF(HypothesisId = "H-latent-d", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[LatentTypeDFraction]) > 0.5, IF(HypothesisId = "H-purity", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipSignalPurityMax]) < 0.5, IF(HypothesisId = "H-small-effect", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapStableD]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AvgPooledGapLatentD]), IF(HypothesisId = "H-econ-zero", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipCount]) = 0, IF(HypothesisId = "H-domain-dist", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationAvgDistortion]), IF(HypothesisId = "H-causal-manifest", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]) >= 10), IF(HypothesisId = "H-causal-latent", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionLatentOnlyCount]) >= 5), IF(HypothesisId = "H-explained-confounder", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) = LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) >= 10), IF(HypothesisId = "H-unexplained-nonconfounder", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ContestedOrMediatorExplainedCount]) = 0, IF(HypothesisId = "H-catalog-exact-match", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypePredictionMatchRate]) < 0.5, IF(HypothesisId = "H-catalog-flip-prediction", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SignFlipPredictionMatchRate]) < 0.5, IF(HypothesisId = "H-domain-flip-geometry-controlled", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsHighImbalanceSignFlipCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EpidemiologyHighImbalanceSignFlipRate]) > 0.15), IF(HypothesisId = "H-collider-no-manifest-v2", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, IF(HypothesisId = "H-cplus-magnitude", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CMinusAvgDistortion]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CPlusAvgDistortion]) > LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TypeDAvgDistortion])), IF(HypothesisId = "H-econ-encoding-selection", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsExpectedAMismatchRate]) > 0.5, IF(HypothesisId = "H-domain-profiles-stable", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EducationLatentFraction]) > 0.5, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SportsLatentFraction]) > 0.5, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[EconomicsSignFlipRate]) < 0.05), IF(HypothesisId = "H-corrected-gap-invariant", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[MaxStudySweepCorrectedGapRange]) < 0.0001, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[CorrectedGapInvariantFailCount]) = 0), IF(HypothesisId = "H-explained-bidirectional", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ExplainedConfounderCount]) = LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ConfounderSignFlipCount]), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[FalsePositiveExplainedCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount]) = 0), IF(HypothesisId = "H-collider-no-manifest-theorem", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionManifestCount]) = 0, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderSelectionCount]) >= 10), IF(HypothesisId = "H-theorem-portfolio", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[TheoremCount]) >= 4, IF(HypothesisId = "H-age-identity-flip-rate", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityManifestFlipRate]) >= 0.40, LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeIdentityStudyCount]) >= 10), IF(HypothesisId = "H-identity-map-coverage", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[IdentityMapCoverageRate]) >= 0.95, IF(HypothesisId = "H-severity-medicine-manifest", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityMedicineManifestFlipRate]) >= 0.45, IF(HypothesisId = "H-severity-epi-latent-only", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityEpiManifestFlipCount]) = 0, IF(HypothesisId = "H-mechanism-other-drain", LOOKUP("cluster-id-mechanism-other", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) <= 5, IF(HypothesisId = "H-selection-frailty-zero-manifest", AND(LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[ManifestFlipCount]) = 0, LOOKUP("cluster-id-selection-frailty", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 3), IF(HypothesisId = "H-collider-identity-low-manifest", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[ColliderIdentityManifestFlipRate]) <= 0.15, LOOKUP("cluster-id-collider-proxy", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 5), IF(HypothesisId = "H-geographic-stable-type-d", AND(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicTypeDFraction]) >= 0.25, LOOKUP("cluster-id-geographic-composition", IdentityClusterSummaries[IdentityClusterId], IdentityClusterSummaries[StudyCount]) >= 3), IF(HypothesisId = "H-unexplained-flips-only-nonconfounders", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[UnexplainedConfounderSignFlipCount]) = 0, IF(HypothesisId = "H-confounder-drift-type-d", AND(OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SeverityDriftDirection]) = "single-decade"), OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[GeographicDriftDirection]) = "single-decade"), OR(LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]) = "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SituationalDriftDirection]) = "single-decade"), LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[AgeDriftDirection]) <> "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[InstitutionalDriftDirection]) <> "rising", LOOKUP("simpsons-paradox-v1", ModelSummary[ModelSummaryId], ModelSummary[SocioeconomicDriftDirection]) <> "rising"), FALSE()))))))))))))))))))))))))))))))` |
| **DiscoveryFindings.Evidence** | formula | `If(IsConfirmed = True(), Concat("PASS: ", ObservedMetric), If(IsConfirmed = False(), Concat("FAIL: ", ObservedMetric), ""))` |
| **CorpusDomains.Name** | formula | `DomainId` |
| **ConfounderIdentities.Name** | formula | `ConfounderIdentityId` |
| **ConfounderIdentities.StudyCount** | rollup | `Count(StratumVariableIdentityMaps via ConfounderIdentity)` |
| **StratumVariableIdentityMaps.Name** | formula | `MapId` |
| **IdentityClusterSummaries.Name** | formula | `IdentityClusterId` |
| **IdentityClusterSummaries.DisplayName** | lookup | `LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName])` |
| **IdentityClusterSummaries.ManifestFlipRate** | formula | `If(StudyCount = 0, "", ManifestFlipCount / StudyCount)` |
| **IdentityDomainCells.Name** | formula | `CellId` |
| **IdentityDomainCells.ManifestFlipRate** | formula | `If(StudyCount = 0, "", ManifestFlipCount / StudyCount)` |
| **IdentityDomainCells.IdentityDisplayName** | lookup | `LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName])` |
| **ConfounderDistortionTimeline.Name** | formula | `CellId` |
| **ConfounderDistortionTimeline.TypeDFraction** | formula | `If(Or(StudyCount = "", StudyCount = 0), "", TypeDCount / StudyCount)` |
| **ConfounderDistortionTimeline.SignFlipFraction** | formula | `If(Or(StudyCount = "", StudyCount = 0), "", SignFlipCount / StudyCount)` |
| **ConfounderDistortionTimeline.MeanSignalPurity** | formula | `If(Or(StudyCount = "", StudyCount = 0), "", SumSignalPurity / StudyCount)` |
| **ConfounderDistortionTimeline.MeanAllocationDistortion** | formula | `If(Or(StudyCount = "", StudyCount = 0), "", SumAllocationDistortion / StudyCount)` |
| **ConfounderDistortionTimeline.IdentityDisplayName** | lookup | `LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[DisplayName])` |
| **ConfounderDistortionTimeline.MechanismClass** | lookup | `LOOKUP(ConfounderIdentity, ConfounderIdentities[ConfounderIdentityId], ConfounderIdentities[MechanismClass])` |
| **ConfounderDistortionTimeline.IdentityEarliestDecade** | rollup | `Min(ConfounderDistortionTimeline.ValidTimeDecade via ConfounderIdentity)` |
| **ConfounderDistortionTimeline.IdentityLatestDecade** | rollup | `Max(ConfounderDistortionTimeline.ValidTimeDecade via ConfounderIdentity)` |
| **ConfounderDistortionTimeline.IdentityEarliestTypeDFraction** | lookup | `LOOKUP(CONCAT(ConfounderIdentity, "-x-", IdentityEarliestDecade), ConfounderDistortionTimeline[CellId], ConfounderDistortionTimeline[TypeDFraction])` |
| **ConfounderDistortionTimeline.IdentityLatestTypeDFraction** | lookup | `LOOKUP(CONCAT(ConfounderIdentity, "-x-", IdentityLatestDecade), ConfounderDistortionTimeline[CellId], ConfounderDistortionTimeline[TypeDFraction])` |
| **ConfounderDistortionTimeline.DriftDirection** | formula | `If(IdentityEarliestDecade = IdentityLatestDecade, "single-decade", If(Or(IdentityEarliestTypeDFraction = "", IdentityLatestTypeDFraction = ""), "", If(IdentityLatestTypeDFraction > IdentityEarliestTypeDFraction + 0.05, "rising", If(IdentityLatestTypeDFraction < IdentityEarliestTypeDFraction - 0.05, "falling", "flat"))))` |
| **CorpusBalance.Name** | formula | `BalanceId` |
| **CorpusBalance.TotalStudyCount** | formula | `SimpsonStudyCount + ControlStudyCount` |
| **CorpusBalance.SimpsonStudyCount** | rollup | `Count(Studies via IsControlStudy)` |
| **CorpusBalance.ControlStudyCount** | rollup | `Count(Studies via IsControlStudy)` |
| **CorpusBalance.ControlFraction** | formula | `If(TotalStudyCount = 0, 0, ControlStudyCount / TotalStudyCount)` |

---

> **RuleSpeak®** — the declarative business-rule notation created by **Ronald G. Ross**, following the conventions of **SBVR** — is coming soon. Until then this page shows the regular documentation. [www.RonRoss.info](https://www.RonRoss.info)
