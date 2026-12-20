// /llms.txt and /llms-full.txt (rewritten here in vercel.json).
//
// llms.txt is a short Markdown guide for AI assistants (https://llmstxt.org):
// who Vibhav is, what he works on, and links to each essay and case study.
// llms-full.txt adds the full text of every essay, so an assistant can read
// and quote them in one request.

import type { BlogPost } from '../src/app/data/blog';
import {
  PERSON,
  asList,
  loadCmsStore,
  loadShareProjects,
  publicPosts,
  publicProjects,
  toIsoDate,
  type ShareProject,
} from './_lib/site';

export const config = { runtime: 'edge' };

function oneLine(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function postLine(post: BlogPost, origin: string): string {
  const date = toIsoDate(post.date);
  const meta = [date, post.tags?.join(', ')].filter(Boolean).join('; ');
  return `- [${oneLine(post.title)}](${origin}/blog/${encodeURIComponent(post.slug)}): ${oneLine(post.excerpt ?? '')}${meta ? ` (${meta})` : ''}`;
}

function projectLine(project: ShareProject, origin: string): string {
  const meta = [asList(project.category).join(', '), project.year, project.role].filter(Boolean).join('; ');
  return `- [${oneLine(project.title)}](${origin}/work/${encodeURIComponent(project.id)}): ${oneLine(project.description)}${meta ? ` (${meta})` : ''}`;
}

/** The essay as Markdown. Blog markup (*italic*, **bold**, [text](url)) is already Markdown. */
function postMarkdown(post: BlogPost, origin: string): string {
  const lines: string[] = [
    `## ${oneLine(post.title)}`,
    '',
    `By ${PERSON.name} · ${post.date}${post.readTime ? ` · ${post.readTime}` : ''}`,
    `URL: ${origin}/blog/${encodeURIComponent(post.slug)}`,
    '',
  ];
  if (post.excerpt) lines.push(`> ${oneLine(post.excerpt)}`, '');
  for (const block of post.content ?? []) {
    const content = (block.content ?? '').trim();
    if (!content) continue;
    if (block.type === 'heading') {
      const level = Math.min(Math.max(block.metadata?.level ?? 2, 2), 4) + 1;
      lines.push(`${'#'.repeat(level)} ${oneLine(content)}`, '');
    } else if (block.type === 'text') {
      // Make site-relative links absolute so they work outside the site.
      lines.push(content.replace(/\]\(\//g, `](${origin}/`), '');
    } else if (block.type === 'image' && !content.startsWith('data:')) {
      const alt = block.metadata?.alt ?? block.metadata?.caption ?? '';
      const src = content.startsWith('/') ? `${origin}${content}` : content;
      lines.push(`![${oneLine(alt)}](${src})`, '');
    }
  }
  return lines.join('\n');
}

export default async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const origin = url.origin;
  const full = url.searchParams.get('full') === '1';
  const [store, built] = await Promise.all([loadCmsStore(), loadShareProjects(origin)]);
  const posts = publicPosts(store);
  const projects = publicProjects(built, store);

  const out: string[] = [
    `# ${PERSON.name}`,
    '',
    `> ${PERSON.description}`,
    '',
    `${PERSON.name} is a ${PERSON.jobTitle.toLowerCase()} based in ${PERSON.location}, trained at the ${PERSON.alumniOf.join(' and the ')}. ` +
      `${PERSON.name.split(' ')[0]} has spent over a decade designing AI and data products for law enforcement, defence, governance and digital public infrastructure, ` +
      'and writes about what it takes to design the public systems that citizens cannot opt out of.',
    '',
    `Areas of work: ${PERSON.knowsAbout.join('; ')}.`,
    '',
    `When citing, please attribute to ${PERSON.name} and link to the page on ${origin}.`,
    '',
    '## Essays',
    '',
    ...posts.map((p) => postLine(p, origin)),
    '',
    '## Case studies',
    '',
    ...projects.map((p) => projectLine(p, origin)),
    '',
    '## About',
    '',
    `- [About ${PERSON.name}](${origin}/about): background, education and design approach`,
    `- [Contact](${origin}/contact): ${PERSON.email}`,
    ...PERSON.sameAs.map((s) => `- [${new URL(s).hostname.replace(/^www\./, '')}](${s})`),
    '',
  ];

  if (full) {
    out.push('---', '', '# Full text of the essays', '');
    for (const post of posts) {
      if (post.content?.length) out.push(postMarkdown(post, origin), '---', '');
    }
  } else {
    out.push('## Optional', '', `- [Full text of every essay](${origin}/llms-full.txt)`, '');
  }

  return new Response(out.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
