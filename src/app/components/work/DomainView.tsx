import { useState } from "react";
import { Link } from "react-router";
import { DISCIPLINES, DOMAINS, disciplineUrl, type DisciplineId, type Domain, type PortfolioProject } from "../../data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function DomainView({ projects }: { projects: PortfolioProject[] }) {
  return (
    <div className="space-y-28 lg:space-y-44">
      {DOMAINS.map((domain) => (
        <DomainCollection key={domain.id} domain={domain} projects={projects.filter((p) => p.domain === domain.id)} />
      ))}
    </div>
  );
}

function DomainCollection({ domain, projects }: { domain: Domain; projects: PortfolioProject[] }) {
  // Pointing at a project lights up its disciplines; pointing at a discipline
  // lets the projects that don't demonstrate it step back.
  const [project, setProject] = useState<string | null>(null);
  const [discipline, setDiscipline] = useState<DisciplineId | null>(null);
  const pointed = projects.find((p) => p.id === project);
  const atWork = new Set(projects.flatMap((p) => p.disciplines));

  return (
    <section id={`domain-${domain.id}`} aria-labelledby={`domain-${domain.id}-heading`} className="scroll-mt-40 lg:scroll-mt-44">
      <header className="grid md:grid-cols-12 gap-x-8 gap-y-6">
        <Reveal className="md:col-span-7">
          <p aria-hidden className="text-[17px] text-muted-foreground tabular-nums">{domain.number}</p>
          <h3
            id={`domain-${domain.id}-heading`}
            tabIndex={-1}
            className="mt-2 text-[34px] md:text-[40px] lg:text-[52px] font-medium leading-[1.05] tracking-[-0.035em] text-balance outline-none"
          >
            {domain.title}
          </h3>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5 md:pt-8 lg:pt-10">
          <p className="text-[17px] lg:text-[19px] leading-[1.55] max-w-[48ch]">{domain.introduction}</p>
          <ul aria-label="Disciplines at work in this domain" className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[14px] leading-[1.7]">
            {DISCIPLINES.filter((d) => atWork.has(d.id)).map((d) => {
              const lit = pointed ? pointed.disciplines.includes(d.id) : discipline ? discipline === d.id : false;
              return (
                <li key={d.id}>
                  <Link
                    to={disciplineUrl(d.id)}
                    onMouseEnter={() => setDiscipline(d.id)}
                    onMouseLeave={() => setDiscipline(null)}
                    onFocus={() => setDiscipline(d.id)}
                    onBlur={() => setDiscipline(null)}
                    className={`underline underline-offset-4 transition-colors duration-500 motion-reduce:transition-none ${
                      lit ? "text-foreground decoration-foreground" : "text-muted-foreground decoration-transparent"
                    }`}
                  >
                    {d.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </header>

      <div className="mt-12 lg:mt-16 grid gap-y-10 md:grid-cols-12 md:gap-x-6 lg:gap-x-8 md:gap-y-16 lg:gap-y-20">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            span={p.span}
            ratio={p.ratio}
            aside={p.aside}
            compact={!p.featured}
            dimmed={!!discipline && !p.disciplines.includes(discipline)}
            delay={(i % 3) * 0.1}
            onActive={setProject}
          />
        ))}
      </div>
    </section>
  );
}
