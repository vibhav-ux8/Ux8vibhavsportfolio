import type { ReactNode } from "react";
import type { PROPOSITIONS } from "../../data/aboutContent";

// One figure per proposition, drawn as the discipline figures are: fine lines,
// arcs and points on a 120-unit square, with the supporting lines dimmed.

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const dim = { opacity: 0.45 };
const onRing = (degrees: number, radius: number, cx = 60, cy = 60): [number, number] => {
  const a = (degrees * Math.PI) / 180;
  return [+(cx + radius * Math.cos(a)).toFixed(2), +(cy + radius * Math.sin(a)).toFixed(2)];
};
const dot = { fill: "currentColor", stroke: "none" } as const;

const PEOPLE = range(6).map((i) => onRing(i * 60 - 90, 46));
// The arch: nine stones between two half circles that spring from y = 96.
const STONES = range(10).map((i) => 180 + i * 20);

const FIGURES: Record<(typeof PROPOSITIONS)[number]["field"], ReactNode> = {
  // Points held in one order by the lines between them.
  p1: (
    <>
      <circle cx="60" cy="60" r="46" />
      {PEOPLE.flatMap(([x1, y1], i) => PEOPLE.slice(i + 1).map(([x2, y2], j) => <path key={`${i}-${j}`} d={`M${x1} ${y1}L${x2} ${y2}`} style={dim} />))}
      {PEOPLE.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" {...dot} />)}
    </>
  ),
  // One person on the scale, and the evidence it takes to balance them.
  p2: (
    <>
      <path d="M60 18V104M40 104H80M20 30H100" /><circle cx="60" cy="18" r="4" {...dot} />
      <path d="M20 30 6 74M20 30 34 74M100 30 86 74M100 30 114 74" style={dim} />
      <path d="M4 74H36A16 13 0 0 1 4 74ZM84 74H116A16 13 0 0 1 84 74Z" />
      <circle cx="20" cy="67" r="5" {...dot} />
      <path d="M90 70H110M90 65H110M90 60H110M90 55H110" />
    </>
  ),
  // A house that takes its base from the slope already there.
  p3: (
    <>
      <path d="M4 88C28 88 38 80 60 72S96 58 116 58" />
      {[12, 24].map((d) => <path key={d} d={`M4 ${88 + d}C28 ${88 + d} 38 ${80 + d} 60 ${72 + d}S96 ${58 + d} 116 ${58 + d}`} style={dim} />)}
      <path d="M36 82V42L60 20 84 42V63.5" /><path d="M54 74.5V54H68V69" />
    </>
  ),
  // A person stands straight. The machine's lines give way.
  p4: (
    <>
      <circle cx="60" cy="34" r="8" {...dot} /><path d="M60 48V92" strokeWidth="2.4" />
      {[12, 21, 31].map((bow, i) => {
        const x = 52 - i * 12;
        return [x, 120 - x].map((start, side) => {
          const to = side ? start + bow * (1 - i * 0.28) : start - bow * (1 - i * 0.28);
          return <path key={`${i}-${side}`} d={`M${start} 8C${start} 30 ${to} 36 ${to} 60S${start} 90 ${start} 112`} style={i ? dim : undefined} />;
        });
      })}
    </>
  ),
  // An old arch, still carrying what is placed on it.
  p5: (
    <>
      <path d="M12 96A48 48 0 0 1 108 96M32 96A28 28 0 0 1 88 96" />
      {STONES.map((a) => {
        const [x1, y1] = onRing(a, 28, 60, 96), [x2, y2] = onRing(a, 48, 60, 96);
        return <path key={a} d={`M${x1} ${y1}L${x2} ${y2}`} />;
      })}
      <path d={`M${onRing(260, 28, 60, 96)}L${onRing(260, 48, 60, 96)}A48 48 0 0 1 ${onRing(280, 48, 60, 96)}L${onRing(280, 28, 60, 96)}A28 28 0 0 0 ${onRing(260, 28, 60, 96)}Z`} {...dot} />
      <path d="M8 38H112V48H8ZM4 96H40M80 96H116" /><path d="M24 32V16M42 32V16M60 32V16M78 32V16M96 32V16" style={dim} />
    </>
  ),
  // A vessel on the wheel, with the attempts that led to its shape.
  p6: (
    <>
      <path d="M46 20C46 34 26 40 26 60S42 88 44 94H76C78 88 94 80 94 60S74 34 74 20" />
      <ellipse cx="60" cy="20" rx="14" ry="4" />
      <path d="M46 20C46 38 36 46 36 62S46 88 48 94M46 20C46 42 47 50 47 64S51 88 52 94M74 20C74 38 84 46 84 62S74 88 72 94M74 20C74 42 73 50 73 64S69 88 68 94" style={dim} />
      <ellipse cx="60" cy="98" rx="42" ry="7" /><path d="M60 105V116" />
    </>
  ),
};

// Where each figure's square begins, so that all six share a left edge and a base.
const ORIGIN: Record<keyof typeof FIGURES, string> = { p1: "9 -5", p2: "4 -12", p3: "4 -4", p4: "14 -4", p5: "4 -20", p6: "18 0" };

export function PropositionFigure({ field, className = "" }: { field: keyof typeof FIGURES; className?: string }) {
  return (
    <svg viewBox={`${ORIGIN[field]} 120 120`} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" className={`[&_*]:[vector-effect:non-scaling-stroke] ${className}`}>
      {FIGURES[field]}
    </svg>
  );
}
