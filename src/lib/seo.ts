// Structured data (schema.org JSON-LD) for search engines. Every page carries
// the site and its author; pages add their own nodes: Home the list of
// projects, a project page the work and its breadcrumb, a post the article.
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, CONTACT } from '../consts';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const person = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE_TITLE,
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  jobTitle: 'Writer and editor',
  // The disciplines named on the work itself (its tags).
  knowsAbout: ['Copywriting', 'Editing', 'Journalism', 'Scriptwriting', 'Localisation', 'Brand campaigns'],
  email: `mailto:${CONTACT.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Singapore', addressCountry: 'SG' },
  sameAs: [CONTACT.linkedin],
};

export const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_TITLE,
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
};

const abs = (path: string) => new URL(path, SITE_URL).href;

/** Home: a collection page listing the projects in index order. */
export function homeNodes(projects: { url: string; name: string }[]) {
  return [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/#home`,
      url: `${SITE_URL}/`,
      name: `${SITE_TITLE} — Some work`,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: abs(p.url),
          name: p.name,
        })),
      },
    },
  ];
}

/** A project page: the work, credited to Miguel, and its place under Home. */
export function projectNodes(p: {
  url: string;
  title: string;
  /** The article's own headline, when it differs from the title. */
  headline?: string;
  summary: string;
  standfirst: string;
  kicker: string;
  tags: string[];
  image: string;
}) {
  const url = abs(p.url);
  return [
    {
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      url,
      name: p.title,
      headline: p.headline ?? p.title,
      description: p.summary,
      abstract: p.standfirst,
      genre: p.kicker,
      keywords: p.tags.join(', '),
      image: abs(p.image),
      inLanguage: 'en',
      creator: { '@id': PERSON_ID },
      author: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
      mainEntityOfPage: url,
    },
    breadcrumb(url, p.title),
  ];
}

/** A Thoughts post. */
export function postNodes(p: { url: string; title: string; description: string; published: string; image: string }) {
  const url = abs(p.url);
  return [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#post`,
      url,
      headline: p.title,
      description: p.description,
      datePublished: p.published,
      image: abs(p.image),
      inLanguage: 'en',
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
      isPartOf: { '@id': WEBSITE_ID },
      mainEntityOfPage: url,
    },
    breadcrumb(url, p.title),
  ];
}

function breadcrumb(url: string, name: string) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Some work', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: url },
    ],
  };
}

/** One JSON-LD document: the site, its author and the page's own nodes. */
export function graph(nodes: object[] = []) {
  return { '@context': 'https://schema.org', '@graph': [website, person, ...nodes] };
}
