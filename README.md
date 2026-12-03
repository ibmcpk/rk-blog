# rashidkhalid.pk

The personal site of Rashid Khalid: one-page documents for students, a few
writings, and how learning works. Built with [Astro](https://astro.build) and
published with GitHub Pages.

## Adding a document

Create a file in `src/content/docs/`, for example `vectors-in-one-page.md`:

```md
---
title: "Vectors in one page"
description: "One line that says what the page is for."
subject: "Maths AA" # Maths AA | MYP Maths | Chemistry | Study
level: "DP"
order: 10 # position within the subject; lower comes first
updated: 2026-12-03
---

Ordinary Markdown. Mathematics: `$...$` on a line, `$$...$$` on its own.
```

A margin note goes at the end of a paragraph:

```html
<span class="sidenote" role="note">A short aside.</span>
```

To attach a PDF, put it in `public/files/` and add `file: "/files/vectors.pdf"`
to the frontmatter. The Documents page then links straight to the file.

Add `draft: true` to keep a page out of the published site.

## Adding a writing

Create a file in `src/content/blog/` with `title`, `description` and
`pubDatetime`. Use `.mdx` instead of `.md` if the piece needs a component, as
`how-learning-works.mdx` does for its figure.

## Working on it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run check    # types
npm run format   # prettier
```

## Publishing

Every push to `main` builds the site with GitHub Actions
(`.github/workflows/deploy.yml`) and publishes it to GitHub Pages.

The custom domain is set once in the repository, under **Settings → Pages →
Custom domain**: `rashidkhalid.pk`. (With an Actions-based site, a `CNAME`
file in the repository is ignored, so there is none here.)

DNS is on Cloudflare. These are the web records — all set to **DNS only**
(grey cloud), because GitHub Pages cannot issue its certificate behind
Cloudflare's proxy:

| Type  | Name | Content          |
| ----- | ---- | ---------------- |
| A     | @    | 185.199.108.153  |
| A     | @    | 185.199.109.153  |
| A     | @    | 185.199.110.153  |
| A     | @    | 185.199.111.153  |
| CNAME | www  | ibmcpk.github.io |

Set the domain on GitHub first, then change the records. GitHub checks the DNS
and issues the certificate, which can take a few minutes and occasionally up
to an hour.

The email records (MX, SPF) are left alone.

## Credits

Started from [AstroPaper](https://github.com/satnaing/astro-paper) (MIT).
Typefaces: Source Serif 4 and IBM Plex Mono, self-hosted through Fontsource.
Mathematics: KaTeX.
