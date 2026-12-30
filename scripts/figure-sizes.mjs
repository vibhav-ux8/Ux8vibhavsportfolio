// Writes the width and height of every article figure in public/blog, so that
// the page can hold each figure's place before it loads. Without this, links to
// a section or reference land in the wrong place. It also makes the smaller
// WebP copies of each cover.jpg that the Writing page loads (Cover.tsx). Runs
// before each build.
import { readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public';
const COVER_WIDTHS = [480, 800, 1200];
const sizes = {};
const files = readdirSync(join(ROOT, 'blog'), { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && /\.(webp|jpe?g|png|avif)$/i.test(f.name))
  .filter((f) => !/^cover-\d+\.webp$/.test(f.name))
  .map((f) => join(f.parentPath ?? f.path, f.name))
  .sort();
for (const file of files) {
  const { width, height } = await sharp(file).metadata();
  sizes[`/${relative(ROOT, file).split(sep).join('/')}`] = [width, height];
  if (file.endsWith(`${sep}cover.jpg`)) {
    for (const w of COVER_WIDTHS) await sharp(file).resize(w).webp({ quality: 78 }).toFile(file.replace(/\.jpg$/, `-${w}.webp`));
  }
}
writeFileSync('src/app/data/figureSizes.json', `${JSON.stringify(sizes, null, 1).replace(/\[\s+(\d+),\s+(\d+)\s+\]/g, '[$1, $2]')}\n`);
