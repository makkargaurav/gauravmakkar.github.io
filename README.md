# Gaurav Makkar · personal site

Flight controls, system identification, machine learning and flight test. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live at **https://makkargaurav.github.io/gauravmakkar.github.io/** (see "Address" below to get a cleaner URL).

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321/gauravmakkar.github.io/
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

The repo name is `gauravmakkar.github.io` under the `makkargaurav` account, so GitHub serves it at
`makkargaurav.github.io/gauravmakkar.github.io/`. For a cleaner address, either:

- rename the repo to `makkargaurav.github.io` and set `BASE` to `'/'` in `astro.config.mjs`, or
- add a custom domain (Settings → Pages → Custom domain), set `SITE` to it and `BASE` to `'/'`.
