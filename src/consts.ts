// ─────────────────────────────────────────────────────────────────────────────
// Site-wide settings. If you're not a developer, these are the only values you'll
// normally need to change. Each one is explained in the README.
// ─────────────────────────────────────────────────────────────────────────────

/** Canonical production origin. Must match `site` in astro.config.mjs. */
export const SITE_URL = 'https://www.miguel-escobar.com';

export const SITE_TITLE = 'Miguel Escobar';
/** The bio in the grey pane: a sentence, then the status (kept as <strong> for meaning; it renders
 *  regular). The no-break space keeps "to work." together. If the bio's words or its line count
 *  change, recompute the 75.698 in the bar's --fade-from (global.css; see docs/redesign-2027/HANDOFF.md §6). */
export const BIO = {
  text: 'Former magazine editor and agency creative, now moving into tech.',
  status: 'Based in Singapore and open to\u00a0work.',
};

/** Home's meta description: the bio. */
export const SITE_DESCRIPTION = `${BIO.text} ${BIO.status}`;

/** Contact details: the links under the pane's second rule, on every page. */
export const CONTACT = {
  email: 'migmescobar@gmail.com',
  phoneDisplay: '+65 9851 7897',
  /** The phone number opens a WhatsApp chat (wa.me takes the number without + or spaces). */
  phoneHref: 'https://wa.me/6598517897',
  linkedin: 'https://www.linkedin.com/in/mig-escobar',
  /** CV lives in /public. Replace the file there to update the download. */
  cv: '/MiguelEscobar_2026_CV_Resume.pdf',
};

/** The pane's contact links, in order: two columns, email and phone, then CV and LinkedIn. */
export const CONTACT_LINKS = [
  { label: CONTACT.email, href: `mailto:${CONTACT.email}`, newTab: false },
  { label: CONTACT.phoneDisplay, href: CONTACT.phoneHref, newTab: true },
  { label: 'Connect on LinkedIn', href: CONTACT.linkedin, newTab: true },
  { label: 'Download my CV', href: CONTACT.cv, newTab: true },
];

// ── Analytics ───────────────────────────────────────────────────────────────
// Create a free site at https://www.goatcounter.com and put your code here
// (the part before ".goatcounter.com"). Leave as-is to disable analytics.
export const GOATCOUNTER_CODE = 'YOUR_GOATCOUNTER_CODE';

/** True once the GoatCounter code has been filled in. */
export const GOATCOUNTER_READY = GOATCOUNTER_CODE !== 'YOUR_GOATCOUNTER_CODE';
