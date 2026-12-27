import { useMemo } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { useCMS } from "../../contexts/CMSContext";
import type { BlogPost } from "../../data/blog";
import { britishDate, essayEntry, isoDate, publishedEssays, themeName } from "../../data/journal";
import type { PortfolioProject } from "../../data/portfolio";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";

const SHOWN = 4;
export function Essays({ projects }: { projects: PortfolioProject[] }) {
  const { store } = useCMS();
  const posts = useMemo(() => publishedEssays(store), [store]);
  // A series is listed once, by its first part.
  const essays = posts.filter((p) => (essayEntry(p).series?.part ?? 1) === 1).slice(0, SHOWN);
  const nextPart = (post: BlogPost) => {
    const series = essayEntry(post).series;
    return series && posts.find((q) => essayEntry(q).series?.id === series.id && essayEntry(q).series?.part === series.part + 1);
  };
  if (!essays.length) return null;

  return (
    <section aria-labelledby="essays-heading" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5 lg:items-end">
          <h2 id="essays-heading" className="lg:col-span-7 text-[38px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em]">
            <Text section="essays" field="heading" />
          </h2>
          <p className="lg:col-span-5 text-[18px] lg:text-[20px] leading-[1.5] text-muted-foreground lg:pb-2"><Text section="essays" field="lead" /></p>
        </Reveal>
        <ol className="mt-12 lg:mt-16 border-b border-border">
          {essays.map((post, i) => (
            <Essay key={post.slug} post={post} lead={i === 0} projects={projects} next={nextPart(post)} />
          ))}
        </ol>
        <p className="mt-8">
          <Link to="/blog" className="group inline-flex items-center gap-2.5 min-h-11 text-[17px] font-medium underline decoration-1 decoration-foreground/30 underline-offset-[7px] hover:decoration-foreground transition-colors duration-500">
            All writing <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
          </Link>
        </p>
      </div>
    </section>
  );
}

function Essay({ post, lead, projects, next }: { post: BlogPost; lead: boolean; projects: PortfolioProject[]; next?: BlogPost }) {
  const project = essayEntry(post).projects.flatMap((id) => projects.find((p) => p.id === id) ?? [])[0];
  const link = "underline decoration-1 decoration-foreground/30 underline-offset-[5px] hover:decoration-foreground transition-colors duration-500";
  return (
    <li className="border-t border-border">
      <Reveal as="article" className={`group grid lg:grid-cols-12 gap-x-8 gap-y-3 ${lead ? "py-9 lg:py-14" : "py-8 lg:py-10"}`}>
        <p className="lg:col-span-3 text-[15px] leading-[1.6] text-muted-foreground">
          <span className="block text-foreground">{themeName(post)}</span>
          <time dateTime={isoDate(post.date)}>{britishDate(post.date)}</time>{post.readTime && <>, {post.readTime}</>}
        </p>
        <div className="lg:col-span-9">
          <h3 className={`font-medium text-balance ${lead ? "text-[32px] md:text-[44px] lg:text-[52px] leading-[1.06] tracking-[-0.035em]" : "text-[26px] lg:text-[32px] leading-[1.15] tracking-[-0.025em]"}`}>
            <Link to={`/blog/${post.slug}`} className="underline decoration-1 decoration-transparent underline-offset-[8px] hover:decoration-foreground transition-colors duration-500">{post.title}</Link>
          </h3>
          <p className={`mt-4 max-w-[64ch] text-foreground/80 ${lead ? "text-[19px] lg:text-[21px] leading-[1.55]" : "text-[17px] leading-[1.6]"}`}>{post.excerpt}</p>
          {(project || next) && (
            <p className="mt-4 text-[15px] leading-[1.7] text-muted-foreground">
              {next && <span className="mr-6">Continues in <Link to={`/blog/${next.slug}`} className={`text-foreground ${link}`}>Part 2</Link></span>}
              {project && <span>Related work: <Link to={project.url} className={`text-foreground ${link}`}>{project.title}</Link></span>}
            </p>
          )}
        </div>
      </Reveal>
    </li>
  );
}
