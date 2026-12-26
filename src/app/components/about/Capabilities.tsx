import { Link } from "react-router";
import { CAPABILITIES } from "../../data/aboutContent";
import { disciplineById, disciplineUrl, type PortfolioProject } from "../../data/portfolio";
import { TEXT_LINK } from "../links";
import { DisciplineFigure } from "../home/figures";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";
import { Heading } from "./Heading";

const EXAMPLES = 2;

export function Capabilities({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="dimensions-heading" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Heading id="dimensions-heading" lead={<Text section="dimensions" field="lead" />}><Text section="dimensions" field="heading" /></Heading>
        <div className="mt-14 lg:mt-20 grid lg:grid-cols-3 gap-x-8 gap-y-16">
          {CAPABILITIES.map(({ field, disciplines }, g) => (
            <section key={field} aria-labelledby={`capability-${field}`} className="border-t border-foreground pt-4">
              <Reveal delay={g * 0.1}>
                <h3 id={`capability-${field}`} className="text-[19px] font-medium leading-[1.35] tracking-[-0.012em]"><Text section="dimensions" field={field} /></h3>
                <p className="mt-1 text-[16px] leading-[1.55] text-muted-foreground max-w-[36ch] lg:min-h-[4.65em]"><Text section="dimensions" field={`${field}Text`} /></p>
                <ul className="mt-6">
                  {disciplines.map((id) => {
                    const own = projects.filter((p) => p.disciplines.includes(id));
                    // The project the discipline is explained by comes first.
                    const lead = disciplineById(id)!.practice.project;
                    const shown = [...own].sort((a, b) => Number(b.id === lead) - Number(a.id === lead)).slice(0, EXAMPLES);
                    return (
                      <li key={id} className="grid grid-cols-[52px_1fr] gap-x-4 border-t border-border py-4">
                        <DisciplineFigure id={id} className="w-full mt-0.5 text-foreground/80" />
                        <div>
                          <h4 className="text-[21px] lg:text-[23px] font-normal leading-[1.25] tracking-[-0.02em]">
                            <Link to={disciplineUrl(id)} className={TEXT_LINK}>{disciplineById(id)!.name}</Link>
                          </h4>
                          <p className="mt-1.5 text-[15px] leading-[1.6] text-muted-foreground">
                            {shown.map((p, n) => (
                              <span key={p.id}>{n > 0 && ", "}<Link to={p.url} className="hover:text-foreground transition-colors duration-500">{p.title}</Link></span>
                            ))}
                            {own.length > shown.length && `, and ${own.length - shown.length} more`}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
