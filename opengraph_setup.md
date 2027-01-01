# OpenGraph & Link Preview Rulebook

A reusable setup that shows the **large 1200 × 630 banner** when any page is shared. It works with Next.js, Astro and any other website.

Checked on 2 January 2027 with Next.js 16.5 and Astro 7.5.

## Contents
1. [What you can and cannot control](#1-what-you-can-and-cannot-control)
2. [The rules](#2-the-rules)
3. [Platform requirements](#3-platform-requirements)
4. [Setup for a new website](#4-setup-for-a-new-website)
5. [Next.js](#5-nextjs)
6. [Astro](#6-astro)
7. [Any other website](#7-any-other-website)
8. [Banner design](#8-banner-design)
9. [Testing and clearing old previews](#9-testing-and-clearing-old-previews)
10. [Troubleshooting](#10-troubleshooting)
11. [Code files](#11-code-files)
12. [Sources](#12-sources)

---

## 1. What you can and cannot control

Your page supplies a title, description and banner. Each app then decides how to draw the card. No tag can force a large card every time.

- **One setup covers every device.** Android, iPhone, tablet and laptop apps all read the same tags. You do not need separate images or code for each device.
- **Some places always use a small card**, such as replies, compact chat lists, and messages composed and sent from **WhatsApp Desktop for Windows** (even when the link is configured correctly). Links sent from **WhatsApp Mobile (Android or iPhone)** attach the high-resolution banner, which both mobile and desktop display full-width when received.
- **Messages already sent keep their old preview.** Changes affect new shares only.
- **The sender can remove the preview**, and a receiver's privacy settings can hide it.

Following this guide gives every new share the best chance of the large banner.

---

## 2. The rules

1. **Use one `og:image` per page, 1200 × 630.** Never add a second square image. Discord shows two images as a gallery, and other apps choose for themselves.
2. **Use full `https://` addresses** for `og:image` and `og:url`. Never use `/og.jpg`.
3. **Always include the image width and height.** Facebook can then show the image on the very first share.
4. **Set `twitter:card` to `summary_large_image`.** Discord and Slack use it for the large layout too, not only X.
5. **Use a baseline JFIF JPG under 150 KB (and never above 300 KB).** WhatsApp's documented limit is 600 KB, but strict preview decoders can drop the image or fall back to a small cropped thumbnail if the file uses progressive encoding (`SOF2`), `4:4:4` chroma subsampling, or embedded metadata blocks (such as C2PA/JUMBF or large ICC profiles). Encode as standard **Baseline JPG (`SOF0`)**, **`4:2:0`** chroma subsampling, with metadata stripped and a standard JFIF `APP0` header.
6. **Give every page its own title, description and `og:url`.** Leave the brand out of `og:title` and put it in `og:site_name`. Apple and WhatsApp both ask for this.
7. **Put the tags in the HTML your server sends, high in `<head>`.** Preview crawlers generally do not run JavaScript. WhatsApp reads only the first 300 KB.
8. **A changed banner needs a new file name.** Apps save images by address. The generator in this guide does this for you.
9. **Keep old banner files online.** Earlier shares may still use them.
10. **Let crawlers in.** The page and image must open without a login, firewall challenge or `robots.txt` block.

`og:image:secure_url` is not needed when `og:image` is already `https://`.

---

## 3. Platform requirements

| App | What it asks for | Refresh an old preview |
| :-- | :-- | :-- |
| **WhatsApp** | Under 600 KB, at least 300 px wide, no wider than 4:1 | No official tool. Test with `?v=2` at the end of the link |
| **Facebook, Messenger** | 1200 × 630 recommended, 600 × 315 minimum for a large card, 8 MB maximum | [Sharing Debugger](https://developers.facebook.com/tools/debug/), then "Scrape Again" |
| **LinkedIn** | 1200 × 627 minimum, 1.91:1, 5 MB maximum | [Post Inspector](https://www.linkedin.com/post-inspector/) |
| **X** | `summary_large_image`, under 5 MB, no SVG. Crops to about 2:1 | No reliable tool. Test with `?v=2` |
| **Telegram** | Reads the OpenGraph tags | Send the link to [@WebpageBot](https://t.me/WebpageBot) |
| **iMessage** | At least 900 px wide, page under 1 MB | No tool. Test with `?v=2` |
| **Discord** | `summary_large_image` for the large layout | Wait about 30 minutes, or use `?v=2` |
| **Slack** | `summary_large_image` for the largest image | Wait about 30 minutes |
| **Google Search, Discover** | May use `og:image` as the thumbnail. Needs `max-image-preview:large` | Request indexing in Search Console |

A single 1200 × 630 baseline JFIF JPG under 150 KB meets all of these.

**If Google Discover matters to a page**, note that Google advises against logos and text in the preferred image. Keep the designed banner in `og:image` for sharing, and give Google a clean photo through the schema.org `primaryImageOfPage` property. Google chooses automatically, so neither is guaranteed.

---

## 4. Setup for a new website

**Step 1. Copy the files.** Use the `nextjs` or `astro` folder from `og-starter-kit.zip`, or copy the code from [section 11](#11-code-files).

```
og-src/               your original banner pictures
public/og/            finished banners (created for you)
scripts/make-og.mjs   creates the banners
scripts/check-og.mjs  checks every page
src/og/config.ts      the only file you edit per website
src/og/core.ts        shared logic
src/og/manifest.json  list of banners (created for you)
src/og/next.ts  or  src/og/Seo.astro
```

If a Next.js project has no `src` folder, still keep these files in `src/og` and import them with a relative path, such as `../src/og/next`.

**Step 2. Fill in `src/og/config.ts`.** Use the real production domain, even while working locally. Set `trailingSlash` to match your live URLs, and set the same value in the framework's own config.

**Step 3. Add banner pictures to `og-src/`.** Only `home` is required.

| File | Used on |
| :-- | :-- |
| `og-src/home.png` | The homepage and every page without its own banner |
| `og-src/services.png` | `/services` and everything below it |
| `og-src/blog/my-post.png` | `/blog/my-post` only |
| `og-src/team.cover.jpg` | `/team`, as a photo cropped to fill |

Each page looks for its own banner, then its section's, then the homepage's. No page is left without an image.

Normal files are never cropped. They are padded with the colour of their top-left pixel. Add `.cover` to the name only for photos without text or logos.

**Step 4. Create the banners.**

```bash
npm i -D sharp
node scripts/make-og.mjs
```

Run this again whenever you add or change a picture. Commit `public/og/` and `src/og/manifest.json`. By default, `make-og.mjs` keeps older hashed files online (per Rule 9); pass `--clean` only when replacing broken pre-launch files.

**Serve `/og/` with long-lived immutable cache headers.** Because filenames already include a content hash, configure your host to send `Cache-Control: public, max-age=31536000, immutable` on `/og/*`. On Vercel (which defaults static files to `max-age=0, must-revalidate`), add a `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/og/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

**Step 5. Connect the pages** using section 5, 6 or 7.

**Step 6. Check before and after going live** using [section 9](#9-testing-and-clearing-old-previews).

---

## 5. Next.js

### Root layout
`src/app/layout.tsx`

```tsx
import { rootMeta } from '@/og/next';

export const metadata = rootMeta('What the company does, in one sentence.');
```

This is a safety net. A page that forgets its own tags still gets the banner, but it has no `og:url`, and the checker reports it.

### Normal pages
`src/app/about/page.tsx`

```tsx
import { pageMeta } from '@/og/next';

export const metadata = pageMeta({
  path: '/about',
  title: 'About us',
  description: 'Who we are and how we work.',
});
```

### Dynamic pages
`src/app/blog/[slug]/page.tsx`

```tsx
import { notFound } from 'next/navigation';
import { pageMeta } from '@/og/next';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug); // your own function
  if (!post) notFound();

  return pageMeta({
    path: `/blog/${slug}`,
    title: post.title,
    description: post.summary,
    type: 'article',
    publishedTime: post.date, // ISO date, e.g. 2027-01-02
  });
}
```

### Older projects with a `/pages` folder

```tsx
import { Seo } from '@/og/PagesRouterSeo';

<Seo path="/about" title="About us" description="Who we are and how we work." />
```

### Next.js traps
- **Never write a partial `openGraph` object in a page.** It replaces the whole block from the layout, so the image disappears. Always use `pageMeta()`.
- **Do not put metadata in a file marked `'use client'`.** Keep the page as a server component and move the interactive part into its own file.
- **Delete any `opengraph-image` or `twitter-image` files** inside `app/`. They override the tags set here.
- **Leave `htmlLimitedBots` alone.** Next.js may send slow metadata late to browsers, but it waits for known preview crawlers. If you changed this setting, check that those crawlers are still covered.
- **With Cache Components turned on**, a build can fail when `generateMetadata` reads live data. Add `'use cache'` inside it when the data can be cached.

---

## 6. Astro

### Shared layout
`src/layouts/Layout.astro`

```astro
---
import Seo from '../og/Seo.astro';
import type { ComponentProps } from 'astro/types';

const seo = Astro.props as ComponentProps<typeof Seo>;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <Seo {...seo} />
  </head>
  <body><slot /></body>
</html>
```

### Normal pages

```astro
---
import Layout from '../layouts/Layout.astro';
---

<Layout title="About us" description="Who we are and how we work.">
  <h1>About us</h1>
</Layout>
```

### Dynamic pages and content collections

```astro
<Layout
  title={post.data.title}
  description={post.data.summary}
  type="article"
  publishedTime={post.data.date.toISOString()}
>
  <Content />
</Layout>
```

The page address is detected automatically. The build stops if a title or description is missing.

### Astro traps
- **Remove old tags.** Delete any existing `<title>`, description, robots, canonical, `og:` and `twitter:` tags from the layout, or they will appear twice.
- **Place `<Seo>` near the top of `<head>`**, before large inline styles or scripts.
- **Match the ending slash.** Set `trailingSlash` to `'always'` or `'never'` in `astro.config.mjs`, and use the same choice in `src/og/config.ts`.

---

## 7. Any other website

For WordPress, Shopify, plain HTML or anything else, every page's `<head>` needs the block below. On WordPress, set the same values in your SEO plugin instead of adding a second copy.

```html
<title>About us | Brand Name</title>
<meta name="description" content="Who we are and how we work.">
<link rel="canonical" href="https://yourdomain.com/about">
<meta name="robots" content="index, follow, max-image-preview:large">

<meta property="og:title" content="About us">
<meta property="og:description" content="Who we are and how we work.">
<meta property="og:url" content="https://yourdomain.com/about">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Brand Name">
<meta property="og:locale" content="en_IN">
<meta property="og:image" content="https://yourdomain.com/og/about-v1.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="What the banner shows">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="About us">
<meta name="twitter:description" content="Who we are and how we work.">
<meta name="twitter:image" content="https://yourdomain.com/og/about-v1.jpg">
```

Here you rename the file yourself when the picture changes: `about-v1.jpg`, then `about-v2.jpg`.

**React, Vue or Vite apps without server rendering** send an almost empty page, so crawlers see no tags. Prerender the public pages or move them to Next.js or Astro. Adding the tags with JavaScript will not work reliably.

---

## 8. Banner design

- **Canvas:** 1200 × 630 px.
- **Safe area:** keep logos and text at least 60 px from every edge. X trims the top and bottom slightly.
- **Small screens:** view the banner at 300 px wide. If the headline is hard to read, make it larger or cut words.
- **Words:** logo and one short headline. The app already shows the title and description.
- **Small square cards:** some apps crop to the middle. Keep something recognisable near the centre where the design allows.
- **No buttons or menus.** Nothing in the picture can be clicked.
- **Start from the original artwork**, not a screenshot, so edges stay sharp.
- **App icon:** also provide a square `apple-touch-icon` of 180 × 180 px. iMessage uses it when no banner is available.

---

## 9. Testing and clearing old previews

### Before deploying

```bash
# Next.js
npm run build && npm start
node scripts/check-og.mjs http://localhost:3000

# Astro
npm run build && npm run preview
node scripts/check-og.mjs http://localhost:4321
```

### After deploying

```bash
node scripts/check-og.mjs https://yourdomain.com
```

The checker follows your sitemap and internal links. On each page it checks the tags, address, image size and weight. It also requests the homepage and every banner under the names used by WhatsApp, Facebook, LinkedIn, X, Telegram, Slack and Discord. It ends with an error code when something is wrong, so it can stop a bad deployment.

It imitates those apps from your computer. A firewall can still treat their real servers differently, so finish with the phone test below.

### Clear old previews
1. **Facebook:** Sharing Debugger, then "Scrape Again". Do not rely on this to refresh WhatsApp.
2. **LinkedIn:** Post Inspector, then "Inspect".
3. **Telegram:** send the link to @WebpageBot.
4. **WhatsApp, X, iMessage:** test with `https://yourdomain.com/?v=2`. This only proves the new setup works. The normal link updates when the app's saved copy expires.

### Phone test
- [ ] WhatsApp on Android
- [ ] WhatsApp on iPhone
- [ ] WhatsApp Desktop (received from a phone — **send the test link from Android or iPhone**, not from WhatsApp Desktop for Windows itself, because WhatsApp Desktop only attaches compact small-square previews on outgoing messages)
- [ ] Telegram
- [ ] Facebook or Messenger
- [ ] LinkedIn
- [ ] One inner page and one blog or product page, not only the homepage

In WhatsApp, **wait for the preview to appear before pressing send**. Allow up to 10 seconds.

---

## 10. Troubleshooting

| Problem | Likely cause | Fix |
| :-- | :-- | :-- |
| Small square card | Sent from WhatsApp Desktop for Windows instead of Mobile, progressive/`4:4:4` JPG, embedded `c2pa`/metadata chunks, missing width and height, a second `og:image`, or a saved old preview | Test sending from **WhatsApp Mobile** (wait for preview before sending), run the generator for baseline `SOF0` / `4:2:0` JFIF output, run the checker, and test with `?v=2` |
| Title but no picture | Image too heavy, a relative address, or blocked | Use a JPG under 300 KB and check that it opens in a private window |
| No preview at all | Login, firewall or tags added by JavaScript | Allow preview crawlers and send the tags from the server |
| Old picture | Saved preview | Use a new file name, then clear it using section 9 |
| Inner page shows homepage details | Tags inherited from the layout | Use `pageMeta()` or pass the page's own title |
| Works in test tools, not in WhatsApp | Message sent too early, or the image is over the limit | Wait for the preview and check the file size |
| Preview site on Vercel shows nothing | Deployment protection asks for a login | Test on the production domain |
| Works on iPhone, not on Android, or the reverse | Saved copy or an old app version | Test with `?v=2` and update the app |

**Cloudflare or another firewall:** if the checker passes but real shares fail, look in the security log for blocked requests from `WhatsApp`, `facebookexternalhit`, `LinkedInBot`, `Twitterbot` or `TelegramBot`, and allow them.

---

## 11. Code files

These match `og-starter-kit.zip`.

### `src/og/config.ts`
Both. Edit this one for each website.

```ts
// The ONLY file you edit per website.
export const og = {
  siteUrl: 'https://yourdomain.com', // production domain, https, no slash at the end
  siteName: 'Brand Name',
  locale: 'en_IN',
  trailingSlash: false, // match your live URLs: /about = false, /about/ = true
  defaultAlt: 'Brand Name: what the banner shows',
  twitterSite: '', // '@handle', or leave empty
};
```

### `src/og/core.ts`
Both.

```ts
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
```

### `src/og/manifest.json`
Both. Start with this, then the generator fills it in.

```json
{}
```

### `src/og/next.ts`
Next.js only.

```ts
// Next.js App Router only.
import type { Metadata } from 'next';
import { og } from './config';
import { findBanner, resolve, type PageInput } from './core';

const site = og.twitterSite || undefined;

/** Use in the root layout. Safety net for any page that forgets pageMeta(). */
export function rootMeta(description: string): Metadata {
  const b = findBanner('/');
  const images = [{ url: b.src, width: b.width, height: b.height, type: b.type, alt: og.defaultAlt }];
  return {
    metadataBase: new URL(og.siteUrl),
    title: { default: og.siteName, template: `%s | ${og.siteName}` },
    description,
    openGraph: { type: 'website', siteName: og.siteName, locale: og.locale, images },
    twitter: { card: 'summary_large_image', site, images },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
  };
}

/** Use in every page. */
export function pageMeta(page: PageInput): Metadata {
  const r = resolve(page);
  const base = { title: r.title, description: r.description, url: r.url, siteName: og.siteName, locale: r.locale, images: [r.image] };
  return {
    title: { absolute: r.fullTitle },
    description: r.description,
    alternates: { canonical: r.url },
    openGraph:
      r.type === 'article'
        ? { ...base, type: 'article', publishedTime: page.publishedTime, modifiedTime: page.modifiedTime }
        : { ...base, type: 'website' },
    twitter: { card: 'summary_large_image', site, title: r.title, description: r.description, images: [{ url: r.image.url, alt: r.image.alt }] },
    robots: { index: !page.noindex, follow: true, 'max-image-preview': 'large' },
  };
}
```

### `src/og/PagesRouterSeo.tsx`
Next.js with a `/pages` folder only.

```tsx
// Next.js Pages Router only (older projects with a /pages folder).
import Head from 'next/head';
import { metaTags, resolve, type PageInput } from './core';

export function Seo(page: PageInput) {
  const r = resolve(page);
  return (
    <Head>
      <title>{r.fullTitle}</title>
      <link rel="canonical" href={r.url} key="canonical" />
      {metaTags(page).map((tag) => (
        <meta {...tag} key={tag.property ?? tag.name} />
      ))}
    </Head>
  );
}
```

### `src/og/Seo.astro`
Astro only.

```astro
---
// Astro only. Place inside <head>, in the shared layout.
import { metaTags, resolve, type PageInput } from './core';

type Props = Omit<PageInput, 'path'> & { path?: string };
const page: PageInput = { ...Astro.props, path: Astro.props.path ?? Astro.url.pathname };
const r = resolve(page);
---

<title>{r.fullTitle}</title>
<link rel="canonical" href={r.url} />
{metaTags(page).map((tag) => <meta {...tag} />)}
```

### `scripts/make-og.mjs`
Both. Creates the banners.

```js
// Turns og-src/**/*.{png,jpg,jpeg,webp} into 1200x630 JPG banners in public/og/.
//   og-src/home.png            homepage + default for every page
//   og-src/services.png        /services and everything below it
//   og-src/blog/my-post.png    /blog/my-post only
//   og-src/team.cover.jpg      ".cover" = photo: crop to fill. Otherwise nothing is cropped.
// Needs: npm i -D sharp
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const W = 1200, H = 630, MAX = 150 * 1024;
const JFIF_APP0 = Buffer.from([
  0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46, 0x49, 0x46, 0x00,
  0x01, 0x01, 0x01, 0x00, 0x48, 0x00, 0x48, 0x00, 0x00,
]);

// Strip non-pixel metadata (e.g. C2PA/JUMBF) via raw pixel decode and prepend a standard 72 DPI
// JFIF APP0 header so strict link-preview decoders reliably render the full banner.
function ensureJfifBaseline(buf) {
  if (buf.readUInt16BE(0) !== 0xffd8 || buf.readUInt16BE(2) === 0xffe0) return buf;
  return Buffer.concat([buf.subarray(0, 2), JFIF_APP0, buf.subarray(2)]);
}

// Keep previous hashed banners online by default (Rule 9); pass --clean to prune stale files.
if (process.argv.includes('--clean')) await rm(path.join('public', 'og'), { recursive: true, force: true });
const files = (await readdir('og-src', { recursive: true })).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const cover = /\.cover\.\w+$/i.test(file);
  const key = file.split(path.sep).join('/').replace(/(\.cover)?\.\w+$/i, '');
  if (manifest[key]) throw new Error(`Two source files for "${key}". Keep one.`);

  const input = await readFile(path.join('og-src', file));
  const src = await sharp(input).rotate().toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (src.info.width < W) console.warn(`! ${file} is only ${src.info.width}px wide and may look blurry. Use ${W}px or more.`);

  // Padding takes the colour of the top-left pixel (white if it is transparent).
  const background = src.data[3] === 255 ? { r: src.data[0], g: src.data[1], b: src.data[2] } : '#ffffff';
  const canvas = await sharp(src.data, { raw: { width: src.info.width, height: src.info.height, channels: src.info.channels } })
    .flatten({ background })
    .resize(W, H, { fit: cover ? 'cover' : 'contain', background })
    .raw()
    .toBuffer({ resolveWithObject: true });

  let out, quality = 88;
  do {
    const rawJpg = await sharp(canvas.data, { raw: { width: canvas.info.width, height: canvas.info.height, channels: canvas.info.channels } })
      .jpeg({ quality, progressive: false, chromaSubsampling: '4:2:0', optimizeCoding: true, mozjpeg: false })
      .toBuffer();
    out = ensureJfifBaseline(rawJpg);
    quality -= 4;
  } while (out.length > MAX && quality >= 60);
  if (out.length > MAX) throw new Error(`${file} is still over ${Math.round(MAX / 1024)} KB. Use a simpler image.`);

  // The name contains a fingerprint of the picture: new picture = new URL = no stale cache.
  const hash = createHash('sha256').update(out).digest('hex').slice(0, 8);
  const src_ = `/og/${key}-${hash}.jpg`;
  await mkdir(path.dirname(path.join('public', src_)), { recursive: true });
  await writeFile(path.join('public', src_), out);
  manifest[key] = { src: src_, width: W, height: H, type: 'image/jpeg' };
  console.log(`✓ ${key}  ${Math.round(out.length / 1024)} KB  ${src_}`);
}

if (!manifest.home) throw new Error('og-src/home.png (or .jpg) is required: it is the default banner.');
await mkdir('src/og', { recursive: true });
await writeFile('src/og/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
```

### `scripts/check-og.mjs`
Both. Checks every page.

```js
// Checks the link preview tags of every page.
//   node scripts/check-og.mjs https://yourdomain.com      live site
//   node scripts/check-og.mjs http://localhost:3000       before deploying
// Finds pages from the sitemap and by following internal links. Needs Node 20+. No packages.
const start = new URL(process.argv[2] ?? 'http://localhost:3000');
const LIMIT = Number(process.argv[3] ?? 500);
const local = ['localhost', '127.0.0.1'].includes(start.hostname);
const BOTS = {
  WhatsApp: 'WhatsApp/2.24.1.1 A',
  Facebook: 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
  LinkedIn: 'LinkedInBot/1.0 (compatible; Mozilla/5.0; +http://www.linkedin.com)',
  X: 'Twitterbot/1.0',
  Telegram: 'TelegramBot (like TwitterBot)',
  Slack: 'Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)',
  Discord: 'Mozilla/5.0 (compatible; Discordbot/2.0; +https://discordapp.com)',
};
const errors = [], warnings = [], images = new Map(), seen = new Set(), queue = [];
const get = (url, ua = BOTS.WhatsApp) => fetch(url, { headers: { 'user-agent': ua }, signal: AbortSignal.timeout(20000) });
const decode = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((m) => [m[1].toLowerCase(), decode(m[2] ?? m[3])]));
const clean = (u) => { const x = new URL(u); return x.origin + (x.pathname.replace(/\/$/, '') || '/'); };
const here = (u) => { const x = new URL(u); return local ? new URL(x.pathname + x.search, start) : x; };

function add(href, base) {
  let u; try { u = new URL(href, base); } catch { return; }
  if (u.origin !== start.origin || /\.(?!html?$)[a-z0-9]{2,5}$/i.test(u.pathname) || /^\/(api|_next|_astro|cdn-cgi)\//.test(u.pathname)) return;
  const k = clean(u);
  if (!seen.has(k)) { seen.add(k); queue.push(u.origin + u.pathname); }
}

async function sitemap(url, depth = 0) {
  const r = await get(url).catch(() => null);
  if (!r?.ok || depth > 3) return;
  for (const [, loc] of (await r.text()).matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) {
    let u; try { u = here(decode(loc)); } catch { continue; }
    if (/\.xml$/.test(u.pathname)) await sitemap(u, depth + 1); else add(u, start);
  }
}

function inspectImage(b) { // dimensions plus baseline JFIF checks for PNG or JPG
  if (b.readUInt32BE(0) === 0x89504e47) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), format: 'png' };
  if (b.readUInt16BE(0) !== 0xffd8) return null;
  let w, h, progressive = false, hasJfif = false, heavyMeta = false;
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m === 0xd8 || m === 0xd9 || m === 0x00 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue; }
    const len = b.readUInt16BE(i + 2);
    if (m === 0xe0) hasJfif = true;
    else if (m >= 0xe1 && m <= 0xef && len > 1024) heavyMeta = true;
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) {
      progressive ||= m === 0xc2;
      w = b.readUInt16BE(i + 7);
      h = b.readUInt16BE(i + 5);
    }
    if (m === 0xda) break;
    i += 2 + len;
  }
  return w && h ? { w, h, format: 'jpeg', progressive, hasJfif, heavyMeta } : null;
}

async function checkPage(url) {
  const at = new URL(url).pathname, bad = (m) => errors.push(`${at}  ${m}`), warn = (m) => warnings.push(`${at}  ${m}`);
  const r = await get(url).catch((e) => { bad(`could not load: ${e.message}`); return null; });
  if (!r) return;
  if (r.status === 404 && at !== start.pathname) return warn('linked page returns 404');
  if (!r.ok) return bad(`returns HTTP ${r.status}`);
  if (!/html/.test(r.headers.get('content-type') ?? '')) return;
  if (new URL(r.url).origin !== start.origin) return bad(`redirects to ${r.url}`);
  const html = await r.text();
  for (const [t] of html.matchAll(/<a\s[^>]*>/gi)) { const h = attrs(t).href; if (h) add(h, r.url); }
  const end = html.search(/<\/head>/i), head = end < 0 ? html : html.slice(0, end), tags = {};
  for (const [t] of head.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').matchAll(/<meta\s[^>]*>/gi)) {
    const a = attrs(t), k = a.property ?? a.name;
    if (k) (tags[k.toLowerCase()] ??= []).push(a.content ?? '');
  }
  const one = (k) => tags[k]?.[0]?.trim();
  for (const k of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height']) {
    if (!one(k)) bad(`missing ${k} in <head>`);
    else if (tags[k].length > 1) bad(`${tags[k].length} ${k} tags, should be 1`);
  }
  if (one('twitter:card') !== 'summary_large_image') bad('twitter:card is not summary_large_image');
  if (one('twitter:image') && one('twitter:image') !== one('og:image')) warn('twitter:image differs from og:image');
  if (one('og:url') && here(one('og:url')).pathname.replace(/\/$/, '') !== new URL(r.url).pathname.replace(/\/$/, '')) bad(`og:url points to another page: ${one('og:url')}`);
  if (one('og:url') && !local && new URL(one('og:url'), start).origin !== start.origin) bad(`og:url uses another domain: ${one('og:url')}`);
  const pos = Buffer.byteLength(html.slice(0, html.search(/og:image/i)));
  if (pos > 300 * 1024) bad('og:image is beyond the first 300 KB of HTML'); else if (pos > 32 * 1024) warn(`og:image starts at ${Math.round(pos / 1024)} KB. Move the tags higher in <head>.`);
  const img = one('og:image');
  if (!img) return;
  if (!/^https:\/\//.test(img)) return bad(`og:image must start with https:// (${img})`);
  if (!images.has(img)) images.set(img, { at, w: +one('og:image:width'), h: +one('og:image:height') });
}

async function checkImage(url, { at, w, h }) {
  const bad = (m) => errors.push(`image ${url} (first used on ${at})  ${m}`);
  for (const [name, ua] of Object.entries(BOTS)) {
    const r = await get(here(url), ua).catch(() => null);
    if (!r?.ok) { bad(`${name} gets ${r ? 'HTTP ' + r.status : 'no answer'}`); continue; }
    if (name !== 'WhatsApp') { await r.arrayBuffer(); continue; }
    const type = r.headers.get('content-type') ?? '', b = Buffer.from(await r.arrayBuffer());
    if (!/^image\/(jpeg|png)/.test(type)) { bad(`is "${type}". Use JPG or PNG.`); continue; }
    if (b.length >= 600 * 1024) bad(`is ${Math.round(b.length / 1024)} KB, WhatsApp's limit is 600 KB`);
    else if (b.length > 150 * 1024) warnings.push(`image ${url} is ${Math.round(b.length / 1024)} KB, aim for under 150 KB`);
    const info = inspectImage(b);
    if (!info) { bad('could not be read'); continue; }
    if (w && h && (info.w !== w || info.h !== h)) bad(`is ${info.w}x${info.h} but the tags say ${w}x${h}`);
    if (info.w < 1200 || Math.abs(info.w / info.h - 1.91) > 0.03) bad(`is ${info.w}x${info.h}, should be 1200x630`);
    if (info.format === 'jpeg' && (info.progressive || !info.hasJfif || info.heavyMeta)) {
      const reasons = [info.progressive && 'progressive SOF2', !info.hasJfif && 'missing JFIF header', info.heavyMeta && 'large metadata block'].filter(Boolean).join(', ');
      warnings.push(`image ${url} uses ${reasons}; re-run make-og.mjs for baseline JFIF`);
    }
  }
}

add(start, start);
await sitemap(new URL('/sitemap.xml', start));
await sitemap(new URL('/sitemap-index.xml', start));
let done = 0;
while (queue.length && done < LIMIT) { const batch = queue.splice(0, Math.min(6, LIMIT - done)); done += batch.length; await Promise.all(batch.map(checkPage)); }
for (const [name, ua] of Object.entries(BOTS)) {
  const r = await get(start, ua).catch(() => null);
  if (!r?.ok) errors.push(`/  ${name} is blocked: ${r ? 'HTTP ' + r.status : 'no answer'}`);
  else if (!/og:image/.test((await r.text()).split(/<\/head>/i)[0])) errors.push(`/  ${name} does not see og:image in <head>`);
}
for (const [u, i] of images) await checkImage(u, i);

function report(list, mark) { // the same problem on many pages prints once
  const groups = new Map();
  for (const line of list) { const [at, msg] = line.split(/  (.*)/s); groups.set(msg ?? at, [...(groups.get(msg ?? at) ?? []), msg ? at : '']); }
  for (const [msg, at] of groups) console.log(`${mark} ${msg}${at[0] ? `\n    ${at.slice(0, 5).join(', ')}${at.length > 5 ? ` and ${at.length - 5} more` : ''}` : ''}`);
}
report(warnings, '!');
report(errors, '✗');
if (queue.length) console.log(`! Stopped at ${LIMIT} pages, ${queue.length} more found. Pass a higher limit as the second argument.`);
console.log(`\n${done} pages, ${images.size} banner(s): ${errors.length ? errors.length + ' problem(s)' : 'all good'}${warnings.length ? `, ${warnings.length} warning(s)` : ''}`);
process.exit(errors.length ? 1 : 0);
```

---

## 12. Sources

- WhatsApp: [Link previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/)
- Facebook: [Images in link shares](https://developers.facebook.com/docs/sharing/webmasters/images/)
- Apple: [Create rich previews for Messages](https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages)
- LinkedIn: [Make your website shareable](https://www.linkedin.com/help/linkedin/answer/46687)
- Discord: [Link previews](https://docs.discord.com/developers/link-previews/overview)
- Slack: [Slack robots](https://api.slack.com/robots)
- X: [Cards markup](https://developer.x.com/cards/markup)
- Google: [Image SEO best practices](https://developers.google.com/search/docs/appearance/google-images)
- Next.js: [generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
