import { lazy, Suspense, useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router";
import { MotionConfig, useReducedMotion } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { EssayIndex } from "../components/journal/EssayIndex";
import { LeadEssay, Selection } from "../components/journal/FeaturedEssays";
import { SeriesFeature } from "../components/journal/SeriesFeature";
import { usePageTitle } from "../components/usePageTitle";
import { AccentLine, Reveal } from "../components/work/Reveal";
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
  const selection = featured.selection.flatMap((slug) => bySlug(slug) ?? []).filter((p) => p !== lead);
  const series = seriesById(featured.series, posts);

  // An address that names a theme, year or order opens at the index. Choosing
  // another one there brings the top of the list back into view.
  const [params] = useSearchParams();
  const search = params.toString();
  const first = useRef(true);
  useEffect(() => {
    const arriving = first.current;
    first.current = false;
    if (arriving && !search) return;
    const index = document.getElementById("index");
    // Navigation scrolls a new page to its top; let that happen first.
    const timer = setTimeout(() => index?.scrollIntoView({ behavior: arriving || reduceMotion ? "instant" : "smooth" }), 0);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <MotionConfig reducedMotion="user">
      <div data-sticky-page className="min-h-screen bg-background">
        <Navigation />
        <main>
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 lg:pt-44 pb-24 lg:pb-36">
            <header className="grid lg:grid-cols-12 gap-x-8 gap-y-6 lg:items-end">
              <Reveal className="lg:col-span-7">
                <AccentLine width={80} className="mb-8" />
                <h1 className="text-[46px] md:text-[64px] lg:text-[80px] font-medium leading-[0.98] tracking-[-0.04em] text-balance">{title}</h1>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-start-8 lg:col-span-5 lg:pb-2">
                <p className="text-[18px] lg:text-[20px] leading-[1.55] text-muted-foreground max-w-[46ch]">{blogPageDescription(store)}</p>
              </Reveal>
            </header>
            {lead && <div className="mt-14 lg:mt-20"><LeadEssay post={lead} projects={projects} /></div>}
            {selection.length > 0 && <div className="mt-20 lg:mt-32"><Selection posts={selection} projects={projects} /></div>}
          </div>
          {series && <SeriesFeature series={series} projects={projects} />}
          <EssayIndex posts={posts} />
          <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-16 lg:grid lg:grid-cols-12 gap-x-8">
            <p className="lg:col-start-5 lg:col-span-8 text-[15px] leading-[1.65] text-muted-foreground max-w-[68ch]">
              These essays are written and published independently by Vibhav Kamat. They have not been peer reviewed. Sources are listed at the end of each one.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
