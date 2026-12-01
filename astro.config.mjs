// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import pagefind from 'astro-pagefind';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL ?? 'https://sshounaks.github.io/CJIS-Compliance-Playbook';

// GitHub Pages serves a project site from /<repo>. Set BASE_PATH='' for a root deploy.
const base = process.env.BASE_PATH ?? '/CJIS-Compliance-Playbook';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap(), pagefind()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
  },
});
