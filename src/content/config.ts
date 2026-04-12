import { defineCollection, z } from "astro:content";

const blogSchema = z.object({
  title: z.string(),
  url: z.string(),
  subtitle: z.string().optional(),
  summary: z.string(),
  date: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  cardImage: z.string().optional(),
  heroImage: z.string().optional(),
  badge: z.string().optional(),
  heroTint: z.string().optional(),
  type: z.enum([
    "assistive-design",
    "ux-ui",
    "cad",
    "human-factors",
    "coding",
  ]),
  tags: z.array(z.string()).optional(),
  roles: z.array(z.string()).optional(),
  team: z.array(z.string()).optional(),
  tools: z.array(z.string()).optional(),
  duration: z.string().optional(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  links: z
    .object({
      figma: z.string().url().optional(),
      github: z.string().url().optional(),
      demo: z.string().url().optional(),
      report: z.string().url().optional(),
    })
    .optional(),
});

const blogCollection = defineCollection({
  schema: blogSchema,
});

export const collections = {
  blog: blogCollection,
};