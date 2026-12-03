# ACME, LLC Rulebook Specification

## Overview
This rulebook defines the structure and computation of customer data for ACME, LLC. It includes raw data fields for customer information and calculated fields that derive additional identifiers based on the raw inputs. The calculated fields are designed to automatically update whenever the raw data changes, ensuring that the derived values remain accurate and consistent across all applications.

## Customers Entity

### Input Fields
The following fields are classified as raw inputs for the Customers entity:

1. **CustomerId**
   - **Type**: String
   - **Description**: A unique identifier for the customer.

2. **EmailAddress**
   - **Type**: String
   - **Description**: The customer's email address.

3. **FirstName**
   - **Type**: String
   - **Description**: The first name of the customer, used to create the full name.

4. **LastName**
   - **Type**: String
   - **Description**: The last name of the customer, used to create the full name.

### Derived Fields
The following fields are calculated based on the raw input fields:

1. **Name**
   - **Type**: Calculated
   - **Description**: A unique handle derived from the customer's email address.
   - **Computation**: The `Name` is computed by replacing the "@" character in the `EmailAddress` with a "-". 
   - **Original Formula**: `=SUBSTITUTE({{EmailAddress}}, "@", "-")`
   - **Example**: For a customer with `EmailAddress` = "bob@gmail.com", the computed `Name` would be "bob-gmail.com".

2. **FullName**
   - **Type**: Calculated
   - **Description**: The full name of the customer, created by combining the first and last names.
   - **Computation**: The `FullName` is computed by concatenating the `FirstName` and `LastName` with a space in between.
   - **Original Formula**: `={{FirstName}} & " " & {{LastName}}`
   - **Example**: For a customer with `FirstName` = "Bobby" and `LastName` = "Smith", the computed `FullName` would be "Bobby Smith".

### Summary of Examples
- For the customer with `EmailAddress` = "bob@gmail.com":
  - **Name**: "bob-gmail.com"
  - **FullName**: "Bobby Smith" (using `FirstName` = "Bobby" and `LastName` = "Smith")

- For the customer with `EmailAddress` = "jimmy@gmail.com":
  - **Name**: "jimmy-gmail.com"
  - **FullName**: "Jimmy Doe" (using `FirstName` = "Jimmy" and `LastName` = "Doe")

- For the customer with `EmailAddress` = "mary@gmail.com":
  - **Name**: "mary-gmail.com"
  - **FullName**: "Mary Jones" (using `FirstName` = "Mary" and `LastName` = "Jones")

This specification provides clear instructions on how to compute each derived field in the Customers entity, ensuring that the values are accurately generated based on the raw input data.