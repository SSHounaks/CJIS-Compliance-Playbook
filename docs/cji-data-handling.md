# CJI and sensitive-data handling

## Repository rule

Do not commit CJI, personal data, secrets, credentials, private keys, tokens, production configuration, real investigative records, sensitive logs, or protected evidence.

Use synthetic data for examples, tests, screenshots, and documentation.

## Data boundary questions

- Is this real CJI or synthetic?
- Who is authorized to access it?
- What system is authoritative?
- What retention and destruction rules apply?
- What encryption, access control, audit logging, and incident response are required?
- Is any vendor or cloud service involved?
- Is this artifact allowed in git?

## Safe examples

- `PERSON-0001`
- `CASE-TEST-0001`
- `AGENCY-EXAMPLE`
- `555-0100` test phone numbers
- `example.test` email addresses
- synthetic addresses

## Unsafe examples

Do not include real names, identifiers, case numbers, license plates, warrants, arrests, charges, investigative notes, biometric data, secrets, tokens, or production credentials.
