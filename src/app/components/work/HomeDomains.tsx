import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { DOMAINS, domainUrl } from "../../data/portfolio";
import { DEFAULT_WORK_TITLE } from "../../data/pageDefaults";
import { AccentLine, Reveal } from "./Reveal";
import { usePortfolio } from "./usePortfolio";

/** The homepage's way into the work by domain. */
export function HomeDomains() {
  const projects = usePortfolio();
  return (
    <section aria-labelledby="home-domains-heading" className="relative py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-x-8 gap-y-8">
        <Reveal className="lg:col-span-4">
          <AccentLine className="mb-8" />
          <h2 id="home-domains-heading" className="text-3xl md:text-4xl font-medium leading-[1.1] tracking-[-0.03em] text-balance">
            {DEFAULT_WORK_TITLE}
          </h2>
        </Reveal>
        <ul className="lg:col-span-8 border-t border-border">
          {DOMAINS.map((d, i) => (
            <Reveal as="li" key={d.id} delay={i * 0.1} className="border-b border-border">
              <Link to={domainUrl(d.id)} className="group grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[3.5rem_1fr_auto] items-baseline gap-x-2 py-5 lg:py-6">
                <span aria-hidden className="text-[15px] text-muted-foreground tabular-nums">{d.number}</span>
                <span>
                  <span className="block text-[20px] md:text-2xl font-medium leading-[1.25] tracking-[-0.02em]">{d.title}</span>
                  <span className="block mt-1 text-muted-foreground leading-[1.5]">{d.statement}</span>
                </span>
                <span className="flex items-center gap-3 text-[15px] text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                  <span className="max-md:sr-only">{projects.filter((p) => p.domain === d.id).length} projects</span>
                  <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
