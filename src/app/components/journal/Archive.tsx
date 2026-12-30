import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { LayoutGrid, List, Search, X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { BlogPost } from "../../data/blog";
import { britishDate, essayEntry, isoDate, seriesOf, themeById, themeName, THEMES, type ThemeId } from "../../data/journal";
import { domainById, domainUrl } from "../../data/portfolio";
import { searchEssays, type Match } from "../../lib/essaySearch";
import { TEXT_LINK } from "../links";
import { minutes } from "./essay";
import { EssayCard } from "./LatestEssays";

export const ARCHIVE_SEARCH = "archive-search";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";
const yearOf = (post: BlogPost) => String(new Date(post.date).getFullYear());
const choice = (on: boolean) =>
  `underline decoration-2 underline-offset-[6px] transition-colors duration-500 ${on ? "text-foreground font-medium decoration-foreground" : "text-muted-foreground decoration-transparent group-hover:text-foreground hover:text-foreground"}`;

/**
 * Every published article, once. The address holds the reader's choices, so a
 * view can be shared or returned to:
 *   /blog?theme=education  ?year=2026  ?order=oldest  ?q=rasa  ?view=grid
 */
export function Archive({ posts }: { posts: BlogPost[] }) {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const theme = themeById(params.get("theme"));
  const years = [...new Set(posts.map(yearOf))];
  const year = years.includes(params.get("year") ?? "") ? params.get("year")! : undefined;
  const oldest = params.get("order") === "oldest";
  const grid = params.get("view") === "grid";

  // The list follows the field at once; the address catches up when typing pauses.
  const saved = params.get("q") ?? "";
  const [query, setQuery] = useState(saved);
  const written = useRef(saved);
  const q = query.trim();
  useEffect(() => {
    if (saved !== written.current) setQuery(saved);
    written.current = saved;
  }, [saved]);

  const address = (change: Partial<Record<"theme" | "year" | "order" | "q" | "view", string>>) => {
    const next = new URLSearchParams();
    const now = { theme: theme?.id, year, q, order: oldest ? "oldest" : undefined, view: grid ? "grid" : undefined };
    for (const [key, value] of Object.entries({ ...now, ...change })) if (value) next.set(key, value);
    const search = next.toString();
    return { pathname: "/blog", search: search && `?${search}` };
  };
  const from = `/blog${address({}).search}`;
  useEffect(() => {
    if (q === saved.trim()) return;
    const timer = setTimeout(() => {
      written.current = q;
      navigate(from, { replace: true, preventScrollReset: true, state: { filter: true } });
    }, 300);
    return () => clearTimeout(timer);
  }, [q, saved, from]);
  // Choices made here change the list in place; see the page's own scrolling.
  const stay = { replace: true, preventScrollReset: true, state: { filter: true } };

  const about = (id: ThemeId) => posts.filter((p) => essayEntry(p).themes.includes(id));
  const matches = useMemo(() => searchEssays(posts, q), [posts, q]);
  const passages = new Map(matches.map((m) => [m.post, m.passage]));
  const shown = matches.map((m) => m.post).filter((p) => (!theme || essayEntry(p).themes.includes(theme.id)) && (!year || yearOf(p) === year));
  const ordered = oldest ? [...shown].reverse() : shown;

  // The parts of a series stand together, in reading order, where its latest part falls.
  const entries: BlogPost[][] = [];
  for (const post of ordered) {
    const series = seriesOf(post, shown);
    if (!series) entries.push([post]);
    else if (!entries.some((e) => e.includes(post))) entries.push(series.parts);
  }
  // By year, or for a search, what is about the words before what only mentions them.
  const inText = (entry: BlogPost[]) => entry.every((p) => passages.get(p));
  const groups = (q
    ? [
        { label: "In the title or subject", entries: entries.filter((e) => !inText(e)) },
        { label: "In the text", entries: entries.filter(inText) },
      ]
    : (oldest ? [...years].reverse() : years).map((y) => ({ label: y, entries: entries.filter((e) => yearOf(oldest ? e[0] : e[e.length - 1]) === y) }))
  ).filter((g) => g.entries.length);
  const mainly = theme ? shown.filter((p) => essayEntry(p).themes[0] === theme.id).length : 0;

  // A changed list eases in from a slight dip. It is never hidden.
  const results = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const signature = `${grid} ${Boolean(q)} ${ordered.map((p) => p.slug).join(" ")}`;
  const settled = useRef(signature);
  useEffect(() => {
    if (settled.current === signature) return;
    settled.current = signature;
    if (!reduceMotion) results.current?.animate?.([{ opacity: 0.35, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: "cubic-bezier(0.22,1,0.36,1)" });
  }, [signature, reduceMotion]);

  return (
    <>
      <div className="grid lg:grid-cols-12 gap-x-8 gap-y-6 lg:items-end">
        <h2 id="archive-heading" className="lg:col-span-5 xl:col-span-4 text-[34px] lg:text-[46px] font-medium leading-[1.05] tracking-[-0.035em]">Complete Archive</h2>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="min-w-0 lg:col-span-7 xl:col-span-8 flex items-center gap-3 border-b border-foreground focus-within:shadow-[0_1px_0_0_var(--foreground)]">
          <Search aria-hidden size={20} strokeWidth={1.5} className="shrink-0 text-muted-foreground" />
          <label htmlFor={ARCHIVE_SEARCH} className="sr-only">Search the archive</label>
          <input
            id={ARCHIVE_SEARCH}
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search titles, subjects and full text"
            className="min-w-0 flex-1 bg-transparent py-3 text-[18px] lg:text-[21px] tracking-[-0.012em] outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button type="button" aria-label="Clear the search" onClick={() => { setQuery(""); document.getElementById(ARCHIVE_SEARCH)?.focus(); }} className={`p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors duration-500 ${FOCUS}`}>
              <X aria-hidden size={19} strokeWidth={1.5} />
            </button>
          )}
        </form>
      </div>

      <div className="mt-7 lg:mt-10 grid lg:grid-cols-12 gap-x-8 gap-y-6">
        <div className="lg:col-span-4 xl:col-span-3">
          <label className="lg:hidden block text-[15px] font-normal text-muted-foreground">
            Theme
            <select
              value={theme?.id ?? ""}
              onChange={(e) => navigate(address({ theme: e.target.value }), stay)}
              className="mt-1 block w-full rounded-none border-0 border-b border-border bg-background py-2.5 text-[17px] text-foreground text-ellipsis focus-visible:outline-2 focus-visible:outline-foreground"
            >
              <option value="">Every theme ({posts.length})</option>
              {THEMES.map((t) => <option key={t.id} value={t.id}>{t.title} ({about(t.id).length})</option>)}
            </select>
          </label>
          <nav aria-label="Filter by theme" className="max-lg:hidden lg:sticky lg:top-40">
            <ul className="border-b border-border">
              {[undefined, ...THEMES].map((t) => (
                <li key={t?.id ?? "all"} className="border-t border-border">
                  <Link to={address({ theme: t?.id ?? "" })} {...stay} aria-current={theme?.id === t?.id ? "true" : undefined} className={`group flex justify-between gap-5 py-2.5 text-[16px] leading-[1.45] ${FOCUS}`}>
                    <span className={choice(theme?.id === t?.id)}>{t?.title ?? "Every theme"}</span>
                    <span className="tabular-nums text-muted-foreground">{t ? about(t.id).length : posts.length}<span className="sr-only"> articles</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="lg:col-span-8 xl:col-span-9">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pb-4 text-[16px]">
            <p role="status">
              {shown.length} {shown.length === 1 ? "article" : "articles"}{theme && ` on ${theme.title}`}{year && `, ${year}`}{q && ` matching “${q}”`}
              {theme && shown.length > 0 && <span className="block text-[15px] text-muted-foreground">{mainly === shown.length ? "All have it as their main theme" : `${mainly || "None"} with it as the main theme, ${shown.length - mainly} as an additional one`}</span>}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-7 gap-y-1">
              {years.length > 1 && (
                <nav aria-label="Year" className="flex flex-wrap gap-x-5">
                  {[undefined, ...years].map((y) => (
                    <Link key={y ?? "all"} to={address({ year: y ?? "" })} {...stay} aria-current={year === y ? "true" : undefined} className={`py-1 ${choice(year === y)} ${FOCUS}`}>{y ?? "All years"}</Link>
                  ))}
                </nav>
              )}
              <nav aria-label="Order" className="flex gap-x-5">
                <Link to={address({ order: "" })} {...stay} aria-current={oldest ? undefined : "true"} className={`py-1 ${choice(!oldest)} ${FOCUS}`}>Newest</Link>
                <Link to={address({ order: "oldest" })} {...stay} aria-current={oldest ? "true" : undefined} className={`py-1 ${choice(oldest)} ${FOCUS}`}>Oldest</Link>
              </nav>
              <nav aria-label="View" className="flex gap-x-1 self-center">
                {[{ on: !grid, view: "", label: "List view", Icon: List }, { on: grid, view: "grid", label: "Grid view", Icon: LayoutGrid }].map(({ on, view, label, Icon }) => (
                  <Link key={label} to={address({ view })} {...stay} aria-label={label} title={label} aria-current={on ? "true" : undefined} className={`p-2 transition-colors duration-500 ${on ? "text-foreground" : "text-muted-foreground/70 hover:text-foreground"} focus-visible:outline-2 focus-visible:outline-foreground`}>
                    <Icon aria-hidden size={19} strokeWidth={on ? 2 : 1.4} />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          <div ref={results}>
            {groups.map((group) => (
              <section key={group.label} aria-label={group.label} className="border-t border-foreground">
                <p className="py-3 text-[16px] tabular-nums text-muted-foreground">{group.label}</p>
                {grid ? (
                  <ol className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-6 lg:gap-x-8 sm:gap-y-10 sm:pb-10">
                    {group.entries.flat().map((post) => <li key={post.slug}><EssayCard post={post} from={from} /></li>)}
                  </ol>
                ) : (
                  <ol className="border-b border-border">
                    {group.entries.map((entry) => (
                      <li key={entry[0].slug} className="border-t border-border">
                        {entry.map((post, i) => <Line key={post.slug} post={post} passage={passages.get(post)} chosen={theme?.id} series={entry.length > 1} later={i > 0} from={from} />)}
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            ))}
            {!shown.length && (
              <p className="border-t border-foreground py-8 text-[18px]">
                {q ? `No article matches “${q}”${theme || year ? " with these filters" : ""}.` : "Nothing has been published here yet."}{" "}
                <Link to="/blog" {...stay} onClick={() => setQuery("")} className={TEXT_LINK}>See all writing</Link>
              </p>
            )}
          </div>

          {theme && (
            <p className="mt-6 text-[16px] leading-[1.6] text-muted-foreground">
              In the work, this theme belongs to <Link to={domainUrl(theme.domain)} className={`text-foreground ${TEXT_LINK}`}>{domainById(theme.domain)!.title}</Link>
            </p>
          )}
        </div>
      </div>
    </>
  );
}

interface LineProps {
  post: BlogPost;
  passage: Match["passage"];
  /** The theme being filtered by. */
  chosen?: ThemeId;
  series: boolean;
  later: boolean;
  from: string;
}

function Line({ post, passage, chosen, series, later, from }: LineProps) {
  const { series: part, themes } = essayEntry(post);
  const also = themes.slice(1);
  return (
    <article className={`group grid sm:grid-cols-[1fr_10rem] gap-x-8 gap-y-1.5 ${later ? "pb-5" : series ? "pt-5 pb-4" : "py-5"}`}>
      <div className={series ? "border-l border-foreground/60 pl-5" : ""}>
        <h3 className="text-[22px] lg:text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-balance">
          <Link to={`/blog/${post.slug}`} state={{ from }} className={`underline decoration-1 decoration-transparent underline-offset-[6px] hover:decoration-foreground transition-colors duration-500 ${FOCUS}`}>{post.title}</Link>
        </h3>
        {part && <p className="mt-1 text-[16px] leading-[1.5] text-foreground/80">{part.subtitle}</p>}
        <p className="mt-1 text-[15px] leading-[1.55] text-muted-foreground">
          <span className="text-foreground/80">{themeName(post)}</span>
          {also.length > 0 && (
            <span className={`text-[14px] ${chosen ? "block" : "hidden sm:block"}`}>
              Also{" "}
              {also.map((id, i) => <span key={id} className={id === chosen ? "text-foreground" : ""}>{i > 0 && "; "}{themeById(id)!.title}</span>)}
            </span>
          )}
        </p>
        {passage && <p className="mt-2 text-[15px] leading-[1.55] text-muted-foreground max-w-[68ch]">{passage.before}<mark className="bg-transparent text-foreground underline decoration-1 underline-offset-4">{passage.found}</mark>{passage.after}</p>}
      </div>
      <p className={`text-[15px] leading-[1.6] text-muted-foreground sm:pt-1 sm:text-right ${series ? "max-sm:pl-5" : ""}`}>
        <time dateTime={isoDate(post.date)}>{britishDate(post.date)}</time>
        <span className="sm:block">{post.readTime && <><span className="sm:hidden">, </span>{minutes(post)}</>}</span>
      </p>
    </article>
  );
}
