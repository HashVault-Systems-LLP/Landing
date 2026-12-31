import { existsSync } from "node:fs";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { postId } from "./lib/blog-rules";

// A post is a folder, src/content/blog/<slug>/, holding index.md and its images. The folder name is the URL
// (/blog/<slug>). The older posts are single .mdx files whose file name is the URL, and still work. A folder or
// file starting with an underscore (the _template) is not a post. The `slug` some older posts carry from Medium
// is ignored so existing links keep working.
const blog = defineCollection({
  loader: glob({
    pattern: ["**/*.{md,mdx}", "!**/_*", "!**/_*/**"],
    base: "./src/content/blog",
    generateId: ({ entry }) => {
      const id = postId(entry);
      // foo.mdx and foo/index.md would both be /blog/foo, and one would silently win.
      const other = entry.endsWith(".mdx") ? `${id}/index.md` : `${id}.mdx`;
      if (existsSync(`./src/content/blog/${other}`)) throw new Error(`${entry} and ${other} would both be /blog/${id}. Keep one of them.`);
      return id;
    },
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        subtitle: z.string().optional(),
        author: z.string(),
        // YYYY-MM-DD: the list is sorted on it. It does not hold a post back; `draft` does.
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "date must look like 2027-01-07"),
        tags: z.array(z.string()).default([]),
        excerpt: z.string().optional(),
        // The cover: an image file in the post's folder, shown at the top of the post. It needs `coverAlt`.
        cover: image().optional(),
        coverAlt: z.string().trim().min(1).optional(),
        // The picture in link previews (og:image, twitter:image). Exactly 1200x630 (checked in lib/blog.ts, once the
        // image is read). Without it, the cover is used.
        shareImage: image().optional(),
        // true keeps the post out of the build (it still shows in `bun run dev`).
        draft: z.boolean().default(false),
        // The older posts: a full URL (Medium).
        coverImage: z.string().optional(),
        image: z.string().optional(),
        readTime: z.string().optional(),
        // Medium original, used as the canonical URL so search engines don't see duplicates.
        originalUrl: z.string().optional(),
      })
      // A draft may still be missing it; a post that goes out may not.
      .refine((p) => p.draft || !p.cover || p.coverAlt, {
        message: "coverAlt is required when a post has a cover: describe the picture for people who can't see it",
        path: ["coverAlt"],
      }),
});

// HashVault's take on an item in the threat feed (/threats). `cve` or `url` says which item.
const takes = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/takes" }),
  schema: z
    .object({
      title: z.string(),
      cve: z.string().regex(/^CVE-\d{4}-\d{4,}$/).optional(),
      url: z.url({ protocol: /^https$/ }).optional(),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      // The list it joins once its item has left the feed.
      topic: z.enum(["ai", "research"]),
    })
    .refine((t) => t.cve || t.url, "A take needs a cve or a url"),
});

export const collections = { blog, takes };
