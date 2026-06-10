"use client";

import { useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";

/**
 * Wraps Framer Motion's useInView with consistent defaults.
 *
 * Usage:
 *   const { ref, isInView } = useScrollAnimation();
 *   <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"}>
 */
export function useScrollAnimation(options?: Partial<UseInViewOptions>) {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.2,
    ...options,
  });

  return { ref, isInView };
}
