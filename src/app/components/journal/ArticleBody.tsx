import type { ReactNode } from "react";
import type { ContentBlock } from "../../data/blog";
import figureSizes from "../../data/figureSizes.json";
import { renderInline } from "../../lib/inlineMarkdown";
import { TEXT_LINK } from "../links";

const REFERENCE = /^\[(\d+)\]\s+/;
const REFERENCES_HEADING = /^(references|notes|sources|bibliography)$/i;
const sizeOf = (src: string) => {
  const [width, height] = (figureSizes as Record<string, number[]>)[src] ?? [];
  return { width, height };
};
const italicOnly = (block?: ContentBlock) =>
  block?.type === "text" ? block.content.trim().match(/^\*([^*]+)\*$/)?.[1] : undefined;

export interface ArticleSection {
  id: string;
  title: string;
}

const slugify = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** An article's main sections, for its table of contents. Ids are unique. */
export function articleSections(blocks: ContentBlock[]): (ArticleSection & { block: string })[] {
  const used = new Set<string>();
  return blocks
    .filter((b) => b.type === "heading" && (b.metadata?.level ?? 2) === 2)
    .map((b) => {
      const base = slugify(b.content) || "section";
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      return { block: b.id, id, title: b.content };
    });
}

/** The line in italics that opens an article is its subtitle; the page sets it under the title. */
export function splitSubtitle(blocks: ContentBlock[]): { subtitle?: string; body: ContentBlock[] } {
  const subtitle = italicOnly(blocks[0]);
  return subtitle ? { subtitle, body: blocks.slice(1) } : { body: blocks };
}

/** The article's own words and figures, in order and unchanged. Only their setting is decided here. */
export function renderArticle(blocks: ContentBlock[]): ReactNode[] {
  const sections = new Map(articleSections(blocks).map((s) => [s.block, s.id]));
  const isHeading = (b: ContentBlock) => b.type === "heading";
  const referencesAt = blocks.findIndex((b) => isHeading(b) && REFERENCES_HEADING.test(b.content.trim()));
  const inReferences = (i: number) => referencesAt >= 0 && i > referencesAt;
  const numbers = new Set(blocks.flatMap((b, i) => (inReferences(i) && b.type === "text" ? b.content.match(REFERENCE)?.[1] ?? [] : [])));

  // Each reference leads back to the first place that cites it.
  const cited = new Set<string>();
  const cite = (group: string, key: string) => {
    const parts = group.split(/(\d+)/);
    if (!parts.some((p) => numbers.has(p))) return null;
    return (
      <span key={key} className="whitespace-nowrap text-[0.82em] text-muted-foreground">
        [
        {parts.map((part, i) => {
          if (!numbers.has(part)) return part;
          const first = !cited.has(part);
          cited.add(part);
          return (
            <a key={i} id={first ? `cite-${part}` : undefined} href={`#ref-${part}`} aria-label={`Reference ${part}`} className="scroll-mt-32 text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground target:bg-foreground target:text-background">
              {part}
            </a>
          );
        })}
        ]
      </span>
    );
  };

  return blocks.map((block, i) => {
    const previous = blocks[i - 1];
    switch (block.type) {
      case "heading": {
        const level = block.metadata?.level ?? 2;
        if (level === 2) {
          return <h2 key={block.id} id={sections.get(block.id)} tabIndex={-1} className="scroll-mt-28 outline-none pt-16 lg:pt-20 text-[31px] lg:text-[40px] font-medium leading-[1.1] tracking-[-0.032em] text-balance">{block.content}</h2>;
        }
        if (level === 3) return <h3 key={block.id} className="pt-7 text-[24px] lg:text-[27px] font-medium leading-[1.22] tracking-[-0.022em] text-balance">{block.content}</h3>;
        return <h4 key={block.id} className="pt-4 text-[20px] font-medium leading-[1.35] tracking-[-0.012em]">{block.content}</h4>;
      }
      case "text": {
        const italic = italicOnly(block);
        const reference = inReferences(i) && block.content.match(REFERENCE);
        if (reference) {
          const [marker, number] = reference;
          return (
            <p key={block.id} id={`ref-${number}`} className="scroll-mt-32 grid grid-cols-[2.4rem_1fr] text-[16px] leading-[1.6] text-foreground/85 [overflow-wrap:anywhere] target:bg-muted">
              <span className="tabular-nums text-muted-foreground">
                {cited.has(number) ? <a href={`#cite-${number}`} aria-label={`Reference ${number}, back to the text`} className={TEXT_LINK}>{number}</a> : number}
              </span>
              <span>{renderInline(block.content.slice(marker.length), block.id)}</span>
            </p>
          );
        }
        if (inReferences(i)) return <p key={block.id} className="text-[16px] leading-[1.6] text-muted-foreground">{renderInline(block.content, block.id)}</p>;
        if (italic && previous?.type === "image") {
          return <p key={block.id} className="!mt-3 text-[15px] leading-[1.55] text-muted-foreground">{italic}</p>;
        }
        // A sentence standing alone in italics is a line the author has set apart.
        if (italic && /[.?!”"]$/.test(italic)) {
          return <p key={block.id} className="!my-10 lg:!my-14 border-l border-foreground pl-6 lg:pl-8 text-[26px] lg:text-[33px] leading-[1.24] tracking-[-0.025em] text-balance">{italic}</p>;
        }
        return <p key={block.id} className="whitespace-pre-wrap">{renderInline(block.content, block.id, cite)}</p>;
      }
      case "image":
        return block.content ? (
          <Figure key={block.id} caption={block.metadata?.caption}>
            {/* Diagrams are drawn on white up to their edges, so the dark theme gives them a white margin. */}
            <img src={block.content} alt={block.metadata?.alt || ""} {...sizeOf(block.content)} loading="lazy" decoding="async" className={`w-full h-auto rounded-lg bg-white ${/^(diagram|chart|table)\b/i.test(block.metadata?.alt ?? "") ? "dark:p-4 lg:dark:p-6" : ""}`} />
          </Figure>
        ) : null;
      case "audio":
        return block.content ? (
          <Figure key={block.id} caption={block.metadata?.caption}>
            <audio controls className="w-full"><source src={block.content} />Your browser does not support the audio element.</audio>
          </Figure>
        ) : null;
      case "video":
        return block.content ? (
          <Figure key={block.id} caption={block.metadata?.caption}>
            <div className="aspect-video bg-muted rounded-lg overflow-hidden"><Video src={block.content} title={block.metadata?.caption || "Video"} /></div>
          </Figure>
        ) : null;
      default:
        return null;
    }
  });
}

function Figure({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <figure className="!my-10 lg:!my-12">
      {children}
      {caption && <figcaption className="mt-3 text-[15px] leading-[1.55] text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

function Video({ src, title }: { src: string; title: string }) {
  const embed = /youtube\.com|youtu\.be/.test(src)
    ? src.replace("youtu.be/", "www.youtube.com/embed/").replace("watch?v=", "embed/")
    : src.includes("vimeo.com") && !src.includes("player.vimeo.com")
      ? src.replace("vimeo.com/", "player.vimeo.com/video/")
      : undefined;
  if (embed) return <iframe src={embed} title={title} loading="lazy" className="w-full h-full" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />;
  return <video controls className="w-full h-full"><source src={src} />Your browser does not support the video element.</video>;
}
