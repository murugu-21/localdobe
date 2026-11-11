import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    // [slug].astro appends ' | localdobe' (12 chars); crawlers flag <title> over 70.
    title: z.string().max(58),
    description: z.string().min(70).max(160),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    faq: z.array(z.object({
      q: z.string(),
      a: z.string(),
      // Optional CTA rendered after the answer. Not part of the FAQPage schema.
      link: z.object({ href: z.string(), label: z.string() }).optional(),
    })).optional(),
  }),
});

export const collections = { blog };
