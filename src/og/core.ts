// Shared by Next.js, Astro and anything else. Do not edit per website.
import { og } from './config';
import manifestJson from './manifest.json';

export type PageInput = {
  path: string; // '/about' or the full request path
  title: string; // page name only, WITHOUT the brand name
  description: string;
  type?: 'website' | 'article';
  image?: string; // optional banner key, e.g. 'services'. Normally leave out.
  imageAlt?: string;
  locale?: string;
  publishedTime?: string; // articles, ISO date
  modifiedTime?: string;
  noindex?: boolean;
};

type Banner = { src: string; width: number; height: number; type: string };
const manifest = manifestJson as Record<string, Banner>;

/** Clean public URL: no query string, no #hash, consistent ending slash. */
export function pageUrl(path: string): string {
  let p = ('/' + path.split(/[?#]/)[0]).replace(/\/{2,}/g, '/').replace(/\/index\.html$|\.html$/, '/');
  p = p.replace(/\/+$/, '');
  return og.siteUrl.replace(/\/+$/, '') + (p === '' ? '/' : p + (og.trailingSlash ? '/' : ''));
}

/** Page's own banner, else its section's banner, else the homepage banner. */
export function findBanner(path: string, key?: string): Banner {
  let k = key ?? decodeURI(new URL(pageUrl(path)).pathname).replace(/^\/|\/$/g, '');
  while (k) {
    if (manifest[k]) return manifest[k];
    if (key) throw new Error(`OG banner "${key}" not found. Add og-src/${key}.png and run make-og.`);
    k = k.includes('/') ? k.slice(0, k.lastIndexOf('/')) : '';
  }
  if (!manifest.home) throw new Error('No default banner. Add og-src/home.png and run make-og.');
  return manifest.home;
}

export function resolve(page: PageInput) {
  if (!page.title?.trim() || !page.description?.trim())
    throw new Error(`OG title and description are required (${page.path})`);
  const banner = findBanner(page.path, page.image);
  return {
    title: page.title.trim(),
    fullTitle: page.title.includes(og.siteName) ? page.title.trim() : `${page.title.trim()} | ${og.siteName}`,
    description: page.description.trim(),
    url: pageUrl(page.path),
    type: page.type ?? 'website',
    locale: page.locale ?? og.locale,
    robots: `${page.noindex ? 'noindex' : 'index'}, follow, max-image-preview:large`,
    image: {
      url: og.siteUrl.replace(/\/+$/, '') + banner.src,
      width: banner.width,
      height: banner.height,
      type: banner.type,
      alt: page.imageAlt ?? og.defaultAlt,
    },
  };
}

/** Plain list of <meta> tags, for Astro, Next.js Pages Router or any other framework. */
export function metaTags(page: PageInput): Record<string, string>[] {
  const r = resolve(page);
  const property = (property: string, content?: string) => ({ property, content });
  const name = (name: string, content?: string) => ({ name, content });
  return [
    name('description', r.description),
    name('robots', r.robots),
    property('og:title', r.title),
    property('og:description', r.description),
    property('og:url', r.url),
    property('og:type', r.type),
    property('og:site_name', og.siteName),
    property('og:locale', r.locale),
    property('og:image', r.image.url),
    property('og:image:type', r.image.type),
    property('og:image:width', String(r.image.width)),
    property('og:image:height', String(r.image.height)),
    property('og:image:alt', r.image.alt),
    property('article:published_time', r.type === 'article' ? page.publishedTime : undefined),
    property('article:modified_time', r.type === 'article' ? page.modifiedTime : undefined),
    name('twitter:card', 'summary_large_image'),
    name('twitter:site', og.twitterSite),
    name('twitter:title', r.title),
    name('twitter:description', r.description),
    name('twitter:image', r.image.url),
    name('twitter:image:alt', r.image.alt),
  ].filter((t) => t.content) as Record<string, string>[];
}
