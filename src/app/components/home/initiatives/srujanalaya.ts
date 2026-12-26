import type { World } from "./stage";

// Srujanalaya. The hand at work.
//
// Sixteen strokes of a brush, each made of its separate hairs. The hand lays them
// down again and again, one after another, and each time they make another thing:
// a gesture, a cloth, an arch, a flower, a carved surface, a line that winds
// between dots. A stroke is re-laid from one end to the other, like thread, so
// its tip belongs to the new work while its tail still belongs to the old.

const HAIRS = 18;
const HOLD = 17; // seconds given to each piece of work
const PLAN = [0, 2, 1, 3, 5, 4, 1, 0, 3, 2, 4, 5]; // no piece follows itself

export const srujanalaya: World = {
  from: 0,
  opening: 9,
  count: [16 * HAIRS, 16 * HAIRS],
  segments: 150,
  blend: "pigment",
  uniforms: (time) => {
    const n = Math.floor(time / HOLD);
    const piece = (k: number) => PLAN[((k % PLAN.length) + PLAN.length) % PLAN.length];
    return { uWork: [piece(n), piece(n + 1), n, time / HOLD - n] };
  },
  common: `
uniform vec4 uWork; // this piece, the next one, its number, how far along
const float HAIRS = ${HAIRS}.;
`,
  ground: `
vec3 ground(vec2 p, vec2 uv) {
  vec3 c = mix(vec3(.235, .052, .034), vec3(.415, .108, .062), smoothstep(-.1, 1., uv.y));
  c *= 1. - .28 * smoothstep(.5, 1.7, length(p));
  // Pigment rubbed into a wall by hand.
  float rub = noise(p * vec2(2.2, 3.1)) * .6 + noise(p * vec2(9., 5.) + 4.) * .3 + noise(p * 40.) * .14;
  c *= .86 + .28 * rub;
  c += (noise(p * uUnit * .8) - .5) * .014;
  return c;
}`,
  lines: `
float wave(float x) { return asin(.95 * sin(x)) / asin(.95); }

/** A stroke of the piece numbered n. b is the stroke, h the hair across it, from -1 to 1. */
vec2 gesture(float n, float b, float h, float t) {
  float k = b + n * 17.;
  vec2 a = vec2(hash(k) * 2.4 - 1.2, hash(k + .3) * 1.7 - .6);
  vec2 d = cis(hash(k + .5) * TAU);
  float bow = hash(k + .7) * 2. - 1.;
  float u = t * 2. - 1.;
  vec2 across = vec2(-d.y, d.x);
  vec2 p = a * .55 + d * u * (.62 + .3 * hash(k + .9)) + across * bow * (u * u * .75 - .25);
  p += across * .11 * sin(u * 2.6 + k) ;
  return p + across * h * (.055 + .05 * hash(k + .2)) * (.75 + .5 * t);
}
vec2 cloth(float n, float b, float h, float t) {
  float i = mod(b, 8.);
  float warp = step(8., b);
  float u = (i - 3.5) * .262 + h * .088;
  float v = (t - .5) * 2.35;
  vec2 p = warp > .5 ? vec2(u, v) : vec2(v, u);
  p = turn(.62 + .25 * (hash(n) - .5)) * p;
  p += .07 * vec2(sin(p.y * 2.3 + uTime * .16 + n), sin(p.x * 2.7 - uTime * .13));
  return p + vec2(0, .12);
}
vec2 arch(float n, float b, float h, float t) {
  float r = .22 + (b + .5 + h * .33) * .052;
  float foils = 5. + 2. * floor(hash(n + .4) * 2.);
  float foot = -1.62, spring = .05;
  if (t < .27) return vec2(-r, mix(foot, spring, t / .27));
  if (t > .73) return vec2(r, mix(spring, foot, (t - .73) / .27));
  float u = (t - .27) / .46;
  float lobes = abs(sin(u * PI * foils));
  float cusp = 1. + .13 * (lobes - .35) * smoothstep(0., .1, u) * smoothstep(1., .9, u) * smoothstep(1.15, .3, r);
  float a = PI * (1. - u);
  vec2 q = cis(a) * r * cusp;
  q.y *= 1. + .16 * pow(sin(a), 6.);
  return q + vec2(0, spring);
}
vec2 flower(float n, float b, float h, float t) {
  // Seven wide petals behind, five narrower ones, and four curled at the heart.
  float ring = step(7., b) + step(12., b);
  float i = ring < .5 ? b : ring < 1.5 ? b - 7. : b - 12.;
  float many = ring < .5 ? 7. : ring < 1.5 ? 5. : 4.;
  float full = ring < .5 ? 1.12 : ring < 1.5 ? .76 : .40;
  float wide = ring < .5 ? .40 : ring < 1.5 ? .30 : .17;
  float grown = h * .5 + .5;
  float a = (t - .5) * TAU;
  float along = .5 + .5 * cos(a);
  // The hairs share the outline and gather inwards to a midrib.
  float side = sin(a) * pow(abs(sin(a * .5)), .35) * (.35 + .65 * along) * mix(.08, 1., grown);
  float reach = full * (.62 + .38 * pow(along, .5) * mix(.82, 1., grown)) * along * (.88 + .24 * hash(b + n));
  float lean = (i + ring * .37) / many * TAU + hash(n) * TAU + .10 * sin(uTime * .09 + b);
  lean += along * along * (.16 + ring * .34);
  return turn(lean) * vec2(reach + .05, side * wide * 1.35) + vec2(-.10, .10);
}
float carved(vec2 p, float n) {
  float r = length(p), a = atan(p.y, p.x);
  float leaf = 5. + floor(hash(n + .2) * 3.);
  float q = r * (1. + .20 * cos(a * leaf + 2.2 * r + n));
  return .11 * sin(q * 11. - uTime * .10) * smoothstep(1.15, .25, r) * smoothstep(.0, .18, r);
}
vec2 relief(float n, float b, float h, float t) {
  float y = ((b * HAIRS + (h * .5 + .5) * (HAIRS - 1.)) / (16. * HAIRS - 1.) - .5) * 2.3;
  vec2 q = vec2((t - .5) * 2.36, y);
  return q + vec2(0, carved(q, n) + .10);
}
vec2 kolam(float n, float b, float h, float t) {
  float a = (b + t * 1.12 - .06) / 16. * TAU; // the pieces overlap into one line
  float k = floor(hash(n + .6) * 2.);
  vec2 f = k > .5 ? vec2(5., 4.) : vec2(5., 6.);
  vec2 off = h * .10 * vec2(cos(a * f.x), -cos(a * f.y)) ;
  vec2 p = vec2(wave(a * f.x), wave(a * f.y)) * .80;
  return turn(PI / 4. * step(.5, hash(n + .1))) * (p + off * .55) * .98 + vec2(0, .12);
}
vec2 piece(float kind, float n, float b, float h, float t) {
  if (kind < .5) return gesture(n, b, h, t);
  if (kind < 1.5) return cloth(n, b, h, t);
  if (kind < 2.5) return arch(n, b, h, t);
  if (kind < 3.5) return flower(n, b, h, t);
  if (kind < 4.5) return relief(n, b, h, t);
  return kolam(n, b, h, t);
}
/** How far this point of the stroke has been re-laid. */
float laid(float b, float hair, float t) {
  float order = fract(b * .618 + uWork.z * .37);
  float start = .16 + order * .42 + hair * .035;
  return smoothstep(0., 1., clamp((uWork.w - start - t * .20) / .17, 0., 1.));
}
void parts(float id, out float b, out float h, out float r) {
  b = floor(id / HAIRS);
  r = hash(id + .5);
  h = mod(id, HAIRS) / (HAIRS - 1.) * 2. - 1.;
}
vec2 curve(float id, float t) {
  float b, h, r;
  parts(id, b, h, r);
  float m = laid(b, r, t);
  vec2 p = m < 1. ? piece(uWork.x, uWork.z, b, h, t) : vec2(0);
  if (m > 0.) p = mix(p, piece(uWork.y, uWork.z + 1., b, h, t), m);
  // In the air between two places the hairs swing out.
  float air = m * (1. - m) * 4.;
  p += air * .16 * vec2(sin(b * 2.1 + t * 3. + uTime * .2), cos(b * 1.3 + t * 2.4));
  // No hand draws the same line twice.
  float shake = .007 + .006 * uEnergy;
  p += shake * vec2(noise(vec2(t * 7. + r * 30., b + uTime * .05)) - .5, noise(vec2(t * 7. + 9., r * 30. - uTime * .05)) - .5) * 2.;
  vec2 to = p - uPointer;
  p += uEnergy * .07 * vec2(-to.y, to.x) * exp(-dot(to, to) * 5.);
  return p;
}
/** Passes under where the cloth asks for it. */
float under(float kind, float n, float b, float h, float t) {
  if (kind > .5 && kind < 1.5) {
    float i = mod(b, 8.), warp = step(8., b);
    float v = (t - .5) * 2.35 / .262 + 3.5;
    float j = floor(v + .5), f = abs(v - j);
    if (j < -.5 || j > 7.5) return 1.;
    float below = mod(i + j + warp, 2.);
    return below > .5 ? smoothstep(.36, .43, f) : 1.;
  }
  return 1.;
}
/** Cutting deeper where the carving turns from the light. */
float cut(float kind, float n, vec2 p) {
  if (kind < 3.5 || kind > 4.5) return 1.;
  vec2 q = p - vec2(0, .10);
  float slope = (carved(q + vec2(-.02, .02), n) - carved(q - vec2(-.02, .02), n)) / .04;
  return clamp(.42 + slope * 1.0, .10, 1.7);
}
void ink(float id, float t, vec2 p, out vec4 colour, out float width) {
  float b, h, r;
  parts(id, b, h, r);
  float m = laid(b, r, t);
  float over = mix(under(uWork.x, uWork.z, b, h, t), under(uWork.y, uWork.z + 1., b, h, t), m);
  float weight = mix(cut(uWork.x, uWork.z, p), cut(uWork.y, uWork.z + 1., p), m);
  vec3 ivory = vec3(.975, .925, .835), sand = vec3(.90, .74, .57), copper = vec3(.80, .43, .24);
  float tone = r * .55 + .45 * hash(b * 3.7 + 2.);
  vec3 c = tone < .42 ? ivory : tone < .68 ? sand : copper;
  c = mix(c, ivory, .35 * uEnergy);
  // Pressure at the start, a dry end, and hairs that skip.
  float press = smoothstep(0., .03, t) * smoothstep(1., .94, t);
  float dry = smoothstep(.12, .55, noise(vec2(t * 26. + r * 90., r * 50.)) + .45 * (1. - t));
  float drawn = smoothstep(0., .02, uOpen * 1.35 - fract(b * .618) * .75 - t * .5 - r * .04);
  vec2 to = p - uPointer;
  float lit = 1. + uEnergy * (.12 + .6 * exp(-dot(to, to) * 5.));
  colour = vec4(c, clamp((.34 + .42 * hash(id + 3.)) * press * mix(.55, 1., dry) * over * drawn * lit, 0., 1.) * mix(.10, 1., hush(p)));
  width = (.55 + .75 * pow(hash(id + 8.), 3.)) * weight * (.85 + .4 * noise(vec2(t * 5., id)));
}`,
};
