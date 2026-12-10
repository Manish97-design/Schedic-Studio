"use client";

import { Fragment, useEffect, useRef } from "react";
import { HighlightChip } from "@/components/ui/HighlightChip";
import { services } from "@/content/services";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotion";
import { useSyncedHighlight } from "@/lib/motion/useSyncedHighlight";

/** Order of the flow and the highlight: Website → Shopify → Integrations → Dashboards → SOPs. */
const FLOW = ["websites", "shopify", "integrations", "dashboards", "sops"] as const;

/**
 * The five-step flow line. The wires draw left to right with scroll, an orange
 * pulse travels along each wire, and the nodes light up in sync with the Orbit.
 * Stacks vertically under 1024px. Reduced motion: drawn, no pulse.
 */
export function FlowLine({ theme = "light", className = "" }: { theme?: "light" | "dark"; className?: string }) {
  const rootRef = useRef<HTMLOListElement>(null);
  useSyncedHighlight(rootRef);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const wires = root.querySelectorAll<HTMLElement>("[data-wire-line]");
    const mm = gsap.matchMedia();
    const trigger = { trigger: root, start: "top 85%", end: "bottom 55%", scrub: 0.6 };
    mm.add("(min-width: 64rem)", () => {
      gsap.fromTo(wires, { scaleX: 0 }, { scaleX: 1, ease: "none", stagger: 0.2, scrollTrigger: trigger });
    });
    mm.add("(max-width: 63.99rem)", () => {
      gsap.fromTo(wires, { scaleY: 0 }, { scaleY: 1, ease: "none", stagger: 0.2, scrollTrigger: trigger });
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, []);

  const items = FLOW.map((slug) => services.find((s) => s.slug === slug)!);
  const line = theme === "dark" ? "bg-cream/25" : "bg-ink/25";

  return (
    <ol
      ref={rootRef}
      aria-label="How our services connect"
      className={`flex flex-col items-start lg:flex-row lg:items-center ${className}`}
    >
      {items.map((s, i) => (
        <Fragment key={s.slug}>
          {i > 0 && (
            <li
              aria-hidden="true"
              className="relative ml-10 h-8 w-px flex-none overflow-hidden lg:ml-0 lg:h-px lg:w-auto lg:flex-1"
            >
              <span
                data-wire-line
                className={`absolute inset-0 origin-top lg:origin-left ${line}`}
              />
              <span
                className="motion-loop absolute inset-x-0 top-0 h-1/5 bg-orange lg:inset-y-0 lg:h-auto lg:w-1/5 max-lg:animate-[pulse-y_2.4s_linear_infinite] lg:animate-[pulse-x_2.4s_linear_infinite]"
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            </li>
          )}
          <li className="flex-none">
            <HighlightChip label={s.short} order={i} theme={theme} size="md" />
          </li>
        </Fragment>
      ))}
    </ol>
  );
}
