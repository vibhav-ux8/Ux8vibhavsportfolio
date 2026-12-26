import type { ReactNode } from "react";
import { Link } from "react-router";
import { EDUCATION } from "../../data/homeContent";
import { TEXT_LINK } from "../links";
import { PICTURE_HOVER } from "../work/ProjectImage";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";

const [diploma, masters, bachelors] = EDUCATION;

export function Formation() {
  return (
    <section aria-labelledby="formation-heading" className="mt-24 lg:mt-36 border-t border-border pt-20 lg:pt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header">
          <h2 id="formation-heading" className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em] text-balance max-w-[14ch]">
            <Text section="formation" field="heading" />
          </h2>
        </Reveal>

        <div className="mt-12 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-10">
          <Reveal className="lg:col-span-5 space-y-5 text-[18px] lg:text-[20px] leading-[1.6] text-foreground/85">
            <h3 className="text-[24px] lg:text-[28px] font-medium leading-[1.2] tracking-[-0.02em] text-foreground"><Text section="formation" field="goaTitle" /></h3>
            <p><Text section="formation" field="goa1" /></p>
            <p><Text section="formation" field="goa2" /></p>
          </Reveal>
          <Reveal as="div" delay={0.1} className="lg:col-start-7 lg:col-span-6 lg:pt-2">
            <figure className="group">
              <div className="overflow-hidden rounded-lg bg-muted aspect-[4/3]">
                <img src="/blog/designing-from-our-own-ground/cover.jpg" alt="Illustration of a Goan temple at dusk, with a white lamp-tower whose ledges are lit" loading="lazy" decoding="async" className={`w-full h-full object-cover object-[100%_50%] ${PICTURE_HOVER}`} />
              </div>
              <figcaption className="mt-2 text-[14px] leading-[1.5] text-muted-foreground">
                The lamp-tower, in a conceptual illustration from <Link to="/blog/designing-from-our-own-ground" className={`text-foreground ${TEXT_LINK}`}>Designing from Our Own Ground</Link>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Three places of study on one line, unevenly weighted as they were in life. */}
        <ol className="mt-16 lg:mt-24 grid lg:grid-cols-12 gap-x-8 gap-y-12">
          <Study years={bachelors.years} title={<Text section="formation" field="gcaTitle" />} className="lg:col-span-3">
            <Text section="formation" field="gca" />
          </Study>
          <Study years={masters.years} title={<Text section="formation" field="nidTitle" />} className="lg:col-span-5" delay={0.1}>
            <Text section="formation" field="nid" />
          </Study>
          <Study years={diploma.years} title={<Text section="formation" field="rashtramTitle" />} className="lg:col-span-4" delay={0.2}>
            <Text section="formation" field="rashtram" />
          </Study>
        </ol>

        <Reveal className="mt-16 lg:mt-24 lg:grid lg:grid-cols-12 gap-x-8">
          <p className="lg:col-start-4 lg:col-span-9 text-[24px] md:text-[30px] lg:text-[38px] leading-[1.3] tracking-[-0.022em] text-pretty">
            <Text section="formation" field="closing" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Study({ years, title, children, className, delay }: { years: string; title: ReactNode; children: ReactNode; className: string; delay?: number }) {
  return (
    <Reveal as="li" delay={delay} className={`border-t border-foreground/60 pt-4 ${className}`}>
      <p className="text-[16px] tabular-nums text-muted-foreground">{years}</p>
      <h3 className="mt-1 text-[21px] lg:text-[23px] font-medium leading-[1.25] tracking-[-0.018em]">{title}</h3>
      <p className="mt-3 text-[17px] leading-[1.6] text-foreground/80 max-w-[60ch]">{children}</p>
    </Reveal>
  );
}
