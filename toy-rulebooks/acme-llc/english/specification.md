# ACME, LLC Rulebook Specification

## Overview
This rulebook outlines the structure and calculations for managing customer data at ACME, LLC. It includes raw input fields for customer information and derived fields that compute identifiers based on these inputs. The derived fields ensure that customer identifiers are consistently updated based on changes to raw data.

## Customers Entity

### Input Fields
The following fields are considered raw inputs for the Customers entity:

1. **CustomerId**
   - **Type:** string
   - **Description:** A unique identifier for the customer.

2. **EmailAddress**
   - **Type:** string
   - **Description:** The customer's email address.

3. **FirstName**
   - **Type:** string
   - **Description:** The first name of the customer, used to create the full name.

4. **LastName**
   - **Type:** string
   - **Description:** The last name of the customer, used to create the full name.

### Derived Fields
The following fields are calculated based on the input fields:

1. **Name**
   - **Type:** calculated
   - **Description:** An identifier for the customer derived from their email address.
   - **Computation:** The `Name` is computed by replacing the "@" character in the `EmailAddress` with a "-". 
   - **Original Formula:** `=SUBSTITUTE({{EmailAddress}}, "@", "-")`
   - **Example:** For a customer with `EmailAddress = "bob@gmail.com"`, the `Name` would be computed as `bob-gmail.com`.

2. **FullName**
   - **Type:** calculated
   - **Description:** The full name of the customer, created by concatenating the first and last names.
   - **Computation:** The `FullName` is computed by combining the `FirstName` and `LastName` with a space in between.
   - **Original Formula:** `={{FirstName}} & " " & {{LastName}}`
   - **Example:** For a customer with `FirstName = "Bobby"` and `LastName = "Smith"`, the `FullName` would be computed as `Bobby Smith`.

### Summary of Derived Fields
- **Name**: Derived from the `EmailAddress` by replacing "@" with "-".
- **FullName**: Derived from the combination of `FirstName` and `LastName` with a space.

By following this specification, one can accurately compute the `Name` and `FullName` for each customer based on their raw input fields without needing to reference the original formulas.