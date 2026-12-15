import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.string(),
        description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        draft: z.boolean().optional(),
        // Flagship slot on the homepage. Set featured: true on ONE post to put it there;
        // if several are featured, the newest wins.
        featured: z.boolean().optional(),
        summary: z.string().optional(),
        cover: z.string().optional(),
        coverAlt: z.string().optional(),
        repo: z.string().url().optional(),
        stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    }),
});

const vera = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/vera' }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.string(),
        description: z.string().optional(),
        // was missing, so the VERA posts' tags were silently stripped and never rendered
        tags: z.array(z.string()).optional(),
        order: z.number().optional(),
    }),
});

export const collections = { blog, vera };