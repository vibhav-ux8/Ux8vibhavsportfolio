import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "../../data/blog";
import type { PortfolioProject } from "../../data/portfolio";
import { COVER_LINK } from "../links";
import { Cover } from "./Cover";
import { EssayMeta, RelatedWork } from "./essay";
import { Settle } from "./Settle";

/** The flagship essay: the picture on 57% of the measure, the words on the rest. */
export function LeadEssay({ post, projects }: { post: BlogPost; projects: PortfolioProject[] }) {
  return (
    <article className="group relative grid lg:grid-cols-[57%_43%]">
      <div className="overflow-hidden rounded-lg bg-muted aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
        <div className="h-full lg:relative">
          <Cover src={post.image} eager sizes="(min-width: 1280px) 1070px, (min-width: 1024px) 85vw, 100vw" className="object-[70%_50%] lg:absolute lg:inset-0" />
        </div>
      </div>
      <div className="flex flex-col justify-between gap-7 max-lg:mt-6 lg:pl-10 xl:pl-12">
        <div>
          <h3 className="text-[40px] md:text-[54px] lg:text-[50px] xl:text-[60px] font-medium leading-[1] tracking-[-0.042em] text-balance">
            <Link to={`/blog/${post.slug}`} className={COVER_LINK}>{post.title}</Link>
          </h3>
          <p className="mt-5 text-[18px] lg:text-[19px] leading-[1.52] tracking-[-0.008em] text-foreground/85 max-w-[48ch]">{post.excerpt}</p>
          <p aria-hidden className="mt-5 text-[17px] font-medium">
            Read the essay
            <ArrowRight strokeWidth={1.5} className="inline ml-2 w-[1.1em] h-[1.1em] transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
          </p>
        </div>
        <div className="border-t border-border pt-4">
          <EssayMeta post={post} inline />
          <RelatedWork post={post} projects={projects} limit={2} />
        </div>
      </div>
    </article>
  );
}

/** Two essays beside each other, each with its picture at the side. */
export function Selection({ posts, projects }: { posts: BlogPost[]; projects: PortfolioProject[] }) {
  return (
    <div className="grid lg:grid-cols-2 gap-x-8 xl:gap-x-12">
      {posts.map((post, i) => (
        <Settle as="article" key={post.slug} delay={i * 0.1} className="group relative border-t border-border py-6 lg:pt-7 lg:pb-0 grid sm:grid-cols-[2fr_3fr] gap-x-6 xl:gap-x-7 gap-y-5">
          <div className="overflow-hidden rounded-lg bg-muted aspect-[16/10] sm:aspect-[4/5] sm:max-lg:aspect-[4/3]">
            <Cover src={post.image} sizes="(min-width: 1024px) 700px, (min-width: 640px) 60vw, 100vw" />
          </div>
          <div>
            <h3 className="text-[29px] xl:text-[34px] font-medium leading-[1.08] tracking-[-0.032em] text-balance">
              <Link to={`/blog/${post.slug}`} className={COVER_LINK}>{post.title}</Link>
            </h3>
            <p className="mt-3 text-[16px] xl:text-[17px] leading-[1.55] text-foreground/80">{post.excerpt}</p>
            <EssayMeta post={post} inline className="mt-4" />
            <RelatedWork post={post} projects={projects} />
          </div>
        </Settle>
      ))}
    </div>
  );
}
