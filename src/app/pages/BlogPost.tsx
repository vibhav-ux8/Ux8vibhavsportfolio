import { useEffect, useMemo } from "react";
import { Link, useLocation, useParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { MotionConfig } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { ShareButton } from "../components/ShareButton";
import { articleSections, renderArticle, splitSubtitle } from "../components/journal/ArticleBody";
import { Contents } from "../components/journal/Contents";
import { minutes } from "../components/journal/essay";
import { SeriesParts, SeriesTurn } from "../components/journal/SeriesNav";
import { COVER_LINK, TEXT_LINK } from "../components/links";
import { usePageTitle } from "../components/usePageTitle";
import { PICTURE_HOVER, ProjectImage } from "../components/work/ProjectImage";
import { AccentLine, Reveal } from "../components/work/Reveal";
import { useCaseStudies } from "../components/work/usePortfolio";
import { useAdminView } from "../contexts/AdminViewContext";
import { useCMS } from "../contexts/CMSContext";
import { getBlogBySlug, type BlogPost as Post } from "../data/blog";
import { britishDate, essayEntry, isoDate, publishedEssays, relatedEssays, seriesOf, themeById, themeName, themeUrl } from "../data/journal";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const { isAdminView } = useAdminView();
  const { store, loading } = useCMS();
  const posts = useMemo(() => publishedEssays(store), [store]);
  // Drafts and test entries open only for a signed-in admin.
  const post = posts.find((p) => p.slug === slug) ?? (isAdminView ? getBlogBySlug(slug, store) : undefined);

  // The CMS may hold a newer copy of the article, or say that it has been
  // withdrawn, so wait for its answer before showing either.
  if (loading) return <div className="min-h-screen bg-background"><Navigation /></div>;
  return (
    <MotionConfig reducedMotion="user">
      <div data-sticky-page className="min-h-screen bg-background">
        <Navigation />
        {post ? <Article key={post.slug} post={post} posts={posts} /> : <Missing />}
        <Footer />
      </div>
    </MotionConfig>
  );
}

function Missing() {
  usePageTitle("Article not found");
  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 lg:pt-44">
      <h1 className="text-[42px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.038em]">This article isn’t here</h1>
      <p className="mt-6 text-[19px] leading-[1.55] text-muted-foreground max-w-[48ch]">The address may be mistyped, or the article may no longer be published.</p>
      <p className="mt-8 text-[18px]"><Link to="/blog" className={TEXT_LINK}>See all writing</Link></p>
    </main>
  );
}

/** Tags for sharing a page reached without a reload. api/page-meta.ts writes them for the first page served. */
function useShareTags(post: Post) {
  useEffect(() => {
    const set = (attribute: "property" | "name", key: string, content: string) => {
      let tag = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    set("name", "description", post.excerpt);
    set("property", "og:title", post.title);
    set("property", "og:description", post.excerpt);
    set("property", "og:image", new URL(post.image, window.location.origin).href);
    set("property", "og:url", window.location.origin + window.location.pathname);
    set("property", "og:type", "article");
    set("name", "twitter:card", "summary_large_image");
    set("name", "twitter:title", post.title);
    set("name", "twitter:description", post.excerpt);
    set("name", "twitter:image", new URL(post.image, window.location.origin).href);
  }, [post]);
}

function Article({ post, posts }: { post: Post; posts: Post[] }) {
  usePageTitle(post.title);
  useShareTags(post);
  const projects = useCaseStudies();
  const location = useLocation();
  // Readers who came from a filtered list go back to that list.
  const from = (location.state as { from?: string } | null)?.from;
  const back = from?.startsWith("/blog?") ? from : "/blog";

  const { subtitle, body } = useMemo(() => splitSubtitle(post.content ?? []), [post]);
  const sections = useMemo(() => articleSections(body), [body]);
  const text = useMemo(() => renderArticle(body), [body]);
  const entry = essayEntry(post);
  const theme = themeById(entry.themes[0]);
  // The title already says which part this is.
  const standfirst = entry.series?.subtitle ?? subtitle;
  const series = seriesOf(post, posts);
  const essays = relatedEssays(post, posts);
  const work = entry.projects.flatMap((id) => projects.find((p) => p.id === id) ?? []);

  // The text arrives after the page, too late for the browser to find #section itself.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <article>
        <header className="max-w-7xl mx-auto px-6 lg:px-12 pt-28 lg:pt-36">
          <Link to={back} className="group inline-flex items-center gap-2.5 min-h-11 text-[16px] text-muted-foreground hover:text-foreground transition-colors duration-500">
            <ArrowLeft aria-hidden size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-translate-x-1 motion-reduce:transition-none" /> Writing
          </Link>
          <Reveal className="mt-6 lg:mt-10">
            <AccentLine width={80} className="mb-7" />
            <h1 className="text-[42px] md:text-[64px] lg:text-[88px] font-medium leading-[0.98] tracking-[-0.045em] text-balance max-w-[15ch]">{post.title}</h1>
            {standfirst && <p className="mt-5 text-[23px] lg:text-[32px] leading-[1.25] tracking-[-0.022em] text-foreground/80 text-balance">{standfirst}</p>}
          </Reveal>

          <Reveal delay={0.1} className="mt-9 lg:mt-14 border-t border-foreground pt-5 grid lg:grid-cols-12 gap-x-8 gap-y-7">
            <div className="lg:col-span-4 text-[16px] leading-[1.65] text-muted-foreground">
              <p className="text-foreground"><Link to="/about" rel="author" className={TEXT_LINK}>Vibhav Kamat</Link></p>
              <p>
                {post.published === false ? "Draft, not published" : <time dateTime={isoDate(post.date)}>{britishDate(post.date)}</time>}
                {post.readTime && `, ${minutes(post)} to read`}
              </p>
              <p>{entry.type} on {theme ? <Link to={themeUrl(theme.id)} className={TEXT_LINK}>{theme.title}</Link> : themeName(post)}</p>
            </div>
            <div className="lg:col-span-8">
              <p className="text-[20px] lg:text-[25px] leading-[1.45] tracking-[-0.012em] max-w-[50ch]">{post.excerpt}</p>
              {series && series.parts.length > 1 && <div className="mt-7 max-w-[620px]"><SeriesParts series={series} post={post} /></div>}
            </div>
          </Reveal>

          {post.image && (
            <Reveal delay={0.15} className="mt-10 lg:mt-14">
              <img src={post.image} alt="" decoding="async" className="w-full rounded-lg bg-muted aspect-[16/10] sm:aspect-[21/9] object-cover" />
            </Reveal>
          )}
        </header>

        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-10 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-8">
          <div className="lg:col-span-4 lg:pr-6">{sections.length > 2 && <Contents sections={sections} />}</div>
          <div className="min-w-0 lg:col-span-8">
            <div className="max-w-[680px] text-[18px] lg:text-[19px] leading-[1.7] space-y-6 [&>*:first-child]:pt-0">{text}</div>
            <footer className="mt-16 max-w-[680px] border-t border-foreground pt-5 text-[16px] leading-[1.65] text-muted-foreground">
              <p>
                Written and published independently by <Link to="/about" className={`text-foreground ${TEXT_LINK}`}>Vibhav Kamat</Link>. This {entry.type.toLowerCase()} has not been peer reviewed.
                {entry.conceptualImages && " The cover and illustrations are conceptual images, not photographs of the people or places discussed."}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 text-foreground">
                <ShareButton title={post.title} excerpt={post.excerpt} url={`/blog/${post.slug}`} image={post.image} />
                <Link to="/contact" className={`inline-flex items-center min-h-11 text-[17px] ${TEXT_LINK}`}>Write to me about it</Link>
              </div>
            </footer>
          </div>
        </div>
      </article>

      {series && <div className="mt-20 lg:mt-32"><SeriesTurn series={series} post={post} /></div>}

      {(essays.length > 0 || work.length > 0) && (
        <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-20 lg:mt-32 grid lg:grid-cols-12 gap-x-8 gap-y-16">
          {essays.length > 0 && (
            <section aria-labelledby="related-essays" className={work.length ? "lg:col-span-7" : "lg:col-span-12"}>
              <h2 id="related-essays" className="text-[30px] lg:text-[38px] font-medium leading-[1.1] tracking-[-0.03em]">Related writing</h2>
              <ul className="mt-7 border-b border-border">
                {essays.map((p) => (
                  <li key={p.slug} className="group relative border-t border-border py-6 grid sm:grid-cols-[200px_1fr] gap-x-7 gap-y-4">
                    <div className="aspect-[16/10] overflow-hidden rounded-lg bg-muted">
                      <img src={p.image} alt="" loading="lazy" decoding="async" className={`w-full h-full object-cover ${PICTURE_HOVER}`} />
                    </div>
                    <div>
                      <h3 className="text-[24px] font-medium leading-[1.2] tracking-[-0.022em] text-balance"><Link to={`/blog/${p.slug}`} className={COVER_LINK}>{seriesOf(p, posts)?.title ?? p.title}</Link></h3>
                      <p className="mt-2 text-[16px] leading-[1.55] text-muted-foreground">{themeName(p)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {work.length > 0 && (
            <section aria-labelledby="related-work" className={essays.length ? "lg:col-start-9 lg:col-span-4" : "lg:col-span-6"}>
              <h2 id="related-work" className="text-[30px] lg:text-[38px] font-medium leading-[1.1] tracking-[-0.03em]">Related work</h2>
              <ul className="mt-7 border-b border-border">
                {work.map((p, i) => (
                  <li key={p.id} className="group relative border-t border-border py-6">
                    {i === 0 && <div className="mb-5 aspect-[16/10] overflow-hidden rounded-lg bg-muted"><ProjectImage project={p} sizes="(min-width: 1024px) 380px, 100vw" className={PICTURE_HOVER} /></div>}
                    <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em]"><Link to={p.url} className={COVER_LINK}>{p.title}</Link></h3>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
