import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies ("case files").
 * One folder per case: src/content/cases/<slug>/en.md + uk.md (+ images next to them).
 * See docs/how-to-add-a-case.md.
 */
const cases = defineCollection({
  loader: glob({ pattern: '*/{en,uk}.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),            // headline-conclusion, e.g. "Turning X into Y"
      summary: z.string(),          // 1–2 sentences under the headline
      caseNumber: z.string(),       // "001" — shown as "Case file №001"
      order: z.number().default(99),// position on the home page (1 = first)
      draft: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      accent: z.enum(['coral', 'green', 'yellow', 'blue', 'violet']).optional(), // case colour, see themes.css
      cover: image().optional(),
      meta: z.object({
        role: z.string(),
        timeline: z.string(),
        team: z.string().optional(),
        platform: z.string().optional(),
      }),
      deliverables: z.array(z.string()).default([]),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).max(4).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    }),
});

export const collections = { cases };
