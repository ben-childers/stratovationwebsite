import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    order: z.number(),
    status: z.enum(['draft', 'confirmed']).default('draft'),
    owner: z.string(),
    coLead: z.string().optional(),
    headline: z.string(),
    promise: z.string(),
    description: z.string(),
    entryOffer: z.object({
      name: z.string(),
      summary: z.string(),
      cta: z.string(),
      href: z.string().default('/contact'),
    }),
    path: z.array(
      z.object({
        name: z.string(),
        summary: z.string(),
      })
    ),
    whoFor: z.array(z.string()),
    problem: z.string(),
    walkAway: z.array(z.string()),
    whyUs: z.string(),
    story: z.string().optional(),
    tiers: z
      .array(
        z.object({
          name: z.string(),
          scope: z.string(),
        })
      )
      .optional(),
    handsOffTo: z.array(z.string()).default([]),
    accent: z.enum(['blue', 'purple', 'coral', 'alabaster', 'gradient']).default('alabaster'),
  }),
});

const ideas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ideas' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['event', 'debate', 'talk', 'research', 'show', 'community', 'series']),
    summary: z.string(),
    date: z.coerce.date().optional(),
    dateLabel: z.string().optional(),
    location: z.string().optional(),
    href: z.string().optional(),
    external: z.boolean().default(false),
    status: z.enum(['draft', 'confirmed']).default('draft'),
    featured: z.boolean().default(false),
    size: z.enum(['sm', 'md', 'lg']).default('sm'),
  }),
});

export const collections = { services, ideas };
