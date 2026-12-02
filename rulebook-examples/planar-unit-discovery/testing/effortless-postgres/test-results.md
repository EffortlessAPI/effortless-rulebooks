# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 1476 |
| Passed | 1476 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 828 | 828 | 100.0% |
| Lookup (INDEX/MATCH) | 503 | 503 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 145 | 145 | 100.0% |

## Results by Entity

### domains

- Fields: 6/6 (100.0%)
- Computed columns: name

### contexts

- Fields: 3/3 (100.0%)
- Computed columns: name

### points

- Fields: 15/15 (100.0%)
- Computed columns: name

### point_sets

- Fields: 18/18 (100.0%)
- Computed columns: name, point_count, unit_distance_pair_count, max_possible_edges, edge_density, density_exponent_estimate

### point_set_members

- Fields: 15/15 (100.0%)
- Computed columns: name

### point_pairs

- Fields: 234/234 (100.0%)
- Computed columns: name, point_ax, point_ay, point_bx, point_by, delta_x, delta_y, delta_x_squared, delta_y_squared, distance_squared, distance, distance_from_unit, is_unit_distance

### unit_distance_graphs

- Fields: 18/18 (100.0%)
- Computed columns: name, vertex_count, edge_count, max_possible_edges, edge_density, density_exponent_estimate

### number_fields

- Fields: 22/22 (100.0%)
- Computed columns: name, ambient_lattice_dimension, is_totally_real, is_totally_complex, is_pid, small_norm_prime_ideal_count, golod_shafarevich_passing_count, satisfies_golod_shafarevich, is_algebraic_source_candidate, field_embedding_count, field_embedding_count_matches_signature

### prime_ideals

- Fields: 16/16 (100.0%)
- Computed columns: name, is_small_norm

### minkowski_lattices

- Fields: 26/26 (100.0%)
- Computed columns: name, dimension, field_discriminant, determinant_squared, absolute_field_discriminant, determinant_squared_equals_discriminant, short_vector_count, source_field_degree, source_field_satisfies_golod_shafarevich, source_field_is_algebraic_source_candidate, projection_count, has_any_planar_projection, is_load_bearing_for_unit_distance_construction

### short_vectors

- Fields: 30/30 (100.0%)
- Computed columns: name, threshold_squared, is_short

### construction_families

- Fields: 15/15 (100.0%)
- Computed columns: name, instance_count, source_field_satisfies_golod_shafarevich, source_lattice_is_load_bearing, is_algebraic_construction

### construction_instances

- Fields: 40/40 (100.0%)
- Computed columns: name, point_count, edge_count, density_exponent_estimate, param_n_matches_point_count, family_is_algebraic, is_explicit_superlinear, is_algebraic_superlinear_witness

### growth_sequences

- Fields: 15/15 (100.0%)
- Computed columns: name, observed_instance_count, max_param_n, max_edge_count, max_observed_density_exponent_estimate

### asymptotic_functions

- Fields: 6/6 (100.0%)
- Computed columns: name, lower_bound_count, best_known_lower_bound_exponent, best_known_current_lower_bound_exponent, retracted_lower_bound_count, max_overclaimed_exponent

### asymptotic_lower_bounds

- Fields: 75/75 (100.0%)
- Computed columns: name, is_superlinear, exceeds_trivial_linear_bound, witnessed_by_max_density_exponent, witness_consistent, witness_source_family, witness_family_is_algebraic, is_algebraically_anchored, obligation_count, satisfied_obligation_count, open_obligation_count, all_obligations_satisfied, is_algebraic_tower_proof, is_combinatorial_proof, is_auditable_via_its_pathway

### theorems

- Fields: 96/96 (100.0%)
- Computed columns: name, anchored_bound_exponent, anchored_bound_is_superlinear, anchor_matches_bound_exponent, anchored_bound_witness_consistent, anchored_bound_is_algebraically_anchored, algebraic_chain_closed, applies_to_function, is_unit_distance_theorem, anchored_bound_all_obligations_satisfied, anchored_bound_open_obligation_count, fully_audited_and_closed, anchored_bound_is_currently_valid, is_historically_anchored, anchored_bound_is_auditable_via_its_pathway, is_audited_and_closed

### metrics

- Fields: 15/15 (100.0%)
- Computed columns: name, is_euclidean, is_lattice_gram

### field_embeddings

- Fields: 18/18 (100.0%)
- Computed columns: name, is_real_embedding, is_complex_embedding

### minkowski_embeddings

- Fields: 16/16 (100.0%)
- Computed columns: name, ambient_dimension, target_lattice_dimension, dimension_match

### gram_matrices

- Fields: 20/20 (100.0%)
- Computed columns: name, dimension, lattice_determinant, encodes_valid_lattice_metric

### planar_projections

- Fields: 30/30 (100.0%)
- Computed columns: name, is_scaling_preserving, projected_short_vector_count, unit_distance_vector_count, unit_distance_vector_yield, source_lattice_is_load_bearing

### projected_short_vectors

- Fields: 110/110 (100.0%)
- Computed columns: name, projected_x_squared, projected_y_squared, projected_norm_squared, source_norm_squared, source_is_short, distance_squared_from_unit, projects_to_unit_distance_vector, is_valid_witness, norm_preserved_under_projection

### golod_shafarevich_criteria

- Fields: 15/15 (100.0%)
- Computed columns: name, field_degree, criterion_threshold, relation_count_exceeds_threshold, satisfies_golod_shafarevich_tower

### semantic_bridges

- Fields: 16/16 (100.0%)
- Computed columns: name, is_analogy

### semantic_routes

- Fields: 20/20 (100.0%)
- Computed columns: name, step_count, validated_step_count, all_steps_validated

### semantic_route_steps

- Fields: 30/30 (100.0%)
- Computed columns: name, bridge_is_load_bearing

### source_references

- Fields: 32/32 (100.0%)
- Computed columns: name, lemma_count, outbound_citation_count, inbound_citation_count

### lemmas

- Fields: 20/20 (100.0%)
- Computed columns: name, obligation_count

### mirror_contract

- Fields: 14/14 (100.0%)
- Computed columns: name, is_rejection_rule

### conjectures

- Fields: 10/10 (100.0%)
- Computed columns: name, is_still_open

### proof_obligations

- Fields: 54/54 (100.0%)
- Computed columns: name, is_necessary, is_lemma_loaded, is_lemma_load_bearing, bound_claimed_exponent, is_currently_open

### citation_links

- Fields: 50/50 (100.0%)
- Computed columns: name, is_dependency, is_improvement, citing_year, cited_year

### answer_key

- Fields: 28/28 (100.0%)
- Computed columns: name, is_blocking

### temporal_snapshots

- Fields: 48/48 (100.0%)
- Computed columns: name, valid_lower_bound_count_at_this_moment, best_known_lower_bound_exponent_at_this_moment, curator_confirmed_best_known_lower_bound_exponent_at_this_moment, pending_but_valid_by_date_count, bounds_validated_or_retracted_this_moment

### lower_bound_validity_at_snapshot

- Fields: 280/280 (100.0%)
- Computed columns: name, bound_exponent, bound_valid_from, bound_valid_to, snapshot_date, bound_is_currently_valid, is_curator_confirmed_at_this_snapshot
