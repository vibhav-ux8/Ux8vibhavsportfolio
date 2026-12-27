import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowDown } from "lucide-react";
import { DOMAINS, domainUrl, type DomainId, type PortfolioProject } from "../../data/portfolio";
import { DOMAIN_PLATE_GREY, WorkImage } from "./ProjectImage";
import { Reveal } from "./Reveal";

// Predict's vocabulary of evidence, redrawn from its case study: kinds of
// evidence across, levels of risk down.
const RISK = ["#f4431f", "#db7a00", "#1f9148", "#a5a5a5", "#111111"];
const GLYPHS: ReactNode[] = [
  <path key="person" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8c0-4 4-6 8-6s8 2 8 6Z" />,
  <path key="organisation" d="M4 4h16v16H4Z" />,
  <circle key="event" cx="12" cy="12" r="8" />,
  <path key="place" fillRule="evenodd" d="M12 2c-4 0-7 3-7 7 0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />,
  <path key="message" d="M3 4h18v13H8l-5 4Z" />,
  <path key="leads" d="M12 3 22 20H2Z" />,
];

export function EvidenceMatrix() {
  return (
    <svg viewBox="0 0 312 264" preserveAspectRatio="xMidYMid slice" aria-hidden className="w-full h-full bg-[#fdf6da]">
      {RISK.map((fill, row) =>
        GLYPHS.map((glyph, col) => (
          <g key={`${row}-${col}`} fill={fill} transform={`translate(${24 + col * 48} ${24 + row * 48})`}>
            {glyph}
          </g>
        )),
      )}
    </svg>
  );
}

// The three fields that meet in each platform of this domain, as Kavach's case
// study draws them.
export function MeetingFields() {
  return (
    <svg viewBox="0 0 220 380" preserveAspectRatio="xMidYMid slice" aria-hidden className="w-full h-full bg-[#080f1e]">
      <g fill="#0a1a7a" fillOpacity="0.38" stroke="#b9c2ea" strokeWidth="1.2" strokeDasharray="1.5 3">
        <circle cx="128" cy="128" r="86" />
        <circle cx="44" cy="212" r="86" />
        <circle cx="158" cy="250" r="86" />
      </g>
      <path d="M104 198c52-6 44-118 124-116" fill="none" stroke="#b9c2ea" strokeWidth="1.4" />
      <circle cx="104" cy="198" r="4" fill="#e3e7fa" />
    </svg>
  );
}

// Each domain is a pair of details from its own projects. The proportions
// alternate, so the four plates read as one set.
const PLATES: Record<DomainId, { wide: ReactNode; narrow: ReactNode; flip?: boolean; caption: string }> = {
  technology: {
    wide: <EvidenceMatrix />,
    narrow: <MeetingFields />,
    caption: "Details from Predict and Kavach",
  },
  society: {
    wide: <WorkImage name="plate-elements" sizes="(min-width: 768px) 32vw, 64vw" eager position="50% 40%" />,
    narrow: <WorkImage name="plate-laterite" sizes="(min-width: 768px) 18vw, 36vw" eager />,
    flip: true,
    caption: "Details from Kuteeram: five elements, laterite",
  },
  culture: {
    wide: <WorkImage name="bharat-fabric-atlas" sizes="(min-width: 768px) 32vw, 64vw" position="60% 60%" />,
    narrow: <WorkImage name="plate-joint" sizes="(min-width: 768px) 18vw, 36vw" />,
    flip: true,
    caption: "Details from Bharat Fabric Atlas and The Vyāsa Table",
  },
  philosophy: {
    wide: <WorkImage name="dharmic-futures" sizes="(min-width: 768px) 32vw, 64vw" />,
    narrow: <WorkImage name="svadharma-school-of-design" sizes="(min-width: 768px) 18vw, 36vw" position="48% 50%" />,
    caption: "Details from Dharmic Futures and Svadharma Design Programme (generated image)",
  },
};

export function DomainIndex({ projects }: { projects: PortfolioProject[] }) {
  return (
    <ul className="grid md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-16 lg:gap-y-24">
      {DOMAINS.map((domain, index) => {
        const count = projects.filter((p) => p.domain === domain.id).length;
        const plate = PLATES[domain.id];
        return (
          <Reveal as="li" key={domain.id} delay={(index % 2) * 0.1} className="group relative">
            <div
              className={`isolate grid gap-1 aspect-[16/10] overflow-hidden rounded-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:-translate-y-1.5 motion-reduce:transition-none ${plate.flip ? "grid-cols-[36fr_64fr]" : "grid-cols-[64fr_36fr]"}`}
            >
              {[plate.wide, plate.narrow].map((detail, i) => (
                <div key={i} className={`overflow-hidden min-w-0 min-h-0 ${DOMAIN_PLATE_GREY} ${plate.flip && i === 0 ? "order-2" : ""}`}>
                  <div className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none">
                    {detail}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[12px] leading-[1.5] text-muted-foreground">{plate.caption}</p>
            <div className="mt-5 grid grid-cols-[2.5rem_1fr] lg:grid-cols-[3.5rem_1fr]">
              <span aria-hidden className="text-[15px] leading-[2.1] text-muted-foreground tabular-nums">{domain.number}</span>
              <div>
                <h3 className="text-[25px] lg:text-[32px] font-medium leading-[1.15] tracking-[-0.025em] text-balance">
                  <Link
                    to={domainUrl(domain.id)}
                    className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-foreground"
                  >
                    {domain.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[17px] leading-[1.5] text-muted-foreground max-w-[40ch]">{domain.statement}</p>
                <p className="mt-4 flex items-center gap-2 text-[15px] font-medium">
                  <span className="underline decoration-foreground/25 underline-offset-[6px] transition-colors duration-500 group-hover:decoration-foreground">
                    {count} projects
                  </span>
                  <ArrowDown aria-hidden size={16} strokeWidth={1.75} className="transition-transform duration-500 group-hover:translate-y-1 motion-reduce:transition-none" />
                </p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
