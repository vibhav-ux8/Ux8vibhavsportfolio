import type { ReactNode } from "react";
import { motion } from "motion/react";

// The site's entrance: content fades in and rises as it is first scrolled to.
// Wrap the page in <MotionConfig reducedMotion="user"> so that visitors who
// prefer reduced motion get no movement.
export const RISE = { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const };

const TAGS = { div: motion.div, li: motion.li, header: motion.header, article: motion.article };

export function Reveal({ as = "div", order = 0, className, children }: {
  as?: keyof typeof TAGS;
  /** Place in a group that arrives one after another. */
  order?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = TAGS[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ ...RISE, delay: order * 0.1 }}
      className={className}
    >
      {children}
    </Tag>
  );
}
