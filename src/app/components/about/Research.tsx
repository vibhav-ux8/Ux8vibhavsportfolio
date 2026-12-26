import { Link } from "react-router";
import { RESEARCH_STAGES } from "../../data/aboutContent";
import type { PortfolioProject } from "../../data/portfolio";
import { TEXT_LINK } from "../links";
import { PICTURE_HOVER, WorkImage } from "../work/ProjectImage";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";

export function Research({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="research-heading" className="dark bg-background text-foreground py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-x-8 gap-y-12">
          <Reveal className="lg:col-span-6">
            <h2 id="research-heading" className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em] text-balance"><Text section="research" field="heading" /></h2>
            <p className="mt-8 text-[20px] lg:text-[24px] leading-[1.45] tracking-[-0.012em] max-w-[40ch]"><Text section="research" field="lead" /></p>
            <div className="mt-8 space-y-5 text-[17px] lg:text-[18px] leading-[1.62] text-foreground/80 max-w-[56ch]">
              <p><Text section="research" field="p1" /></p>
              <p><Text section="research" field="p2" /></p>
              <p><Text section="research" field="p3" /></p>
            </div>
          </Reveal>

          {/* A concept, the ground it is tried on, and the book it becomes. */}
          <Reveal delay={0.1} className="lg:col-start-8 lg:col-span-5">
            <figure>
              <div className="grid grid-cols-5 gap-1 overflow-hidden rounded-lg">
                <Plate name="plate-traditions" alt="Four traditions of Indian philosophy arranged around a centre, from Dharmic Futures" className="col-span-5 aspect-[960/990]" />
                <Plate name="plate-laterite" alt="Close view of red laterite stone, concept image" className="col-span-2 aspect-[2/3]" />
                <Plate name="dharmic-design-pocketbook" alt="Line figures from the Dharmic Design Pocketbook, laid out in rows" className="col-span-3 min-h-0" position="0% 50%" />
              </div>
              <figcaption className="mt-2 text-[14px] leading-[1.5] text-muted-foreground">Four traditions, Dharmic Futures. Laterite, Kuteeram (concept image). Figures from the Pocketbook.</figcaption>
            </figure>
          </Reveal>
        </div>

        <dl className="mt-16 lg:mt-24 border-b border-foreground/25">
          {RESEARCH_STAGES.map(({ stage, projects: ids, text }) => (
            <div key={stage} className="grid lg:grid-cols-12 gap-x-8 gap-y-2 border-t border-foreground/25 py-6">
              <dt className="lg:col-span-3 text-[17px] leading-[1.6] text-muted-foreground">{stage}</dt>
              <dd className="lg:col-span-5 flex flex-col items-start gap-1 text-[21px] lg:text-[23px] leading-[1.4] tracking-[-0.018em]">
                {ids.flatMap((id) => projects.find((p) => p.id === id) ?? []).map((p) => <Link key={p.id} to={p.url} className={TEXT_LINK}>{p.title}</Link>)}
              </dd>
              <dd className="lg:col-span-4 text-[16px] leading-[1.6] text-foreground/75">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Plate({ name, alt, className, position }: { name: string; alt: string; className: string; position?: string }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <div className="absolute inset-0"><WorkImage name={name} alt={alt} sizes="(min-width: 1024px) 40vw, 100vw" className={PICTURE_HOVER} position={position} /></div>
    </div>
  );
}
