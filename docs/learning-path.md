# Learning path

## Stage 1: CJIS foundations

- What CJI is and why it is protected.
- What CJIS and the FBI CJIS Division do.
- CJIS Security Policy purpose, scope, and authority.
- Difference between CJIS Security Policy, local policy, state/Tribal law, and contracts.
- Roles: CSA, ISO, CJIS Auditor, system owner, privacy officer, security officer, implementor.

Read cjis-foundations.md and glossary.md.

## Stage 2: Source literacy

- CJIS Security Policy v6.1 official source.
- Version, published date, priority markings, existing vs. modernized controls.
- Section numbers and exact control language.
- Applicability, exceptions, evidence, and reporting requirements.
- Requirements companion materials when provided by official sources.

Read references/CJIS-Security-Policy-v6.1.md and official-sources.md.

## Stage 3: Data and system boundaries

- CJI lifecycle: creation, viewing, modification, transmission, dissemination, storage, destruction.
- Data flows, system boundaries, users, roles, vendors, cloud services, endpoints, backups, logs, and offline media.
- CJI vs. non-CJI vs. synthetic test data.
- Data minimization and safe handling in engineering work.

Read cji-data-handling.md.

## Stage 4: Control areas

Map policy requirements to:

- governance and risk
- personnel screening and training
- physical and environmental safeguards
- access control and identity
- audit logging and accountability
- network and system security
- encryption and key management
- media protection
- secure configuration
- vulnerability and patch management
- secure development
- change control
- incident response
- backup and recovery
- third-party, vendor, cloud, and shared-service management
- ongoing monitoring and assessment

Read security-policy-map.md.

## Stage 5: Implementation

- Capture source requirement.
- Assign owner.
- Define implementation.
- Define tests.
- Collect evidence.
- Record unknowns and residual risk.
- Route review.

Read implementation-workflow.md and use templates/implementation/.

## Stage 6: Evidence and audit readiness

- Policy, procedure, configuration, logs, screenshots, tickets, test output, attestations, and approvals.
- Evidence quality, provenance, date, scope, and retention.
- Gaps, exceptions, compensating controls, remediation, and residual risk.
- No sensitive data in evidence committed to git.

Read evidence-and-audit.md and checklists/evidence-package.md.

## Stage 7: Agent-driven implementation

- Give implementor agents scoped tasks.
- Require source citations and evidence.
- Require no sensitive data.
- Require tests and validation.
- Review generated changes.
- Use pull requests and CODEOWNERS.

Read AGENTS.md, agent-push-workflow.md, and github-setup.md.
