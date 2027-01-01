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
