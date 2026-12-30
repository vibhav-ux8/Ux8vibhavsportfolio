import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "../../data/blog";
import { essayEntry, THEMES, themeUrl, type ThemeId } from "../../data/journal";

/** Every theme, with a mark for each article in the way the Work page draws its disciplines. */
export function ThemeIndex({ posts }: { posts: BlogPost[] }) {
  const place = (post: BlogPost, id: ThemeId) => essayEntry(post).themes.indexOf(id);
  return (
    <>
      <ul className="grid md:grid-cols-2 gap-x-8 xl:gap-x-12 border-b border-border">
        {THEMES.map((theme) => {
          const about = posts.filter((p) => place(p, theme.id) >= 0).length;
          const mainly = posts.filter((p) => place(p, theme.id) === 0).length;
          return (
            <li key={theme.id} className="border-t border-border">
              <Link
                to={themeUrl(theme.id)}
                aria-label={`${theme.title}: ${about} ${about === 1 ? "article" : "articles"}, ${mainly} with it as the main theme`}
                className="group flex h-full flex-col justify-between gap-5 py-5 lg:py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                <span className="flex justify-between gap-6 text-[23px] lg:text-[28px] font-medium leading-[1.18] tracking-[-0.026em]">
                  <span className="text-balance">{theme.title}</span>
                  <span className="font-normal tabular-nums text-muted-foreground group-hover:text-foreground transition-colors duration-500">{about}</span>
                </span>
                <span aria-hidden className="flex items-center justify-between">
                  <span className="flex gap-1">
                    {posts.map((p) => (
                      <span
                        key={p.slug}
                        className={`w-[3px] h-4 transition-colors duration-700 motion-reduce:transition-none ${
                          place(p, theme.id) === 0 ? "bg-foreground" : place(p, theme.id) > 0 ? "bg-foreground/45 group-hover:bg-foreground/60" : "bg-foreground/12"
                        }`}
                      />
                    ))}
                  </span>
                  <ArrowRight size={20} strokeWidth={1.4} className="text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-[color,translate] duration-500 motion-reduce:transition-none" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p aria-hidden className="mt-4 text-[15px] leading-[1.6] text-muted-foreground max-w-[68ch]">
        Each mark is one article, newest first. The strongest have the theme as their main subject, and the softer ones also touch on it.
      </p>
    </>
  );
}
