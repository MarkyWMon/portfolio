import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['work', 'training', 'speaking', 'writing', 'sector', 'earlier']),
    year: z.string(),
    tags: z.array(z.enum(['ai', 'data', 'leadership', 'education', 'communications'])).default([]),
    status: z.string().optional(),
    tech: z.string().optional(),
    date: z.string().optional(),
    order: z.number(),
    cover: z.string(),
    role: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).optional(),
    slides: z.array(z.object({ dir: z.string(), count: z.number(), title: z.string(), portrait: z.boolean().optional(), w: z.number().optional(), h: z.number().optional(), pdf: z.string().optional() })).optional(),
    videos: z.array(z.object({ id: z.string(), title: z.string(), note: z.string().optional() })).optional(),
    files: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).optional(),
    video: z.object({ id: z.string(), title: z.string(), embed: z.boolean().optional() }).optional(),
    draft: z.boolean().optional(),
    videoBelow: z.boolean().optional(),
  }),
});

export const collections = { projects };
