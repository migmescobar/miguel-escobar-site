// Draw the site's icons: a plain circle in the pane's grey (#BBBBBB).
// Run: npm run assets:icons
//
//   public/favicon.svg           the icon browsers prefer; crisp at any size
//   public/favicon.ico           16, 32 and 48 px, for browsers and crawlers that
//                                ask for /favicon.ico by default
//   public/favicon.png           192×192 (a multiple of 48, as Google's search
//                                results ask), transparent
//   public/icon-512.png          512×512, for the web app manifest
//   public/apple-touch-icon.png  180×180, opaque (Apple requires it): the circle
//                                on the site's white paper, inset so iOS's rounded
//                                corners never clip it
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

const out = (f) => path.join(process.cwd(), 'public', f);

const PANE = '#BBBBBB';
const PAPER = '#FFFFFF';

// The circle fills 90% of the favicon's box.
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><circle cx="256" cy="256" r="231" fill="${PANE}"/></svg>\n`;
writeFileSync(out('favicon.svg'), favicon);

const png = (size) => sharp(Buffer.from(favicon), { density: 300 }).resize(size, size).png().toBuffer();

await sharp(await png(192)).toFile(out('favicon.png'));
await sharp(await png(512)).toFile(out('icon-512.png'));

// favicon.ico: an ICONDIR header, one entry per size, then the PNGs themselves
// (ICO has held PNG images since Windows Vista; every current browser reads them).
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
writeFileSync(out('favicon.ico'), Buffer.concat([header, ...images]));

const touch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="${PAPER}"/><circle cx="90" cy="90" r="54" fill="${PANE}"/></svg>`;
await sharp(Buffer.from(touch)).resize(180, 180).flatten({ background: PAPER }).png().toFile(out('apple-touch-icon.png'));

console.log('Wrote public/favicon.svg, favicon.ico, favicon.png (192), icon-512.png and apple-touch-icon.png (180)');
