# Contributing

Thank you for helping improve CJIS Compliance Playbook. Contributions must preserve accuracy, auditability, safety, and clear source attribution.

## Contribution standards

- Use official sources for policy claims.
- Cite CJIS Security Policy v6.1 section numbers exactly as published.
- Do not present this repository as legal advice, certification, or a complete compliance assessment.
- Distinguish facts, interpretation, recommendations, and unknowns.
- Keep language clear and practical for implementors and learners.
- Preserve CJIS data-handling boundaries.
- Use synthetic examples only.
- Do not commit secrets, CJI, personal data, production configuration, or sensitive evidence.
- Run make validate before opening a pull request.
- Run implementation-specific tests for any added code.

## Workflow

1. Create a branch from main.
2. Make a focused change.
3. Update docs, checklists, templates, or evidence notes as needed.
4. Add or update tests where applicable.
5. Run local validation.
6. Open a pull request.
7. Respond to review and CJIS review needs.

Suggested branch names:

- learn/<topic>
- implement/<short-name>
- fix/<short-name>
- agent/<agent-name>/<short-task>

Suggested commit format:

- docs: clarify CJIS v6.1 source
- feat: add implementation evidence template
- fix: correct official source link
- test: add scaffolding validator
- security: tighten contribution guidance

## AI implementor agents

Read AGENTS.md before making changes. Agents must not invent requirements, must not commit sensitive data, must not run untrusted code, and must not claim unperformed checks. Pull requests should clearly identify generated changes, source basis, validation performed, unknowns, and human review needs.

## Official-source updates

When updating CJIS policy references:

- Use the official FBI source.
- Record version and published date.
- Record retrieval date.
- Avoid copying licensed or restricted content unnecessarily.
- Keep this repository's notes separate from authoritative policy text.
- Note applicability questions for CSA/ISO review.

## Security issues

Do not open public issues containing vulnerabilities, secrets, CJI, or sensitive data. Follow SECURITY.md.
