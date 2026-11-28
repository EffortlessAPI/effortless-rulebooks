# Test Results: xlsx

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 391 |
| Passed | 132 |
| Failed | 259 |
| Score | 33.8% |
| Duration | < 1s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 97 | 138 | 70.3% |
| Lookup (INDEX/MATCH) | 14 | 181 | 7.7% |
| Aggregation (COUNTIFS/SUMIFS) | 21 | 72 | 29.2% |

## Results by Entity

### users

- Fields: 2/4 (50.0%)
- Computed columns: name, full_name

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| alice@example.com | full_name | Anderson, Alice | None |
| bob@example.com | full_name | Baker, Bob | None |

### customers

- Fields: 18/30 (60.0%)
- Computed columns: name, full_name, lifetime_sales, unpaid_order_count, large_order_count, is_vip

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| ada.lovelace@analytical.engine | full_name | Lovelace, Ada | None |
| ada.lovelace@analytical.engine | large_order_count | 1.0 | None |
| alan.turing@bletchley.uk | full_name | Turing, Alan | None |
| grace.hopper@nautical.mil | full_name | Hopper, Grace | None |
| grace.hopper@nautical.mil | unpaid_order_count | 2 | None |
| grace.hopper@nautical.mil | large_order_count | 1.0 | None |
| katherine.johnson@nasa.gov | full_name | Johnson, Katherine | None |
| katherine.johnson@nasa.gov | unpaid_order_count | 1 | None |
| katherine.johnson@nasa.gov | large_order_count | 2.0 | None |
| linus.torvalds@kernel.org | full_name | Torvalds, Linus | None |
| linus.torvalds@kernel.org | unpaid_order_count | 1 | None |
| linus.torvalds@kernel.org | large_order_count | 1.0 | None |

### orders

- Fields: 49/130 (37.7%)
- Computed columns: name, customer_first_name, customer_last_name, customer_full_name, customer_email, amount_paid, balance, is_paid, unpaid_flag, is_recent, recent_total, fcs_subtotal, fcs_unit_count

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| ORD-1001 | customer_first_name | Ada | False |
| ORD-1001 | customer_last_name | Lovelace | False |
| ORD-1001 | customer_full_name | Lovelace, Ada | False |
| ORD-1001 | customer_email | ada.lovelace@analytical.engine | False |
| ORD-1001 | amount_paid | 250.0 | None |
| ORD-1001 | is_paid | True | None |
| ORD-1001 | recent_total | 0 | 250 |
| ORD-1002 | customer_first_name | Ada | False |
| ORD-1002 | customer_last_name | Lovelace | False |
| ORD-1002 | customer_full_name | Lovelace, Ada | False |
| ORD-1002 | customer_email | ada.lovelace@analytical.engine | False |
| ORD-1002 | amount_paid | 875.0 | None |
| ORD-1002 | is_paid | True | None |
| ORD-1002 | recent_total | 0 | 875 |
| ORD-1003 | customer_first_name | Grace | False |
| ORD-1003 | customer_last_name | Hopper | False |
| ORD-1003 | customer_full_name | Hopper, Grace | False |
| ORD-1003 | customer_email | grace.hopper@nautical.mil | False |
| ORD-1003 | amount_paid | 1000.0 | None |
| ORD-1003 | balance | 499.99 | None |
| ... | ... | (61 more) | ... |

### payments

- Fields: 18/90 (20.0%)
- Computed columns: name, order_number, order_date, order_total, order_amount_paid, order_balance, order_is_paid, order_customer, customer_full_name, customer_email

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| PMT-2001 | order_number | ORD-1001 | False |
| PMT-2001 | order_date | 2026-01-15 | False |
| PMT-2001 | order_total | 250.0 | False |
| PMT-2001 | order_amount_paid | 250.0 | False |
| PMT-2001 | order_is_paid | True | False |
| PMT-2001 | order_customer | ada.lovelace@analytical.engine | False |
| PMT-2001 | customer_full_name | Lovelace, Ada | False |
| PMT-2001 | customer_email | ada.lovelace@analytical.engine | False |
| PMT-2002 | order_number | ORD-1002 | False |
| PMT-2002 | order_date | 2026-02-03 | False |
| PMT-2002 | order_total | 875.0 | False |
| PMT-2002 | order_amount_paid | 875.0 | False |
| PMT-2002 | order_is_paid | True | False |
| PMT-2002 | order_customer | ada.lovelace@analytical.engine | False |
| PMT-2002 | customer_full_name | Lovelace, Ada | False |
| PMT-2002 | customer_email | ada.lovelace@analytical.engine | False |
| PMT-2003 | order_number | ORD-1002 | False |
| PMT-2003 | order_date | 2026-02-03 | False |
| PMT-2003 | order_total | 875.0 | False |
| PMT-2003 | order_amount_paid | 875.0 | False |
| ... | ... | (52 more) | ... |

### jet_models

- Fields: 10/25 (40.0%)
- Computed columns: name, is_fifth_gen, fcs_variant_count, total_units_ordered, total_revenue

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| EF-2000 | fcs_variant_count | 1.0 | None |
| EF-2000 | total_units_ordered | 5 | None |
| EF-2000 | total_revenue | 46.5 | None |
| F-16C | fcs_variant_count | 2.0 | None |
| F-16C | total_units_ordered | 9 | None |
| F-16C | total_revenue | 33.6 | None |
| F-18E | fcs_variant_count | 1.0 | None |
| F-18E | total_units_ordered | 8 | None |
| F-18E | total_revenue | 46.4 | None |
| F-22A | fcs_variant_count | 1.0 | None |
| F-22A | total_units_ordered | 2 | None |
| F-22A | total_revenue | 37.0 | None |
| F-35A | fcs_variant_count | 1.0 | None |
| F-35A | total_units_ordered | 7 | None |
| F-35A | total_revenue | 84.0 | None |

### flight_control_systems

- Fields: 22/48 (45.8%)
- Computed columns: name, jet_manufacturer, jet_generation, is_triple_redundant, is_quad_redundant, meets_fifth_gen_spec, total_units_ordered, total_revenue

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| FCS-EF2K-FBW4 | jet_manufacturer | Eurofighter | False |
| FCS-EF2K-FBW4 | jet_generation | 4 | False |
| FCS-EF2K-FBW4 | total_units_ordered | 5 | None |
| FCS-EF2K-FBW4 | total_revenue | 46.5 | None |
| FCS-F16-FBW3 | jet_manufacturer | Lockheed Martin | False |
| FCS-F16-FBW3 | jet_generation | 4 | False |
| FCS-F16-FBW3 | total_units_ordered | 7 | None |
| FCS-F16-FBW3 | total_revenue | 29.4 | None |
| FCS-F16-HYB2 | jet_manufacturer | Lockheed Martin | False |
| FCS-F16-HYB2 | jet_generation | 4 | False |
| FCS-F16-HYB2 | total_units_ordered | 2 | None |
| FCS-F16-HYB2 | total_revenue | 4.2 | None |
| FCS-F18-FBW3 | jet_manufacturer | Boeing | False |
| FCS-F18-FBW3 | jet_generation | 4 | False |
| FCS-F18-FBW3 | total_units_ordered | 8 | None |
| FCS-F18-FBW3 | total_revenue | 46.4 | None |
| FCS-F22-FBL4 | jet_manufacturer | Lockheed Martin | False |
| FCS-F22-FBL4 | jet_generation | 5 | False |
| FCS-F22-FBL4 | meets_fifth_gen_spec | True | False |
| FCS-F22-FBL4 | total_units_ordered | 2 | None |
| ... | ... | (6 more) | ... |

### order_lines

- Fields: 13/64 (20.3%)
- Computed columns: name, fcs_unit_price, fcs_architecture, fcs_jet_model, fcs_meets_fifth_gen_spec, order_number, order_customer, line_total

| PK | Field | Expected | Actual |
|-----|-------|----------|--------|
| OL-3001 | fcs_unit_price | 4.2 | False |
| OL-3001 | fcs_architecture | fly-by-wire | False |
| OL-3001 | fcs_jet_model | F-16C | False |
| OL-3001 | order_number | ORD-1003 | False |
| OL-3001 | order_customer | grace.hopper@nautical.mil | False |
| OL-3001 | line_total | 25.2 | None |
| OL-3002 | fcs_unit_price | 2.1 | False |
| OL-3002 | fcs_architecture | analog-hybrid | False |
| OL-3002 | fcs_jet_model | F-16C | False |
| OL-3002 | order_number | ORD-1003 | False |
| OL-3002 | order_customer | grace.hopper@nautical.mil | False |
| OL-3002 | line_total | 4.2 | None |
| OL-3003 | fcs_unit_price | 12.0 | False |
| OL-3003 | fcs_architecture | fly-by-wire | False |
| OL-3003 | fcs_jet_model | F-35A | False |
| OL-3003 | fcs_meets_fifth_gen_spec | True | False |
| OL-3003 | order_number | ORD-1006 | False |
| OL-3003 | order_customer | katherine.johnson@nasa.gov | False |
| OL-3003 | line_total | 48.0 | None |
| OL-3004 | fcs_unit_price | 18.5 | False |
| ... | ... | (31 more) | ... |
