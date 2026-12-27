import { ArrowsOut } from "@phosphor-icons/react";
import { motion } from "motion/react";
import type { CaseStudyImage, WrittenBlock } from "../../data/writtenCaseStudies";

const TEXT = "text-[19px] md:text-[21px] text-foreground/88 leading-[1.65] tracking-[-0.016em] font-light antialiased";

export const isWrittenBlock = (block: { type: string }) => block.type === "list" || block.type === "figures";

/** Lists and captioned figures in a case study kept in writtenCaseStudies.ts. Text blocks use the page's own markup. */
export function WrittenBlockView({ block, onOpen }: { block: WrittenBlock; onOpen: (image: CaseStudyImage) => void }) {
  if (block.type === "list") {
    return (
      <ul className={`${TEXT} list-disc pl-6 space-y-3 marker:text-muted-foreground/65`}>
        {block.items.map((item) => (
          <li key={item.text}>
            {item.term && <><strong className="font-medium">{item.term}</strong> </>}
            {item.text}
          </li>
        ))}
      </ul>
    );
  }
  if (block.type !== "figures") return null;

  const pair = block.images.length > 1;
  return (
    <div className={pair ? "grid gap-6 md:grid-cols-2" : undefined}>
      {block.images.map((image) => (
        <motion.figure
          key={image.src}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Square corners and no hover zoom: the artwork is always shown whole. */}
          <button
            type="button"
            onClick={() => onOpen(image)}
            className="group relative block w-full cursor-zoom-in"
            aria-label={`View full size: ${image.alt}`}
          >
            <img
              src={`${image.src}.webp`}
              srcSet={`${image.src}-1100.webp 1100w, ${image.src}.webp ${image.width}w`}
              sizes={pair ? "(min-width: 768px) 510px, 100vw" : "(min-width: 1024px) 1040px, 100vw"}
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto"
            />
            <span className="absolute top-2 md:top-3 right-2 md:right-3 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
              <ArrowsOut size={18} weight="bold" className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" />
            </span>
          </button>
          {image.caption && (
            <figcaption className="mt-6 text-[15px] text-muted-foreground leading-[1.47] max-w-4xl font-light">
              {image.caption}
            </figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  );
}
