import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const disciplineIds = ['electronics', 'mechanical', 'software', 'robotics-ai', 'design-media', 'teaching'] as const;
// What a project is, for grouping the work (see workGroups in src/data/site.ts)
const groupIds = ['robots', 'boards', 'software', 'teaching', 'design', 'experiments'] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.string().optional(),
      role: z.string(),
      team: z.string().optional(),
      status: z.string(),
      disciplines: z.array(z.enum(disciplineIds)).min(1),
      group: z.enum(groupIds),
      kind: z.string(), // short tag on the card, e.g. Flagship, First build, Client
      loop: z.string().optional(), // muted card video in public/, e.g. loops/robocore-robot.mp4 (poster: same name .webp)
      // contain = the whole loop always shows in the card window (for loops rendered on the media blue, which fills the rest)
      loopFit: z.enum(['cover', 'contain']).default('cover'),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      coverFit: z.enum(['cover', 'contain']).default('cover'),
      featured: z.boolean().default(false),
      lab: z.boolean().default(false),
      order: z.number().default(100),
      tools: z.array(z.string()).default([]),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional(), video: z.string().optional() }))
        .default([]),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      // credits the page owes, e.g. CC BY 3D models in the pictures: a small line above "Next project"
      credits: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      // organisations it was done with or for: ids from src/data/partners.ts, shown as logos under the title
      partners: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      // a long-form story: "## Chapter" + "### Claim" pairs, a chapter list, pictures inline (no gallery below)
      story: z.boolean().default(false),
      // a story laid out as a bento: each chapter a cream tile, the gallery pictures stacked beside and between them
      storyBento: z.boolean().default(false),
    }),
});

export const collections = { projects };
