import type { ReactNode } from "react";
import { motion } from "motion/react";
import { CAREER, EDUCATION } from "../../data/homeContent";
import { AccentLine, RISE } from "../work/Reveal";
import { Text } from "./AboutText";
import { Portrait } from "./Portrait";

const enter = (order: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { ...RISE, delay: order * 0.1 },
});

export function AboutHero() {
  const degree = EDUCATION.find((e) => e.role.startsWith("M.Des"))!;
  const diploma = EDUCATION[0];
  return (
    <section aria-labelledby="about-heading" className="pt-28 lg:pt-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-x-8">
        {/* The name crosses into the portrait's column, above it. */}
        <motion.div {...enter(0)} className="lg:col-span-12">
          <AccentLine width={80} className="mb-6 lg:mb-8" />
          <h1 id="about-heading" className="text-[clamp(3rem,13.5vw,4rem)] md:text-[88px] lg:text-[clamp(7rem,11vw,9.5rem)] font-medium leading-[0.92] tracking-[-0.055em]">
            <Text section="hero" field="name" />
          </h1>
        </motion.div>

        <motion.div {...enter(1)} className="mt-8 lg:mt-14 lg:col-span-5 max-lg:max-w-[420px]">
          <Portrait />
        </motion.div>

        <motion.div {...enter(2)} className="mt-8 lg:mt-14 lg:col-start-7 lg:col-span-6 flex flex-col">
          <p className="text-[26px] lg:text-[34px] font-medium leading-[1.18] tracking-[-0.025em] text-balance"><Text section="hero" field="role" /></p>
          <div className="mt-6 lg:mt-8 space-y-5 text-[18px] lg:text-[20px] leading-[1.6] text-foreground/85 max-w-[58ch]">
            <p><Text section="hero" field="lead" /></p>
            <p><Text section="hero" field="intro" /></p>
          </div>
          <dl className="mt-10 lg:mt-auto lg:pt-10 grid sm:grid-cols-3 gap-x-8 gap-y-5 text-[16px] leading-[1.45]">
            <Fact term="Based in"><Text section="hero" field="location" /></Fact>
            <Fact term="Educated at">{degree.place}; {diploma.place}</Fact>
            <Fact term="Currently">{CAREER[0].role}, independent practice</Fact>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="border-t border-foreground/25 pt-3">
      <dt className="text-[15px] text-muted-foreground">{term}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
