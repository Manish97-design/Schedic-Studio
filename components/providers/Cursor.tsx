"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/motion/gsap";
import { dur, easeGsap } from "@/lib/motion/tokens";
import { useMediaQuery } from "@/lib/motion/useMediaQuery";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

type Mode = "dot" | "ring" | "view";

const INTERACTIVE = "a, button, [role='button'], label, summary, [data-cursor='ring']";

/**
 * Custom cursor for fine pointers only.
 * - 8px dot that follows the pointer with slight lag
 * - 40px ring over links and buttons
 * - 88px orange "VIEW" circle over elements with data-cursor="view"
 * Colour follows the section: ink on cream, cream on dark (data-theme="dark").
 * Hidden on touch devices and for reduced motion. Only transform and opacity animate.
 */
export function Cursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const view = viewRef.current;
    if (!enabled || !root || !dot || !ring || !view) return;

    document.documentElement.classList.add("has-custom-cursor");

    const xTo = gsap.quickTo(root, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(root, "y", { duration: 0.35, ease: "power3.out" });

    let mode: Mode | null = null;
    let visible = false;

    const setMode = (next: Mode) => {
      if (next === mode) return;
      mode = next;
      const t = { duration: dur.fast, ease: easeGsap.out, overwrite: "auto" as const };
      gsap.to(dot, { ...t, scale: next === "dot" ? 1 : 0, opacity: next === "dot" ? 1 : 0 });
      gsap.to(ring, { ...t, scale: next === "ring" ? 1 : 0.2, opacity: next === "ring" ? 1 : 0 });
      gsap.to(view, { ...t, scale: next === "view" ? 1 : 0.3, opacity: next === "view" ? 1 : 0 });
    };

    const setTheme = (target: Element | null) => {
      const themed = target?.closest("[data-theme]") as HTMLElement | null;
      root.dataset.on = themed?.dataset.theme ?? "light";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      xTo(e.clientX);
      yTo(e.clientY);
      if (!visible) {
        visible = true;
        gsap.set(root, { x: e.clientX, y: e.clientY });
        gsap.to(root, { opacity: 1, duration: dur.fast });
      }
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      setTheme(target);
      if (target?.closest("[data-cursor='view']")) setMode("view");
      else if (target?.closest(INTERACTIVE)) setMode("ring");
      else setMode("dot");
    };

    const onLeave = () => {
      visible = false;
      gsap.to(root, { opacity: 0, duration: dur.fast });
    };

    setMode("dot");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf([root, dot, ring, view]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-on="light"
      className="group pointer-events-none fixed left-0 top-0 z-[100] opacity-0"
    >
      <div
        ref={dotRef}
        className="absolute -left-1 -top-1 size-2 rounded-full bg-ink group-data-[on=dark]:bg-cream"
      />
      <div
        ref={ringRef}
        className="absolute -left-5 -top-5 size-10 rounded-full border border-ink opacity-0 group-data-[on=dark]:border-cream"
      />
      <div
        ref={viewRef}
        className="absolute -left-11 -top-11 flex size-22 items-center justify-center rounded-full bg-orange font-mono text-[12px] font-bold tracking-[0.2em] text-ink opacity-0"
      >
        VIEW
      </div>
    </div>
  );
}
