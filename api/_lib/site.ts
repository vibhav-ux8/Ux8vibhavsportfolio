// Shared by the edge functions in api/ (page-meta, sitemap, llms). Files under
// api/_lib are not deployed as routes.
//
// Loads the site's content the same way the React app does (hardcoded data in
// src/app/data merged with what the admin CMS saved in Supabase), so crawlers
// and AI tools see the same essays and case studies a visitor sees.

import type { BlogPost } from '../../src/app/data/blog';
import { publishedEssays } from '../../src/app/data/journal';
import { DEFAULT_WORK_DESC } from '../../src/app/data/pageDefaults';
import { projectId, publicAnonKey } from '../../utils/supabase/info';
import { blockText, writtenCaseStudy } from '../../src/app/data/writtenCaseStudies';

export const SITE_NAME = 'Vibhav Kamat';
const CMS_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-79e7cc1a`;
const TIMEOUT_MS = 2500;

/**
 * Who the site is about. Used for the Person structured data on every page,
 * and in llms.txt. Add profile URLs to `sameAs` as they're created: AI tools
 * use them to connect the essays here to the same person elsewhere.
 */
export const PERSON = {
  name: 'Vibhav Kamat',
  jobTitle: 'Design leader and educator',
  description:
    'Indian design leader and educator. NID-trained, with 10+ years designing AI, governance, defence and digital public infrastructure (DPI) products, and writing on design for public systems and Indian Knowledge Systems.',
  email: 'vibhav.ux8@gmail.com',
  location: 'Goa, Bengaluru and Pune, India',
  cities: ['Goa', 'Bengaluru', 'Pune'],
  sameAs: [
    'https://www.linkedin.com/in/vibhav-kamat-504460153/',
    'https://medium.com/@vibhav.ux8',
    'https://x.com/vibhav_ux8',
  ],
  alumniOf: ['National Institute of Design', 'Goa College of Art'],
  knowsAbout: [
    'Design for governance',
    'Digital public infrastructure (DPI)',
    'Public systems design',
    'AI product design',
    'Human-AI interaction',
    'Design for law enforcement and defence',
    'Design education',
    'Design leadership',
    'Indian Knowledge Systems',
  ],
};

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

export type Store = Record<string, any>;

export interface ShareProject {
  id: string;
  title: string;
  description: string;
  /** Small JPG made at build time (scripts/build-share-meta.mjs). */
  image?: string;
  /** The image that JPG was made from. */
  source?: string;
  tags?: string[];
  category?: string | string[];
  sector?: string | string[];
  year?: string;
  role?: string;
  archived?: boolean;
  /** Written case-study sections, where the project has them. */
  sections?: { heading: string; text: string }[];
  /** Images in the case study, with what they show where known. */
  images?: { url: string; caption?: string; alt?: string }[];
  coverAlt?: string;
  /** Further facts about the project, such as who it was made with. */
  details?: { label: string; value: string }[];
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
export async function loadCmsStore(): Promise<Store> {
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
export async function loadShareProjects(origin: string): Promise<ShareProject[]> {
  try {
    const res = await fetchWithTimeout(`${origin}/share-meta.json`);
    if (!res.ok) return [];
    const { projects } = await res.json();
    return Array.isArray(projects) ? projects : [];
  } catch {
    return [];
  }
}

export function text(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export function imageSrc(value: unknown): string | undefined {
  return typeof value === 'string' && value && !value.startsWith('data:') && !value.startsWith('blob:')
    ? value
    : undefined;
}

export function absoluteUrl(src: string | undefined, origin: string): string | null {
  if (!src) return null;
  try {
    return new URL(src, origin).toString();
  } catch {
    return null;
  }
}

const SECTION_HEADINGS: [string, string][] = [
  ['context', 'Context'],
  ['research', 'Research'],
  ['designSystem', 'Design system'],
  ['prototyping', 'Prototyping'],
  ['outcome', 'Outcome'],
];

function caseStudyImages(p: any): { url: string; caption?: string }[] {
  const out: { url: string; caption?: string }[] = [];
  const seen = new Set<string>();
  const add = (url: unknown, caption?: string) => {
    const src = imageSrc(url);
    if (!src || src.startsWith('figma:') || seen.has(src)) return;
    seen.add(src);
    out.push({ url: src, caption: caption || undefined });
  };
  for (const section of p?.sectionsData ?? []) {
    if (section?.id === 'cover') continue;
    for (const block of section?.content ?? []) {
      if (block?.type === 'image') add(block.content, block.metadata?.caption ?? block.metadata?.alt);
    }
  }
  for (const img of p?.images ?? []) add(img?.url, img?.caption);
  return out;
}

function caseStudySections(p: any): { heading: string; text: string }[] {
  const sections: { heading: string; text: string }[] = [];
  for (const [key, heading] of SECTION_HEADINGS) {
    if (typeof p?.[key] === 'string' && p[key].trim()) sections.push({ heading, text: p[key].trim() });
  }
  // Text blocks added in the case-study editor.
  for (const section of p?.sectionsData ?? []) {
    const blocks = (section?.content ?? []).filter(
      (b: any) => b?.type === 'text' && typeof b.content === 'string' && b.content.trim(),
    );
    if (!blocks.length) continue;
    const heading = text(section.title, String(section.id ?? '').replace(/-/g, ' '));
    sections.push({
      heading: heading.charAt(0).toUpperCase() + heading.slice(1),
      text: blocks.map((b: any) => b.content.trim()).join('\n\n'),
    });
  }
  return sections;
}

/** For a case study kept in writtenCaseStudies.ts, what its own page says. */
export function withWrittenPage(project: ShareProject | undefined): ShareProject | undefined {
  const written = writtenCaseStudy(project?.id);
  if (!project || !written) return project;
  const { title, description, category, year, role, details, coverImage, coverAlt, shareImage, sectionsData } = written;
  return {
    ...project, title, description, category, year, role, details, coverAlt,
    image: shareImage,
    source: coverImage,
    sections: sectionsData.map((s) => ({ heading: s.title, text: s.content.flatMap(blockText).join('\n\n') })),
    images: sectionsData
      .flatMap((s) => s.content)
      .flatMap((b) => (b.type === 'figures' ? b.images : []))
      .map(({ src, alt, caption }) => ({ url: `${src}.webp`, alt, caption })),
  };
}

/** One case study as a visitor sees it, or undefined if it's deleted or missing. */
export function findProject(id: string, built: ShareProject[], store: Store): ShareProject | undefined {
  const deleted: string[] = store['cmsDeletedProjects'] ?? [];
  if (deleted.includes(id)) return undefined;

  const base = built.find((p) => p.id === id);
  const added = (store['cmsNewProjects'] ?? []).find((p: any) => p?.id === id);
  // Same precedence as getMergedProjects(): admin edits go on top of both
  // admin-added and built-in projects.
  const saved = added ?? base;
  const current: any = saved ? { ...saved, ...((store['cmsProjectsData'] ?? {})[id] ?? {}) } : undefined;
  if (!current) return undefined;

  const source = imageSrc(current.coverImage) ?? imageSrc(current.thumbnail) ?? base?.source;
  const sections = caseStudySections(current);
  return {
    id,
    title: text(current.title, base?.title ?? 'Case study'),
    description: text(current.description, base?.description ?? DEFAULT_WORK_DESC),
    // Use the small build-time JPG while the cover is unchanged since the last
    // deploy; otherwise the original image.
    image: base?.image && base.source === source ? base.image : source,
    source,
    tags: Array.isArray(current.tags) ? current.tags : base?.tags,
    category: current.category ?? base?.category,
    sector: current.sector ?? base?.sector,
    year: text(current.year, base?.year ?? '') || undefined,
    role: text(current.role, base?.role ?? '') || undefined,
    archived: current.archived === true,
    sections: sections.length ? sections : base?.sections,
    images: added ? caseStudyImages(current) : base?.images,
  };
}

// The admin sometimes holds test entries ("test", "Untitled Blog Post",
// "demo project"). They stay reachable on the site, but we keep them out of
// the sitemap, llms.txt and listings meant for search and AI tools.
const PLACEHOLDER_TITLE = /^\s*(test|untitled|demo)\b/i;

export function isPlaceholder(title: unknown): boolean {
  return typeof title !== 'string' || !title.trim() || PLACEHOLDER_TITLE.test(title);
}

/** Essays a visitor can read, newest first: the same list the site shows. */
export const publicPosts = (store: Store): BlogPost[] => publishedEssays(store);

/** Every public case study, without archived or test entries. isListed() narrows them to the Work page's. */
export function publicProjects(built: ShareProject[], store: Store): ShareProject[] {
  const ids = [
    ...built.map((p) => p.id),
    ...(store['cmsNewProjects'] ?? []).map((p: any) => p?.id),
  ].filter((id, i, all) => typeof id === 'string' && all.indexOf(id) === i);
  return ids
    .map((id) => findProject(id, built, store))
    .filter((p): p is ShareProject => !!p && !p.archived && !isPlaceholder(p.title));
}

/** "December 19, 2026" -> "2026-12-19". */
export function toIsoDate(date: unknown): string | undefined {
  if (typeof date !== 'string' || !date.trim()) return undefined;
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return undefined;
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, '0');
  const d = String(parsed.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((v) => typeof v === 'string' && v.trim());
  return typeof value === 'string' && value.trim() ? [value] : [];
}

/** Strips the blog's light inline markup (*italic*, **bold**, [text](url)). */
export function plainText(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1');
}

export function wordCount(post: BlogPost): number {
  return (post.content ?? [])
    .filter((b) => b.type === 'text' || b.type === 'heading')
    .reduce((n, b) => n + plainText(b.content).split(/\s+/).filter(Boolean).length, 0);
}
