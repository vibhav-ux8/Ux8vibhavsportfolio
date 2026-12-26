import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { disciplineById, domainById, type PortfolioProject } from "../../data/portfolio";
import { THUMBNAILS } from "../../data/thumbnails";
import { ProjectThumbnail } from "../thumbnails/ProjectThumbnail";
import { Reveal } from "./Reveal";

interface ProjectCardProps {
  project: PortfolioProject;
  /** Columns out of 12 from tablet width up. */
  span: number;
  ratio: string;
  aside?: boolean;
  /** On phones, a small picture beside the text instead of a full-width one. */
  compact?: boolean;
  /** Prints the domain. Where a heading above already names it, only screen readers get it. */
  showDomain?: boolean;
  /** Steps back while the visitor explores a discipline this project doesn't belong to. */
  dimmed?: boolean;
  /** Seconds to wait before arriving, so a row of cards comes in one by one. */
  delay?: number;
  onActive?: (id: string | null) => void;
}

export function ProjectCard({ project, span, ratio, aside, compact, showDomain, dimmed, delay, onActive }: ProjectCardProps) {
  const domain = domainById(project.domain);
  const disciplines = project.disciplines.map((id) => disciplineById(id)!.name);
  const large = span >= 7;
  const note = THUMBNAILS[project.id]?.note;

  const layout = aside
    ? "md:grid md:grid-cols-12 md:gap-x-8 md:items-end"
    : compact
      ? "max-md:grid max-md:grid-cols-[38%_1fr] max-md:gap-5 max-md:items-start"
      : "";

  return (
    <Reveal
      delay={delay}
      style={{ "--span": span, "--ratio": ratio } as CSSProperties}
      className="md:[grid-column:span_var(--span)]"
    >
      <article
        className={`group relative transition-opacity duration-700 motion-reduce:transition-none ${layout} ${dimmed ? "opacity-25" : ""}`}
        onMouseEnter={() => onActive?.(project.id)}
        onMouseLeave={() => onActive?.(null)}
        onFocus={() => onActive?.(project.id)}
        onBlur={() => onActive?.(null)}
      >
        <div className={aside ? "md:col-span-8" : ""}>
        <div
          className={`isolate overflow-hidden rounded-lg bg-muted transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-1.5 motion-reduce:transition-none ${
            compact ? "max-md:aspect-[4/5] md:[aspect-ratio:var(--ratio)]" : "[aspect-ratio:var(--ratio)]"
          }`}
        >
          <ProjectThumbnail
            project={project}
            ratio={ratio}
            phoneRatio={compact ? "4 / 5" : ratio}
            sizes={`(min-width: 1280px) ${Math.round(((aside ? 8 : span) / 12) * 1184)}px, (min-width: 768px) ${Math.round(((aside ? 8 : span) / 12) * 100)}vw, ${compact ? "38vw" : "100vw"}`}
          />
        </div>
        {note && <p className="mt-2 text-[12px] leading-[1.5] text-muted-foreground">{note}</p>}
        </div>

        <div className={aside ? "md:col-span-4 max-md:pt-5" : compact ? "md:pt-5" : "pt-5"}>
          <h4 className={`font-medium tracking-[-0.02em] leading-[1.15] ${compact ? (large ? "text-[20px] md:text-[28px] lg:text-[34px]" : "text-[20px] lg:text-[22px]") : large ? "text-[28px] lg:text-[34px]" : "text-[28px]"}`}>
            <Link
              to={project.url}
              className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-foreground"
            >
              {project.title}
              <ArrowRight
                aria-hidden
                strokeWidth={1.5}
                className="absolute ml-2 mt-[0.2em] inline w-[0.8em] h-[0.8em] opacity-0 -translate-x-2 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 motion-reduce:transition-none"
              />
            </Link>
          </h4>
          <p className={`mt-2 max-w-[46ch] text-foreground/80 leading-[1.5] ${large ? (compact ? "text-[15px] md:text-[17px]" : "text-[17px]") : "text-[15px]"}`}>
            {project.description}
          </p>
          <dl className="mt-3 text-[13px] leading-[1.6] text-muted-foreground max-w-[62ch]">
            {domain && (
              <div>
                <dt className="sr-only">Domain</dt>
                <dd className={showDomain ? "" : "sr-only"}>{domain.title}</dd>
              </div>
            )}
            {disciplines.length > 0 && (
              <div>
                <dt className="sr-only">Disciplines</dt>
                <dd>
                  {disciplines.slice(0, 4).join(", ")}
                  {disciplines.length > 4 && ` and ${disciplines.length - 4} more`}
                </dd>
              </div>
            )}
            <div>
              <dt className="sr-only">Year and status</dt>
              <dd>{[project.year, project.status].filter(Boolean).join(". ")}</dd>
            </div>
          </dl>
        </div>
      </article>
    </Reveal>
  );
}
