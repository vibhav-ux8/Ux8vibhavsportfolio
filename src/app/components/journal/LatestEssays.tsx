import { Link } from "react-router";
import type { BlogPost } from "../../data/blog";
import { COVER_LINK } from "../links";
import { Cover } from "./Cover";
import { EssayMeta } from "./essay";
import { Settle } from "./Settle";

/** The newest essays, three to a row. On phones each folds to a line with a small picture. */
export function LatestEssays({ posts }: { posts: BlogPost[] }) {
  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 sm:gap-y-10 lg:gap-y-12">
      {posts.map((post, i) => (
        <Settle as="li" key={post.slug} delay={(i % 3) * 0.08}>
          <EssayCard post={post} />
        </Settle>
      ))}
    </ol>
  );
}

export function EssayCard({ post, from }: { post: BlogPost; from?: string }) {
  return (
    <article className="group relative h-full border-t border-border pt-4 max-sm:pb-5 max-sm:grid max-sm:grid-cols-[1fr_7rem] max-sm:gap-x-5">
      <div className="overflow-hidden rounded-lg bg-muted aspect-square sm:aspect-[16/10] max-sm:order-2">
        <Cover src={post.image} sizes="(min-width: 1024px) 550px, (min-width: 640px) 70vw, 262px" />
      </div>
      <div className="sm:mt-5">
        <h3 className="text-[21px] sm:text-[25px] font-medium leading-[1.16] tracking-[-0.026em] text-balance [overflow-wrap:break-word]">
          <Link to={`/blog/${post.slug}`} state={from ? { from } : undefined} className={COVER_LINK}>{post.title}</Link>
        </h3>
        <p className="max-sm:hidden mt-2.5 text-[16px] leading-[1.55] text-foreground/80">{post.excerpt}</p>
        <EssayMeta post={post} inline className="mt-2 sm:mt-3.5" />
      </div>
    </article>
  );
}
