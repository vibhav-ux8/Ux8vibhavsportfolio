import { lazy, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";
import { ArrowRight } from "lucide-react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Archive } from "../components/journal/Archive";
import { LeadEssay, Selection } from "../components/journal/FeaturedEssays";
import { LatestEssays } from "../components/journal/LatestEssays";
import { SectionNav } from "../components/journal/SectionNav";
import { SeriesFeature } from "../components/journal/SeriesFeature";
import { ThemeIndex } from "../components/journal/ThemeIndex";
import { usePageTitle } from "../components/usePageTitle";
import { AccentLine } from "../components/work/Reveal";
import { useCaseStudies } from "../components/work/usePortfolio";
import { useAdminView } from "../contexts/AdminViewContext";
import { useCMS } from "../contexts/CMSContext";
import { featuredEssays, publishedEssays, seriesById } from "../data/journal";
import { blogPageDescription, blogPageTitle } from "../data/pageDefaults";

// Ordering, editing, deleting and featuring, loaded only for a signed-in admin.
const BlogAdmin = lazy(() => import("./BlogAdmin"));

export default function Blog() {
  const { isAdminView } = useAdminView();
  return isAdminView ? (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <BlogAdmin />
    </Suspense>
  ) : (
    <Journal />
  );
}

const LATEST = 6;
const WRAP = "max-w-7xl mx-auto px-6 lg:px-12";

function Journal() {
  const { store } = useCMS();
  const projects = useCaseStudies();
  const reduceMotion = useReducedMotion();
  const posts = useMemo(() => publishedEssays(store), [store]);
  const title = blogPageTitle(store);
  usePageTitle(title);

  const featured = featuredEssays(store);
  const bySlug = (slug: string) => posts.find((p) => p.slug === slug);
  const lead = bySlug(featured.lead) ?? posts[0];
  const selection = featured.selection.flatMap((slug) => bySlug(slug) ?? []).filter((p) => p !== lead).slice(0, 2);
  const series = seriesById(featured.series, posts);

  // An address that holds a choice of theme, order or search opens at the
  // archive, and so does a theme chosen higher up the page. A choice made in the
  // archive only brings the top of the list back when it has scrolled away.
  const { key, search, hash, state } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    const arriving = first.current;
    first.current = false;
    if (arriving ? !search && !hash : hash || (!search && !state?.filter)) return;
    // Navigation scrolls a new page to its top; let that happen first.
    const timer = setTimeout(() => {
      const target = (arriving && hash && document.getElementById(hash.slice(1))) || document.getElementById("archive");
      if (!target || (!arriving && state?.filter && target.getBoundingClientRect().top > -40)) return;
      target.scrollIntoView({ behavior: arriving || reduceMotion ? "instant" : "smooth" });
    }, 0);
    return () => clearTimeout(timer);
  }, [key]);

  const sections = [
    { id: "selected", label: "Selected Writing" },
    ...(series ? [{ id: "series", label: "Series" }] : []),
    { id: "latest", label: "Latest" },
    { id: "themes", label: "Themes" },
    { id: "archive", label: "Archive", count: posts.length },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div data-sticky-page data-writing-page className="min-h-screen bg-background">
        <Navigation />
        <main>
          <header className={`${WRAP} pt-28 lg:pt-[7.5rem] pb-6 lg:pb-7`}>
            <AccentLine width={80} className="mb-5 lg:mb-6" />
            <div className="grid lg:grid-cols-12 gap-x-8 gap-y-3 lg:items-end">
              <h1 className="lg:col-span-8 text-[42px] md:text-[56px] lg:text-[64px] font-medium leading-[1] tracking-[-0.04em] text-balance">{title}</h1>
              <p className="lg:col-span-4 lg:pb-1 text-[17px] lg:text-[18px] leading-[1.5] text-muted-foreground max-w-[42ch]">{blogPageDescription(store)}</p>
            </div>
          </header>
          <SectionNav sections={sections} />

          <section id="selected" aria-label="Selected Writing" className={`scroll-mt-28 ${WRAP} pt-7 lg:pt-8 pb-16 lg:pb-20`}>
            <h2 className="sr-only">Selected Writing</h2>
            {lead && <LeadEssay post={lead} projects={projects} />}
            {selection.length > 0 && <div className="mt-10 lg:mt-12"><Selection posts={selection} projects={projects} /></div>}
          </section>

          {series && <SeriesFeature series={series} projects={projects} />}

          <Section id="latest" heading="Latest Writing" aside={
            <a href="#archive" className="group text-[16px] text-muted-foreground hover:text-foreground transition-colors duration-500">
              All {posts.length} in the archive
              <ArrowRight aria-hidden strokeWidth={1.5} className="inline ml-2 w-[1.1em] h-[1.1em] transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
            </a>
          }>
            <LatestEssays posts={posts.slice(0, LATEST)} />
          </Section>

          <Section id="themes" heading="Explore by Theme"><ThemeIndex posts={posts} /></Section>

          <section id="archive" aria-labelledby="archive-heading" className={`scroll-mt-20 ${WRAP} pt-16 lg:pt-24`}>
            <Archive posts={posts} />
          </section>

          <div className={`${WRAP} mt-14 lg:mt-16 pb-4`}>
            <p className="border-t border-border pt-6 text-[15px] leading-[1.65] text-muted-foreground"><span className="block max-w-[68ch]">
              These essays are written and published independently by Vibhav Kamat. They have not been peer reviewed. Sources are listed at the end of each one.
            </span></p>
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

function Section({ id, heading, aside, children }: { id: string; heading: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`scroll-mt-20 ${WRAP} pt-16 lg:pt-24`}>
      <div className="mb-7 lg:mb-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 id={`${id}-heading`} className="text-[34px] lg:text-[46px] font-medium leading-[1.05] tracking-[-0.035em]">{heading}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
