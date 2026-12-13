# irvanmahendra.com

Personal portfolio and blog site.

## Stack
- **Framework**: Astro 5 (fully static)
- **Content**: MDX via `astro:content` (`src/content/blog/`)
- **Styling**: hand-written CSS in `src/styles/global.css` (Tailwind v4 only for its reset); fonts self-hosted via Fontsource (Newsreader, JetBrains Mono)
- **Integrations**: `@astrojs/sitemap`, `@astrojs/rss`

## Commands
```bash
npm run dev      # local dev server
npm run build    # production build
npm run preview  # preview production build
```

## Key files
- `src/pages/index.astro` — portfolio homepage
- `src/pages/blog/index.astro` — blog feed
- `src/pages/blog/[slug].astro` — article page
- `src/layouts/Layout.astro` — base layout (SEO meta, dark mode FOUC prevention)
- `src/styles/global.css` — all styles, CSS custom properties for light/dark theming
- `src/pages/work.astro` — products, from `src/content/projects/*.json`
- `src/components/SiteHeader.astro`, `SiteFooter.astro`, `ThemeToggle.astro` — shared chrome (rendered by the layout)
- `src/lib/content.ts` — sorting and date helpers shared by the pages

## Design
Editorial and typographic on purpose: warm paper/ink palette with one accent (`--accent`), serif text, mono for metadata, left-aligned rows separated by rules. No cards, gradients, icon grids, or logo walls. Experience and the toolbox live as data at the top of `src/pages/index.astro`.

## Theming
Light/dark via `data-theme` on `<html>`. Stored in `localStorage`, falls back to `prefers-color-scheme`. FOUC prevented by inline script in `<head>`.

## Adding a blog post
Create a `.mdx` file in `src/content/blog/` with this frontmatter:
```yaml
---
title: ''
excerpt: ''
publishedAt: YYYY-MM-DD
readingTime: 5
tags: []
featuredImage: '/blog-images/filename.jpg'  # optional
---
```
Then open a PR to `main`; merging deploys it.

## Publishing
Static site — all pages pre-rendered at build time. A push to `main` builds and copies `dist/` to the VPS (`.github/workflows/deploy.yml`); `ops/nginx.conf` is the nginx site.
