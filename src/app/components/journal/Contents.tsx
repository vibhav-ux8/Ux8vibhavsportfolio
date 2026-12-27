import { useEffect, useState } from "react";
import type { ArticleSection } from "./ArticleBody";

/** The section being read: the last heading to have passed the top third of the window. */
function useCurrentSection(sections: ArticleSection[]) {
  const [current, setCurrent] = useState<string>();
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const passed = sections.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 3);
      setCurrent(passed[passed.length - 1]?.id);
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
  }, [sections]);
  return current;
}

/** An article's sections: beside the text on wide screens, folded above it on narrow ones. */
export function Contents({ sections }: { sections: ArticleSection[] }) {
  const current = useCurrentSection(sections);
  const list = (
    <ol>
      {sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            aria-current={current === s.id ? "location" : undefined}
            className={`block border-l py-1.5 pl-4 text-[16px] leading-[1.4] transition-colors duration-500 ${current === s.id ? "border-foreground text-foreground font-medium" : "border-border text-muted-foreground hover:text-foreground"}`}
          >
            {s.title}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <>
      <nav aria-label="In this article" className="hidden lg:block sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto">{list}</nav>
      <details className="lg:hidden border-y border-border">
        <summary className="cursor-pointer py-4 text-[17px] font-medium">In this article</summary>
        <nav aria-label="In this article" className="pb-5">{list}</nav>
      </details>
    </>
  );
}
