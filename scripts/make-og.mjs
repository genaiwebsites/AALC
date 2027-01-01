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
