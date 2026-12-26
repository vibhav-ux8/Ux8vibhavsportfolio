import type { ReactNode } from "react";
import type { DisciplineId } from "../../data/portfolio";

// One figure per discipline, all drawn with the same means: lines, arcs and
// points on a 120-unit square. The line enters each figure at the left and
// leaves at the right at the same height, so a row of them is a single thread.

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const dim = { opacity: 0.42 };

export const FIGURES: Record<DisciplineId, ReactNode> = {
  // A frame inside a frame, and the point the eye settles on.
  "ui-ux": (
    <>
      <path d="M0 60H18V22H102V98H18V60M102 60H120" />
      <path d="M18 36H102M40 36V98" style={dim} />
      <path d="M40 60H66" /><circle cx="70" cy="60" r="4" fill="currentColor" stroke="none" />
    </>
  ),
  // A solid, seen from its corner.
  "product-design": (
    <>
      <path d="M0 60H22M98 60H120M60 16 98 38V82L60 104 22 82V38Z" />
      <path d="M60 60 98 38M60 60V104M60 60 22 38" />
      <path d="M60 60 22 82M60 60V16M60 60 98 82" strokeDasharray="1.5 3.5" style={dim} />
    </>
  ),
  // Tone made from line.
  "visual-design": (
    <>
      <path d="M0 60H20M100 60H120" /><circle cx="60" cy="60" r="40" />
      {range(12).map((i) => {
        const y = 60 + i * 3.35, half = Math.sqrt(1600 - (y - 60) ** 2);
        return <path key={i} d={`M${60 - half} ${y}H${60 + half}`} strokeWidth={0.5 + i * 0.17} />;
      })}
    </>
  ),
  // Many routes considered, one taken.
  "strategic-design": (
    <>
      {[14, 29, 44, 76, 91, 106].map((y) => <path key={y} d={`M10 60C34 60 34 ${y} 60 ${y}S86 60 110 60`} style={dim} />)}
      <path d="M0 60H120" strokeWidth="1.8" />
      <circle cx="10" cy="60" r="3.2" fill="currentColor" stroke="none" /><circle cx="110" cy="60" r="3.2" fill="currentColor" stroke="none" />
    </>
  ),
  // A path found through a field of data.
  "ai-product-design": (
    <>
      <g fill="currentColor" stroke="none" style={dim}>{range(25).map((i) => <circle key={i} cx={24 + (i % 5) * 18} cy={24 + Math.floor(i / 5) * 18} r="1.7" />)}</g>
      <path d="M0 60H24L42 42 60 78 78 24 96 60H120" />
      <g fill="currentColor" stroke="none">{[[24, 60], [42, 42], [60, 78], [78, 24], [96, 60]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" />)}</g>
    </>
  ),
  // One intention, sent out on three errands that return.
  "agentic-ai-interfaces": (
    <>
      <path d="M0 60H50M70 60H120" /><circle cx="60" cy="60" r="10" />
      {[-90, 30, 150].map((a) => <ellipse key={a} cx="60" cy="35" rx="11" ry="25" transform={`rotate(${a + 90} 60 60)`} style={dim} />)}
      <g fill="currentColor" stroke="none">{[-90, 30, 150].map((a) => <circle key={a} cx={60 + 50 * Math.cos((a * Math.PI) / 180)} cy={60 + 50 * Math.sin((a * Math.PI) / 180)} r="3" />)}</g>
    </>
  ),
  // Two fields of judgement and what they share.
  "human-ai-interaction": (
    <>
      <path d="M0 60H12M108 60H120" /><circle cx="43" cy="60" r="31" /><circle cx="77" cy="60" r="31" strokeDasharray="1.5 3.5" />
      <path d="M60 34.1A31 31 0 0 1 60 85.9A31 31 0 0 1 60 34.1Z" fill="currentColor" fillOpacity="0.22" />
    </>
  ),
  // A result, opened into the layers that produced it.
  "explainable-ai": (
    <>
      {[30, 50, 70, 90].map((y, i) => <path key={y} d={`M22 ${y} 60 ${y - 14} 98 ${y} 60 ${y + 14}Z`} style={i === 0 ? undefined : dim} />)}
      <path d="M0 60H28M92 60H120" /><path d="M60 30V104" strokeDasharray="1.5 3.5" />
      <circle cx="60" cy="30" r="3.2" fill="currentColor" stroke="none" />
    </>
  ),
  // One tile, turned, makes the whole pattern.
  "design-systems": (
    <>
      <path d="M0 60H20M100 60H120" />
      {range(16).map((i) => {
        const x = 20 + (i % 4) * 20, y = 20 + Math.floor(i / 4) * 20, turn = ((i % 4) + Math.floor(i / 4)) % 2;
        return (
          <g key={i} transform={turn ? `rotate(90 ${x + 10} ${y + 10})` : undefined}>
            <path d={`M${x + 10} ${y}A10 10 0 0 1 ${x} ${y + 10}M${x + 20} ${y + 10}A10 10 0 0 0 ${x + 10} ${y + 20}`} />
          </g>
        );
      })}
      <path d="M20 20H40V40H20Z" style={dim} />
    </>
  ),
  // Scattered observations, one bearing.
  "decision-platforms": (
    <>
      <g style={dim}>{[[22, 78, 74], [34, 48, 68], [46, 76, 60], [58, 34, 52], [70, 60, 45], [82, 22, 37], [94, 46, 31]].map(([x, y, l]) => <path key={x} d={`M${x} ${y}V${l}`} />)}</g>
      <g fill="currentColor" stroke="none">{[[22, 78], [34, 48], [46, 76], [58, 34], [70, 60], [82, 22], [94, 46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" />)}</g>
      <path d="M0 60H10L10 82 106 23V60H120" />
    </>
  ),
};

export function DisciplineFigure({ id, className = "" }: { id: DisciplineId; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" className={`[&_*]:[vector-effect:non-scaling-stroke] ${className}`}>
      {FIGURES[id]}
    </svg>
  );
}
