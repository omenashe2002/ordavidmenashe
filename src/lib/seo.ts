import { SITE } from '../site';
import { tagSlug } from './posts';

/** Facts about the site's author, written the way search engines expect (schema.org "Person"). */
export function personSchema(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': new URL('/#person', site).href,
    name: SITE.name,
    url: site.href,
    image: new URL('/og.png', site).href,
    sameAs: [SITE.linkedin],
    description: SITE.description,
    affiliation: { '@type': 'EducationalOrganization', name: 'Fordham University School of Law' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'University of Maryland' }],
    knowsAbout: ['Digital assets', 'Decentralized finance', 'Artificial intelligence', 'Law'],
  };
}

export function websiteSchema(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': new URL('/#website', site).href,
    name: SITE.name,
    url: site.href,
    description: SITE.description,
    inLanguage: 'en',
    author: { '@id': new URL('/#person', site).href },
  };
}

/**
 * The authors of a piece. The site's owner is always the first (with the full details); when the article has a byline with
 * more names ("A, B & C"), the others are listed too, so a co-written paper is credited to everyone.
 */
function authors(byline: string | undefined, site: URL) {
  const owner = { '@id': new URL('/#person', site).href, '@type': 'Person', name: SITE.name, url: site.href };
  const names = (byline ?? '')
    .split(/,|&|\band\b/)
    .map((name) => name.trim())
    .filter(Boolean);
  if (names.length < 2) return owner;
  return [owner, ...names.slice(1).map((name) => ({ '@type': 'Person', name }))];
}

export function articleSchema(
  entry: {
    data: {
      title: string;
      description: string;
      date: Date;
      tags: readonly string[];
      byline?: string;
      status?: 'draft' | 'forthcoming' | 'published';
      draftDate?: Date;
      updatedDate?: Date;
    };
  },
  site: URL,
  path: string,
  imagePath: string,
) {
  const url = new URL(path, site).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.data.title,
    description: entry.data.description,
    datePublished: entry.data.date.toISOString().slice(0, 10),
    // The last revision, or the posting date when it has not been revised, so the two dates never disagree.
    dateModified: (entry.data.updatedDate ?? entry.data.date).toISOString().slice(0, 10),
    ...(entry.data.draftDate ? { dateCreated: entry.data.draftDate.toISOString().slice(0, 10) } : {}),
    ...(entry.data.status ? { creativeWorkStatus: entry.data.status === 'published' ? 'Published' : entry.data.status === 'draft' ? 'Draft' : 'Forthcoming' } : {}),
    image: [new URL(imagePath, site).href],
    mainEntityOfPage: url,
    url,
    inLanguage: 'en',
    ...(entry.data.tags.length > 0 ? { keywords: entry.data.tags.map(tagSlug).join(', ') } : {}),
    author: authors(entry.data.byline, site),
  };
}
