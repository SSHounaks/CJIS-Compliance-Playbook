# Security policy map

Use this map to organize review. It is not a substitute for CJIS Security Policy v6.1 and does not invent control numbers.

For each requirement, record exact source section and control identifiers from the official policy.

| Area | Questions | Evidence | Owner | Status |
| --- | --- | --- | --- | --- |
| Scope and applicability | Is CJI involved? Who is responsible? What local policy applies? | Scope memo, data flows, agreements | System owner / ISO | |
| Policy and procedures | Are requirements documented, approved, communicated, and reviewed? | Policy, procedure, approvals, training records | ISO / policy owner | |
| Personnel security | Are screening, training, role responsibilities, and termination handling addressed? | HR/security records, training logs | Security owner | |
| Physical security | Are facilities, media, devices, and access controlled? | Physical controls, visitor logs, asset inventory | Facilities / security | |
| Identity and access | Is least privilege, MFA where required, role review, and timely deprovisioning implemented? | IAM policy, access reviews, logs | IAM owner | |
| Personal identity verification | Are required identity proofing and credential practices satisfied? | PIV/PIV-D evidence where applicable | Security owner | |
| Audit and accountability | Are required events logged, protected, retained, and reviewed? | Log config, samples, review records | Security operations | |
| Network security | Are boundaries, segmentation, encryption in transit, and remote access controlled? | Network diagrams, configs, tests | Network owner | |
| System security | Are hardening, patching, malware protection, backup, recovery, and configuration management implemented? | Baselines, scan results, patch records | System owner | |
| Encryption and key management | Are CJI at rest/in transit protected with approved cryptography and key handling? | Crypto policy, key management, tests | Security owner | |
| Media protection | Are storage media controlled, sanitized, destroyed, and accounted for? | Media inventory, sanitization records | System owner | |
| Secure development | Are secure coding, review, testing, dependency management, and change control implemented? | SAST/DAST, reviews, SBOM, release records | Engineering / security | |
| Incident response | Are detection, escalation, reporting, containment, recovery, and lessons learned defined? | IR plan, tabletop, incident records | Security owner | |
| Third parties and cloud | Are vendor, cloud, contractor, and shared-service responsibilities and agreements clear? | Contracts, assessments, shared-responsibility matrix | Procurement / ISO | |
| Ongoing monitoring | Are controls tested, issues tracked, and remediation verified? | Assessment results, POA&M, monitoring reports | ISO / system owner | |

## Status values

- `not-started`
- `in-progress`
- `implemented`
- `evidence-needed`
- `gap`
- `exception-requested`
- `not-applicable`
- `unknown`

## Rules

- Copy exact requirement text only when needed and permitted; link to official source.
- Do not invent section numbers or priority markings.
- Mark unknowns explicitly.
- Do not mark `not-applicable` without rationale and owner approval.
- Keep evidence free of CJI and secrets.
