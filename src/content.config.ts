import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const stories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    number: z.number(),
    tagline: z.string(),
    cardLine: z.string(),
    description: z.string(),
    year: z.string(),
    released: z.string(),
    theme: z.string(),
    details: z.array(z.object({ label: z.string(), value: z.string() })),
    heroBg: z.string(),
    heroText: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    imagePosition: z.string().default('center 30%'),
    grayscale: z.boolean().default(false),
    youtube: z.string().optional(),
    youtubeLabel: z.string().optional(),
    credits: z.array(z.string()),
    next: z.string(),
  }),
});

export const collections = { stories };
