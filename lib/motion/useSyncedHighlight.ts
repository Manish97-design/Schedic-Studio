"use client";

import { useEffect, type RefObject } from "react";

/**
 * Aligns every service-highlight CSS animation inside `ref` to the document
 * timeline, so the Orbit and the Flow line light up the same service at the
 * same moment, wherever they are on the page.
 */
export function useSyncedHighlight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof el.getAnimations !== "function") return;
    for (const anim of el.getAnimations({ subtree: true })) {
      const name = (anim as CSSAnimation).animationName;
      if (name === "hl-fill" || name === "hl-scale") anim.startTime = 0;
    }
  }, [ref]);
}

/** Delay for the highlight at position `i` (0 = Website) in the 10s loop. */
export const highlightDelay = (i: number) => (i === 0 ? "0s" : `${-(10 - 2 * i)}s`);
