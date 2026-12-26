import type { ReactNode } from "react";
import { Reveal } from "../work/Reveal";

/** A section's title on the left and its opening sentence on the right, as on the homepage. */
export function Heading({ id, children, lead }: { id: string; children: ReactNode; lead?: ReactNode }) {
  return (
    <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-5">
      <h2 id={id} className="lg:col-span-7 lg:pr-10 text-[36px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em] text-balance">
        {children}
      </h2>
      {lead && <p className="lg:col-start-8 lg:col-span-5 text-[18px] lg:text-[20px] leading-[1.55] text-foreground/80 max-w-[52ch] lg:pt-2">{lead}</p>}
    </Reveal>
  );
}
