# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 309 |
| Passed | 309 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 193 | 193 | 100.0% |
| Lookup (INDEX/MATCH) | 69 | 69 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 47 | 47 | 100.0% |

## Results by Entity

### customers

- Fields: 50/50 (100.0%)
- Computed columns: is_stopped, status_is_blocking, status_display_name, status_description, average_order_value, lifetime_margin_percent, customer_since_days, days_since_last_order, count_of_multiple_payment_orders, has_multi_payment_orders

### statuses

- Fields: 7/7 (100.0%)
- Computed columns: name

### products

- Fields: 8/8 (100.0%)
- Computed columns: name

### orders

- Fields: 91/91 (100.0%)
- Computed columns: name, item_count, total_quantity, sub_total, tax_amount, order_total, total_paid, amount_due, is_paid_in_full, payment_count, is_multi_payment_order, last_payment_date, payment_status_label

### order_line_items

- Fields: 72/72 (100.0%)
- Computed columns: name, pre_discount, discount_amount, sub_total

### payments

- Fields: 81/81 (100.0%)
- Computed columns: name, order_date, order_number, order_status, order_total, is_completed, completed_amount, order_amount_due, order_is_paid_in_full
