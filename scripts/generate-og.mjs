// Draw the share images. Run: npm run assets:og
//
//   public/og-image.png            1200×630: the site's card for links to Home
//                                  (and any page without its own card)
//   docs/brand/linkedin-banner.png 1584×396: a LinkedIn background photo, without
//                                  the name (LinkedIn sets it under the banner)
//
// Both are the grey pane (Redesign 2027) laid out wide: white on #BBBBBB, the
// name in Geist Serif capitals with the site's kerning, a 1px rule with the bio
// set left beneath it, its capitals 4.5/6 of the bio's size under the rule, as
// in the pane. The bio comes from src/consts.ts.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { COLORS, SERIF, MONO, ADJ, CAP, nameSvg, linesSvg, wrapBalanced, width, render } from './lib/cards.mjs';

const root = process.cwd();
const consts = readFileSync(path.join(root, 'src/consts.ts'), 'utf8');
const pick = (key) => JSON.parse(`"${consts.match(new RegExp(`${key}: '([^']*)'`))[1]}"`);
const BIO = `${pick('text')} ${pick('status')}`;
const white = COLORS.paper;

// ── Open Graph card, 1200×630 ───────────────────────────────────────────────
{
  const W = 1200;
  const H = 630;
  const M = 56; // the card's margin
  // The name at the pane's proportions: 16.67u with u = 8.
  const nf = (8 * 50) / 3;
  const name = nameSvg({ left: M, top: M, size: nf });

  // The bio: three even lines, set left on its rule, at the foot on the right.
  const bf = 40;
  const bEm = bf * ADJ.text;
  const lines = wrapBalanced(SERIF, BIO, bEm, 600);
  const bioW = Math.max(...lines.map((l) => width(SERIF, l, bEm)));
  const bioX = W - M - bioW;
  const lastBase = H - M;
  const firstBase = lastBase - (lines.length - 1) * 1.2 * bf;
  const rule = firstBase - CAP * bEm - (4.5 / 6) * bf;

  // The address, in the links' mono capitals, on the bio's last baseline.
  const lEm = 18 * ADJ.mono;

  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
<rect width="${W}" height="${H}" fill="${COLORS.pane}"/>
${name}
<rect x="${bioX.toFixed(2)}" y="${rule.toFixed(2)}" width="${bioW.toFixed(2)}" height="1" fill="${white}"/>
${linesSvg({ lines, family: SERIF, em: bEm, x: bioX, y: firstBase, leading: 1.2 * bf, fill: white })}
${linesSvg({ lines: ['WWW.MIGUEL-ESCOBAR.COM'], family: MONO, em: lEm, x: M, y: lastBase, leading: 0, fill: white, underline: true })}
</svg>`;
  writeFileSync(path.join(root, 'public/og-image.png'), render(svg, W));
  console.log(`Wrote public/og-image.png (${W}×${H}); bio in ${lines.length} lines`);
}

// ── LinkedIn banner, 1584×396, no name ───────────────────────────────────────
// LinkedIn lays the profile photo over the lower left, so the words keep to the
// right: the bio in the card's three lines, its rule over it, centred on the
// height and as far from the right edge as the card's margin is from the foot.
{
  const W = 1584;
  const H = 396;
  const bf = 44;
  const bEm = bf * ADJ.text;
  const lines = wrapBalanced(SERIF, BIO, bEm, 660);
  const bioW = Math.max(...lines.map((l) => width(SERIF, l, bEm)));
  const right = 96;
  const bioX = W - right - bioW;
  const gap = (4.5 / 6) * bf;
  const measure = bioW;
  // Centre the ink: from the rule to the last baseline.
  const blockH = 1 + gap + CAP * bEm + (lines.length - 1) * 1.2 * bf;
  const rule = (H - blockH) / 2;
  const firstBase = rule + 1 + gap + CAP * bEm;

  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
<rect width="${W}" height="${H}" fill="${COLORS.pane}"/>
<rect x="${bioX.toFixed(2)}" y="${rule.toFixed(2)}" width="${measure.toFixed(2)}" height="1" fill="${white}"/>
${linesSvg({ lines, family: SERIF, em: bEm, x: bioX, y: firstBase, leading: 1.2 * bf, fill: white })}
</svg>`;
  mkdirSync(path.join(root, 'docs/brand'), { recursive: true });
  writeFileSync(path.join(root, 'docs/brand/linkedin-banner.png'), render(svg, W));
  console.log(`Wrote docs/brand/linkedin-banner.png (${W}×${H}); bio in ${lines.length} lines: ${lines.join(' / ')}`);
}
