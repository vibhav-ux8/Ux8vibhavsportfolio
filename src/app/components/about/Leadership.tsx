import { LEADERSHIP } from "../../data/aboutContent";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";

export function Leadership() {
  return (
    // The site's own dark palette in both themes, as on the Home and Work pages.
    <section aria-labelledby="leadership-heading" className="dark bg-background text-foreground mt-24 lg:mt-36 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 lg:grid lg:grid-cols-12 gap-x-8">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <h2 id="leadership-heading" className="text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em] text-balance"><Text section="leadership" field="heading" /></h2>
            <p className="mt-7 text-[19px] lg:text-[21px] leading-[1.55] text-foreground/85 max-w-[42ch]"><Text section="leadership" field="lead" /></p>
          </Reveal>
        </div>
        <div className="lg:col-start-7 lg:col-span-6 max-lg:mt-14">
          <ul>
            {LEADERSHIP.map((item) => (
              <Reveal as="li" key={item} className="border-t border-foreground/25 pt-5 pb-10">
                <h3 className="text-[24px] lg:text-[28px] font-medium leading-[1.2] tracking-[-0.022em]"><Text section="leadership" field={`${item}Title`} /></h3>
                <p className="mt-3 text-[17px] lg:text-[18px] leading-[1.62] text-foreground/80 max-w-[60ch]"><Text section="leadership" field={item} /></p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="border-t border-foreground pt-5 grid sm:grid-cols-2 gap-x-8 gap-y-8">
            {(["mine", "ours"] as const).map((side) => (
              <div key={side}>
                <h3 className="text-[18px] font-medium"><Text section="leadership" field={`${side}Title`} /></h3>
                <p className="mt-2 text-[16px] leading-[1.6] text-foreground/75"><Text section="leadership" field={side} /></p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
