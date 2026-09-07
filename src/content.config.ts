import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

const pages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
})

const writings = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/writings" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
})

const jobs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/jobs" }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    from: z.coerce.number(),
    to: z.coerce.number().optional(),
    draft: z.boolean().default(false),
  }),
})

const certifications = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/certifications",
  }),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    credential: z.string(),
    certLink: z.string().url(),
    date: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
})

export const collections = {
  pages,
  writings,
  jobs,
  certifications,
}
