"use client";

import { motion } from "motion/react";
import { BrandSymbol } from "@/components/ui/Logo";
import { useInViewPlay } from "@/lib/motion/useInViewPlay";
import { mock, type MockTheme } from "./Frame";

/* Platform nodes around a central hub, in a 400 x 300 coordinate space. */
const NODES = [
  { name: "Shopify", x: 70, y: 60 },
  { name: "Xero", x: 330, y: 60 },
  { name: "HubSpot", x: 70, y: 240 },
  { name: "Stripe", x: 330, y: 240 },
];
const HUB = { x: 200, y: 150 };

const wire = (n: { x: number; y: number }) => {
  const mx = (n.x + HUB.x) / 2;
  return `M ${n.x} ${n.y} C ${mx} ${n.y}, ${mx} ${HUB.y}, ${HUB.x} ${HUB.y}`;
};

/**
 * Connected platforms: wires draw in, then orange pulses travel between each
 * platform and the hub, in both directions. Pulses use stroke-dashoffset.
 */
export function IntegrationMockup({ theme = "light", className = "" }: { theme?: MockTheme; className?: string }) {
  const t = mock[theme];
  const { ref, play, reduced, t: tr } = useInViewPlay();
  const node =
    theme === "dark" ? "bg-charcoal-2 border-cream/15 text-cream" : "bg-white border-ink/12 text-ink";

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustration of Shopify, Xero, HubSpot and Stripe connected through one central system"
      className={`relative overflow-hidden rounded-[20px] border p-4 ${t.frame} ${className}`}
    >
      <span aria-hidden="true" className={`absolute top-4 left-5 font-mono text-[10px] tracking-[0.2em] ${t.label}`}>
        SYNC / LIVE
      </span>
      <div aria-hidden="true" className="relative aspect-[4/3]">
        <svg viewBox="0 0 400 300" className="absolute inset-0 size-full overflow-visible">
          {NODES.map((n, i) => (
            <g key={n.name}>
              <motion.path
                d={wire(n)}
                fill="none"
                className={t.stroke}
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={play ? { pathLength: 1 } : undefined}
                transition={tr(0.1 + i * 0.12, 0.9)}
              />
              {!reduced && play && (
                <path
                  d={wire(n)}
                  pathLength={1}
                  fill="none"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="motion-loop stroke-orange"
                  style={{
                    strokeDasharray: "0.12 1",
                    strokeDashoffset: 0.12,
                    animation: `dash-travel 2.2s linear ${1 + i * 0.55}s infinite ${i % 2 ? "reverse" : "normal"} both`,
                  }}
                />
              )}
            </g>
          ))}
        </svg>

        {/* Hub */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={play ? { scale: 1, opacity: 1 } : undefined}
          transition={tr(0, 0.6)}
          className={`absolute flex size-[22%] items-center justify-center rounded-full border ${node}`}
          style={{ left: `${(HUB.x / 400) * 100}%`, top: `${(HUB.y / 300) * 100}%`, translate: "-50% -50%" }}
        >
          <BrandSymbol ground={theme === "dark" ? "dark" : "light"} height={36} className="h-[42%] w-auto" />
        </motion.div>

        {/* Platform nodes */}
        {NODES.map((n, i) => (
          <motion.span
            key={n.name}
            initial={{ opacity: 0, y: 8 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={tr(0.2 + i * 0.1)}
            className={`absolute rounded-full border px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap md:px-4 md:py-2 md:text-[13px] ${node}`}
            style={{ left: `${(n.x / 400) * 100}%`, top: `${(n.y / 300) * 100}%`, translate: "-50% -50%" }}
          >
            {n.name}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
