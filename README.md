# CJIS Compliance Playbook

A study site for the **FBI CJIS Security Policy v6.1** (published 2026-06-25, 473 pages).

The goal is neutral mastery of the policy on its own terms: module-by-module written
study guides, per-module quizzes, searchable notes, and citations back to the exact
page of the source PDF.

> **Status:** being rebuilt. This repository previously contained generated scaffolding
> with no policy content; see [#2](https://github.com/SSHounaks/CJIS-Compliance-Playbook/pull/2)
> for what was removed and why. The Astro site lands next.

## What the policy actually looks like

v6.1 is the "modernized" structure — a thin policy shell wrapped around NIST SP 800-53
control families:

| Part | PDF pages | Notes |
| --- | --- | --- |
| §1–2 Introduction & approach | 22–24 | Purpose, scope, terminology |
| §3 Roles and responsibilities | 25–30 | CSA, CSO, TAC, CJA, NCJA, AC, ISO, SCO |
| §4 CJI, CHRI, NCIC files, PII | 31–34 | The definitions everything else rests on |
| §5 Policy and implementation | 35–295 | 18 control families + Policy Area 20 (Mobile) |
| Appendix A–I | 296–473 | Terms, acronyms, topologies, agreements, best practices, Security Addendum |

The 18 control families in §5 are AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PS,
RA, SA, SC, SI, SR. **IA (Identification and Authentication) is 75 pages** — roughly
3.5× the next largest family — because it absorbed the NIST SP 800-63B authenticator
and MFA requirements.

Two structural facts worth internalizing before reading anything else:

- Every control carries a **priority marking**. `[Existing]` and `[Priority 1]` are in
  force. **Priority 2, 3, and 4 are in a "zero-cycle"** that began 2024-10-01 and ends
  2027-09-30 — they are not yet enforced at audit.
- **Appendix G (pages 352–461, 110 pages) is non-normative.** It is best-practice
  guidance, not requirements. It is nearly a quarter of the document.

## Source

- Criminal Justice Information Services (CJIS) Security Policy, version 6.1, 2026-06-25
- Publisher: U.S. Department of Justice, FBI, CJIS Division
- Official PDF: <https://le.fbi.gov/file-repository/cjis_security_policy_v6-1_20260625.pdf>
- Resource center: <https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center>

Policy §1.5 states that version 6.0 and later is a publicly available document and may
be posted and shared without restrictions.

This site is a study aid. It is not legal advice, not an audit report, and not a
certification of compliance. For any compliance decision, read the control text in the
official PDF and confirm applicability with your CSA/ISO.

## License

Original content in this repository is MIT licensed. See [LICENSE](LICENSE).
