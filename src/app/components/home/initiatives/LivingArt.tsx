import { useEffect, useRef, useState, type RefObject } from "react";
import type { InitiativeId } from "../../../data/independentInitiatives";
import type { Stage } from "./stage";

/**
 * One initiative's drawing. It runs only while it is on screen in an open tab.
 * With reduced motion, or without WebGL2, a still picture of it is shown.
 */
export function LivingArt({ id, tile, paused }: { id: InitiativeId; tile: RefObject<HTMLElement | null>; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const update = useRef(() => {});
  const stopped = useRef(paused);
  const [still, setStill] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setStill(reduced.matches);
    reduced.addEventListener("change", change);
    return () => reduced.removeEventListener("change", change);
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const host = tile.current;
    if (still || !el || !host) return;
    let gone = false, visible = false;

    update.current = () => stage.current?.play(visible && !document.hidden && !stopped.current);

    // The drawing code is small, so it is fetched at once: a slow answer would
    // leave the tile empty. Its shaders compile as the tile comes near.
    const drawing = import("./worlds");
    drawing.catch(() => { if (!gone) setStill(true); });
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      try {
        const { createStage, WORLDS } = await drawing;
        if (gone) return;
        stage.current = createStage(el, WORLDS[id], () => setStill(true));
        if (stage.current) update.current();
        else setStill(true);
      } catch {
        if (!gone) setStill(true);
      }
    }, { rootMargin: "400px 0px" });
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update.current(); }, { threshold: 0.05 });
    near.observe(host);
    seen.observe(host);

    const visibility = () => update.current();
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = host.getBoundingClientRect();
      stage.current?.point(e.clientX - box.left, e.clientY - box.top);
      stage.current?.energise(true);
    };
    const leave = () => stage.current?.energise(false);
    const focus = (e: FocusEvent) => { if ((e.target as Element).matches(":focus-visible")) stage.current?.energise(true); };
    document.addEventListener("visibilitychange", visibility);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("focusin", focus);
    host.addEventListener("focusout", leave);

    return () => {
      gone = true;
      near.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("focusin", focus);
      host.removeEventListener("focusout", leave);
      stage.current?.destroy();
      stage.current = null;
    };
  }, [id, still, tile]);

  useEffect(() => {
    stopped.current = paused;
    update.current();
  }, [paused]);

  return still ? (
    <img src={`/home/initiative-${id}.webp`} alt="" loading="lazy" decoding="async" className="absolute inset-0 -z-10 w-full h-full object-cover" />
  ) : (
    <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 block w-full h-full" />
  );
}
