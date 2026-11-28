# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 391 |
| Passed | 391 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 138 | 138 | 100.0% |
| Lookup (INDEX/MATCH) | 181 | 181 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 72 | 72 | 100.0% |

## Results by Entity

### users

- Fields: 4/4 (100.0%)
- Computed columns: name, full_name

### customers

- Fields: 30/30 (100.0%)
- Computed columns: name, full_name, lifetime_sales, unpaid_order_count, large_order_count, is_vip

### orders

- Fields: 130/130 (100.0%)
- Computed columns: name, customer_first_name, customer_last_name, customer_full_name, customer_email, amount_paid, balance, is_paid, unpaid_flag, is_recent, recent_total, fcs_subtotal, fcs_unit_count

### payments

- Fields: 90/90 (100.0%)
- Computed columns: name, order_number, order_date, order_total, order_amount_paid, order_balance, order_is_paid, order_customer, customer_full_name, customer_email

### jet_models

- Fields: 25/25 (100.0%)
- Computed columns: name, is_fifth_gen, fcs_variant_count, total_units_ordered, total_revenue

### flight_control_systems

- Fields: 48/48 (100.0%)
- Computed columns: name, jet_manufacturer, jet_generation, is_triple_redundant, is_quad_redundant, meets_fifth_gen_spec, total_units_ordered, total_revenue

### order_lines

- Fields: 64/64 (100.0%)
- Computed columns: name, fcs_unit_price, fcs_architecture, fcs_jet_model, fcs_meets_fifth_gen_spec, order_number, order_customer, line_total
