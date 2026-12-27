import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { PortfolioProject } from "../../data/portfolio";
import { THUMBNAILS, type Shape, type Thumbnail } from "../../data/thumbnails";
import "./thumbnails.css";

const FILES: Record<Shape, [small: number, large: number]> = { wide: [720, 1440], tall: [480, 1000] };

const toNumber = (ratio: string) => {
  const [w, h = 1] = ratio.split("/").map(Number);
  return w / h;
};
const shapeFor = (frame: number): Shape => (frame > 1.1 ? "wide" : "tall");
const srcSet = (image: string, shape: Shape) =>
  FILES[shape].map((w) => `/work/thumbs/${image}${shape === "tall" ? "-tall" : ""}-${w}.webp ${w}w`).join(", ");

interface ProjectThumbnailProps {
  project: PortfolioProject;
  /** The frame's shape, as in CSS: "3 / 2". */
  ratio: string;
  /** The frame's shape below tablet width, if different. */
  phoneRatio?: string;
  sizes: string;
  /** Another composition than the project's usual one. */
  thumbnail?: Thumbnail;
  /** Shown in place of the picture, for a project with something live to show. */
  children?: ReactNode;
}

/**
 * A project's picture: grey at rest, in colour while the surrounding
 * `.group` is pointed at or holds keyboard focus. On touch screens the colour
 * comes as it scrolls into view. It fills its parent, which sets
 * the shape and rounds the corners; the link belongs to the card.
 */
export function ProjectThumbnail({ project, ratio, phoneRatio = ratio, sizes, thumbnail = THUMBNAILS[project.id], children }: ProjectThumbnailProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      el.toggleAttribute("data-seen", isIntersecting);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!thumbnail) {
    // A project added in the CMS that has no composition here yet.
    return (
      <div ref={root} className="pt">
        {project.thumbnail && <div className="pt-picture"><img src={project.thumbnail} alt={project.alt} loading="lazy" decoding="async" /></div>}
      </div>
    );
  }

  const { image, alt, grey = [1, 1], focus, reveal } = thumbnail;
  const large = toNumber(ratio);
  const small = toNumber(phoneRatio);

  const style = {
    "--grey-contrast": grey[0],
    "--grey-light": grey[1],
    ...(focus && { "--focus": `${focus[0]}% ${focus[1]}%` }),
    ...(reveal && { "--reveal": `${reveal}ms` }),
  } as CSSProperties;

  return (
    <div ref={root} className="pt" style={style}>
      <div className="pt-picture">
        {children ?? (
          <picture>
            {shapeFor(small) !== shapeFor(large) && <source media="(max-width: 767px)" srcSet={srcSet(image, shapeFor(small))} sizes={sizes} />}
            <img
              src={`/work/thumbs/${image}${shapeFor(large) === "tall" ? "-tall" : ""}-${FILES[shapeFor(large)][1]}.webp`}
              srcSet={srcSet(image, shapeFor(large))}
              sizes={sizes}
              alt={alt}
              loading="lazy"
              decoding="async"
            />
          </picture>
        )}
      </div>
    </div>
  );
}
