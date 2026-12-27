import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { DISCIPLINES, DOMAINS, disciplineUrl, domainUrl, type Discipline, type DisciplineId, type PortfolioProject } from "../../data/portfolio";
import { DisciplineFigure } from "./figures";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";

/**
 * The ten disciplines on one continuous thread, and below them every project
 * gathered by domain. Pointing at a discipline lights the projects it shaped.
 */
export function PracticeDimensions({ projects, allWork }: { projects: PortfolioProject[]; allWork: PortfolioProject[] }) {
  const [active, setActive] = useState<DisciplineId | null>(null);
  const primary = DISCIPLINES.filter((d) => d.group === "discipline");
  const special = DISCIPLINES.filter((d) => d.group === "specialisation");
  const lit = (p: PortfolioProject) => !!active && p.disciplines.includes(active);
  const name = DISCIPLINES.find((d) => d.id === active)?.name;

  return (
    // The site's own dark palette in both themes, as on the Work page.
    <section aria-labelledby="practice-heading" className="dark bg-background text-foreground py-20 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5 lg:items-end">
          <h2 id="practice-heading" className="lg:col-span-7 text-[38px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em]">
            <Text section="dimensions" field="heading" />
          </h2>
          <p className="lg:col-span-5 text-[19px] lg:text-[21px] leading-[1.45] text-muted-foreground lg:pb-2"><Text section="dimensions" field="lead" /></p>
        </Reveal>

        <ul className="mt-12 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4">
          {primary.map((d, i) => <Item key={d.id} order={i} discipline={d} projects={allWork} active={active} onActive={setActive} large />)}
        </ul>
        <ul className="sm:mt-6 lg:mt-14 grid sm:grid-cols-2 lg:grid-cols-3">
          {special.map((d, i) => <Item key={d.id} order={i % 3} discipline={d} projects={allWork} active={active} onActive={setActive} />)}
        </ul>

        <div className="mt-14 lg:mt-20 border-t border-foreground/20 pt-6">
          <p className="text-[16px] leading-[1.6] text-muted-foreground max-w-[60ch] min-h-[3.2em] sm:min-h-[1.6em]">
            {name ? <>{name} at work, across the domains.</> : "The same disciplines, across four domains and their projects."}
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {DOMAINS.map((domain) => {
              const own = projects.filter((p) => p.domain === domain.id);
              return (
                <li key={domain.id}>
                  <Link to={domainUrl(domain.id)} className={`block text-[15px] leading-[1.4] transition-colors duration-700 hover:text-foreground ${active && !own.some(lit) ? "text-foreground/60" : "text-foreground"}`}>
                    <span aria-hidden className="tabular-nums mr-2">{domain.number}</span>{domain.title}
                  </Link>
                  <ul className="mt-2 max-sm:flex max-sm:flex-wrap max-sm:gap-x-5">
                    {own.map((p) => (
                      <li key={p.id}>
                        <Link to={p.url} className={`inline-flex items-center gap-2 py-[5px] text-[15px] leading-[1.4] transition-colors duration-700 hover:text-foreground ${lit(p) ? "text-foreground" : "text-foreground/60"}`}>
                          {p.title}
                          <span aria-hidden className={`w-[5px] h-[5px] rounded-full bg-foreground transition-opacity duration-700 max-sm:hidden ${lit(p) ? "opacity-100" : "opacity-0"}`} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Item({ discipline: d, projects, active, onActive, large, order }: {
  discipline: Discipline;
  projects: PortfolioProject[];
  active: DisciplineId | null;
  onActive: (id: DisciplineId | null) => void;
  large?: boolean;
  order: number;
}) {
  const source = projects.find((p) => p.id === d.practice.project);
  const count = projects.filter((p) => p.disciplines.includes(d.id)).length;
  return (
    <li className="group relative max-sm:grid max-sm:grid-cols-[84px_1fr] max-sm:gap-x-5" onMouseEnter={() => onActive(d.id)} onMouseLeave={() => onActive(null)} onFocus={() => onActive(d.id)} onBlur={() => onActive(null)}>
      {/* The thread: it runs through the figure and on to the next one, across on
          wide screens and downwards on phones. */}
      <div aria-hidden className={`flex max-sm:flex-col items-center transition-colors duration-700 ${active === d.id ? "text-foreground" : active ? "text-foreground/45" : "text-foreground/80"}`}>
        <DisciplineFigure id={d.id} className={`shrink-0 max-sm:rotate-90 max-sm:w-[84px] transition-[scale] duration-700 ease-out group-hover:scale-[1.06] motion-reduce:scale-100 ${large ? "w-[132px] lg:w-[168px]" : "w-[104px] lg:w-[120px]"}`} />
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeInOut", delay: order * 0.25 }}
          className="flex-1 bg-current max-sm:w-[1.2px] sm:h-[1.2px]"
        />
      </div>
      <Reveal delay={order * 0.1} className={`sm:pr-8 max-sm:pt-5 max-sm:pb-9 ${large ? "sm:pt-3 sm:pb-12 lg:pb-8" : "sm:pt-2 sm:pb-12"}`}>
        <h3 className={large ? "text-[30px] lg:text-[34px] font-light leading-[1.1] tracking-[-0.03em]" : "text-[23px] lg:text-[25px] font-normal leading-[1.2] tracking-[-0.02em]"}>
          <Link to={disciplineUrl(d.id)} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-foreground">
            {d.name}
            <span className="sr-only">, {count} {count === 1 ? "project" : "projects"}</span>
          </Link>
        </h3>
        <p className="mt-3 text-[16px] leading-[1.55] text-foreground/80 max-w-[36ch]">{d.practice.text}</p>
        {source && <p className="mt-2 text-[14px] leading-[1.5] text-muted-foreground">From {source.title}</p>}
      </Reveal>
    </li>
  );
}
