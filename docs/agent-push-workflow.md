# Agent push workflow

This scaffold is designed for other implementor agents.

## Agent contract

Agents must:

- read AGENTS.md
- read relevant docs, checklists, and templates
- preserve official-source attribution
- avoid sensitive data
- avoid invented requirements
- make focused changes
- run available validation
- record unknowns
- use pull requests

Agents must not:

- commit CJI or secrets
- claim CJIS certification
- bypass branch protection
- force-push
- rewrite history
- merge their own work unless explicitly authorized
- hide failed checks
- run untrusted code without explicit approval

## Branch

```sh
git checkout main
git pull --ff-only
git checkout -b agent/<agent-name>/<short-task>
```

## Change

- edit scoped files
- update docs/templates/checklists as needed
- add synthetic tests
- update evidence notes
- run `make validate`
- run implementation-specific tests

## Commit

Use a clear conventional commit message. Commit only intended files.

```sh
git add <intended-files>
git commit -m "feat: add implementation evidence template"
```

## Push

```sh
git push -u origin agent/<agent-name>/<short-task>
```

## Pull request

Open a pull request against main. Include summary, source basis, files changed, validation, evidence, unknowns, risks, and CJIS review needs. Request CODEOWNERS review.

## Do not

Do not push directly to main when branch protection is enabled. Do not include secrets or CJI in commits, logs, screenshots, or PR text.
