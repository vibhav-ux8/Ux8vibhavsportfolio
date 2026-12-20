// /sitemap.xml (rewritten here in vercel.json). Lists every public page,
// essay and case study, including those added in the admin CMS, so search
// engines and AI crawlers can find them all.

import {
  loadCmsStore,
  loadShareProjects,
  publicPosts,
  publicProjects,
  toIsoDate,
} from './_lib/site';

export const config = { runtime: 'edge' };

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export default async function handler(request: Request): Promise<Response> {
  const origin = new URL(request.url).origin;
  const [store, built] = await Promise.all([loadCmsStore(), loadShareProjects(origin)]);
  const posts = publicPosts(store);
  const projects = publicProjects(built, store);
  const latest = posts.map((p) => toIsoDate(p.date)).find(Boolean);

  const entries: { loc: string; lastmod?: string }[] = [
    { loc: `${origin}/`, lastmod: latest },
    { loc: `${origin}/about` },
    { loc: `${origin}/work` },
    { loc: `${origin}/blog`, lastmod: latest },
    { loc: `${origin}/contact` },
    ...posts.map((p) => ({ loc: `${origin}/blog/${encodeURIComponent(p.slug)}`, lastmod: toIsoDate(p.date) })),
    ...projects.map((p) => ({ loc: `${origin}/work/${encodeURIComponent(p.id)}` })),
  ];

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries
      .map(
        (e) =>
          `  <url><loc>${xmlEscape(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`,
      )
      .join('\n') +
    '\n</urlset>\n';

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
