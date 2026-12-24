# irvanmahendra.com

Personal portfolio and blog site.

## Stack
- **Framework**: Astro 5 (fully static)
- **Content**: MDX via `astro:content` (`src/content/blog/`)
- **Styling**: hand-written CSS in `src/styles/global.css` (Tailwind v4 only for its reset); fonts self-hosted via Fontsource (Inter, JetBrains Mono for code)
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
- `src/pages/projects.astro` — products, from `src/content/projects/*.json` (`/work` redirects here)
- `src/components/SiteHeader.astro`, `SiteFooter.astro`, `ThemeToggle.astro` — shared chrome (rendered by the layout)
- `src/lib/content.ts` — sorting and date helpers shared by the pages; read posts through `publishedPosts()`/`sortedPosts()`, never `getCollection('blog')`, so drafts stay hidden

## Design
A plain, conventional engineer portfolio: Inter, neutral zinc greys, one centered column (60rem; body text and articles capped at 44rem for reading), blue only for links in posts. Keep the copy factual and short; no slogans. Experience and skills live as data at the top of `src/pages/index.astro`.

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
series: system-design  # optional, a key from src/lib/series.ts
draft: true  # optional, hides the post everywhere; its URL should redirect (ops/nginx.conf)
---
```
Every tag gets a page at `/blog/tags/<tag>`, so reuse an existing tag before adding a new spelling (`postgres`, not `postgresql`). A post in a series shows "Part n of m" and previous/next links; its place follows `publishedAt`. Posts of 15 or more minutes get a contents list.
Then open a PR to `main`; merging deploys it.

## Publishing
Static site — all pages pre-rendered at build time. A push to `main` builds and copies `dist/` to the VPS (`.github/workflows/deploy.yml`); `ops/nginx.conf` is the nginx site.
