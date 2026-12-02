/**
 * Render the policy's own enforcement markings as pills.
 *
 * Authors keep writing them as inline code exactly as the policy prints them,
 * `[Existing] [Priority 2]`, and this turns them into the site's status
 * vocabulary at build time. Doing it here rather than rewriting 200 occurrences
 * across the modules means new content gets the treatment for free.
 *
 * Tone follows meaning, not the literal token:
 *   [Existing]            in force, because it predates modernisation
 *   [Priority 1]          in force
 *   [Priority 2/3/4]      zero-cycle, UNLESS [Existing] sits beside it in the
 *                         same span, in which case the number is just the band
 *                         and the verdict has already been carried by Existing
 */

// Mirrors SITE.zeroCycle.end. This file is a build plugin and cannot import
// the TypeScript module, so the value is asserted against it in verify.
const ZERO_CYCLE_END = '2027-09-30';

const TOKEN = /\[(Existing|Priority\s+\d|P\d)\]/gi;
// A marking span may only contain markings and whitespace, so prose in code
// ticks is left alone.
const ONLY_MARKINGS = /^(?:\s*\[(?:Existing|Priority\s+\d|P\d)\]\s*)+$/i;

function classify(token, hasExisting) {
  const t = token.toLowerCase();
  if (t === 'existing') {
    return { tone: 'inforce', title: 'Printed as [Existing]. Predates modernisation, so it is sanctionable today.' };
  }
  const n = Number(t.replace(/[^\d]/g, ''));
  if (n === 1) {
    return { tone: 'inforce', title: 'Printed as [Priority 1]. Sanctionable today.' };
  }
  if (hasExisting) {
    return {
      tone: 'band',
      title: `Printed as [Priority ${n}]. This is the implementation band. The accompanying [Existing] marking is what makes the control sanctionable today.`,
    };
  }
  return {
    tone: 'zero',
    title: `Printed as [Priority ${n}]. Zero-cycle: a real requirement, not sanctionable until ${ZERO_CYCLE_END}.`,
  };
}

/** What the marking means in plain terms, for Normal mode. */
const PLAIN = {
  inforce: 'Required now',
  zero: 'Required from Oct 2027',
  band: null,
};

function pill(label, tone, title) {
  const plain = PLAIN[tone];
  return {
    type: 'element',
    tagName: 'span',
    properties: { className: ['marking', `marking-${tone}`], title },
    children: plain
      ? [
          // Both labels ship; the mode class decides which shows. The policy's
          // own wording is never removed, only accompanied.
          { type: 'element', tagName: 'span', properties: { className: ['only-legal'] },
            children: [{ type: 'text', value: label }] },
          { type: 'element', tagName: 'span', properties: { className: ['only-normal'] },
            children: [{ type: 'text', value: plain }] },
        ]
      : [{ type: 'text', value: label }],
  };
}

export function satteriMarkings() {
  return {
    name: 'cjis-markings',
    element: {
      filter: ['code'],
      visit(node, ctx) {
        // Leave fenced blocks alone; only inline code carries markings.
        if (ctx.parent(node)?.tagName === 'pre') return;

        const text = ctx.textContent(node);
        if (!text || !ONLY_MARKINGS.test(text)) return;

        const tokens = [...text.matchAll(TOKEN)].map((m) => m[1]);
        if (tokens.length === 0) return;

        const hasExisting = tokens.some((t) => t.toLowerCase() === 'existing');
        const children = tokens.map((t) => {
          const { tone, title } = classify(t, hasExisting);
          // Normalise the abbreviated form so pills read consistently.
          const label = /^P\d$/i.test(t) ? `Priority ${t.slice(1)}` : t.replace(/\s+/g, ' ');
          return pill(label, tone, title);
        });

        ctx.replaceNode(node, {
          type: 'element',
          tagName: 'span',
          properties: { className: ['markings'] },
          children,
        });
      },
    },
  };
}
