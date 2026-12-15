# princessokafor.dev

My personal site and blog. Built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## How the homepage works

The homepage has four sections, and only one of them ever needs hand-editing:

1. **Hero** (`src/pages/index.astro`): photo, name, tagline. Rarely changes.
2. **Featured build**: whichever post in `src/content/blog/` has `featured: true` in its frontmatter. To swap the flagship, move that flag to another post. The section reads `summary`, `cover`, `coverAlt`, `repo` and `stats` from the same frontmatter.
3. **Write-ups**: every post in `src/content/blog/` and `src/content/vera/`, newest first. Add a markdown file and it appears.
4. **About**: background and contact.

## Writing a new post

Create `src/content/blog/NN-slug.md`:

```md
---
title: "Post title"
date: 2027-01-10
description: "One or two sentences for the post header and search results."
tags: ["AWS", "Terraform"]
---
```

Images go in `public/images/<post>/` and are referenced as `/images/<post>/file.webp`. Set `draft: true` to hide a post.

## Run locally

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
