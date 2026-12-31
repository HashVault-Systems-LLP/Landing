---
# To add a post: copy this whole _template folder to src/content/blog/<url-slug>/ (the folder name is the URL:
# /blog/<url-slug>), put the post's images in it, fill this in and delete the comments. README.md has the full steps.
title: "The post title"
author: "Author name"
date: "2027-01-07"                  # YYYY-MM-DD. It orders the list; it does not hold the post back (draft does)
subtitle: "One line under the title."   # optional
excerpt: "One or two sentences for the list and for search results."   # optional; the opening words are used without it
tags: ["tag one", "tag two"]
readTime: "5 min read"              # optional
cover: ./cover.png                  # optional: an image file in this folder, shown at the top of the post
coverAlt: "Describe the cover for someone who can't see it."   # required whenever there is a cover
shareImage: ./share.png             # optional: the link-preview picture, exactly 1200x630. Without it the cover is used
draft: true                         # true keeps the post out of the build. Change to false (or delete the line) to publish
---

The post, in Markdown. Start with the opening paragraph: the title above is already the page heading.

## A heading

Text with **bold**, *italics* and [a link](https://example.com).

- A list
- Of things

![Alt text is required: say what the picture shows](./diagram.png)

```
code goes in fenced blocks
```

<!-- Raw HTML is refused in a post (comments like this one are fine). Images and links are plain Markdown. -->
