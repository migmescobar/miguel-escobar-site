// Shared drawing for the site's images: the Open Graph cards, the LinkedIn
// banner and the per-page share cards. Everything is drawn as SVG in the site's
// own faces and rendered with resvg.
//
// resvg reads only TTF/OTF (a woff2 renders a silently blank image), so
// scripts/fonts/ holds TTF copies of the site's woff2 files, decompressed
// unchanged. The site scales each face per role with CSS size-adjust; here the
// same factors scale the font size, so every figure below is the site's.
//
// Plain ESM so both the node scripts (scripts/generate-*.mjs) and the Astro
// endpoints (src/pages/og/) can import it. Fonts are found from the working
// directory, which is the repo root for `npm run …` and `astro build` alike.
import { Resvg } from '@resvg/resvg-js';
import { openSync } from 'fontkit';
import path from 'node:path';

export const COLORS = { pane: '#BBBBBB', ink: '#000000', paper: '#FFFFFF', grey: '#767676' };

const fontDir = path.join(process.cwd(), 'scripts/fonts');
export const SERIF_FILE = path.join(fontDir, 'GeistSerif-Regular.ttf');
export const MONO_FILE = path.join(fontDir, 'GeistMono-Regular.ttf');
const serif = openSync(SERIF_FILE);
const mono = openSync(MONO_FILE);
export const SERIF = serif.familyName; // "Geist Serif"
export const MONO = mono.familyName; // "Geist Mono"

// size-adjust per role, as in global.css.
export const ADJ = { text: 0.86, titles: 0.9, caps: 0.9324, mono: 0.913 };
// Both faces: capitals 0.710 of the em.
export const CAP = 0.71;

export const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const fontOf = (family) => (family === MONO ? mono : serif);

/** Width in px of a string at an em size, with letter-spacing in em per glyph. */
export function width(family, s, em, ls = 0) {
  const f = fontOf(family);
  return (f.layout(s).advanceWidth / f.unitsPerEm) * em + ls * em * [...s].length;
}

/** Left side bearing of a glyph, in px at an em size (to align ink, not the box). */
export function lsb(family, ch, em) {
  const f = fontOf(family);
  const g = f.layout(ch).glyphs[0];
  return (g.bbox.minX / f.unitsPerEm) * em;
}

/** Greedy line breaking, as a browser does; a no-break space never breaks. */
export function wrap(family, text, em, maxPx, ls = 0) {
  const lines = [];
  let cur = '';
  for (const word of text.split(' ')) {
    const test = cur ? `${cur} ${word}` : word;
    if (cur && width(family, test, em, ls) > maxPx) {
      lines.push(cur);
      cur = word;
    } else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Same number of lines as greedy, broken so the lines come out even. */
export function wrapBalanced(family, text, em, maxPx, ls = 0) {
  const words = text.split(' ');
  const target = wrap(family, text, em, maxPx, ls).length;
  if (target < 2) return [text];
  let best = null;
  const walk = (start, remaining, acc) => {
    if (remaining === 1) {
      const lines = [...acc, words.slice(start).join(' ')];
      const widest = Math.max(...lines.map((l) => width(family, l, em, ls)));
      if (widest <= maxPx && (!best || widest < best.widest)) best = { lines, widest };
      return;
    }
    for (let end = start + 1; end <= words.length - (remaining - 1); end++) {
      const line = words.slice(start, end).join(' ');
      if (width(family, line, em, ls) > maxPx) break;
      walk(end, remaining - 1, [...acc, line]);
    }
  };
  walk(0, target, []);
  return best ? best.lines : wrap(family, text, em, maxPx, ls);
}

/**
 * The name as the pane sets it: two lines of capitals, leaded 0.85, with the
 * site's optical kerning (the .k1/.k15/.k2/.k3 spans), its capitals and its
 * ink starting at (left, top). `size` is the CSS font-size (before size-adjust).
 */
export function nameSvg({ left, top, size, fill = COLORS.paper }) {
  const em = size * ADJ.caps;
  // Per-letter tracking from the site's kerning spans, in em.
  const lines = [
    [['M', 0], ['I', -0.01], ['G', -0.01], ['U', 0], ['E', 0], ['L', 0]],
    [['E', -0.015], ['S', -0.01], ['C', -0.02], ['O', -0.02], ['B', -0.03], ['A', -0.015], ['R', 0]],
  ];
  const x0 = left - lsb(SERIF, 'M', em);
  return lines
    .map((letters, i) => {
      const text = letters.map(([c]) => c).join('');
      const run = serif.layout(text);
      let x = x0;
      const xs = run.positions.map((p, j) => {
        const at = x + (p.xOffset / serif.unitsPerEm) * em;
        x += (p.xAdvance / serif.unitsPerEm) * em + letters[j][1] * em;
        return at.toFixed(2);
      });
      const y = top + CAP * em + i * 0.85 * size;
      return `<text x="${xs.join(' ')}" y="${y.toFixed(2)}" font-family="${SERIF}" font-size="${em.toFixed(2)}" fill="${fill}">${text}</text>`;
    })
    .join('\n');
}

/** Lines of text from a first baseline; returns the SVG. */
export function linesSvg({ lines, family, em, x, y, leading, fill, anchor = 'start', ls = 0, underline = false }) {
  return lines
    .map((l, i) => {
      const yy = y + i * leading;
      let out = `<text x="${x.toFixed(2)}" y="${yy.toFixed(2)}" text-anchor="${anchor}" font-family="${family}" font-size="${em.toFixed(2)}"${ls ? ` letter-spacing="${(ls * em).toFixed(2)}"` : ''} fill="${fill}">${esc(l)}</text>`;
      if (underline) {
        const w = width(family, l, em, ls);
        const ux = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
        out += `<rect x="${ux.toFixed(2)}" y="${(yy + 0.08 * em + 0.5).toFixed(2)}" width="${w.toFixed(2)}" height="1" fill="${fill}"/>`;
      }
      return out;
    })
    .join('\n');
}

/**
 * The grey pane as the site draws it from 1024 up, at width P and height H:
 * the name, the bio's rule and the bio in six lines, the links' rule and the
 * contact links in two columns, with the spare height divided 5 : 4 above and
 * below the bio. Every measure is in u, a hundredth of the pane's width, held
 * smaller on a short pane (global.css, .side-top).
 */
export function paneSvg({ P, H, bio, links, x = 0 }) {
  const u = Math.min(P / 100, (H - 32) / 125);
  const ox = x + Math.max(0, (P - 100 * u) / 2);
  const m = (u * 40) / 3;
  const nf = (u * 50) / 3;
  const bf = 6 * u;
  const lf = Math.max(8, 2.75 * u);
  const lp = Math.max(24, 5 * u);
  const W = 100 * u;
  const white = COLORS.paper;

  // Name: capitals and ink 3u from the top and left.
  const name = nameSvg({ left: ox + 3 * u, top: 3 * u, size: nf });
  const nameRowBottom = 3 * u - 0.094 * nf + 1.7 * nf;

  // Links, from the foot up: last baseline 18.333u above the foot.
  const lEm = lf * ADJ.mono;
  const lastBase = H - 18.333 * u;
  const firstBase = lastBase - lp;
  const linksRule = firstBase - CAP * lEm - 4.5 * u;
  const colText = [
    [links[0], links[1]],
    [links[2], links[3]],
  ].map((c) => c.map((s) => s.toUpperCase()));
  const colW = colText.map((c) => Math.max(...c.map((s) => width(MONO, s, lEm))));
  const inner = W - 2 * m;
  const gapEach = (inner - colW[0] - colW[1]) / 4; // space-around
  const colX = [ox + m + gapEach + colW[0] / 2, ox + m + 3 * gapEach + colW[0] + colW[1] / 2];
  const linksOut = colText
    .map((c, i) => linesSvg({ lines: c, family: MONO, em: lEm, x: colX[i], y: firstBase, leading: lp, fill: white, anchor: 'middle', underline: true }))
    .join('\n');

  // Bio: six lines on 55u, 13.33u from the right, its capitals 4.5u under its rule.
  const bEm = bf * ADJ.text;
  const bioW = 55 * u;
  const bioLines = wrap(SERIF, bio, bEm, bioW);
  const bioRowH = 4.5 * u - 0.2947 * bf + bioLines.length * 1.2 * bf;
  const spare = linksRule - nameRowBottom - 1 - bioRowH;
  const bioRule = nameRowBottom + (spare * 5) / 9;
  const bioX = ox + W - m - bioW;
  const bioBase = bioRule + 1 + 4.5 * u + CAP * bEm;

  return {
    u,
    bioLines,
    svg: `<rect x="${x}" y="0" width="${P}" height="${H}" fill="${COLORS.pane}"/>
${name}
<rect x="${bioX.toFixed(2)}" y="${bioRule.toFixed(2)}" width="${bioW.toFixed(2)}" height="1" fill="${white}"/>
${linesSvg({ lines: bioLines, family: SERIF, em: bEm, x: bioX, y: bioBase, leading: 1.2 * bf, fill: white })}
<rect x="${(ox + m).toFixed(2)}" y="${linksRule.toFixed(2)}" width="${inner.toFixed(2)}" height="1" fill="${white}"/>
${linksOut}`,
  };
}

/** Render an SVG string to PNG with the site's faces only. */
export function render(svg, W) {
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: W },
    font: { fontFiles: [SERIF_FILE, MONO_FILE], loadSystemFonts: false, defaultFontFamily: SERIF },
  })
    .render()
    .asPng();
}
