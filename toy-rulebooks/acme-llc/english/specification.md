# ACME, LLC Rulebook Specification

## Overview
This rulebook defines the customer data structure for ACME, LLC, including raw input fields and calculated fields that derive important identifiers from customer information. The calculated fields are designed to automatically update based on changes to the raw input fields, ensuring that the data remains consistent across all generated outputs.

## Customer Entity

### Input Fields (Type: Raw)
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
1. **Name**
   - **Type**: Calculated
   - **Description**: An identifier for the customer derived from their email address.
   - **Computation**: The `Name` is computed by replacing the "@" character in the `EmailAddress` with a "-" character.
   - **Original Formula**: `=SUBSTITUTE({{EmailAddress}}, "@", "-")`
   - **Example**: For a customer with `EmailAddress = "bob@gmail.com"`, the computed `Name` would be `bob-gmail.com`.

2. **FullName**
   - **Type**: Calculated
   - **Description**: The full name of the customer, created by concatenating the first and last names.
   - **Computation**: The `FullName` is computed by combining the `FirstName` and `LastName` fields with a space in between.
   - **Original Formula**: `={{FirstName}} & " " & {{LastName}}`
   - **Example**: For a customer with `FirstName = "Bobby"` and `LastName = "Smith"`, the computed `FullName` would be `Bobby Smith`.

### Data Examples
Here are a few examples of how the raw input fields translate into the calculated fields:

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

This specification provides a clear understanding of how to compute the derived fields for the customer entity in ACME, LLC's rulebook, ensuring that all calculations are based on the defined raw input fields.