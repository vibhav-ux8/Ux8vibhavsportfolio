import { Link } from "react-router";
import { useCMS } from "../../contexts/CMSContext";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";

const ASPECTS = [
  { name: "Design leadership", field: "leadership" },
  { name: "Design practice", field: "practice" },
  { name: "Design research", field: "research" },
  { name: "Design education", field: "education" },
] as const;

export function Introduction() {
  const { store } = useCMS();
  const custom = store["cmsAboutProfileImage"] as string | undefined;
  return (
    <section aria-labelledby="intro-heading" className="border-t border-border py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal className="grid lg:grid-cols-12 gap-x-8 gap-y-10">
          <h2 id="intro-heading" className="lg:col-span-8 text-[34px] md:text-[48px] lg:text-[56px] font-medium leading-[1.05] tracking-[-0.035em] text-balance">
            <Text section="intro" field="heading" />
          </h2>
          <div className="lg:col-span-7 lg:row-start-2 space-y-6 text-[18px] lg:text-[20px] leading-[1.6] text-foreground/85 max-w-[62ch]">
            <p><Text section="intro" field="p1" /></p>
            <p><Text section="intro" field="p2" /></p>
            <p><Text section="intro" field="p3" /></p>
            <p className="text-[17px]">
              <Link to="/about" className="underline decoration-1 decoration-foreground/30 underline-offset-[6px] hover:decoration-foreground transition-colors duration-500">More about my background</Link>
            </p>
          </div>
          <div className="max-lg:order-first max-lg:w-[38%] max-lg:max-w-[200px] lg:col-start-10 lg:col-span-3 lg:row-start-1 lg:row-span-2 aspect-[4/5] self-end overflow-hidden rounded-lg bg-muted">
            <img
              src={custom || "/home/vibhav-kamat-960.webp"}
              srcSet={custom ? undefined : "/home/vibhav-kamat-480.webp 480w, /home/vibhav-kamat-960.webp 960w"}
              sizes="(min-width: 1024px) 280px, 200px"
              alt="Portrait of Vibhav Kamat"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-[50%_22%] grayscale"
            />
          </div>
        </Reveal>

        {/* Four aspects of one practice, held on a single line. */}
        <ul className="relative mt-16 lg:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 max-sm:pl-7">
          <li aria-hidden className="absolute bg-foreground/60 max-sm:left-[3px] max-sm:top-2 max-sm:bottom-6 max-sm:w-px sm:max-lg:hidden lg:top-[3px] lg:left-0 lg:right-0 lg:h-px" />
          {ASPECTS.map(({ name, field }, i) => (
            <Reveal as="li" delay={i * 0.1} key={field} className="relative">
              <span aria-hidden className="absolute sm:static max-sm:-left-7 max-sm:top-2 block w-[7px] h-[7px] rounded-full bg-foreground" />
              <h3 className="sm:mt-6 text-[20px] font-medium tracking-[-0.015em]">{name}</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-muted-foreground max-w-[42ch]"><Text section="intro" field={field} /></p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
