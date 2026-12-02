# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 747 |
| Passed | 747 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 515 | 515 | 100.0% |
| Lookup (INDEX/MATCH) | 130 | 130 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 102 | 102 | 100.0% |

## Results by Entity

### language_candidates

- Fields: 455/455 (100.0%)
- Computed columns: has_grammar, question, predicted_answer, prediction_predicates, prediction_fail, is_description_of, is_open_closed_world_conflicted, relationship_to_concept, hockett_assessed_count, hockett_yes_count, is_hockett_assessed, hockett_score, hockett_vs_gate

### hockett_features

- Fields: 32/32 (100.0%)
- Computed columns: assessment_count, yes_count

### hockett_assessments

- Fields: 260/260 (100.0%)
- Computed columns: name, language_candidate_name, hockett_feature_name, is_yes_flag
