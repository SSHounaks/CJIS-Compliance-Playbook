export const SITE = {
  title: 'CJIS Compliance Playbook',
  tagline: 'A study site for the FBI CJIS Security Policy v6.1',
  policy: {
    name: 'Criminal Justice Information Services (CJIS) Security Policy',
    version: '6.1',
    published: '2026-06-25',
    pages: 473,
    pdf: 'https://le.fbi.gov/file-repository/cjis_security_policy_v6-1_20260625.pdf',
    resourceCenter: 'https://le.fbi.gov/cjis-division/cjis-security-policy-resource-center',
    publisher: 'U.S. Department of Justice, FBI, CJIS Division',
  },
  repo: 'https://github.com/SSHounaks/CJIS-Compliance-Playbook',
  /** The zero-cycle window for Priority 2-4 controls, from §1.4. */
  zeroCycle: { start: '2024-10-01', end: '2027-09-30' },
} as const;

/**
 * Prefix an internal path with the configured base. Astro does not rewrite
 * href attributes, so every internal link must go through this.
 */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}` || '/';
}

/** Deep-link into the official PDF at a given page. */
export function pdfPage(page: number): string {
  return `${SITE.policy.pdf}#page=${page}`;
}

export const ENFORCEMENT_META: Record<
  string,
  { label: string; detail: string; tone: 'inforce' | 'zerocycle' | 'caution' | 'neutral' }
> = {
  existing: {
    label: 'Existing',
    detail: 'In force now. Carried forward from pre-modernisation policy.',
    tone: 'inforce',
  },
  p1: {
    label: 'Priority 1',
    detail: 'In force now. Assessed at audit.',
    tone: 'inforce',
  },
  p2: {
    label: 'Priority 2',
    detail: `Zero-cycle until ${SITE.zeroCycle.end}. Not yet enforced at audit.`,
    tone: 'zerocycle',
  },
  p3: {
    label: 'Priority 3',
    detail: `Zero-cycle until ${SITE.zeroCycle.end}. Not yet enforced at audit.`,
    tone: 'zerocycle',
  },
  p4: {
    label: 'Priority 4',
    detail: `Zero-cycle until ${SITE.zeroCycle.end}. Not yet enforced at audit.`,
    tone: 'zerocycle',
  },
  'non-normative': {
    label: 'Non-normative',
    detail: 'Guidance, not a requirement. Appendix G.',
    tone: 'caution',
  },
  mixed: {
    label: 'Mixed priorities',
    detail: 'Contains controls at several priority levels. Check each control.',
    tone: 'neutral',
  },
};

export const PART_META: Record<string, { label: string; blurb: string }> = {
  shell: {
    label: 'Policy shell',
    blurb: 'Purpose, scope, roles, and the definitions everything else rests on.',
  },
  family: {
    label: 'Control family',
    blurb: 'One of the 18 NIST SP 800-53 families that §5 is built from.',
  },
  'policy-area': {
    label: 'Policy area',
    blurb: 'A themed area that cuts across families.',
  },
  appendix: {
    label: 'Appendix',
    blurb: 'Terms, agreements, topologies, best practices, and the Security Addendum.',
  },
};
