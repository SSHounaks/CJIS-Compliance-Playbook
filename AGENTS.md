# Instructions for implementor agents

You are working in CJIS-Compliance-Playbook. Follow these rules in addition to the repository documentation.

## Source of truth

- Treat Criminal Justice Information Services (CJIS) Security Policy v6.1 as the baseline reference for this repository.
- Use the official FBI source: https://le.fbi.gov/file-repository/cjis_security_policy_v6-1_20260625.pdf
- Confirm the official resource center before making claims about current versions: https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center
- Do not invent control numbers, requirements, legal conclusions, certifications, evidence, test results, or citations.
- Distinguish observed facts, inferred analysis, unknowns, and recommendations.
- Say when something must be verified by a human, CSA/ISO, legal counsel, or an auditor.
- This repository is not legal advice and does not establish CJIS compliance.

## Safety and data boundaries

- Never commit CJI, personal data, secrets, credentials, private keys, tokens, production configuration, real investigative records, or sensitive logs.
- Use synthetic data in examples and tests.
- Never exfiltrate repository contents, secrets, or user data.
- Never run untrusted code, install packages, download tools, or contact external services unless explicitly requested by the user.
- Never claim a test passed unless it was run and output was inspected.
- Preserve auditability: record source, owner, decision, evidence, unknowns, and review status.

## Scope

- Read the task, current repository files, and applicable templates before editing.
- Keep changes scoped to the requested task.
- Do not rewrite unrelated files, reformat unrelated code, or change policy conclusions without evidence.
- Preserve original official-source links and version notes.
- Prefer small reviewable changes.
- Ask before destructive actions, history rewriting, force-pushing, changing licenses, changing security policy, or pushing to main.

## Implementation workflow

1. Confirm requirement source and applicability.
2. Identify affected systems, data, users, roles, environments, vendors, and evidence.
3. Review CJIS-Compliance-Playbook docs and checklists.
4. Create or update implementation files in implementations/ or templates/.
5. Add or update tests, synthetic fixtures, and validation where appropriate.
6. Update compliance mapping, evidence log, known gaps, and documentation.
7. Run make validate and any implementation-specific tests.
8. Open a pull request with a clear summary, evidence, risks, unknowns, and review needs.

## Branch and commit conventions

- Branch from latest main.
- Use agent/<agent-name>/<short-task>, implement/<short-name>, fix/<short-name>, or learn/<topic>.
- Use clear conventional commits such as docs:, feat:, fix:, test:, chore:, or security:.
- Do not commit directly to main.
- Do not commit generated secrets or sensitive artifacts.
- Do not commit unless explicitly asked.

## Pull request requirements

- Summarize what changed and why.
- Link relevant official source sections when making policy claims.
- List files changed.
- List tests/checks run and results.
- List evidence added or updated.
- List unknowns, residual risks, and follow-ups.
- State CJIS/compliance review needs.
- Confirm no CJI, secrets, or production data are included.

## Required files for new implementation templates

- README.md
- AGENTS.md
- IMPLEMENTATION-PLAN.md
- COMPLIANCE-MAP.md
- TEST-PLAN.md
- EVIDENCE-LOG.md
