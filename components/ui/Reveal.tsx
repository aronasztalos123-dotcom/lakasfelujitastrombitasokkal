"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/* One easing across the whole site. Expo-out: fast departure, long settle —
   it reads as weight rather than as bounce. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll reveal. Wrap a block, not every child.
 *
 * Under prefers-reduced-motion this collapses to a short opacity fade rather
 * than to nothing — the content still announces itself, it just stops moving.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={
        reduce
          ? { duration: 0.15 }
          : { duration: 0.68, delay, ease: EASE }
      }
    >
      {children}
    </motion.div>
  );
}
