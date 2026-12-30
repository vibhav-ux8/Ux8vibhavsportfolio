import figureSizes from "../../data/figureSizes.json";
import { PICTURE_HOVER } from "../work/ProjectImage";

/** The widths scripts/figure-sizes.mjs makes of each article cover, beside the original. */
const WIDTHS = [480, 800, 1200];

/**
 * An article's cover, grey until its card is pointed at. The parent sets the
 * shape, so the page holds the picture's place before it loads. Covers uploaded
 * in the admin have no smaller sizes and are shown as they are.
 */
export function Cover({ src, sizes, className = "", eager = false }: { src: string; sizes: string; className?: string; eager?: boolean }) {
  const [width, height] = (figureSizes as Record<string, number[]>)[src] ?? [];
  const resized = width && /\/cover\.jpg$/.test(src);
  return (
    <img
      src={src}
      srcSet={resized ? WIDTHS.map((w) => `${src.replace(/\.jpg$/, `-${w}.webp`)} ${w}w`).join(", ") : undefined}
      sizes={resized ? sizes : undefined}
      width={width}
      height={height}
      alt=""
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={`w-full h-full object-cover ${PICTURE_HOVER} ${className}`}
    />
  );
}
