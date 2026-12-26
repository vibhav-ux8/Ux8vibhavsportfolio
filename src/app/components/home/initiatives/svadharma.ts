import type { World } from "./stage";

// Svadharma Design Programme. Many people, each finding a way.
//
// Every line is one trajectory. It comes from its own direction, passes near a
// shared open space, turns there, and goes on along a way of its own; a point
// travels it at its own pace. While the many keep different distances and turns,
// they are a field of separate lives. When their distances agree, the edge of the
// open space appears, clear and whole, though no line has drawn it: it exists only
// between them. Then they loosen, and each goes on.

export const svadharma: World = {
  from: 56,
  opening: 9,
  count: [225, 160],
  segments: 110,
  blend: "light",
  dotCount: 130,
  common: `
/** How far the whole has found its form. It arrives and leaves on two unequal periods. */
float accord(float time) {
  float x = .5 + .34 * sin(time * TAU / 53.) + .22 * sin(time * TAU / 34. + 1.2);
  return .22 + .78 * smoothstep(.24, .74, x);
}
`,
  ground: `
vec3 ground(vec2 p, vec2 uv) {
  vec3 c = mix(vec3(.016, .088, .080), vec3(.040, .190, .162), smoothstep(-.05, 1.05, uv.y));
  vec2 q = p - vec2(.06, .14);
  c += vec3(.045, .085, .058) * exp(-dot(q, q) * 1.3);
  // The open space brightens as the many agree.
  c += vec3(.085, .090, .045) * exp(-dot(q, q) * 4.5) * accord(uTime - 4.) * smoothstep(.4, 1., uOpen);
  c += vec3(.010, .022, .018) * (noise(p * 1.6 + uTime * .02) - .5);
  return c;
}`,
  lines: `
vec3 path(float id, float t) {
  float s = id / uCount;
  float a1 = hash(id + .1) - .5, a2 = hash(id + .2) - .5, a3 = hash(id + .3) - .5, a4 = hash(id + .4);
  float u = mix(-1.15, 1.95, t);
  float own = accord(uTime - a4 * 7. - 3. * sin(s * TAU));
  float loose = 1. - own * (1. - .35 * uEnergy);
  float alone = step(.45, a4);

  // Where it comes from, how near it passes, how it turns.
  float from = s * TAU + uTime * .021 + loose * (a1 * .24 + .42 * sin(s * TAU * 3. + uTime * .05)) + alone * a3 * 2.;
  float form = 1. + .20 * cos(2. * from + uTime * .037) + .11 * cos(3. * from - uTime * .029);
  float near = .44 * form * (1. + loose * (a2 * .80 + .50 * sin(s * TAU * 5. - uTime * .06)));
  float turning = .62 + .34 * sin(uTime * .031) + loose * (a3 * .42 + .42 * sin(s * TAU * 2. + uTime * .04));
  float past = sqrt(u * u + .12);
  vec2 q = turn(from + turning * past) * vec2(u, near);

  // What was learnt goes on in one's own rhythm, further out and more so.
  float after = smoothstep(-.1, 1.7, u);
  float w = uTime * (.07 + .06 * a4);
  float reach = after * (.10 + .17 * loose + .25 * alone);
  q += reach * vec2(sin(u * (1.5 + 1.2 * a4) + w + a1 * TAU), cos(u * (1.2 + a2) - w * .8 + a3 * TAU));

  float lift = .42 * u * sin(from * 2. + uTime * .03) + .25 * a2 * loose;
  return vec3(q, lift);
}
vec2 view(vec3 v) {
  v.yz = turn(.62 + .20 * sin(uTime * .033)) * v.yz;
  v.xy = turn(.42 + .22 * sin(uTime * .023)) * v.xy;
  return v.xy / (1. - .24 * v.z) * .96 + vec2(.06, .14);
}
vec2 curve(float id, float t) {
  vec2 p = view(path(id, t));
  vec2 to = p - uPointer;
  return p + to * uEnergy * .16 * exp(-dot(to, to) * 5.);
}
float head(float id) {
  float pace = .018 + .030 * hash(id + .9);
  return fract(hash(id + .6) + uTime * pace) * 1.3 - .1;
}
void ink(float id, float t, vec2 p, out vec4 colour, out float width) {
  float tone = hash(id + .8);
  vec3 ivory = vec3(.92, .90, .80), sage = vec3(.50, .64, .50), gold = vec3(.88, .69, .36);
  vec3 c = tone < .42 ? sage : tone < .74 ? ivory : gold;
  float z = path(id, t).z;
  float near = smoothstep(-.9, .9, z);
  // What has been walked shows clearly and fades with time; what lies ahead is faint.
  float behind = head(id) - t;
  float walked = behind > 0. ? exp(-behind * 3.2) : exp(behind * 60.);
  float ends = smoothstep(0., .22, t) * smoothstep(1., .70, t);
  float a = (.05 + .10 * near + .40 * walked) * ends;
  float began = smoothstep(0., .12, uOpen * 1.5 - hash(id + .55) * .5 - t * .85);
  vec2 to = p - uPointer;
  a *= began * mix(.16, 1., hush(p)) * (1. + uEnergy * (.2 + .9 * exp(-dot(to, to) * 5.)));
  colour = vec4(c, a);
  width = .7 + .35 * walked + .5 * step(.94, tone);
}`,
  dots: `
void dot_(float id, out vec2 p, out vec4 colour, out float size) {
  float t = head(id);
  p = curve(id, clamp(t, 0., 1.));
  float began = smoothstep(0., .12, uOpen * 1.5 - hash(id + .55) * .5 - t * .85);
  float a = smoothstep(.02, .14, t) * smoothstep(.98, .86, t) * mix(.1, 1., hush(p));
  // Before the way is found there is only the point itself.
  a *= max(began, 0.);
  colour = vec4(mix(vec3(.95, .96, .90), vec3(1., .88, .58), step(.8, hash(id + .8))), a * .95);
  size = 1.7 + 1.7 * pow(hash(id + .35), 3.);
}`,
};
