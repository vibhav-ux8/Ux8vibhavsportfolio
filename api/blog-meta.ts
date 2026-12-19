// Adds link-preview tags (Open Graph and Twitter cards) to /blog/:slug pages.
//
// The site is a single-page app, so the HTML it serves has no per-article
// title, excerpt or image. Facebook, LinkedIn, X, WhatsApp and Slack don't
// run JavaScript, so without this they see a blank preview. vercel.json
// rewrites /blog/:slug here; we fetch the built index.html, insert the
// article's tags into <head> and return it. The browser then boots the
// React app as usual, and the address bar still shows /blog/:slug.

import { getBlogBySlug, type BlogPost } from '../src/app/data/blog';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export const config = { runtime: 'edge' };

const SITE_NAME = 'UX8';
const CMS_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-79e7cc1a`;
const CMS_TIMEOUT_MS = 2500;

const DEFAULT_BLOCK = /<!-- link-preview:start -->[\s\S]*?<!-- link-preview:end -->/;

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : cut.length) + '…';
}

function absoluteUrl(src: string, origin: string): string | null {
  if (!src || src.startsWith('data:') || src.startsWith('blob:')) return null;
  try {
    return new URL(src, origin).toString();
  } catch {
    return null;
  }
}

// Posts created or edited in the admin CMS live in Supabase. If that lookup is
// slow or fails we still have the posts that are in the code.
async function loadCmsStore(): Promise<Record<string, unknown>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CMS_TIMEOUT_MS);
  try {
    const res = await fetch(`${CMS_BASE}/kv/batch-get`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ keys: ['cmsBlogPosts', 'cmsDeletedBlogPosts'] }),
      signal: controller.signal,
    });
    if (!res.ok) return {};
    const { values } = await res.json();
    return values ?? {};
  } catch {
    return {};
  } finally {
    clearTimeout(timer);
  }
}

export function buildTags(post: BlogPost, pageUrl: string, origin: string): string {
  const title = post.title;
  const description = truncate(post.excerpt || '', 200);
  const image = absoluteUrl(post.image, origin);

  const tags: string[] = [
    `<title>${escapeAttr(`${title} | ${SITE_NAME}`)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<link rel="canonical" href="${escapeAttr(pageUrl)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeAttr(title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:url" content="${escapeAttr(pageUrl)}" />`,
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
  ];
  if (image) {
    tags.push(
      `<meta property="og:image" content="${escapeAttr(image)}" />`,
      `<meta property="og:image:alt" content="${escapeAttr(title)}" />`,
      `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
    );
  }
  if (post.tags?.length) {
    for (const tag of post.tags) {
      tags.push(`<meta property="article:tag" content="${escapeAttr(tag)}" />`);
    }
  }
  return tags.join('\n    ');
}

export function injectTags(shell: string, tags: string): string {
  if (DEFAULT_BLOCK.test(shell)) {
    return shell.replace(DEFAULT_BLOCK, () => tags);
  }
  // Fallback if the marker block is ever removed from index.html.
  return shell
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('</head>', () => `    ${tags}\n  </head>`);
}

export default async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const origin = url.origin;
  // The rewrite passes the slug as a query parameter; fall back to the path
  // in case the original URL is what reaches us.
  const pathSlug = url.pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];
  let slug = url.searchParams.get('slug') ?? '';
  if (!slug && pathSlug) {
    try {
      slug = decodeURIComponent(pathSlug);
    } catch {
      slug = pathSlug;
    }
  }

  // index.html is a static file, so this does not loop back into the rewrite.
  const shellRes = await fetch(`${origin}/index.html`);
  const shell = await shellRes.text();

  const htmlHeaders = { 'Content-Type': 'text/html; charset=utf-8' };

  if (!shellRes.ok) {
    return new Response(shell, { status: shellRes.status, headers: htmlHeaders });
  }

  try {
    const store = await loadCmsStore();
    const post = slug ? getBlogBySlug(slug, store) : undefined;
    if (!post) {
      return new Response(shell, {
        headers: { ...htmlHeaders, 'Cache-Control': 'public, max-age=0, s-maxage=60' },
      });
    }

    const pageUrl = `${origin}/blog/${encodeURIComponent(post.slug)}`;
    const html = injectTags(shell, buildTags(post, pageUrl, origin));

    return new Response(html, {
      headers: {
        ...htmlHeaders,
        // Browsers always revalidate; Vercel's CDN keeps a copy for 5 minutes
        // and serves a stale one while it refreshes, so readers rarely wait on
        // this function and CMS edits show up within a few minutes.
        'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400',
      },
    });
  } catch {
    return new Response(shell, { headers: htmlHeaders });
  }
}
