// Run with `bun test`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { checkPostBody, checkPostData, checkShareImage, bodyLineOffset, isPublished, postId } from "./blog-rules";

// ---- where a post lives

test("postId: a folder post and an older .mdx post", () => {
  assert.equal(postId("ai-services/index.md"), "ai-services");
  assert.equal(postId("01-mcp-under-attack.mdx"), "01-mcp-under-attack");
  assert.equal(postId("welcome-to-hashvault-community.mdx"), "welcome-to-hashvault-community");
});

test("postId: anything else is refused, saying where a post goes", () => {
  for (const entry of ["my-post.md", "my-post/post.md", "a/b/index.md", "my-post/index.mdx", "index.md", "notes/readme.md"]) {
    assert.throws(() => postId(entry), /a post is src\/content\/blog\/<slug>\/index\.md/, entry);
  }
});

test("postId: the slug is the URL, so it may only use a-z, 0-9 and hyphens", () => {
  for (const entry of ["My Post/index.md", "Upper/index.md", "under_score/index.md", "-lead/index.md", "Old.mdx", "index.mdx"]) {
    assert.throws(() => postId(entry), /URL slug/, entry);
  }
});

test("isPublished: drafts only show in dev", () => {
  assert.equal(isPublished({ draft: false }, false), true);
  assert.equal(isPublished({ draft: true }, false), false);
  assert.equal(isPublished({ draft: true }, true), true);
});

test("bodyLineOffset: finds where the body starts in the file, whatever blank lines sit before it", () => {
  // Astro hands over the body without the blank line after the front matter.
  assert.equal(bodyLineOffset("---\ntitle: x\n---\n\nOne.\n\n![](a)\n", "One.\n\n![](a)\n"), 4);
  assert.equal(bodyLineOffset("---\ntitle: x\n---\nOne.\n", "One.\n"), 3);
  assert.equal(bodyLineOffset("One.\nTwo.", "One.\nTwo."), 0);
  // The same words in the front matter do not confuse it.
  assert.equal(bodyLineOffset('---\nexcerpt: "One."\n---\n\nOne.', "One."), 4);
  assert.equal(bodyLineOffset("---\nx: 1\n---\n\nText", "not in the file"), 3);
});

// ---- the body of a Markdown post

const ok = (body: string) => checkPostBody("src/content/blog/p/index.md", body);
const bad = (body: string, message: RegExp) => assert.throws(() => ok(body), message);

test("checkPostBody: images with alt text, links, lists and HTML comments pass", () => {
  ok("Text.\n\n![A diagram of the flow](./a.png)\n\n[link](https://x.com) and <https://x.com/auto> and a < b\n\n- a\n- b\n\n<!-- note -->\n");
  ok('![A diagram](./a.png "a title")\n\n![Alt with `code`](./a.png)\n\n![Two [nested] brackets](./a.png)');
});

test("checkPostBody: an image with empty or blank alt text stops the build, naming the file and line", () => {
  bad("one\n\n![](./a.png)\n", /index\.md, line 3: image !\[\]\(\.\/a\.png\) has no alt text/);
  bad("![   ](./a.png)", /no alt text/);
});

test("checkPostBody: alt text that shows nothing counts as empty", () => {
  bad("![&nbsp;](./a.png)", /no alt text/);
  bad("![\u200b](./a.png)", /no alt text/);
  bad("![\u00a0 ](./a.png)", /no alt text/);
  ok("![&amp;](./a.png)");
  ok("![&copy; HashVault](./a.png)");
});

test("checkPostBody: reference-style images need alt text too", () => {
  bad("![][pic]\n\n[pic]: ./a.png", /no alt text/);
  ok("![A diagram][pic]\n\n[pic]: ./a.png");
});

test("checkPostBody: the line number counts the front matter when given its length", () => {
  assert.throws(() => checkPostBody("p/index.md", "one\n\n![](./a.png)\n", 10), /line 13:/);
});

test("checkPostBody: raw HTML stops the build", () => {
  bad('Text <img src="/x.png"> more', /line 1: raw HTML is not allowed in a post \(found <img src="\/x\.png">\)/);
  bad("a\n\n<script>alert(1)</script>", /line 3: raw HTML/);
  bad("<br/>", /raw HTML/);
  bad('<div class="x">', /raw HTML/);
  bad("x<y>z", /raw HTML/);
  bad("<svg:script>x</svg:script>", /raw HTML/);
});

test("checkPostBody: links to javascript: stop the build", () => {
  bad("[x](javascript:alert(1))", /may not start with javascript:/);
  bad("[x]( JavaScript:alert(1))", /javascript:/);
  bad("<javascript:alert(1)>", /javascript:/);
  bad("[x][r]\n\n[r]: javascript:alert(1)", /javascript:/);
  bad("[x](vbscript:msgbox)", /javascript: or vbscript:/);
  ok("[ok](https://example.com) [mail](mailto:a@b.com) [here](#heading) [rel](../other) javascript is a word");
});

test("checkPostBody: code samples are not read as images, HTML or links", () => {
  ok("```html\n<div><img src=x></div>\n```\n\nUse `<b>` and `![](x)` like this.\n\n~~~\n![](y)\n~~~\n");
  ok("````\n```\n<div>\n```\n````\n\n`` a ` <b> ``\n\n```js\n[x](javascript:1)\n```\n");
  ok("> ```\n> <div>\n> ```\n\n- item\n\n  ```\n  <div>\n  ```\n");
});

test("checkPostBody: HTML comments may hold tags and images", () => {
  ok("<!-- <script>x</script> and ![](x.png) -->\n\n<!--\nmore <div>\n-->\n");
});

test("checkPostBody: backticks that do not open code do not hide what follows (cases found in review)", () => {
  // Triple backticks in the middle of a line are not a fence.
  bad("Type ``` here.\n\n<script>alert(1)</script>\n\nand ``` there.", /line 3: raw HTML/);
  bad("a ~~~ b\n\n<script>x</script>\n\nc ~~~ d", /raw HTML/);
  // An escaped backtick does not start a code span.
  bad("Use \\`<script>alert(1)</script>\\` x", /raw HTML/);
  // A code span does not run across paragraphs.
  bad("An unclosed ` tick\n\n<div>\n\nand `another`", /raw HTML/);
});

test("checkPostBody: a code fence that is never closed is reported, with its line", () => {
  bad("Text\n\n```js\nconst x = 1;\n\nMore text, no closing fence", /line 3: this code fence is never closed/);
  ok("```js\nconst x = 1;\n```\n\ndone");
});

test("checkPostBody: files with Windows line endings read the same", () => {
  ok("Text\r\n\r\n```html\r\n<div>\r\n\r\n<b>x</b>\r\n```\r\n\r\n![A picture](./a.png)\r\n");
  assert.throws(() => ok("Text\r\n\r\n![](./a.png)\r\n"), /line 3: image/);
  assert.throws(() => ok("Text\r\n\r\n<div>\r\n"), /line 3: raw HTML/);
});

test("checkPostBody: ordinary prose with < and > in it is not HTML", () => {
  ok("Loop while i<n (the length) and j > 0 holds, so a < b > c, 3 -> 4, <3 and x<y, z>w.");
  ok("Compare a < b with c > d; use `Vec<String>` in Rust.\n\n| a | b |\n|---|---|\n| 1 < 2 | 3 > 2 |\n\nA footnote[^1].\n\n[^1]: Done.");
  bad("Use Vec<String> here", /raw HTML/);
  bad('<a href="x" onclick=\'y\'>x</a>', /raw HTML/);
});

test("checkPostBody: JavaScript as a word, a title or a footnote is not a link", () => {
  ok("[^1]: JavaScript: The Good Parts\n\n- Note]: javascript: is blocked here\n\nJavaScript: a language.");
});

test("checkPostBody: the older .mdx posts are not checked", () => {
  checkPostBody("src/content/blog/old.mdx", "![](x) <div> [x](javascript:1)");
});

test("checkPostData: new posts use cover + coverAlt, not the URL fields of the older posts", () => {
  checkPostData("p/index.md", {});
  checkPostData("old.mdx", { coverImage: "https://miro.medium.com/x.png" });
  assert.throws(() => checkPostData("p/index.md", { coverImage: "https://x/y.png" }), /use `cover: \.\/file\.png`/);
  assert.throws(() => checkPostData("p/index.md", { image: "/y.png" }), /coverAlt/);
});

test("checkShareImage: only exactly 1200x630 (or no share image) passes", () => {
  checkShareImage("p/index.md", undefined);
  checkShareImage("p/index.md", { width: 1200, height: 630 });
  assert.throws(() => checkShareImage("p/index.md", { width: 1600, height: 900 }), /p\/index\.md: shareImage must be exactly 1200x630 pixels, but it is 1600x900/);
  assert.throws(() => checkShareImage("p/index.md", { width: 1200, height: 628 }), /1200x628/);
});
