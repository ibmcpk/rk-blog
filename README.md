# rashidkhalid.pk

A small personal site: notes for students, ideas, and how learning works. Built with [Astro](https://astro.build), and published on GitHub Pages.

## Editing in Pages CMS

Open [Pages CMS](https://app.pagescms.org/) and select this repository and the branch you want to edit. `.pages.yml` describes the **Ideas**, **Notes** and **Who** editors. Changes need to reach `main` to publish. A draft is excluded from the site.

An idea has a short English paragraph in the Markdown body and a separate Urdu paragraph in the `urdu` field. The Urdu continues the thought, rather than translating it. The site sets it in Noto Nastaliq Urdu.

Each note has a Markdown body. Write inline mathematics as `$...$` and display mathematics as `$$...$$`; the site builds a PDF from the same text. The PDF renderer supports paragraphs, headings, lists, tables, links and LaTeX mathematics. Keep filenames flat and use lowercase hyphenated names. An optional uploaded PDF overrides the generated PDF; when using one, update the upload separately if the text changes. For an uploaded PDF, the note page still contains the Markdown body.

## Editing files directly

Ideas live in `src/content/ideas/`, notes in `src/content/notes/`, and the Who page text in `src/data/who.json`. See existing files for frontmatter. `subject` must be one of `MYP Maths`, `MYP Physics`, `Maths AA`, `DP Physics`, `Chemistry` or `Study`. Lower `order` values appear first within a subject. To upload a PDF, place it under `public/uploads/` and set `file: "/uploads/name.pdf"` in the note frontmatter.

The PDFs in `public/generated-notes/` are generated locally at dev/build time and are not committed. `scripts/generate-pdfs.mjs` uses MathJax and Typst; no separate LaTeX installation is needed. Formulae in the PDFs are vector graphics, so use the web version for selectable mathematical text. The booklets are independent revision aids, not official IB documents; check the current course and assessment requirements.

```bash
npm ci
npm run dev       # local preview; builds PDFs first
npm run pdfs      # regenerate PDFs only
npm run build     # static site in dist/
npm run test      # build and check notes, quizzes and ideas
npm run check     # Astro types
npm run lint
npm run format
```

## Publishing

Every push to `main` builds and deploys with `.github/workflows/deploy.yml`. Set the custom domain once under repository **Settings → Pages → Custom domain**: `rashidkhalid.pk`. With Actions-based Pages, a repository `CNAME` file is ignored.

Set the domain on GitHub **before** changing the Cloudflare DNS records. Set these web records to **DNS only** (grey cloud):

| Type  | Name | Content          |
| ----- | ---- | ---------------- |
| A     | @    | 185.199.108.153  |
| A     | @    | 185.199.109.153  |
| A     | @    | 185.199.110.153  |
| A     | @    | 185.199.111.153  |
| CNAME | www  | ibmcpk.github.io |

Leave email records (MX and SPF) alone. GitHub's certificate can take time to issue. Root-relative links are intended for the custom domain, not the temporary project URL.

## Credits

Started from [AstroPaper](https://github.com/satnaing/astro-paper) (MIT). Typefaces: Source Serif 4, IBM Plex Mono and Noto Nastaliq Urdu, self-hosted through Fontsource. Mathematics: KaTeX on the site; MathJax and Typst for PDFs.
