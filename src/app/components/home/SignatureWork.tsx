import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { domainById, type PortfolioProject } from "../../data/portfolio";
import { PICTURE_HOVER, WorkImage } from "../work/ProjectImage";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";
import { PotterPlate } from "./PotterPlate";

interface Plate {
  id: string;
  /** Grid placement from tablet width up. */
  place: string;
  ratio: string;
  sizes: string;
  /** Keeps its shape on phones, where cropping would lose content. */
  whole?: boolean;
  /** Sets the text beside the picture. */
  beside?: boolean;
  /** Sets the title and the text in two columns under a wide picture. */
  below?: boolean;
  /** A different picture from the one the Work page uses. */
  image?: string;
  alt?: string;
  caption?: string;
  position?: string;
  large?: boolean;
  /** Draws the Dharmic Futures animation in place of a picture. */
  live?: boolean;
}

// The composition of the section. What each project says comes from
// data/portfolio.ts and the CMS.
const PLATES: Plate[] = [
  { id: "predict", place: "md:col-span-12", ratio: "16 / 9.4", sizes: "(min-width: 768px) 66vw, 100vw", beside: true, large: true, whole: true,
    caption: "The building blocks of an investigation: kinds of evidence, in five levels of risk" },
  { id: "aranya", place: "md:col-span-5", ratio: "4 / 5", sizes: "(min-width: 768px) 42vw, 100vw", position: "46% 50%",
    caption: "Cover illustration" },
  { id: "parv-darshini", place: "md:col-span-7 md:mt-28 lg:mt-44", ratio: "3 / 2", sizes: "(min-width: 768px) 58vw, 100vw", large: true, whole: true,
    caption: "The month of Chaitra" },
  { id: "dharmic-futures", place: "md:col-span-12", ratio: "2 / 1", sizes: "100vw", large: true, below: true, live: true,
    caption: "Interactive study, drawn in code" },
  { id: "kuteeram", place: "md:col-span-7", ratio: "6 / 5", sizes: "(min-width: 768px) 58vw, 100vw", large: true, whole: true,
    image: "kuteeram-tower", alt: "Dimensioned elevation of a water tower: a steel frame on a laterite base, with a sky deck above the tank",
    caption: "Water tower and sky deck, concept elevation" },
  { id: "svadharma-school-of-design", place: "md:col-span-5 md:mt-28 lg:mt-40", ratio: "1 / 1", sizes: "(min-width: 768px) 42vw, 100vw",
    image: "svadharma-architecture", alt: "Concentric diagram: four Sanskrit-named foundations at the centre, with rings of tracks, clusters and disciplines around them",
    caption: "Proposed academic structure" },
];

export function SignatureWork({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="signature-heading" className="pb-24 lg:pb-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5 lg:items-end border-t border-foreground pt-6 lg:pt-8">
          <h2 id="signature-heading" className="lg:col-span-7 text-[34px] md:text-[48px] lg:text-[56px] font-medium leading-[1.05] tracking-[-0.035em]">
            <Text section="work" field="heading" />
          </h2>
          <p className="lg:col-span-5 text-[18px] lg:text-[20px] leading-[1.5] text-muted-foreground max-w-[44ch] lg:pb-1"><Text section="work" field="lead" /></p>
        </Reveal>

        <div className="mt-12 lg:mt-16 grid md:grid-cols-12 gap-x-8 gap-y-16 lg:gap-y-24 items-start">
          {PLATES.map((plate) => {
            const project = projects.find((p) => p.id === plate.id);
            return project && <SignatureProject key={plate.id} project={project} plate={plate} />;
          })}
        </div>

        <p className="mt-16 lg:mt-24">
          <Link to="/work?view=all" className="group inline-flex items-center gap-3 min-h-11 text-[22px] lg:text-[28px] font-medium tracking-[-0.02em] underline decoration-1 decoration-foreground/30 underline-offset-[8px] hover:decoration-foreground transition-colors duration-500">
            All {projects.length} projects
            <ArrowRight aria-hidden size={24} strokeWidth={1.5} className="shrink-0 transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </p>
      </div>
    </section>
  );
}

function SignatureProject({ project, plate }: { project: PortfolioProject; plate: Plate }) {
  const image = plate.image ?? project.image;
  return (
    <Reveal as="article" className={`group relative ${plate.place} ${plate.beside ? "md:grid md:grid-cols-12 md:gap-x-8 md:items-end" : ""}`}>
      <figure className={plate.beside ? "md:col-span-8" : ""}>
        <div style={{ "--ratio": plate.ratio, "--small": plate.whole ? plate.ratio : undefined } as CSSProperties} className="isolate overflow-hidden rounded-lg bg-muted [aspect-ratio:var(--small,4/3)] md:[aspect-ratio:var(--ratio)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-1.5 motion-reduce:transition-none">
          {plate.live ? (
            <PotterPlate alt={plate.alt ?? project.alt} sizes={plate.sizes} className={PICTURE_HOVER} />
          ) : image && (
            <WorkImage name={image} alt={plate.alt ?? project.alt} sizes={plate.sizes} position={plate.position ?? project.focus}
              className={PICTURE_HOVER} />
          )}
        </div>
        {plate.caption && <figcaption className="mt-2 text-[13px] leading-[1.5] text-muted-foreground">{plate.caption}</figcaption>}
      </figure>
      <div className={plate.beside ? "md:col-span-4 max-md:mt-5 md:pb-7" : plate.below ? "mt-5 md:grid md:grid-cols-12 md:gap-x-8" : "mt-5"}>
        <h3 className={`${plate.below ? "md:col-span-5" : ""} font-medium leading-[1.1] tracking-[-0.03em] ${plate.large ? "text-[30px] lg:text-[40px]" : "text-[30px] lg:text-[34px]"}`}>
          <Link to={project.url} className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-foreground">
            {project.title}
          </Link>
        </h3>
        <div className={plate.below ? "md:col-span-7" : ""}>
        <p className={`${plate.below ? "max-md:mt-3" : "mt-3"} text-[19px] lg:text-[21px] leading-[1.4] tracking-[-0.01em] max-w-[36ch] text-pretty`}>{project.inquiry}</p>
        <p className="mt-3 text-[16px] leading-[1.55] text-muted-foreground max-w-[48ch]">{project.description}</p>
        <dl className="mt-4 text-[14px] leading-[1.65]">
          <div><dt className="sr-only">Kind of work</dt><dd className="font-medium">{[project.kind, project.status].filter(Boolean).join(". ")}</dd></div>
          <div><dt className="sr-only">Domain and year</dt><dd className="text-muted-foreground">{[domainById(project.domain)?.title, project.year].filter(Boolean).join(", ")}</dd></div>
        </dl>
        </div>
      </div>
    </Reveal>
  );
}
