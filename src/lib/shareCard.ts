// The share cards for project pages and Thoughts posts (1200×630): the site as
// it stands on a desktop, in miniature. On the left, the grey pane exactly as
// global.css draws it at this width (375px, a 1200px window's --side); on the
// right, the page's own picture, or its kicker and title on white.
import sharp from 'sharp';
// @ts-ignore: plain ESM shared with the node scripts
import { COLORS, SERIF, MONO, ADJ, CAP, paneSvg, linesSvg, wrapBalanced, render } from '../../scripts/lib/cards.mjs';
import { BIO, CONTACT_LINKS } from '../consts';

export const W = 1200;
export const H = 630;
const P = 375;

const pane = () =>
  paneSvg({ P, H, bio: `${BIO.text} ${BIO.status}`, links: CONTACT_LINKS.map((l) => l.label) }).svg as string;

const toJpeg = (png: Buffer) => sharp(png).flatten({ background: COLORS.paper }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();

/** A crop as CSS object-fit: cover with object-position draws it, without upscaling. */
async function cover(file: string, w: number, h: number, position = '50% 50%') {
  const meta = await sharp(file).metadata();
  const scale = Math.max(w / meta.width!, h / meta.height!);
  const sw = Math.round(meta.width! * scale);
  const sh = Math.round(meta.height! * scale);
  const [px, py] = position.split(/\s+/).map((v) => parseFloat(v) / 100);
  return sharp(file)
    .resize(sw, sh)
    .extract({ left: Math.round((sw - w) * px), top: Math.round((sh - h) * py), width: w, height: h })
    .jpeg({ quality: 90 })
    .toBuffer();
}

/** The pane beside a picture. `file` is the source image's path on disk. */
export async function pictureCard(file: string, position?: string) {
  const photo = await cover(file, W - P, H, position);
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<image x="${P}" y="0" width="${W - P}" height="${H}" href="data:image/jpeg;base64,${photo.toString('base64')}"/>
${pane()}
</svg>`;
  return toJpeg(render(svg, W));
}

/** The pane beside the article's opening: its kicker and title on white. */
export async function textCard(kicker: string, title: string) {
  const L = P + 64;
  const maxW = W - L - 64;
  const kEm = 16 * ADJ.mono;
  const kBase = 64 + CAP * kEm;
  let size = 64;
  let lines: string[] = wrapBalanced(SERIF, title, size * ADJ.titles, maxW, -0.01);
  while (lines.length > 4 && size > 40) {
    size -= 4;
    lines = wrapBalanced(SERIF, title, size * ADJ.titles, maxW, -0.01);
  }
  const tEm = size * ADJ.titles;
  const tBase = kBase + 40 + CAP * tEm;
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
<rect width="${W}" height="${H}" fill="${COLORS.paper}"/>
${pane()}
${linesSvg({ lines: [kicker.toUpperCase()], family: MONO, em: kEm, x: L, y: kBase, leading: 0, fill: COLORS.ink, ls: 0.08 })}
${linesSvg({ lines, family: SERIF, em: tEm, x: L, y: tBase, leading: Math.round(size * 1.2), fill: COLORS.ink, ls: -0.01 })}
</svg>`;
  return toJpeg(render(svg, W));
}
