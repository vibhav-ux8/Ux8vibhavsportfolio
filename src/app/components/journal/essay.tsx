import { Link } from "react-router";
import type { BlogPost } from "../../data/blog";
import { britishDate, essayEntry, isoDate, themeById, themeName, themeUrl } from "../../data/journal";
import type { PortfolioProject } from "../../data/portfolio";
import { TEXT_LINK } from "../links";

export const minutes = (post: BlogPost) => post.readTime?.replace(/ read$/, "").replace(/\bmin\b/, "minutes");

/** Theme, date and reading time. Inline puts the last two on one line. */
export function EssayMeta({ post, theme = true, inline = false, className = "" }: { post: BlogPost; theme?: boolean; inline?: boolean; className?: string }) {
  const primary = themeById(essayEntry(post).themes[0]);
  return (
    <p className={`text-[15px] leading-[1.6] text-muted-foreground ${className}`}>
      {theme && (
        <span className="block text-foreground">
          {primary ? <Link to={themeUrl(primary.id)} className="relative z-10 hover:underline underline-offset-4">{primary.title}</Link> : themeName(post)}
        </span>
      )}
      <time dateTime={isoDate(post.date)}>{britishDate(post.date)}</time>
      {post.readTime && (inline ? <span>, {minutes(post)}</span> : <span className="block">{minutes(post)}</span>)}
    </p>
  );
}

/** The projects an essay grew out of. */
export function RelatedWork({ post, projects, limit = 1 }: { post: BlogPost; projects: PortfolioProject[]; limit?: number }) {
  const own = essayEntry(post).projects.flatMap((id) => projects.find((p) => p.id === id) ?? []).slice(0, limit);
  if (!own.length) return null;
  return (
    <p className="text-[15px] leading-[1.7] text-muted-foreground">
      Related work:{" "}
      {own.map((p, i) => (
        <span key={p.id}>{i > 0 && ", "}<Link to={p.url} className={`relative z-10 text-foreground ${TEXT_LINK}`}>{p.title}</Link></span>
      ))}
    </p>
  );
}
