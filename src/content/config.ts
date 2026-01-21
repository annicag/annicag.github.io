import { z, defineCollection } from "astro:content";

const blogSchema = z.object({
    title: z.string(),
    pitch: z.string().optional(),
    url: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.string().optional(),
    thumbnail: z.string().optional(), // Add thumbnail field
    heroImage: z.string().optional(),
    badge: z.string().optional(),
    category: z.string().optional().default("misc"),
    tags: z
        .array(z.string())
        .refine((items) => new Set(items).size === items.length, {
            message: "tags must be unique",
        })
        .optional(),

    // Arrays for all of these:
    roles: z.array(z.string()).optional(),
    team: z.array(z.string()).optional(),
    tools: z.array(z.string()).optional(),

    duration: z.string().optional(),   // duration field
    featured: z.boolean().optional(),  // featured field
    published: z.boolean().optional(), // published field
});

const storeSchema = z.object({
    title: z.string(),
    description: z.string(),
    custom_link_label: z.string(),
    custom_link: z.string().optional(),
    updatedDate: z.coerce.date(),
    pricing: z.string().optional(),
    oldPricing: z.string().optional(),
    badge: z.string().optional(),
    checkoutUrl: z.string().optional(),
    heroImage: z.string().optional(),
});

export type BlogSchema = z.infer<typeof blogSchema>;
export type StoreSchema = z.infer<typeof storeSchema>;

const blogCollection = defineCollection({ schema: blogSchema });
const storeCollection = defineCollection({ schema: storeSchema });

export const collections = {
    blog: blogCollection,
    store: storeCollection,
};
