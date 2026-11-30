# Gaurav Makkar · personal site

Flight controls, system identification, machine learning and flight test. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live at **https://makkargaurav.github.io/**.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321/
```

Drafts show up in `npm run dev` and are left out of the published site.

## Common edits

| To change | Edit |
| --- | --- |
| Test cards, skills, flight log | `src/data/site.js` |
| Hero text, sections, education, recognition | `src/pages/index.astro` |
| Contact links, nav | `src/layouts/Base.astro` |
| Colours and fonts | `src/styles/global.css` |
| Interactive figures | `src/components/*.astro` |

### Write a Notebook post

Add a file to `src/content/notebook/`, for example `my-post.md`:

```md
---
title: My post title
description: One or two sentences shown on the card.
date: 2026-12-01
minutes: 5
tags: [System ID, Flight test]
draft: false
---
Your post in Markdown.
```

Use `.mdx` instead of `.md` to drop an interactive figure into a post (see `bode-plots.mdx`).

### Add the CV download

Put the PDF at `public/Gaurav-Makkar-CV.pdf`. The "Download CV" buttons appear automatically once the file exists.

## Deploy

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Address

The repo is named `makkargaurav.github.io`, so GitHub serves it at https://makkargaurav.github.io/.
To use a custom domain instead, add it under Settings → Pages → Custom domain and set `SITE` in `astro.config.mjs`.
