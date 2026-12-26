// Plain-HTML versions of the site's pages, and their structured data
// (schema.org JSON-LD), for crawlers that don't run JavaScript. Most AI
// crawlers (GPTBot, ClaudeBot, PerplexityBot and others) read only the HTML
// the server sends, and without this every page of this single-page app looks
// empty to them.
//
// api/page-meta.ts puts the HTML inside <div id="root">. Visitors with
// JavaScript never see it: index.html hides it, and React replaces it when the
// app starts.

import type { BlogPost } from '../../src/app/data/blog';
import { DEFAULT_ABOUT_DATA } from '../../src/app/data/pageDefaults';
import { CAREER, EDUCATION, ENGAGEMENTS, INITIATIVES, homePageContent } from '../../src/app/data/homeContent';
import { DISCIPLINES, DOMAINS, PROJECTS, disciplineUrl, domainUrl, listedTitle } from '../../src/app/data/portfolio';
import {
  PERSON,
  SITE_NAME,
  absoluteUrl,
  asList,
  plainText,
  text,
  toIsoDate,
  wordCount,
  type ShareProject,
  type Store,
} from './site';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeHref(href: string): string | null {
  const trimmed = href.trim();
  if (/^(https?:|mailto:)/i.test(trimmed) || trimmed.startsWith('/') || trimmed.startsWith('#')) return trimmed;
  return null;
}

/** The blog's inline markup (*italic*, **bold**, [text](url)) as HTML. */
export function inlineHtml(value: string): string {
  let out = escapeHtml(value);
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
    const safe = safeHref(href.replace(/&amp;/g, '&'));
    return safe ? `<a href="${escapeHtml(safe)}">${label}</a>` : label;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

function paragraphs(value: string): string {
  return value
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${inlineHtml(p)}</p>`)
    .join('\n');
}

const NAV = `<nav aria-label="Site"><a href="/">Home</a> · <a href="/work">Work</a> · <a href="/blog">Writing</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></nav>`;

function footer(): string {
  const links = PERSON.sameAs
    .map((url) => `<a href="${escapeHtml(url)}" rel="me">${escapeHtml(new URL(url).hostname.replace(/^www\./, ''))}</a>`)
    .join(' · ');
  return `<footer><p>${escapeHtml(PERSON.name)}, ${escapeHtml(PERSON.jobTitle.toLowerCase())}, ${escapeHtml(PERSON.location)}.</p><p>${links} · <a href="mailto:${PERSON.email}">${PERSON.email}</a></p></footer>`;
}

function wrap(body: string): string {
  return `<div id="prerender">\n<header><p><a href="/">${escapeHtml(SITE_NAME)}</a></p>${NAV}</header>\n<main>\n${body}\n</main>\n${footer()}\n</div>`;
}

function postList(posts: BlogPost[]): string {
  if (!posts.length) return '';
  return `<ul>\n${posts
    .map((p) => {
      const date = toIsoDate(p.date);
      return `<li><article><h3><a href="/blog/${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a></h3>${
        date ? `<p><time datetime="${date}">${escapeHtml(p.date)}</time>${p.readTime ? ` · ${escapeHtml(p.readTime)}` : ''}</p>` : ''
      }<p>${escapeHtml(p.excerpt ?? '')}</p></article></li>`;
    })
    .join('\n')}\n</ul>`;
}

function projectList(projects: ShareProject[]): string {
  if (!projects.length) return '';
  return `<ul>\n${projects
    .map(
      (p) =>
        `<li><article><h3><a href="/work/${encodeURIComponent(p.id)}">${escapeHtml(listedTitle(p.id, p.title))}</a></h3><p>${escapeHtml(p.description)}</p>${
          asList(p.category).length ? `<p>${escapeHtml(asList(p.category).join(', '))}</p>` : ''
        }</article></li>`,
    )
    .join('\n')}\n</ul>`;
}

export function homeHtml(store: Store, posts: BlogPost[], projects: ShareProject[]): string {
  const page = homePageContent(store);
  const titleOf = new Map(projects.map((p) => [p.id, listedTitle(p.id, p.title)]));
  const section = (heading: string, lead: string, body: string) =>
    `<section><h2>${escapeHtml(heading)}</h2><p>${escapeHtml(lead)}</p>${body}</section>`;
  const entries = (items: { years: string; role: string; place: string; text?: string }[]) =>
    `<ul>${items.map((e) => `<li>${escapeHtml(`${e.years}: ${e.role}, ${e.place}.${e.text ? ` ${e.text}` : ''}`)}</li>`).join('')}</ul>`;
  return wrap(
    [
      `<h1>${escapeHtml(page.hero.name)}: ${escapeHtml(`${page.hero.line1} ${page.hero.line2} ${page.hero.line3}`)}</h1>`,
      `<p>${escapeHtml(page.hero.role)}</p>`,
      `<p>${escapeHtml(page.hero.statement)}</p>`,
      `<section><h2>${escapeHtml(page.intro.heading)}</h2>${[page.intro.p1, page.intro.p2, page.intro.p3]
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('')}<p><a href="/about">More about Vibhav</a></p></section>`,
      projects.length ? section(page.work.heading, page.work.lead, projectList(projects)) : '',
      section(
        page.dimensions.heading,
        page.dimensions.lead,
        `<ul>${DISCIPLINES.map((d) => `<li><a href="${disciplineUrl(d.id)}">${escapeHtml(d.name)}</a>: ${escapeHtml(d.practice.text)}</li>`).join('')}</ul>`,
      ),
      section(
        page.domains.heading,
        page.domains.lead,
        `<ul>${DOMAINS.map((d) => `<li><a href="${domainUrl(d.id)}">${escapeHtml(d.title)}</a>: ${escapeHtml(d.statement)}</li>`).join('')}</ul>`,
      ),
      section(
        page.beyond.heading,
        page.beyond.lead,
        `<ul>${INITIATIVES.filter((i) => titleOf.has(i.id))
          .map((i) => `<li><a href="/work/${i.id}">${escapeHtml(titleOf.get(i.id)!)}</a> (${escapeHtml(i.role.toLowerCase())}): ${escapeHtml(`${i.text} ${i.link}`)}</li>`)
          .join('')}</ul><p>${escapeHtml(page.beyond.note)}</p>`,
      ),
      posts.length ? section(page.essays.heading, page.essays.lead, postList(posts)) : '',
      section(page.record.heading, page.record.lead, `<h3>Practice</h3>${entries(CAREER)}<h3>Education</h3>${entries(EDUCATION)}`),
      section(page.closing.heading, page.closing.lead, `<ul>${ENGAGEMENTS.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>`),
    ].join('\n'),
  );
}

export function blogIndexHtml(title: string, description: string, posts: BlogPost[]): string {
  return wrap(`<h1>${escapeHtml(title)}</h1>\n<p>${escapeHtml(description)}</p>\n${postList(posts)}`);
}

export function workIndexHtml(title: string, description: string, projects: ShareProject[]): string {
  const domainOf = new Map(PROJECTS.map((p) => [p.id, p.domain]));
  const groups = DOMAINS.map((domain) => {
    const own = projects.filter((p) => domainOf.get(p.id) === domain.id);
    return own.length
      ? `<section><h2>${escapeHtml(domain.title)}</h2><p>${escapeHtml(domain.statement)}</p>${projectList(own)}</section>`
      : '';
  });
  const rest = projects.filter((p) => !domainOf.has(p.id));
  return wrap(`<h1>${escapeHtml(title)}</h1>\n<p>${escapeHtml(description)}</p>\n${groups.join('\n')}\n${projectList(rest)}`);
}

export function postHtml(post: BlogPost, related: BlogPost[]): string {
  const date = toIsoDate(post.date);
  const blocks = (post.content ?? [])
    .map((block) => {
      const content = block.content ?? '';
      switch (block.type) {
        case 'heading': {
          const level = Math.min(Math.max(block.metadata?.level ?? 2, 2), 4);
          return `<h${level}>${inlineHtml(content)}</h${level}>`;
        }
        case 'text':
          return paragraphs(content);
        case 'image': {
          if (!content || content.startsWith('data:')) return '';
          const alt = block.metadata?.alt ?? block.metadata?.caption ?? '';
          const caption = block.metadata?.caption;
          return `<figure><img src="${escapeHtml(content)}" alt="${escapeHtml(alt)}" loading="lazy" />${
            caption ? `<figcaption>${inlineHtml(caption)}</figcaption>` : ''
          }</figure>`;
        }
        case 'audio':
        case 'video':
          return content && !content.startsWith('data:')
            ? `<p><a href="${escapeHtml(content)}">${block.type === 'video' ? 'Video' : 'Audio'}${
                block.metadata?.caption ? `: ${escapeHtml(block.metadata.caption)}` : ''
              }</a></p>`
            : '';
        default:
          return '';
      }
    })
    .filter(Boolean)
    .join('\n');

  const others = related.filter((p) => p.slug !== post.slug).slice(0, 5);
  return wrap(
    [
      `<article>`,
      `<header><h1>${escapeHtml(post.title)}</h1>`,
      `<p>By <a href="/about" rel="author">${escapeHtml(PERSON.name)}</a>${
        date ? ` · <time datetime="${date}">${escapeHtml(post.date)}</time>` : ''
      }${post.readTime ? ` · ${escapeHtml(post.readTime)}` : ''}</p>`,
      post.excerpt ? `<p><strong>Summary:</strong> ${escapeHtml(post.excerpt)}</p>` : '',
      post.tags?.length ? `<p>Topics: ${post.tags.map(escapeHtml).join(', ')}</p>` : '',
      `</header>`,
      blocks,
      `</article>`,
      others.length ? `<aside><h2>More writing</h2>${postList(others)}</aside>` : '',
    ].join('\n'),
  );
}

export function projectHtml(project: ShareProject, origin: string): string {
  const facts = [
    project.role ? `<li>Role: ${escapeHtml(project.role)}</li>` : '',
    project.year ? `<li>Year: ${escapeHtml(project.year)}</li>` : '',
    asList(project.category).length ? `<li>Sector: ${escapeHtml(asList(project.category).join(', '))}</li>` : '',
    asList(project.sector).length ? `<li>Discipline: ${escapeHtml(asList(project.sector).join(', '))}</li>` : '',
    project.tags?.length ? `<li>Topics: ${escapeHtml(project.tags.join(', '))}</li>` : '',
  ].filter(Boolean);
  const cover = absoluteUrl(project.source ?? project.image, origin);
  const sections = (project.sections ?? []).map((s) => `<section><h2>${escapeHtml(s.heading)}</h2>${paragraphs(s.text)}</section>`);
  const images = (project.images ?? []).map(
    (img, i) =>
      `<figure><img src="${escapeHtml(img.url)}" alt="${escapeHtml(img.caption ?? `${project.title}, case study image ${i + 1}`)}" loading="lazy" />${
        img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ''
      }</figure>`,
  );
  return wrap(
    [
      `<article>`,
      `<header><h1>${escapeHtml(project.title)}</h1><p>${escapeHtml(project.description)}</p>`,
      `<p>Case study by <a href="/about" rel="author">${escapeHtml(PERSON.name)}</a></p></header>`,
      facts.length ? `<ul>${facts.join('')}</ul>` : '',
      cover ? `<figure><img src="${escapeHtml(cover)}" alt="${escapeHtml(project.title)} cover" /></figure>` : '',
      ...sections,
      ...images,
      `</article>`,
      `<p><a href="/work">All case studies</a></p>`,
    ].join('\n'),
  );
}

export function aboutData(store: Store) {
  const saved = store['cmsAboutData'] ?? {};
  return {
    hero: { ...DEFAULT_ABOUT_DATA.hero, ...(saved.hero ?? {}) },
    biography: { ...DEFAULT_ABOUT_DATA.biography, ...(saved.biography ?? {}) },
    designApproach: { ...DEFAULT_ABOUT_DATA.designApproach, ...(saved.designApproach ?? {}) },
  };
}

export function aboutHtml(store: Store): string {
  const { hero, biography, designApproach } = aboutData(store);
  const bio = ['background1', 'background2', 'practice1', 'practice2'].map((k) => (biography as any)[k]);
  const principles = [1, 2, 3]
    .map((n) => [(designApproach as any)[`principle${n}Title`], (designApproach as any)[`principle${n}Desc`]])
    .filter(([t]) => t);
  return wrap(
    [
      `<h1>About ${escapeHtml(text(hero.name, PERSON.name))}</h1>`,
      `<p>${escapeHtml(hero.lead)}</p>`,
      `<p>${escapeHtml(hero.journey)}</p>`,
      `<ul><li>Based in ${escapeHtml(hero.location)}</li><li>${escapeHtml(hero.education1)}, ${escapeHtml(hero.education1Sub)}</li><li>${escapeHtml(hero.education2)}, ${escapeHtml(hero.education2Sub)}</li><li>Focus: ${escapeHtml(hero.focus)}</li></ul>`,
      `<section><h2>Biography</h2>${bio.filter(Boolean).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`,
      biography.pullQuote ? `<blockquote><p>${escapeHtml(biography.pullQuote)}</p></blockquote>` : '',
      biography.closing ? `<p>${escapeHtml(biography.closing)}</p>` : '',
      `</section>`,
      `<section><h2>Design approach</h2><p>${escapeHtml(designApproach.heading)}</p>${principles
        .map(([t, d]) => `<h3>${escapeHtml(t)}</h3><p>${escapeHtml(d ?? '')}</p>`)
        .join('')}</section>`,
    ].join('\n'),
  );
}

export function contactHtml(title: string, description: string): string {
  return wrap(
    `<h1>${escapeHtml(title)}</h1>\n<p>${escapeHtml(description)}</p>\n<p>Email: <a href="mailto:${PERSON.email}">${PERSON.email}</a></p>\n<p>${PERSON.sameAs
      .map((url) => `<a href="${escapeHtml(url)}" rel="me">${escapeHtml(url)}</a>`)
      .join('<br />')}</p>`,
  );
}

// ---------------------------------------------------------------------------
// Structured data

export function personId(origin: string): string {
  return `${origin}/#person`;
}

function websiteId(origin: string): string {
  return `${origin}/#website`;
}

export function personNode(origin: string): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': personId(origin),
    name: PERSON.name,
    url: `${origin}/`,
    jobTitle: PERSON.jobTitle,
    description: PERSON.description,
    email: `mailto:${PERSON.email}`,
    homeLocation: { '@type': 'Place', name: PERSON.location },
    nationality: { '@type': 'Country', name: 'India' },
    alumniOf: PERSON.alumniOf.map((name) => ({ '@type': 'EducationalOrganization', name })),
    knowsAbout: PERSON.knowsAbout,
    sameAs: PERSON.sameAs,
  };
}

function websiteNode(origin: string): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': websiteId(origin),
    url: `${origin}/`,
    name: SITE_NAME,
    description: PERSON.description,
    inLanguage: 'en',
    author: { '@id': personId(origin) },
    publisher: { '@id': personId(origin) },
  };
}

export function postNode(post: BlogPost, origin: string): Record<string, unknown> {
  const url = `${origin}/blog/${encodeURIComponent(post.slug)}`;
  const date = toIsoDate(post.date);
  const image = absoluteUrl(post.image, origin);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.excerpt ? plainText(post.excerpt) : undefined,
    datePublished: date,
    dateModified: date,
    image: image ?? undefined,
    author: { '@id': personId(origin) },
    publisher: { '@id': personId(origin) },
    isPartOf: { '@id': websiteId(origin) },
    articleSection: post.category || undefined,
    keywords: post.tags?.length ? post.tags.join(', ') : undefined,
    wordCount: wordCount(post) || undefined,
    inLanguage: 'en',
  };
}

export function projectNode(project: ShareProject, origin: string): Record<string, unknown> {
  const url = `${origin}/work/${encodeURIComponent(project.id)}`;
  const image = absoluteUrl(project.image ?? project.source, origin);
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#case-study`,
    url,
    mainEntityOfPage: url,
    name: project.title,
    headline: project.title,
    description: project.description,
    genre: 'Design case study',
    image: image ?? undefined,
    creator: { '@id': personId(origin) },
    author: { '@id': personId(origin) },
    isPartOf: { '@id': websiteId(origin) },
    keywords: [...asList(project.category), ...(project.tags ?? [])].join(', ') || undefined,
    temporalCoverage: project.year || undefined,
    inLanguage: 'en',
  };
}

export type PageKind =
  | { kind: 'home' }
  | { kind: 'about' }
  | { kind: 'contact' }
  | { kind: 'blog'; posts: BlogPost[] }
  | { kind: 'work'; projects: ShareProject[] }
  | { kind: 'post'; post: BlogPost }
  | { kind: 'project'; project: ShareProject };

/** A JSON-LD @graph for the page: the person and site, plus the page's own item. */
export function structuredData(page: PageKind, pageUrl: string, title: string, origin: string): string {
  const graph: Record<string, unknown>[] = [personNode(origin), websiteNode(origin)];
  switch (page.kind) {
    case 'home':
      graph.push({ '@type': 'WebPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, about: { '@id': personId(origin) }, isPartOf: { '@id': websiteId(origin) } });
      break;
    case 'about':
      graph.push({ '@type': 'ProfilePage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, mainEntity: { '@id': personId(origin) }, isPartOf: { '@id': websiteId(origin) } });
      break;
    case 'contact':
      graph.push({ '@type': 'ContactPage', '@id': `${pageUrl}#webpage`, url: pageUrl, name: title, about: { '@id': personId(origin) }, isPartOf: { '@id': websiteId(origin) } });
      break;
    case 'blog':
      graph.push({
        '@type': 'Blog',
        '@id': `${pageUrl}#blog`,
        url: pageUrl,
        name: title,
        author: { '@id': personId(origin) },
        isPartOf: { '@id': websiteId(origin) },
        blogPost: page.posts.map((p) => postNode(p, origin)),
      });
      break;
    case 'work':
      graph.push({
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        author: { '@id': personId(origin) },
        isPartOf: { '@id': websiteId(origin) },
        hasPart: page.projects.map((p) => projectNode(p, origin)),
      });
      break;
    case 'post':
      graph.push(postNode(page.post, origin));
      break;
    case 'project':
      graph.push(projectNode(page.project, origin));
      break;
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  // Keep "</script>" and friends from ending the tag early.
  return `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`;
}
