import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

// A bundle of closed trajectories. Left to themselves they wander; slowly, and
// never all at once, they find a shared order, which is the eight of the UX8
// mark, and then lose it again. Two points travel along the bundle, as the two
// points stand beside the eight in the mark.

const TAU = Math.PI * 2;
const CYCLE = 52; // seconds from order to order
const TILT = (-60 * Math.PI) / 180; // the lean of the eight in the mark
const STEPS = 132;
const BANDS = 12; // pieces each line is drawn in, so the far side can recede
const FRAME = 1000 / 30;
const STILL_AT = 4.5; // the moment shown when nothing moves

// Pointing at the mark has always coloured it. The figure keeps that.
const TINTS = ["#5f8fd6", "#4fa877", "#dd8a52", "#9a78d0", "#d8738f"];

const smooth = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };

/** How far line s (0 to 1 through the bundle) has settled into order at a time. */
const order = (s: number, time: number) =>
  smooth(0.62 + 0.78 * Math.cos((TAU * time) / CYCLE - 0.3 - s * 1.15));

function point(t: number, s: number, time: number, m: number, yaw: number, clear: boolean, out: Float32Array) {
  // Ordered: nested eights that all pass through one centre.
  const size = 0.4 + 0.6 * s;
  const ox = Math.cos(t) * size;
  const oy = Math.sin(2 * t) * 0.44 * size;
  const oz = Math.sin(t) * 0.42 * size;
  // Unordered: slow loops whose phases drift apart through the bundle.
  const a = s * 2.1 + time * 0.045;
  const b = s * 3.4 - time * 0.031;
  const wx = 0.5 * Math.cos(t + a * 0.35) + 0.22 * Math.cos(2 * t + b) + 0.12 * Math.cos(3 * t - a);
  const wy = 0.44 * Math.sin(t + b * 0.4) + 0.2 * Math.sin(2 * t - a) + 0.12 * Math.sin(3 * t + b);
  const wz = 0.4 * Math.sin(t + a) + 0.2 * Math.cos(2 * t + b);
  const x = wx + (ox - wx) * m;
  const y = wy + (oy - wy) * m;
  const z = wz + (oz - wz) * m;
  // Turn about the long axis, then lean.
  const y2 = y * Math.cos(yaw) - z * Math.sin(yaw);
  const z2 = y * Math.sin(yaw) + z * Math.cos(yaw);
  out[0] = x * Math.cos(TILT) - y2 * Math.sin(TILT);
  // Beside the headline, the loose figure draws in and keeps to the right of it.
  if (clear) out[0] = out[0] * (0.58 + 0.42 * m) + 0.25 * (1 - m);
  out[1] = x * Math.sin(TILT) + y2 * Math.cos(TILT);
  out[2] = z2;
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, ink: string) {
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineJoin = "round";
  const lines = w < 480 ? 40 : 60;
  const scale = Math.min(w / 1.62, h / 1.98);
  const cx = w / 2, cy = h / 2;
  const yaw = 0.34 * Math.sin((TAU * time) / 71);
  const clear = h > w; // tall only on wide screens, where the text sits beside it
  const p = new Float32Array(3);
  const per = STEPS / BANDS;

  for (let i = 0; i < lines; i++) {
    const s = i / (lines - 1);
    const m = order(s, time);
    ctx.lineWidth = i === lines - 1 ? 1.25 : 0.75;
    for (let band = 0; band < BANDS; band++) {
      let depth = 0;
      ctx.beginPath();
      for (let k = 0; k <= per; k++) {
        point(((band * per + k) / STEPS) * TAU, s, time, m, yaw, clear, p);
        depth += p[2];
        if (k) ctx.lineTo(cx + p[0] * scale, cy + p[1] * scale);
        else ctx.moveTo(cx + p[0] * scale, cy + p[1] * scale);
      }
      const near = 0.5 + 0.5 * Math.max(-1, Math.min(1, depth / (per + 1) / 0.5));
      ctx.globalAlpha = 0.09 + 0.36 * near + (i === lines - 1 ? 0.2 : 0);
      ctx.stroke();
    }
  }

  ctx.globalAlpha = 1;
  for (const offset of [0.12, 0.62]) {
    point(((time / 46 + offset) % 1) * TAU, 1, time, order(1, time), yaw, clear, p);
    ctx.beginPath();
    ctx.arc(cx + p[0] * scale, cy + p[1] * scale, Math.max(3.5, scale * 0.014), 0, TAU);
    ctx.fill();
  }
}

export function EmergenceField({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const clock = useRef(STILL_AT);
  const [tint, setTint] = useState<string>();
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    let frame = 0, last = 0, visible = true, w = 0, h = 0;
    let ink = getComputedStyle(el).color;
    let recolour = 0; // the ink is read again while its colour changes
    const paint = () => { if (w && h) draw(ctx, w, h, clock.current, ink); };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME) return;
      clock.current += Math.min(0.1, (now - last) / 1000);
      last = now;
      if (now < recolour) ink = getComputedStyle(el).color;
      paint();
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (!paused && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * ratio);
      el.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    const tinted = () => {
      recolour = performance.now() + 1000;
      if (paused) setTimeout(() => { ink = getComputedStyle(el).color; paint(); }, 850);
    };
    const theme = new MutationObserver(tinted);
    resize.observe(el);
    seen.observe(el);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    el.addEventListener("transitionrun", tinted);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      el.removeEventListener("transitionrun", tinted);
      document.removeEventListener("visibilitychange", run);
    };
  }, [paused]);

  return (
    <div className={className}>
      <canvas
        ref={canvas}
        aria-hidden
        onMouseEnter={() => setTint(TINTS[Math.floor(Math.random() * TINTS.length)])}
        onMouseLeave={() => setTint(undefined)}
        className="block w-full h-full text-foreground transition-colors duration-[800ms]"
        style={tint ? { color: tint } : undefined}
      />
      <button
        type="button"
        onClick={() => setPaused((v) => !v)}
        aria-label={paused ? "Play the drawing’s motion" : "Pause the drawing’s motion"}
        className="absolute right-0 bottom-0 w-11 h-11 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-500"
      >
        {paused ? <Play aria-hidden size={15} strokeWidth={1.5} /> : <Pause aria-hidden size={15} strokeWidth={1.5} />}
      </button>
    </div>
  );
}
