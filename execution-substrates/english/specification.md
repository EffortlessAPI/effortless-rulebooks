# ACME, LLC Rulebook Specification

## Overview
This rulebook outlines the structure and computation methods for customer data at ACME, LLC. It includes raw input fields for customer information and calculated fields that derive identifiers such as `Name` and `FullName` from the provided data. The rulebook ensures that any changes to raw data are automatically reflected in the calculated fields.

## Customers Entity

### Input Fields
The following fields are classified as raw inputs:

1. **EmailAddress**
   - **Type**: string
   - **Description**: The customer's email address.

2. **FirstName**
   - **Type**: string
   - **Description**: First Name of the customer - used to make the full name.

3. **LastName**
   - **Type**: string
   - **Description**: Last Name of the customer - used to make the full name.

### Calculated Fields
The following fields are derived from the raw input fields:

1. **Name**
   - **Type**: calculated
   - **Description**: Identifier for the customer.
   - **Computation**: The `Name` is derived from the `EmailAddress` by replacing the "@" character with a "-" character. This transformation creates a unique handle for the customer.
   - **Original Formula**: `=SUBSTITUTE({{EmailAddress}}, "@", "-")`
   - **Example**: For a customer with `EmailAddress` of `bob@gmail.com`, the computed `Name` would be `bob-gmail.com`.

2. **FullName**
   - **Type**: calculated
   - **Description**: Full name is computed from the first and last name of the customer.
   - **Computation**: The `FullName` is created by concatenating the `FirstName` and `LastName` with a space in between.
   - **Original Formula**: `={{FirstName}} & " " & {{LastName}}`
   - **Example**: For a customer with `FirstName` of `Bobby` and `LastName` of `Smith`, the computed `FullName` would be `Bobby Smith`.

### Summary of Computation
- **Name**: Derived from `EmailAddress` by replacing "@" with "-".
- **FullName**: Constructed by concatenating `FirstName` and `LastName` with a space.

By following these specifications, one can accurately compute the derived fields for each customer based on the provided raw input data.