# Shourya Sharma — Personal Blog & Portfolio

A minimal, editorial-style personal site built with [Astro](https://astro.build). Write posts in Markdown, push to GitHub, and Vercel rebuilds and deploys the site automatically.

## Quick start

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
├── consts.ts              # site title, description, social links
├── content.config.ts      # schemas for posts & projects
├── content/
│   ├── posts/             # blog posts (.md)
│   └── projects/          # portfolio projects (.md)
├── components/            # Header, Footer, cards, theme toggle
├── layouts/BaseLayout.astro
├── pages/
│   ├── index.astro        # home
│   ├── blog/              # post list + [id] post pages
│   ├── projects.astro     # portfolio
│   ├── about.astro
│   ├── tags/[tag].astro   # posts filtered by tag
│   ├── rss.xml.js         # RSS feed
│   └── 404.astro
├── styles/global.css      # design tokens + all styles
└── utils.ts               # date formatting, reading time, tag slugs
```

## Writing a new post

Create a Markdown file in `src/content/posts/`, e.g. `my-new-post.md`:

```md
---
title: "My new post"
description: "One sentence shown in previews and search results."
pubDate: 2026-12-20
tags: ["Notes"]
draft: false
---

Your content here...
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Post title |
| `description` | yes | Shown in lists, meta tags, RSS |
| `pubDate` | yes | `YYYY-MM-DD` |
| `updatedDate` | no | `YYYY-MM-DD` |
| `tags` | no | Array of strings |
| `draft` | no | `true` hides it in production builds |

The file name becomes the URL: `my-new-post.md` → `/blog/my-new-post/`.

## Adding a project

Create a file in `src/content/projects/`, e.g. `my-project.md`:

```md
---
title: "My Project"
description: "What it is and why it matters."
year: 2026
tags: ["Web", "Open Source"]
featured: true
order: 4
link: "https://example.com"
repo: "https://github.com/you/repo"
---

Optional longer notes about the project.
```

`featured: true` shows it on the home page (up to 3). `link` and `repo` are optional.

## Customizing

- **Site title / description / social links:** edit `src/consts.ts`.
- **Home page intro & About page:** edit `src/pages/index.astro` and `src/pages/about.astro`.
- **Colors, fonts, spacing:** edit the CSS variables at the top of `src/styles/global.css`.
- **Production URL (for sitemap/RSS/OG tags):** edit `site` in `astro.config.mjs` once you know your Vercel URL or custom domain.

The three sample posts and three sample projects are placeholders — replace or delete them.

## Auto-deploy with GitHub + Vercel

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Initial site"
   git push -u origin main
   ```

2. **Import in Vercel**
   - Go to <https://vercel.com/new> and sign in with GitHub.
   - Select the `shourya-portfolio` repository and click **Import**.
   - Framework preset: **Astro** (auto-detected). Build command `npm run build`, output directory `dist`.
   - Click **Deploy**.

3. **Done.** Every push to `main` triggers a production deploy; pull requests get preview URLs.

### Publishing loop

```bash
# 1. write a post
$EDITOR src/content/posts/my-new-post.md
# 2. publish
git add . && git commit -m "Add post: my new post" && git push
# 3. live in ~1 minute
```

### Custom domain (optional)

In Vercel: **Project → Settings → Domains → Add**, then follow the DNS instructions. Update `site` in `astro.config.mjs` to the new domain and push.
