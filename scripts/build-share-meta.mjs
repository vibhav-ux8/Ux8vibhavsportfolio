// Runs after `vite build`. Prepares what api/page-meta.ts needs for link
// previews of case studies (/work/:id):
//
// 1. dist/share/work/<id>.jpg: a 1200x630 JPG of each case study's cover.
//    The originals are 1.5-5 MB PNGs, and WhatsApp skips preview images over
//    roughly 300 KB.
// 2. dist/share-meta.json: each case study's id, title, description, the JPG
//    above and the image it was made from, plus its written sections for the
//    plain-HTML pages crawlers read. Covers include images bundled by
//    Vite (figma:asset imports) and images uploaded in the admin CMS, so this
//    can only be worked out at build time. Case studies added or re-imaged in
//    the admin after a deploy use their original image until the next deploy.
// 3. Renames dist/index.html to dist/app-shell.html. Vercel serves a real
//    index.html for "/" before any rewrite runs, which would skip the preview
//    function on the home page. vercel.json points everything at
//    app-shell.html instead.
//
// Nothing here may fail the build: on any error a case study simply gets no
// small image, and the function falls back to the original.

import { build } from 'vite';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const tmp = path.join(root, 'node_modules', '.cache', 'share-meta');
const TIMEOUT_MS = 15000;

async function builtInProjects() {
  try {
    await build({
      logLevel: 'warn',
      build: {
        ssr: 'src/app/data/projects.ts',
        outDir: tmp,
        emptyOutDir: true,
        copyPublicDir: false,
        rollupOptions: { output: { entryFileNames: 'projects.mjs' } },
      },
    });
    const { projects } = await import(pathToFileURL(path.join(tmp, 'projects.mjs')).href);
    return projects;
  } catch (error) {
    console.warn('share-meta: could not load built-in projects:', error.message);
    return [];
  }
}

async function cmsProjects() {
  try {
    const info = fs.readFileSync(path.join(root, 'utils', 'supabase', 'info.tsx'), 'utf8');
    const projectId = info.match(/projectId\s*=\s*"([^"]+)"/)[1];
    const anonKey = info.match(/publicAnonKey\s*=\s*"([^"]+)"/)[1];
    const res = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-79e7cc1a/kv/batch-get`,
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${anonKey}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ keys: ['cmsProjectsData', 'cmsNewProjects', 'cmsDeletedProjects'] }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { values } = await res.json();
    return values ?? {};
  } catch (error) {
    console.warn('share-meta: could not load CMS projects:', error.message);
    return {};
  }
}

const usable = (src) =>
  typeof src === 'string' && src && !src.startsWith('data:') && !src.startsWith('blob:') ? src : undefined;

// Same merge as getMergedProjects() in src/app/data/projects.ts.
function merge(builtIn, store) {
  const deleted = new Set(store.cmsDeletedProjects ?? []);
  const edits = store.cmsProjectsData ?? {};
  const merged = builtIn.map((p) => {
    const e = edits[p.id];
    if (!e) return p;
    return {
      ...p,
      ...e,
      thumbnail: e.thumbnail || p.thumbnail,
    };
  });
  const added = (store.cmsNewProjects ?? []).map((p) => (edits[p?.id] ? { ...p, ...edits[p.id] } : p));
  return [...merged, ...added].filter((p) => p?.id && !deleted.has(p.id));
}

async function readImage(src) {
  if (src.startsWith('/')) {
    return fs.readFileSync(path.join(dist, src));
  }
  const res = await fetch(src, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const projects = merge(await builtInProjects(), await cmsProjects());
const outDir = path.join(dist, 'share', 'work');
fs.mkdirSync(outDir, { recursive: true });

const entries = [];
for (const p of projects) {
  const source = usable(p.coverImage) ?? usable(p.thumbnail);
  const entry = {
    id: p.id,
    title: p.title,
    description: p.description,
    source,
    // For the plain-HTML case study pages, sitemap and llms.txt (api/_lib).
    tags: p.tags,
    category: p.category,
    sector: p.sector,
    year: p.year,
    role: p.role,
    archived: p.archived === true || undefined,
    sections: [
      ['Context', p.context],
      ['Research', p.research],
      ['Design system', p.designSystem],
      ['Prototyping', p.prototyping],
      ['Outcome', p.outcome],
    ]
      .filter(([, text]) => typeof text === 'string' && text.trim())
      .map(([heading, text]) => ({ heading, text })),
    images: (p.images ?? [])
      .filter((img) => usable(img?.url) && !img.url.startsWith('figma:'))
      .map((img) => ({ url: img.url, caption: img.caption })),
  };
  if (source) {
    const file = `${String(p.id).replace(/[^a-zA-Z0-9_-]/g, '_')}.jpg`;
    try {
      const jpg = await sharp(await readImage(source))
        .resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention })
        .flatten({ background: '#ffffff' })
        .jpeg({ quality: 78, mozjpeg: true })
        .toBuffer();
      fs.writeFileSync(path.join(outDir, file), jpg);
      entry.image = `/share/work/${file}`;
    } catch (error) {
      console.warn(`share-meta: no share image for ${p.id}:`, error.message);
    }
  }
  entries.push(entry);
}

fs.writeFileSync(path.join(dist, 'share-meta.json'), JSON.stringify({ projects: entries }));

const index = path.join(dist, 'index.html');
if (fs.existsSync(index)) {
  fs.renameSync(index, path.join(dist, 'app-shell.html'));
}

console.log(
  `share-meta: ${entries.length} case studies, ${entries.filter((e) => e.image).length} share images; index.html -> app-shell.html`,
);
