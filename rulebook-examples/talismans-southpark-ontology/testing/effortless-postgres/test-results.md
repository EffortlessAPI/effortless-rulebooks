# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 56431 |
| Passed | 56431 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 3m 42s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 22194 | 22194 | 100.0% |
| Lookup (INDEX/MATCH) | 30106 | 30106 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 4131 | 4131 | 100.0% |

## Results by Entity

### graphs

- Fields: 17/17 (100.0%)
- Computed columns: name, count_of_stated_facts, count_of_conclusions, count_of_violations, is_consistent, count_of_pending_conclusions, is_complete, conclusions_message, count_of_facts_to_add, has_facts_to_add, next_fact_sort_order, max_activation_seq, next_activation_seq, max_listed_sort_order, next_listed_sort_order, max_sort_order, next_candidate_sort_order

### rules

- Fields: 16/16 (100.0%)
- Computed columns: name, count_of_firings

### firing_kinds

- Fields: 18/18 (100.0%)
- Computed columns: name, rule_enabled

### things

- Fields: 144/144 (100.0%)
- Computed columns: portrait_name, portrait_page, portrait_image, portrait_crop, portrait_width, portrait_height, name, node_key, count_of_children, count_of_grandchildren, count_of_descendants, count_as_place, count_as_subject, count_as_object, is_in_graph, node_kind

### portraits

- Fields: 13/13 (100.0%)
- Computed columns: name

### portrait_aliases

- Fields: 32/32 (100.0%)
- Computed columns: name

### properties

- Fields: 11/11 (100.0%)
- Computed columns: name

### property_axioms

- Fields: 5/5 (100.0%)
- Computed columns: name

### statements

- Fields: 18720/18720 (100.0%)
- Computed columns: subject_label, property_label, object_label, property_datatype, property_has_one_current_value, property_domain_class, property_range_class, literal_quote, literal_type_marker, built_in_source_text, user_source_text, next_fact_sort_order, is_literal, object_text, name, words, source, subject_property_key, latest_sibling_activation_seq, is_in_effect_when_stated, is_in_effect, listed_unit, in_effect_unit, listed_off_unit, is_next_to_add, count_of_firings_in_round1, holds_after_round1, count_of_firings_in_round2, holds_after_round2, count_of_firings_in_round3, holds_after_round3, count_of_firings_in_round4, holds_after_round4, count_of_firings_in_round5, holds_after_round5, count_of_firings_in_round6, holds, is_conclusion, holds_unit, conclusion_unit, concluded_round, ancestor_unit, parent_unit, grandparent_unit, place_unit, first_round_one_order_key, snap_position, first_fired_order_key, count_of_chosen_firings, subject_node_key, object_node_key, subject_node_kind, object_thing_node_kind, object_node_kind, object_value_node_label, count_of_violations_as_first, count_of_violations_as_second, is_in_contradiction, count_of_pending_firings, pending_unit

### firings

- Fields: 36567/36567 (100.0%)
- Computed columns: rule_enabled, kind_wording, kind_sort_order, target_name, target_subject_label, target_property_label, target_object_text, target_is_conclusion, target_subject_node_key, target_object_node_key, target_first_fired_order_key, first_words, second_words, first_is_in_effect, first_property, first_property_domain_class, first_property_range_class, first_sort_order, second_is_in_effect, first_holds_after_round1, second_holds_after_round1, first_holds_after_round2, second_holds_after_round2, first_holds_after_round3, second_holds_after_round3, first_holds_after_round4, second_holds_after_round4, first_holds_after_round5, second_holds_after_round5, first_holds, second_holds, target_holds, target_property, first_snap_position, second_snap_position, fired_in_round1_unit, fired_in_round2_unit, fired_in_round3_unit, fired_in_round4_unit, fired_in_round5_unit, fired_in_round6_unit, round_one_single_fired_unit, round_one_order_key, pending_unit, fired_unit, round, order_key, is_chosen, chosen_unit, card_text, name

### disjoint_checks

- Fields: 336/336 (100.0%)
- Computed columns: rule_enabled, first_holds, second_holds, subject_label, object_label, violation_unit, alarm_text, name

### vocabularies

- Fields: 8/8 (100.0%)
- Computed columns: name, count_of_links

### vocabulary_links

- Fields: 119/119 (100.0%)
- Computed columns: namespace, thing_label, property_label, iri, curie, term_label, name

### scenarios

- Fields: 21/21 (100.0%)
- Computed columns: name, graph_has_facts_to_add, is_available

### scenario_fact_changes

- Fields: 6/6 (100.0%)
- Computed columns: name

### scenario_rule_settings

- Fields: 16/16 (100.0%)
- Computed columns: name

### node_layouts

- Fields: 26/26 (100.0%)
- Computed columns: name

### layout_slots

- Fields: 8/8 (100.0%)
- Computed columns: name

### page_texts

- Fields: 320/320 (100.0%)
- Computed columns: name

### engines

- Fields: 3/3 (100.0%)
- Computed columns: name

### rulebook_tools

- Fields: 25/25 (100.0%)
- Computed columns: name
