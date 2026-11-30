import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const notebook = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notebook' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    minutes: z.number(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    // Drafts show while you run `npm run dev`, and are left out of the published site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { notebook };
