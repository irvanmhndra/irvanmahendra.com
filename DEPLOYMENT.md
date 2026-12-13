# Deployment Guide

## Overview

Fully static site built with Astro 5. Output is plain HTML/CSS/JS in `dist/` — no Node.js needed on the server. Nginx serves the files directly.

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # preview built output locally
```

---

## VPS Setup (First Time)

> **All steps below require root.** SSH as root or use `sudo su -` before running.

### 1. Create web root and grant access to deploy user

```bash
mkdir -p /var/www/irvanmahendra.com
chown -R deploy:deploy /var/www/irvanmahendra.com
chmod -R 755 /var/www/irvanmahendra.com
```

### 2. Nginx and HTTPS

The nginx site lives in this repo as `ops/nginx.conf`; never edit it on the server. The `nginx` workflow installs it whenever it changes on `main` (or on demand: Actions → nginx → Run workflow), through `install-nginx-site`, which runs `nginx -t` and keeps the previous version if the check fails. The shared pieces (security headers, gzip, HTTP→HTTPS) come from the `vps` repo. `www` redirects to the bare domain.

On a fresh server, get the certificate first, since the config names it:

```bash
certbot certonly --nginx -d irvanmahendra.com -d www.irvanmahendra.com
```

Then run the `nginx` workflow. certbot only renews from then on.

---

## CI/CD (GitHub Actions)

Automatically deploys on push to `master`. See `.github/workflows/deploy.yml`.

### Required GitHub Secrets

| Secret | Description |
|---|---|
| `VPS_HOST` | VPS IP address or domain |
| `VPS_USER` | SSH username (e.g. `deploy`) |
| `VPS_SSH_KEY` | Private SSH key (same one used for other projects on this VPS) |

### First-time Setup

1. Complete the VPS setup steps above
2. Add the 3 secrets to GitHub: repo **Settings → Secrets and variables → Actions**
3. Push to `master` — GitHub Actions builds and deploys automatically

---

## Adding Blog Posts

Create a new `.mdx` file in `src/content/blog/`:

```mdx
---
title: "Your Post Title"
excerpt: "A short description shown on the blog listing page."
publishedAt: 2026-03-08
readingTime: 5
tags: ["golang", "backend"]
---

Your content here in Markdown.
```

The slug is derived from the filename — `my-post.mdx` → `/blog/my-post`.
