# Implementor readiness checklist

## Source and scope

- [ ] Official CJIS Security Policy v6.1 source reviewed.
- [ ] Version, published date, and retrieval date recorded.
- [ ] Exact section/control references captured.
- [ ] Local policy and contracts reviewed.
- [ ] CSA/ISO contact identified.
- [ ] CJI vs. non-CJI vs. synthetic data classified.
- [ ] System boundary and data flows documented.
- [ ] Users, roles, vendors, environments, and responsibilities identified.
- [ ] Applicability and exceptions reviewed.
- [ ] Unknowns recorded.

## Data safety

- [ ] No CJI in repository.
- [ ] No personal data in repository.
- [ ] No secrets, credentials, private keys, tokens, or production configuration in repository.
- [ ] Synthetic test data used.
- [ ] Sensitive evidence stored outside git in approved controlled systems.
- [ ] Logging does not expose sensitive data.

## Implementation

- [ ] Owner assigned.
- [ ] Requirement mapped to implementation.
- [ ] Secure defaults selected.
- [ ] Access control and least privilege addressed.
- [ ] Audit logging addressed.
- [ ] Encryption needs addressed.
- [ ] Incident response impact addressed.
- [ ] Third-party and cloud responsibilities addressed.
- [ ] Change control followed.
- [ ] Documentation updated.

## Validation

- [ ] `make validate` passes.
- [ ] Implementation-specific tests pass.
- [ ] Security review requested where needed.
- [ ] CJIS/CSA/ISO review requested where needed.
- [ ] Evidence recorded.
- [ ] Residual risk and remediation tracked.
