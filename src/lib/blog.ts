import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection("blog")).sort((a, b) =>
    b.data.date.localeCompare(a.data.date),
  );
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const coverOf = (post: Post) => post.data.coverImage ?? post.data.image;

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
