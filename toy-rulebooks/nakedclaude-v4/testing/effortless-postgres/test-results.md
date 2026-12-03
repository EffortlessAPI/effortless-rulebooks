# Test Results: effortless-postgres

## Summary

| Metric | Value |
|--------|-------|
| Total Fields Tested | 734 |
| Passed | 734 |
| Failed | 0 |
| Score | 100.0% |
| Duration | 5s |

## Score by Field Class

| Class | Passed | Tested | Score |
|-------|--------|--------|-------|
| Scalar (calculated) | 291 | 291 | 100.0% |
| Lookup (INDEX/MATCH) | 360 | 360 | 100.0% |
| Aggregation (COUNTIFS/SUMIFS) | 83 | 83 | 100.0% |

## Results by Entity

### app_users

- Fields: 3/3 (100.0%)
- Computed columns: name

### clients

- Fields: 70/70 (100.0%)
- Computed columns: category_name, category_discount, is_stopped, status_display_name, status_description, count_of_big_invoices, billing_address_state_tax_rate, billing_address, shipping_address, average_order_value, is_vip, has_recent_invoices, last_invoice, customer_since_days

### client_approvals

- Fields: 30/30 (100.0%)
- Computed columns: name, approved_by_contact_name, approved_by_email_address, approved_by_phone_number, approved_by_role, is_approved, client_name, client_email, client_phone, client_category

### client_categories

- Fields: 3/3 (100.0%)
- Computed columns: count_of_clients

### statuses

- Fields: 14/14 (100.0%)
- Computed columns: name, count_of_clients

### products

- Fields: 64/64 (100.0%)
- Computed columns: name, profit, margin, is_high_margin, stock_quantity, cogs, count_of_vip_orders, has_been_ordered_by_vip_customers

### invoices

- Fields: 147/147 (100.0%)
- Computed columns: name, client_is_vip, client_hast_recent_invoices, client_email, client_phone, client_company_name, client_category_name, client_category_discount, item_count, total_quantity, sub_total, is_big_order, tax_rate, tax_amount, invoice_total, total_paid, amount_due, is_paid_in_full, payment_count, last_payment_date, payment_status_label

### invoice_line_items

- Fields: 234/234 (100.0%)
- Computed columns: name, client_is_vip, client_hast_recent_invoices, invoice_number, invoice_total, invoice_total_paid, product_sku, product_display_name, unit_price, pre_discount, discount_percent, discount_amount, sub_total

### inventory_adjustments

- Fields: 8/8 (100.0%)
- Computed columns: adjustment_name

### payments

- Fields: 81/81 (100.0%)
- Computed columns: name, invoice_date, invoice_number, invoice_status, invoice_total, is_completed, completed_amount, order_amount_due, order_is_paid_in_full

### addresses

- Fields: 30/30 (100.0%)
- Computed columns: name, type_of_address_is_shipping_address, type_of_address_is_billing_address, state_code, state_tax_rate

### states

- Fields: 50/50 (100.0%)
- Computed columns: name
