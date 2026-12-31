// Rules for blog posts that don't need Astro, so `bun test` can check them.
//
// These checks catch mistakes (a picture without alt text, a stray HTML tag, a post in the wrong place). They are not
// a security boundary: posts are trusted files, and a founder reviews them in the commit before it is deployed.

const SLUG = /^[a-z0-9][a-z0-9-]*$/;

/**
 * The URL slug of a post, from its path under src/content/blog/. Throws, naming the file, when the path is not one
 * of the two places a post may live:
 *   "my-post/index.md"  -> "my-post"   a folder per post: the Markdown file and its images
 *   "my-post.mdx"       -> "my-post"   the older posts, one .mdx file each
 * The slug is the URL (/blog/my-post): a-z, 0-9 and hyphens.
 */
export function postId(entry: string): string {
  const parts = entry.split("/");
  const file = parts[parts.length - 1] ?? "";
  let id: string;
  if (parts.length === 1 && file.endsWith(".mdx")) {
    id = file.slice(0, -".mdx".length);
  } else if (parts.length === 2 && file === "index.md") {
    id = parts[0] ?? "";
  } else {
    throw new Error(`${entry}: a post is src/content/blog/<slug>/index.md, one folder with a file called index.md (put its images in the folder).`);
  }
  if (!SLUG.test(id) || id === "index") {
    throw new Error(`${entry}: the URL slug "${id}" may only use a-z, 0-9 and hyphens, for example my-first-post.`);
  }
  return id;
}

/** Drafts are kept out of the build. `astro dev` shows them so a post can be previewed. */
export const isPublished = (data: { draft: boolean }, dev: boolean): boolean => !data.draft || dev;

/**
 * How many lines of the post file come before the first line of `body` (the text Astro returns after the front
 * matter, which has its leading blank lines removed). Add it to a line number counted in `body` to get the file's line.
 */
export function bodyLineOffset(raw: string, body: string): number {
  const lines = raw.split("\n");
  const fmEnd = lines[0]?.trim() === "---" ? lines.findIndex((l, i) => i > 0 && l.trim() === "---") + 1 : 0;
  const start = lines.slice(0, fmEnd).join("\n").length;
  const at = raw.indexOf(body.slice(0, 80), start);
  return at < 0 ? fmEnd : raw.slice(0, at).split("\n").length - 1;
}

// Blank out text that is not Markdown prose, keeping the length and the line breaks, so the checks below read only
// the prose and report the right line.
const blank = (m: string) => m.replace(/[^\n]/g, " ");

/**
 * Fenced code blocks: a line starting with 3+ backticks or tildes, up to a line with at least as many of the same.
 * Returns the text with the blocks blanked, and the line (from 1) of a fence that is never closed, if any.
 */
function blankFences(body: string): { text: string; unclosed?: number } {
  let fence: { ch: string; len: number; line: number } | null = null;
  const text = body
    .split("\n")
    .map((l, i) => {
      const m = l.match(/^[ \t>]*(`{3,}|~{3,})(.*?)\r?$/);
      const mark = m?.[1];
      if (!fence) {
        if (m && mark && !(mark.startsWith("`") && (m[2] ?? "").includes("`"))) {
          fence = { ch: mark.charAt(0), len: mark.length, line: i + 1 };
          return blank(l);
        }
        return l;
      }
      if (m && mark && mark.startsWith(fence.ch) && mark.length >= fence.len && (m[2] ?? "").trim() === "") fence = null;
      return blank(l);
    })
    .join("\n");
  return fence ? { text, unclosed: (fence as { line: number }).line } : { text };
}

/** Inline code: a run of backticks to the next run of the same length, within one paragraph. `\`` is not a run. */
const blankInlineCode = (t: string) => t.replace(/(?<![\\`])(`+)(?!`)(?:(?!\n[ \t]*\n)[\s\S])*?(?<!`)\1(?!`)/g, blank);

const blankComments = (t: string) => t.replace(/<!--[\s\S]*?-->/g, blank);

const lineOf = (text: string, index: number) => text.slice(0, index).split("\n").length;

/**
 * Checks the body of a Markdown (.md) post and throws, naming the file and line, when:
 *  - an image has no alt text: `![](./photo.png)`. Alt text is required.
 *  - it has raw HTML tags. Posts are Markdown only. HTML comments and <https://…> links are fine.
 *  - a link goes to a `javascript:` or `vbscript:` address.
 * Code (fenced blocks and `inline`) and HTML comments are not read. Write code in fenced blocks: an indented block
 * is read as text. Called when posts are loaded, so a bad post stops the build. The older .mdx posts are not checked.
 * `body` is the text after the front matter; `lineOffset` (see bodyLineOffset) makes the line numbers those of the file.
 */
export function checkPostBody(path: string, body: string, lineOffset = 0): void {
  if (!path.endsWith(".md")) return;
  const fences = blankFences(body);
  const text = blankComments(blankInlineCode(fences.text));
  const where = (index: number) => `${path}, line ${lineOffset + lineOf(text, index)}`;
  if (fences.unclosed) {
    throw new Error(`${path}, line ${lineOffset + fences.unclosed}: this code fence is never closed. End the code block with a line of ${"```"}.`);
  }

  for (const m of text.matchAll(/!\[([^\]]*)\](?:\([^)]*\)|\[[^\]]*\])/g)) {
    // `text` has code blanked out; read the alt from the original, which has the same length.
    const alt = body.slice(m.index + 2, m.index + 2 + (m[1] ?? "").length);
    const visible = alt.replace(/&(?:nbsp|ensp|emsp|thinsp|zwnj|zwj|#(?:160|8203|8204|8205|x[aA]0|x200[bBcCdD]));/g, "").replace(/[\s\u200b-\u200d\u2060\ufeff]/g, "");
    if (!visible) {
      throw new Error(`${where(m.index)}: image ${m[0]} has no alt text. Write what it shows between the brackets: ![what it shows](…)`);
    }
  }
  const tag = text.match(/<\/?[A-Za-z][\w:-]*(?:\s+[A-Za-z_:][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/);
  if (tag) {
    throw new Error(`${where(tag.index ?? 0)}: raw HTML is not allowed in a post (found ${tag[0].slice(0, 40)}). Use Markdown.`);
  }
  const script = text.match(/(?:\]\(\s*<?|^ {0,3}\[[^\]]+\]:\s*<?|<)\s*(?:javascript|vbscript):(?=\S)/im);
  if (script) {
    throw new Error(`${where(script.index ?? 0)}: a link may not start with javascript: or vbscript:. Use http(s), mailto, a relative path or #heading.`);
  }
}

/** A post in the new format sets `cover` and `coverAlt`; `coverImage` and `image` (a URL, no alt text) are for the older posts. */
export function checkPostData(path: string, data: { coverImage?: string | undefined; image?: string | undefined }): void {
  if (path.endsWith(".md") && (data.coverImage || data.image)) {
    throw new Error(`${path}: use \`cover: ./file.png\` with \`coverAlt\` instead of coverImage/image, which have no alt text.`);
  }
}

/** The link-preview picture must be exactly 1200x630, or social sites crop it. Throws, naming the file, when it isn't. */
export function checkShareImage(path: string, img: { width: number; height: number } | undefined): void {
  if (img && (img.width !== 1200 || img.height !== 630)) {
    throw new Error(`${path}: shareImage must be exactly 1200x630 pixels, but it is ${img.width}x${img.height}.`);
  }
}
