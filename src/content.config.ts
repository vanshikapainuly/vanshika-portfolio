/**
 * content.config.ts: tells Astro about your Markdown content.
 *
 * There's one "collection" called `projects`: every .md file in
 * src/content/projects/ becomes one entry. The file name (without .md)
 * is its id, and must match a project's `slug` in src/data/profile.ts.
 *
 * The card details (title, pitch, tech, status, links) live in profile.ts,
 * so the Markdown files only hold the long write-up, with no repeated data.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  // The "frontmatter" (the --- block at the top of a .md file).
  // Optional `description` overrides the pitch used for search engines.
  schema: z.object({
    description: z.string().optional(),
  }),
});

export const collections = { projects };
