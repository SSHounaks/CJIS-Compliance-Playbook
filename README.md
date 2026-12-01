# CJIS Compliance Playbook

A working reader for the **FBI CJIS Security Policy v6.1** (published 2026-06-25, 473 pages).

Module study guides, browser-graded quizzes, and the complete control register, with every
claim linked to the page of the official PDF that settles it.

**Live:** <https://sshounaks.github.io/CJIS-Compliance-Playbook/>

Built with Astro 7, Tailwind 4, and Pagefind. Managed with mise and bun. See
[DESIGN.md](DESIGN.md) for the design system and [CONTRIBUTING.md](CONTRIBUTING.md) for the
workflow.

## Quick start

```sh
mise install     # node 24.23.0, bun 1.4.5, both pinned in mise.toml
bun install
bun run dev      # http://localhost:4321/CJIS-Compliance-Playbook
```

Search is generated at build time, so it only works against `bun run build` plus
`bun run preview`.

## What the policy actually looks like

v6.1 is the "modernized" structure: a thin policy shell wrapped around NIST SP 800-53
control families.

| Part | PDF pages | Notes |
| --- | --- | --- |
| §1 to §2 Introduction and approach | 22–24 | Purpose, scope, terminology |
| §3 Roles and responsibilities | 25–30 | CSA, CSO, TAC, CJA, NCJA, AC, ISO, SCO |
| §4 CJI, CHRI, NCIC files, PII | 31–34 | The definitions everything else rests on |
| §5 Policy and implementation | 35–295 | 18 control families plus Policy Area 20 (Mobile) |
| Appendix A to I | 296–473 | Terms, acronyms, topologies, agreements, best practices, Security Addendum |

The 18 control families in §5 are AC, AT, AU, CA, CM, CP, IA, IR, MA, MP, PE, PL, PS, RA,
SA, SC, SI, SR. **IA (Identification and Authentication) is 75 pages**, roughly 3.5 times
the next largest family, because it absorbed the NIST SP 800-63B authenticator and identity
proofing requirements.

Two structural facts worth internalizing before reading anything else:

- Every control carries a **priority marking**. Of the **182 control rows** in the policy's
  own List of Priorities (pp. 17–21), **75 are in force today**: those carried over from
  v5.9, plus the 22 marked Priority 1. The remaining **107 sit in a "zero-cycle"** that
  began 2024-10-01 and ends 2027-09-30, and are not yet sanctionable. Unmarked
  non-modernized sections are *also* in force, so absence of a marking is the strongest
  status rather than the weakest.
- **Appendix G (pages 352–461, 110 pages) is non-normative.** It is best-practice guidance
  rather than requirement, and it is nearly a quarter of the document.

The `/reference` page carries all 182 rows, filterable by enforcement status.

## Reading the source

The policy PDF is served from this site at `/source` and rendered with pdf.js, so every
citation resolves to an exact page without leaving the site or depending on the reader's
PDF plugin. It is addressable two ways:

- `/source?page=38` for a page
- `/source?ref=AC-2` for a named destination: a section mark (`§1.4`), a control id
  (`AC-2`), an appendix (`Appendix A`) or a Security Addendum clause (`Addendum 4.01`)

The PDF ships with no outline and no named destinations, so the 288-entry index in
`src/data/locator.json` is built from the extracted text. Policy §1.5 permits hosting the
document; the official copy stays linked from the viewer.

## Project layout

```
src/
  content/
    modules/      MDX study guides; filename = module id = URL
    quizzes/      One JSON file per module, named to match
  components/     Cite, ControlId, StatusFlag, Callout, NavRail, Quiz, Search
  layouts/        BaseLayout (app shell, rail, theme), ModuleLayout
  data/           priorities.json and outline.json, extracted from the source PDF
  lib/            site tokens, navigation model, rehype plugins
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
official PDF and confirm applicability with your CSA or ISO.

## License

Original content in this repository is MIT licensed. See [LICENSE](LICENSE).
