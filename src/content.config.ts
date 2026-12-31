import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const courses = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/courses' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    theme: z.string().default('Leadership'),
    duration: z.string().optional(),
    audience: z.string().optional(),
    outcomes: z.array(z.string()).optional(),
    delivery: z.array(z.string()).optional(),
    language: z.string().optional(),
    price: z.string().optional(),
    hrdc: z.boolean().default(false),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    active: z.boolean().default(true),
    order: z.number().default(99),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: z.string().optional(),
    venue: z.string().optional(),
    course: z.string().optional(),
    status: z.enum(['Open', 'Full', 'Completed']).default('Open'),
    image: z.string().optional(),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    company: z.string().optional(),
    quote: z.string(),
    photo: z.string().optional(),
    course: z.string().optional(),
  }),
});

export const collections = { courses, events, testimonials };
