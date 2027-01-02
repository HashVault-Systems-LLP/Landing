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
The blog is listed at `/blog` (and, with the Discord, at `/community`); each post is at `/blog/<post>`.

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
| `src/content/blog/<post>/index.md` | Blog posts: one folder per post, with its images. The folder name is the URL (`/blog/<post>`). See *Adding a blog post*. The older posts are single `.mdx` files |
| `src/styles/global.css` | Colour tokens for both themes, panels, motion, blog prose styles |
| `src/layouts/Base.astro` | `<head>`, SEO tags, and the script for reveal, header, menu, scrollspy and motion pausing |
| `src/components/` | Header (with theme switch and Services menu), footer, `GridBackdrop` (page-wide animated grid), section heading, FAQ, marquee, `LinkCard`, `ScopeForm`; `asm/`, `services/` (icons, report tile), `workshops/` hold page visuals |
| `src/islands/` | Browser-side React: `Globe` (three.js), `TrackExplorer`, `LabDemo`, `EnquiryForm`, `ReportRequest` (sample report form) |
| `src/pages/api/contact.ts` | One endpoint for all forms (`kind`: asm, services, workshops, report) |
| `scripts/globe-points.ts` | Regenerates `public/globe/land.json`, the globe's continent dots |

## Adding a blog post

A post is a folder. There is no admin page, database or backend: add the folder, commit, deploy.

1. Copy `src/content/blog/_template/` to `src/content/blog/<url-slug>/`. The folder name is the post's URL, so
   `ai-services-nobody-listed/` becomes `/blog/ai-services-nobody-listed`. Only a-z, 0-9 and hyphens. A post is
   always `<url-slug>/index.md`: one folder level, a file called `index.md`. Anything else in `src/content/blog/` fails the build
   with a message saying so.
2. Put the post's images in that folder (PNG, JPEG, WebP or AVIF).
3. Fill in the front matter at the top of `index.md` and write the post below it, in Markdown.
4. Run `bun run build`. It stops with the file and line if something is wrong. To see the post, run `bun run dev` and open
   `http://localhost:4321/blog/<url-slug>`.
5. Commit the folder. The post goes live when that commit is deployed (Vercel builds `main`).

```yaml
---
title: "Post title"
author: "Author name"
date: "2027-01-07"                  # YYYY-MM-DD. Orders the list. It does not hold a post back: `draft` does
subtitle: "One line under the title." # optional
excerpt: "One or two sentences."      # optional; the list and search results use the opening words without it
tags: ["tag one", "tag two"]
readTime: "5 min read"              # optional
cover: ./cover.png                  # optional; a file in this folder, shown at the top of the post
coverAlt: "What the cover shows"    # required when there is a cover
shareImage: ./share.png             # optional; the link-preview picture, exactly 1200x630. Defaults to the cover
draft: true                         # true keeps the post out of the build. Delete the line (or use false) to publish
---
```

**Images.** Use Markdown: `![What the picture shows](./diagram.png)`. Alt text is required: the build fails on an image without
it. Astro makes web-sized copies of every image (the cover in three widths) and serves them from the site itself, so the
Content-Security-Policy needs no change. Don't put post images in `public/`. Keep the originals large enough
(for example 1600 px wide); they are not enlarged.

**Share image.** Link previews (`og:image`, `twitter:image`) use `shareImage`, else `cover`, else the site's `og.png`. A cover that
is not 1200x630 gets cropped by the sites that show previews, so add a `shareImage` for a clean preview.
The page title, description (the `excerpt`, else the opening words), canonical URL and the other `og:` and `twitter:` tags
come from the front matter. Every published post is in the sitemap.

**Drafts.** `draft: true` keeps a post out of the build: no page, no listing, no sitemap entry. `bun run dev` still shows it, marked
"draft". The build fails if a post is published with a cover but no `coverAlt`; a draft may still be missing it. One limit: the
images of a draft are still copied into the build, unlinked, under hashed file names. Keep a draft's images to ones you would be
content to see public.

**Checks on a post.** The build stops, naming the file and line, for: an image without alt text, a raw HTML tag (`<div>`,
`<img>`, `<script>`), a link starting with `javascript:`, a share image that is not 1200x630, and `coverImage`/`image` in a new post
(they have no alt text; use `cover` and `coverAlt`). HTML comments are fine. Code in fenced blocks (three backticks) or `inline
code` is not read; an indented code block is, so use fences. These checks catch mistakes and are not exact: odd Markdown (a fence indented four spaces, a link written with character codes) gets past them. They are not a security boundary:
posts are trusted files, and the commit is reviewed before it is deployed. (The site's CSP allows inline scripts, which is why
raw HTML is refused.)

The older posts are `.mdx` files that sit directly in `src/content/blog/` with a `coverImage` URL (Medium). They still work and
their file name is their URL. They are not checked by the rules above, and neither is any new `.mdx` file: write new posts as `index.md`.

`bun test` runs the tests, which include the post rules (`src/lib/blog-rules.ts`).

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
`vercel.json` pins the framework to Astro and the build to Bun. It also runs the functions in
Mumbai (`bom1`), because CERT-In's site often doesn't answer from outside India. Set `RESEND_API_KEY` in the Vercel
project's environment variables. The in-memory rate limit in the contact endpoint resets per
function instance.
