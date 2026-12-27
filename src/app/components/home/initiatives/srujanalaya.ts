import type { World } from "./stage";

// Srujanalaya. A fine cloth that weaves itself.
//
// Warp threads hang from the top. Weft threads glide across them from either
// side, a dozen and more at a time, each at its own point of the way, over one
// warp thread and under the next. Behind them they are pressed together and
// become cloth, which moves on slowly to make room for more.
//
// The pattern is ikat: each weft thread is dyed along its length before it is
// woven. While it travels it carries only scattered dashes of colour. The figures
// appear when it settles among its neighbours. What is woven keeps changing, band
// by band, and does not come round again.

export const srujanalaya: World = {
  from: 400,
  opening: 10,
  ground: `
const float RATE = 4.;   // threads laid in a second
const float FREE = 27.;   // threads on their way across at one time
const float LOOSEN = .075;

vec3 dye(float n) {
  n = mod(n, 9.);
  if (n < 1.) return vec3(.93, .07, .36);  // rani pink
  if (n < 2.) return vec3(1., .60, .04);   // turmeric
  if (n < 3.) return vec3(.00, .60, .62);  // peacock
  if (n < 4.) return vec3(.90, .16, .07);  // vermilion
  if (n < 5.) return vec3(.13, .20, .70);  // indigo
  if (n < 6.) return vec3(.42, .72, .13);  // parrot green
  if (n < 7.) return vec3(.55, .13, .60);  // jamun
  if (n < 8.) return vec3(1., .40, .08);   // saffron
  return vec3(.98, .92, .78);              // undyed silk
}
float tri(float x) { return abs(fract(x) - .5) * 2.; }

/** Warp stripes, narrow and wide. */
vec3 warpDye(float i) {
  float g = floor(i / 11.);
  float k = hash(g + 3.);
  float fine = mod(i, 11.);
  float n = floor(hash(g * 1.7 + 9.) * 9.);
  return dye(fine < 1. ? 8. : k < .25 && mod(i, 2.) < 1. ? n + 4. : n);
}

/** What is dyed on weft thread r where it will cross warp thread i. The second value says how much it shows. */
vec4 weftDye(float i, float r) {
  float size = 74.;
  float band = floor(r / size), at = mod(r, size);
  float kind = floor(hash(band * 1.31 + .7) * 5.);
  float n = floor(hash(band + 5.) * 9.);
  vec3 one = dye(n), two = dye(n + 2. + floor(hash(band + 8.) * 3.)), three = dye(n + 5. + floor(hash(band + 2.) * 3.)), pale = dye(8.);

  // Plain stripes and a line of gold part one band from the next.
  if (at < 12.) return vec4(at < 2. || at >= 10. ? pale : at < 5. ? two : at < 7. ? dye(1.) : three, 1.);

  // Dyed threads never line up exactly, which feathers the edges.
  i += (hash(r * 1.9) - .5) * 2.6;
  float y = (at - 12.) / (size - 12.);
  float d;
  if (kind < 1.) {                 // nested diamonds
    d = tri(i / 48.) + abs(y - .5) * 2.;
    return d < .32 ? vec4(pale, 1.) : d < .62 ? vec4(two, 1.) : d < .98 ? vec4(one, 1.) : d < 1.2 ? vec4(three, 1.) : vec4(one, .25);
  }
  if (kind < 2.) {                 // flames
    d = fract(y * 1.5 + tri(i / 34.) * .85);
    return d < .22 ? vec4(one, 1.) : d < .44 ? vec4(two, 1.) : d < .56 ? vec4(pale, 1.) : d < .8 ? vec4(three, 1.) : vec4(two, .2);
  }
  if (kind < 3.) {                 // temple spires, pointing both ways
    float s = tri(i / 25.);
    return s > y * 1.15 ? vec4(one, 1.) : 1. - s > (1. - y) * 1.6 ? vec4(two, 1.) : vec4(three, .9);
  }
  if (kind < 4.) {                 // small flowers set in brick order
    float row = floor(y * 2.);
    vec2 q = vec2(fract(i / 31. + row * .5) - .5, (fract(y * 2.) - .5) * 1.02);
    float a = atan(q.y, q.x);
    d = length(q) * (1. + .28 * cos(a * 6.));
    return d < .10 ? vec4(dye(1.), 1.) : d < .30 ? vec4(two, 1.) : d < .37 ? vec4(pale, 1.) : vec4(one, .85);
  }
  d = fract((i + r * .9 * (hash(band + 4.) < .5 ? -1. : 1.)) / 46.);   // slanting waves
  return d < .3 ? vec4(one, 1.) : d < .38 ? vec4(pale, 1.) : d < .66 ? vec4(two, 1.) : d < .74 ? vec4(dye(1.), 1.) : vec4(three, 1.);
}

/** Round thread, lit from above on the left. v runs from -1 to 1 across it. */
float body(float v) { return .50 + .62 * sqrt(max(0., 1. - v * v)) - .16 * v; }

vec3 loom(vec2 px) {
  // Fine, but never so fine that an ordinary screen would shimmer as the cloth moves.
  float pitch = max(max(1.7, uSize.x / 200.), 2.5 / uRatio);
  float laid = uTime * RATE;
  vec2 q = px - vec2(uSize.x * .5, uSize.y * .66);
  q = turn(-.10) * q;

  // The cloth hangs in slow folds. They deepen away from the loom.
  float down = smoothstep(0., -.55 * uSize.y, q.y);
  float t = uTime;
  vec2 w = q / uSize.x;
  float fold = sin(w.x * 7. + w.y * 5. + t * .21) + .6 * sin(w.x * 12. - w.y * 7. - t * .17 + 1.);
  float slope = cos(w.x * 7. + w.y * 5. + t * .21) + .72 * cos(w.x * 12. - w.y * 7. - t * .17 + 1.);
  q.y += fold * uSize.x * .013 * (.25 + down);
  q.x += slope * uSize.x * .008 * (.2 + down);

  // A hand passing over raises it a little.
  vec2 hand = turn(-.10) * (uPointer * uUnit + uCentre - vec2(uSize.x * .5, uSize.y * .66));
  vec2 to = (px - (uPointer * uUnit + uCentre)) / uSize.x;
  float touch = uEnergy * exp(-dot(to, to) * 16.);
  q -= to * uSize.x * .16 * touch;
  slope += touch * to.x * 9.;

  // The free warp sways like strings.
  float up = max(0., q.y / uSize.y);
  q.x += sin(q.y * .012 + t * .5 + w.x * 5.) * up * uSize.x * .035;

  float i = floor(q.x / pitch + .5);
  float u = q.x / pitch - i;

  // Which weft thread is here: evenly pressed in the cloth, wider apart and bowed above it.
  float x = q.x / (uSize.x * .5);
  float b = q.y / pitch;
  for (int k = 0; k < 2; k++) {
    float c = max(0., b);
    float bow = (1. - x * x) * 9. * smoothstep(0., FREE, c);
    float d = q.y / pitch - bow;
    b = d > 0. ? (sqrt(1. + 4. * LOOSEN * d) - 1.) / (2. * LOOSEN) : d;
  }
  float r = floor(b + laid + .5);
  float br = r - laid;                                   // threads still to be pressed before this one is
  float gap = 1. + 2. * LOOSEN * max(0., br);            // distance to its neighbour
  float v = (b + laid - r) * gap;

  // How far across it has come, from one side or the other.
  float side = mod(r, 2.) < 1. ? 1. : -1.;
  float gone = clamp((FREE - br) / (FREE * .93) - .06 * hash(r), 0., 1.);
  gone = gone * gone * (3. - 2. * gone);
  // The first cloth grows from the foot upwards.
  float started = clamp(uOpen * 2.6 - 1.05 - (br * pitch / uSize.y + .66) * 1.1, 0., 1.);
  gone = min(gone, started);
  float tip = mix(-1.16, 1.16, gone);
  float past = (tip - x * side) * uSize.x * .5;           // pixels behind the tip
  bool weft = past > 0. && br < FREE;

  float strung = smoothstep(0., .02, uOpen * 3.4 - hash(i) * .7 - (1. - px.y / uSize.y) * 1.1);
  float loose = mix(1., smoothstep(-7., 3., br), gone);

  vec4 dyed = weftDye(br > 1. ? i + u : i, r);
  float n = mod(i + r, 2.);
  // In the figures the weft floats over four threads and dips under the fifth.
  bool over = br > 0. ? n < 1. : dyed.a > .5 ? mod(i + 2. * r, 5.) >= 1. : n < 1.;

  vec3 wall = mix(vec3(.10, .016, .022), vec3(.27, .045, .05), px.y / uSize.y);
  vec3 c = wall * (.9 + .2 * noise(px * .05));

  float warpWide = mix(1., .50, loose), weftWide = mix(1., .72, loose);
  float wu = u * 2. / warpWide, wv = v * 2. / weftWide;
  bool onWarp = abs(wu) < 1. && strung > .5, onWeft = weft && abs(wv) < 1.;
  float sheen = slope * .30 * (1. - .6 * loose);
  // Alternate warp threads stand forward and back, so there is a way through.
  float shed = 1. - .42 * loose * (mod(i, 2.) < 1. ? .5 + .5 * sin(t * .8) : .5 - .5 * sin(t * .8));
  vec3 warpC = warpDye(i) * body(wu) * (1. + sheen) * (.93 + .14 * cos(v * PI)) * shed * mix(1., .84 + .14 * sin(q.y * .021 - t * .6 + i * .05), loose);
  // Inside a figure the warp shows only as a glint of the figure's own colour.
  if (weft && dyed.a > .5) warpC = mix(warpC, dyed.rgb * .62, .88 * (1. - loose));
  vec3 weftC = dyed.rgb * body(-wv) * (1. - sheen) * (.93 + .14 * cos(u * PI));
  weftC *= .92 + .16 * sin((q.x + q.y * 1.4) * 2.4 / pitch); // the twist of the yarn
  weftC += (vec3(1., .85, .6) * .55 + dyed.rgb * .5) * exp(-max(past, 0.) / 12.) * loose;

  // Threads above cast a little shade on what is beneath.
  if (onWeft && (over || !onWarp)) c = weftC;
  else if (onWarp) c = warpC * (onWeft ? .92 : 1.);
  else if (weft && abs(wv) < 1.9) c *= .6;

  float glow = .94 + slope * .20 * (1. - loose) + .35 * touch + .10 * uEnergy;
  c *= glow;
  // Silk catches the light along each fold.
  c += (c * .5 + vec3(.10, .08, .06)) * pow(max(0., slope * .5), 3.) * .55 * (1. - loose);
  return c / (1. + max(vec3(0), c - .75) * .55);
}

vec3 ground(vec2 p, vec2 uv) {
  vec2 px = uv * uSize;
  vec3 c;
  if (uRatio > 1.75) c = loom(px);
  else {
    // Threads are only a few pixels wide on ordinary screens, so take four looks at each pixel.
    float e = .25 / uRatio;
    c = .25 * (loom(px + vec2(e, e * .5)) + loom(px + vec2(-e * .5, e)) + loom(px + vec2(-e, -e * .5)) + loom(px + vec2(e * .5, -e)));
  }
  // The finished cloth is taken into shade, where the words stand.
  float low = smoothstep(.17, .43, uv.y);
  c = mix(mix(vec3(.10, .016, .022), c, .13), c, low);
  float corner = length(px - uSize + .07 * uSize.x + 14.);
  c *= mix(.42, 1., smoothstep(14., 96., corner));
  return c;
}`,
};
