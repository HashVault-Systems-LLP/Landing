import { readFileSync } from "node:fs";
import { getCollection, type CollectionEntry } from "astro:content";
import { checkPostBody, checkPostData, checkShareImage, bodyLineOffset, isPublished } from "./blog-rules";

export type Post = CollectionEntry<"blog">;

/** Lines above the body in the post file, so an error points at the right line of the file. */
function lineOffset(path: string, body: string): number {
  try {
    return bodyLineOffset(readFileSync(path, "utf8"), body);
  } catch {
    return 0;
  }
}

/** All published posts, newest first. Drafts are left out of the build. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("blog", ({ data }) => isPublished(data, import.meta.env.DEV));
  // A post with an image missing alt text, raw HTML, a bad link or a wrongly sized share image stops the build here.
  for (const post of posts) {
    const path = post.filePath ?? post.id;
    checkPostData(path, post.data);
    checkPostBody(path, post.body ?? "", lineOffset(path, post.body ?? ""));
    checkShareImage(path, post.data.shareImage);
  }
  return posts.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** The older posts' cover: a full URL. Posts with a `cover` file use `post.data.cover` instead. */
export const coverOf = (post: Post) => post.data.coverImage ?? post.data.image;

/** The link-preview picture as an absolute URL: the share image, else the cover, else the older posts' cover URL. */
export function shareImageOf(post: Post, site: URL | undefined): string | undefined {
  const file = post.data.shareImage ?? post.data.cover;
  return file ? new URL(file.src, site).href : coverOf(post);
}

/** Front matter excerpt, or the opening words of the post with markdown stripped. */
export function excerptOf(post: Post, words = 24): string {
  if (post.data.excerpt) return post.data.excerpt;
  const text = (post.body ?? "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`]*`/g, "")
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/^#{1,6}\s.*$/gm, "")
    .replace(/^>\s*/gm, "")
    .replace(/[*_]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const list = text.split(" ");
  return list.length > words ? `${list.slice(0, words).join(" ")}…` : text;
}
