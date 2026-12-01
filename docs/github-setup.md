# GitHub setup

This repository includes local `.git` scaffolding and `.github/` GitHub scaffolding. Remote settings must be verified in GitHub; local files do not prove remote enforcement.

## Recommended remote settings

- default branch: `main`
- private or appropriately access-controlled repository
- branch protection for `main`
- require pull request before merging
- require status check `validate`
- require CODEOWNERS review
- dismiss stale approvals
- require conversation resolution
- require linear history if appropriate
- block force-push and branch deletion
- no direct pushes to `main`
- secret scanning
- push protection
- Dependabot alerts and updates
- GitHub private vulnerability reporting
- audit log review where available

## Included GitHub scaffolding

- `.github/CODEOWNERS`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `.github/ISSUE_TEMPLATE/`
- `.github/workflows/validate.yml`
- `.github/dependabot.yml`

## Push workflow for implementor agents

1. Clone or fetch repository.
2. Create branch `agent/<agent-name>/<short-task>`.
3. Make scoped changes.
4. Run `make validate`.
5. Push branch.
6. Open pull request.
7. Address checks and review.

## Sensitive-data boundary

GitHub history preserves committed content. Do not commit CJI, secrets, personal data, production configuration, or sensitive evidence. If sensitive data is committed, stop, rotate exposed secrets where applicable, remove from history only with authorized incident response, and notify required CJIS/security channels.
