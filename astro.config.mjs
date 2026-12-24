import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import remarkMermaid from './src/lib/remark-mermaid.mjs'

export default defineConfig({
  site: 'https://irvanmahendra.com',
  integrations: [mdx(), sitemap()],
  redirects: { '/work': '/projects' },
  markdown: {
    remarkPlugins: [remarkMermaid],
    // Both palettes are emitted; global.css switches to the dark one with the theme.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
})
