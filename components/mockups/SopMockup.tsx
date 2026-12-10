"use client";

import { motion } from "motion/react";
import { useInViewPlay } from "@/lib/motion/useInViewPlay";
import { Line, mock, type MockTheme } from "./Frame";

const STEPS = [
  "Create the client folder",
  "Send the welcome pack",
  "Book the kickoff call",
  "Set up tool access",
  "Review after 30 days",
];

/** An SOP checklist: items tick off one after another when in view. */
export function SopMockup({ theme = "light", className = "" }: { theme?: MockTheme; className?: string }) {
  const t = mock[theme];
  const { ref, play, t: tr } = useInViewPlay();

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Illustration of a standard operating procedure checklist being completed step by step"
      className={`rounded-[20px] border p-5 md:p-7 ${t.frame} ${className}`}
    >
      <div aria-hidden="true">
        <div className={`flex items-center justify-between border-b pb-4 ${t.hair}`}>
          <span className={`font-mono text-[10px] tracking-[0.2em] ${t.label}`}>SOP / 04 / CLIENT ONBOARDING</span>
          <span className="rounded-full bg-orange px-2.5 py-1 font-mono text-[9px] font-bold tracking-[0.16em] text-ink">
            V2
          </span>
        </div>
        <div className="mt-5 space-y-2">
          <span className={`block h-3.5 w-2/3 rounded-full ${t.lineStrong}`} />
          <Line w="45%" className={t.line} />
        </div>

        <ol className="mt-6 space-y-2">
          {STEPS.map((step, i) => {
            const at = 0.3 + i * 0.35;
            return (
              <li key={step} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${t.surface}`}>
                <span className={`relative flex size-6 shrink-0 items-center justify-center rounded-full border ${t.hair}`}>
                  <motion.span
                    className="absolute inset-[-1px] rounded-full bg-orange"
                    initial={{ scale: 0 }}
                    animate={play ? { scale: 1 } : undefined}
                    transition={{ ...tr(at, 0.35), ease: [0.34, 1.56, 0.64, 1] }}
                  />
                  <svg viewBox="0 0 24 24" className="relative size-3.5">
                    <motion.path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      fill="none"
                      className="stroke-ink"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={play ? { pathLength: 1 } : undefined}
                      transition={tr(at + 0.15, 0.35)}
                    />
                  </svg>
                </span>
                <motion.span
                  className="text-[13px] font-medium md:text-[14px]"
                  initial={{ opacity: 0.45 }}
                  animate={play ? { opacity: 1 } : undefined}
                  transition={tr(at, 0.3)}
                >
                  {step}
                </motion.span>
                <span className={`ml-auto font-mono text-[10px] ${t.label}`}>0{i + 1}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
