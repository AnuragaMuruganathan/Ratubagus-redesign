// Shrinks public/media before deploying: re-encodes JPEGs, caps their width,
// turns opaque PNG photos into JPEGs and resizes oversized logos to their display size.
// Safe to re-run — a file is only replaced when the result is meaningfully smaller.
// Run with: node scripts/optimize-media.mjs
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const MEDIA_DIR = path.join(ROOT, "public", "media");
const CONTENT_DIR = path.join(ROOT, "content");

sharp.cache(false); // sharp holds files open otherwise, which blocks overwriting them on Windows

const MAX_WIDTH = 1600; // the widest slot on the site; Next never upscales past the source
const JPEG = { quality: 80, mozjpeg: true, progressive: true };

// Logos shown small in articles: resize to 2x their rendered width
const LOGOS = { "2025/10/Yayasan-logo.png": 600, "2025/11/Logo-Koperasi-Giri-Murti.png": 566 };

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const rel = (p) => path.relative(MEDIA_DIR, p).split(path.sep).join("/");
const kb = (n) => `${Math.round(n / 1024)}KB`;

async function replaceIfSmaller(file, buf, before) {
  if (buf.length >= before * 0.95) return 0;
  await fs.writeFile(file, buf);
  return before - buf.length;
}

/** Rewrites "/media/<from>" to "/media/<to>" across the content JSON. */
async function rewriteRefs(from, to) {
  for (const file of await walk(CONTENT_DIR)) {
    if (!file.endsWith(".json")) continue;
    const text = await fs.readFile(file, "utf8");
    if (text.includes(`/media/${from}`)) await fs.writeFile(file, text.replaceAll(`/media/${from}`, `/media/${to}`));
  }
}

let saved = 0;
for (const file of await walk(MEDIA_DIR)) {
  const name = rel(file);
  const ext = path.extname(file).toLowerCase();
  const input = await fs.readFile(file);
  const before = input.length;

  if (ext === ".jpg" || ext === ".jpeg") {
    const img = sharp(input).rotate();
    const { width = 0 } = await img.metadata();
    const buf = await (width > MAX_WIDTH ? img.resize({ width: MAX_WIDTH }) : img).jpeg(JPEG).toBuffer();
    const s = await replaceIfSmaller(file, buf, before);
    if (s) console.log(`jpg   ${name}  ${kb(before)} -> ${kb(buf.length)}`);
    saved += s;
  } else if (ext === ".png" && LOGOS[name]) {
    const buf = await sharp(input).resize({ width: LOGOS[name], withoutEnlargement: true }).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
    const s = await replaceIfSmaller(file, buf, before);
    if (s) console.log(`logo  ${name}  ${kb(before)} -> ${kb(buf.length)}`);
    saved += s;
  } else if (ext === ".png") {
    // Opaque PNG photos are far smaller as JPEG; keep anything with real transparency
    const stats = await sharp(input).stats();
    if (!stats.isOpaque) continue;
    const { width = 0 } = await sharp(input).metadata();
    if (width < 300) continue; // brand marks and icons stay PNG
    const target = file.replace(/\.png$/i, ".jpg");
    const buf = await sharp(input).flatten({ background: "#ffffff" }).jpeg(JPEG).toBuffer();
    if (buf.length >= before * 0.95) continue;
    await fs.writeFile(target, buf);
    await fs.unlink(file);
    await rewriteRefs(name, rel(target));
    console.log(`png→jpg ${name}  ${kb(before)} -> ${kb(buf.length)}`);
    saved += before - buf.length;
  }
}

console.log(`\nSaved ${kb(saved)} in public/media`);
