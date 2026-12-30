import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Posts keep their file names as URLs (/blog/01-mcp-under-attack), matching the previous site.
// The `slug` some posts carry from Medium is ignored so existing links keep working.
const blog = defineCollection({
  loader: glob({
    pattern: "*.mdx",
    base: "./src/content/blog",
    generateId: ({ entry }) => entry.replace(/\.mdx$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    author: z.string(),
    date: z.string(),
    tags: z.array(z.string()).default([]),
    excerpt: z.string().optional(),
    coverImage: z.string().optional(),
    image: z.string().optional(),
    readTime: z.string().optional(),
    // Medium original, used as the canonical URL so search engines don't see duplicates.
    originalUrl: z.string().optional(),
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
