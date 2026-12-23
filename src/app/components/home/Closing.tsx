import { Link } from "react-router";
import { ENGAGEMENTS } from "../../data/homeContent";
import { Reveal } from "../work/Reveal";
import { PROFILES } from "./Hero";
import { Text } from "./HomeContent";

export function Closing() {
  const link = "underline decoration-1 decoration-foreground/30 underline-offset-[6px] hover:decoration-foreground transition-colors duration-500";
  return (
    <section aria-labelledby="closing-heading" className="border-t border-foreground pt-20 lg:pt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal><h2 id="closing-heading" className="text-[40px] md:text-[64px] lg:text-[84px] font-medium leading-[1] tracking-[-0.045em] max-w-[12ch]">
          <Text section="closing" field="heading" />
        </h2></Reveal>
        <Reveal delay={0.1} className="mt-12 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-12">
          <div className="lg:col-span-6">
            <p className="text-[19px] lg:text-[21px] leading-[1.55] text-foreground/85 max-w-[44ch]"><Text section="closing" field="lead" /></p>
            <p className="mt-8">
              <a href="mailto:vibhav.ux8@gmail.com" className={`text-[22px] sm:text-[28px] lg:text-[32px] font-medium tracking-[-0.025em] ${link}`}>vibhav.ux8@gmail.com</a>
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-7 text-[17px]">
              {PROFILES.map((p) => (
                <li key={p.label}><a href={p.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center min-h-11 ${link}`}>{p.label}</a></li>
              ))}
              <li><Link to="/contact" className={`inline-flex items-center min-h-11 ${link}`}>Contact page</Link></li>
            </ul>
          </div>
          <ul className="lg:col-start-8 lg:col-span-5 border-b border-border">
            {ENGAGEMENTS.map((e) => <li key={e} className="border-t border-border py-3 text-[18px] leading-[1.5]">{e}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
