-- ============================================================================
-- 99-fk-constraints.sql — FK CONSTRAINTS (off by default)
-- ============================================================================
-- Demos must never fail on FK violations, so init-db.sh SKIPS this file
-- unless EFFORTLESS_ENFORCE_FKS=true is set in the environment.
--
--   EFFORTLESS_ENFORCE_FKS=true bash init-db.sh    # apply constraints
--   bash init-db.sh                                # leave them documented but unenforced
--
-- The rulebook always documents the FK relationships, and 01-drop-and-create-tables.sql
-- always installs the supporting indexes inline. This file just declares the actual
-- enforcement. Idempotent: every constraint is dropped if present, then added.
-- ============================================================================

-- FiringKinds
ALTER TABLE firing_kinds DROP CONSTRAINT IF EXISTS fk_firing_kinds_rule;
ALTER TABLE firing_kinds ADD CONSTRAINT fk_firing_kinds_rule
  FOREIGN KEY (rule) REFERENCES rules (rule_id);

-- Things
ALTER TABLE things DROP CONSTRAINT IF EXISTS fk_things_portrait;
ALTER TABLE things ADD CONSTRAINT fk_things_portrait
  FOREIGN KEY (portrait) REFERENCES portraits (portrait_id);

-- PortraitAliases
ALTER TABLE portrait_aliases DROP CONSTRAINT IF EXISTS fk_portrait_aliases_portrait;
ALTER TABLE portrait_aliases ADD CONSTRAINT fk_portrait_aliases_portrait
  FOREIGN KEY (portrait) REFERENCES portraits (portrait_id);

-- Properties
ALTER TABLE properties DROP CONSTRAINT IF EXISTS fk_properties_domain_class;
ALTER TABLE properties ADD CONSTRAINT fk_properties_domain_class
  FOREIGN KEY (domain_class) REFERENCES things (thing_id);
ALTER TABLE properties DROP CONSTRAINT IF EXISTS fk_properties_range_class;
ALTER TABLE properties ADD CONSTRAINT fk_properties_range_class
  FOREIGN KEY (range_class) REFERENCES things (thing_id);

-- PropertyAxioms
ALTER TABLE property_axioms DROP CONSTRAINT IF EXISTS fk_property_axioms_kind;
ALTER TABLE property_axioms ADD CONSTRAINT fk_property_axioms_kind
  FOREIGN KEY (kind) REFERENCES firing_kinds (firing_kind_id);
ALTER TABLE property_axioms DROP CONSTRAINT IF EXISTS fk_property_axioms_property;
ALTER TABLE property_axioms ADD CONSTRAINT fk_property_axioms_property
  FOREIGN KEY (property) REFERENCES properties (property_id);
ALTER TABLE property_axioms DROP CONSTRAINT IF EXISTS fk_property_axioms_first;
ALTER TABLE property_axioms ADD CONSTRAINT fk_property_axioms_first
  FOREIGN KEY (first) REFERENCES properties (property_id);
ALTER TABLE property_axioms DROP CONSTRAINT IF EXISTS fk_property_axioms_second;
ALTER TABLE property_axioms ADD CONSTRAINT fk_property_axioms_second
  FOREIGN KEY (second) REFERENCES properties (property_id);

-- Statements
ALTER TABLE statements DROP CONSTRAINT IF EXISTS fk_statements_graph;
ALTER TABLE statements ADD CONSTRAINT fk_statements_graph
  FOREIGN KEY (graph) REFERENCES graphs (graph_id);
ALTER TABLE statements DROP CONSTRAINT IF EXISTS fk_statements_subject;
ALTER TABLE statements ADD CONSTRAINT fk_statements_subject
  FOREIGN KEY (subject) REFERENCES things (thing_id);
ALTER TABLE statements DROP CONSTRAINT IF EXISTS fk_statements_property;
ALTER TABLE statements ADD CONSTRAINT fk_statements_property
  FOREIGN KEY (property) REFERENCES properties (property_id);
ALTER TABLE statements DROP CONSTRAINT IF EXISTS fk_statements_object_thing;
ALTER TABLE statements ADD CONSTRAINT fk_statements_object_thing
  FOREIGN KEY (object_thing) REFERENCES things (thing_id);

-- Firings
ALTER TABLE firings DROP CONSTRAINT IF EXISTS fk_firings_kind;
ALTER TABLE firings ADD CONSTRAINT fk_firings_kind
  FOREIGN KEY (kind) REFERENCES firing_kinds (firing_kind_id);
ALTER TABLE firings DROP CONSTRAINT IF EXISTS fk_firings_rule;
ALTER TABLE firings ADD CONSTRAINT fk_firings_rule
  FOREIGN KEY (rule) REFERENCES rules (rule_id);
ALTER TABLE firings DROP CONSTRAINT IF EXISTS fk_firings_target;
ALTER TABLE firings ADD CONSTRAINT fk_firings_target
  FOREIGN KEY (target) REFERENCES statements (statement_id);
ALTER TABLE firings DROP CONSTRAINT IF EXISTS fk_firings_first;
ALTER TABLE firings ADD CONSTRAINT fk_firings_first
  FOREIGN KEY (first) REFERENCES statements (statement_id);
ALTER TABLE firings DROP CONSTRAINT IF EXISTS fk_firings_second;
ALTER TABLE firings ADD CONSTRAINT fk_firings_second
  FOREIGN KEY (second) REFERENCES statements (statement_id);

-- DisjointChecks
ALTER TABLE disjoint_checks DROP CONSTRAINT IF EXISTS fk_disjoint_checks_graph;
ALTER TABLE disjoint_checks ADD CONSTRAINT fk_disjoint_checks_graph
  FOREIGN KEY (graph) REFERENCES graphs (graph_id);
ALTER TABLE disjoint_checks DROP CONSTRAINT IF EXISTS fk_disjoint_checks_rule;
ALTER TABLE disjoint_checks ADD CONSTRAINT fk_disjoint_checks_rule
  FOREIGN KEY (rule) REFERENCES rules (rule_id);
ALTER TABLE disjoint_checks DROP CONSTRAINT IF EXISTS fk_disjoint_checks_first;
ALTER TABLE disjoint_checks ADD CONSTRAINT fk_disjoint_checks_first
  FOREIGN KEY (first) REFERENCES statements (statement_id);
ALTER TABLE disjoint_checks DROP CONSTRAINT IF EXISTS fk_disjoint_checks_second;
ALTER TABLE disjoint_checks ADD CONSTRAINT fk_disjoint_checks_second
  FOREIGN KEY (second) REFERENCES statements (statement_id);

-- VocabularyLinks
ALTER TABLE vocabulary_links DROP CONSTRAINT IF EXISTS fk_vocabulary_links_thing;
ALTER TABLE vocabulary_links ADD CONSTRAINT fk_vocabulary_links_thing
  FOREIGN KEY (thing) REFERENCES things (thing_id);
ALTER TABLE vocabulary_links DROP CONSTRAINT IF EXISTS fk_vocabulary_links_property;
ALTER TABLE vocabulary_links ADD CONSTRAINT fk_vocabulary_links_property
  FOREIGN KEY (property) REFERENCES properties (property_id);
ALTER TABLE vocabulary_links DROP CONSTRAINT IF EXISTS fk_vocabulary_links_vocabulary;
ALTER TABLE vocabulary_links ADD CONSTRAINT fk_vocabulary_links_vocabulary
  FOREIGN KEY (vocabulary) REFERENCES vocabularies (vocabulary_id);

-- CompetencyQuestions
ALTER TABLE competency_questions DROP CONSTRAINT IF EXISTS fk_competency_questions_subject;
ALTER TABLE competency_questions ADD CONSTRAINT fk_competency_questions_subject
  FOREIGN KEY (subject) REFERENCES things (thing_id);
ALTER TABLE competency_questions DROP CONSTRAINT IF EXISTS fk_competency_questions_property;
ALTER TABLE competency_questions ADD CONSTRAINT fk_competency_questions_property
  FOREIGN KEY (property) REFERENCES properties (property_id);
ALTER TABLE competency_questions DROP CONSTRAINT IF EXISTS fk_competency_questions_object;
ALTER TABLE competency_questions ADD CONSTRAINT fk_competency_questions_object
  FOREIGN KEY (object) REFERENCES things (thing_id);

-- Scenarios
ALTER TABLE scenarios DROP CONSTRAINT IF EXISTS fk_scenarios_graph;
ALTER TABLE scenarios ADD CONSTRAINT fk_scenarios_graph
  FOREIGN KEY (graph) REFERENCES graphs (graph_id);

-- ScenarioFactChanges
ALTER TABLE scenario_fact_changes DROP CONSTRAINT IF EXISTS fk_scenario_fact_changes_scenario;
ALTER TABLE scenario_fact_changes ADD CONSTRAINT fk_scenario_fact_changes_scenario
  FOREIGN KEY (scenario) REFERENCES scenarios (scenario_id);
ALTER TABLE scenario_fact_changes DROP CONSTRAINT IF EXISTS fk_scenario_fact_changes_subject;
ALTER TABLE scenario_fact_changes ADD CONSTRAINT fk_scenario_fact_changes_subject
  FOREIGN KEY (subject) REFERENCES things (thing_id);
ALTER TABLE scenario_fact_changes DROP CONSTRAINT IF EXISTS fk_scenario_fact_changes_property;
ALTER TABLE scenario_fact_changes ADD CONSTRAINT fk_scenario_fact_changes_property
  FOREIGN KEY (property) REFERENCES properties (property_id);

-- ScenarioRuleSettings
ALTER TABLE scenario_rule_settings DROP CONSTRAINT IF EXISTS fk_scenario_rule_settings_scenario;
ALTER TABLE scenario_rule_settings ADD CONSTRAINT fk_scenario_rule_settings_scenario
  FOREIGN KEY (scenario) REFERENCES scenarios (scenario_id);
ALTER TABLE scenario_rule_settings DROP CONSTRAINT IF EXISTS fk_scenario_rule_settings_rule;
ALTER TABLE scenario_rule_settings ADD CONSTRAINT fk_scenario_rule_settings_rule
  FOREIGN KEY (rule) REFERENCES rules (rule_id);

-- ScenarioPicks
ALTER TABLE scenario_picks DROP CONSTRAINT IF EXISTS fk_scenario_picks_scenario;
ALTER TABLE scenario_picks ADD CONSTRAINT fk_scenario_picks_scenario
  FOREIGN KEY (scenario) REFERENCES scenarios (scenario_id);

-- ScenarioDepartures
ALTER TABLE scenario_departures DROP CONSTRAINT IF EXISTS fk_scenario_departures_scenario;
ALTER TABLE scenario_departures ADD CONSTRAINT fk_scenario_departures_scenario
  FOREIGN KEY (scenario) REFERENCES scenarios (scenario_id);

-- RulebookVersions
ALTER TABLE rulebook_versions DROP CONSTRAINT IF EXISTS fk_rulebook_versions_engine;
ALTER TABLE rulebook_versions ADD CONSTRAINT fk_rulebook_versions_engine
  FOREIGN KEY (engine) REFERENCES engines (engine_id);
ALTER TABLE rulebook_versions DROP CONSTRAINT IF EXISTS fk_rulebook_versions_town;
ALTER TABLE rulebook_versions ADD CONSTRAINT fk_rulebook_versions_town
  FOREIGN KEY (town) REFERENCES towns (town_id);

-- ERBTables
ALTER TABLE erb_tables DROP CONSTRAINT IF EXISTS fk_erb_tables_tenant_parent_table;
ALTER TABLE erb_tables ADD CONSTRAINT fk_erb_tables_tenant_parent_table
  FOREIGN KEY (tenant_parent_table) REFERENCES erb_tables (erb_table_id);

-- ERBFields
ALTER TABLE erb_fields DROP CONSTRAINT IF EXISTS fk_erb_fields_erb_table;
ALTER TABLE erb_fields ADD CONSTRAINT fk_erb_fields_erb_table
  FOREIGN KEY (erb_table) REFERENCES erb_tables (erb_table_id);

-- ERBUsers
ALTER TABLE erb_users DROP CONSTRAINT IF EXISTS fk_erb_users_erb_role;
ALTER TABLE erb_users ADD CONSTRAINT fk_erb_users_erb_role
  FOREIGN KEY (erb_role) REFERENCES erb_roles (erb_role_id);

-- ERBRoleTablePermissions
ALTER TABLE erb_role_table_permissions DROP CONSTRAINT IF EXISTS fk_erb_role_table_permissions_erb_role;
ALTER TABLE erb_role_table_permissions ADD CONSTRAINT fk_erb_role_table_permissions_erb_role
  FOREIGN KEY (erb_role) REFERENCES erb_roles (erb_role_id);
ALTER TABLE erb_role_table_permissions DROP CONSTRAINT IF EXISTS fk_erb_role_table_permissions_erb_table;
ALTER TABLE erb_role_table_permissions ADD CONSTRAINT fk_erb_role_table_permissions_erb_table
  FOREIGN KEY (erb_table) REFERENCES erb_tables (erb_table_id);

-- ERBRoleFieldPermissions
ALTER TABLE erb_role_field_permissions DROP CONSTRAINT IF EXISTS fk_erb_role_field_permissions_erb_role;
ALTER TABLE erb_role_field_permissions ADD CONSTRAINT fk_erb_role_field_permissions_erb_role
  FOREIGN KEY (erb_role) REFERENCES erb_roles (erb_role_id);
ALTER TABLE erb_role_field_permissions DROP CONSTRAINT IF EXISTS fk_erb_role_field_permissions_erb_field;
ALTER TABLE erb_role_field_permissions ADD CONSTRAINT fk_erb_role_field_permissions_erb_field
  FOREIGN KEY (erb_field) REFERENCES erb_fields (erb_field_id);

-- ERBPackages
ALTER TABLE erb_packages DROP CONSTRAINT IF EXISTS fk_erb_packages_primary_phase;
ALTER TABLE erb_packages ADD CONSTRAINT fk_erb_packages_primary_phase
  FOREIGN KEY (primary_phase) REFERENCES erb_build_phases (erb_build_phase_id);

-- ERBEpics
ALTER TABLE erb_epics DROP CONSTRAINT IF EXISTS fk_erb_epics_erb_package;
ALTER TABLE erb_epics ADD CONSTRAINT fk_erb_epics_erb_package
  FOREIGN KEY (erb_package) REFERENCES erb_packages (erb_package_id);

-- ERBFeatures
ALTER TABLE erb_features DROP CONSTRAINT IF EXISTS fk_erb_features_erb_epic;
ALTER TABLE erb_features ADD CONSTRAINT fk_erb_features_erb_epic
  FOREIGN KEY (erb_epic) REFERENCES erb_epics (erb_epic_id);
ALTER TABLE erb_features DROP CONSTRAINT IF EXISTS fk_erb_features_erb_package;
ALTER TABLE erb_features ADD CONSTRAINT fk_erb_features_erb_package
  FOREIGN KEY (erb_package) REFERENCES erb_packages (erb_package_id);

-- ERBUserStories
ALTER TABLE erb_user_stories DROP CONSTRAINT IF EXISTS fk_erb_user_stories_erb_build_phase;
ALTER TABLE erb_user_stories ADD CONSTRAINT fk_erb_user_stories_erb_build_phase
  FOREIGN KEY (erb_build_phase) REFERENCES erb_build_phases (erb_build_phase_id);
ALTER TABLE erb_user_stories DROP CONSTRAINT IF EXISTS fk_erb_user_stories_erb_epic;
ALTER TABLE erb_user_stories ADD CONSTRAINT fk_erb_user_stories_erb_epic
  FOREIGN KEY (erb_epic) REFERENCES erb_epics (erb_epic_id);
ALTER TABLE erb_user_stories DROP CONSTRAINT IF EXISTS fk_erb_user_stories_erb_feature;
ALTER TABLE erb_user_stories ADD CONSTRAINT fk_erb_user_stories_erb_feature
  FOREIGN KEY (erb_feature) REFERENCES erb_features (erb_feature_id);
ALTER TABLE erb_user_stories DROP CONSTRAINT IF EXISTS fk_erb_user_stories_erb_effort_class;
ALTER TABLE erb_user_stories ADD CONSTRAINT fk_erb_user_stories_erb_effort_class
  FOREIGN KEY (erb_effort_class) REFERENCES erb_effort_classes (erb_effort_class_id);
ALTER TABLE erb_user_stories DROP CONSTRAINT IF EXISTS fk_erb_user_stories_depends_on_story;
ALTER TABLE erb_user_stories ADD CONSTRAINT fk_erb_user_stories_depends_on_story
  FOREIGN KEY (depends_on_story) REFERENCES erb_user_stories (erb_user_story_id);

-- ERBAcceptanceCriteria
ALTER TABLE erb_acceptance_criteria DROP CONSTRAINT IF EXISTS fk_erb_acceptance_criteria_erb_user_story;
ALTER TABLE erb_acceptance_criteria ADD CONSTRAINT fk_erb_acceptance_criteria_erb_user_story
  FOREIGN KEY (erb_user_story) REFERENCES erb_user_stories (erb_user_story_id);
ALTER TABLE erb_acceptance_criteria DROP CONSTRAINT IF EXISTS fk_erb_acceptance_criteria_depends_on_criterion;
ALTER TABLE erb_acceptance_criteria ADD CONSTRAINT fk_erb_acceptance_criteria_depends_on_criterion
  FOREIGN KEY (depends_on_criterion) REFERENCES erb_acceptance_criteria (erb_acceptance_criterion_id);

-- ERBStatusSnapshots
ALTER TABLE erb_status_snapshots DROP CONSTRAINT IF EXISTS fk_erb_status_snapshots_erb_build_phase;
ALTER TABLE erb_status_snapshots ADD CONSTRAINT fk_erb_status_snapshots_erb_build_phase
  FOREIGN KEY (erb_build_phase) REFERENCES erb_build_phases (erb_build_phase_id);

-- ERBStoryDependencies
ALTER TABLE erb_story_dependencies DROP CONSTRAINT IF EXISTS fk_erb_story_dependencies_erb_user_story;
ALTER TABLE erb_story_dependencies ADD CONSTRAINT fk_erb_story_dependencies_erb_user_story
  FOREIGN KEY (erb_user_story) REFERENCES erb_user_stories (erb_user_story_id);
ALTER TABLE erb_story_dependencies DROP CONSTRAINT IF EXISTS fk_erb_story_dependencies_depends_on_story;
ALTER TABLE erb_story_dependencies ADD CONSTRAINT fk_erb_story_dependencies_depends_on_story
  FOREIGN KEY (depends_on_story) REFERENCES erb_user_stories (erb_user_story_id);

-- AppUsers
ALTER TABLE app_users DROP CONSTRAINT IF EXISTS fk_app_users_app_role;
ALTER TABLE app_users ADD CONSTRAINT fk_app_users_app_role
  FOREIGN KEY (app_role) REFERENCES app_roles (app_role_id);

-- Towns
ALTER TABLE towns DROP CONSTRAINT IF EXISTS fk_towns_app_user;
ALTER TABLE towns ADD CONSTRAINT fk_towns_app_user
  FOREIGN KEY (app_user) REFERENCES app_users (app_user_id);

-- 61 FK constraint(s) declared (off unless EFFORTLESS_ENFORCE_FKS=true).
