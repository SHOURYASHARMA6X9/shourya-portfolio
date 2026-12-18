---
title: "Hello, world"
description: "Why I started this site, what I plan to write about, and how it works under the hood."
pubDate: 2026-12-10
tags: ["Meta", "Writing"]
---

Welcome to my new home on the internet. After years of scattering notes across random folders and half-finished documents, I finally decided to build a place where everything can live together: a blog for the things I'm learning and a portfolio for the things I'm building.

## Why a personal site?

Social platforms come and go, and their feeds are designed for scrolling, not for thinking. A personal site is different — it's slow in the best way. Posts stay put, links keep working, and I get to decide how things look and read.

> Writing is thinking on paper. Publishing it is thinking in public.

## What you can expect

- **Notes and essays** on whatever I'm learning at the moment.
- **Project write-ups** — what I built, what broke, and what I'd do differently.
- **Reading lists** and short collections of links worth keeping.

## How this site works

This site is built with [Astro](https://astro.build) and plain CSS. Posts are just Markdown files in a folder, which means publishing is as simple as writing a file and pushing it to GitHub. Every push rebuilds and redeploys the site automatically.

```bash
# writing a new post looks like this
echo "---\ntitle: My new post\n---\nHello!" > src/content/posts/my-new-post.md
git add . && git commit -m "New post" && git push
```

That's it. If you'd like to say hello, the [about page](/about/) has the details.
