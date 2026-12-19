// Adds link-preview tags (Open Graph and Twitter cards) to the site's pages.
//
// The site is a single-page app, so the HTML it serves has no per-page title,
// description or image. Facebook, LinkedIn, X, WhatsApp and Slack don't run
// JavaScript, so without this they see a blank preview. vercel.json rewrites
// the public pages here; we fetch the built app shell, put the page's tags
// into <head> and return it. The browser then boots the React app as usual,
// and the address bar keeps the original URL.

import { getBlogBySlug } from '../src/app/data/blog';
import {
  DEFAULT_ABOUT_LEAD,
  DEFAULT_BLOG_DESC,
  DEFAULT_BLOG_TITLE,
  DEFAULT_CONTACT_DESC,
  DEFAULT_CONTACT_TITLE,
  DEFAULT_HOME_HEADING,
  DEFAULT_HOME_SUBTITLE,
  DEFAULT_WORK_DESC,
  DEFAULT_WORK_TITLE,
} from '../src/app/data/pageDefaults';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export const config = { runtime: 'edge' };

const SITE_NAME = 'Vibhav Kamat';
// A 1200x630 JPG for pages without their own image. Keep shared images well
// under 300 KB: WhatsApp drops larger ones.
const DEFAULT_IMAGE = '/og-image.jpg';
const SHELL_PATH = '/app-shell.html';
const CMS_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-79e7cc1a`;
const TIMEOUT_MS = 2500;

const CMS_KEYS = [
  'cmsHomeData',
  'cmsAboutData',
  'workPageTitle',
  'workPageDescription',
  'blogPageTitle',
  'blogPageDescription',
  'contactPageTitle',
  'contactPageDescription',
  'cmsBlogPosts',
  'cmsDeletedBlogPosts',
  'cmsProjectsData',
  'cmsNewProjects',
  'cmsDeletedProjects',
];

const MARKER_BLOCK = /<!-- link-preview:start -->[\s\S]*?<!-- link-preview:end -->/;

type Store = Record<string, any>;

interface PageMeta {
  /** Used for og:title. */
  title: string;
  /** Used for the browser tab's <title>. */
  docTitle: string;
  description: string;
  type: 'website' | 'article';
  image?: string;
  tags?: string[];
}

interface ShareProject {
  id: string;
  title: string;
  description: string;
  /** Small JPG made at build time (scripts/build-share-meta.mjs). */
  image?: string;
  /** The image that JPG was made from. */
  source?: string;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function truncate(value: string, max: number): string {
  const clean = value.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (space > 0 ? cut.slice(0, space) : cut) + '…';
}

function text(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

function imageSrc(value: unknown): string | undefined {
  return typeof value === 'string' && value && !value.startsWith('data:') && !value.startsWith('blob:')
    ? value
    : undefined;
}

function absoluteUrl(src: string | undefined, origin: string): string | null {
  if (!src) return null;
  try {
    return new URL(src, origin).toString();
  } catch {
    return null;
  }
}

function suffixed(title: string): string {
  return `${title} | ${SITE_NAME}`;
}

async function fetchWithTimeout(input: string, init: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// Text edited in the admin CMS lives in Supabase. If that lookup is slow or
// fails we fall back to the defaults in the code.
async function loadCmsStore(): Promise<Store> {
  try {
    const res = await fetchWithTimeout(`${CMS_BASE}/kv/batch-get`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${publicAnonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ keys: CMS_KEYS }),
    });
    if (!res.ok) return {};
    const { values } = await res.json();
    return values ?? {};
  } catch {
    return {};
  }
}

// Case studies are bundled by Vite, so scripts/build-share-meta.mjs writes
// their titles and image URLs to share-meta.json at build time.
async function loadShareProjects(origin: string): Promise<ShareProject[]> {
  try {
    const res = await fetchWithTimeout(`${origin}/share-meta.json`);
    if (!res.ok) return [];
    const { projects } = await res.json();
    return Array.isArray(projects) ? projects : [];
  } catch {
    return [];
  }
}

function findProject(id: string, built: ShareProject[], store: Store): ShareProject | undefined {
  const deleted: string[] = store['cmsDeletedProjects'] ?? [];
  if (deleted.includes(id)) return undefined;

  const base = built.find((p) => p.id === id);
  const added = (store['cmsNewProjects'] ?? []).find((p: any) => p?.id === id);
  // Same precedence as getMergedProjects(): admin-added projects as saved,
  // built-in ones with their admin edits on top.
  const current = added ?? (base ? { ...base, ...((store['cmsProjectsData'] ?? {})[id] ?? {}) } : undefined);
  if (!current) return undefined;

  const source = imageSrc(current.coverImage) ?? imageSrc(current.thumbnail) ?? base?.source;
  return {
    id,
    title: text(current.title, base?.title ?? 'Case study'),
    description: text(current.description, base?.description ?? DEFAULT_WORK_DESC),
    // Use the small build-time JPG while the cover is unchanged since the last
    // deploy; otherwise the original image.
    image: base?.image && base.source === source ? base.image : source,
  };
}

function page(title: string, description: string): PageMeta {
  return { title, docTitle: title, description, type: 'website' };
}

export async function metaFor(segments: string[], origin: string): Promise<PageMeta | null> {
  const [section, item] = segments;
  const known =
    segments.length === 0 ||
    (segments.length === 1 && ['work', 'projects', 'blog', 'about', 'contact'].includes(section)) ||
    (segments.length === 2 && ['work', 'blog'].includes(section));
  if (!known) return null;

  const [store, built] = await Promise.all([
    loadCmsStore(),
    section === 'work' && item ? loadShareProjects(origin) : Promise.resolve([] as ShareProject[]),
  ]);

  if (!section) {
    const hero = store['cmsHomeData']?.hero ?? {};
    return page(
      `${SITE_NAME} | ${text(hero.heading1, DEFAULT_HOME_HEADING)}`,
      text(hero.subtitle, DEFAULT_HOME_SUBTITLE),
    );
  }

  if (section === 'blog' && item) {
    const post = getBlogBySlug(item, store);
    if (!post) return null;
    return {
      title: post.title,
      docTitle: suffixed(post.title),
      description: text(post.excerpt, DEFAULT_BLOG_DESC),
      type: 'article',
      image: imageSrc(post.image),
      tags: post.tags,
    };
  }

  if (section === 'work' && item) {
    const project = findProject(item, built, store);
    if (!project) return null;
    return {
      title: project.title,
      docTitle: suffixed(project.title),
      description: project.description,
      type: 'article',
      image: project.image,
    };
  }

  switch (section) {
    case 'work':
    case 'projects':
      return page(
        suffixed(text(store['workPageTitle'], DEFAULT_WORK_TITLE)),
        text(store['workPageDescription'], DEFAULT_WORK_DESC),
      );
    case 'blog':
      return page(
        suffixed(text(store['blogPageTitle'], DEFAULT_BLOG_TITLE)),
        text(store['blogPageDescription'], DEFAULT_BLOG_DESC),
      );
    case 'about':
      return page(suffixed('About'), text(store['cmsAboutData']?.hero?.lead, DEFAULT_ABOUT_LEAD));
    case 'contact':
      return page(
        suffixed(text(store['contactPageTitle'], DEFAULT_CONTACT_TITLE)),
        text(store['contactPageDescription'], DEFAULT_CONTACT_DESC),
      );
  }
  return null;
}

export function buildTags(meta: PageMeta, pageUrl: string, origin: string): string {
  const description = truncate(meta.description, 200);
  const own = absoluteUrl(meta.image, origin);
  const image = own ?? absoluteUrl(DEFAULT_IMAGE, origin)!;

  const tags: string[] = [
    `<title>${escapeAttr(meta.docTitle)}</title>`,
    `<meta name="description" content="${escapeAttr(description)}" />`,
    `<link rel="canonical" href="${escapeAttr(pageUrl)}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(description)}" />`,
    `<meta property="og:url" content="${escapeAttr(pageUrl)}" />`,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(meta.title)}" />`,
  ];
  if (!own) {
    tags.push(
      `<meta property="og:image:type" content="image/jpeg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
    );
  }
  tags.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
  );
  for (const tag of meta.tags ?? []) {
    tags.push(`<meta property="article:tag" content="${escapeAttr(tag)}" />`);
  }
  return tags.join('\n    ');
}

export function injectTags(shell: string, tags: string): string {
  if (MARKER_BLOCK.test(shell)) {
    return shell.replace(MARKER_BLOCK, () => tags);
  }
  // Fallback if the marker block is ever removed from index.html.
  return shell
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace('</head>', () => `    ${tags}\n  </head>`);
}

function splitPath(pathname: string): string[] {
  return pathname
    .split('/')
    .filter(Boolean)
    .map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch {
        return segment;
      }
    });
}

export default async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const origin = url.origin;
  // vercel.json passes the visitor's path; fall back to the request path.
  const segments = splitPath(url.searchParams.get('path') ?? url.pathname);

  // app-shell.html is a static file, so this does not loop back into a rewrite.
  const shellRes = await fetch(`${origin}${SHELL_PATH}`);
  const shell = await shellRes.text();
  const htmlHeaders = { 'Content-Type': 'text/html; charset=utf-8' };

  if (!shellRes.ok) {
    return new Response(shell, { status: shellRes.status, headers: htmlHeaders });
  }

  try {
    const meta = await metaFor(segments, origin);
    if (!meta) {
      return new Response(shell, {
        headers: { ...htmlHeaders, 'Cache-Control': 'public, max-age=0, s-maxage=60' },
      });
    }

    const pageUrl = `${origin}/${segments.map(encodeURIComponent).join('/')}`;
    const html = injectTags(shell, buildTags(meta, pageUrl, origin));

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
