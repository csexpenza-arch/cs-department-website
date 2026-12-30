"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Play immediately on mount (recommended for above-the-fold hero content). */
  immediate?: boolean;
}

/**
 * Reusable GPU-composited editorial reveal wrapper.
 * Animates only transform and opacity, honors prefers-reduced-motion,
 * and uses viewport amount "some" so tall mobile blocks never stall hidden.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  immediate = false,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, y };
  const target = { opacity: 1, y: 0 };
  const transition = {
    duration: 0.56,
    delay,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: "some" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
