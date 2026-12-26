import { Link } from "react-router";
import { motion } from "motion/react";
import { CAREER_NOTES, NOW, STRANDS } from "../../data/aboutContent";
import { CAREER, EDUCATION } from "../../data/homeContent";
import type { PortfolioProject } from "../../data/portfolio";
import { TEXT_LINK } from "../links";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";
import { Heading } from "./Heading";

export function Evolution({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="evolution-heading" className="mt-24 lg:mt-36 border-t border-foreground pt-20 lg:pt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Heading id="evolution-heading" lead={<Text section="evolution" field="lead" />}><Text section="evolution" field="heading" /></Heading>
        <Strands />
        <ol className="mt-20 lg:mt-28 border-b border-border">
          {CAREER.map((role, i) => {
            const { field, projects: ids } = CAREER_NOTES[i];
            const own = ids.flatMap((id) => projects.find((p) => p.id === id) ?? []);
            return (
              <li key={role.years} className="border-t border-border">
                <Reveal className="grid lg:grid-cols-12 gap-x-8 gap-y-3 py-8 lg:py-11">
                  <p className="lg:col-span-4 text-[32px] lg:text-[44px] font-light leading-[1.05] tracking-[-0.035em] tabular-nums">{role.years}</p>
                  <div className="lg:col-span-8 grid lg:grid-cols-8 gap-x-8 gap-y-3">
                    <div className="lg:col-span-3">
                      <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.015em]">{role.role}</h3>
                      <p className="mt-1 text-[16px] leading-[1.5] text-muted-foreground">{role.place}<br />{role.dates}</p>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-[20px] leading-[1.3] tracking-[-0.015em]"><Text section="evolution" field={`${field}Nature`} /></p>
                      <p className="mt-2 text-[17px] leading-[1.6] text-foreground/80 max-w-[60ch]"><Text section="evolution" field={field} /></p>
                      {own.length > 0 && (
                        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[16px]">
                          {own.map((p) => <Link key={p.id} to={p.url} className={`py-1 ${TEXT_LINK}`}>{p.title}</Link>)}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const START = 2007;
const at = (year: number) => ((year - START) / (NOW - START)) * 100;
const TICKS = [2007, 2011, 2014, 2017, 2020, 2023];
const studied = EDUCATION.map((e) => e.years.split("–").map(Number)).reverse();

/** Each kind of work as a line through the years: where it began, where it is documented, where it continues. */
function Strands() {
  return (
    <Reveal as="div" className="mt-14 lg:mt-20">
      <figure>
        <div aria-hidden className="lg:grid lg:grid-cols-12 gap-x-8">
          <div className="lg:col-start-5 lg:col-span-8 relative h-6 text-[14px] tabular-nums text-muted-foreground">
            {TICKS.map((y) => <span key={y} className={`absolute ${y === START ? "" : "-translate-x-1/2"} ${y === 2014 || y === 2020 ? "max-sm:hidden" : ""}`} style={{ left: `${at(y)}%` }}>{y}</span>)}
            <span className="absolute right-0">Now</span>
          </div>
        </div>
        <ul>
          <Row name="Study" spans={studied as [number, number][]} study order={0} />
          {STRANDS.map((s, i) => <Row key={s.name} name={s.name} spans={s.spans} order={i + 1} />)}
        </ul>
        <figcaption className="mt-5 lg:grid lg:grid-cols-12 gap-x-8 text-[14px] leading-[1.5] text-muted-foreground">
          <span className="lg:col-start-5 lg:col-span-8"><Text section="evolution" field="note" /></span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

const yearOf = (y: number) => (y >= NOW ? "now" : String(Math.floor(y)));

function Row({ name, spans, order, study }: { name: string; spans: [number, number][]; order: number; study?: boolean }) {
  const first = spans[0][0];
  const open = !study && spans.some(([, end]) => end >= NOW);
  return (
    <li className="lg:grid lg:grid-cols-12 gap-x-8 items-center max-lg:pt-3 lg:h-[46px]">
      <span className={`lg:col-span-4 text-[17px] leading-[1.4] ${study ? "text-muted-foreground" : ""}`}>
        {name}
        <span className="sr-only">: {spans.map(([a, b]) => `${yearOf(a)} to ${yearOf(b)}`).join(", ")}</span>
      </span>
      <span aria-hidden className="lg:col-span-8 relative block h-7 lg:h-full">
        {TICKS.map((y) => <span key={y} className="absolute inset-y-0 w-px bg-border" style={{ left: `${at(y)}%` }} />)}
        {open && <span className="absolute top-1/2 border-t border-dotted border-foreground/80" style={{ left: `${at(first)}%`, right: 0 }} />}
        {spans.map(([a, b]) => (
          <motion.span
            key={a}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 + order * 0.08 }}
            className={`absolute top-1/2 -translate-y-1/2 origin-left ${study ? "h-px bg-foreground/50" : "h-[3px] bg-foreground"}`}
            style={{ left: `${at(a)}%`, width: `${at(b) - at(a)}%` }}
          />
        ))}
        {!study && <span className="absolute top-1/2 w-[9px] h-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground" style={{ left: `${at(first)}%` }} />}
      </span>
    </li>
  );
}
