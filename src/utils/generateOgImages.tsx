import { readFile } from "node:fs/promises";
import path from "node:path";
import satori, { type SatoriOptions } from "satori";
import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

// Satori needs static font files. They are read from the installed
// @fontsource package, so the build never has to reach the network. The path
// is taken from the working directory (the project root) because the bundled
// module no longer lives next to node_modules.
const fontDir = path.join(
  process.cwd(),
  "node_modules/@fontsource/source-serif-4/files"
);
const [regular, semibold] = await Promise.all([
  readFile(path.join(fontDir, "source-serif-4-latin-400-normal.woff")),
  readFile(path.join(fontDir, "source-serif-4-latin-600-normal.woff")),
]);

const options: SatoriOptions = {
  width: 1200,
  height: 630,
  embedFont: true,
  fonts: [
    {
      name: "Source Serif 4",
      data: regular,
      weight: 400,
      style: "normal",
    },
    {
      name: "Source Serif 4",
      data: semibold,
      weight: 600,
      style: "normal",
    },
  ],
};

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImageForPost(post: CollectionEntry<"ideas">) {
  const svg = await satori(postOgImage(post), options);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite() {
  const svg = await satori(siteOgImage(), options);
  return svgBufferToPngBuffer(svg);
}
