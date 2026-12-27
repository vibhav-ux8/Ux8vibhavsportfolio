import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { INDEPENDENT_INITIATIVES, type InitiativeId } from "../../data/independentInitiatives";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";
import { LivingArt } from "./initiatives/LivingArt";

// Each tile keeps its own ground in both themes. These colours match the ground
// each drawing paints, so nothing flashes before it starts.
const GROUND: Record<InitiativeId, string> = {
  dharmic: "bg-[#05060d]",
  srujanalaya: "bg-[#2a080a]",
  svadharma: "bg-[#07251f]",
};

/** Three initiatives beyond the portfolio, each a drawing that never repeats. */
export function IndependentInitiatives() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="initiatives-heading" className="pb-20 lg:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5 lg:items-end border-t border-foreground pt-6 lg:pt-8">
          <h2 id="initiatives-heading" className="lg:col-span-7 text-[34px] md:text-[48px] lg:text-[56px] font-medium leading-[1.05] tracking-[-0.035em]">
            <Text section="initiatives" field="heading" />
          </h2>
          <p className="lg:col-span-5 text-[18px] lg:text-[20px] leading-[1.5] text-muted-foreground max-w-[48ch] lg:pb-1"><Text section="initiatives" field="lead" /></p>
        </Reveal>

        <ul className="mt-10 lg:mt-14 grid md:grid-cols-3 gap-3 lg:gap-4">
          {INDEPENDENT_INITIATIVES.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.1}>
              <Tile item={item} paused={paused} />
            </Reveal>
          ))}
        </ul>

        <div className="flex justify-end motion-reduce:hidden">
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Play the drawings’ motion" : "Pause the drawings’ motion"}
            className="-mr-3 w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-500"
          >
            {paused ? <Play aria-hidden size={15} strokeWidth={1.5} /> : <Pause aria-hidden size={15} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </section>
  );
}

function Tile({ item, paused }: { item: (typeof INDEPENDENT_INITIATIVES)[number]; paused: boolean }) {
  const tile = useRef<HTMLElement>(null);
  const { id, title, line, url } = item;
  return (
    <article
      ref={tile}
      className={`group @container relative isolate flex flex-col justify-end overflow-hidden rounded-lg aspect-[4/5] md:aspect-[9/16] lg:aspect-[8/11] ${GROUND[id]} text-[#f4efe4] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-foreground`}
    >
      <LivingArt id={id} tile={tile} paused={paused} />
      {url && <Arrow />}
      {/* Not positioned, so that the title's link can cover the whole tile. */}
      <div className="p-[7cqw]">
        <h3 className="text-[10.6cqw] font-medium leading-[1.02] tracking-[-0.04em]">
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="outline-none after:absolute after:inset-0 after:content-['']">
              <Title lines={title} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <Title lines={title} />
          )}
        </h3>
        {/* Room for the longest line, so the three titles share a baseline. */}
        <p className="mt-[3.4cqw] text-[16px] md:max-lg:text-[14px] lg:text-[17px] leading-[1.4] min-h-[2.8em] md:max-lg:min-h-[4.2em] tracking-[-0.01em] text-[#f4efe4]/85 text-pretty">{line}</p>
      </div>
    </article>
  );
}

const Title = ({ lines }: { lines: string[] }) => (
  <>{lines.map((text, i) => <span key={text} className="block whitespace-nowrap">{text}{i < lines.length - 1 && " "}</span>)}</>
);

const Arrow = () => (
  <svg
    aria-hidden
    viewBox="0 0 28 28"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    className="absolute top-[7cqw] right-[7cqw] w-[26px] lg:w-7 opacity-80 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-within:opacity-100 motion-reduce:transition-none"
  >
    <path d="M5 23 23 5M9 5h14v14" />
  </svg>
);
