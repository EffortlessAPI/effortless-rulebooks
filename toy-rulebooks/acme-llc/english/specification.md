# ACME, LLC Rulebook Specification

## Overview
This rulebook outlines the structure and computation of customer data for ACME, LLC. It includes raw input fields and derived fields that are calculated based on the input data. The primary purpose of this rulebook is to maintain a client ledger that automatically updates derived identifiers such as `Name` and `FullName` based on changes to the raw input fields.

## Customers Entity

### Input Fields
The following are the raw input fields for the Customers entity:

1. **CustomerId**
   - **Type:** String
   - **Description:** Unique identifier for the customer. This field is not nullable.

2. **EmailAddress**
   - **Type:** String
   - **Description:** The customer's email address. This field is nullable.

3. **FirstName**
   - **Type:** String
   - **Description:** First Name of the customer, used to create the full name. This field is nullable.

4. **LastName**
   - **Type:** String
   - **Description:** Last Name of the customer, used to create the full name. This field is nullable.

### Derived Fields
The following are the calculated fields derived from the input fields:

1. **Name**
   - **Type:** Calculated
   - **Description:** Identifier for the customer, derived from the email address.
   - **Computation:** The `Name` is computed by replacing the "@" character in the `EmailAddress` with a "-". 
   - **Original Formula:** `=SUBSTITUTE({{EmailAddress}}, "@", "-")`
   - **Example:** If the `EmailAddress` is "bob@gmail.com", the computed `Name` will be "bob-gmail.com".

2. **FullName**
   - **Type:** Calculated
   - **Description:** The full name of the customer, created by concatenating the first and last names.
   - **Computation:** The `FullName` is computed by concatenating the `FirstName` and `LastName` fields with a space in between.
   - **Original Formula:** `={{FirstName}} & " " & {{LastName}}`
   - **Example:** If `FirstName` is "Bobby" and `LastName` is "Smith", the computed `FullName` will be "Bobby Smith".

### Summary of Computation
- The `Name` field is derived solely from the `EmailAddress` by substituting "@" with "-".
- The `FullName` field is derived from both the `FirstName` and `LastName` by concatenating them with a space.

This specification provides a clear understanding of how to compute the derived fields for the Customers entity in ACME, LLC's rulebook. By following the outlined computations, one can accurately derive the `Name` and `FullName` fields based on the provided raw input data.