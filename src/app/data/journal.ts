// The journal's editorial metadata: themes, series, publication types, and
// which essays the Writing page puts first. The Writing page, the articles, the
// homepage and the crawler pages in api/ all read it from here.
//
// The articles themselves stay in blog.ts, canonPosts.ts and the CMS. To file a
// new article, add an entry to ESSAYS under its slug. Without one its themes
// are worked out from its tags. Keep this file free of React and asset imports:
// the edge functions in api/ use it too.

import { getMergedBlogPosts, type BlogPost } from './blog';
import type { DomainId } from './portfolio';

export type ThemeId = 'philosophy' | 'education' | 'judgement' | 'public' | 'leadership' | 'material';

export interface Theme {
  id: ThemeId;
  title: string;
  /** The Work page's domain that this theme speaks to. */
  domain: DomainId;
}

export const THEMES: Theme[] = [
  { id: 'philosophy', title: 'Design Philosophy & Indian Knowledge Systems', domain: 'philosophy' },
  { id: 'education', title: 'Design Education & Pedagogy', domain: 'philosophy' },
  { id: 'judgement', title: 'Technology, Intelligence & Human Judgement', domain: 'technology' },
  { id: 'public', title: 'Public Systems, Governance & Society', domain: 'society' },
  { id: 'leadership', title: 'Design Leadership & Professional Practice', domain: 'philosophy' },
  { id: 'material', title: 'Culture, Ecology & Material Intelligence', domain: 'culture' },
];

/** Name a piece for what it is. "Formal publication" is only for work another body has published. */
export type PublicationType =
  | 'Essay'
  | 'Professional reflection'
  | 'Research note'
  | 'Methodological inquiry'
  | 'Working paper'
  | 'Formal publication';

export interface EssayEntry {
  type: PublicationType;
  /** The first is the primary theme. */
  themes: ThemeId[];
  /** Projects the text discusses or grew out of, closest first. */
  projects: string[];
  series?: { id: string; part: number; subtitle: string };
  /** The cover and illustrations are drawn or generated concepts, not photographs of the subject. */
  conceptualImages?: boolean;
}

export const SERIES: Record<string, { title: string; introduction: string }> = {
  'the-user-who-cannot-leave': {
    title: 'The User Who Cannot Leave',
    introduction:
      'On designing for law enforcement, national security and the public systems no one can leave. One inquiry in two parts, meant to be read in order.',
  },
};

export const ESSAYS: Record<string, EssayEntry> = {
  'the-horse-headed-god-of-trafalgar-square': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'education', 'material'],
    projects: ['svadharma-school-of-design'],
  },
  'the-oldest-story-the-newest-instrument': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['judgement', 'material', 'education'],
    projects: ['dharmic-futures', 'svadharma-school-of-design'],
  },
  'the-festival-city': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['material', 'public', 'leadership'],
    projects: ['kashi', 'srijanalaya'],
  },
  'design-as-world-making': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'public', 'education'],
    projects: ['kuteeram', 'kashi', 'the-vyasa-table'],
  },
  'the-transdisciplinary-designer': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'leadership', 'education'],
    projects: ['svadharma-school-of-design', 'kuteeram', 'predict'],
  },
  'play-as-a-teacher': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'education', 'material'],
    projects: ['kashi', 'svadharma-school-of-design'],
  },
  'the-object-in-the-room': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['material', 'philosophy', 'education'],
    projects: ['the-vyasa-table', 'srijanalaya'],
  },
  'the-home-of-creation': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['material', 'leadership', 'philosophy'],
    projects: ['srijanalaya', 'kuteeram'],
  },
  'redesigning-time': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'material', 'education'],
    projects: ['parv-darshini', 'kuteeram'],
  },
  'authority-in-the-age-of-generated-content': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['judgement', 'leadership', 'education'],
    projects: ['kuteeram', 'svadharma-school-of-design'],
  },
  'indic-aesthetics-in-the-feed': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['material', 'philosophy', 'education'],
    projects: ['dharmic-futures', 'srijanalaya', 'parv-darshini', 'kashi'],
  },
  'designing-trust-in-health': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['leadership', 'public', 'education'],
    projects: ['a-robotic-orthopaedic-centre'],
  },
  'the-answer-not-the-link': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['judgement', 'philosophy', 'education'],
    projects: [],
  },
  'being-found': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['judgement', 'public', 'leadership'],
    projects: ['parv-darshini', 'predict', 'immune'],
  },
  'ashram-making': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['education', 'philosophy', 'leadership'],
    projects: ['svadharma-school-of-design', 'kuteeram'],
  },
  'the-long-clock-of-the-land': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['material', 'philosophy', 'education'],
    projects: ['kuteeram'],
  },
  'the-village-as-a-system': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['public', 'material', 'education'],
    projects: ['kuteeram'],
  },
  'designing-a-place-not-a-screen': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['material', 'philosophy', 'education'],
    projects: ['kuteeram', 'svadharma-school-of-design'],
  },
  'designing-from-goa': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'material', 'education'],
    projects: ['svadharma-school-of-design', 'kuteeram'],
  },
  'adhikara-bheda-inclusion-done-honestly': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['public', 'philosophy', 'education'],
    projects: ['svadharma-school-of-design', 'kuteeram'],
  },
  'rasa-the-design-of-evoked-experience': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'material', 'education'],
    projects: ['kuteeram', 'dharmic-futures', 'kashi'],
  },
  'at-the-scale-of-a-billion': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['public', 'judgement', 'education'],
    projects: ['svadharma-school-of-design'],
  },
  'the-operators-console': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['judgement', 'public', 'leadership'],
    projects: ['predict', 'svadharma-school-of-design'],
  },
  'the-underserved-citizen': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['public', 'education', 'philosophy'],
    projects: ['aranya', 'kuteeram', 'svadharma-school-of-design'],
  },
  'designing-from-our-own-ground': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['philosophy', 'material', 'education'],
    projects: ['dharmic-futures', 'parv-darshini', 'dharmic-design-pocketbook'],
  },
  'the-first-teachers': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['education', 'leadership', 'philosophy'],
    projects: ['svadharma-school-of-design', 'kuteeram'],
  },
  'training-designers-for-the-rooms-that-matter': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['education', 'public', 'leadership'],
    projects: ['svadharma-school-of-design'],
  },
  'the-user-who-cannot-leave': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['public', 'judgement'],
    projects: ['predict'],
    series: { id: 'the-user-who-cannot-leave', part: 1, subtitle: 'Understanding the problem and the institution' },
  },
  'the-user-who-cannot-leave-part-2': {
    conceptualImages: true,
    type: 'Essay',
    themes: ['public', 'judgement'],
    projects: ['predict'],
    series: { id: 'the-user-who-cannot-leave', part: 2, subtitle: 'Towards a philosophy and practice of consequential design' },
  },
};

export interface Featured {
  lead: string;
  selection: string[];
  series: string;
}

/** What the Writing page puts first. An admin can change it there; that is saved as blogFeatured. */
export const DEFAULT_FEATURED: Featured = {
  lead: 'designing-from-our-own-ground',
  selection: ['the-first-teachers', 'training-designers-for-the-rooms-that-matter'],
  series: 'the-user-who-cannot-leave',
};

export const featuredEssays = (store: Record<string, any>): Featured => ({ ...DEFAULT_FEATURED, ...(store['blogFeatured'] ?? {}) });

// The tags already in use, for articles that have no entry above.
const THEME_OF_TAG: Record<string, ThemeId> = {
  'Indian Knowledge Systems': 'philosophy',
  'Design Philosophy': 'philosophy',
  'Design Education': 'education',
  'Public Systems': 'public',
  'LEA & Defence': 'public',
  'Human Factors': 'judgement',
  'AI/ML': 'judgement',
  Leadership: 'leadership',
};

export function essayEntry(post: BlogPost): EssayEntry {
  return (
    ESSAYS[post.slug] ?? {
      type: 'Essay',
      themes: [...new Set((post.tags ?? []).flatMap((t) => THEME_OF_TAG[t] ?? []))],
      projects: [],
    }
  );
}

export const themeById = (id?: string | null) => THEMES.find((t) => t.id === id);
export const themeUrl = (id: ThemeId) => `/blog?theme=${id}`;
/** What the article is mainly about. Falls back to the category saved with it. */
export const themeName = (post: BlogPost) => themeById(essayEntry(post).themes[0])?.title ?? post.category;

// Same rule as the sitemap: test entries in the CMS aren't writing.
const PLACEHOLDER_TITLE = /^\s*(test|untitled|demo)\b/i;

/**
 * Every article a visitor may read, newest first: published, written and not a
 * test. Every list and count on the site comes from here.
 */
export function publishedEssays(store: Record<string, any>): BlogPost[] {
  const seen = new Set<string>();
  return getMergedBlogPosts(store)
    .filter((p) => p.published !== false && p.slug && p.title?.trim() && p.content?.length && !PLACEHOLDER_TITLE.test(p.title))
    .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)))
    .sort((a, b) => time(b) - time(a));
}

const time = (p: BlogPost) => new Date(p.date).getTime() || 0;

/**
 * What to read after an essay: those sharing its primary theme first, then any
 * theme. Other parts of its own series are left out, as they are linked already.
 */
export function relatedEssays(post: BlogPost, posts: BlogPost[], limit = 2): BlogPost[] {
  const own = essayEntry(post);
  const score = (p: BlogPost) => {
    const { themes } = essayEntry(p);
    return themes.filter((t) => own.themes.includes(t)).length + (themes[0] === own.themes[0] ? 2 : 0);
  };
  return posts
    .filter((p) => p.slug !== post.slug && (!own.series || essayEntry(p).series?.id !== own.series.id))
    .filter((p) => (essayEntry(p).series?.part ?? 1) === 1 && score(p) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

export interface EssaySeries {
  id: string;
  title: string;
  introduction: string;
  parts: BlogPost[];
}

/** A series and its published parts, in reading order. */
export function seriesById(id: string | undefined, posts: BlogPost[]): EssaySeries | undefined {
  if (!id || !SERIES[id]) return undefined;
  const part = (p: BlogPost) => essayEntry(p).series!.part;
  const parts = posts.filter((p) => essayEntry(p).series?.id === id).sort((a, b) => part(a) - part(b));
  return parts.length ? { id, ...SERIES[id], parts } : undefined;
}

export const seriesOf = (post: BlogPost, posts: BlogPost[]) => seriesById(essayEntry(post).series?.id, posts);

/** "December 19, 2026" as "19 December 2026". */
export function britishDate(date: string): string {
  const d = new Date(date);
  return Number.isNaN(d.getTime()) ? date : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function isoDate(date: string): string | undefined {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return undefined;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
