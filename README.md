# CJIS Compliance Playbook

A study site for the **FBI CJIS Security Policy v6.1** (published 2026-06-25, 473 pages).

The goal is neutral mastery of the policy on its own terms: module-by-module written study
guides, per-module quizzes graded in the browser, a filterable control reference, and a
citation to the exact PDF page behind every claim.

Built with Astro 7, Tailwind 4, and Pagefind. Managed with mise and bun.

## Quick start

```sh
mise install     # node 24.23.0, bun 1.4.5 — both pinned in mise.toml
bun install
bun run dev      # http://localhost:4321/CJIS-Compliance-Playbook
```

Search is generated at build time, so it only works against `bun run build` +
`bun run preview`. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full workflow and the
rules for writing modules.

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

The 18 control families in §5 are AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PS, RA,
SA, SC, SI, SR. **IA (Identification and Authentication) is 75 pages** — roughly 3.5× the
next largest family — because it absorbed the NIST SP 800-63B authenticator and identity
proofing requirements.

Two structural facts worth internalizing before reading anything else:

- Every control carries a **priority marking**. Of the **182 control rows** in the policy's
  own List of Priorities (pp. 17–21), **75 are in force today** — those carried over from
  v5.9, plus the 22 marked Priority 1. The remaining **107 sit in a "zero-cycle"** that
  began 2024-10-01 and ends 2027-09-30, and are not yet sanctionable. Unmarked
  non-modernized sections are *also* in force; absence of a marking is the strongest
  status, not the weakest.
- **Appendix G (pages 352–461, 110 pages) is non-normative.** It is best-practice guidance,
  not requirement — and it is nearly a quarter of the document.

The `/reference` page carries all 182 rows, filterable by enforcement status.

## Project layout

```
src/
  content/
    modules/      MDX study guides; filename = module id = URL
    quizzes/      One JSON file per module, named to match
  components/     Callout, PageCite, PriorityBadge, Quiz, Search, Nav, ...
  layouts/        BaseLayout (shell, theme, view transitions), ModuleLayout
  data/           priorities.json — extracted from pp. 17-21 of the source PDF
  pages/          Routes
```

## Source

- Criminal Justice Information Services (CJIS) Security Policy, version 6.1, 2026-06-25
- Publisher: U.S. Department of Justice, FBI, CJIS Division
- Official PDF: <https://le.fbi.gov/file-repository/cjis_security_policy_v6-1_20260625.pdf>
- Resource center: <https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center>

Policy §1.5 states that version 6.0 and later is a publicly available document and may be
posted and shared without restrictions.

This site is a study aid. It is not legal advice, not an audit report, and not a
certification of compliance. For any compliance decision, read the control text in the
official PDF and confirm applicability with your CSA/ISO.

## License

Original content in this repository is MIT licensed. See [LICENSE](LICENSE).
