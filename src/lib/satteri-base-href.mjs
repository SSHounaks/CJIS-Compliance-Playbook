/**
 * Prefix root-relative links in Markdown/MDX with the site base.
 *
 * Astro rewrites neither `href` attributes in components nor links authored in
 * Markdown, so `[Reference](/reference)` 404s on a project Pages deploy served
 * from /CJIS-Compliance-Playbook. Authors should keep writing root-relative
 * links; this normalises them at build time.
 *
 * Written against the Sätteri hast plugin API, which is Astro 7's default
 * Markdown processor. The older `markdown.rehypePlugins` option still works but
 * requires reinstating the legacy unified processor, which is not worth it for
 * one transform.
 */
export function satteriBaseHref({ base = '/' } = {}) {
  const prefix = base.replace(/\/$/, '');

  return {
    name: 'cjis-base-href',
    element: {
      filter: ['a', 'img'],
      visit(node, ctx) {
        const attr = node.tagName === 'a' ? 'href' : 'src';
        const value = node.properties?.[attr];
        if (typeof value !== 'string') return;

        // Only root-relative paths. Leave absolute URLs, protocol-relative
        // URLs, anchors, mailto and already-prefixed paths alone.
        if (!value.startsWith('/') || value.startsWith('//')) return;
        if (prefix !== '' && value.startsWith(`${prefix}/`)) return;
        if (prefix === '') return;

        ctx.setProperty(node, attr, `${prefix}${value}`);
      },
    },
  };
}
