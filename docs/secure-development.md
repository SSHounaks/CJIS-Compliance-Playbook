# Secure development for CJIS-aligned systems

## Engineering baseline

- no CJI or secrets in source control
- synthetic test data
- least privilege and secure defaults
- input validation and output encoding
- safe dependency management
- secret scanning and push protection
- static analysis and dependency scanning where available
- code review and CODEOWNERS
- tests for security requirements
- audit logging without sensitive payloads
- secure configuration management
- patch and vulnerability management
- backup, recovery, and incident response
- change control

## AI implementor agents

- scope tasks narrowly
- cite official source
- do not invent compliance claims
- do not run untrusted code
- do not exfiltrate data
- preserve auditability
- require tests and review
- report unknowns

## CJIS-specific caution

Even safe-looking code changes can affect CJI protection. Review data handling, logging, access control, encryption, auditability, incident reporting, and vendor boundaries. Do not log CJI or secrets. Do not weaken controls for convenience.
