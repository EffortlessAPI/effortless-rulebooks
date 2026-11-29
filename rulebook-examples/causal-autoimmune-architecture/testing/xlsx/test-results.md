# Test Results: xlsx

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 4731 |
| Passed | 4512 |
| Failed | 219 |
| Score | 95.4% |
| Duration | 7s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 3634 | 3771 | 96.4% |
| Lookup (INDEX/MATCH) | 561 | 615 | 91.2% |
| Aggregation (COUNTIFS/SUMIFS) | 317 | 345 | 91.9% |

## Results by Entity

### autoimmune_diseases

- Fields: 12/12 (100.0%)
- Computed columns: name, relative_path, count_of_disease_stages, count_of_intervention_targets

### disease_stages

- Fields: 30/30 (100.0%)
- Computed columns: name, parent_path, relative_path, autoimmune_disease_disease_label, is_presymptomatic

### tissues

- Fields: 15/15 (100.0%)
- Computed columns: name, relative_path, count_of_omics_assays

### omics_modalities

- Fields: 24/24 (100.0%)
- Computed columns: name, relative_path, count_of_omics_assays

### federated_datasets

- Fields: 12/12 (100.0%)
- Computed columns: name, relative_path, count_of_individuals

### variant_types

- Fields: 15/15 (100.0%)
- Computed columns: name, relative_path, count_of_genomic_variants

### individuals

- Fields: 344/396 (86.9%)
- Computed columns: name, slug, relative_path, federated_dataset_node_label, count_of_genomic_variants, count_of_causal_mechanisms, count_of_epistatic_interactions, rare_variant_burden_score, causal_architecture_score, is_development_window, is_aging_window, count_confirmed_causal_nodes, sum_confirmed_causal_confidence, count_cross_ancestry_confirmed_nodes, max_severity_score, count_high_severity_phenotypes, has_high_severity_phenotype, count_predicted_treatment_responses, has_predicted_treatment_response, count_serology_panels, count_pre_nephritic_signature_panels, is_in_pre_nephritic_signature_cluster, signature_strength, max_progression_state_order, latest_sledai_score, nephritis_progression_state_key, activity_tier, is_high_disease_activity, is_disease_progressing, target_pathway_code, target_pathway, current_progression_state_id, reachable_states_ahead

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| ind-a-reyes | count_pre_nephritic_signature_panels | 1 | 0 |
| ind-a-reyes | is_in_pre_nephritic_signature_cluster | True | False |
| ind-a-reyes | signature_strength | 1 | 0 |
| ind-a-reyes | max_progression_state_order | 2 | 1 |
| ind-a-reyes | latest_sledai_score | 4 | 0 |
| ind-a-reyes | nephritis_progression_state_key | SerologicActive | PresymptomaticAutoimmunity |
| ind-a-reyes | activity_tier | Mild | Quiescent |
| ind-a-reyes | current_progression_state_id | lupus-nephritis-progression--s | lupus-nephritis-progression--p |
| ind-a-reyes | reachable_states_ahead | 4 | #N/A |
| ind-b-okafor | reachable_states_ahead | 5 | #N/A |
| ind-c-chen | count_pre_nephritic_signature_panels | 1 | 0 |
| ind-c-chen | is_in_pre_nephritic_signature_cluster | True | False |
| ind-c-chen | signature_strength | 1 | 0 |
| ind-c-chen | max_progression_state_order | 2 | 1 |
| ind-c-chen | latest_sledai_score | 4 | 0 |
| ind-c-chen | nephritis_progression_state_key | SerologicActive | PresymptomaticAutoimmunity |
| ind-c-chen | activity_tier | Mild | Quiescent |
| ind-c-chen | current_progression_state_id | lupus-nephritis-progression--s | lupus-nephritis-progression--p |
| ind-c-chen | reachable_states_ahead | 4 | #N/A |
| ind-d-santos | count_pre_nephritic_signature_panels | 2 | 0 |
| ... | ... | (32 more) | ... |

### genomic_variants

- Fields: 96/96 (100.0%)
- Computed columns: name, parent_path, relative_path, variant_type_label, variant_class_is_rare, individual_ancestry_label, is_rare_variant, is_causal_candidate

### omics_assays

- Fields: 252/252 (100.0%)
- Computed columns: name, parent_path, relative_path, modality_label, tissue_label, has_batch_effect_risk, is_high_quality_assay

### evidence_items

- Fields: 252/252 (100.0%)
- Computed columns: name, parent_path, relative_path, assay_is_high_quality, z_stat, is_confound_controlled, is_qualified_evidence

### cohort_replications

- Fields: 252/252 (100.0%)
- Computed columns: name, parent_path, relative_path, replicated_at_nominal_sig, mechanism_primary_ancestry, is_different_ancestry_replication, is_cross_ancestry_concordant

### negative_control_tests

- Fields: 96/96 (100.0%)
- Computed columns: name, parent_path, relative_path, is_survived

### environmental_exposures

- Fields: 5/5 (100.0%)
- Computed columns: name, parent_path, relative_path, individual_ancestry_label, is_high_exposure

### treatments

- Fields: 96/96 (100.0%)
- Computed columns: name, parent_path, relative_path, autoimmune_disease_label, is_effective_treatment, is_mechanism_matched, is_treatment_response_predicted, treatment_response_deciding_factor

### clinical_phenotypes

- Fields: 72/72 (100.0%)
- Computed columns: name, parent_path, relative_path, disease_stage_label, is_high_severity, is_presymptomatic_phenotype

### causal_mechanisms

- Fields: 264/264 (100.0%)
- Computed columns: target_pathway_code, name, parent_path, relative_path, individual_ancestry_label, count_qualified_evidence, count_modalities_supporting, count_intervention_targets, is_experimentally_falsifiable, count_replications, count_concordant_replications, count_cross_ancestry_concordant, replication_fraction, replicates_across_cohorts, count_neg_control_tests, count_neg_control_survived, survives_negative_controls, is_spurious_derived, causal_confidence, variant_is_causal_candidate, is_causal_architecture_node, is_ancestry_transportable

### epistatic_interactions

- Fields: 4/4 (100.0%)
- Computed columns: name, parent_path, relative_path, is_high_order_epistasis

### counterfactual_trajectories

- Fields: 5/5 (100.0%)
- Computed columns: name, parent_path, relative_path, autoimmune_disease_label, is_worsening_trajectory

### individual_predictions

- Fields: 501/504 (99.4%)
- Computed columns: name, parent_path, relative_path, individual_ancestry_label, is_ancestry_holdout, individual_causal_mass, individual_confirmed_node_count, individual_cross_ancestry_node_count, individual_has_cryptic_relatedness, individual_max_severity_score, individual_has_high_severity_phenotype, individual_has_predicted_treatment_response, predicted_value, count_bins, count_well_calibrated_bins, sum_bin_abs_error, mean_bin_abs_error, well_calibrated_fraction, calibrated_uncertainty, rests_on_confirmed_mechanism, has_spurious_correlation_flag, is_falsifiability_backed, is_transportable_to_absent_ancestry, is_ancestry_transport_safe, transport_gate_status, is_high_confidence_prediction, patient_stratification_tier, predicted_severity_value, severity_tier, is_severity_actionable, severity_deciding_factor, is_treatment_response_actionable, treatment_response_deciding_factor, is_clinically_actionable, lifecycle_state_key, deciding_gate, individual_target_pathway, individual_progression_state_key, individual_is_disease_progressing, recommended_treatment_line, treatment_line_deciding_factor, progression_vs_actionability_disagree

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| pred-a | individual_progression_state_key | SerologicActive | PresymptomaticAutoimmunity |
| pred-c | individual_progression_state_key | SerologicActive | PresymptomaticAutoimmunity |
| pred-j | individual_progression_state_key | SerologicActive | PresymptomaticAutoimmunity |

### calibration_bins

- Fields: 300/300 (100.0%)
- Computed columns: name, parent_path, relative_path, bin_abs_error, is_well_calibrated_bin

### intervention_targets

- Fields: 66/66 (100.0%)
- Computed columns: name, parent_path, relative_path, causal_mechanism_label, is_gene_based_therapy, is_cell_based_therapy

### axioms

- Fields: 30/30 (100.0%)
- Computed columns: name, relative_path

### tests_for_success

- Fields: 20/20 (100.0%)
- Computed columns: name, relative_path

### features

- Fields: 72/72 (100.0%)
- Computed columns: name, relative_path, meta_line

### inference_kinds

- Fields: 14/14 (100.0%)
- Computed columns: name, relative_path

### open_questions

- Fields: 8/8 (100.0%)
- Computed columns: name, relative_path

### non_goals

- Fields: 10/10 (100.0%)
- Computed columns: name, relative_path

### glossary_terms

- Fields: 26/26 (100.0%)
- Computed columns: name, relative_path

### effortless_loops

- Fields: 64/64 (100.0%)
- Computed columns: name, relative_path, completedness, is_in_current_plan

### routing_and_navigation

- Fields: 504/504 (100.0%)
- Computed columns: name, admin_can_create, admin_can_read, admin_can_update, admin_can_delete, intake_clinician_can_create, intake_clinician_can_read, intake_clinician_can_update, intake_clinician_can_delete, diagnosing_doctor_can_create, diagnosing_doctor_can_read, diagnosing_doctor_can_update, diagnosing_doctor_can_delete, external_llm_can_create, external_llm_can_read, external_llm_can_update, external_llm_can_delete, depth, full_path, handler_base_name, relative_path

### state_machines

- Fields: 8/8 (100.0%)
- Computed columns: name, relative_path, state_count, transition_rule_count

### machine_states

- Fields: 26/39 (66.7%)
- Computed columns: name, relative_path, reachable_state_count

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| diagnosis-lifecycle--actionable | reachable_state_count | 0 | #N/A |
| diagnosis-lifecycle--calibrationchecked | reachable_state_count | 3 | #N/A |
| diagnosis-lifecycle--evidenceassessed | reachable_state_count | 5 | #N/A |
| diagnosis-lifecycle--intake | reachable_state_count | 6 | #N/A |
| diagnosis-lifecycle--mechanismconfirmed | reachable_state_count | 4 | #N/A |
| diagnosis-lifecycle--notactionable | reachable_state_count | 0 | #N/A |
| diagnosis-lifecycle--transportchecked | reachable_state_count | 2 | #N/A |
| lupus-nephritis-progression--biopsyindicated | reachable_state_count | 0 | #N/A |
| lupus-nephritis-progression--earlynephritis | reachable_state_count | 2 | #N/A |
| lupus-nephritis-progression--presymptomaticautoimmunity | reachable_state_count | 5 | #N/A |
| lupus-nephritis-progression--quiescent | reachable_state_count | 0 | #N/A |
| lupus-nephritis-progression--renalflarerisk | reachable_state_count | 1 | #N/A |
| lupus-nephritis-progression--serologicactive | reachable_state_count | 4 | #N/A |

### state_transition_rules

- Fields: 70/70 (100.0%)
- Computed columns: name, relative_path, from_state_key, to_state_key, is_forward_edge

### state_transitions

- Fields: 216/216 (100.0%)
- Computed columns: name, relative_path, is_forward

### subject_state_instances

- Fields: 395/395 (100.0%)
- Computed columns: name, relative_path, is_current, has_complete_lineage, is_long_dwell

### disease_domain_concepts

- Fields: 104/104 (100.0%)
- Computed columns: name, relative_path, is_deeply_modeled, is_schema_modeled

### serology_observations

- Fields: 224/375 (59.7%)
- Computed columns: prior_anti_ds_dna_iu, prior_c3, prior_c4, anti_ds_dna_trend, complement_trend, is_pre_nephritic_signature_panel, is_significant_proteinuria, is_nephrotic_range_proteinuria, sledai_renal_points, sledai_serology_points, sledai_score, progression_state_key, progression_state_order, name, relative_path

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| sero-ind-a-reyes-1 | anti_ds_dna_trend | Stable | #VALUE! |
| sero-ind-a-reyes-1 | complement_trend | Stable | #VALUE! |
| sero-ind-a-reyes-1 | is_pre_nephritic_signature_panel | False | #VALUE! |
| sero-ind-a-reyes-1 | progression_state_key | PresymptomaticAutoimmunity | #VALUE! |
| sero-ind-a-reyes-2 | prior_anti_ds_dna_iu | 40 | None |
| sero-ind-a-reyes-2 | prior_c3 | 110 | None |
| sero-ind-a-reyes-2 | prior_c4 | 22 | None |
| sero-ind-a-reyes-2 | anti_ds_dna_trend | Rising | #VALUE! |
| sero-ind-a-reyes-2 | complement_trend | Falling | #VALUE! |
| sero-ind-a-reyes-2 | is_pre_nephritic_signature_panel | True | #VALUE! |
| sero-ind-a-reyes-2 | sledai_serology_points | 4 | 0 |
| sero-ind-a-reyes-2 | sledai_score | 4 | 0 |
| sero-ind-a-reyes-2 | progression_state_key | SerologicActive | #VALUE! |
| sero-ind-a-reyes-2 | progression_state_order | 2 | 1 |
| sero-ind-b-okafor-1 | anti_ds_dna_trend | Stable | #VALUE! |
| sero-ind-b-okafor-1 | complement_trend | Stable | #VALUE! |
| sero-ind-b-okafor-1 | is_pre_nephritic_signature_panel | False | #VALUE! |
| sero-ind-b-okafor-1 | progression_state_key | PresymptomaticAutoimmunity | #VALUE! |
| sero-ind-b-okafor-2 | prior_anti_ds_dna_iu | 30 | None |
| sero-ind-b-okafor-2 | prior_c3 | 120 | None |
| ... | ... | (131 more) | ... |

### therapy_options

- Fields: 8/8 (100.0%)
- Computed columns: name, relative_path
