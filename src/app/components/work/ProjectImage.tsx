import type { PortfolioProject } from "../../data/portfolio";

/** A picture from public/work, in the two sizes made for it. */
export function WorkImage({ name, alt = "", sizes, className = "", eager = false, position }: {
  name: string;
  alt?: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  position?: string;
}) {
  return (
    <img
      src={`/work/${name}-1400.webp`}
      srcSet={`/work/${name}-640.webp 640w, /work/${name}-1400.webp 1400w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`w-full h-full object-cover ${className}`}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

export function ProjectImage({ project, sizes, className = "" }: {
  project: PortfolioProject;
  sizes: string;
  className?: string;
}) {
  if (project.image) {
    return <WorkImage name={project.image} alt={project.alt} sizes={sizes} className={className} position={project.focus} />;
  }
  return project.thumbnail ? (
    <img src={project.thumbnail} alt={project.alt} loading="lazy" decoding="async" className={`w-full h-full object-cover ${className}`} />
  ) : null;
}
