import { SITE } from "@config";
import { defineCollection, z } from "astro:content";

const ideas = defineCollection({
  type: "content",
  schema: z.object({
    author: z.string().default(SITE.author),
    pubDatetime: z.coerce.date(),
    modDatetime: z.coerce.date().optional().nullable(),
    title: z.string(),
    draft: z.boolean().optional(),
    description: z.string(),
    canonicalURL: z.string().optional(),
    urdu: z.string(),
  }),
});

const notes = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    subject: z.enum([
      "MYP Maths",
      "MYP Physics",
      "Maths AA",
      "DP Physics",
      "Chemistry",
      "Study",
    ]),
    level: z.string(),
    order: z.number().default(100),
    updated: z.coerce.date(),
    draft: z.boolean().optional(),
    // Optional uploaded PDF overrides the generated PDF.
    file: z.string().optional(),
  }),
});

const apples = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { ideas, notes, apples };
