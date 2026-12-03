import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { PDFDocument } from "pdf-lib";

const html = path => readFileSync(`dist/${path}`, "utf8");
const notes = readdirSync("src/content/notes").filter(f => f.endsWith(".md"));
for (const file of notes) {
  const { data } = matter.read(`src/content/notes/${file}`);
  if (data.draft) continue;
  const slug = file.slice(0, -3);
  const pdf = data.file || `/generated-notes/${slug}.pdf`;
  assert.ok(
    html(`notes/${slug}/index.html`).includes(pdf),
    `${slug}: missing PDF link`
  );
  if (pdf.startsWith("/")) {
    assert.equal(
      readFileSync(`dist${pdf}`).subarray(0, 5).toString(),
      "%PDF-",
      `${slug}: invalid PDF`
    );
  }
}
for (const slug of [
  "myp-maths-formulas",
  "myp-physics-formulas",
  "dp-maths-aa-formulas",
  "dp-physics-formulas",
]) {
  assert.ok(existsSync(`dist/generated-notes/${slug}.pdf`));
  const page = html(`notes/${slug}/index.html`);
  const quizPath = `/generated-notes/${slug}-apple.pdf`;
  assert.ok(page.includes(quizPath), `${slug}: missing Apple download`);
  assert.ok(page.includes(`/notes/${slug}/apple/`));
  const apple = html(`notes/${slug}/apple/index.html`);
  for (const label of ["Multiple choice", "Fill in the blanks", "Answer key"])
    assert.ok(apple.includes(label));
  const pdf = await PDFDocument.load(readFileSync(`dist${quizPath}`));
  assert.equal(pdf.getPageCount(), 2, `${slug}: Apple must be two pages`);
  for (const p of pdf.getPages()) {
    assert.ok(
      Math.abs(p.getWidth() - 595.28) < 1 &&
        Math.abs(p.getHeight() - 841.89) < 1,
      `${slug}: not A4`
    );
  }
}
const parser = unified().use(remarkParse);
for (const file of readdirSync("src/content/ideas").filter(f =>
  f.endsWith(".md")
)) {
  const { data, content } = matter.read(`src/content/ideas/${file}`);
  if (data.draft) continue;
  assert.ok(data.urdu, `${file}: Urdu paragraph is missing`);
  const nodes = parser.parse(content).children;
  assert.equal(nodes.length, 1, `${file}: use one English paragraph`);
  assert.equal(nodes[0].type, "paragraph", `${file}: use a paragraph`);
  assert.match(
    html(`ideas/${file.slice(0, -3)}/index.html`),
    /lang="ur" dir="rtl"/
  );
}
assert.match(html("ideas/index.html"), /اِک نقطے وچ گل مکدی ہے/);
assert.ok(!existsSync("dist/notes/myp-criterion-b/index.html"));
console.log(
  `Checked ${notes.length} notes, four booklet quizzes, and bilingual ideas.`
);
