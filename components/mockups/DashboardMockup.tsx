"use client";

import { motion } from "motion/react";
import { useInViewPlay } from "@/lib/motion/useInViewPlay";
import { BrowserFrame, Line, mock, type MockTheme } from "./Frame";

/* Illustrative shapes only: no real figures are shown. */
const BARS = [0.42, 0.58, 0.5, 0.72, 0.64, 0.86, 0.78, 0.95];
const LINE_PATH = "M0 62 C 20 58, 30 40, 50 44 S 80 30, 100 34 S 130 12, 150 18 S 180 8, 200 6";
const KPIS = ["REVENUE", "ORDERS", "CONVERSION"];

/**
 * A business dashboard: KPI tiles, a bar chart whose bars grow, and a trend
 * line that draws itself. Cream, charcoal, ink and orange only.
 */
export function DashboardMockup({ theme = "light", className = "" }: { theme?: MockTheme; className?: string }) {
  const t = mock[theme];
  const { ref, play, t: tr } = useInViewPlay();
  const bar = theme === "dark" ? "bg-cream/80" : "bg-ink";

  return (
    <div ref={ref} className={className}>
      <BrowserFrame theme={theme} url="dashboard.yourbusiness.co.uk" label="Illustration of a business dashboard with charts">
        <div className="grid grid-cols-[44px_1fr]">
          {/* Sidebar */}
          <div className={`flex flex-col items-center gap-3 border-r py-5 ${t.hair}`}>
            <span className="size-5 rounded-md bg-orange" />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`size-4 rounded-md ${t.surface}`} />
            ))}
          </div>

          <div className="p-4 md:p-6">
            <div className="grid grid-cols-3 gap-2.5">
              {KPIS.map((k, i) => (
                <motion.div
                  key={k}
                  initial={{ opacity: 0, y: 12 }}
                  animate={play ? { opacity: 1, y: 0 } : undefined}
                  transition={tr(i * 0.08)}
                  className={`rounded-xl p-3 ${t.surface}`}
                >
                  <span className={`block font-mono text-[8px] tracking-[0.16em] md:text-[9px] ${t.label}`}>{k}</span>
                  <span className={`mt-2 block h-3 w-3/4 rounded-full ${t.lineStrong}`} />
                  <span className="mt-2 flex items-center gap-1">
                    <span className={`size-1.5 rounded-full ${i === 1 ? t.dot : "bg-orange"}`} />
                    <Line w="40%" className={t.line} />
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-[1.25fr_1fr] gap-2.5">
              {/* Bar chart */}
              <div className={`rounded-xl p-3 ${t.surface}`}>
                <span className={`block font-mono text-[8px] tracking-[0.16em] md:text-[9px] ${t.label}`}>SALES / WEEK</span>
                <div className="mt-3 flex h-24 items-end gap-1.5 md:h-28">
                  {BARS.map((h, i) => (
                    <motion.span
                      key={i}
                      className={`block flex-1 origin-bottom rounded-t-[4px] ${i === BARS.length - 1 ? "bg-orange" : bar}`}
                      style={{ height: `${h * 100}%` }}
                      initial={{ scaleY: 0 }}
                      animate={play ? { scaleY: 1 } : undefined}
                      transition={tr(0.25 + i * 0.06, 0.8)}
                    />
                  ))}
                </div>
              </div>

              {/* Trend line */}
              <div className={`rounded-xl p-3 ${t.surface}`}>
                <span className={`block font-mono text-[8px] tracking-[0.16em] md:text-[9px] ${t.label}`}>TREND</span>
                <svg viewBox="0 0 200 70" className="mt-3 h-24 w-full overflow-visible md:h-28" preserveAspectRatio="none">
                  {[17, 35, 53].map((y) => (
                    <line key={y} x1="0" x2="200" y1={y} y2={y} className={t.stroke} strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  ))}
                  <motion.path
                    d={LINE_PATH}
                    fill="none"
                    className="stroke-orange"
                    strokeWidth="2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    animate={play ? { pathLength: 1 } : undefined}
                    transition={tr(0.5, 1.4)}
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}
