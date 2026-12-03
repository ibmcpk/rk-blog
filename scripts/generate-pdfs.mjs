// One Markdown source per note: render the same content to downloadable PDFs.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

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
const compiler = NodeCompiler.create({ workspace: scratch });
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
    .replaceAll("currentColor", "#2b2825");
  const name = `math-${count++}.svg`;
  fs.writeFileSync(path.join(scratch, name), svg);
  const w = Math.min(width * 5.1, 430).toFixed(2);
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
      return `${node.children.map(n => n.value || "").join("") === "Recall quiz" ? "#pagebreak()\n" : ""}#heading(level: ${Math.min(node.depth, 3)})[${node.children.map(inline).join("")}]\n`;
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
for (const file of fs
  .readdirSync(path.join(root, "src/content/notes"))
  .filter(f => f.endsWith(".md"))) {
  const { data, content } = matter.read(
    path.join(root, "src/content/notes", file)
  );
  if (data.draft || data.file) continue;
  const tree = parser.parse(content);
  const typst = `#set page(paper: "a4", margin: (x: 22mm, y: 20mm), footer: context align(right)[#text(size: 8pt, fill: luma(45%))[Rashid Khalid · #counter(page).display()]])\n#set text(size: 11pt, fill: rgb("#2b2825"))\n#set par(leading: 0.9em, justify: false)\n#set heading(numbering: none)\n#text(size: 21pt, weight: "bold")[${text(data.title)}]\n\n#text(size: 10pt, fill: rgb("#2f6f66"))[${text(`${data.level} · ${data.subject} · rashidkhalid.pk`)}]\n\n${tree.children.map(block).join("\n")}`;
  const filename = path.join(scratch, `${path.parse(file).name}.typ`);
  fs.writeFileSync(filename, typst);
  try {
    const pdf = compiler.pdf({ mainFilePath: filename });
    fs.writeFileSync(path.join(output, `${path.parse(file).name}.pdf`), pdf);
    console.log(`PDF: ${file}`);
  } catch (error) {
    console.error(`Failed to compile ${file}:`, error);
    process.exitCode = 1;
  }
}
