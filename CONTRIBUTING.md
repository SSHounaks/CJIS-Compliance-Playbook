# Contributing

## Toolchain

Versions are pinned in `mise.toml`. Install [mise](https://mise.jdx.dev) and let it
resolve them:

```sh
mise install     # node 24.23.0, bun 1.4.5
bun install
bun run dev      # http://localhost:4321/CJIS-Compliance-Playbook
```

`bun` is the package manager. Do not use npm, pnpm or yarn. The lockfile is `bun.lock`
and CI installs with `--frozen-lockfile`.

| Command | What it does |
| --- | --- |
| `bun run dev` | Dev server with HMR |
| `bun run build` | Production build, including the Pagefind search index |
| `bun run preview` | Serve the production build |
| `bun run check` | `astro check`, which type-checks `.astro`, `.ts` and content schemas |

Search only works against a production build; `bun run dev` has no Pagefind index.

`astro check` needs TypeScript 6, refusing to run under TS 7 outright, and is itself
slated for deprecation in favour of `@astrojs/ts-content-mapper`.

**TypeScript is pinned to `6.0.3` deliberately. Do not bump it to 7.x.** Doing so does not
fail loudly at install time; it fails the `check` script, which means CI stops
type-checking. Dependabot raised that bump once already and it broke `main`, so
`version-update:semver-major` on `typescript` is now in the `ignore` list in
`.github/dependabot.yml`. Lift the pin only as part of migrating to
`@astrojs/ts-content-mapper`.

## Writing a module

Modules are MDX in `src/content/modules/`. The filename, minus extension, is the module id
and its URL. Frontmatter is validated by the Zod schema in `src/content.config.ts`; a
missing or malformed field fails the build rather than rendering wrong.

```mdx
---
title: 'Access Control'
order: 6
part: 'family'          # shell | family | policy-area | appendix
family: 'AC'            # only for part: family
summary: >-
  One or two sentences, shown on the module card.
pdfPages: { start: 37, end: 57 }
covers: ['AC-1', 'AC-2', 'AC-3']
enforcement: 'mixed'    # existing | p1 | p2 | p3 | p4 | non-normative | mixed
readingMinutes: 14
objectives:
  - At least one. What the reader should be able to do afterwards.
---

import Callout from '@/components/Callout.astro';
import PageCite from '@/components/PageCite.astro';
```

### Rules for content

1. **Cite the page.** Every factual claim about the policy gets a `<PageCite page={n} />`
   pointing at the official PDF. If you cannot cite it, do not assert it.
2. **Do not invent structure.** Use the policy's own section numbers, control ids and
   family codes. The failure mode this repository was rebuilt to escape was inventing
   taxonomies that look authoritative and map to nothing.
3. **Mark enforcement honestly.** A Priority 2 control is a real requirement in the
   zero-cycle, not an optional one, and an unmarked non-modernized section is
   sanctionable. Get this right; it is the thing readers most need.
4. **Quote sparingly and exactly.** Policy §1.5 permits sharing, but a paraphrase
   presented as a quotation is still wrong.

### The plain layer

Every module carries a `plainSummary` in frontmatter: three to five short sentences for a
reader who has never opened a security policy. It shows only in Normal mode, above the
precise summary.

```yaml
plainSummary: >-
  This part of the policy is about who may touch criminal justice data. It matters because
  the rules reach your contractors, not just your own staff. Skip it and you will scope an
  assessment too narrowly.
```

Inside the body, `<Plain>` glosses a hard paragraph in one or two sentences:

```mdx
import Plain from '@/components/Plain.astro';

<Plain>In practice this means a password alone is not enough from outside the building.</Plain>
```

Rules for both:

- **Simplify the language, never the substance.** No rounded numbers, no softened
  deadlines, no dropped conditions.
- Introduce no fact, citation, control id or date that is not already in the module.
- Place a gloss **after** the paragraph it explains, never before, and never in place of it.
- Use glosses sparingly. Two to four per module. If a module needs more, rewrite the prose.

### Callouts

- `type="trap"`: something readers reliably get wrong. Use these heavily; they are the
  highest-value part of a module.
- `type="source"`: direct from the policy text.
- `type="enforcement"`: priority, sanctionability, dates.
- `type="note"`: ordinary emphasis.

## Writing a quiz

One JSON file per module in `src/content/quizzes/`, named **exactly** after the module id,
otherwise it will not be linked from the module page.

Every question needs an `explanation` and a `citation` (`"p. 23"` or `"pp. 17-21"`); the
page is parsed out and turned into a deep link. Explanations should say why the wrong
answers are tempting, not just restate the right one.

Grading happens in the browser. The answer key ships in the page; this is a study aid, not
an exam, so there is nothing to protect by hiding it.

## Pull requests

- Branch from `main`.
- `bun run check` and `bun run build` must pass. CI runs both.
- Conventional commit prefixes: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`.
- Say what you verified, not what you expect to work.

## What does not belong here

No CJI, personal data, investigative records, credentials, secrets, or production
configuration. This is a public repository about handling such data, not a place to keep
any of it.
