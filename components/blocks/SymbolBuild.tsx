"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

/*
 * Geometry copied verbatim from public/brand/symbol-*.svg so the symbol can be
 * animated. Shapes and colours are unchanged; only their entrance is animated.
 */
const HOOK =
  "M 213.460938 167 L 186.796875 167 C 178.511719 167 171.796875 173.714844 171.796875 182 C 171.796875 190.28125 178.511719 197 186.796875 197";
const DOTS = [
  { cx: 200.929688, cy: 206.980469 },
  { cx: 196.246094, cy: 223.640625 },
  { cx: 178.578125, cy: 226.996094 },
  { cx: 160.128906, cy: 226.996094 },
];
const DOT_R = 7.0825;

/** Brand colours per ground, as in the logo guide's symbol files. */
const COLOURS = {
  light: { hook: "stroke-orange", dots: "fill-ink" },
  dark: { hook: "stroke-orange", dots: "fill-cream" },
  orange: { hook: "stroke-white", dots: "fill-white" },
} as const;

const backOut = [0.34, 1.56, 0.64, 1] as const;

/**
 * The S symbol building itself: the hook draws (0.6s), then the four dots
 * drop in one by one, 80ms apart, with a small overshoot.
 * Plays when scrolled into view, or when `play` becomes true.
 */
export function SymbolBuild({
  ground = "dark",
  height = 64,
  play,
  className = "",
}: {
  ground?: keyof typeof COLOURS;
  height?: number;
  /** Control playback directly (e.g. on form success). Omit to play on view. */
  play?: boolean;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const go = play ?? inView;
  const c = COLOURS[ground];
  const state = reduced || go ? "shown" : "hidden";

  return (
    <svg
      ref={ref}
      viewBox="152 152 70 90"
      height={Math.max(height, 16)}
      width={Math.max(height, 16) * (70 / 90)}
      aria-hidden="true"
      className={`overflow-visible ${className}`}
    >
      <motion.path
        d={HOOK}
        fill="none"
        className={c.hook}
        strokeWidth={14.1661}
        strokeLinecap="round"
        strokeLinejoin="miter"
        initial={reduced ? false : "hidden"}
        animate={state}
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          shown: {
            pathLength: 1,
            opacity: 1,
            transition: reduced
              ? { duration: 0 }
              : { pathLength: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }, opacity: { duration: 0.01 } },
          },
        }}
      />
      {DOTS.map((dot, i) => (
        <motion.circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={DOT_R}
          className={c.dots}
          initial={reduced ? false : "hidden"}
          animate={state}
          variants={{
            hidden: { opacity: 0, y: -18 },
            shown: {
              opacity: 1,
              y: 0,
              transition: reduced ? { duration: 0 } : { duration: 0.45, ease: backOut, delay: 0.6 + i * 0.08 },
            },
          }}
        />
      ))}
    </svg>
  );
}
