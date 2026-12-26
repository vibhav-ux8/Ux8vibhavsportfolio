import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { STAGES } from "../../data/aboutContent";
import { Reveal } from "../work/Reveal";
import { Text } from "./AboutText";
import { Heading } from "./Heading";

type Mode = "exploratory" | "consequential";
const MODES: { id: Mode; label: string }[] = [
  { id: "exploratory", label: "Exploratory work" },
  { id: "consequential", label: "High-stakes work" },
];

// Six stages around a circle. The outline swells towards the stages a project
// leans on, and the lines inside it settle back into a plain circle: the same
// cycle under every project, whatever its weight.
const SIZE = 640, C = SIZE / 2, R = 232;
const angle = (stage: number) => ((stage * 60 - 90) * Math.PI) / 180;

function radius(mode: Mode, turn: number) {
  const s = ((turn % 6) + 6) % 6;
  const i = Math.floor(s), ease = (1 - Math.cos((s - i) * Math.PI)) / 2;
  const from = STAGES[i][mode], to = STAGES[(i + 1) % 6][mode];
  return from + (to - from) * ease;
}

function outline(mode: Mode, scale: number) {
  const steps = 120;
  return Array.from({ length: steps }, (_, k) => {
    const turn = (k / steps) * 6;
    const r = R * scale * (0.62 + (radius(mode, turn) - 0.62) * scale);
    return `${k ? "L" : "M"}${(C + r * Math.cos(angle(turn))).toFixed(1)} ${(C + r * Math.sin(angle(turn))).toFixed(1)}`;
  }).join("") + "Z";
}

const RINGS = Array.from({ length: 17 }, (_, i) => 0.2 + i * 0.05);

export function Method() {
  const [mode, setMode] = useState<Mode>("exploratory");
  const transition = { duration: useReducedMotion() ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] as const };
  return (
    <section aria-labelledby="method-heading" className="bg-muted py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <Heading id="method-heading" lead={<Text section="method" field="lead" />}><Text section="method" field="heading" /></Heading>

        <div className="mt-12 lg:mt-20 grid lg:grid-cols-12 gap-x-8 gap-y-12">
          <Reveal className="lg:col-span-6">
            <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`Six stages in a cycle: ${STAGES.map((s) => s.name.toLowerCase()).join(", ")}. In exploratory work the outline swells towards building and observation; in high-stakes work towards inquiry, framing and evaluation.`} className="w-full h-auto max-lg:max-w-[460px] mx-auto text-foreground overflow-visible">
              <g fill="none" stroke="currentColor">
                {RINGS.map((s, i) => (
                  <motion.path key={i} initial={false} animate={{ d: outline(mode, s) }} transition={transition} strokeWidth={i === RINGS.length - 1 ? 1.5 : 0.75} opacity={i === RINGS.length - 1 ? 1 : 0.16 + i * 0.02} />
                ))}
              </g>
              {STAGES.map((stage, i) => {
                const r = R * STAGES[i][mode], x = C + r * Math.cos(angle(i)), y = C + r * Math.sin(angle(i));
                const label = { x: C + (R + 48) * Math.cos(angle(i)), y: C + (R + 48) * Math.sin(angle(i)) };
                return (
                  <g key={stage.field}>
                    <motion.line x1={label.x + (x - label.x) * 0.24} y1={label.y + (y - label.y) * 0.24} initial={false} animate={{ x2: x, y2: y }} transition={transition} stroke="currentColor" strokeDasharray="1.5 4" opacity="0.45" />
                    <motion.circle r="7" initial={false} animate={{ cx: x, cy: y }} transition={transition} stroke="currentColor" strokeWidth="1.5" className={stage.core ? "fill-foreground" : "fill-muted"} />
                    <text x={label.x} y={label.y + 9} textAnchor="middle" fontSize="27" className="fill-foreground tabular-nums">{i + 1}</text>
                  </g>
                );
              })}
            </svg>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-start-8 lg:col-span-5">
            <div role="group" aria-label="Show the method for" className="flex gap-7 border-b border-foreground/25">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={mode === m.id}
                  onClick={() => setMode(m.id)}
                  className={`relative py-3 text-[17px] transition-colors duration-500 after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-foreground after:origin-left after:transition-transform after:duration-700 motion-reduce:after:transition-none ${mode === m.id ? "text-foreground after:scale-x-100" : "text-foreground/65 hover:text-foreground after:scale-x-0"}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            {/* Both texts keep their place, so the list below never jumps. */}
            <div className="mt-5 grid text-[18px] leading-[1.6]">
              {MODES.map((m) => (
                <p key={m.id} aria-hidden={mode !== m.id} className={`[grid-area:1/1] transition-opacity duration-700 ${mode === m.id ? "opacity-100" : "opacity-0"}`}>
                  <Text section="method" field={m.id} />
                </p>
              ))}
            </div>
            <ol className="mt-8 border-b border-foreground/20">
              {STAGES.map((stage, i) => (
                <li key={stage.field} className="grid grid-cols-[2rem_1fr] sm:grid-cols-[2rem_8rem_1fr] gap-x-3 border-t border-foreground/20 py-3.5">
                  <span aria-hidden className="text-[17px] leading-[1.5] tabular-nums text-foreground/70">{i + 1}</span>
                  <h3 className="text-[18px] font-medium leading-[1.45]">{stage.name}</h3>
                  <p className="max-sm:col-start-2 text-[16px] leading-[1.55] text-foreground/80"><Text section="method" field={stage.field} /></p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[15px] leading-[1.6] text-foreground/75">
              Filled points mark the cycle I began with. <Text section="method" field="note" />
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
