# Evidence and audit readiness

Evidence should show what requirement applies, what was implemented, and how it was verified without exposing protected information.

## Evidence record fields

- evidence id
- requirement source and version
- exact section/control reference
- scope
- owner
- system/component
- implementation reference
- configuration reference
- test or review method
- result
- date
- artifact location
- artifact digest if applicable
- reviewer
- limitations
- unknowns
- retention requirement

## Acceptable evidence examples

- approved policy and procedure
- architecture and data-flow diagram
- access-control policy and review
- configuration baseline and scan result
- patch and change records
- audit log sample with sensitive fields removed
- encryption and key-management documentation
- incident-response plan and exercise result
- vendor agreement and assessment
- test output using synthetic data
- attestation from authorized reviewer

## Evidence boundaries

Do not commit CJI, personal data, secrets, credentials, private keys, production configuration, real investigative records, or sensitive logs. Store sensitive evidence in approved controlled systems with proper access, retention, and audit controls.

## Gaps

Track gaps with owner, risk, compensating controls, remediation plan, due date, and verification. Unknown is not the same as compliant.
