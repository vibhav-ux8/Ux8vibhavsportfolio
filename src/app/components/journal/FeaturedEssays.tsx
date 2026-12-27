import { Link } from "react-router";
import type { BlogPost } from "../../data/blog";
import type { PortfolioProject } from "../../data/portfolio";
import { COVER_LINK } from "../links";
import { PICTURE_HOVER } from "../work/ProjectImage";
import { Reveal } from "../work/Reveal";
import { EssayMeta, RelatedWork } from "./essay";

const LIFT = "isolate overflow-hidden rounded-lg bg-muted transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-1.5 motion-reduce:transition-none";

export function LeadEssay({ post, projects }: { post: BlogPost; projects: PortfolioProject[] }) {
  return (
    <Reveal as="article" className="group relative">
      <div className={`${LIFT} aspect-[4/3] sm:aspect-[21/9]`}>
        <img src={post.image} alt="" loading="eager" decoding="async" className={`w-full h-full object-cover object-[70%_50%] ${PICTURE_HOVER}`} />
      </div>
      <div className="mt-7 lg:mt-9 grid lg:grid-cols-12 gap-x-8 gap-y-5">
        <EssayMeta post={post} className="lg:col-span-3 max-lg:order-2 lg:pt-3" />
        <div className="lg:col-span-9">
          <h2 className="text-[42px] md:text-[60px] lg:text-[80px] font-medium leading-[1] tracking-[-0.045em] text-balance">
            <Link to={`/blog/${post.slug}`} className={COVER_LINK}>{post.title}</Link>
          </h2>
          <p className="mt-6 text-[19px] lg:text-[23px] leading-[1.5] tracking-[-0.01em] text-foreground/85 max-w-[52ch]">{post.excerpt}</p>
          <div className="mt-5"><RelatedWork post={post} projects={projects} limit={2} /></div>
        </div>
      </div>
    </Reveal>
  );
}

/** Two or three essays beside each other, unequal in width and height. */
export function Selection({ posts, projects }: { posts: BlogPost[]; projects: PortfolioProject[] }) {
  const three = posts.length > 2;
  return (
    <div className="grid lg:grid-cols-12 gap-x-8 gap-y-16">
      {posts.map((post, i) => {
        const wide = !three && i === 0;
        return (
          <Reveal as="article" key={post.slug} delay={i * 0.1} className={`group relative ${three ? "lg:col-span-4" : wide ? "lg:col-span-7" : "lg:col-span-5 lg:mt-40"}`}>
            <div className={`${LIFT} aspect-[3/2] ${wide ? "lg:aspect-[16/10]" : "lg:aspect-[5/4]"}`}>
              <img src={post.image} alt="" loading="lazy" decoding="async" className={`w-full h-full object-cover ${PICTURE_HOVER}`} />
            </div>
            <h2 className={`mt-6 font-medium text-balance ${wide ? "text-[34px] lg:text-[52px] leading-[1.04] tracking-[-0.038em]" : "text-[34px] lg:text-[38px] leading-[1.08] tracking-[-0.032em]"}`}>
              <Link to={`/blog/${post.slug}`} className={COVER_LINK}>{post.title}</Link>
            </h2>
            <p className="mt-4 text-[17px] lg:text-[18px] leading-[1.58] text-foreground/80 max-w-[54ch]">{post.excerpt}</p>
            <EssayMeta post={post} className="mt-5" />
            <RelatedWork post={post} projects={projects} />
          </Reveal>
        );
      })}
    </div>
  );
}
