import { site } from '../site';

/** Structured data for search engines. */
export const person = (base: URL) => ({
  '@type': 'Person',
  '@id': new URL('/#me', base).href,
  name: site.name,
  url: base.href,
  jobTitle: site.jobTitle,
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Instituto Superior Técnico', url: 'https://tecnico.ulisboa.pt' },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: site.country },
  sameAs: [site.github, site.linkedin].filter(Boolean),
});

export const website = (base: URL) => ({
  '@type': 'WebSite',
  name: site.name,
  url: base.href,
  description: site.description,
  publisher: { '@id': new URL('/#me', base).href },
});

export const breadcrumbs = (base: URL, trail: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: new URL(path, base).href,
  })),
});
