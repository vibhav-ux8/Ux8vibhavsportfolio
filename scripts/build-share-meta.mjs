// Runs after `vite build`. Prepares what api/page-meta.ts needs for link
// previews:
//
// 1. dist/share-meta.json: each case study's id, title, description and
//    image URL. Case-study images are bundled by Vite (figma:asset imports),
//    so their final /assets/... URLs only exist after a build. A small SSR
//    build of projects.ts gives us the same content-hashed URLs.
// 2. Renames dist/index.html to dist/app-shell.html. Vercel serves a real
//    index.html for "/" before any rewrite runs, which would skip the preview
//    function on the home page. vercel.json points everything at
//    app-shell.html instead.

import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const tmp = path.join(root, 'node_modules', '.cache', 'share-meta');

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

const usable = (src) => (typeof src === 'string' && src && !src.startsWith('data:') ? src : undefined);

// Case-study thumbnails are large PNGs (1.5 MB+), too big for WhatsApp's
// previews. public/share/work/<id>.jpg holds a 1200x630 JPG made for sharing;
// use it when there is one.
const shareImage = (id) =>
  fs.existsSync(path.join(root, 'public', 'share', 'work', `${id}.jpg`)) ? `/share/work/${id}.jpg` : undefined;

const meta = {
  projects: projects.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    image: shareImage(p.id) ?? usable(p.coverImage) ?? usable(p.thumbnail),
  })),
};

fs.writeFileSync(path.join(dist, 'share-meta.json'), JSON.stringify(meta));

const index = path.join(dist, 'index.html');
if (fs.existsSync(index)) {
  fs.renameSync(index, path.join(dist, 'app-shell.html'));
}

console.log(`share-meta: ${meta.projects.length} case studies; index.html -> app-shell.html`);
