"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type AppearProps = {
  children: ReactNode;
  /** seconds */
  delay?: number;
  /** seconds */
  duration?: number;
  /** initial vertical offset in px */
  y?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li" | "article";
  /** trigger once when scrolled into view (default) or on mount */
  onMount?: boolean;
};

/**
 * Fade + rise reveal. Mirrors the legacy Framer "appear" spring
 * (bounce 0). Respects prefers-reduced-motion.
 */
export default function Appear({
  children,
  delay = 0,
  duration = 1.2,
  y = 24,
  className,
  as = "div",
  onMount = false,
}: AppearProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  if (reduce) {
    const Tag = as as "div";
    return <Tag className={className}>{children}</Tag>;
  }

  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration, delay, ease: [0.12, 0.23, 0.5, 1] },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      {...(onMount
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, amount: 0.15 } })}
    >
      {children}
    </MotionTag>
  );
}
