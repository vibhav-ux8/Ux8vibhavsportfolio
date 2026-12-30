import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { essayEntry, type EssaySeries } from "../../data/journal";
import type { PortfolioProject } from "../../data/portfolio";
import { COVER_LINK } from "../links";
import { Cover } from "./Cover";
import { minutes, RelatedWork } from "./essay";
import { Settle } from "./Settle";

const WORDS = ["no", "one", "two", "three", "four", "five", "six"];

/** One inquiry in several parts, set on a single line in reading order. */
export function SeriesFeature({ series, projects }: { series: EssaySeries; projects: PortfolioProject[] }) {
  const { parts } = series;
  return (
    // The site's own dark palette in both themes, as on the Home and Work pages.
    <section id="series" aria-labelledby="series-heading" className="dark scroll-mt-20 bg-background text-foreground border-y border-border py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Settle as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5">
          <div className="lg:col-span-7">
            <h2 id="series-heading" className="text-[38px] md:text-[52px] lg:text-[60px] font-medium leading-[1] tracking-[-0.042em] text-balance">{series.title}</h2>
          </div>
          <div className="lg:col-start-8 lg:col-span-5 lg:pt-2">
            <p className="text-[18px] leading-[1.55] text-foreground/80 max-w-[48ch]">{series.introduction}</p>
            <div className="mt-4"><RelatedWork post={parts[0]} projects={projects} /></div>
          </div>
        </Settle>

        <ol aria-label={`${series.title}, an essay in ${WORDS[parts.length] ?? parts.length} parts`} className="relative mt-9 lg:mt-12 grid md:grid-flow-col md:auto-cols-fr gap-x-1 gap-y-10">
          {parts.map((post, i) => {
            const entry = essayEntry(post).series!;
            return (
              <Settle as="li" key={post.slug} delay={i * 0.15} className="group relative">
                <div className={`overflow-hidden bg-muted aspect-[2/1] max-md:rounded-lg ${i === 0 ? "md:rounded-l-lg" : ""} ${i === parts.length - 1 ? "md:rounded-r-lg" : ""}`}>
                  <Cover src={post.image} sizes="(min-width: 768px) 700px, 115vw" />
                </div>
                <div aria-hidden className="mt-6 flex items-center max-md:hidden">
                  <span className="w-[9px] h-[9px] rounded-full bg-foreground" />
                  <span className={`h-px flex-1 ${i === parts.length - 1 ? "" : "bg-foreground/60"}`} />
                </div>
                <div className="mt-5 md:pr-10">
                  <p className="text-[16px] text-muted-foreground">Part {entry.part}{post.readTime && `, ${minutes(post)}`}</p>
                  <h3 className="mt-1.5 text-[25px] lg:text-[31px] font-medium leading-[1.12] tracking-[-0.03em] text-balance">
                    <Link to={`/blog/${post.slug}`} className={COVER_LINK}>
                      {entry.subtitle}
                      <ArrowRight aria-hidden strokeWidth={1.5} className="inline ml-2 w-[0.75em] h-[0.75em] transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
                    </Link>
                  </h3>
                  <p className="mt-3 text-[17px] leading-[1.58] text-foreground/75 max-w-[52ch]">{post.excerpt}</p>
                </div>
              </Settle>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
