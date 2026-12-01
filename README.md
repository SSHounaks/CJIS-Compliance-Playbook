# CJIS Compliance Playbook

Practical learning and implementation scaffolding for teams and AI implementor agents working with Criminal Justice Information (CJI).

This repository is a starting point, not legal advice, not an audit report, and not a certification of CJIS compliance. CJIS compliance requires the exact applicable FBI CJIS Security Policy version, state or Tribal requirements, local policy, contractual obligations, and review by the responsible CJIS Systems Agency (CSA), Information Security Officer (ISO), and qualified security/compliance personnel.

## Official CJIS Security Policy v6.1 source

- **Policy:** Criminal Justice Information Services (CJIS) Security Policy
- **Version:** 6.1
- **Published date shown on official source:** 2026-06-25
- **Official FBI LE source:** https://le.fbi.gov/file-repository/cjis_security_policy_v6-1_20260625.pdf
- **Official FBI CJIS Security Policy Resource Center:** https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center
- **Repository reference:** references/CJIS-Security-Policy-v6.1.md

The official source is authoritative. This repository does not replace it, copy it wholesale, or assert legal interpretation. Verify requirements against the official policy and your applicable CSA/ISO obligations before making compliance decisions.

## What this repository provides

- A learning path for CJIS foundations, policy scope, implementation, evidence, secure development, and incident response.
- A versioned reference to CJIS Security Policy v6.1 from the official FBI source.
- Checklists for implementors, reviewers, and evidence packages.
- Reusable templates for implementation planning, compliance mapping, testing, evidence, and architecture decisions.
- A complete GitHub scaffold for humans and AI implementor agents to add work safely.
- CI scaffolding and contribution rules for other agents to push code through pull requests.

## Quick start

1. Read references/CJIS-Security-Policy-v6.1.md and confirm your applicable CJIS scope.
2. Work through docs/learning-path.md.
3. Use checklists/implementor-readiness.md before implementing or reviewing work.
4. Keep CJI, secrets, credentials, private keys, tokens, and real investigative data out of this repository.
5. Create new implementation work under implementations/<implementation-name> or copy templates/implementation/.
6. Record source requirements, design decisions, tests, evidence, unknowns, and owner approvals.
7. Open a pull request using the repository template; do not push directly to main once branch protection is enabled.

## Repository map

- references/: official source links and reference notes.
- docs/: learning material and implementation guidance.
- checklists/: repeatable review checklists.
- templates/: reusable implementation, evidence, and architecture-decision templates.
- implementations/: placeholder for downstream implementor agents' code and implementation-specific docs.
- scripts/: local validation.
- .github/: GitHub pull request, issue, ownership, dependency, and CI scaffolding.
- AGENTS.md: instructions for AI implementor agents.
- CONTRIBUTING.md: contribution and push workflow.
- SECURITY.md: security reporting and sensitive-data boundaries.

## Git and GitHub scaffolding

The repository uses main as the default branch. Pull requests are the unit of change. Required checks, CODEOWNERS review, secret scanning, push protection, and branch protection are documented in docs/github-setup.md. This local scaffold does not itself prove that those GitHub settings are enabled on the remote.

Recommended branch names:

- learn/<topic>
- implement/<short-name>
- fix/<short-name>
- agent/<agent-name>/<short-task>

## Validate locally

```sh
make validate
```

The validator checks required scaffolding files and repository whitespace. It does not prove CJIS compliance, legal sufficiency, or application security.

## No CJI in git

Do not commit CJI, personal data, investigative records, credentials, secrets, private keys, tokens, production configuration, logs containing sensitive data, or audit artifacts containing protected information. Use synthetic fixtures only.
