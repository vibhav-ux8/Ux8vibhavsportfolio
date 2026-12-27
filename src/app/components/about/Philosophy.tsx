import { Link } from "react-router";
import { PROPOSITIONS } from "../../data/aboutContent";
import type { BlogPost } from "../../data/blog";
import type { PortfolioProject } from "../../data/portfolio";
import { TEXT_LINK } from "../links";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";
import { Heading } from "./Heading";
import { PropositionFigure } from "./PropositionFigure";

export function Philosophy({ projects, essays }: { projects: PortfolioProject[]; essays: BlogPost[] }) {
  return (
    <section aria-labelledby="philosophy-heading" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Heading id="philosophy-heading" lead={<Text section="philosophy" field="lead" />}><Text section="philosophy" field="heading" /></Heading>
        {/* Two columns, the second set lower, so the statements read as a conversation and not a grid. */}
        <ol className="mt-14 lg:mt-20 grid lg:grid-cols-2 gap-x-8 lg:gap-x-24 gap-y-14 lg:gap-y-20 lg:pb-24">
          {PROPOSITIONS.map(({ field, essay, project }, i) => {
            const post = essays.find((p) => p.slug === essay);
            const work = projects.find((p) => p.id === project);
            return (
              <li key={field} className={i % 2 ? "lg:translate-y-24" : ""}>
                <Reveal>
                  <PropositionFigure field={field} className="w-20 lg:w-24 mb-6 lg:mb-7" />
                  <h3 className="text-[30px] lg:text-[42px] font-light leading-[1.1] tracking-[-0.035em] text-balance"><Text section="philosophy" field={`${field}Title`} /></h3>
                  <p className="mt-4 text-[17px] lg:text-[18px] leading-[1.62] text-foreground/80 max-w-[54ch]"><Text section="philosophy" field={field} /></p>
                  <p className="mt-4 text-[15px] leading-[1.9] text-muted-foreground">
                    From{" "}
                    {post && <Link to={`/blog/${post.slug}`} className={`text-foreground ${TEXT_LINK}`}>{post.title}</Link>}
                    {post && work && " and "}
                    {work && <Link to={work.url} className={`text-foreground ${TEXT_LINK}`}>{work.title}</Link>}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
