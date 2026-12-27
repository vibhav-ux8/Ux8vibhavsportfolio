import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { DISCIPLINES, DOMAINS, disciplineUrl, type Discipline, type PortfolioProject } from "../../data/portfolio";
import { ProjectCard } from "./ProjectCard";

export function DisciplineView({ projects, selected }: { projects: PortfolioProject[]; selected?: Discipline }) {
  return selected ? <OneDiscipline discipline={selected} projects={projects} /> : <EveryDiscipline projects={projects} />;
}

/** The whole index: each discipline with the projects that demonstrate it. */
function EveryDiscipline({ projects }: { projects: PortfolioProject[] }) {
  return (
    <dl className="border-t border-border">
      {DISCIPLINES.map((d) => {
        const own = projects.filter((p) => p.disciplines.includes(d.id));
        return (
          <div key={d.id} className="grid md:grid-cols-12 gap-x-8 gap-y-3 py-7 lg:py-9 border-b border-border">
            <dt className="md:col-span-5">
              <Link to={disciplineUrl(d.id)} className="text-[26px] lg:text-[32px] font-medium leading-[1.15] tracking-[-0.025em] underline decoration-transparent hover:decoration-foreground underline-offset-[6px] transition-colors duration-500">
                {d.name}
              </Link>
              <span className="ml-3 text-[15px] text-muted-foreground tabular-nums">{own.length}</span>
            </dt>
            <dd className="md:col-span-7 flex flex-wrap gap-x-6 gap-y-1 text-[17px] leading-[1.6] lg:pt-1">
              {own.map((p) => (
                <Link key={p.id} to={p.url} className="underline decoration-foreground/20 hover:decoration-foreground underline-offset-4 transition-colors duration-500">
                  {p.title}
                </Link>
              ))}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** One discipline, followed across the four domains. */
function OneDiscipline({ discipline, projects }: { discipline: Discipline; projects: PortfolioProject[] }) {
  const own = projects.filter((p) => p.disciplines.includes(discipline.id));
  const domains = DOMAINS.map((domain) => ({ domain, items: own.filter((p) => p.domain === domain.id) }));
  const present = domains.filter((d) => d.items.length);
  const absent = domains.filter((d) => !d.items.length);
  const unplaced = own.filter((p) => !p.domain);

  // On small screens the list scrolls sideways; start it at the chosen one.
  const rail = useRef<HTMLElement>(null);
  useEffect(() => {
    const current = rail.current?.querySelector<HTMLElement>("[aria-current]");
    if (rail.current && current) rail.current.scrollLeft = current.offsetLeft - 24;
  }, [discipline.id]);

  return (
    <div className="lg:grid lg:grid-cols-12 gap-x-8">
      <nav ref={rail} aria-label="Disciplines" className="relative lg:col-span-3 max-lg:-mx-6 max-lg:px-6 max-lg:overflow-x-auto max-lg:mb-12">
        <ul className="lg:sticky lg:top-44 flex lg:flex-col gap-x-6 lg:gap-y-1.5">
          {DISCIPLINES.map((d) => (
            <li key={d.id}>
              <Link
                to={disciplineUrl(d.id)}
                aria-current={d.id === discipline.id ? "true" : undefined}
                className={`inline-block py-1 max-lg:whitespace-nowrap text-[15px] transition-colors duration-500 ${
                  d.id === discipline.id ? "text-foreground font-medium underline underline-offset-[6px] decoration-2" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="lg:col-span-9">
        <h3 id="discipline-heading" tabIndex={-1} className="text-[38px] md:text-[52px] lg:text-[64px] font-light leading-[1.05] tracking-[-0.035em] outline-none">
          {discipline.name}
        </h3>
        <p className="mt-4 text-[17px] text-muted-foreground">
          {own.length} {own.length === 1 ? "project" : "projects"} across {present.length} {present.length === 1 ? "domain" : "domains"}
        </p>

        <div className="mt-12 space-y-16 lg:space-y-20">
          {present.map(({ domain, items }) => (
            <section key={domain.id} aria-labelledby={`across-${domain.id}`}>
              <h4 id={`across-${domain.id}`} className="flex gap-4 border-t border-foreground pt-3 text-[17px] font-medium leading-[1.4]">
                <span aria-hidden className="text-muted-foreground tabular-nums font-normal">{domain.number}</span>
                {domain.title}
              </h4>
              <Cards items={items} />
            </section>
          ))}
          {unplaced.length > 0 && <Cards items={unplaced} />}
          {absent.length > 0 && (
            <ul className="text-[15px] text-muted-foreground">
              {absent.map(({ domain }) => (
                <li key={domain.id} className="flex gap-4 border-t border-border py-3">
                  <span aria-hidden className="tabular-nums">{domain.number}</span>
                  <span>{domain.title}: no project shown under this discipline</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

function Cards({ items }: { items: PortfolioProject[] }) {
  // One or two projects get larger pictures than three or more.
  const span = items.length <= 2 ? 6 : 4;
  return (
    <div className="mt-6 grid gap-y-10 md:grid-cols-12 md:gap-x-6 md:gap-y-12">
      {items.map((p, i) => (
        <ProjectCard key={p.id} project={p} span={span} ratio="4 / 3" compact delay={(i % 3) * 0.1} />
      ))}
    </div>
  );
}
