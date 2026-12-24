import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Case studies.
 * One folder per case: src/content/cases/<slug>/en.md + uk.md (+ images next to them).
 * See docs/how-to-add-a-case.md.
 */
const cases = defineCollection({
  loader: glob({ pattern: '*/{en,uk}.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),            // headline-conclusion, e.g. "Turning X into Y"
      mark: z.string().optional(),  // words of the title to circle with the hand-drawn oval (must appear in title exactly)
      summary: z.string(),          // 1–2 sentences under the headline
      caseNumber: z.string(),       // "001" — internal order label, shown only on /drafts/
      order: z.number().default(99),// position on the home page (1 = first)
      draft: z.boolean().default(false),
      hidden: z.boolean().default(false), // no page on the live site at all (404), only on the branch preview
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      meta: z.object({
        role: z.string(),
        timeline: z.string(),
        team: z.string().optional(),
        platform: z.string().optional(),
        tools: z.string().optional(),
      }),
      deliverables: z.array(z.string()).default([]),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).max(4).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    }),
});

export const collections = { cases };
