import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { image } from 'astro:assets';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Technology', 'AI', 'Investment', 'Enterprise Value']),
    draft: z.boolean().default(false),
    heroImage: image().optional(),
  }),
});

export const collections = { insights };
