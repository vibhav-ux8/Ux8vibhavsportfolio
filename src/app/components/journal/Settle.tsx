import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { RISE } from "../work/Reveal";

/**
 * The Writing page's entrance: a short rise into place. Unlike Reveal it never
 * hides anything, so the writing can be read even if the animation doesn't run.
 */
export function Settle({ children, delay = 0, as = "div", className }: { children: ReactNode; delay?: number; as?: "div" | "li" | "header" | "article"; className?: string }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag initial={reduceMotion ? false : { y: 24 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ ...RISE, delay }} className={className}>
      {children}
    </Tag>
  );
}
