// Share card for each Thoughts post: /og/thoughts/<slug>.jpg (see src/lib/shareCard.ts).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { pictureCard, textCard } from '../../../lib/shareCard';
import { plainTitle } from '../../../utils/postTitle';

export async function getStaticPaths() {
  const posts = await getCollection('thoughts', ({ data }) => !data.draft);
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { data } = (props as any).post;
  // astro:assets keeps the source file's path on the import, out of enumeration.
  const jpg = data.heroImage
    ? await pictureCard(data.heroImage.fsPath)
    : await textCard('Thoughts', plainTitle(data.title));
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
