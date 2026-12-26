import { useState } from "react";
import { Link } from "react-router";
import {
  DISCIPLINES, DISCIPLINE_GROUPS, DOMAINS, disciplineUrl,
  type Discipline, type DisciplineId, type PortfolioProject,
} from "../../data/portfolio";
import { Reveal } from "./Reveal";

/**
 * Every project as one mark, gathered by domain. Marks are filled where the
 * project demonstrates the discipline, so each discipline draws its own pattern
 * across the four domains.
 */
function Signature({ discipline, projects, tall }: { discipline: DisciplineId; projects: PortfolioProject[]; tall?: boolean }) {
  return (
    <span aria-hidden className={`flex ${tall ? "gap-4 lg:gap-6" : "gap-3"}`}>
      {DOMAINS.map((domain) => (
        <span key={domain.id} className="flex gap-[3px] lg:gap-1">
          {projects.filter((p) => p.domain === domain.id).map((p) => (
            <span
              key={p.id}
              title={p.title}
              className={`${tall ? "w-[3px] lg:w-1 h-7 lg:h-9" : "w-[3px] h-4"} transition-colors duration-700 ${
                p.disciplines.includes(discipline)
                  ? "bg-foreground/75 group-hover:bg-foreground group-focus-visible:bg-foreground"
                  : "bg-foreground/15"
              }`}
            />
          ))}
        </span>
      ))}
    </span>
  );
}

/** The domains' numbers, standing over their groups of marks. */
function SignatureKey({ projects }: { projects: PortfolioProject[] }) {
  return (
    <span aria-hidden className="flex gap-4 lg:gap-6 mr-[3.25rem] lg:mr-[3.75rem] text-[13px] leading-none text-muted-foreground tabular-nums">
      {DOMAINS.map((domain) => (
        <span key={domain.id} className="relative flex gap-[3px] lg:gap-1">
          {projects.filter((p) => p.domain === domain.id).map((p) => (
            <span key={p.id} className="w-[3px] lg:w-1 h-[13px]" />
          ))}
          <span className="absolute left-0 top-0">{domain.number}</span>
        </span>
      ))}
    </span>
  );
}

export function Dimensions({ projects, active }: { projects: PortfolioProject[]; active?: DisciplineId }) {
  const [hovered, setHovered] = useState<DisciplineId | null>(null);
  const shown = hovered ?? active ?? null;
  const count = (id: DisciplineId) => projects.filter((p) => p.disciplines.includes(id)).length;

  const link = (d: Discipline) => ({
    to: disciplineUrl(d.id),
    onMouseEnter: () => setHovered(d.id),
    onMouseLeave: () => setHovered(null),
    onFocus: () => setHovered(d.id),
    onBlur: () => setHovered(null),
    "aria-label": `${d.name}, ${count(d.id)} ${count(d.id) === 1 ? "project" : "projects"}`,
    "aria-current": active === d.id ? ("true" as const) : undefined,
  });
  const emphasis = (id: DisciplineId) => (shown && shown !== id ? "text-foreground/45" : "text-foreground");

  const primary = DISCIPLINES.filter((d) => d.group === "discipline");
  const special = DISCIPLINES.filter((d) => d.group === "specialisation");

  return (
    // The site's own dark palette, in both themes: no pictures here, only type.
    <section aria-labelledby="dimensions-heading" className="dark bg-background text-foreground py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal className="grid lg:grid-cols-12 gap-x-8 gap-y-6 lg:items-end">
          <h2 id="dimensions-heading" className="lg:col-span-7 text-[38px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em]">
            Dimensions of Practice
          </h2>
          <p className="lg:col-span-5 text-[19px] lg:text-[21px] leading-[1.45] text-muted-foreground lg:pb-2">
            Different disciplines. Interconnected ways of thinking.
          </p>
        </Reveal>

        <div className="mt-14 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-5">
          <GroupLabel {...DISCIPLINE_GROUPS.discipline} />
          <div className="lg:col-span-9">
            <div className="hidden md:flex justify-end pb-3">
              <SignatureKey projects={projects} />
            </div>
            <ul className="border-t border-foreground/15">
              {primary.map((d, i) => (
                <Reveal as="li" key={d.id} delay={i * 0.1} className="border-b border-foreground/15">
                  <Link {...link(d)} className="group flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 lg:py-5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
                    <span className={`text-[34px] md:text-[44px] lg:text-[56px] font-light leading-[1.1] tracking-[-0.035em] transition-colors duration-700 motion-reduce:transition-none ${emphasis(d.id)}`}>
                      {d.name}
                    </span>
                    <span className="flex items-center gap-6 lg:gap-8 max-md:w-full max-md:justify-between">
                      <Signature discipline={d.id} projects={projects} tall />
                      <span className="w-7 text-right text-[17px] tabular-nums text-muted-foreground group-hover:text-foreground transition-colors duration-500">{count(d.id)}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 lg:mt-16 grid lg:grid-cols-12 gap-x-8 gap-y-6">
          <GroupLabel {...DISCIPLINE_GROUPS.specialisation} />
          <ul className="lg:col-span-9 grid sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-9">
            {special.map((d, i) => (
              <Reveal as="li" key={d.id} delay={(i % 3) * 0.1}>
                <Link {...link(d)} className="group flex h-full flex-col justify-between gap-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-foreground">
                  <span className={`text-[23px] lg:text-[25px] font-normal leading-[1.2] tracking-[-0.02em] transition-colors duration-700 motion-reduce:transition-none ${emphasis(d.id)}`}>
                    {d.name}
                  </span>
                  <span className="flex items-center justify-between">
                    <Signature discipline={d.id} projects={projects} />
                    <span className="text-[15px] tabular-nums text-muted-foreground group-hover:text-foreground transition-colors duration-500">{count(d.id)}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="mt-14 lg:mt-16 lg:grid lg:grid-cols-12 gap-x-8" aria-hidden>
          <p className="lg:col-start-4 lg:col-span-9 min-h-[4.8em] lg:min-h-[3.2em] text-[15px] leading-[1.6] text-muted-foreground">
            {shown
              ? projects.filter((p) => p.disciplines.includes(shown)).map((p) => <span key={p.id} className="inline-block mr-5">{p.title}</span>)
              : "Each mark is one project, gathered under its domain. A bright mark shows where the discipline is at work."}
          </p>
        </div>
      </div>
    </section>
  );
}

function GroupLabel({ label, description }: { label: string; description: string }) {
  return (
    <div className="lg:col-span-3 lg:pr-6">
      <h3 className="text-[17px] font-medium">{label}</h3>
      <p className="mt-2 text-[15px] leading-[1.55] text-muted-foreground max-w-[44ch]">{description}</p>
    </div>
  );
}
