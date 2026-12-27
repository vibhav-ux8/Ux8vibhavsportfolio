import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

/** The timing every entrance shares. */
export const RISE = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

interface RevealProps {
  children: ReactNode;
  /** Seconds to wait, so neighbours arrive one after another. */
  delay?: number;
  as?: "div" | "li" | "header" | "article";
  className?: string;
  style?: CSSProperties;
}

/** The site's entrance: content rises and fades in, once, as it scrolls into view. */
export function Reveal({ children, delay = 0, as = "div", className, style }: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ ...RISE, delay }}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  );
}

/** The gradient line that draws itself above the site's headings. */
export function AccentLine({ width = 60, className = "" }: { width?: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      initial={reduceMotion ? false : { width: 0 }}
      whileInView={{ width }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      style={reduceMotion ? { width } : undefined}
      className={`h-1 bg-gradient-to-r from-primary to-purple-600 rounded-full ${className}`}
    />
  );
}
