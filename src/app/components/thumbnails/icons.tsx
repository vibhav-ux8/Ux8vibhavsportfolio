import { useId, type CSSProperties, type ReactNode } from "react";

// One drawn symbol per project, in a 120-unit square. The family shares two
// line weights (`Line`, and `Line fine` for construction lines), small solid
// marks (`Dot`) and one accent colour taken from the project's own picture.
//
// The markup is always the finished drawing. thumbnails.css hides it, draws it
// in when the thumbnail wakes, then runs the motion named by the `m-` classes.
// Reduced motion therefore gets the finished drawing with nothing removed.

type Vars = CSSProperties & Record<`--${string}`, string | number>;

const at = (r: number, deg: number, cx = 60, cy = 60) => {
  const a = (deg * Math.PI) / 180;
  return [+(cx + r * Math.cos(a)).toFixed(2), +(cy + r * Math.sin(a)).toFixed(2)] as const;
};
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const ring = (r: number, cx = 60, cy = 60) => `M${cx} ${cy - r}a${r} ${r} 0 1 1 -.01 0Z`;
const arc = (r: number, from: number, to: number) =>
  `M${at(r, from).join(" ")}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${at(r, to).join(" ")}`;
const polygon = (points: ReadonlyArray<readonly [number, number]>) => `M${points.map((p) => p.join(" ")).join("L")}Z`;

/** A line that draws itself; `i` is its turn in the order. */
function Line({ d, i = 0, fine, accent, className = "" }: { d: string; i?: number; fine?: boolean; accent?: boolean; className?: string }) {
  return <path d={d} pathLength={1} className={`pt-line ${fine ? "pt-fine" : ""} ${accent ? "pt-accent" : ""} ${className}`} style={{ "--i": i } as Vars} />;
}

/** A short light that runs along a line, over and over. */
function Signal({ d, i = 0, of = 6 }: { d: string; i?: number; of?: number }) {
  return <path d={d} pathLength={1} className="pt-signal pt-accent" style={{ "--n": i / of } as Vars} />;
}

function Dot({ x, y, r = 1.8, i = 0, accent, className = "" }: { x: number; y: number; r?: number; i?: number; accent?: boolean; className?: string }) {
  return <circle cx={x} cy={y} r={r} className={`pt-dot ${accent ? "pt-accent" : ""} ${className}`} style={{ "--i": i } as Vars} />;
}

/** A part that moves. `vars` feed its keyframes; `n` (0 to 1) offsets it in the cycle. */
function Part({ m, n = 0, vars, children }: { m: string; n?: number; vars?: Record<`--${string}`, string | number>; children: ReactNode }) {
  return <g className={`pt-part m-${m}`} style={{ "--n": n, ...vars } as Vars}>{children}</g>;
}

/** Evidence of different kinds gathers, is joined up, and starts to inform the centre. */
function Predict() {
  const nodes: Array<[number, number, "event" | "organisation" | "lead"]> = [
    [14, 34, "event"], [49, 13, "organisation"], [86, 24, "lead"], [107, 60, "event"], [84, 94, "organisation"], [43, 106, "lead"], [16, 76, "event"],
  ];
  const shape = { event: ring(5, 0, 0), organisation: "M-4.5 -4.5H4.5V4.5H-4.5Z", lead: "M0 -5.5L5.6 4.3H-5.6Z" };
  const spoke = ([x, y]: readonly [number, number, string]) => {
    const l = Math.hypot(60 - x, 60 - y), u = (60 - x) / l, v = (60 - y) / l;
    return `M${(x + u * 7).toFixed(1)} ${(y + v * 7).toFixed(1)}L${(60 - u * 9).toFixed(1)} ${(60 - v * 9).toFixed(1)}`;
  };
  const side = (a: number, b: number) => {
    const [x, y] = nodes[a], [p, q] = nodes[b], l = Math.hypot(p - x, q - y), u = ((p - x) / l) * 7.5, v = ((q - y) / l) * 7.5;
    return `M${(x + u).toFixed(1)} ${(y + v).toFixed(1)}L${(p - u).toFixed(1)} ${(q - v).toFixed(1)}`;
  };
  // Some evidence reaches the case directly, the rest only through what it is linked to.
  const direct = [0, 2, 3, 5, 6];
  return (
    <>
      {[[0, 1], [1, 2], [3, 4], [4, 5], [5, 6]].map(([a, b], i) => <Line key={i} fine i={10 + i} d={side(a, b)} />)}
      {direct.map((n, i) => <Line key={i} i={5 + i} d={spoke(nodes[n])} />)}
      {direct.map((n, i) => <Signal key={i} i={[0, 2, 4, 1, 3][i]} of={5} d={spoke(nodes[n])} />)}
      {nodes.map(([x, y, kind], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g className="pt-gather" style={{ "--x": `${(x - 60) * 0.34 + (y - 60) * 0.26}px`, "--y": `${(y - 60) * 0.34 - (x - 60) * 0.26}px`, "--i": i } as Vars}><Line i={i} d={shape[kind]} /></g>
        </g>
      ))}
      <Line i={4} d={ring(7)} />
      <Dot x={60} y={60} r={2.4} i={8} accent />
    </>
  );
}

/** Three boundaries, each open somewhere, keep turning until the openings are covered. */
function Immune() {
  return (
    <>
      {[20, 33, 47].map((r, k) => (
        <Part key={r} m="guard" n={k * 0.08} vars={{ "--turn": k % 2 ? "-120deg" : "120deg", "--swell": 1 + (3 - k) * 0.035 }}>
          {[0, 120, 240].map((a, i) => (
            <g key={a}>
              <Line i={k * 3 + i} d={arc(r, a + k * 40, a + k * 40 + 88)} fine={k === 1} />
              <Dot x={at(r, a + k * 40)[0]} y={at(r, a + k * 40)[1]} r={1.7} i={k * 3 + i + 2} />
            </g>
          ))}
        </Part>
      ))}
      <Line i={0} d={ring(7)} accent />
      <Dot x={60} y={60} r={2} accent />
    </>
  );
}

/** A shield made of plates that part, and close again from the inside out. */
function Kavach() {
  const plate = (s: number) => {
    const p = (x: number, y: number) => `${(60 + x * s).toFixed(1)} ${(60 + y * s).toFixed(1)}`;
    return `M${p(0, -48)}L${p(38, -33)}V${(60 + 4 * s).toFixed(1)}C${p(38, 26)} ${p(20, 41)} ${p(0, 50)}C${p(-20, 41)} ${p(-38, 26)} ${p(-38, 4)}V${(60 - 33 * s).toFixed(1)}Z`;
  };
  return (
    <>
      <Part m="plate" vars={{ "--dx": "5px", "--dy": "-5px" }}><Line d={plate(1)} i={6} /></Part>
      <Part m="plate" n={0.06} vars={{ "--dx": "0px", "--dy": "0px" }}><Line d={plate(0.74)} i={3} fine /></Part>
      <Part m="plate" n={0.12} vars={{ "--dx": "-5px", "--dy": "5px" }}>
        <Line d={plate(0.48)} i={0} />
        <Line d="M60 37V84M41.8 44.2L60 60L78.2 44.2" i={2} fine />
      </Part>
      <Dot x={60} y={60} r={2.4} accent i={6} />
    </>
  );
}

/** A profile, and inside it not a machine but people. */
function Manav() {
  const person = (x: number, y: number, s: number) =>
    `${ring(5 * s, x, y - 6 * s)}M${x - 10 * s} ${y + 10 * s}C${x - 10 * s} ${y + 2 * s} ${x - 5 * s} ${y + 1.5 * s} ${x} ${y + 1.5 * s}S${x + 10 * s} ${y + 2 * s} ${x + 10 * s} ${y + 10 * s}`;
  return (
    <>
      <Line i={0} d="M42 112C44 97 36 90 29 79C15 54 24 16 58 12C83 10 95 28 95 44C95 51 99 58 105 67C107 70 105 72 99 73C98 77 100 79 98 82C99 85 97 87 96 89C95 98 86 98 78 97C74 100 74 106 75 112" />
      <Line i={5} fine d="M39 74C28 52 36 25 59 22C77 21 85 33 85 45" />
      <Line i={8} fine d="M44 59H50M68 59H74" />
      <Part m="emerge" n={0}><Line i={5} d={person(59, 53, 1)} accent /></Part>
      <Part m="emerge" n={0.18}><Line i={8} d={person(40, 61, 0.62)} /></Part>
      <Part m="emerge" n={0.36}><Line i={10} d={person(78, 61, 0.62)} /></Part>
    </>
  );
}

/** Canopy over canopy, breathing; and something underneath, looking back. */
function Aranya() {
  const canopy = [
    "M8 72C6 44 22 32 30 30C34 16 48 10 60 10S86 16 90 30C98 32 114 44 112 72",
    "M20 74C19 54 30 44 38 42C42 30 50 24 60 24S78 30 82 42C90 44 101 54 100 74",
    "M32 74C32 62 38 55 45 53C49 44 54 38 60 38S71 44 75 53C82 55 88 62 88 74",
  ];
  const eye = (x: number) => `M${x - 8} 82Q${x} 74 ${x + 8} 82Q${x} 89 ${x - 8} 82Z`;
  return (
    <>
      {canopy.map((d, i) => <Part key={i} m="sway" n={i * 0.12}><Line d={d} i={6 - i * 2} fine={i === 1} /></Part>)}
      <Line i={7} fine d="M60 50V60M54 55L56 63M66 55L64 63" />
      {[44, 76].map((x) => (
        <Part key={x} m="blink">
          <Line d={eye(x)} i={8} /><Dot x={x} y={81.7} r={2.2} accent i={10} />
        </Part>
      ))}
      <Line i={9} d="M55 97L60 101L65 97M60 101V106" />
      <Line i={11} fine d="M18 90L31 93M18 99L33 99M102 90L89 93M102 99L87 99" />
    </>
  );
}

/** One season's round: the seed opens into a branching order, is spent, and starts again. */
function Krishak() {
  const pairs = [[70, 19], [53, 16], [37, 12]];
  return (
    <>
      <Line fine i={0} d={ring(53)} />
      {range(12).map((i) => <Line key={i} fine i={2} d={`M${at(53, i * 30).join(" ")}L${at(i % 3 ? 50 : 47, i * 30).join(" ")}`} />)}
      <Part m="orbit" vars={{ "--orbit": "5s" }}><Dot x={60} y={7} r={2.6} accent i={6} /></Part>
      <Line i={2} d="M31 88H89" />
      <Line i={0} d="M60 88C52 93 53 101 60 104C67 101 68 93 60 88Z" />
      <g className="m-grow" style={{ "--k": 0 } as Vars}><Line i={4} d="M60 88V24" /></g>
      {pairs.map(([y, s], k) => (
        <g key={y} className="m-grow" style={{ "--k": k + 1 } as Vars}>
          <Line i={6 + k * 2} d={`M60 ${y}L${60 - s} ${y - s}M60 ${y}L${60 + s} ${y - s}`} />
          <Line i={7 + k * 2} fine d={`M${60 - s} ${y - s}q-7 1 -8 8q7 -1 8 -8ZM${60 + s} ${y - s}q7 1 8 8q-7 -1 -8 -8Z`} />
        </g>
      ))}
    </>
  );
}

/** Square, crescent, triangle, circle, point: five elements leave their plan and stand up as a building. */
function Kuteeram() {
  // Where each element sits in the project's five-element plan, against its place in the elevation.
  const plan = (deg: number, y: number) => ({ "--dx": `${at(36, deg)[0] - 60}px`, "--dy": `${(at(36, deg)[1] - y).toFixed(1)}px` });
  return (
    <>
      <Line fine i={0} d="M10 106H110M60 4V112" />
      <Line fine i={2} d="M97 106V14M97 106H101M97 83H101M97 60H101M97 37H101M97 14H101" />
      <Part m="stand" n={0} vars={plan(126, 92)}><Line i={2} d="M38 78H82V106H38Z" accent /></Part>
      <Part m="stand" n={0.03} vars={plan(198, 70)}><Line i={4} d="M40 62A20 16 0 0 0 80 62Z" /></Part>
      <Part m="stand" n={0.06} vars={plan(54, 50)}><Line i={6} d="M60 36L80 62H40Z" /></Part>
      <Part m="stand" n={0.09} vars={plan(-18, 27)}><Line i={8} d={ring(9, 60, 27)} /></Part>
      <Part m="stand" n={0.12} vars={plan(-90, 12)}><Dot i={10} x={60} y={11} r={2.6} accent /></Part>
    </>
  );
}

/** Two precise forms turning about one point. */
function Orthopaedic() {
  return (
    <>
      <Line fine i={6} d={arc(50, -150, -90)} />
      {range(7).map((i) => <Line key={i} fine i={7} d={`M${at(50, -150 + i * 10).join(" ")}L${at(i % 3 ? 47 : 44, -150 + i * 10).join(" ")}`} />)}
      <Part m="flex">
        <Line i={0} d="M49 6V30C49 42 35 45 34 57C33 70 44 75 52 73C56 72 57 68 60 68S64 72 68 73C76 75 87 70 86 57C85 45 71 42 71 30V6" />
        <Line i={4} fine d="M60 6V44" />
      </Part>
      <Line i={3} d="M49 116V104C49 95 36 93 35 85C35 80 41 79 52 81C56 82 58 77 60 77S64 82 68 81C79 79 85 80 85 85C84 93 71 95 71 104V116" />
      <Line i={5} fine d="M60 92V116" />
      <Line i={5} d={ring(6, 60, 56)} accent />
      <Dot x={60} y={56} r={1.7} accent i={6} />
    </>
  );
}

/** Eleven loose services settle into four practices. */
function Consultancy() {
  const origin = [[14, 14], [66, 14], [14, 66], [66, 66]];
  const parts = [3, 3, 3, 2];
  let k = 0;
  return (
    <>
      <Line fine i={8} d="M60 6V114M6 60H114" />
      {origin.flatMap(([x, y], q) =>
        range(parts[q]).map((j) => {
          const w = 40 / parts[q], n = k++;
          const upright = q === 0 || q === 3;
          const d = upright ? `M${x + j * w} ${y}h${w}v40h-${w}Z` : `M${x} ${y + j * w}h40v${w}h-40Z`;
          const [dx, dy] = at(9 + ((n * 5) % 7), n * 137, 0, 0);
          return (
            <Part key={n} m="settle" n={n * 0.008} vars={{ "--dx": `${dx}px`, "--dy": `${dy}px`, "--turn": `${((n * 53) % 50) - 25}deg` }}>
              <Line i={n * 0.7} d={d} accent={n === 0 || n === 10} />
            </Part>
          );
        }),
      )}
    </>
  );
}

/** Thirty lunar days, twelve solar months and the moon, each keeping its own time. */
function Parv() {
  return (
    <>
      <Line i={0} d={ring(53)} />
      <Part m="orbit" vars={{ "--orbit": "36s" }}>
        {range(30).map((i) => <Line key={i} fine={i % 5 !== 0} i={2 + i * 0.2} d={`M${at(53, i * 12).join(" ")}L${at(i % 5 ? 48 : 44, i * 12).join(" ")}`} />)}
      </Part>
      <Line i={3} fine d={ring(39)} />
      <Part m="orbit" vars={{ "--orbit": "24s", "--way": "reverse" }}>
        {range(12).map((i) => <Dot key={i} x={at(39, i * 30)[0]} y={at(39, i * 30)[1]} r={i % 3 ? 1.3 : 2.1} i={4 + i * 0.4} />)}
      </Part>
      <Part m="orbit" vars={{ "--orbit": "5s" }}>
        <Line i={5} d="M60 29a7 7 0 1 0 6.5 9.5a5.6 5.6 0 0 1 -6.5 -9.5Z" />
      </Part>
      <Line i={4} d={ring(9)} accent />
      {range(8).map((i) => <Line key={i} i={6} accent d={`M${at(12, i * 45).join(" ")}L${at(15, i * 45).join(" ")}`} />)}
    </>
  );
}

/** The half-lap: two timbers, each cut to half its depth, slide together and sit flush. */
function Vyasa() {
  const mask = useId();
  const p = (x: number, y: number, z: number) => `${(60 + (x - y) * 5.4).toFixed(1)} ${(60 + (x + y) * 3.1 - z * 6.2).toFixed(1)}`;
  const L = 7.2, w = 1.9, h = 1.7;
  const face = (...points: string[]) => `M${points.join("L")}Z`;
  // The upper timber runs along y and is cut from below; the lower runs along x and is cut from above.
  const top = face(p(-w, -L, h), p(w, -L, h), p(w, L, h), p(-w, L, h));
  const end = face(p(-w, L, h), p(w, L, h), p(w, L, -h), p(-w, L, -h));
  const side = face(p(w, -L, h), p(w, L, h), p(w, L, -h), p(w, w, -h), p(w, w, 0), p(w, -w, 0), p(w, -w, -h), p(w, -L, -h));
  return (
    <>
      <mask id={mask} maskUnits="userSpaceOnUse" x="-40" y="-40" width="200" height="200">
        <path d="M-40-40h200v200h-200Z" fill="#fff" />
        <path d={`${top}${end}${side}`} fill="#000" stroke="#000" strokeWidth="1" />
      </mask>
      <Line fine i={6} d="M60 4V34M60 88V116" />
      <Line i={0} d={side} />
      <Line i={1} d={end} />
      <Line i={2} d={top} />
      <g mask={`url(#${mask})`}>
        <Part m="seat">
          <Line accent i={4} d={face(p(-L, w, h), p(-w, w, h), p(-w, w, 0), p(w, w, 0), p(w, w, h), p(L, w, h), p(L, w, -h), p(-L, w, -h))} />
          <Line accent i={5} d={face(p(L, -w, h), p(L, w, h), p(L, w, -h), p(L, -w, -h))} />
          <Line accent i={6} d={`${face(p(-L, -w, h), p(-w, -w, h), p(-w, w, h), p(-L, w, h))}${face(p(w, -w, h), p(L, -w, h), p(L, w, h), p(w, w, h))}`} />
          <Line accent fine i={7} d={face(p(-w, -w, 0), p(w, -w, 0), p(w, w, 0), p(-w, w, 0))} />
        </Part>
      </g>
    </>
  );
}

/** Light leaving a centre through layer after layer. */
function Light() {
  const petal = (a: number) => {
    const [x, y] = at(14, a), [p, q] = at(30, a), [l, m] = at(23, a - 15), [r, s] = at(23, a + 15);
    return `M${x} ${y}Q${l} ${m} ${p} ${q}Q${r} ${s} ${x} ${y}Z`;
  };
  return (
    <>
      <Dot x={60} y={60} r={3.2} accent />
      <Line i={0} d={ring(9)} />
      {range(12).map((i) => <Line key={i} i={2 + i * 0.25} d={petal(i * 30)} />)}
      {range(3).map((layer) => (
        <Part key={layer} m="radiate" n={layer * 0.14}>
          {range(24).map((i) => {
            const a = i * 15 + (layer === 1 ? 7.5 : 0), r = [33, 40, 47][layer];
            return <Line key={i} fine={layer !== 1} accent={layer === 2 && i % 2 === 0} i={5 + layer * 2.5} d={`M${at(r, a).join(" ")}L${at(r + (layer === 2 && i % 2 ? 4 : layer === 2 ? 10 : 5), a).join(" ")}`} />;
          })}
        </Part>
      ))}
    </>
  );
}

/** Down the steps, across the river, and round to where it began. */
function Kashi() {
  const journey = "M20 48H32V57H44V66H56V75H64C70 71 76 79 82 75S94 71 98 75C116 50 100 12 62 10C34 9 20 26 20 48Z";
  return (
    <>
      <Line i={0} d={journey} />
      <Signal d={journey} of={1} />
      <Line i={5} fine d="M8 88q6 -4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t8 -1" />
      <Line i={7} fine d="M22 98q6 -4 12 0t12 0t12 0t12 0t12 0t12 0" />
      <Line i={8} fine d="M42 108q6 -4 12 0t12 0t12 0" />
      <Dot x={20} y={48} r={2.6} accent />
      <Line i={6} d={ring(8, 64, 38)} fine />
    </>
  );
}

/** A twelve-petalled figure drawn petal by petal, then drawn again another way. */
function Srujanalaya() {
  const petal = (a: number) => {
    const [x, y] = at(16, a), [p, q] = at(43, a), [l, m] = at(32, a - 21), [r, s] = at(32, a + 21);
    return `M${x} ${y}Q${l} ${m} ${p} ${q}Q${r} ${s} ${x} ${y}Z`;
  };
  const star = `M${range(13).map((i) => at(50, i * 150 - 90).join(" ")).join("L")}`;
  return (
    <>
      <Line fine i={0} d={ring(16)} />
      <g className="m-redraw" style={{ "--n": 0 } as Vars}><Line fine i={3} d={star} /></g>
      {range(12).map((i) => <g key={i} className="m-redraw" style={{ "--n": 0.1 + i * 0.045 } as Vars}><Line i={1 + i * 0.7} d={petal(i * 30 - 90)} /></g>)}
      {range(5).map((i) => <Dot key={i} x={at(8, i * 72 - 90)[0]} y={at(8, i * 72 - 90)[1]} r={1.7} i={8 + i} accent />)}
      <Dot x={60} y={60} r={1.5} i={8} />
    </>
  );
}

/** Weft through warp, over and under, one pass left and the next pass right. */
function Fabric() {
  const lines = range(7).map((i) => 18 + i * 14);
  // A thread is drawn only where it passes over; the gap is where it goes under.
  const over = (row: number) => lines.map((c, col) => ((row + col) % 2 ? "" : `M${c - 9} ${lines[row]}H${c + 9}`)).join("");
  const warp = (col: number) =>
    `M${lines[col]} 6${lines.map((r, row) => ((row + col) % 2 ? "" : `V${r - 3}M${lines[col]} ${r + 3}`)).join("")}V114`;
  return (
    <>
      {lines.map((_, col) => <Line key={col} i={col * 0.6} d={warp(col)} fine={col % 2 === 1} />)}
      {lines.map((_, row) => (
        <g key={row} className={`pt-weft m-weave ${row % 2 ? "pt-back" : ""}`} style={{ "--n": row * 0.055, "--i": 4 + row * 1.2 } as Vars}>
          <path d={over(row)} className={`pt-plain ${row === 3 ? "pt-accent" : ""}`} />
          <path d={`M4 ${lines[row]}H9M111 ${lines[row]}H116`} className="pt-plain" />
        </g>
      ))}
    </>
  );
}

/** Six circles of influence around one axis: they draw close, part, and never lose the centre. */
function Rajmandala() {
  return (
    <>
      <Line i={0} fine d={ring(54)} />
      {range(12).map((i) => <Dot key={i} x={at(54, i * 30)[0]} y={at(54, i * 30)[1]} r={i % 2 ? 1.2 : 2} i={i * 0.7} />)}
      {range(6).map((i) => (
        <g key={i} transform={`rotate(${i * 60} 60 60)`}>
          <Part m="align" n={(i % 2) * 0.08}><Line i={2 + i} d={ring(27, 78)} /></Part>
        </g>
      ))}
      <Line i={8} d={ring(5)} accent />
      <Dot x={60} y={60} r={1.9} accent i={8} />
    </>
  );
}

/** From a point: triangles, petals, and rings that go on past the edge of the drawing. */
function DharmicFutures() {
  const petal = (a: number) => {
    const [x, y] = at(33, a - 22.5), [p, q] = at(47, a), [l, m] = at(42, a - 19), [r, s] = at(42, a + 19), [z, w] = at(33, a + 22.5);
    return `M${x} ${y}Q${l} ${m} ${p} ${q}Q${r} ${s} ${z} ${w}`;
  };
  const tri = (r: number, up: boolean) => polygon([0, 120, 240].map((a) => at(r, a + (up ? -90 : 90))));
  return (
    <>
      <Dot x={60} y={60} r={2.6} accent />
      <Part m="unfold" n={0.14}><Line i={2} d={tri(14, false)} /></Part>
      <Part m="unfold" n={0.11}><Line i={3} d={tri(23, true)} accent /></Part>
      <Part m="unfold" n={0.08}><Line i={5} d={tri(32, false)} /></Part>
      <Part m="unfold" n={0.04}><Line i={6} fine d={ring(33)} /></Part>
      <Part m="unfold" n={0}>{range(8).map((i) => <Line key={i} i={7 + i * 0.5} d={petal(i * 45)} />)}</Part>
      {range(3).map((i) => <circle key={i} cx={60} cy={60} r={57} className="pt-wave m-wave" style={{ "--n": i / 3 } as Vars} />)}
    </>
  );
}

/** An open book, and the figures of the sūtras rising from it one after another. */
function Pocketbook() {
  const figures = [
    ring(15, 60, 36),
    "M60 19L77 49H43Z",
    "M45 21H75V51H45Z",
    `M60 18C70 30 74 38 70 47C67 53 53 53 50 47C46 38 50 30 60 18ZM60 34C64 40 65 43 63 46C61 48 59 48 57 46C55 43 56 40 60 34Z`,
  ];
  return (
    <>
      <Line i={0} d="M60 78C48 69 28 69 12 74V106C28 101 48 101 60 110C72 101 92 101 108 106V74C92 69 72 69 60 78ZM60 78V110" />
      <Line i={4} fine d="M20 81C31 78 43 79 52 84M20 89C31 86 43 87 52 92M100 81C89 78 77 79 68 84M100 89C89 86 77 87 68 92" />
      {figures.map((d, i) => (
        <g key={i} className={`m-turn ${i === 0 ? "" : "pt-later"}`} style={{ "--n": i / figures.length } as Vars}>
          <Line i={5} d={d} accent />
        </g>
      ))}
      <Dot x={60} y={64} r={1.4} i={8} />
      <Dot x={60} y={70} r={1} i={9} />
    </>
  );
}

/** An idea leaves its author, passes through institutions, and arrives in ordinary lives. */
function Ideas() {
  const hubs = [-90, 30, 150];
  return (
    <>
      <Dot x={60} y={60} r={3} accent />
      <Line i={0} d={ring(8)} accent />
      {hubs.map((a, k) => {
        const [x, y] = at(29, a);
        const trunk = `M${at(9, a).join(" ")}L${at(22, a).join(" ")}`;
        return (
          <g key={a}>
            <Line i={2 + k} d={trunk} />
            <Signal d={trunk} />
            <Part m="receive" n={0.16}><Line i={4 + k} d={`M${x - 6} ${y - 6}h12v12h-12Z`} /></Part>
            {[-34, 0, 34].map((b, j) => {
              const [p, q] = at(52, a + b), l = Math.hypot(p - x, q - y), u = (p - x) / l, v = (q - y) / l;
              const branch = `M${(x + u * 9).toFixed(1)} ${(y + v * 9).toFixed(1)}L${(p - u * 4).toFixed(1)} ${(q - v * 4).toFixed(1)}`;
              return (
                <g key={b}>
                  <Line fine i={6 + k + j} d={branch} />
                  <Signal d={branch} i={1.5} />
                  <Part m="receive" n={0.46}><Line i={8 + k + j} d={ring(3.2, p, q)} /></Part>
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

/** Five people start apart and cross one another's ways, then turn together about one centre. */
function Svadharma() {
  // Where each begins, and the radius of the turn it grows into.
  const ways = [[33, 48], [12, 38], [62, 28], [47, 18], [84, 9]].map(([y, r]) => ({
    y, r, d: `M7 ${y}C30 ${y} 32 ${60 - r} 60 ${60 - r}A${r} ${r} 0 0 1 60 ${60 + r}`,
  }));
  return (
    <>
      {ways.map(({ d }, i) => <Line key={i} i={i * 1.6} d={d} fine={i % 2 === 1} />)}
      {ways.map(({ d }, i) => <Signal key={i} d={d} i={[0, 1.2, 0.5, 1.8, 0.9][i]} of={6} />)}
      {ways.map(({ y }, i) => <Dot key={i} x={7} y={y} r={2.2} i={i * 1.6} />)}
      {ways.map(({ r }, i) => <Dot key={i} x={60} y={60 + r} r={1.8} accent i={8 + i} />)}
      <Dot x={60} y={60} r={2.6} accent i={8} />
    </>
  );
}

const ICONS: Record<string, () => ReactNode> = {
  predict: Predict,
  immune: Immune,
  kavach: Kavach,
  manav: Manav,
  aranya: Aranya,
  krishak: Krishak,
  kuteeram: Kuteeram,
  "a-robotic-orthopaedic-centre": Orthopaedic,
  "a-consultancy-rebuilt": Consultancy,
  "parv-darshini": Parv,
  "the-vyasa-table": Vyasa,
  "spiritual-light-arts": Light,
  kashi: Kashi,
  srijanalaya: Srujanalaya,
  "bharat-fabric-atlas": Fabric,
  rajmandala: Rajmandala,
  "dharmic-futures": DharmicFutures,
  "dharmic-design-pocketbook": Pocketbook,
  "ideas-power-and-policy": Ideas,
  "svadharma-school-of-design": Svadharma,
};

/** The project's symbol, or nothing for a project that has none yet. */
export function ProjectIcon({ id }: { id: string }) {
  const Icon = ICONS[id];
  return Icon ? (
    <svg viewBox="0 0 120 120" aria-hidden focusable="false" className="pt-icon">
      <Icon />
    </svg>
  ) : null;
}
