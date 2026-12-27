import type { PortfolioProject } from "../../data/portfolio";

// Project pictures rest in greyscale and turn to colour on hover or focus. Touch
// screens always show colour. For colour throughout, empty GREYSCALE_AT_REST.
const GREYSCALE_AT_REST = "[@media(hover:hover)]:grayscale group-hover:grayscale-0 group-focus-within:grayscale-0";
export const PICTURE_HOVER = `transition-[scale,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none ${GREYSCALE_AT_REST}`;

/** The same grey for the pairs of details that stand for the four domains. */
export const DOMAIN_PLATE_GREY = `transition-[filter] duration-700 motion-reduce:transition-none ${GREYSCALE_AT_REST}`;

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
