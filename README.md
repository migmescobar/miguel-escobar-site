# miguel-escobar.com

The personal portfolio of Miguel Escobar — Singapore-based communications professional.
Built with [Astro](https://astro.build) as a fully static site (fast, no server, no
database) and deployed free on GitHub Pages with the custom domain **www.miguel-escobar.com**.

This README is written for a **non-developer**. You can run and update the whole site with a
few copy-paste commands. If something here is unclear, hand this file to any developer (or to
Claude) and they'll know exactly what to do.

---

## Table of contents

1. [What you need once](#1-what-you-need-once)
2. [Run it on your Mac (preview)](#2-run-it-on-your-mac-preview)
3. [Edit a project, or add one](#3-edit-a-project-or-add-one) ← the main thing you'll do
4. [Add or edit a Thoughts post](#4-add-or-edit-a-thoughts-post)
5. [Change your details, links, and the CV](#5-change-your-details-links-and-the-cv)
6. [Turn on analytics](#6-turn-on-analytics)
7. [Publish changes (it deploys itself)](#7-publish-changes-it-deploys-itself)
8. [First-time setup: GitHub + domain + DNS](#8-first-time-setup-github--domain--dns)
9. [How the site is organised](#9-how-the-site-is-organised)
10. [For developers](#10-for-developers)

---

## 1. What you need once

- A Mac (these notes assume macOS).
- **Node.js 20 or newer.** Check by opening the **Terminal** app and typing `node --version`.
  If it's missing or old, install the "LTS" version from <https://nodejs.org>.
- The first time, in Terminal, go to this folder and install the building blocks:

  ```bash
  cd path/to/this/folder
  npm install
  ```

  (Drag the folder onto the Terminal window to paste its path.)

---

## 2. Run it on your Mac (preview)

To see the site locally before publishing:

```bash
npm run dev
```

Then open the link it prints (usually <http://localhost:4321>). Edits you make to files are
reflected in the browser automatically. Press `Ctrl + C` in Terminal to stop.

To preview the **exact** files that get published (optional):

```bash
npm run build     # creates the finished site in the dist/ folder
npm run preview   # serves that finished site
```

---

## 3. Edit a project, or add one

Home is an index of project cards; each card opens the project's own page at
`/work/<name>/`. Every project is **one plain-text file** in `src/content/work/`, and the file's
name is its address: `trust-bank.md` is <https://www.miguel-escobar.com/work/trust-bank/>.

A project file looks like this:

```markdown
---
order: 1
name: "Trust Bank"
kicker: "Fintech GTM launch"
title: "A Million-Dollar Launch for a Cashback Card"
summary: "I led the copy for an award-winning launch that put S$1 million up for grabs, …"
tags:
  - "Copy lead"
  - "Fintech"
standfirst: "To launch its Cashback card, Trust Bank put S$1 million up for grabs. …"
card:
  image: ../../assets/images/home-advertising.jpg
  position: "50% 50%"
  alt: "A woman laughing, a Trust cashback Visa card held over one eye, …"
hero:
  image: ../../assets/images/ads-trust.jpg
  position: "50% 50%"
  alt: "A woman laughing as Singapore dollar notes and gold confetti rain around her, …"
inline:
  kind: cover
  image: ../../assets/images/home-advertising.jpg
  position: "50% 38%"
  alt: "A woman laughing, a Trust cashback Visa card held over one eye, …"
links: []
---

The body paragraphs go here, in Markdown. A blank line starts a new paragraph.

To put a link on a phrase, write it like this: [Read it on Esquire](https://www.esquiremag.ph/…).
```

| Field | What it does |
|---|---|
| `order` | The card's place on Home: 1 is first. |
| `name` | The client or publication, for your own reference. Not shown. |
| `kicker` | The small capitals label above the title, on the card and the page. |
| `title` | The headline, on the card and the page, and in the browser tab. |
| `cardTitle` | Optional. A different headline for the card on Home; `title` then heads the page only. The browser tab, Google and link previews use this one. |
| `summary` | The card's line on Home. Also the page's description for Google and link previews. |
| `tags` | The little pills under the card, one per line. |
| `standfirst` | The opening paragraph on the project's page, under the title. |
| `card` | The picture on Home, cropped tall (5:7). |
| `hero` | The picture at the top of the project's page, cropped wide (7:5). Add `fit: contain` to show the whole picture on light grey instead, as for a magazine cover (see `eddie-garcia.md`), or `fit: natural` to show the whole picture at its own shape across the column (see `leon-denim.md`). |
| `heroVideo` | Optional. A YouTube film in the hero's place on the page: `youtube:` (the video's id), `title:` and `poster:` (a 1280 × 720 still in `public/media/`, path starting `/media/`). The `hero` picture is still needed: it makes the share image. See `age-assurance.md`. |
| `inline` | A second picture after the body: `kind: cover` (cropped 7:5), `kind: contain` (the whole picture on light grey, as for a magazine cover), or `inline: null` for none. |
| `media` | Optional. Pictures, carousels and videos after the body, in order, each at its own shape (no crop). A picture is `- image:` plus `alt:`. A carousel is `- label:` (what the set is) and `carousel:`, a list of pictures. A video is `- video:`, `poster:` (a still shown before it plays) and `label:` (what it shows, for screen readers), with both files in `public/media/` and paths starting `/media/`; add `width:` and `height:` if it isn't 1920 × 1080. `autoplay: true` plays a video muted while it's on screen, with controls to unmute; `loop: true` also repeats it, with no controls, like a GIF. Any of them takes `credit:`, a line in small mono capitals underneath. See `trust-bank.md`. |
| `links` | Outbound links waiting for a home. They aren't shown anywhere: to show one, write it into the body as `[a phrase](the address)`. |

For each picture: `image` is the file in `src/assets/images/`; `position` says which part of
the picture the crop keeps (`"50% 50%"` is the centre; `"50% 25%"` keeps more of the top); and
`alt` describes the picture for people using screen readers.

**A credit for a licensed picture.** For a picture used under a licence that asks for credit (such as one from Wikimedia Commons), add a line at the very end of the project's body, as in `nba.md`:

```html
<p class="art-credit mono">Home page photo: <a href="LINK TO THE FILE">TITLE</a> by AUTHOR, <a href="LINK TO THE LICENCE">LICENCE</a>, cropped.</p>
```

**A YouTube film inside the body.** Save its still (1280 × 720) as `public/media/<project>/<video id>.jpg`, then paste this between two paragraphs, with the id and title filled in (see `age-assurance.md`). The page shows the still and a play button; YouTube loads, from its privacy-enhanced address, only when someone presses play.

```html
<figure class="yt"><a class="yt-link" href="https://www.youtube.com/watch?v=VIDEO_ID" data-yt="VIDEO_ID" data-title="TITLE"><img src="/media/PROJECT/VIDEO_ID.jpg" alt="" width="1280" height="720" loading="lazy" decoding="async"><span class="yt-play" aria-hidden="true"></span><span class="sr">Play the video “TITLE”</span></a><figcaption class="art-cap mono"><span>TITLE</span></figcaption></figure>
```

**Keep the punctuation as it is.** The copy uses curly quotes (“ ” ’), en and em dashes (– —),
and a no-break space in a few places. Keep each line of front matter in straight double quotes,
as above.

A project can have no body (Alcon has none): the page then shows its title, standfirst and
pictures.

**To add a project,** copy an existing file, give it a new name (lowercase, hyphens: the new
address), change every field, and set `order`. Renumber the others if it goes in the middle.

**To remove one,** delete its file. Files starting with `_` are ignored, so renaming
`smile.md` to `_smile.md` hides that project without deleting it.

---

## 4. Add or edit a Thoughts post

There is no Thoughts list any more (`/thoughts/` sends people to Home, and nothing on Home links
to the posts), but each post keeps its own page and address, set like a project's page: the
label "Thoughts", the title, the description as the opening paragraph, then the post.

Every post is **one plain-text file** in the folder `src/content/thoughts/`. To add a post,
create a new file there ending in `.md` — for example `my-first-post.md` — and start it with
this block (the part between the `---` lines is the "front matter"):

```markdown
---
title: The title of the post
pubDate: 2026-08-01
description: One or two sentences that appear as the post's opening paragraph and preview.
draft: false
---

Write the post here in Markdown. A blank line starts a new paragraph.

## A subheading

- a bullet
- another bullet

[a link](https://example.com) works.
```

| Field | What to put |
|---|---|
| `title` | The post's headline — on the page, in the browser tab and in social-share previews. |
| `listTitle` | *Optional, and no longer shown:* it was the headline on the old Thoughts list. |
| `pubDate` | The date, as `YYYY-MM-DD`. Used by Google and link previews; not shown on the page. |
| `description` | A short summary. Shown as the opening paragraph and in link previews. |
| `draft` | `true` = hidden from the site (a private work-in-progress). `false` = live. |

The type comes in one weight and no italic, so `**bold**` and `*italic*` show as plain text.

**Drafts:** set `draft: true` while you're still writing. A draft never gets its own web page
and is invisible to Google. When it's ready, change it to `draft: false`.

**Optional header image for a post.** Put an image file in `src/assets/images/`, then add
these two lines to the post's front matter:

```markdown
heroImage: ../../assets/images/your-photo.jpg
heroAlt: A short description of the photo, for screen readers.
```

It's cropped wide (7:5), resized and optimised automatically.

---

## 5. Change your details, links, and the CV

**Your bio, contact details and links** live in one file: **`src/consts.ts`**. Open it and edit
the values in quotes. They show in the grey pane on every page.

> **If you change the bio's words,** the bio must still break into six lines in the pane, and a
> number in `src/styles/global.css` (`75.698`, in the rule for `.is-home .bar-link`) that times
> the name fading into the bar on phones must be recomputed. Ask a developer or Claude; the
> formula is in `docs/redesign-2027/HANDOFF.md`, section 6. Then redraw the share
> images (`npm run assets:og`): they set the bio too.

**Your CV.** Your CV lives at `public/MiguelEscobar_2027_CV_Resume.pdf`. To update it later,
replace that file with a new PDF, keeping the **same file name** — the "Download my CV" link
then just works. (`MiguelEscobar_2026_CV_Resume.pdf`, the old address, holds a copy of the same CV,
so links sent out before 2027 still get the current one.)

### Pictures

Every picture on the site lives in `src/assets/images/`, and each project file names the ones it
uses (see [section 3](#3-edit-a-project-or-add-one)). To swap one, put the new file in that folder
and change the file name in the project's `card`, `hero` or `inline`, with its `alt` text.

**You do _not_ need to optimise images yourself.** The site does it at build time — it generates
modern AVIF/WebP versions at several sizes, lazy-loads them, and sets exact dimensions so nothing
jumps around. Just give it a reasonable source file: JPG, about **1200–1600 px on the long edge**.
Pictures are cropped to fill their frame; use `position` to choose what the crop keeps.

---

## 6. Turn on analytics

Optional and free. Until you set it up, analytics simply stay off.

**Analytics (GoatCounter — privacy-friendly, no cookie banner needed).**
1. Sign up at <https://www.goatcounter.com> and pick a site code (e.g. `miguelescobar`).
2. Open `src/consts.ts`, find `GOATCOUNTER_CODE`, and put your code there. Save and publish.

There is no contact form — the grey pane carries your email, phone (WhatsApp), CV and LinkedIn as
plain links, which is the whole contact surface of the site.

---

## 7. Publish changes (it deploys itself)

Once the site is on GitHub (see the next section), **publishing is automatic**: every time you
save your changes to the `main` branch on GitHub, a robot rebuilds the site and puts it live in
a couple of minutes. You can watch it happen under the **Actions** tab of your GitHub repo.

If you're editing on your Mac, the sequence is:

```bash
git add -A
git commit -m "Add a new post"   # describe what you changed
git push
```

(Or use the GitHub Desktop app if you prefer buttons to commands.)

---

## 8. First-time setup: GitHub + domain + DNS

This is a **one-time** setup.

> ✅ **Already done for you:** the repo **`migmescobar/miguel-escobar-site`** is created, `main`
> is pushed, GitHub Pages is set to build from **GitHub Actions**, and the first deploy
> succeeded. Steps **a** and **b** are for reference; what's left is the domain + DNS (steps
> **c–f**), which need your Squarespace login.

### a. Put the code on GitHub _(done)_
The repo lives at <https://github.com/migmescobar/miguel-escobar-site>. Future changes publish
automatically whenever you `git push` (see §7).

### b. Turn on GitHub Pages _(done)_
Source is set to **GitHub Actions** (repo Settings → Pages), using `.github/workflows/deploy.yml`.

### c. Verify your domain (prevents anyone else claiming it)
1. GitHub: click your avatar → **Settings → Pages** (your account-level page settings).
2. Under **Verified domains**, add `miguel-escobar.com`, and add the **TXT record** GitHub
   shows you at your registrar (Squarespace) — see the DNS steps below for where.

### d. Point the domain at GitHub (custom domain)
1. Back in the **repo's** Settings → Pages, set **Custom domain** to `www.miguel-escobar.com`
   and save. (This, not the `public/CNAME` file, is what makes the domain stick — the file is
   just a harmless backup.)
2. Leave **Enforce HTTPS** for now; tick it once the certificate has issued (step f).

### e. Enter DNS records at Squarespace
In Squarespace: **Settings → Domains → miguel-escobar.com → DNS / DNS Settings** (labels vary
slightly; look for "DNS settings" or "Custom records"). Add these records:

**1) One CNAME so `www` points at GitHub:**

| Type | Host / Name | Value / Data |
|---|---|---|
| CNAME | `www` | `migmescobar.github.io` |

**2) Four A records so the bare domain `miguel-escobar.com` reaches GitHub:**

| Type | Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

**3) Four AAAA records (IPv6) for the same bare domain:**

| Type | Host | Value |
|---|---|---|
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |

(If Squarespace uses "Host" you can leave blank or `@` for the bare domain. Also add the
**TXT** verification record from step c here.) With the A/AAAA records in place, the bare
`miguel-escobar.com` will redirect to `www.miguel-escobar.com` automatically.

### f. Finish
- DNS changes can take anywhere from a few minutes to a day to take effect.
- Once GitHub shows the domain as configured and the padlock/certificate is ready, go back to
  **repo Settings → Pages** and tick **Enforce HTTPS**.
- Your Squarespace **domain registration stays with Squarespace** — you're only changing where
  it points. You can do this any time before the old Squarespace site expires.

---

## 9. How the site is organised

```
src/
  pages/                     Each file = one web page
    index.astro              Home (/): the grey pane, then the index of project cards
    work/[slug].astro        The template every project page uses (/work/<name>/)
    thoughts/[...slug].astro The template every Thoughts post uses (the article template)
    404.astro                "Page not found", in the article template
    og/work/, og/thoughts/   The share card for each project and post, drawn at build time
  content/work/              YOUR PROJECTS live here (one .md file each)
  content/thoughts/          Thoughts posts (one .md file each)
  components/
    BaseHead.astro           Titles, descriptions, social-share tags, fonts, analytics
    Side.astro               The grey pane (name, bio, contact links) and the masthead bar
    Article.astro            The article template: back link, label, title, standfirst, pictures, body
    Frame.astro              A picture, optimised, filling its frame
  layouts/BaseLayout.astro   The page shell: the pane beside the index or the article
  lib/seo.ts                 Structured data for search engines (who, what, where)
  lib/shareCard.ts           Draws the per-page share cards
  consts.ts                  ← bio, contact details, GoatCounter setting
  styles/global.css          The whole design: type, colours, layout, hover and scroll effects
  assets/images/             Site images (optimised automatically at build)
  assets/fonts/              Geist Serif and Geist Mono (self-hosted woff2) and their licence
public/                      Files served as-is: CV, favicons, web manifest, OG image, robots.txt,
                             the old reel videos
scripts/                     One-off image scripts (OG card, LinkedIn banner, favicons); fonts for them
docs/redesign-2027/          The design handoff: brief, reference pages, copy, fonts
docs/brand/                  Images for elsewhere: the LinkedIn banner
```

The old addresses `/about/`, `/editorial-work/`, `/advertising-work/`, `/work/` and `/thoughts/`
redirect to Home.

---

## 10. For developers

- **Stack:** Astro 5 (static output, `output: 'static'`), no client framework. One small script
  of its own, in `src/components/Side.astro` (the bio's typing, the email link's copy), plus
  GoatCounter once configured. `@astrojs/sitemap` for the sitemap.
- **Design source:** the **Redesign 2027** page of the Claude Design canvas
  (https://claude.ai/artifact/K1ihWWgnKJb9zWDwyXXzHP; boards `Main`, `ATrustBank`, `MainPhone`,
  `ATrustBankPhone`, `System`). The brief, the boards as standalone pages (`reference/home.html`,
  `reference/article.html`, `reference/design-system.html`) and their stylesheet are in
  `docs/redesign-2027/`. Serve the repo root (e.g. `python3 -m http.server`) and open
  `/docs/redesign-2027/reference/home.html` to compare; their pictures load from `src/assets/images/`.
- **Stylesheet:** `src/styles/global.css` is `docs/redesign-2027/reference/site.css` ported whole
  (comments explain every number; don't round or re-derive them), followed by a short block of
  site additions (picture wrappers, Markdown extras for Thoughts posts, the article rules, the
  bio's typing and cursor).
- **Layout:** 1024 and wider, a fixed grey pane (`--side`) beside `.main`, which scrolls alone;
  under 1024, one scroller (`.app`): the pane as the first screen, then the sticky masthead bar,
  then the index. Everything in the pane is drawn in `--u`, a hundredth of its width. Breakpoints:
  2200 (4 columns), 1279 (2), 1023 (one column of pane and index), a phone on its side (3), 599 (1).
- **Fonts:** **Geist Serif** Regular and **Geist Mono** Regular (Vercel, SIL Open Font License 1.1,
  from the `geist` package 1.10.0), self-hosted woff2, both preloaded, `font-display: swap`. Two
  files make four families with `size-adjust` (`--serif` 86%, `--serif-titles` 90%,
  `--serif-caps` 93.24%, `--mono` 91.3%). One weight, no italic, `font-synthesis: none`.
  `scripts/fonts/` holds TTF copies of the same two files, decompressed unchanged, for the image
  renderer (resvg reads no woff2).
- **Motion:** The bio types itself in once a visit (`sessionStorage`), only where it is on
  screen: the text still to come is laid out but transparent, so its six lines never move, and
  screen readers have it whole throughout. A text cursor stays at its end and blinks. A class set
  in `BaseHead.astro` before the first paint hides the untyped text; it lifts after 3s if the
  script never starts. Pane links and the name blink on hover (pointers that hover only);
  under 1024 the home bar's name fades in on a scroll-driven animation
  (`animation-timeline: scroll(nearest block)`), and the article bar's name fades in on load. None
  of it runs with `prefers-reduced-motion`: the bio shows whole, the cursor still.
- **Email link:** a click copies the address and shows "Email copied" in its place for 1.6s
  (announced to screen readers); where the clipboard is unavailable it opens `mailto:` as before.
- **Images:** `astro:assets` `<Picture>` via `src/components/Frame.astro` → AVIF/WebP with a JPEG
  fallback + `srcset`, explicit dimensions. The first four cards load eagerly at low priority (so
  on phones the fonts come first); each hero eagerly with `fetchpriority="high"`; the rest lazily.
- **Accessibility:** white type on the pane's grey (#BBBBBB) measures 1.9 : 1, below WCAG AA, and
  axe flags it. It is the design's choice; don't change the colours without the designer.
- **SEO:** per-page title and description (Home's are written for search: who, what, where;
  projects use their title and summary), canonical URLs on `www.miguel-escobar.com`,
  `robots` with `max-image-preview:large`, Open Graph + Twitter tags with image size, type and alt,
  `og:locale` `en_GB`. JSON-LD (`src/lib/seo.ts`) on every page: `WebSite` and `Person` (with
  LinkedIn in `sameAs`, also `<link rel="me">`), plus `CollectionPage`/`ItemList` of projects on
  Home, `CreativeWork` + `BreadcrumbList` on projects, `BlogPosting` + `BreadcrumbList` on posts.
  `robots.txt`, the generated sitemap, a web manifest, and `favicon.ico` for crawlers that ask for
  it.
- **Share images:** `public/og-image.png` (Home and any page without its own) and a card per
  project and post (`/og/work/<slug>.jpg`, `/og/thoughts/<slug>.jpg`): the desktop pane as the
  site draws it at a 1200px window, beside the page's hero picture (cropped with its `position`),
  or beside a post's kicker and title on white. All drawn in the site's faces by
  `scripts/lib/cards.mjs`.
- **Config knobs:** `src/consts.ts` (bio, contact info, `GOATCOUNTER_CODE`).
- **Build hooks:** `integrations/prune-assets.mjs` deletes the untransformed original images
  Astro emits on import but never references, so `dist/` stays lean.
  `integrations/rehype-keep-compounds.mjs` binds a spaced em dash to the word before it; it also
  wraps hyphenated compounds in `span.nw`, which the 2027 stylesheet leaves free to break.
- **Checks:** `npm run build` then `npm run validate:html` (html-validate). Re-run axe-core and
  Lighthouse after big changes.

### One-off asset scripts (already run; outputs are committed)
These redraw the derived images (with `@resvg/resvg-js`, `fontkit` and `sharp`). Run them again
after changing the bio in `src/consts.ts`.

```bash
npm run assets:og            # public/og-image.png (1200×630) + docs/brand/linkedin-banner.png (1584×396, no name)
npm run assets:icons         # favicon.svg/.ico/.png, icon-512.png, apple-touch-icon.png: a circle in the pane's grey (#BBBBBB)
```

The per-page share cards are drawn by the build itself; nothing to run.

### Note on `npm audit`
`npm audit` may report advisories in Astro/sharp. They concern server-side rendering and
processing of *untrusted* images at runtime. This site is **fully static** (no server) and only
processes Miguel's own images **at build time**, so they don't apply to what's deployed. Update
Astro when convenient (`npm install astro@latest`) to clear them.
