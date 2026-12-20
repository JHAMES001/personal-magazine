import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const stories = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/stories' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      location: z.string().optional(),
      summary: z.string().optional(),
      cover: image().optional(),
      tags: z.array(z.string()).default([]),
    }),
});

const moments = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/moments' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      location: z.string().optional(),
      photo: image(),
      caption: z.string().optional(),
      tags: z.array(z.string()).default([]),
    }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { stories, moments, journal };