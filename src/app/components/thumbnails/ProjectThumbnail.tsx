import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { PortfolioProject } from "../../data/portfolio";
import { THUMBNAILS, type Shape, type Thumbnail } from "../../data/thumbnails";
import { ProjectIcon } from "./icons";
import "./thumbnails.css";

const PICTURE_RATIO: Record<Shape, number> = { wide: 3 / 2, tall: 4 / 5 };
const FILES: Record<Shape, [small: number, large: number]> = { wide: [720, 1440], tall: [480, 1000] };

/** How long the symbol stays on a touch screen: its drawing, then about one cycle. */
const TOUCH_ICON_MS = 6500;

const toNumber = (ratio: string) => {
  const [w, h = 1] = ratio.split("/").map(Number);
  return w / h;
};
const shapeFor = (frame: number): Shape => (frame > 1.1 ? "wide" : "tall");
const srcSet = (image: string, shape: Shape) =>
  FILES[shape].map((w) => `/work/thumbs/${image}${shape === "tall" ? "-tall" : ""}-${w}.webp ${w}w`).join(", ");

/** Carries a place on the picture over to a frame that crops it, and keeps the symbol inside. */
function placeIcon({ icon, focus = [50, 50] }: Thumbnail, frame: number) {
  const shape = shapeFor(frame);
  const [x, y, size] = icon[shape];
  const seen = [Math.min(1, frame / PICTURE_RATIO[shape]), Math.min(1, PICTURE_RATIO[shape] / frame)];
  // Half the symbol plus a margin, as a percentage of each side.
  const half = size / 2 + 5;
  const edge = [frame > 1 ? half / frame : half, frame > 1 ? half : half * frame];
  const [left, top] = [x, y].map((v, i) => {
    const inFrame = (v - focus[i] * (1 - seen[i])) / seen[i];
    return Math.min(100 - edge[i], Math.max(edge[i], inFrame));
  });
  return { left: `${left.toFixed(1)}%`, top: `${top.toFixed(1)}%`, size };
}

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
 * A project's picture: grey at rest, in colour with its symbol drawn while the
 * surrounding `.group` is pointed at or holds keyboard focus. On touch screens
 * the same happens once as it comes into view. It fills its parent, which sets
 * the shape and rounds the corners; the link belongs to the card.
 */
export function ProjectThumbnail({ project, ratio, phoneRatio = ratio, sizes, thumbnail = THUMBNAILS[project.id], children }: ProjectThumbnailProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !matchMedia("(hover: none)").matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      clearTimeout(timer);
      if (!isIntersecting) {
        delete el.dataset.seen;
        return;
      }
      el.dataset.seen = "new";
      timer = window.setTimeout(() => { el.dataset.seen = "resting"; }, TOUCH_ICON_MS);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (!thumbnail) {
    // A project added in the CMS that has no composition here yet.
    return (
      <div ref={root} className="pt">
        {project.thumbnail && <div className="pt-picture"><img src={project.thumbnail} alt={project.alt} loading="lazy" decoding="async" /></div>}
      </div>
    );
  }

  const { image, alt, ink, accent, shade, grey = [1, 1], focus, reveal } = thumbnail;
  const large = toNumber(ratio);
  const small = toNumber(phoneRatio);
  const on = placeIcon(thumbnail, large);
  const onPhone = placeIcon(thumbnail, small);

  const style = {
    "--x-l": on.left, "--y-l": on.top, "--s-l": on.size,
    "--x-s": onPhone.left, "--y-s": onPhone.top, "--s-s": onPhone.size,
    "--ink": ink === "light" ? "#fffdf7" : "#17140f",
    "--accent": accent,
    "--shade": shade ?? "transparent",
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
      {shade && <div aria-hidden className="pt-shade" />}
      <ProjectIcon id={project.id} />
    </div>
  );
}
