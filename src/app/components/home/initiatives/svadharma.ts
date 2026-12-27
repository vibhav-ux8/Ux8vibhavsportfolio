import type { World } from "./stage";
import { CELL, CHAMBER, RINGS, TRAIL, WIDEST, createMaze } from "./maze";

// Svadharma Design Programme. One point finds its own way through a vast maze.
//
// maze.ts builds the maze and walks it. Here it becomes steel, in black, white and the
// greys between: light runs from the point along the passages and stops at the walls,
// the passages it has known stay a little brighter, and a fine thread shows the way it
// came. The point alone has colour, a glowing terracotta.

export const svadharma: World = {
  from: 70,
  opening: 6,
  count: [1, 1],
  segments: TRAIL - 1,
  mind: () => ({ size: [WIDEST, RINGS], at: createMaze() }),
  common: `
uniform highp sampler2D uMap;   // one texel for each cell
uniform highp sampler2D uTrail; // the way walked
uniform vec2 uWalker;           // in cells
const float CELL = ${CELL}, CHAMBER = ${CHAMBER}.;
/** The whole maze turns a very little, one way and back. */
mat2 sway() { return turn(.035 * sin(uTime * .05)); }
/**
 * How the maze gives way to the cursor: it swells beneath it, ripples run outwards
 * as over water, and the whole leans a little the same way.
 */
vec2 give(vec2 p) {
  vec2 to = p - uPointer;
  float d2 = dot(to, to), d = sqrt(d2);
  float ripple = .008 * sin(d * 24. - uTime * 5.) * exp(-d2 * 3.5) * smoothstep(0., .14, d) / max(d, .001);
  return uEnergy * (to * (.34 * exp(-d2 * 7.) + ripple) + uPointer * .035);
}
vec2 walker() { vec2 p = sway() * uWalker * CELL; return p + give(p); }
/** Half the width of the point, in art units. */
float girth() { return max(4., .030 * uUnit) / uUnit; }
/** How far the first unfolding has reached a place. It starts from the walker. */
float shown(vec2 m, float chance) {
  return smoothstep(0., 1., uOpen * (5.2 + 3. * uOpen) - length(m - uWalker) * .085 - chance * 1.1);
}
`,
  ground: `
float cells(float ring) { return 12. * exp2(max(0., ceil(log2(TAU * (ring + .5) / 18.)))); }
vec4 cell(float ring, float at) {
  if (ring < CHAMBER) return texelFetch(uMap, ivec2(0), 0);
  float n = cells(ring);
  return texelFetch(uMap, ivec2(mod(at + n, n), ring), 0);
}
vec3 ground(vec2 p, vec2 uv) {
  // The lines and the walker are moved by give(); find the place that was moved here.
  vec2 q = p;
  if (uEnergy > .001) for (int i = 0; i < 6; i++) q = p - give(q);
  vec2 m = q * sway() / CELL;
  float r = length(m), ring = r < CHAMBER ? CHAMBER - 1. : floor(r);
  float turnOf = fract(atan(m.y, m.x) / TAU);
  float n = cells(ring), a = turnOf * n, at = floor(a), fa = a - at, wide = TAU * r / n;
  float further = cells(ring + 1.), outAt = floor(turnOf * further);

  // Steel turned on a lathe: fine rings in the metal, and sheens that stand across them.
  vec2 facing = m / max(r, .001);
  vec2 lean = cis(.9 + .35 * sin(uTime * .07) + uEnergy * uPointer.x * .5);
  float along = dot(facing, lean), across = dot(facing, vec2(-lean.y, lean.x));
  float sheen = (pow(abs(along), 7.) + .45 * pow(abs(across), 12.)) * smoothstep(.5, 9., r);
  float brushed = noise(vec2(length(q) * uUnit * .8, 0.) + facing * 2.5) - .5;
  float grey = mix(.030, .205, smoothstep(.05, .85, uv.y));
  grey *= .62 + 1.35 * sheen + (.40 + .7 * sheen) * brushed;
  vec3 steel = vec3(.965, .985, 1.);

  // This cell, the four around it, and whether the way to each is open.
  vec4 own = cell(ring, at), before = cell(ring, at - 1.), after = cell(ring, at + 1.);
  vec4 inner = cell(ring - 1., floor(turnOf * cells(ring - 1.))), outer = cell(ring + 1., outAt);
  float openIn = own.r, openBefore = own.g, openAfter = after.g, openOut = outer.r;
  float fr = r - ring;
  float toIn = fr, toBefore = fa * wide, toAfter = (1. - fa) * wide, toOut = 1. - fr;

  // Light and memory run on through openings and stop at walls.
  vec2 lit = own.ba;
  float wall = 1e3;
  if (r < CHAMBER) {
    toOut = CHAMBER - r;
    lit += (outer.ba - own.ba) * openOut * smoothstep(1., 0., toOut) * .5;
    wall = mix(toOut, 1e3, openOut);
  } else {
    lit += (inner.ba - own.ba) * openIn * max(0., .5 - fr) + (outer.ba - own.ba) * openOut * max(0., fr - .5);
    lit += (before.ba - own.ba) * openBefore * max(0., .5 - fa) + (after.ba - own.ba) * openAfter * max(0., fa - .5);
    wall = min(min(toIn + openIn * 1e3, toOut + openOut * 1e3), min(toBefore + openBefore * 1e3, toAfter + openAfter * 1e3));
    // Every corner of a perfect maze carries at least one wall.
    float side = min(toBefore, toAfter);
    wall = min(wall, length(vec2(side, min(toIn, toOut))));
    if (further > n) wall = min(wall, length(vec2(abs(fa - .5) * wide, toOut)));
  }

  float px = CELL * uUnit;              // CSS pixels in a cell
  vec2 to = (m - uWalker) * CELL;
  float away = length(to);
  float calm = mix(.14, 1., smoothstep(.12, .52, uv.y));
  vec2 foot = uv * uSize;
  float corner = length(foot - uSize + .07 * uSize.x + 14.);
  calm *= mix(.45, 1., smoothstep(14., 70., corner));
  // On a tall tile the outermost rings come into view, so they fade rather than end.
  float grown = shown(m, hash2(vec2(ring, at) + .5)) * smoothstep(${RINGS - 1}., ${RINGS - 8}., r);
  vec2 hand = p - uPointer;
  float touch = uEnergy * exp(-dot(hand, hand) * 7.);

  float light = lit.x * smoothstep(0., .3, uOpen);
  // The chamber is wide, so there the light thins out across the floor.
  if (r < CHAMBER) light *= .22 + .45 * exp(-away * away * 60.);
  float known = lit.y * grown;
  // Floors: dark, paler where the walker has been, bright where its light reaches.
  float floorShade = 1. - .5 * exp(-wall * wall * 12.);
  float glow = 1. - exp(-(light * .80 + known * .16) * calm * floorShade);
  grey = mix(grey, .74, glow);
  grey += calm * floorShade * .13 * touch;
  // Walls.
  float thick = 1.15 + .35 * light + .2 * known;
  float line = clamp((thick * .5 - wall * px) * uRatio + .5, 0., 1.) * min(1., thick * uRatio);
  float field = .27 + .16 * noise(m * .11 + uTime * .03) + .34 * sheen + .16 * exp(-away * 1.6);
  grey += (field + .45 * touch + .26 * known + .8 * light) * calm * line * grown;
  vec3 c = steel * grey;

  // The point: a clay-coloured ember in an aureole that breathes.
  float near = length(p - walker()), radius = girth() * (.5 + .5 * smoothstep(0., .12, uOpen));
  float here = smoothstep(0., .08, uOpen), breath = 1. + .16 * sin(uTime * 1.5);
  float halo = .46 * exp(-near * near / (radius * radius * 5.)) + .40 * breath * exp(-near / (radius * 3.4));
  c = mix(c, vec3(.90, .40, .22) * (.50 + .6 * grey), min(1., halo) * here);
  vec3 ember = mix(vec3(1., .74, .54), vec3(.93, .45, .26), smoothstep(0., .9, near / radius));
  c = mix(c, ember, clamp((radius - near) * uUnit * uRatio + .5, 0., 1.) * here);
  return c;
}`,
  lines: `
vec2 stood(float i) { return texelFetch(uTrail, ivec2(int(i), 0), 0).xy; }
vec2 curve(float id, float t) {
  float s = clamp(t, 0., 1.) * ${TRAIL - 1}., i = min(floor(s), ${TRAIL - 2}.);
  vec2 p = sway() * mix(stood(i), stood(i + 1.), s - i) * CELL;
  return p + give(p);
}
void ink(float id, float t, vec2 p, out vec4 colour, out float width) {
  float fresh = exp((t - 1.) * 9.);
  float a = smoothstep(0., .35, t) * (.26 + .40 * fresh) * mix(.2, 1., hush(p));
  a *= shown(p * sway() / CELL, .5);
  a *= smoothstep(1., 2.2, length(p - walker()) / girth());
  colour = vec4(.965, .985, 1., a);
  width = 1. + .5 * fresh;
}`,
};
