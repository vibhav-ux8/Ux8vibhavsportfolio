// A small WebGL2 stage for drawings made of fine threads and lines. Each world (dharmic.ts,
// srujanalaya.ts, svadharma.ts) brings its own mathematics as GLSL; the stage
// only turns curves into smooth strokes, keeps the clock and saves power.

/** One generative system. */
export interface World {
  /** GLSL shared by every shader of the world. */
  common?: string;
  /** Colour of the ground: `vec3 ground(vec2 p, vec2 uv)`. p is in art units, uv runs 0 to 1 upwards. */
  ground: string;
  /**
   * `vec2 curve(float id, float t)` returns a point of line `id`, and
   * `void ink(float id, float t, vec2 p, out vec4 colour, out float width)`
   * its colour (alpha is opacity) and width in CSS pixels.
   */
  lines?: string;
  /** Optional dots: `void dot_(float id, out vec2 p, out vec4 colour, out float size)`. */
  dots?: string;
  dotCount?: number;
  /** Lines on a full-size and on a small tile. */
  count?: [number, number];
  segments?: number;
  /** For a world that has to be thought out before it is drawn. The shaders get it as `uMap`, `uTrail` and `uWalker`. */
  mind?: () => Mind;
  /** Where the clock starts, in seconds. */
  from: number;
  /** Seconds the first unfolding takes. */
  opening: number;
}

export interface Mind {
  /** Columns and rows of the map. */
  size: [number, number];
  /** RGBA bytes for the map, x and y pairs for the trail, and one place. */
  at(time: number): { map: Uint8Array; trail: Float32Array; walker: [number, number] };
}

const HEAD = `#version 300 es
precision highp float;
precision highp int;
uniform float uTime;    // seconds
uniform float uOpen;    // 0 to 1, the first unfolding
uniform float uEnergy;  // 0 to 1, while the tile is pointed at
uniform vec2 uPointer;  // art units
uniform vec2 uSize;     // CSS pixels
uniform vec2 uCentre;   // CSS pixels from the bottom left
uniform float uUnit;    // CSS pixels in one art unit
uniform float uRatio;   // device pixels in one CSS pixel
uniform float uCount;
const float PI = 3.14159265, TAU = 6.2831853;
vec2 cis(float a) { return vec2(cos(a), sin(a)); }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float hash(float n) { return fract(sin(n * 127.1 + 11.7) * 43758.5453); }
float hash2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + 1.), f.x), f.y);
}
/** Quiet towards the foot of the tile, where the words stand, and around the arrow. */
float hush(vec2 p) {
  vec2 px = p * uUnit + uCentre;
  float corner = length(px - uSize + .07 * uSize.x + 14.);
  return smoothstep(.10, .50, px.y / uSize.y) * mix(.35, 1., smoothstep(14., 64., corner));
}
`;

const GROUND_VERTEX = `
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`;

const GROUND_FRAGMENT = `
out vec4 colour;
void main() {
  vec2 px = gl_FragCoord.xy / uRatio;
  vec3 c = ground((px - uCentre) / uUnit, px / uSize);
  // A little grain keeps the dark gradients from banding.
  c += (hash2(gl_FragCoord.xy * .013 + 3.1) + hash2(gl_FragCoord.yx * .017 + 7.7) - 1.) / 255.;
  colour = vec4(c, 1);
}`;

const LINE_VERTEX = `
uniform float uSegments;
out vec4 vInk;
out vec2 vEdge; // distance from the middle of the stroke and half its width, in device pixels
void main() {
  float id = float(gl_InstanceID);
  float t = float(gl_VertexID >> 1) / uSegments;
  float side = float(gl_VertexID & 1) * 2. - 1.;
  float dt = .25 / uSegments;
  vec2 p = curve(id, t);
  vec2 d = curve(id, t + dt) - p;
  d = length(d) > 1e-6 ? normalize(d) : vec2(1, 0);
  vec4 c; float w;
  ink(id, t, p, c, w);
  float device = w * uRatio;
  // Hairlines thinner than a pixel keep one pixel and give up opacity instead.
  c.a *= min(1., device);
  device = max(1., device);
  float reach = device * .5 + 1.;
  vInk = c;
  vEdge = vec2(side * reach, device * .5);
  vec2 px = p * uUnit + uCentre + vec2(-d.y, d.x) * side * reach / uRatio;
  gl_Position = vec4(px / uSize * 2. - 1., 0, 1);
}`;

const LINE_FRAGMENT = `
in vec4 vInk;
in vec2 vEdge;
out vec4 colour;
void main() {
  float a = clamp(vEdge.y + .5 - abs(vEdge.x), 0., 1.) * vInk.a;
  colour = vec4(vInk.rgb * a, a);
}`;

const DOT_VERTEX = `
out vec4 vInk;
out float vRadius;
void main() {
  vec2 p; vec4 c; float size;
  dot_(float(gl_VertexID), p, c, size);
  vInk = c;
  vRadius = size * uRatio * .5;
  gl_PointSize = vRadius * 2. + 2.;
  gl_Position = vec4((p * uUnit + uCentre) / uSize * 2. - 1., 0, 1);
}`;

const DOT_FRAGMENT = `
in vec4 vInk;
in float vRadius;
out vec4 colour;
void main() {
  float d = length(gl_PointCoord - .5) * (vRadius * 2. + 2.);
  float a = clamp(vRadius + .5 - d, 0., 1.) * vInk.a;
  colour = vec4(vInk.rgb * a, a);
}`;

type Uniforms = Record<string, number | number[]>;

export interface Stage {
  /** Starts or stops the clock. */
  play(on: boolean): void;
  point(x: number, y: number): void;
  energise(on: boolean): void;
  /** Draws one moment, for checking and for the still pictures. */
  paint(time: number, open?: number, energy?: number): void;
  destroy(): void;
}

/** Sets a world on a canvas, or returns null where WebGL2 is missing. */
export function createStage(canvas: HTMLCanvasElement, world: World, lost: () => void): Stage | null {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = (vertex: string, fragment: string) => {
    const p = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, HEAD + (world.common ?? "") + source);
      gl.compileShader(shader);
      gl.attachShader(p, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      const [v, f] = gl.getAttachedShaders(p)!;
      throw new Error([gl.getProgramInfoLog(p), gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)].join("\n"));
    }
    const places = new Map<string, WebGLUniformLocation | null>();
    return {
      sample(units: Record<string, number>) {
        gl.useProgram(p);
        for (const [name, unit] of Object.entries(units)) gl.uniform1i(gl.getUniformLocation(p, name), unit);
      },
      use(values: Uniforms) {
        gl.useProgram(p);
        for (const [name, value] of Object.entries(values)) {
          if (!places.has(name)) places.set(name, gl.getUniformLocation(p, name));
          const place = places.get(name)!;
          if (typeof value === "number") gl.uniform1f(place, value);
          else gl.uniform2fv(place, value);
        }
      },
    };
  };

  const ground = program(GROUND_VERTEX, world.ground + GROUND_FRAGMENT);
  const lines = world.lines ? program(world.lines + LINE_VERTEX, LINE_FRAGMENT) : null;
  const dots = world.dots ? program(world.lines + world.dots + DOT_VERTEX, DOT_FRAGMENT) : null;
  // Every position comes from the shaders, so there are no buffers to fill.
  gl.bindVertexArray(gl.createVertexArray());
  gl.enable(gl.BLEND);

  const mind = world.mind?.();
  const texture = (unit: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  };
  if (mind) {
    texture(0);
    texture(1);
    for (const each of [ground, lines, dots]) each?.sample({ uMap: 0, uTrail: 1 });
  }

  let w = 0, h = 0, ratio = 1, sharpness = 2;
  let time = world.from, open = 0, energy = 0, aim = 0;
  let pointer = [0, 0.1], target = [0, 0.1];

  const paint = () => {
    if (!w || !h || gl.isContextLost()) return;
    // One art unit is half the width; tall, narrow tiles keep the same framing.
    const unit = Math.min(w, h * 0.8) / 2;
    const count = world.count?.[w * h < 90000 ? 1 : 0] ?? 0;
    const segments = world.segments ?? 0;
    const shared: Uniforms = {
      uTime: time, uOpen: open, uEnergy: energy, uPointer: pointer, uSize: [w, h],
      uCentre: [w / 2, h * 0.63], uUnit: unit, uRatio: ratio, uCount: count, uSegments: segments,
    };
    if (mind) {
      const { map, trail, walker } = mind.at(time);
      gl.activeTexture(gl.TEXTURE0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, ...mind.size, 0, gl.RGBA, gl.UNSIGNED_BYTE, map);
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, trail.length / 2, 1, 0, gl.RG, gl.FLOAT, trail);
      shared.uWalker = walker;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.blendFunc(gl.ONE, gl.ZERO);
    ground.use(shared);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Light adds up.
    gl.blendFunc(gl.ONE, gl.ONE);
    if (lines) {
      lines.use(shared);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 2 * (segments + 1), count);
    }
    if (dots) {
      dots.use(shared);
      gl.drawArrays(gl.POINTS, 0, world.dotCount!);
    }
  };

  const resize = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    ratio = Math.min(sharpness, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    paint();
  };

  let frame = 0, last = 0, slow = 0, seen = 0, strikes = 0, skip = false, half = false;
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (half && (skip = !skip)) return;
    const gap = now - last;
    last = now;
    const dt = Math.min(0.05, gap / 1000);
    time += dt;
    open = Math.min(1, open + dt / world.opening);
    energy += (aim - energy) * (1 - Math.exp(-dt * 1.8));
    for (const i of [0, 1]) pointer[i] += (target[i] - pointer[i]) * (1 - Math.exp(-dt * 2.2));
    paint();
    // Where frames keep coming late, give up sharpness first and then every second frame.
    if (!half && gap < 500) {
      seen++;
      if (gap > 26) slow++;
      if (seen >= 60) {
        strikes = slow > 30 ? strikes + 1 : 0;
        if (strikes === 3) {
          strikes = 0;
          if (ratio > 1) { sharpness = ratio > 1.5 ? 1.5 : 1; resize(); }
          else half = true;
        }
        seen = slow = 0;
      }
    }
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener("webglcontextlost", lost);
  resize();

  return {
    play(on) {
      cancelAnimationFrame(frame);
      if (!on) return;
      last = performance.now();
      seen = slow = strikes = 0;
      frame = requestAnimationFrame(tick);
    },
    point(x, y) {
      const unit = Math.min(w, h * 0.8) / 2;
      target = [(x - w / 2) / unit, (h * 0.37 - y) / unit];
    },
    energise(on) { aim = on ? 1 : 0; },
    paint(at, opened = 1, lit = 0) { time = at; open = opened; energy = lit; paint(); },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
