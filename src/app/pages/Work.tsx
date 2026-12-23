import { lazy, Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Dimensions } from "../components/work/Dimensions";
import { DomainIndex } from "../components/work/DomainIndex";
import { DomainView } from "../components/work/DomainView";
import { DisciplineView } from "../components/work/DisciplineView";
import { AllWorkView } from "../components/work/AllWorkView";
import { AccentLine, Reveal } from "../components/work/Reveal";
import { ViewSelector, type View } from "../components/work/ViewSelector";
import { usePortfolio } from "../components/work/usePortfolio";
import { useAdminView } from "../contexts/AdminViewContext";
import { useCMS } from "../contexts/CMSContext";
import { disciplineById, domainById } from "../data/portfolio";
import { workPageDescription, workPageTitle } from "../data/pageDefaults";

// Ordering, archiving and editing tools, loaded only for a signed-in admin.
const WorkAdmin = lazy(() => import("./WorkAdmin"));

export default function Work() {
  const { isAdminView } = useAdminView();
  return isAdminView ? (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <WorkAdmin />
    </Suspense>
  ) : (
    <Portfolio />
  );
}

// The address says what is shown, so every view can be linked to:
//   /work?domain=culture   /work?discipline=design-systems   /work?view=all
function Portfolio() {
  const { store } = useCMS();
  const projects = usePortfolio();
  const reduceMotion = useReducedMotion();
  const [params] = useSearchParams();

  const discipline = disciplineById(params.get("discipline"));
  const domain = domainById(params.get("domain"));
  const requested = params.get("view");
  const view: View = discipline || requested === "discipline" ? "discipline" : requested === "all" ? "all" : "domain";

  // Bring the chosen collection into view, and move keyboard focus with it when
  // the visitor picked it on this page.
  const search = params.toString();
  const firstRender = useRef(true);
  useEffect(() => {
    const arriving = firstRender.current;
    firstRender.current = false;
    if (!discipline && !domain && !requested) return;
    // Wait for the previous view to fade out, so the target is on the page.
    const timer = setTimeout(() => {
      const section = domain ? `domain-${domain.id}` : "collection";
      const heading = domain ? `domain-${domain.id}-heading` : discipline ? "discipline-heading" : null;
      document.getElementById(section)?.scrollIntoView({ behavior: arriving || reduceMotion ? "instant" : "smooth" });
      if (!arriving && heading) document.getElementById(heading)?.focus({ preventScroll: true });
    }, arriving || reduceMotion ? 0 : 320);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div data-work-page className="min-h-screen bg-background">
      <Navigation />
      <main>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-36 lg:pt-44">
          <header className="grid lg:grid-cols-12 gap-x-8 gap-y-8 lg:items-end">
            <Reveal className="lg:col-span-7">
              <AccentLine width={80} className="mb-8" />
              <h1 className="text-[46px] md:text-[64px] lg:text-[80px] font-medium leading-[0.98] tracking-[-0.04em] text-balance">
                {workPageTitle(store)}
              </h1>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:pb-2">
              <p className="text-[18px] lg:text-[20px] leading-[1.55] text-muted-foreground max-w-[52ch]">
                {workPageDescription(store)}
              </p>
            </Reveal>
          </header>

          <section aria-labelledby="domains-heading" className="mt-16 lg:mt-24 pb-24 lg:pb-36">
            <h2 id="domains-heading" className="sr-only">Four domains of inquiry</h2>
            <DomainIndex projects={projects} />
          </section>
        </div>

        <Dimensions projects={projects} active={discipline?.id} />

        {/* The space above the selector is where the fixed header rests when a view is
            opened, so the header never sits over the dark section. */}
        <section id="collection" aria-labelledby="collection-heading" className="pt-20">
          <h2 id="collection-heading" className="sr-only">The work</h2>
          <ViewSelector view={view} total={projects.length} />
          <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 lg:pt-24 pb-28 lg:pb-40 min-h-screen">
            <AnimatePresence mode="wait">
              <motion.div
                key={view + (discipline?.id ?? "")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeInOut" }}
              >
                {view === "domain" && <DomainView projects={projects} />}
                {view === "discipline" && <DisciplineView projects={projects} selected={discipline} />}
                {view === "all" && <AllWorkView projects={projects} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
