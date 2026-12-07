# ACME, LLC Rulebook Specification Document

## Overview
This rulebook outlines the structure and computation methods for customer data at ACME, LLC. It includes raw input fields for customer information and calculated fields that derive additional identifiers based on these inputs. The calculated fields are essential for generating user-friendly representations of customer data.

## Customers Entity

### Input Fields
The following fields are defined as raw inputs for the Customers entity:

1. **CustomerId**
   - **Type**: String
   - **Description**: A unique identifier for each customer.

2. **EmailAddress**
   - **Type**: String
   - **Description**: The customer's email address.

3. **FirstName**
   - **Type**: String
   - **Description**: The first name of the customer, used to create the full name.

4. **LastName**
   - **Type**: String
   - **Description**: The last name of the customer, used to create the full name.

### Calculated Fields
The following fields are calculated based on the raw input fields:

1. **Name**
   - **Type**: Calculated
   - **Description**: An identifier for the customer derived from their email address.
   - **Computation**: The `Name` is computed by replacing the "@" symbol in the `EmailAddress` with a hyphen ("-"). This transformation creates a slug-like identifier.
   - **Original Formula**: `=SUBSTITUTE({{EmailAddress}}, "@", "-")`
   - **Example**: For a customer with `EmailAddress` as `bob@gmail.com`, the computed `Name` would be `bob-gmail.com`.

2. **FullName**
   - **Type**: Calculated
   - **Description**: The full name of the customer, created by concatenating the first and last names.
   - **Computation**: The `FullName` is formed by combining the `FirstName` and `LastName` with a space in between.
   - **Original Formula**: `={{FirstName}} & " " & {{LastName}}`
   - **Example**: For a customer with `FirstName` as `Bobby` and `LastName` as `Smith`, the computed `FullName` would be `Bobby Smith`.

### Summary of Customer Data
The following data illustrates how the input fields and calculated fields come together for each customer:

- **Customer 1**:
  - **CustomerId**: `bob-gmail-com`
  - **EmailAddress**: `bob@gmail.com`
  - **FirstName**: `Bobby`
  - **LastName**: `Smith`
  - **Calculated Fields**:
    - **Name**: `bob-gmail.com`
    - **FullName**: `Bobby Smith`

- **Customer 2**:
  - **CustomerId**: `jimmy-gmail-com`
  - **EmailAddress**: `jimmy@gmail.com`
  - **FirstName**: `Jimmy`
  - **LastName**: `Doe`
  - **Calculated Fields**:
    - **Name**: `jimmy-gmail.com`
    - **FullName**: `Jimmy Doe`

- **Customer 3**:
  - **CustomerId**: `mary-gmail-com`
  - **EmailAddress**: `mary@gmail.com`
  - **FirstName**: `Mary`
  - **LastName**: `Jones`
  - **Calculated Fields**:
    - **Name**: `mary-gmail.com`
    - **FullName**: `Mary Jones`

This specification provides a clear guide to computing the derived fields for the Customers entity, ensuring accurate representation of customer data in any generated substrate.