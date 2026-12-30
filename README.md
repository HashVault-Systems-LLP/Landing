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

The home page (`/`) says what HashVault does. The nav: **Products** (`/arxcentral`, where
our clients follow our work, and `/arxcontinuum`, the CTEM product, in development; the old `/platform` and
`/products` addresses forward to them), **Services** (a menu of every service and
industry page, plus the `/services` hub), **Workshops**, **Community** and **About**. Each
service has a page at `/services/<slug>` with a sample report behind a short form, and each
industry has one at `/industries/<slug>`. Light and dark themes: the header switch saves the
choice; otherwise the site opens in light mode. The globe has its own colours for each theme.
The blog lives at `/community` and `/blog/<post>`.

| Path | What |
|---|---|
| `src/content/site.ts` | Company facts, nav (with header buttons and the Services menu), footer |
| `src/content/home.ts` | Home page copy |
| `src/content/arxcentral.ts` | ArxCentral page copy. The one word on its status, `centralStatus`, is in `site.ts` |
| `src/content/platform.ts` | ArxContinuum page copy |
| `public/arxcentral/` | Pictures of ArxCentral with made-up companies in them, never a client. Sizes in `src/content/arxcentral-pictures.json` |
| `public/film/` | The ArxContinuum film (computer AV1 and H.264, phone H.264, first picture) and the short fortress loop on the home page |
| `src/content/product.ts` | HashVault CTEM copy (Scope → Discover → Prioritise → Validate → Mobilise) and globe markers, from the pre-seed deck and the Project A2 SRS |
| `src/content/services.ts` | The seven services (why, what, how, FAQ, sample report), method, deliverables, FAQ |
| `src/content/industries.ts` | The industry pages: threats, services that apply, compliance mapping, FAQ |
| `public/reports/` | Sample report PDFs (fictitious organisation), one per service |
| `src/content/workshops.ts` | Workshop tracks, method, testimonials, FAQ |
| `src/content/about.ts` | Company story, principle, founders, contact routes |
| `src/content/threats.ts` | Threat feed (`/threats`): copy, sources and event dates. `src/lib/threats.ts` reads the sources, and `bun run test` checks it |
| `src/content/takes/*.md` | HashVault's take on an item in the threat feed |
| `src/content/blog/*.mdx` | Blog posts. The file name is the URL (`/blog/<file>`) |
| `src/styles/global.css` | Colour tokens for both themes, panels, motion, blog prose styles |
| `src/layouts/Base.astro` | `<head>`, SEO tags, and the script for reveal, header, menu, scrollspy and motion pausing |
| `src/components/` | Header (with theme switch and Services menu), footer, `GridBackdrop` (page-wide animated grid), section heading, FAQ, marquee, `LinkCard`, `ScopeForm`; `asm/`, `services/` (icons, report tile), `workshops/` hold page visuals |
| `src/islands/` | Browser-side React: `Globe` (three.js), `TrackExplorer`, `LabDemo`, `EnquiryForm`, `ReportRequest` (sample report form) |
| `src/pages/api/contact.ts` | One endpoint for all forms (`kind`: asm, services, workshops, report) |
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

## The threat feed

`/threats` is built on request and kept by Vercel for 30 minutes. It fills itself from the sources in
`src/content/threats.ts`. To add a source, add a line there; it needs an RSS or Atom feed.

The banners pick themselves from the sources marked `news: true`: the newest story of each kind from the last
14 days, four at most. The words that decide the kind are in `src/lib/threats.ts`, the drawings in `NewsScene.astro`.

To add our take on an item, put a small `.md` file in `src/content/takes/` and deploy:

```yaml
---
title: "SonicWall SMA1000 sign-in bypass" # shown only once the item has left the feed
cve: "CVE-2026-152654"                    # or url: the post's address, as the feed links it
date: "2026-12-30"
topic: "research"                         # or ai: the list it joins once the item has left the feed
---

One or two plain sentences: what it means and what to do. No client, ever.
```

## Environment

| Variable | Needed for |
|---|---|
| `RESEND_API_KEY` | Contact form emails. Without it the form reports an error and asks people to email directly |
| `PUBLIC_POSTHOG_PROJECT_TOKEN`, `PUBLIC_POSTHOG_HOST` | Analytics. Off when unset. The privacy page says we run none, so change that page before setting them |

## Hosting

Vercel, deploying from `main` of `HashVault-Systems-LLP/Landing`. `astro.config.mjs` uses
`@astrojs/vercel`: pages are prerendered and `/api/contact` runs as a serverless function.
`vercel.json` pins the framework to Astro and the build to Bun. Set `RESEND_API_KEY` in the Vercel
project's environment variables. The in-memory rate limit in the contact endpoint resets per
function instance.
