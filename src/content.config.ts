import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date().optional(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			tags: z.array(z.string()).default([]),
			order: z.number().default(99),
			mcqs: z
				.array(z.object({ q: z.string(), options: z.array(z.string()), answer: z.number(), why: z.string().optional() }))
				.default([]),
		}),
});

const research = defineCollection({
	loader: glob({ base: './src/content/research', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			short: z.string(),
			summary: z.string(),
			category: z.string(),
			status: z.string(),
			statusTone: z.enum(['blue', 'accent', 'green']).default('blue'),
			period: z.string(),
			venue: z.string().optional(),
			role: z.string().optional(),
			order: z.number(),
			featured: z.boolean().default(false),
			cover: z.optional(image()),
			coverKind: z.enum(['photo', 'figure']).default('figure'),
			tools: z.array(z.string()).default([]),
			highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
		}),
});

export const collections = { blog, research };
