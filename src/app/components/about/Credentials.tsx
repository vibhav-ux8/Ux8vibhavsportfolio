import { EDUCATION_NOTES } from "../../data/aboutContent";
import { EDUCATION } from "../../data/homeContent";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";

export function Credentials() {
  return (
    <section aria-labelledby="record-heading" className="pt-20 lg:pt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-x-8 gap-y-10">
        <Reveal as="header" className="lg:col-span-4">
          <h2 id="record-heading" className="text-[30px] lg:text-[38px] font-medium leading-[1.1] tracking-[-0.03em] text-balance"><Text section="record" field="heading" /></h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <ol className="border-b border-border">
            {EDUCATION.map((e, i) => (
              <li key={e.role} className="grid sm:grid-cols-[8.5rem_1fr] gap-x-6 gap-y-1 border-t border-border py-5">
                <span className="text-[16px] leading-[1.9] tabular-nums text-muted-foreground">{e.years}</span>
                <div>
                  <h3 className="text-[22px] lg:text-[24px] font-medium leading-[1.3] tracking-[-0.02em]">{e.role}</h3>
                  <p className="text-[18px] leading-[1.5]">{e.place}</p>
                  <p className="mt-1 text-[16px] leading-[1.55] text-muted-foreground">{EDUCATION_NOTES[i]}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-5 grid sm:grid-cols-[8.5rem_1fr] gap-x-6 text-[16px] leading-[1.6] text-muted-foreground">
            <span>Tools</span><span><Text section="record" field="tools" /></span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
