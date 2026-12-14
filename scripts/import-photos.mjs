#!/usr/bin/env node
// Copies generated photos into public/images/img-NN.jpg.
// Usage: npm run photos -- <folder> [--trim]
// Only the leading number of each file name counts, so "7-lys-lamp.png",
// "07 lamp.webp" and "img-07.jpg" all become img-07.jpg. Each photo is cropped
// from the centre to its slot's ratio (from src/data.ts), resized and saved as JPEG.
// --trim first cuts away a plain flat-colour border left by a generator.
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const trim = args.includes('--trim');
const dir = args.find((a) => !a.startsWith('--'));
if (!dir) { console.error('Usage: npm run photos -- <folder> [--trim]'); process.exit(1); }

const data = readFileSync(join(root, 'src/data.ts'), 'utf8');
const ratios = new Map();
for (const m of data.matchAll(/I\((\d+), '(?:[^'\\]|\\.)*', '(\d+)\/(\d+)'/g)) ratios.set(+m[1], +m[2] / +m[3]);
const LONG = 2400; // longest side written to the site

const seen = new Set();
for (const name of readdirSync(dir).sort()) {
  if (!/\.(jpe?g|png|webp|avif|tiff?)$/i.test(name)) continue;
  const m = name.match(/^\D*?(\d{1,2})(?!\d)/);
  const n = m ? +m[1] : NaN;
  if (!ratios.has(n)) { console.warn(`skip ${name}: no photo slot ${m ? n : ''}`); continue; }
  if (seen.has(n)) { console.warn(`skip ${name}: slot ${n} already filled by another file`); continue; }
  seen.add(n);
  let img = sharp(join(dir, name)).rotate();
  if (trim) img = sharp(await img.trim({ threshold: 12 }).toBuffer());
  const { width, height } = await img.metadata();
  const r = ratios.get(n);
  let w = width, h = Math.round(width / r);
  if (h > height) { h = height; w = Math.round(height * r); }
  const scale = Math.min(1, LONG / Math.max(w, h));
  const out = join(root, 'public/images', `img-${String(n).padStart(2, '0')}.jpg`);
  await img
    .extract({ left: Math.floor((width - w) / 2), top: Math.floor((height - h) / 2), width: w, height: h })
    .resize(Math.round(w * scale), Math.round(h * scale))
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toFile(out);
  console.log(`${name} -> img-${String(n).padStart(2, '0')}.jpg (${Math.round(w * scale)} x ${Math.round(h * scale)})`);
}
const missing = [...ratios.keys()].filter((k) => !seen.has(k));
console.log(`${seen.size} photos imported.` + (missing.length ? ` Still placeholders: ${missing.join(', ')}` : ''));
