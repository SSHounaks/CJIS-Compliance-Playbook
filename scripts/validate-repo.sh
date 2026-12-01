#!/usr/bin/env bash
set -euo pipefail

required=(
  README.md
  AGENTS.md
  CONTRIBUTING.md
  SECURITY.md
  LICENSE
  references/CJIS-Security-Policy-v6.1.md
  docs/getting-started.md
  docs/learning-path.md
  docs/cjis-foundations.md
  docs/security-policy-map.md
  docs/implementation-workflow.md
  docs/agent-push-workflow.md
  docs/github-setup.md
  docs/evidence-and-audit.md
  checklists/implementor-readiness.md
  templates/implementation/README.md
  templates/implementation/AGENTS.md
  templates/implementation/IMPLEMENTATION-PLAN.md
  templates/implementation/COMPLIANCE-MAP.md
  templates/implementation/TEST-PLAN.md
  templates/implementation/EVIDENCE-LOG.md
  implementations/README.md
  .github/CODEOWNERS
  .github/PULL_REQUEST_TEMPLATE.md
  .github/workflows/validate.yml
)

for file in "${required[@]}"; do
  test -s "$file"
done

grep -F "https://le.fbi.gov/file-repository/cjis_security_policy_v6-1_20260625.pdf" references/CJIS-Security-Policy-v6.1.md
grep -F "CJIS Security Policy v6.1" references/CJIS-Security-Policy-v6.1.md

if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  git diff --check
fi
