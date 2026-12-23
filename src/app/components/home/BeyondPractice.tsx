import { Link } from "react-router";
import { motion } from "motion/react";
import type { PortfolioProject } from "../../data/portfolio";
import { INITIATIVES } from "../../data/homeContent";
import { Reveal } from "../work/Reveal";
import { Text } from "./HomeContent";

// The eight of the mark, laid on its side: inquiry on the left, formation on
// the right, and the field where they cross. Each initiative stands above its
// own column of text.
const W = 1184, CY = 150, RX = 474, RY = 118;
const COLUMN = [0.1, 0.3, 0.5, 0.7, 0.9].map((f) => f * W);
const at = (t: number) => ({ x: W / 2 + RX * Math.cos(t), y: CY + RY * Math.sin(2 * t) });
// The angle at which the curve stands over each column, choosing its lower or upper strand.
const STATIONS = [Math.PI, Math.PI - Math.acos(0.2 * W / RX), Math.PI / 2, Math.acos(0.2 * W / RX), 0].map((t, i) => ({ ...at(t), x: COLUMN[i] }));
const curve = (scale: number) =>
  Array.from({ length: 145 }, (_, i) => {
    const t = (i / 144) * Math.PI * 2;
    return `${i ? "L" : "M"}${(W / 2 + RX * scale * Math.cos(t)).toFixed(1)} ${(CY + RY * scale * Math.sin(2 * t)).toFixed(1)}`;
  }).join("");

export function BeyondPractice({ projects }: { projects: PortfolioProject[] }) {
  return (
    <section aria-labelledby="beyond-heading" className="bg-muted py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Reveal as="header" className="grid lg:grid-cols-12 gap-x-8 gap-y-6">
          <h2 id="beyond-heading" className="lg:col-span-6 text-[38px] md:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.035em] text-balance">
            <Text section="beyond" field="heading" />
          </h2>
          <p className="lg:col-start-8 lg:col-span-5 text-[18px] lg:text-[20px] leading-[1.55] text-foreground/85 max-w-[52ch] lg:pt-2"><Text section="beyond" field="lead" /></p>
        </Reveal>

        <svg viewBox={`0 0 ${W} 330`} role="img" aria-label="A figure of eight. Dharmic Futures and the Dharmic Design Pocketbook stand on the loop of inquiry, Svadharma School of Design and Ideas, Power, and Policy on the loop of formation, and Kuteeram where the two loops cross." className="mt-10 lg:mt-14 w-full h-auto overflow-visible text-foreground max-lg:hidden">
          <g fill="none" stroke="currentColor">
            {[0.55, 0.7, 0.85].map((s) => <path key={s} d={curve(s)} strokeWidth="0.8" opacity={0.12 + s * 0.2} />)}
            <motion.path d={curve(1)} strokeWidth="1.4" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: "easeInOut" }} />
            {STATIONS.map((p, i) => <path key={i} d={`M${p.x} ${p.y + 12}V330`} strokeWidth="1" opacity="0.4" strokeDasharray="1.5 4" />)}
          </g>
          {STATIONS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="7" fill="currentColor" />)}
          <g fill="currentColor" fontSize="19" textAnchor="middle">
            <text x={W * 0.27} y={CY + 6}>Inquiry</text>
            <text x={W * 0.5} y={CY - 52}>Field</text>
            <text x={W * 0.73} y={CY + 6}>Formation</text>
          </g>
        </svg>

        <SmallFigure />

        <ol className="grid lg:grid-cols-5 lg:gap-x-6 max-lg:mt-8">
          {INITIATIVES.map((item, i) => {
            const project = projects.find((p) => p.id === item.id);
            if (!project) return null;
            return (
              <Reveal as="li" delay={i * 0.1} key={item.id} className="group relative lg:text-center max-lg:grid max-lg:grid-cols-[2.25rem_1fr] max-lg:border-t max-lg:border-foreground/20 max-lg:py-6 lg:pt-4">
                <span aria-hidden className="lg:hidden text-[16px] leading-[1.9] tabular-nums text-foreground/70">{i + 1}</span>
                <div>
                  <h3 className="text-[22px] lg:text-[21px] leading-[1.2] font-medium tracking-[-0.02em] text-balance lg:min-h-[2.4em] lg:flex lg:items-end lg:justify-center">
                    <Link to={project.url} className="outline-none underline decoration-1 decoration-transparent underline-offset-[5px] group-hover:decoration-foreground transition-colors duration-500 after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-foreground">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-foreground/70 lg:min-h-[4.35em] text-balance">{item.role}</p>
                  <p className="mt-3 text-[16px] leading-[1.5]">{item.text}</p>
                  <p className="mt-2.5 text-[16px] leading-[1.5] text-foreground/70">{item.link}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <p className="mt-12 lg:mt-16 pt-6 border-t border-foreground/25 text-[16px] leading-[1.6] text-foreground/80 max-w-[72ch]"><Text section="beyond" field="note" /></p>
      </div>
    </section>
  );
}

/** The same figure for narrow screens, keyed by number to the list below it. */
function SmallFigure() {
  const spots = [Math.PI, Math.PI * 0.75, Math.PI / 2, Math.PI * 0.25, 0].map((t) => ({ x: 180 + 150 * Math.cos(t), y: 90 + 62 * Math.sin(2 * t) }));
  const path = Array.from({ length: 97 }, (_, i) => {
    const t = (i / 96) * Math.PI * 2;
    return `${i ? "L" : "M"}${(180 + 150 * Math.cos(t)).toFixed(1)} ${(90 + 62 * Math.sin(2 * t)).toFixed(1)}`;
  }).join("");
  return (
    <svg viewBox="0 0 360 180" aria-hidden className="lg:hidden mt-10 w-full max-w-[520px] mx-auto text-foreground">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.3" />
      {spots.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="12" className="fill-foreground" />
          <text x={p.x} y={p.y + 4.6} textAnchor="middle" fontSize="13" className="fill-background">{i + 1}</text>
        </g>
      ))}
      <g fill="currentColor" fontSize="14" textAnchor="middle">
        <text x="92" y="95">Inquiry</text><text x="180" y="62">Field</text><text x="268" y="95">Formation</text>
      </g>
    </svg>
  );
}
