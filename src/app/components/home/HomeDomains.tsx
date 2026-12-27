import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { DOMAINS, domainUrl, type DomainId, type PortfolioProject } from "../../data/portfolio";
import { EvidenceMatrix, MeetingFields } from "../work/DomainIndex";
import { DOMAIN_PLATE_GREY, WorkImage } from "../work/ProjectImage";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";

const SIZES = "(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw";

// Two details from each domain's own projects. The proportions change from one
// domain to the next while the outer height stays the same.
const PLATES: Record<DomainId, { rows: string; details: [ReactNode, ReactNode]; caption: string }> = {
  technology: {
    rows: "grid-rows-[62fr_38fr]",
    details: [<MeetingFields />, <EvidenceMatrix />],
    caption: "Diagram from Kavach. Evidence symbols from Predict.",
  },
  society: {
    rows: "grid-rows-[38fr_62fr]",
    details: [<WorkImage name="plate-laterite" sizes={SIZES} />, <WorkImage name="plate-elements" sizes={SIZES} position="50% 45%" />],
    caption: "Kuteeram: laterite (concept image) and the five-element plan.",
  },
  culture: {
    rows: "grid-rows-[56fr_44fr]",
    details: [<WorkImage name="plate-joint" sizes={SIZES} />, <WorkImage name="bharat-fabric-atlas" sizes={SIZES} position="60% 60%" />],
    caption: "Joint of The Vyāsa Table. Lambani embroidery (concept image), Bharat Fabric Atlas.",
  },
  philosophy: {
    rows: "grid-rows-[46fr_54fr]",
    details: [<WorkImage name="dharmic-design-pocketbook" sizes={SIZES} position="0% 50%" />, <WorkImage name="plate-traditions" sizes={SIZES} />],
    caption: "Figures from the Pocketbook. Four traditions, Dharmic Futures.",
  },
};

export function HomeDomains({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="home-domains-heading" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5">
          <h2 id="home-domains-heading" className="lg:col-span-6 text-[38px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em] text-balance">
            <Text section="domains" field="heading" />
          </h2>
          <p className="lg:col-start-8 lg:col-span-5 text-[18px] lg:text-[20px] leading-[1.55] text-foreground/80 max-w-[50ch] lg:pt-2"><Text section="domains" field="lead" /></p>
        </Reveal>

        <ul className="mt-14 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-14">
          {DOMAINS.map((domain, i) => {
            const plate = PLATES[domain.id];
            const count = projects.filter((p) => p.domain === domain.id).length;
            return (
              <Reveal as="li" delay={i * 0.1} key={domain.id} className="group relative flex flex-col">
                <div aria-hidden className={`overflow-hidden rounded-lg transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:transform-none grid gap-1 aspect-[4/3] sm:aspect-[3/5] max-sm:grid-rows-none max-sm:grid-cols-2 ${plate.rows}`}>
                  {plate.details.map((detail, n) => (
                    <div key={n} className={`relative overflow-hidden min-w-0 min-h-0 ${DOMAIN_PLATE_GREY}`}>
                      <div className="absolute inset-0 transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:transform-none">{detail}</div>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[13px] leading-[1.5] text-muted-foreground sm:min-h-[3em]">{plate.caption}</p>
                <span aria-hidden className="mt-6 text-[16px] tabular-nums text-muted-foreground">{domain.number}</span>
                <h3 className="mt-1 text-[25px] leading-[1.15] font-medium tracking-[-0.025em] lg:min-h-[2.3em]">
                  <Link to={domainUrl(domain.id)} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-foreground">
                    {domain.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-foreground/80">{domain.statement}</p>
                <p className="mt-auto pt-5 flex items-center gap-2 text-[16px] font-medium">
                  <span className="underline decoration-1 decoration-foreground/30 underline-offset-[6px] transition-colors duration-500 group-hover:decoration-foreground">{count} projects</span>
                  <ArrowRight aria-hidden size={16} strokeWidth={1.75} className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
