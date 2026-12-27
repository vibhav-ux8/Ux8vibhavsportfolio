import { Link, useSearchParams } from "react-router";
import type { BlogPost } from "../../data/blog";
import { britishDate, essayEntry, isoDate, seriesOf, themeById, themeName, THEMES, type ThemeId } from "../../data/journal";
import { domainById, domainUrl } from "../../data/portfolio";
import { TEXT_LINK } from "../links";
import { Reveal } from "../work/Reveal";
import { minutes } from "./essay";

const yearOf = (post: BlogPost) => String(new Date(post.date).getFullYear());

/**
 * Every published article, once. The address holds the reader's choices:
 *   /blog?theme=education   /blog?year=2026   /blog?order=oldest
 */
export function EssayIndex({ posts }: { posts: BlogPost[] }) {
  const [params] = useSearchParams();
  const theme = themeById(params.get("theme"));
  const years = [...new Set(posts.map(yearOf))];
  const year = years.includes(params.get("year") ?? "") ? params.get("year")! : undefined;
  const oldest = params.get("order") === "oldest";

  const about = (id: ThemeId) => posts.filter((p) => essayEntry(p).themes.includes(id));
  const themes = THEMES.filter((t) => about(t.id).length);
  const shown = (theme ? about(theme.id) : posts).filter((p) => !year || yearOf(p) === year);

  const address = (change: { theme?: string; year?: string; order?: string }) => {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries({ theme: theme?.id, year, order: oldest ? "oldest" : undefined, ...change })) if (value) next.set(key, value);
    const query = next.toString();
    return { pathname: "/blog", search: query && `?${query}` };
  };
  const from = `/blog${address({}).search || ""}`;

  // The parts of a series stand together, in reading order, where its latest part falls.
  const entries: BlogPost[][] = [];
  for (const post of oldest ? [...shown].reverse() : shown) {
    const series = seriesOf(post, shown);
    if (!series) entries.push([post]);
    else if (!entries.some((e) => e.includes(post))) entries.push(series.parts);
  }
  const groups = (oldest ? [...years].reverse() : years)
    .map((y) => ({ year: y, entries: entries.filter((e) => yearOf(oldest ? e[0] : e[e.length - 1]) === y) }))
    .filter((g) => g.entries.length);

  const choice = (on: boolean) => `transition-colors duration-500 ${on ? "text-foreground font-medium underline decoration-2 underline-offset-[6px]" : "text-muted-foreground hover:text-foreground"}`;

  return (
    <section id="index" aria-labelledby="index-heading" className="scroll-mt-20 pt-20 lg:pt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-x-8 gap-y-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 id="index-heading" tabIndex={-1} className="text-[36px] lg:text-[48px] font-medium leading-[1.05] tracking-[-0.035em] outline-none">All writing</h2>
            <nav aria-label="Themes" className="mt-6 lg:max-w-[330px]">
              <ul className="border-b border-border">
                {[undefined, ...themes].map((t) => (
                  <li key={t?.id ?? "all"} className="border-t border-border">
                    <Link to={address({ theme: t?.id })} replace preventScrollReset aria-current={theme?.id === t?.id ? "true" : undefined} className="group flex justify-between gap-5 py-2.5 text-[16px] leading-[1.45]">
                      <span className={choice(theme?.id === t?.id)}>{t?.title ?? "Every theme"}</span>
                      <span className="tabular-nums text-muted-foreground">{t ? about(t.id).length : posts.length}<span className="sr-only"> articles</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pb-4 text-[16px]">
            <p role="status" className="text-foreground">
              {shown.length} {shown.length === 1 ? "article" : "articles"}{theme && ` on ${theme.title}`}{year && `, ${year}`}
            </p>
            <nav aria-label="Order and year" className="flex flex-wrap gap-x-6">
              {years.length > 1 && [undefined, ...years].map((y) => (
                <Link key={y ?? "all"} to={address({ year: y })} replace preventScrollReset aria-current={year === y ? "true" : undefined} className={`py-1 ${choice(year === y)}`}>{y ?? "All years"}</Link>
              ))}
              <Link to={address({ order: oldest ? undefined : "oldest" })} replace preventScrollReset className={`py-1 ${TEXT_LINK}`}>{oldest ? "Show newest first" : "Show oldest first"}</Link>
            </nav>
          </div>

          {groups.map((group) => (
            <section key={group.year} aria-label={group.year} className="border-t border-foreground">
              <h3 className="py-3 text-[16px] font-normal tabular-nums text-muted-foreground">{group.year}</h3>
              <ol className="border-b border-border">
                {group.entries.map((entry) => (
                  <li key={entry[0].slug} className="border-t border-border">
                    {entry.map((post, i) => <Line key={post.slug} post={post} series={entry.length > 1} later={i > 0} from={from} />)}
                  </li>
                ))}
              </ol>
            </section>
          ))}
          {!shown.length && <p className="border-t border-foreground py-8 text-[18px]">Nothing has been published here yet. <Link to="/blog" replace preventScrollReset className={TEXT_LINK}>See all writing</Link></p>}

          {theme && (
            <p className="mt-6 text-[16px] leading-[1.6] text-muted-foreground">
              In the work, this theme belongs to <Link to={domainUrl(theme.domain)} className={`text-foreground ${TEXT_LINK}`}>{domainById(theme.domain)!.title}</Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function Line({ post, series, later, from }: { post: BlogPost; series: boolean; later: boolean; from: string }) {
  const part = essayEntry(post).series;
  return (
    <article className={`grid sm:grid-cols-[1fr_11rem] gap-x-8 gap-y-1 ${later ? "pb-6" : series ? "pt-6 pb-4" : "py-6"}`}>
      <div className={series ? "border-l border-foreground/60 pl-5" : ""}>
        <h4 className="text-[23px] lg:text-[27px] font-medium leading-[1.2] tracking-[-0.025em] text-balance">
          <Link to={`/blog/${post.slug}`} state={{ from }} className="underline decoration-1 decoration-transparent underline-offset-[6px] hover:decoration-foreground transition-colors duration-500">{post.title}</Link>
        </h4>
        <p className="mt-1.5 text-[16px] leading-[1.5] text-muted-foreground">{part ? part.subtitle : themeName(post)}</p>
      </div>
      <p className={`text-[15px] leading-[1.6] text-muted-foreground sm:pt-1.5 sm:text-right ${series ? "max-sm:pl-5" : ""}`}>
        <time dateTime={isoDate(post.date)}>{britishDate(post.date)}</time>
        <span className="sm:block">{post.readTime && <><span className="sm:hidden">, </span>{minutes(post)}</>}</span>
      </p>
    </article>
  );
}
