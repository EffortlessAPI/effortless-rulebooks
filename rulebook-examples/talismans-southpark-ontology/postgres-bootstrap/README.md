# Rulebook to PostgreSQL Script Generation Report

**Schema:** `public`
**Database:** `erb_talismans_southpark_ontology`
**Timestamp:** 2026-11-29 19:57:13 UTC

## Parsing Rulebook

Found **40** tables in rulebook


  - **Graphs** (22 fields, 1 records)
  - **Rules** (7 fields, 5 records)
  - **FiringKinds** (6 fields, 6 records)
  - **Things** (20 fields, 9 records)
  - **Portraits** (9 fields, 13 records)
  - **PortraitAliases** (3 fields, 32 records)
  - **Properties** (16 fields, 10 records)
  - **PropertyAxioms** (6 fields, 4 records)
  - **Statements** (63 fields, 270 records)
  - **Firings** (43 fields, 465 records)
  - **DisjointChecks** (13 fields, 42 records)
  - **Scenarios** (14 fields, 7 records)
  - **ScenarioFactChanges** (9 fields, 6 records)
  - **ScenarioRuleSettings** (5 fields, 10 records)
  - **NodeLayouts** (6 fields, 26 records)
  - **LayoutSlots** (5 fields, 8 records)
  - **PageTexts** (3 fields, 275 records)
  - **Engines** (7 fields, 3 records)
  - **RulebookTools** (8 fields, 23 records)
  - **RulebookVersions** (9 fields, 0 records)
  - **ERBTables** (8 fields, 0 records)
  - **ERBFields** (7 fields, 0 records)
  - **ERBRoles** (8 fields, 3 records)
  - **ERBUsers** (6 fields, 1 records)
  - **ERBRoleTablePermissions** (5 fields, 0 records)
  - **ERBRoleFieldPermissions** (4 fields, 0 records)
  - **ERBContextVariables** (6 fields, 3 records)
  - **ERBPackages** (5 fields, 0 records)
  - **ERBEpics** (8 fields, 2 records)
  - **ERBFeatures** (5 fields, 0 records)
  - **ERBEffortClasses** (4 fields, 3 records)
  - **ERBDeliveryDisciplines** (6 fields, 2 records)
  - **ERBBuildPhases** (11 fields, 1 records)
  - **ERBUserStories** (22 fields, 12 records)
  - **ERBAcceptanceCriteria** (8 fields, 32 records)
  - **ERBProposalSections** (7 fields, 2 records)
  - **ERBStatusSnapshots** (10 fields, 0 records)
  - **ERBStoryDependencies** (4 fields, 0 records)
  - **ERBProposalLines** (16 fields, 0 records)
  - **ERBDiscountTiers** (5 fields, 0 records)

Generated **40** table definitions with **235** raw fields (mode=check-add)
Generated **256** calculation functions
Generated **40** views
Enabled RLS on **40** tables
Generated insert statements for **1276** records
Generated **40** table definitions with **235** raw fields (mode=check-add)
Generated **256** calculation functions
Generated **40** views
## Self-referencing lookups

  - **firings** cached on request (memo_fields): calc_firings_rule_enabled
  - **statements** cached on request (memo_fields): calc_statements_is_in_effect, calc_statements_count_of_inverse_firings, calc_statements_count_of_symmetric_firings, calc_statements_count_of_chain_firings, calc_statements_count_of_type_firings
  - **things** cached on request (memo_fields): calc_things_count_as_place, calc_things_count_of_children, calc_things_count_of_grandchildren, calc_things_count_as_subject, calc_things_count_as_object
  - **graphs** cached on request (memo_fields): calc_graphs_count_of_stated_facts, calc_graphs_count_of_conclusions, calc_graphs_count_of_violations, calc_graphs_count_of_facts_to_add, calc_graphs_next_fact_sort_order, calc_graphs_max_activation_seq, calc_graphs_max_listed_sort_order, calc_graphs_max_sort_order

## Script Generation Complete

Generated files:
- `00-bootstrap.sql` - Bootstrap (overwrite Never); includes commented-out drop-all script
- `01-drop-and-create-tables.sql` - Drop and recreate tables with raw fields and FK indexes
- `02-create-functions.sql` - Create calculation functions
- `03-create-views.sql` - Create views with calculated fields
- `04-create-policies.sql` - Create RLS policies
- `05-insert-data.sql` - Insert data from rulebook
- `06-refresh-memos.sql` - Fill the memo tables of self-referencing lookups in row-dependency order
- `99-fk-constraints.sql` - FK constraints (skipped unless EFFORTLESS_ENFORCE_FKS=true)
- `reset-rulebook-db.sh` - DESTRUCTIVE localhost reset: rebuild the dev DB from the rulebook
- `init-db.sh` - Legacy compatibility entry point that delegates to reset-rulebook-db.sh
- `update-effortless-schema.sql` - Rebuild the derived layer (views / calc_* / RLS). Safe in production.

## Where things are defined

The rulebook is the source of truth. Everything above is derived from it.
Tables and columns are **migrated** (additive, forever). Views, `calc_*`
functions and RLS policies are **derived** — they hold no data, so they are
dropped and recreated from the rulebook rather than migrated. Never
hand-write a migration that recreates a view or a calc function.


