# Getting started

## Goal

Learn enough to ask the right CJIS questions, find authoritative requirements, and prepare implementation evidence without exposing sensitive information.

## First hour

1. Read references/CJIS-Security-Policy-v6.1.md.
2. Open the official CJIS Security Policy v6.1 PDF.
3. Confirm version and published date.
4. Read cjis-foundations.md.
5. Read cji-data-handling.md.
6. Read agent-push-workflow.md.
7. Run make validate.

## First implementation task

1. Identify the system and data boundary.
2. Confirm CJI and non-CJI flows.
3. Confirm CSA/ISO contact and applicable local policy.
4. Copy templates/implementation/ into implementations/<name>.
5. Fill in scope, assumptions, unknowns, owners, and evidence.
6. Map requirements to implementation and tests.
7. Open a pull request.

## Hard boundaries

- No CJI in git.
- No secrets in git.
- No claim of compliance without evidence and human review.
- No invented CJIS control numbers or legal conclusions.
