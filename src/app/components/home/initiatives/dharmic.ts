import type { World } from "./stage";

// Dharmic Futures. Order out of the unmanifest.
//
// The Bindu gives off closed trajectories without pause. Each keeps for life the
// law that held at the moment it was born: how far three harmonics bend it, and
// how its plane leans. The law itself drifts, on periods that never agree. So the
// figure is a record of its own past, read from the outside in: where the law held
// steady the lines fall into one harmony, where it moved they shear and interfere,
// and at the rim everything thins back into the ground.

export const dharmic: World = {
  from: 176,
  opening: 11,
  count: [300, 210],
  segments: 220,
  blend: "light",
  common: `
const float LIFE = 64.;
/** Every so often the emission nearly stops, and the field is left almost empty. */
float breath(float born) { return .5 + .5 * sin(born * TAU / 47. + 1.1 * sin(born * TAU / 131.)); }
`,
  ground: `
vec3 ground(vec2 p, vec2 uv) {
  float r = length(p * vec2(1., .92));
  vec3 c = mix(vec3(.012, .014, .034), vec3(.030, .036, .086), exp(-r * r * 1.1));
  float mist = noise(p * 1.3 + vec2(uTime * .012, -uTime * .008)) * noise(p * 2.7 - uTime * .01);
  c += vec3(.016, .018, .045) * mist * smoothstep(1.9, .2, r);
  // The Bindu.
  float b = length(p) * uUnit;
  float pulse = 1. + .12 * sin(uTime * .7) + .35 * uEnergy;
  float lit = smoothstep(0., .12, uOpen);
  vec3 gold = vec3(1., .86, .60);
  c += lit * pulse * (gold * .30 * exp(-b * b / 90.) + gold * .10 * exp(-b / 26.) + vec3(.5, .42, .5) * .05 * exp(-b / 90.));
  c = mix(c, vec3(1., .95, .84), lit * smoothstep(3.1, 1.9, b));
  return c;
}`,
  lines: `
float age(float id) { return fract(id / uCount + uTime / LIFE); }
vec3 space(float id, float t) {
  float s = age(id);
  float born = uTime - s * LIFE;
  float a = t * TAU;
  float system = mod(floor(born * uCount / LIFE + .5), 3.);
  // The plane of the orbit leans, and the lean itself goes round. Three systems
  // share the lean but not the direction: they stand a third of a turn apart,
  // draw towards one another, and part again.
  float lean = 1.16 * sin(born * .046 + .3) + .16 * sin(born * .117 + 1.);
  float apart = 1. - .42 * pow(.5 + .5 * sin(born * .033 + 2.), 2.);
  // An orbit seen from the side stays simple. One that faces us can bend.
  float bend = smoothstep(.0, .4, s) * smoothstep(.25, .95, cos(lean)) * (1. + .2 * uEnergy);
  // Three harmonics whose strengths rise and fall apart from one another.
  float m2 = pow(.5 + .5 * sin(born * .071 + .4), 2.);
  float m3 = pow(.5 + .5 * sin(born * .053 + 2.6), 2.);
  float m5 = pow(.5 + .5 * sin(born * .043 + 4.4), 2.);
  vec2 z = cis(a)
    + .30 * bend * m2 * cis(-2. * a + born * .043)
    + .26 * bend * m3 * cis(-3. * a - born * .031 + 1.)
    + .09 * bend * m5 * cis(-4. * a + born * .037);
  float r = 1.42 * pow(s, 1.1);
  float node = born * .021 + .4 * sin(born * .047) + (system - 1.) * TAU / 3. * apart;
  vec2 q = turn(-node) * z;
  vec3 v = vec3(q.x, q.y * cos(lean), q.y * sin(lean));
  v.xy = turn(node) * v.xy;
  return v * r;
}
vec2 curve(float id, float t) {
  vec3 v = space(id, t);
  float near = 1. / (1. - .22 * v.z);
  vec2 p = v.xy * near;
  vec2 to = uPointer - p;
  return p + to * .10 * uEnergy * exp(-dot(to, to) * 3.5);
}
void ink(float id, float t, vec2 p, out vec4 colour, out float width) {
  float s = age(id);
  float born = uTime - s * LIFE;
  float z = space(id, t).z;
  float near = smoothstep(-1., 1., z / (1.3 * pow(s, 1.1) + .05));
  float strong = step(.93, hash(floor(born / LIFE * uCount + .5)));
  vec3 gold = vec3(.86, .66, .36), ivory = vec3(.93, .89, .80), night = vec3(.42, .46, .78);
  vec3 c = mix(night, mix(gold, ivory, near * near), smoothstep(.0, .55, near));
  float a = mix(.12, .36, near * near) * smoothstep(0., .05, s) * smoothstep(1., .5, s);
  a *= mix(.22, 1., breath(born));
  a *= 1. + strong * 1.3;
  float open = smoothstep(s - .06, s + .1, uOpen * 1.1);
  vec2 to = uPointer - p;
  a *= open * mix(.22, 1., hush(p)) * (1. + uEnergy * (.25 + .9 * exp(-dot(to, to) * 4.)));
  colour = vec4(c, a);
  width = .62 + .5 * strong + .2 * near;
}`,
};
