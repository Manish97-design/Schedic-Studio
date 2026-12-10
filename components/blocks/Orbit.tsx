"use client";

import { useEffect, useId, useRef } from "react";
import { BrandSymbol } from "@/components/ui/Logo";
import { HighlightChip } from "@/components/ui/HighlightChip";
import { gsap } from "@/lib/motion/gsap";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotion";
import { useSyncedHighlight } from "@/lib/motion/useSyncedHighlight";

/**
 * The hero visual: three rings, five service chips, the S symbol at the centre,
 * two satellites and the travelling highlight.
 *
 * - Rings draw in on load (stroke-dashoffset through an SVG mask, 1.2s)
 * - Ring layers rotate at 60s / 44s / 30s; chips counter-rotate to stay upright
 * - Highlight travels Website → Shopify → Integrations → Dashboards → SOPs
 * - interactive: mouse parallax tilt up to 6 degrees (fine pointers)
 * Reduced motion: static, no rotation, no tilt.
 *
 * Geometry is designed at 640px and scales with the container (cqw units).
 */

type Ring = {
  /** Diameter as a fraction of the orbit. */
  d: number;
  duration: number;
  dashed?: boolean;
  /** Chips at the top and bottom of the ring: [label, highlight order]. */
  top?: [string, number];
  bottom?: [string, number];
  satellite?: "right" | "left";
};

const RINGS: Ring[] = [
  { d: 620 / 640, duration: 60, top: ["Website", 0], bottom: ["SOPs", 4], satellite: "right" },
  { d: 450 / 640, duration: 44, dashed: true, top: ["Integrations", 2], bottom: ["Shopify", 1], satellite: "left" },
  { d: 280 / 640, duration: 30, top: ["Dashboards", 3] },
];

const MAX_TILT = 6;

export function Orbit({
  size = 640,
  theme = "light",
  interactive = true,
  className = "",
}: {
  /** Maximum width in px; the orbit shrinks to fit its container. */
  size?: number;
  theme?: "light" | "dark";
  interactive?: boolean;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const maskId = useId();
  useSyncedHighlight(rootRef);

  const dark = theme === "dark";
  const hair = dark ? "stroke-cream/16" : "stroke-ink/16";
  const cross = dark ? "bg-cream/8" : "bg-ink/8";
  const label = dark ? "text-cream/50" : "text-ink-label";

  // Mouse parallax tilt.
  useEffect(() => {
    const root = rootRef.current;
    const tilt = tiltRef.current;
    if (!interactive || !root || !tilt) return;
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    gsap.set(tilt, { transformPerspective: 1200 });
    const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      ry(gsap.utils.clamp(-1, 1, nx) * MAX_TILT);
      rx(gsap.utils.clamp(-1, 1, -ny) * MAX_TILT);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(tilt);
    };
  }, [interactive]);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Five services orbiting the Schedic Studio symbol: Website, Shopify, Integrations, Dashboards and SOPs"
      className={`@container relative aspect-square w-full ${className}`}
      style={{ maxWidth: size }}
    >
      <div ref={tiltRef} className="absolute inset-0" aria-hidden="true">
        {/* Crosshair */}
        <div className={`absolute inset-x-0 top-1/2 h-px ${cross}`} />
        <div className={`absolute inset-y-0 left-1/2 w-px ${cross}`} />

        {/* Ring strokes, drawn in through a mask */}
        <svg viewBox="0 0 640 640" className="absolute inset-0 size-full overflow-visible">
          <defs>
            {RINGS.map((ring, i) => (
              <mask key={i} id={`${maskId}-${i}`} maskUnits="userSpaceOnUse" x="-20" y="-20" width="680" height="680">
                <circle
                  cx="320"
                  cy="320"
                  r={(ring.d * 640) / 2}
                  pathLength={1}
                  fill="none"
                  stroke="white"
                  strokeWidth="8"
                  transform="rotate(-90 320 320)"
                  style={{
                    strokeDasharray: 1,
                    strokeDashoffset: 1,
                    animation: `draw 1.2s cubic-bezier(0.2,0.8,0.2,1) ${0.1 + i * 0.15}s both`,
                  }}
                />
              </mask>
            ))}
          </defs>
          {RINGS.map((ring, i) => (
            <circle
              key={i}
              cx="320"
              cy="320"
              r={(ring.d * 640) / 2}
              fill="none"
              className={hair}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              strokeDasharray={ring.dashed ? "4 6" : undefined}
              mask={`url(#${maskId}-${i})`}
            />
          ))}
        </svg>

        {/* Rotating layers with chips and satellites */}
        {RINGS.map((ring, i) => (
          <div
            key={i}
            className="motion-loop absolute top-1/2 left-1/2"
            style={{
              width: `${ring.d * 100}%`,
              height: `${ring.d * 100}%`,
              translate: "-50% -50%",
              animation: `spin ${ring.duration}s linear infinite`,
            }}
          >
            {ring.satellite === "right" && (
              <span className="absolute top-1/2 left-full size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange" />
            )}
            {ring.satellite === "left" && (
              <span
                className={`absolute top-1/2 left-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ${dark ? "bg-cream" : "bg-ink"}`}
              />
            )}
            {(["top", "bottom"] as const).map((pos) => {
              const chip = ring[pos];
              if (!chip) return null;
              return (
                <div
                  key={pos}
                  className="motion-loop absolute left-1/2"
                  style={{
                    top: pos === "top" ? 0 : "100%",
                    translate: "-50% -50%",
                    animation: `unspin ${ring.duration}s linear infinite`,
                  }}
                >
                  <HighlightChip label={chip[0]} order={chip[1]} theme={theme} />
                </div>
              );
            })}
          </div>
        ))}

        {/* Centre symbol */}
        <div className="absolute top-1/2 left-1/2 h-[16.25%] -translate-x-1/2 -translate-y-1/2">
          <BrandSymbol ground={dark ? "dark" : "light"} height={104} className="h-full w-auto" />
        </div>

        <span className={`absolute top-2 left-2 font-mono text-[10px] tracking-[0.18em] ${label}`}>SYS.01</span>
        <span className={`absolute right-2 bottom-2 font-mono text-[10px] tracking-[0.18em] ${label}`}>
          5 SERVICES / 1 PARTNER
        </span>
      </div>
    </div>
  );
}
