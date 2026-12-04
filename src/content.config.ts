import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
// `z` from 'astro:content' / 'astro:schema' is deprecated and goes away in Astro 8.
import { z } from 'astro/zod';

/** The 18 NIST SP 800-53 control families that CJISSECPOL v6.1 §5 is built from. */
export const FAMILIES = [
  'AC', 'AT', 'AU', 'CA', 'CM', 'CP', 'IA', 'IR', 'MA',
  'MP', 'PE', 'PL', 'PS', 'RA', 'SA', 'SC', 'SI', 'SR',
] as const;

/**
 * Where a module sits in the document. This mirrors the source's own structure
 * rather than a taxonomy of our own invention.
 */
export const PARTS = ['shell', 'family', 'policy-area', 'appendix'] as const;

/**
 * Enforcement status, taken from the policy's own priority markings.
 *
 * `existing` and `p1` are in force now. `p2`/`p3`/`p4` sit in the zero-cycle
 * that began 2024-10-01 and ends 2027-09-30, and are not yet enforced at audit.
 * `non-normative` covers Appendix G, which is guidance rather than requirement.
 */
export const ENFORCEMENT = [
  'existing', 'p1', 'p2', 'p3', 'p4', 'non-normative', 'definitional', 'mixed',
] as const;

const pdfPages = z
  .object({
    start: z.number().int().positive(),
    end: z.number().int().positive(),
  })
  .refine((p) => p.end >= p.start, { message: 'pdfPages.end must be >= pdfPages.start' });

const modules = defineCollection({
  loader: glob({ base: './src/content/modules', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    /** Short label for nav and breadcrumbs. */
    shortTitle: z.string().optional(),
    /** Sort order across the whole curriculum. */
    order: z.number(),
    part: z.enum(PARTS),
    family: z.enum(FAMILIES).optional(),
    /**
     * The `ref` of the matching entry in src/data/outline.json, so the
     * navigation rail can link this module exactly rather than inferring a
     * match from `covers`. Inference broke on refs like '1-2', which no
     * section number starts with.
     */
    outlineRef: z.string(),
    /** Extra outline entries this same module covers, e.g. §1 and §2. */
    alsoCovers: z.array(z.string()).default([]),
    summary: z.string(),
    /** Page range in the official v6.1 PDF, so every claim is traceable. */
    pdfPages,
    /** Policy section numbers covered, e.g. ['1.1', '1.2'] or ['AC-2', 'AC-3']. */
    covers: z.array(z.string()).default([]),
    enforcement: z.enum(ENFORCEMENT).default('mixed'),
    /**
     * Three to five plain sentences shown only in Normal mode, above the
     * precise summary. This is the one place the site is allowed to explain
     * a part of the policy in its own words rather than the policy's, which
     * is why it sits beside the exact wording instead of replacing it.
     */
    plainSummary: z.string().optional(),
    /**
     * Two to six plain actions, shown as the whole of a module in Normal mode.
     * No control ids, no priority numbers, no marking names: this is the list
     * a reader can act on without having read anything else.
     */
    mustDo: z.array(z.string()).min(2).max(6).optional(),
    /** What a reader should be able to do after this module. */
    objectives: z.array(z.string()).min(1),
    readingMinutes: z.number().int().positive(),
    /** Set true while a module is still being written. */
    draft: z.boolean().default(false),
  }),
});

const answerOption = z.object({
  id: z.string(),
  text: z.string(),
});

const quizzes = defineCollection({
  loader: glob({ base: './src/content/quizzes', pattern: '**/*.json' }),
  schema: z.object({
    /** Must match the id of the module this quiz tests. */
    module: reference('modules'),
    title: z.string(),
    /** Minimum percentage to pass. */
    passingScore: z.number().int().min(0).max(100).default(70),
    questions: z
      .array(
        z.object({
          id: z.string(),
          prompt: z.string(),
          /** `single` renders radios, `multiple` renders checkboxes. */
          type: z.enum(['single', 'multiple']).default('single'),
          options: z.array(answerOption).min(2),
          /** Option ids that are correct. */
          correct: z.array(z.string()).min(1),
          /** Shown after answering, whether right or wrong. */
          explanation: z.string(),
          /** Page in the official PDF that settles the question. */
          citation: z.string(),
        }),
      )
      .min(1),
  }),
});

export const collections = { modules, quizzes };
