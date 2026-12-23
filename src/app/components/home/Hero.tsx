import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { LinkedinLogo, MediumLogo, XLogo } from "@phosphor-icons/react";
import { AccentLine, RISE } from "../work/Reveal";
import { EmergenceField } from "./EmergenceField";
import { Text } from "./HomeContent";

export const PROFILES = [
  { href: "https://www.linkedin.com/in/vibhav-kamat-504460153/", label: "LinkedIn", Icon: LinkedinLogo },
  { href: "https://medium.com/@vibhav.ux8", label: "Medium", Icon: MediumLogo },
  { href: "https://x.com/vibhav_ux8", label: "X", Icon: XLogo },
];

const enter = (order: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { ...RISE, delay: order * 0.1 },
});

export function Hero() {
  return (
    <section aria-labelledby="home-heading" className="relative pt-20 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 lg:min-h-[min(calc(100svh-5rem),820px)] flex flex-col">
        <EmergenceField className="max-lg:relative max-lg:order-2 max-lg:h-[92vw] max-lg:max-h-[560px] max-lg:mt-4 lg:absolute lg:right-20 lg:top-24 lg:bottom-4 lg:w-[47%]" />

        {/* The text stands clear of the figure: headline beside its upper loop, statement beside its lower one. */}
        <div className="relative pt-10 lg:pt-14 lg:pointer-events-none">
          <motion.div {...enter(0)} className="max-w-[26rem]">
            <AccentLine width={80} className="mb-6 lg:mb-8" />
            <p className="text-[26px] lg:text-[30px] font-medium leading-[1.15] tracking-[-0.025em]"><Text section="hero" field="name" /></p>
            <p className="mt-2 text-[16px] lg:text-[17px] leading-[1.5] text-muted-foreground"><Text section="hero" field="role" /></p>
          </motion.div>
          <h1 id="home-heading" className="mt-10 lg:mt-12 text-[clamp(1.75rem,9.1vw,5rem)] lg:text-[clamp(3.6rem,5.5vw,5rem)] font-medium leading-[1.02] tracking-[-0.045em]">
            {(["line1", "line2", "line3"] as const).map((field, i) => (
              <motion.span key={field} {...enter(1 + i)} className="block"><Text section="hero" field={field} />{" "}</motion.span>
            ))}
          </h1>
        </div>

        <motion.div {...enter(4)} className="relative max-lg:order-3 max-lg:pb-10 lg:mt-auto lg:pt-10 lg:pb-16 lg:max-w-[31rem]">
          <p className="text-[19px] lg:text-[21px] leading-[1.5] text-foreground/80 text-pretty"><Text section="hero" field="statement" /></p>
          <div className="mt-7 flex flex-wrap items-center gap-x-9 gap-y-3">
            <Link to="/work" className="group inline-flex items-center gap-2.5 min-h-11 text-[17px] font-medium underline decoration-1 decoration-foreground/40 underline-offset-[7px] hover:decoration-foreground transition-colors duration-500">
              <Text section="hero" field="work" />
              <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="transition-transform duration-500 group-hover:translate-x-1 motion-reduce:transition-none" />
            </Link>
            <Link to="/about" className="inline-flex items-center min-h-11 text-[17px] text-foreground/75 underline decoration-1 decoration-foreground/25 underline-offset-[7px] hover:text-foreground hover:decoration-foreground transition-colors duration-500">
              <Text section="hero" field="about" />
            </Link>
          </div>
        </motion.div>

        <ul aria-label="Profiles" className="max-lg:order-4 max-lg:pb-12 max-lg:-ml-3 flex lg:flex-col lg:absolute lg:right-9 lg:top-1/2 lg:-translate-y-1/2">
          {PROFILES.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Vibhav Kamat on ${label}`} title={label}
                className="w-12 h-12 lg:h-14 flex items-center justify-center text-foreground/75 hover:text-foreground hover:scale-110 transition duration-500 motion-reduce:transform-none">
                <Icon aria-hidden size={25} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
