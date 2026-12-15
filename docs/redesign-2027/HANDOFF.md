# Portfolio Redesign 2027 — handoff to Claude Code

> **To start (Mig):** unzip this folder into the site repo as `docs/redesign-2027/`, then tell Claude Code:
> *Build Portfolio Redesign 2027 into this repo from docs/redesign-2027/HANDOFF.md. Ask me the questions in section 1 first. Work on a new branch and open a pull request when the acceptance checks pass; don't merge.*

Build this design into `migmescobar/miguel-escobar-site` (Astro 5, static, GitHub Pages). It replaces the October 2026 design ("Sketch rebuild") in full.

- **Design source:** the **Redesign 2027** page of the Claude Design canvas, <https://claude.ai/artifact/K1ihWWgnKJb9zWDwyXXzHP>. Boards: `Main` (home, 1920 × 1080), `ATrustBank` (article, 1920 × 1080), `MainPhone` and `ATrustBankPhone` (390 × 844), `System` (the design system). The canvas is final; nothing on it is a sketch.
- **This folder** (`docs/redesign-2027/`): this brief; `reference/` (the boards as standalone pages, and their stylesheet); `content/` (all copy, as JSON); `fonts/`; `images/`. The same brief and content are on the canvas under `project/handoff/`. If this folder is not in the repo, read them there, take the fonts from the `geist` npm package (§3) and the one new picture from the canvas (asset id `271c6f6f4a6997baa567eafb9c628f70`).
- **Copy is final.** Use the words in `content/` exactly, characters included: curly quotes, en and em dashes, `’`, and the no-break space that keeps “to work.” together. Do not edit, shorten or add text.

## 1. Ask Mig first

The design does not cover these. Ask before you start; the recommendation is what to do if he agrees.

1. **Thoughts** (`/thoughts/` and its one live post, `the-odyssey-review`). Recommend: keep the post at its URL, set in the article template (kicker “Thoughts”, title, description as standfirst, optional hero, Markdown body); redirect `/thoughts/` to `/`. Nothing links to it from the new home.
2. **Outbound links.** Eleven projects carry `links` in `content/projects.json` (16 in all: “Read it on Esquire”, “Watch the film”, the names of the people in the Politics and A Few Good Men pieces). The design has no links row; a link lives inside body copy, underlined (`.art-body a`). Recommend: launch without them, then place each on a phrase Mig picks.
3. **404.** No board. Recommend: the article template with the current 404 words and a link home.
4. **Social cards** (`public/og-image.png`, the per-post OG images) still show the old design. Recommend: leave them for a follow-up.

## 2. What to build

**Routes**

| Path | Page |
|---|---|
| `/` | Home: the grey pane (name, bio, contact links) and the index of 14 project cards |
| `/work/<slug>/` | One article per project, all from one template; slugs in `content/projects.json` (`trust-bank`, `online-safety-commission`, …) |
| `/work/` | Redirect to `/` |
| `/about`, `/editorial-work`, `/advertising-work` | Redirect to `/` (they point at the old Home and Work sections today) |

**Remove** once the new pages are in: `src/pages/work.astro`, the old Home sections (reel, magazines, statements), `Nav`, `Footer`, `MagStack`, `Cta`, `src/scripts/site.ts` (reveals, wheel easing), `src/styles/home.css`, the old rules in `global.css`, the PP woff2 files in `src/assets/fonts/` and their preloads in `BaseHead.astro`. Keep `scripts/fonts/*.otf` while the OG generator uses them (§1.4). Keep the reel videos in `public/media/` unless Mig says otherwise; nothing on the new pages plays them.

**Keep:** `BaseHead` (titles, descriptions, Open Graph, canonical URLs, JSON-LD `Person`), the sitemap, GoatCounter, the CV at `public/MiguelEscobar_2026_CV_Resume.pdf`, `prune-assets`, `rehype-keep-compounds`, the deploy workflow. Light theme only.

## 3. Type

Two faces, one weight each: **Geist Serif Regular** and **Geist Mono Regular** (Vercel, SIL Open Font License 1.1, `geist` npm package 1.10.0: `dist/fonts/geist-serif/GeistSerif-Regular.woff2`, `dist/fonts/geist-mono/GeistMono-Regular.woff2`; copies and the licence are in `fonts/`). Self-host them in `src/assets/fonts/`. Do not use the package's CSS: it loads the variable files and sets no `size-adjust`.

Every size in the stylesheet is the sketch's. Each face is scaled for its role with `size-adjust`, which holds capitals and x-heights in the sketch's proportions. Two files make four families:

| Family | File | `size-adjust` | Used for |
|---|---|---|---|
| `Geist Serif` | GeistSerif-Regular | 86% | Running text: bio, card summaries, standfirsts, article body |
| `Geist Serif Titles` | GeistSerif-Regular | 90% | Card titles, article titles |
| `Geist Serif Caps` | GeistSerif-Regular | 93.24% | The name in the pane, the masthead bar |
| `Geist Mono` | GeistMono-Regular | 91.3% | Labels, tags, the back link, contact links (all capitals) |

- Tokens: `--serif`, `--serif-titles`, `--serif-caps`, `--mono` (see `reference/site.css`). `body` sets `font-synthesis: none`: there is no bold or italic, so `<strong>` and `<em>` render in Regular and are never faked.
- The bio's second sentence keeps its `<strong>` for meaning; it renders regular.
- The canvas uses `font-display: block`. On the site, preload both files (`<link rel="preload" as="font" type="font/woff2" crossorigin>`) and use `font-display: swap`.
- Capital alignment depends on the faces' metrics (ascender 1.005, descender 0.295, capitals 0.710 of the em, identical in both, `USE_TYPO_METRICS` on). The em offsets subtracted inside the pane's `calc()`s (`.094em` for the name, `.2947em` for the bio and so on) come from those metrics and `size-adjust`. Port them unchanged.

## 4. The stylesheet

`reference/site.css` is the boards' stylesheet as built. **Port it whole** into `src/styles/global.css`, comments included; they explain every number. Do not re-derive values, round them or convert units. Then point the four `@font-face` rules at the Astro font URLs.

Tokens (`:root`): `--pane #BBBBBB`, `--ink #000000`, `--paper #FFFFFF`, `--grey #767676`, `--slot #D9D9D9`, `--mount #EFEFEF`. `--pink` is defined and unused; delete it. Layout: `--side clamp(320px,31.25vw,600px)`, `--pad`, `--gap`, `--rowgap`, `--gut`, and the pane unit `--u` with `--m`, `--nf`, `--bf`, `--lf`, `--lp` (and `--bpad` under 1024).

**The pane unit.** Everything in the grey pane is drawn in `--u`, a hundredth of the pane's width (6px at 600), held smaller on a short window so the whole composition fits (`min(var(--side) / 100, (100vh - 32px) / 125)`; under 1024, `min(1vw, (100svh - 32px) / 125)`), and centred.

## 5. Layout

**1024 and wider.** Two columns: the pane (`.side`, `--side` wide, full height, fixed) and the index or article (`.main`), which scrolls alone.

- **Pane:** a seven-row grid. The name top left (16.67u, leaded 0.85, capitals and ink 3u from the top and left edges). A 1px white rule 55u wide, 13.33u from the right, with the bio under it (6u, leaded 1.2, set left on the rule's measure, capitals 4.5u below the rule; it always breaks into the same six lines). A second rule across the pane inside 13.33u margins, with the contact links under it in two centred columns (2.75u, at least 8px; rows 5u apart, at least 24px; capitals 4.5u below the rule; last baseline 18.33u above the foot). Spare height divides 5 : 4 above and below the bio.
- **Index:** cards in 3 columns (4 from 2200; 2 from 1024 to 1279), `--pad` inset, `--gap` columns. Card: picture 5:7 (`aspect-ratio: 371/520`, cover, per-card `object-position`), kicker (mono 8px, +8%), title (`clamp(20px, 7cqi, 24px)`: cards are size containers), summary, tags (mono 8px pills, grey hairline). The whole card is one link.
- **Article:** columns 3 to 10 of 12 (10 columns from 1024 to 1279), 840 at most. Back link “← Some work” (mono 12px, grey), kicker, title (`clamp(34px,3.125vw,60px)`, tracked −1%), standfirst, hero (7:5), body (`clamp(18px,1.1458vw,22px)`, leaded 1.5, 30em at most), inline picture (7:5).

**Under 1024.** One scrolling column (`.app` is the scroller, `100dvh`).

- Home: the pane is the first screen, drawn at the screen's width in its own units; then the **masthead bar** (sticky); then the index (2 columns; 3 on a phone on its side, 800–1023 wide and 540 tall at most; 1 under 600).
- Articles: no pane, no back link. The bar is pinned from the start and links home; the article is one centred column as wide as the body's 30em, starting 72px under the bar.
- **Masthead bar:** white; the name at 14px in capitals (`Geist Serif Caps`), tracked +5%, 28px above and below its capitals; a 0.5px ink rule along its foot, inset by the gutter on Home and as wide as the article column on articles. On Home it repeats the `<h1>`, so it is `aria-hidden` and `tabindex="-1"`.

Breakpoints, exactly: `min-width: 2200px`, `max-width: 1279px`, `max-width: 1023px`, `(min-width: 800px) and (max-width: 1023px) and (max-height: 540px)`, `max-width: 599px`.

## 6. Behaviour (CSS only; no JavaScript)

- **Hover** (only where a pointer can hover, `@media (hover:hover)`): pane links, the bio and the name blink (0.8s, `step-end`); card titles underline; the back link turns from grey to ink; links in body copy lose their underline. A tap on a touch screen never leaves anything lit.
- **Focus:** every link takes a 1px ink outline, 3px off.
- **Home bar's name, under 1024:** a scroll-driven fade (`animation-timeline: scroll(nearest block)`). It starts as the bio scrolls off the top and is whole 8px after the bar pins. `--fade-from` computes where the bio ends from the pane's fixed heights: `75.698u` is the name block plus the six-line bio block in Geist. **If the bio's copy or line count changes, that constant must be recomputed** (name block `3 − 0.0940 × 16.667 + 2 × 0.85 × 16.667`, bio block `4.5 − 0.2947 × 6 + lines × 7.2`, both in u).
- **Article bar's name:** fades in over 0.6s as the page opens.
- **Reduced motion, or no scroll-linked animation:** no blinking, no fades; the name shows throughout.

## 7. Content

`content/projects.json` holds the 14 projects in index order; `content/site.json` the name, bio, contact links and page titles.

- Make a `work` content collection beside `thoughts` in `src/content.config.ts` (one Markdown file per project: front matter for `order`, `kicker`, `title`, `summary`, `tags`, `standfirst`, `card`, `hero`, `inline`, `links`; the body paragraphs as Markdown), so Mig can edit copy the way he edits posts. Update the README's guide to match.
- Pictures: all are already in `src/assets/images/` except `images/osc-keyboard.jpg`; copy it in. Render them through `Frame.astro` / `astro:assets` `<Picture>` (AVIF/WebP, `srcset`, explicit dimensions) with each `object-position` from the data. Make `<picture>` `display: contents` (or block at 100%) inside `.card-media` and `.art-media`, so the image fills the frame. The first four cards and each hero load eagerly (hero `fetchpriority="high"`); the rest lazily.
- `inline`: `cover` (7:5, cropped), `contain` (whole, on the mount grey, 6% top and bottom), or `null`: no picture yet. Render nothing for `null`; the canvas's grey slot is a placeholder, not part of the design. Two projects have no body paragraphs: Alcon shows its title, standfirst and hero only; Smile adds its magazine cover.
- `<title>`: Home “Miguel Escobar — Some work”; articles “{title} — Miguel Escobar”. Descriptions: Home, the bio; articles, the summary.
- Contact links: email (`mailto:`), phone (WhatsApp, new tab), “Download my CV” (`/MiguelEscobar_2026_CV_Resume.pdf`, new tab), “Connect on LinkedIn” (new tab). Keep them in `src/consts.ts`.

## 8. Markup and accessibility

Follow the reference pages' structure: `aside.side[aria-label="About Miguel Escobar"]` holding the pane and the bar; the name is the page's `<h1>` on Home and a plain link on articles, where the title is the `<h1>`; `nav.links[aria-label="Contact"]`; `main`; the index is `section.grid[aria-label="Some work"]` of `a.card` with `h2` titles; the article is `article.art`. Alt text is in the data.

Known and deliberate: white type on the pane's grey measures 1.9 : 1, below WCAG AA. axe will flag it. Do not change the colours; note it in the PR.

## 9. Acceptance checks

Compare the built pages with `reference/home.html` and `reference/article.html` (open them from this folder; their pictures load from `src/assets/images/`) at **1920×1080, 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 360×740 and 844×390**. Screenshot both; they should match. In particular:

- The name's capitals and ink sit 3u from the pane's top and left edges (18px at 1920).
- The bio breaks into six lines at every size: “Former magazine / editor and agency / creative, now moving / into tech. Based in / Singapore and open / to work.”
- Bio and link capitals sit 4.5u under their rules; the last link baseline 18.33u above the pane's foot.
- The bar is 65.27px tall under 1024, its name's capitals 28px from top and bottom.
- On the Trust Bank article at 390, the title breaks into three lines, the standfirst into four, the body paragraphs into six, five and three.
- No horizontal scroll at any size; nothing overflows the pane.
- The home bar's name is invisible until the bio leaves the top and fully visible 8px after the bar pins.
- `npm run build` and `npm run validate:html` pass; run axe-core; Lighthouse performance and SEO hold where they are today.

Update the README to match: “How the site is organised”, “For developers” (the design source is now this canvas page; the fonts are Geist) and a guide to editing projects.

Work on a branch and open a pull request with before-and-after screenshots at 1920 and 390. Do not merge.
