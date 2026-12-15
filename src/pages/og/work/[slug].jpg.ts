// Share card for each project page: /og/work/<slug>.jpg (see src/lib/shareCard.ts).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { pictureCard } from '../../../lib/shareCard';

export async function getStaticPaths() {
  const projects = await getCollection('work');
  return projects.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}

export const GET: APIRoute = async ({ props }) => {
  const { hero } = (props as any).entry.data;
  // astro:assets keeps the source file's path on the import, out of enumeration.
  const jpg = await pictureCard(hero.image.fsPath, hero.position);
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
