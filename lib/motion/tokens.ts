/**
 * Motion tokens. Every animation in the site reads its timing from here so the
 * feel stays consistent. Values match docs/BUILD_SPEC.md section 6.
 */

/** Cubic-bezier control points, usable by motion/react and CSS. */
export const ease = {
  out: [0.2, 0.8, 0.2, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
};

/** The same curves as CSS strings, for GSAP (CustomEase-free) and inline styles. */
export const easeCss = {
  out: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
};

/** GSAP equivalents (closest built-in eases). */
export const easeGsap = {
  out: "power3.out",
  inOut: "power3.inOut",
};

/** Durations in seconds. */
export const dur = {
  fast: 0.25,
  base: 0.6,
  slow: 0.9,
  /** Reduced-motion fallback: simple opacity fade. */
  reduced: 0.2,
  /** Page transition panel, each direction. */
  page: 0.5,
};

/** Stagger between items in seconds. */
export const stagger = {
  tight: 0.06,
  base: 0.07,
  loose: 0.08,
};

/** Lenis smooth-scroll interpolation. */
export const LENIS_LERP = 0.1;

/** Header becomes frosted after this many px of scroll. */
export const HEADER_SCROLL_THRESHOLD = 24;
