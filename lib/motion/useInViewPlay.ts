"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { dur, ease } from "./tokens";
import { useReducedMotion } from "./useReducedMotion";

/**
 * For "mockup life" animations: returns a ref, whether to play, and a
 * transition helper. With reduced motion everything jumps to its end state.
 */
export function useInViewPlay<T extends Element = HTMLDivElement>(amount = 0.35) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduced = useReducedMotion();
  const play = inView || reduced;
  const t = (delay = 0, duration: number = dur.base) =>
    reduced ? { duration: 0 } : { duration, delay, ease: ease.out };
  return { ref, play, reduced, t };
}
