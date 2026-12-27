import { useEffect, useRef, useState } from "react";
import { WorkImage } from "../work/ProjectImage";

/** The moment the still picture shows, so the animation carries on from it. */
const STILL_AT = 8.1;

/** Fits the finished vessel, the tallest shape, into the plate. public/work/plate-potter is drawn to the same frame. */
const frame = (w: number, h: number) => ({ x: w / 2, y: h * 0.49, R: h * 0.72 });

/**
 * The hands and vessel from the Dharmic Futures website, drawn live. The still
 * picture stays for reduced motion, data saving and browsers without WebGL.
 */
export function PotterPlate({ alt, sizes, className = "" }: { alt: string; sizes: string; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!el || saveData) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let near = false;
    let gone = false;
    let loading = false;
    let stop: (() => void) | null = null;

    const update = async () => {
      if (reduced.matches) {
        stop?.();
        stop = null;
        setLive(false);
        return;
      }
      if (!near || loading || stop) return;
      loading = true;
      try {
        const { mount } = await import("./potter/potter.js");
        if (gone || reduced.matches) return;
        stop = mount(el, { frame, from: STILL_AT, ready: () => setLive(true), lost: () => setLive(false) });
      } catch {
        // The still picture stays.
      } finally {
        loading = false;
      }
    };

    // The drawing code is about 170 KB, so it loads only as the plate comes near.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near = true;
      observer.disconnect();
      update();
    }, { rootMargin: "600px 0px" });
    observer.observe(el);
    reduced.addEventListener("change", update);

    return () => {
      gone = true;
      observer.disconnect();
      reduced.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <WorkImage name="plate-potter" alt={alt} sizes={sizes} />
      <div ref={host} aria-hidden className={`absolute inset-0 bg-[#020308] transition-opacity duration-700 ${live ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
