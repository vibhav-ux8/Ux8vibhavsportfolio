import { CAREER, EDUCATION } from "../../data/homeContent";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";

export function Record() {
  return (
    <section aria-labelledby="record-heading" className="border-t border-border py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-x-8 gap-y-10">
        <Reveal as="header" className="lg:col-span-4">
          <h2 id="record-heading" className="text-[30px] lg:text-[38px] font-medium leading-[1.1] tracking-[-0.03em] text-balance"><Text section="record" field="heading" /></h2>
          <p className="mt-5 text-[17px] leading-[1.6] text-muted-foreground max-w-[36ch]"><Text section="record" field="lead" /></p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <h3 className="text-[17px] font-medium pb-4">Practice</h3>
          <Entries items={CAREER} />
          <h3 className="mt-12 text-[17px] font-medium pb-4">Education</h3>
          <Entries items={EDUCATION} />
        </Reveal>
      </div>
    </section>
  );
}

function Entries({ items }: { items: { years: string; role: string; place: string; text?: string }[] }) {
  return (
    <ol className="border-b border-border">
      {items.map((item) => (
        <li key={item.years + item.role} className="grid sm:grid-cols-[8.5rem_1fr] gap-x-6 border-t border-border py-4">
          <span className="text-[16px] leading-[1.6] tabular-nums text-muted-foreground">{item.years}</span>
          <div>
            <p className="text-[18px] leading-[1.45]"><span className="font-medium">{item.role}</span>, {item.place}</p>
            {item.text && <p className="mt-1 text-[16px] leading-[1.55] text-muted-foreground max-w-[60ch]">{item.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
