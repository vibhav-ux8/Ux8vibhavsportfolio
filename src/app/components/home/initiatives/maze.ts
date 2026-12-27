// The maze behind the Svadharma tile and the one who walks it.
//
// It is a round maze: rings of cells about an open chamber, with more cells in
// a ring the further out it lies. It is a perfect maze, so exactly one way joins
// any two places. It never keeps its shape for long: here a wall slides open and there
// another slides shut, always so that it stays a perfect maze, and never across the way
// the walker is on. The walker does not know that way. It tries side passages,
// meets their ends, turns back, and goes on until it stands in the chamber;
// then it sets out again for somewhere else.
//
// Lengths are in cells, measured from the middle of the chamber.

const TAU = Math.PI * 2;
export const CHAMBER = 3; // radius of the open middle
export const RINGS = 46;
const INNER = 16; // the walker stays inside this ring, clear of the words however the maze turns
export const CELL = 0.047; // one cell in art units
export const TRAIL = 1000; // points of the way walked that stay visible
const STEP = 0.2; // distance between two points of the way
const PACE = 5.2; // cells a second on a straight run
const CHANGES = 8; // walls that open, and as many that close, in a second
const SLIDE = 2.6; // seconds a wall takes

/** Cells in a ring. The shader uses the same formula. */
const cellsIn = (ring: number) => 12 * 2 ** Math.max(0, Math.ceil(Math.log2((TAU * (ring + 0.5)) / 18)));
export const WIDEST = cellsIn(RINGS - 1);

export interface Moment {
  /** One RGBA texel for each cell: how far open inwards and to the cell before, nothing, memory. */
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
  const inside = (cell: number) => ringOf(cell) < INNER;

  // Three ways leave the chamber, and each grows its own third of the maze: first
  // the part the walker uses, then the rest, which only frames it.
  const joined = new Map<number, number[]>([[0, []]]);
  const towards = new Map<number, number>(); // the next cell on the way to the chamber
  const join = (a: number, b: number) => {
    if (!joined.has(b)) joined.set(b, []);
    joined.get(a)!.push(b);
    joined.get(b)!.push(a);
    towards.set(b, a);
  };
  const doors = [2, 10, 18].map((i) => CHAMBER * WIDEST + i);
  for (const door of doors) join(0, door);
  /** The way out of the chamber that leads to a cell. */
  const doorOf = (cell: number) => {
    while (towards.get(cell)) cell = towards.get(cell)!;
    return cell;
  };
  for (const allowed of [inside, () => true]) {
    const growing = doors.map((door) => [...joined.keys()].filter((cell) => cell && doorOf(cell) === door));
    while (growing.some((list) => list.length)) {
      growing.forEach((list) => {
        if (!list.length) return;
        // Mostly on from the newest cell, which winds; now and then from an old one, which branches.
        const i = random() < 0.82 ? list.length - 1 : Math.floor(random() * list.length);
        const free = beside(list[i]).filter((cell) => !joined.has(cell) && allowed(cell));
        if (!free.length) { list.splice(i, 1); return; }
        const next = pick(free);
        join(list[i], next);
        list.push(next);
      });
    }
  }
  const places = [...joined.keys()].filter((cell) => inside(cell) && ringOf(cell) > 8);
  const changing = [...joined.keys()].filter((cell) => cell && ringOf(cell) < 32); // the rest is hardly seen

  const map = new Uint8Array(WIDEST * RINGS * 4);
  /** Where the map keeps the wall between two cells. */
  const wallOf = (a: number, b: number) => {
    if (ringOf(a) !== ringOf(b)) return Math.max(a, b) * 4;
    const n = cellsIn(ringOf(a));
    return ((a % WIDEST) === ((b % WIDEST) + 1) % n ? a : b) * 4 + 1;
  };
  for (const [cell, next] of towards) map[wallOf(cell, next)] = 255;

  // Changing the maze. A new opening closes a ring of passages, and closing any one
  // passage of that ring makes the maze perfect again.
  const sliding = new Map<number, { opens: boolean; since: number }>();
  const walked = new Map<number, number>(); // wall: the last point of the way that goes through it
  const change = (now: number, safe: number) => {
    const a = pick(changing), b = pick(beside(a));
    if (!b || joined.get(a)!.includes(b) || sliding.has(wallOf(a, b))) return;
    const up = (cell: number) => {
      const list = [cell];
      while (cell) list.push((cell = towards.get(cell)!));
      return list;
    };
    const fromB = up(b), known = new Set(fromB);
    const wayA = up(a);
    const meet = wayA.find((cell) => known.has(cell))!;
    const kept = inside(a) && inside(b); // the inner part must stay whole by itself
    const choices: [number, number][] = [];
    for (const [start, list] of [[a, wayA], [b, fromB]] as const) {
      for (const cell of list) {
        if (cell === meet) break;
        const next = towards.get(cell)!, wall = wallOf(cell, next);
        if (!next || sliding.has(wall) || (walked.get(wall) ?? -1) > safe) continue;
        if (kept === (inside(cell) && inside(next))) choices.push([start, cell]);
      }
    }
    if (!choices.length) return;
    const [start, cut] = pick(choices);
    const old = towards.get(cut)!;
    for (const [one, other] of [[cut, old], [old, cut]]) joined.set(one, joined.get(one)!.filter((cell) => cell !== other));
    joined.get(a)!.push(b);
    joined.get(b)!.push(a);
    // What was cut off now reaches the chamber through the new opening.
    let cell = start, next = start === a ? b : a;
    for (;;) {
      const before = towards.get(cell)!;
      towards.set(cell, next);
      if (cell === cut) break;
      next = cell;
      cell = before;
    }
    sliding.set(wallOf(a, b), { opens: true, since: now });
    sliding.set(wallOf(cut, old), { opens: false, since: now });
  };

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
      if (next === from || !inside(next)) continue;
      const way = wayInto(next, cell, left - 1);
      if (way.length > best.length) best = way;
    }
    return [cell, ...best];
  };

  // The way so far and a little ahead. `raw` turns sharply; `x`, `y` are rounded.
  let raw: { x: number; y: number; cell: number }[] = [];
  let way: { x: number; y: number; at: number }[] = [];
  let r = 0, a = 0, here = 0;
  let gone = 0; // points already forgotten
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
    walked.set(wallOf(here, cell), gone + raw.length);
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
      const last = doorOf(arrived);
      const options = Array.from({ length: 14 }, () => pick(places)).filter((cell) => doorOf(cell) !== last);
      const routes = options.map((cell) => wayBetween(0, cell)).filter((w) => w.length < 280);
      route = routes.sort((p, q) => q.length - p.length)[0] ?? wayBetween(0, pick(places));
    }
    route.forEach((cell, i) => {
      if (i) go(cell);
      if (!cell || i < 1 || i + 1 >= route.length || !route[i - 1]) return;
      for (const side of joined.get(cell)!) {
        if (side === route[i - 1] || side === route[i + 1] || !side || !inside(side) || random() > 0.3) continue;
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
  here = pick(places.filter((cell) => ringOf(cell) > 12));
  r = ringOf(here) + 0.5;
  a = angleOf(here);
  put();

  const trail = new Float32Array(TRAIL * 2);
  const visited = new Map<number, number>();
  let head = 0, remembered = 0, due = -1;

  /** Where things stand at a time in seconds. Time only runs forward. */
  return (time: number): Moment => {
    const reach = (to: number) => {
      while (!way.length || way[way.length - 1].at < to + 1) extend();
      while (way[head + 1].at <= to) head++;
    };
    if (due < 0) due = time;
    for (; due <= time; due += 1 / CHANGES) {
      reach(due);
      // The last stretch walked stays open too, so that nothing closes at the walker's heels.
      change(due, gone + head - 250);
    }
    reach(time);
    const f = (time - way[head].at) / (way[head + 1].at - way[head].at);
    for (const [wall, { opens, since }] of sliding) {
      const t = Math.min(1, Math.max(0, (time - since) / SLIDE)), eased = t * t * (3 - 2 * t);
      map[wall] = 255 * (opens ? eased : 1 - eased);
      if (t === 1) sliding.delete(wall);
    }

    for (; remembered <= head; remembered++) visited.set(raw[remembered].cell, way[remembered].at);
    for (const [cell, at] of visited) {
      const memory = Math.exp((at - time) / 26);
      map[cell * 4 + 3] = memory * 255;
      if (memory < 0.004) visited.delete(cell);
    }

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
      gone += cut;
      for (const [wall, at] of walked) if (at < gone) walked.delete(wall);
    }
    return { map, trail, walker };
  };
}
