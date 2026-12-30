import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { RISE } from "../work/Reveal";
import { ARCHIVE_SEARCH } from "./Archive";

export interface PageSection {
  id: string;
  label: string;
  count?: number;
}

/** The section being read: the last one whose top has passed under the bar. */
function useCurrentSection(sections: PageSection[]) {
  const [current, setCurrent] = useState(sections[0]?.id);
  const ids = sections.map((s) => s.id).join(" ");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const all = ids.split(" ");
      const passed = all.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 200);
      setCurrent(passed[passed.length - 1] ?? all[0]);
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ids]);
  return current;
}

/** Stays below the site header, as the Work page's view selector does. */
export function SectionNav({ sections }: { sections: PageSection[] }) {
  const current = useCurrentSection(sections);

  // On narrow screens the row scrolls sideways; keep the current section in it.
  const row = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const item = row.current?.querySelector<HTMLElement>("[aria-current]");
    if (item) row.current!.scrollTo({ left: item.offsetLeft - 24 });
  }, [current]);

  return (
    <nav aria-label="Sections of this page" className="sticky top-20 z-40 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-stretch justify-between gap-5">
        <ul ref={row} className="relative -ml-6 pl-6 lg:ml-0 lg:pl-0 flex gap-6 lg:gap-9 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map(({ id, label, count }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={current === id ? "location" : undefined}
                className={`relative block py-3.5 lg:py-4 text-[15px] lg:text-[17px] leading-[1.5] whitespace-nowrap transition-colors duration-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground ${current === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {label}
                {count !== undefined && <>{" "}<span className="ml-0.5 text-[13px] tabular-nums text-muted-foreground">{count}<span className="sr-only"> articles</span></span></>}
                {current === id && <motion.span aria-hidden layoutId="writing-section" transition={RISE} className="absolute inset-x-0 bottom-0 h-[2px] bg-foreground" />}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#archive"
          onClick={(e) => {
            // Following the link itself would take the focus away from the field, and
            // typing would stop a smooth scroll halfway.
            e.preventDefault();
            document.getElementById(ARCHIVE_SEARCH)?.focus({ preventScroll: true });
            document.getElementById("archive")?.scrollIntoView({ behavior: "instant" });
          }}
          className="shrink-0 flex items-center gap-2 max-sm:border-l max-sm:border-border max-sm:pl-5 text-[15px] lg:text-[17px] text-muted-foreground hover:text-foreground transition-colors duration-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
        >
          <Search aria-hidden size={17} strokeWidth={1.6} />
          <span className="max-sm:sr-only">Search</span>
        </a>
      </div>
    </nav>
  );
}
