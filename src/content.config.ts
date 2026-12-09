import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Files starting with "_" are ignored in both collections, so you can stash
// notes or a template next to the real files.

// The "projects" collection: one Markdown file per project in
// src/content/projects/. Each one is a card on Home and its own article page at
// /work/<file name>/. The README explains every field.
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** The small mono line over the card's title, e.g. "Integrated Campaign". */
      label: z.string(),
      /** The card's blurb, and the article's intro paragraph. */
      summary: z.string(),
      /** The article's hero picture (shown 7:5). Also the card's, unless cardImage is set. */
      image: image(),
      imageAlt: z.string(),
      /** CSS object-position for the hero crop, e.g. "50% 30%". */
      imagePosition: z.string().default('50% 50%'),
      /** Optional tall picture for the card (shown 5:7). */
      cardImage: image().optional(),
      cardImageAlt: z.string().optional(),
      /** CSS object-position for the card crop. */
      cardPosition: z.string().default('50% 50%'),
      /** Your role(s), shown as pills under the card, e.g. [Copywriting, Creative Direction]. */
      tags: z.array(z.string()).default([]),
      /** Where the published piece lives, if it's online. */
      link: z.string().url().optional(),
      /** Lower numbers come first on Home. */
      order: z.number(),
      /** true keeps the project off the site until it's ready. */
      draft: z.boolean().default(false),
    }),
});

// The "thoughts" collection: one Markdown file per post in src/content/thoughts/.
const thoughts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/thoughts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Optional distinct headline for lists (falls back to `title`).
      listTitle: z.string().optional(),
      pubDate: z.coerce.date(),
      description: z.string(),
      // Set to true to keep a post hidden from the site until it's ready.
      draft: z.boolean().default(false),
      // Optional header image (put the file in src/assets/images/ and
      // reference it here, e.g. heroImage: ../../assets/images/my-photo.jpg).
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
    }),
});

export const collections = { projects, thoughts };
