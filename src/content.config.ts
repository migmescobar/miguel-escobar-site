import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The "thoughts" collection: one Markdown file per post in src/content/thoughts/.
// See the README for the non-developer guide to adding a post.
const thoughts = defineCollection({
  // Files starting with "_" are ignored, so you can stash notes/scratch files.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/thoughts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Optional distinct headline for the Thoughts list (falls back to `title`
      // if omitted). Lets a post's on-page headline differ from how it's
      // billed in the index, like a magazine's contents-page line vs. the
      // article's own head.
      listTitle: z.string().optional(),
      pubDate: z.coerce.date(),
      description: z.string(),
      // Set to true to keep a post hidden from the site until it's ready.
      draft: z.boolean().default(false),
      // Optional 16:9 header image (put the file in src/assets/images/ and
      // reference it here, e.g. heroImage: ../../assets/images/my-photo.jpg).
      heroImage: image().optional(),
      heroAlt: z.string().optional(),
    }),
});

// The "work" collection: one Markdown file per project in src/content/work/,
// named for its address (trust-bank.md → /work/trust-bank/). Front matter holds
// the card and the article's parts; the body paragraphs are the Markdown below
// it. See the README's guide to editing projects.
const picture = (image: () => z.ZodTypeAny) =>
  z.object({
    image: image(),
    // CSS object-position: which part of the picture the crop keeps.
    position: z.string().default('50% 50%'),
    alt: z.string(),
  });

const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      // Place in the index on Home, from 1.
      order: z.number(),
      // The client or publication, for your reference; not shown.
      name: z.string(),
      kicker: z.string(),
      // The article's headline.
      title: z.string(),
      // The card's headline on Home, when it differs from the article's;
      // also the page's title in search results and shares.
      cardTitle: z.string().optional(),
      // The card's line on Home, and the article's meta description.
      summary: z.string(),
      tags: z.array(z.string()),
      // The article's opening paragraph, under the title.
      standfirst: z.string(),
      // The index picture (5:7) and the article's top picture (7:5).
      card: picture(image),
      // fit: contain shows the whole picture on light grey (for a magazine cover);
      // fit: natural shows the whole picture at its own shape, full column width.
      hero: picture(image).extend({ fit: z.enum(['cover', 'contain', 'natural']).default('cover') }),
      // Optional: a YouTube film shown in the hero's place on the page, as a still
      // with a play button (see .yt in global.css). The hero picture still makes
      // the share card. poster: the still, a path in public/ from the site root.
      heroVideo: z.object({ youtube: z.string(), title: z.string(), poster: z.string() }).optional(),
      // A second picture after the body: cover (7:5, cropped), contain (the
      // whole picture on light grey), or null for none.
      inline: picture(image)
        .extend({ kind: z.enum(['cover', 'contain']) })
        .nullable()
        .default(null),
      // Pictures, carousels and videos after the body, in order, each at its
      // own shape. A picture: { image, alt }. A carousel: { carousel: [pictures],
      // label }. A video in public/media/: { video, poster, label } with paths
      // from the site root; autoplay: true plays it muted while on screen, loop:
      // true also repeats it with no controls, like a GIF. Each takes a credit.
      media: z
        .array(
          z.union([
            z.object({ image: image(), alt: z.string(), credit: z.string().optional() }),
            z.object({
              carousel: z.array(z.object({ image: image(), alt: z.string() })).min(2),
              label: z.string(),
              credit: z.string().optional(),
            }),
            z.object({
              video: z.string(),
              poster: z.string(),
              label: z.string(),
              width: z.number().default(1920),
              height: z.number().default(1080),
              autoplay: z.boolean().default(false),
              loop: z.boolean().default(false),
              credit: z.string().optional(),
            }),
          ]),
        )
        .default([]),
      // Outbound links, not shown yet: put one in the body as [a phrase](url).
      links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    }),
});

export const collections = { thoughts, work };
