import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BlogPost } from "../../data/blog";
import { essayEntry, type EssaySeries } from "../../data/journal";
import { COVER_LINK, TEXT_LINK } from "../links";
import { PICTURE_HOVER } from "../work/ProjectImage";

/** Every part of the series, with the one being read marked. */
export function SeriesParts({ series, post }: { series: EssaySeries; post: BlogPost }) {
  return (
    <nav aria-label={`Parts of ${series.title}`}>
      <ol className="border-b border-border">
        {series.parts.map((p) => {
          const { part, subtitle } = essayEntry(p).series!;
          const here = p.slug === post.slug;
          return (
            <li key={p.slug} className="grid grid-cols-[4rem_1fr] border-t border-border py-3 text-[17px] leading-[1.45]">
              <span className="text-muted-foreground">Part {part}</span>
              {here ? <span aria-current="page" className="font-medium">{subtitle}</span> : <Link to={`/blog/${p.slug}`} className={TEXT_LINK}>{subtitle}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** At the end of a part: on to the next, or back to the one before. */
export function SeriesTurn({ series, post }: { series: EssaySeries; post: BlogPost }) {
  const at = series.parts.findIndex((p) => p.slug === post.slug);
  const next = series.parts[at + 1];
  const previous = series.parts[at - 1];
  const target = next ?? previous;
  if (!target) return null;
  const { part, subtitle } = essayEntry(target).series!;
  return (
    <section aria-label={next ? "Next in this series" : "Earlier in this series"} className="dark bg-background text-foreground">
      <div className="group relative max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-24 grid lg:grid-cols-12 gap-x-8 gap-y-8 lg:items-center">
        <div className="lg:col-span-6 aspect-[16/9] overflow-hidden rounded-lg bg-muted">
          <img src={target.image} alt="" loading="lazy" decoding="async" className={`w-full h-full object-cover ${PICTURE_HOVER}`} />
        </div>
        <div className="lg:col-start-7 lg:col-span-6 lg:pl-8">
          <p className="text-[17px] text-muted-foreground">{next ? `Continue with part ${part}` : `Return to part ${part}`}</p>
          <h2 className="mt-3 text-[30px] lg:text-[44px] font-medium leading-[1.08] tracking-[-0.035em] text-balance">
            <Link to={`/blog/${target.slug}`} className={COVER_LINK}>{subtitle}</Link>
          </h2>
          {next ? <ArrowRight aria-hidden size={30} strokeWidth={1.3} className="mt-6 transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none" /> : <ArrowLeft aria-hidden size={30} strokeWidth={1.3} className="mt-6 transition-transform duration-500 group-hover:-translate-x-1.5 motion-reduce:transition-none" />}
        </div>
      </div>
    </section>
  );
}
