import { SITE } from "@config";
import { defineCollection, z } from "astro:content";

/** Writings: short pieces, in order of date. */
const blog = defineCollection({
  type: "content",
  schema: z.object({
    author: z.string().default(SITE.author),
    pubDatetime: z.date(),
    modDatetime: z.date().optional().nullable(),
    title: z.string(),
    draft: z.boolean().optional(),
    description: z.string(),
    canonicalURL: z.string().optional(),
  }),
});

/** Documents: one-page notes for students, grouped by subject. */
const docs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    subject: z.enum(["Maths AA", "MYP Maths", "Chemistry", "Study"]),
    level: z.string(),
    order: z.number().default(100),
    updated: z.date(),
    draft: z.boolean().optional(),
    // Optional path to a file in public/, e.g. "/files/argand-plane.pdf".
    // When set, the Documents page links straight to the file.
    file: z.string().optional(),
  }),
});

export const collections = { blog, docs };
