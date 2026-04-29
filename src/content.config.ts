import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    effectiveDate: z.date().optional(),
    lastUpdated: z.date().optional(),
  }),
});

const docs = defineCollection({ loader: docsLoader(), schema: docsSchema() });

export const collections = { legal, docs };
