// One Markdown source per note: render the same content to downloadable PDFs.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { PDFDocument, rgb } from "pdf-lib";

const require = createRequire(import.meta.url);
const { NodeCompiler } = require("@myriaddreamin/typst-ts-node-compiler");
const { mathjax } = require("mathjax-full/js/mathjax.js");
const { TeX } = require("mathjax-full/js/input/tex.js");
const { SVG } = require("mathjax-full/js/output/svg.js");
const { AllPackages } = require("mathjax-full/js/input/tex/AllPackages.js");
const { liteAdaptor } = require("mathjax-full/js/adaptors/liteAdaptor.js");
const { RegisterHTMLHandler } = require("mathjax-full/js/handlers/html.js");
const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const math = mathjax.document("", {
  InputJax: new TeX({ packages: AllPackages }),
  OutputJax: new SVG({ fontCache: "none" }),
});
const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMath);
const root = process.cwd();
const scratch = path.join(root, "node_modules/.cache/rk-note-pdf");
const output = path.join(root, "public/generated-notes");
fs.rmSync(scratch, { recursive: true, force: true });
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(scratch, { recursive: true });
fs.mkdirSync(output, { recursive: true });
// Tinos is a metrically compatible substitute for the proprietary Times New Roman.
const fontRoot = path.join(root, "node_modules/@expo-google-fonts/tinos");
const fontPaths = [
  "400Regular",
  "400Regular_Italic",
  "700Bold",
  "700Bold_Italic",
].map(dir => path.join(fontRoot, dir));
const compiler = NodeCompiler.create({
  workspace: scratch,
  fontArgs: [{ fontPaths }],
});
const text = value => `#text(${JSON.stringify(value)})`;
let count = 0;
function equation(latex, display = false) {
  const container = adaptor.outerHTML(math.convert(latex, { display }));
  if (container.includes('data-mml-node="merror"'))
    throw new Error(`Invalid TeX: ${latex}`);
  let svg = container.match(/<svg[\s\S]*<\/svg>/)?.[0];
  if (!svg) throw new Error(`Cannot render math: ${latex}`);
  const width = Number(svg.match(/width="([\d.]+)ex"/)?.[1]);
  const height = Number(svg.match(/height="([\d.]+)ex"/)?.[1]);
  if (!width || !height) throw new Error(`Missing math dimensions: ${latex}`);
  svg = svg
    .replace(/width="[\d.]+ex"/, `width="${width * 8}px"`)
    .replace(/height="[\d.]+ex"/, `height="${height * 8}px"`)
    .replaceAll("currentColor", "#000000");
  const name = `math-${count++}.svg`;
  fs.writeFileSync(path.join(scratch, name), svg);
  const w = Math.min(width * 5.55, 410).toFixed(2);
  // A bounded box keeps long display equations inside the printable area.
  return display
    ? `#align(center)[#image("${name}", width: ${w}pt)]\n`
    : `#box(baseline: 25%, image("${name}", width: ${w}pt))`;
}
function inline(node) {
  switch (node.type) {
    case "text":
      return text(node.value);
    case "inlineMath":
      return equation(node.value);
    case "emphasis":
      return `#emph[${node.children.map(inline).join("")}]`;
    case "strong":
      return `#strong[${node.children.map(inline).join("")}]`;
    case "inlineCode":
      return text(node.value);
    case "link":
      return `#link(${JSON.stringify(node.url)})[${node.children.map(inline).join("")}]`;
    case "break":
      return "#linebreak()";
    case "html":
      return "";
    default:
      return (node.children || []).map(inline).join("");
  }
}
function block(node) {
  switch (node.type) {
    case "heading":
      return `#block(above: 0.8em, below: 0.35em, sticky: true)[#strong[${node.children.map(inline).join("")}]]\n`;
    case "paragraph":
      return `${node.children.map(inline).join("")}\n\n`;
    case "math":
      return equation(node.value, true) + "\n";
    case "list":
      return (
        node.children
          .map((item, i) => {
            const label = node.ordered ? `${(node.start || 1) + i}. ` : "• ";
            return `#block(width: 100%, above: 5pt, below: 5pt)[${text(label)}${item.children.map(block).join("")}]\n#v(4pt)\n`;
          })
          .join("") + "\n"
      );
    case "table": {
      const columns = node.children[0].children.length;
      const cells = node.children.flatMap((row, rowIndex) =>
        row.children.map(
          cell =>
            `[${rowIndex === 0 ? "#strong[" : ""}${cell.children.map(inline).join("")}${rowIndex === 0 ? "]" : ""}]`
        )
      );
      return `#table(columns: (${Array(columns).fill("1fr").join(", ")}), inset: 6pt, stroke: 0.4pt + luma(75%), ${cells.join(", ")})\n\n`;
    }
    case "thematicBreak":
      return "#line(length: 100%, stroke: 0.5pt + luma(75%))\n";
    case "html":
      return "";
    default:
      return (node.children || []).map(block).join("");
  }
}
// A restrained vector mark in the top margin: a single nuqta within an
// eightfold geometric arch. The body starts one inch down, below the mark.
async function brandPdf(bytes) {
  const pdf = await PDFDocument.load(bytes);
  for (const page of pdf.getPages()) {
    const x = page.getWidth() - 122;
    const top = page.getHeight() - 20;
    const green = rgb(0.31, 0.46, 0.39);
    const geometry = {
      x,
      y: top,
      scale: 0.32,
      borderColor: green,
      borderWidth: 0.8,
      borderOpacity: 0.7,
    };
    page.drawSvgPath(
      "M 10 94 L 10 45 C 10 27 27 18 50 5 C 73 18 90 27 90 45 L 90 94",
      geometry
    );
    page.drawSvgPath(
      "M 15 94 L 15 46 C 15 31 29 23 50 11 C 71 23 85 31 85 46 L 85 94",
      { ...geometry, borderWidth: 0.5, borderOpacity: 0.45 }
    );
    page.drawSvgPath(
      "M 50 25 L 56 38 L 69 32 L 63 45 L 76 51 L 63 57 L 69 70 L 56 64 L 50 77 L 44 64 L 31 70 L 37 57 L 24 51 L 37 45 L 31 32 L 44 38 Z",
      { ...geometry, borderWidth: 0.5, borderOpacity: 0.55 }
    );
    page.drawCircle({
      x: x + 16,
      y: top - 16.32,
      size: 1.15,
      color: green,
      opacity: 0.9,
    });
  }
  return pdf.save();
}

// Word 2003's Normal style: a white A4 page, black 12 pt serif type and
// classic Word margins. Tinos provides Times-compatible metrics without
// requiring a licensed Microsoft font on the build machine.
const preamble = `#set page(paper: "a4", margin: (x: 1.25in, y: 1in), footer: context [#align(left)[#link("https://rashidkhalid.pk")[rashidkhalid.pk]#h(1fr)#if counter(page).final().first() > 1 [#counter(page).display()]]])
#set text(font: "Tinos", size: 12pt, fill: black)
#set par(leading: 0.65em, justify: false)
`;
const readCollection = name =>
  fs
    .readdirSync(path.join(root, `src/content/${name}`))
    .filter(f => f.endsWith(".md"));
const notes = new Map();
for (const file of readCollection("notes")) {
  const { data, content } = matter.read(
    path.join(root, "src/content/notes", file)
  );
  notes.set(path.parse(file).name, data);
  if (data.draft || data.file) continue;
  const tree = parser.parse(content);
  const typst = `${preamble}#strong[${text(data.title)}]\n\n${tree.children.map(block).join("\n")}`;
  const filename = path.join(scratch, `${path.parse(file).name}.typ`);
  fs.writeFileSync(filename, typst);
  const pdf = await brandPdf(compiler.pdf({ mainFilePath: filename }));
  fs.writeFileSync(path.join(output, `${path.parse(file).name}.pdf`), pdf);
  console.log(`Note PDF: ${file}`);
}
for (const file of readCollection("apples")) {
  const slug = path.parse(file).name;
  const note = notes.get(slug);
  if (!note) throw new Error(`Apple ${file} has no matching note.`);
  const { data, content } = matter.read(
    path.join(root, "src/content/apples", file)
  );
  if (data.draft || note.draft) continue;
  const tree = parser.parse(content);
  const answerIndexes = tree.children
    .map((node, index) =>
      node.type === "heading" &&
      node.depth === 2 &&
      node.children.map(n => n.value || "").join("") === "Answer key"
        ? index
        : -1
    )
    .filter(index => index >= 0);
  if (answerIndexes.length !== 1 || answerIndexes[0] === 0)
    throw new Error(
      `Apple ${file} needs exactly one Answer key heading after the questions.`
    );
  const index = answerIndexes[0];
  const questions = tree.children.slice(0, index).map(block).join("\n");
  const answers = tree.children.slice(index).map(block).join("\n");
  const typst = `${preamble}#strong[${text(data.title)}]\n\n${questions}\n#pagebreak()\n#strong[${text(data.title)}]\n\n${answers}`;
  const filename = path.join(scratch, `${slug}-apple.typ`);
  fs.writeFileSync(filename, typst);
  const pdf = compiler.pdf({ mainFilePath: filename });
  const document = await PDFDocument.load(pdf);
  if (document.getPageCount() !== 2)
    throw new Error(
      `Apple ${file} must have exactly two pages, got ${document.getPageCount()}. Shorten its content.`
    );
  fs.writeFileSync(path.join(output, `${slug}-apple.pdf`), await brandPdf(pdf));
  console.log(`Apple PDF: ${file}`);
}
