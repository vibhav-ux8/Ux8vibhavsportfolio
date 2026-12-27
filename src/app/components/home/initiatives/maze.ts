// The maze behind the Svadharma tile and the one who walks it.
//
// It is a round maze: rings of cells about an open chamber, with more cells in
// a ring the further out it lies. It is a perfect maze, so exactly one way joins
// any two places. The walker does not know that way. It tries side passages,
// meets their ends, turns back, and goes on until it stands in the chamber;
// then it sets out again for somewhere else.
//
// Lengths are in cells, measured from the middle of the chamber.

const TAU = Math.PI * 2;
export const CHAMBER = 3; // radius of the open middle
export const RINGS = 46;
export const CELL = 0.047; // one cell in art units
export const TRAIL = 1000; // points of the way walked that stay visible
const STEP = 0.2; // distance between two points of the way
const PACE = 5.2; // cells a second on a straight run

/** Cells in a ring. The shader uses the same formula. */
const cellsIn = (ring: number) => 12 * 2 ** Math.max(0, Math.ceil(Math.log2((TAU * (ring + 0.5)) / 18)));
export const WIDEST = cellsIn(RINGS - 1);

export interface Moment {
  /** One RGBA texel for each cell: open inwards, open to the cell before, light, memory. */
  map: Uint8Array;
  /** The way just walked as x, y pairs, oldest first. */
  trail: Float32Array;
  walker: [number, number];
}

/** A small seeded generator, so that every visit and every still show the same maze. */
function dice(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createMaze(seed = 11) {
  const random = dice(seed);
  const pick = <T,>(list: T[]) => list[Math.floor(random() * list.length)];

  // A cell is its texel, ring * WIDEST + place. Cell 0 is the chamber.
  const ringOf = (cell: number) => Math.floor(cell / WIDEST);
  const angleOf = (cell: number) => (((cell % WIDEST) + 0.5) / cellsIn(ringOf(cell))) * TAU;
  const beside = (cell: number) => {
    if (!cell) return Array.from({ length: cellsIn(CHAMBER) }, (_, i) => CHAMBER * WIDEST + i);
    const ring = ringOf(cell), at = cell % WIDEST, n = cellsIn(ring);
    const list = [ring * WIDEST + ((at + 1) % n), ring * WIDEST + ((at + n - 1) % n)];
    list.push(ring === CHAMBER ? 0 : (ring - 1) * WIDEST + Math.floor((at * cellsIn(ring - 1)) / n));
    if (ring + 1 < RINGS) {
      const more = cellsIn(ring + 1) / n;
      for (let i = 0; i < more; i++) list.push((ring + 1) * WIDEST + at * more + i);
    }
    return list;
  };
  /** The part of the tile that is clear of the words. The walker stays inside it. */
  const inView = (cell: number) => {
    const r = (ringOf(cell) + 0.5) * CELL, a = angleOf(cell);
    return Math.abs(r * Math.cos(a)) < 0.92 && r * Math.sin(a) < 0.92 && r * Math.sin(a) > -0.6;
  };

  // Three ways leave the chamber, and each grows its own third of the maze: first
  // the part in view, then the rest, which only frames it.
  const joined = new Map<number, number[]>([[0, []]]);
  const join = (a: number, b: number) => {
    if (!joined.has(b)) joined.set(b, []);
    joined.get(a)!.push(b);
    joined.get(b)!.push(a);
  };
  const doors = [2, 10, 18].map((i) => CHAMBER * WIDEST + i);
  for (const door of doors) join(0, door);
  const third = new Map(doors.map((door, i) => [door, i]));
  for (const allowed of [inView, () => true]) {
    const growing = doors.map((_, i) => [...third].filter(([, own]) => own === i).map(([cell]) => cell));
    while (growing.some((list) => list.length)) {
      growing.forEach((list, own) => {
        if (!list.length) return;
        // Mostly on from the newest cell, which winds; now and then from an old one, which branches.
        const i = random() < 0.82 ? list.length - 1 : Math.floor(random() * list.length);
        const free = beside(list[i]).filter((cell) => !joined.has(cell) && allowed(cell));
        if (!free.length) { list.splice(i, 1); return; }
        const next = pick(free);
        join(list[i], next);
        third.set(next, own);
        list.push(next);
      });
    }
  }
  const places = [...joined.keys()].filter((cell) => cell && inView(cell) && ringOf(cell) > 10);

  const map = new Uint8Array(WIDEST * RINGS * 4);
  for (const [cell, others] of joined) {
    if (!cell) continue;
    const ring = ringOf(cell), n = cellsIn(ring);
    for (const other of others) {
      if (ringOf(other) < ring) map[cell * 4] = 255;
      else if (ringOf(other) === ring && other % WIDEST === ((cell % WIDEST) + n - 1) % n) map[cell * 4 + 1] = 255;
    }
  }

  const wayBetween = (from: number, to: number) => {
    const back = new Map([[to, to]]);
    const queue = [to];
    for (const cell of queue) {
      if (cell === from) break;
      for (const next of joined.get(cell)!) if (!back.has(next)) { back.set(next, cell); queue.push(next); }
    }
    const way = [from];
    while (way[way.length - 1] !== to) way.push(back.get(way[way.length - 1])!);
    return way;
  };
  /** The deepest way into a side passage, or as much of it as one tries before giving up. */
  const wayInto = (cell: number, from: number, left: number): number[] => {
    let best: number[] = [];
    if (left > 1) for (const next of joined.get(cell)!) {
      if (next === from || !inView(next)) continue;
      const way = wayInto(next, cell, left - 1);
      if (way.length > best.length) best = way;
    }
    return [cell, ...best];
  };

  // The way so far and a little ahead. `raw` turns sharply; `x`, `y` are rounded.
  let raw: { x: number; y: number; cell: number }[] = [];
  let way: { x: number; y: number; at: number }[] = [];
  let r = 0, a = 0, here = 0;
  const put = () => {
    const ring = Math.floor(r), n = cellsIn(ring);
    const cell = ring < CHAMBER ? 0 : ring * WIDEST + (Math.floor((a / TAU) * n + n) % n);
    raw.push({ x: r * Math.cos(a), y: r * Math.sin(a), cell });
  };
  const slide = (toR: number, toA: number) => {
    const fromR = r, fromA = a;
    const steps = Math.max(1, Math.round(Math.hypot(toR - r, (toA - a) * Math.max(r, toR)) / STEP));
    for (let i = 1; i <= steps; i++) {
      r = fromR + ((toR - fromR) * i) / steps;
      a = fromA + ((toA - fromA) * i) / steps;
      put();
    }
    a = ((a % TAU) + TAU) % TAU;
  };
  const near = (angle: number) => a + ((((angle - a) % TAU) + TAU * 1.5) % TAU) - Math.PI;
  const go = (cell: number) => {
    if (!cell) slide(1.6, a);
    else if (!here) {
      // Once round the chamber before setting out again.
      const out = near(angleOf(cell));
      slide(1.6, out + (out > a ? TAU : -TAU));
      slide(CHAMBER + 0.5, a);
    } else if (ringOf(cell) > ringOf(here)) {
      slide(r, near(angleOf(cell)));
      slide(ringOf(cell) + 0.5, a);
    } else {
      slide(ringOf(cell) + 0.5, a);
      slide(r, near(angleOf(cell)));
    }
    here = cell;
  };
  const journey = () => {
    let route: number[];
    if (here) route = wayBetween(here, 0);
    else {
      // Somewhere far, and not back where it came from.
      const last = third.get(arrived);
      const options = Array.from({ length: 14 }, () => pick(places)).filter((cell) => third.get(cell) !== last);
      const routes = options.map((cell) => wayBetween(0, cell)).filter((w) => w.length < 280);
      route = routes.sort((p, q) => q.length - p.length)[0] ?? wayBetween(0, pick(places));
    }
    route.forEach((cell, i) => {
      if (i) go(cell);
      if (!cell || i < 1 || i + 1 >= route.length || !route[i - 1]) return;
      for (const side of joined.get(cell)!) {
        if (side === route[i - 1] || side === route[i + 1] || !side || !inView(side) || random() > 0.3) continue;
        const tried = wayInto(side, cell, 11);
        tried.forEach(go);
        tried.reverse().slice(1).forEach(go);
        go(cell);
      }
    });
    if (!here) arrived = route[route.length - 2];
  };
  let arrived = 0;

  const extend = () => {
    journey();
    const reach = 3;
    for (let i = way.length; i < raw.length - reach; i++) {
      let x = 0, y = 0, sum = 0;
      for (let j = -reach; j <= reach; j++) {
        const p = raw[i + j] ?? raw[0], weight = reach + 1 - Math.abs(j);
        x += p.x * weight; y += p.y * weight; sum += weight;
      }
      const p = { x: x / sum, y: y / sum, at: 0 };
      const last = way[i - 1];
      // Corners shorten the rounded way, so it slows into them by itself; a turn back takes a moment more.
      if (last) p.at = last.at + (STEP / PACE) * (1 + 1.1 * (1 - Math.min(1, Math.hypot(p.x - last.x, p.y - last.y) / STEP)));
      way.push(p);
    }
  };
  here = pick(places.filter((cell) => ringOf(cell) > 15));
  r = ringOf(here) + 0.5;
  a = angleOf(here);
  put();

  const trail = new Float32Array(TRAIL * 2);
  const lit = new Map<number, number>();
  const visited = new Map<number, number>();
  let head = 0, remembered = 0;

  /** Lets light run on through the passages from one cell. */
  const shine = (cell: number, from: number, strength: number) => {
    lit.set(cell, (lit.get(cell) ?? 0) + strength);
    if (strength > 0.004) for (const next of joined.get(cell)!) if (next !== from) shine(next, cell, strength * 0.8);
  };

  /** Where things stand at a time in seconds. Time only runs forward. */
  return (time: number): Moment => {
    while (!way.length || way[way.length - 1].at < time + 1) extend();
    while (way[head + 1].at <= time) head++;
    const f = (time - way[head].at) / (way[head + 1].at - way[head].at);

    for (; remembered <= head; remembered++) visited.set(raw[remembered].cell, way[remembered].at);
    for (const [cell, at] of visited) {
      const memory = Math.exp((at - time) / 26);
      map[cell * 4 + 3] = memory * 255;
      if (memory < 0.004) visited.delete(cell);
    }

    for (const cell of lit.keys()) map[cell * 4 + 2] = 0;
    lit.clear();
    const window = 5, share = new Map<number, number>();
    for (let i = -window; i <= window + 1; i++) {
      const weight = window + 1 - Math.abs(i - f);
      const p = raw[Math.max(0, head + i)];
      if (weight > 0) share.set(p.cell, (share.get(p.cell) ?? 0) + weight / (window + 1) ** 2);
    }
    for (const [cell, weight] of share) shine(cell, -1, weight);
    for (const [cell, light] of lit) map[cell * 4 + 2] = Math.min(255, light * 255);

    const p = way[head], q = way[head + 1];
    const walker: [number, number] = [p.x + (q.x - p.x) * f, p.y + (q.y - p.y) * f];
    for (let i = 0; i < TRAIL; i++) {
      const from = way[Math.max(0, head - TRAIL + 2 + i)];
      trail[i * 2] = i === TRAIL - 1 ? walker[0] : from.x;
      trail[i * 2 + 1] = i === TRAIL - 1 ? walker[1] : from.y;
    }

    // Forget what lies far behind.
    if (head > 9000) {
      const cut = head - TRAIL - 10;
      way = way.slice(cut);
      raw = raw.slice(cut);
      head -= cut;
      remembered -= cut;
    }
    return { map, trail, walker };
  };
}
