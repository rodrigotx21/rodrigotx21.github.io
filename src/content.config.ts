import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const markdown = (folder: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${folder}` });

const projects = defineCollection({
  loader: markdown('projects'),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    tech: z.array(z.string()),
    /** Lowest number comes first, so give the newest project the lowest. */
    order: z.number().default(99),
    code: z.url().optional(),
    live: z.url().optional(),
    pattern: z.number().int().min(0).optional(),
    draft: z.boolean().default(false),
  }),
});

/** Each file is one stop on the career tram. */
const career = defineCollection({
  loader: markdown('career'),
  schema: z.object({
    name: z.string(),
    /** A shorter name for the map, if the full one is long. */
    label: z.string().optional(),
    /** Study, Work, Project and so on. */
    kind: z.string(),
    role: z.string(),
    when: z.string().optional(),
    /** A few words shown under the stop on the map, such as your role. */
    caption: z.string().optional(),
    /** Lowest number is the first stop. */
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, career };
