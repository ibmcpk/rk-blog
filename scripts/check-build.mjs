import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";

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
  assert.match(page, /Recall quiz/);
  assert.match(page, /Check your recall/);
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
