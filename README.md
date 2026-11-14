# HashVault website

Marketing site and community blog for HashVault Systems LLP. Built with Astro (static pages, one
on-demand API route), Tailwind CSS v4 and React islands. It's modelled on the SecuraGPT marketing
site, in HashVault's dark purple brand. Globe markers and product visuals use illustrative data. The previous Next.js site is kept in `../website-old`.

## Run it

```bash
bun install
cp .env.example .env   # add RESEND_API_KEY to send contact form emails
bun run dev            # http://localhost:4321
bun run build          # output in .vercel/output
```

## Where things live

Four pages in the nav: **Products** (`/`, HashVault ASM), **Services** (`/services`),
**Workshops** (`/workshops`) and **About** (`/about`). Light and dark themes: the header switch
saves the choice; otherwise the site opens in light mode. The globe has its own colours for each theme. The blog lives at `/community` and `/blog/<post>`, linked from the footer.

| Path | What |
|---|---|
| `src/content/site.ts` | Company facts, the three pages (nav + header button), footer |
| `src/content/product.ts` | HashVault ASM copy and globe markers, from the Project A2 SRS |
| `src/content/services.ts` | The six VAPT/CSPM services, method, deliverables, FAQ |
| `src/content/workshops.ts` | Workshop tracks, method, testimonials, FAQ |
| `src/content/about.ts` | Company story, principle, founders, contact routes |
| `src/content/blog/*.mdx` | Blog posts. The file name is the URL (`/blog/<file>`) |
| `src/styles/global.css` | Colour tokens for both themes, panels, motion, blog prose styles |
| `src/layouts/Base.astro` | `<head>`, SEO tags, and the script for reveal, header, menu, scrollspy and motion pausing |
| `src/components/` | Header (with theme switch), footer, `GridBackdrop` (page-wide animated grid), section heading, FAQ, marquee; `asm/`, `services/`, `workshops/` hold page visuals |
| `src/islands/` | Browser-side React: `Globe` (three.js), `TrackExplorer`, `LabDemo`, `EnquiryForm` |
| `src/pages/api/contact.ts` | One endpoint for all three forms (`kind`: asm, services, workshops) |
| `scripts/globe-points.ts` | Regenerates `public/globe/land.json`, the globe's continent dots |

## Adding a blog post

Drop an `.mdx` file into `src/content/blog/` with front matter:

```yaml
---
title: "Post title"
author: "Abhishek M L"
date: "2026-11-11"
tags: ["web", "pentesting"]
coverImage: "https://…"           # optional
readTime: "6 min read"            # optional
excerpt: "One-line summary."      # optional; otherwise the opening words are used
originalUrl: "https://medium.com/…" # optional; becomes the canonical URL
---
```

## Environment

| Variable | Needed for |
|---|---|
| `RESEND_API_KEY` | Contact form emails. Without it the form reports an error and asks people to email directly |
| `PUBLIC_POSTHOG_PROJECT_TOKEN`, `PUBLIC_POSTHOG_HOST` | Analytics. Off when unset |

## Hosting

Vercel, deploying from `main` of `HashVault-Systems-LLP/Landing`. `astro.config.mjs` uses
`@astrojs/vercel`: pages are prerendered and `/api/contact` runs as a serverless function.
`vercel.json` pins the framework to Astro and the build to Bun. Set `RESEND_API_KEY` in the Vercel
project's environment variables. The in-memory rate limit in the contact endpoint resets per
function instance.
