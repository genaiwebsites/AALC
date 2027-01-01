// Turns og-src/**/*.{png,jpg,jpeg,webp} into 1200x630 JPG banners in public/og/.
//   og-src/home.png            homepage + default for every page
//   og-src/services.png        /services and everything below it
//   og-src/blog/my-post.png    /blog/my-post only
//   og-src/team.cover.jpg      ".cover" = photo: crop to fill. Otherwise nothing is cropped.
// Needs: npm i -D sharp
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const W = 1200, H = 630, MAX = 300 * 1024;
const files = (await readdir('og-src', { recursive: true })).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const cover = /\.cover\.\w+$/i.test(file);
  const key = file.split(path.sep).join('/').replace(/(\.cover)?\.\w+$/i, '');
  if (manifest[key]) throw new Error(`Two source files for "${key}". Keep one.`);

  const input = await readFile(path.join('og-src', file));
  const src = await sharp(input).rotate().toColourspace('srgb').png().toBuffer({ resolveWithObject: true });
  if (src.info.width < W) console.warn(`! ${file} is only ${src.info.width}px wide and may look blurry. Use ${W}px or more.`);

  // Padding takes the colour of the top-left pixel (white if it is transparent).
  const px = await sharp(src.data).ensureAlpha().extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer();
  const background = px[3] === 255 ? { r: px[0], g: px[1], b: px[2] } : '#ffffff';
  const canvas = await sharp(src.data).flatten({ background })
    .resize(W, H, { fit: cover ? 'cover' : 'contain', background }).png().toBuffer();

  let out, quality = 92;
  do {
    out = await sharp(canvas).jpeg({ quality, mozjpeg: true, chromaSubsampling: '4:4:4' }).toBuffer();
    quality -= 4;
  } while (out.length > MAX && quality >= 60);
  if (out.length > MAX) throw new Error(`${file} is still over 300 KB. Use a simpler image.`);

  // The name contains a fingerprint of the picture: new picture = new URL = no stale cache.
  const hash = createHash('sha256').update(out).digest('hex').slice(0, 8);
  const src_ = `/og/${key}-${hash}.jpg`;
  await mkdir(path.dirname(path.join('public', src_)), { recursive: true });
  await writeFile(path.join('public', src_), out);
  manifest[key] = { src: src_, width: W, height: H, type: 'image/jpeg' };
  console.log(`✓ ${key}  ${Math.round(out.length / 1024)} KB  ${src_}`);
}

if (!manifest.home) throw new Error('og-src/home.png (or .jpg) is required: it is the default banner.');
await writeFile('src/og/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
