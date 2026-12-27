import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { COVER_LINK } from "./links";
import { Reveal } from "./work/Reveal";

/** The way on from the end of a page: a few large links, held by fine rules. */
export function Onward({ label, links }: { label: string; links: { to: string; title: string; text?: ReactNode }[] }) {
  return (
    <nav aria-label={label} className="mt-24 lg:mt-36 max-w-7xl mx-auto px-6 lg:px-12">
      <ul className="grid lg:grid-cols-3 gap-x-8">
        {links.map(({ to, title, text }, i) => (
          <Reveal as="li" delay={i * 0.1} key={to} className="group relative border-t border-foreground pt-5 pb-9">
            <p className="flex items-start justify-between gap-4 text-[26px] lg:text-[30px] font-medium leading-[1.15] tracking-[-0.028em]">
              <Link to={to} className={COVER_LINK}>{title}</Link>
              <ArrowRight aria-hidden size={24} strokeWidth={1.4} className="shrink-0 mt-1 transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
            </p>
            {text && <p className="mt-2 text-[17px] leading-[1.55] text-muted-foreground max-w-[34ch]">{text}</p>}
          </Reveal>
        ))}
      </ul>
    </nav>
  );
}
