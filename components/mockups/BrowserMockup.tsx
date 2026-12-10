"use client";

import { motion } from "motion/react";
import { useInViewPlay } from "@/lib/motion/useInViewPlay";
import { BrowserFrame, Line, mock, type MockTheme } from "./Frame";

/** A website in a browser: nav, hero, button and image block rise in when in view. */
export function BrowserMockup({ theme = "light", className = "" }: { theme?: MockTheme; className?: string }) {
  const t = mock[theme];
  const { ref, play, t: tr } = useInViewPlay();
  const rise = (i: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: play ? { opacity: 1, y: 0 } : undefined,
    transition: tr(0.1 + i * 0.08),
  });

  return (
    <div ref={ref} className={className}>
      <BrowserFrame theme={theme} url="yourbusiness.co.uk" label="Illustration of a website in a browser window">
        <div className="p-5 md:p-7">
          <motion.div {...rise(0)} className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="size-4 rounded-full bg-orange" />
              <Line w="56px" className={t.lineStrong} />
            </span>
            <span className="hidden gap-4 sm:flex">
              <Line w="32px" className={t.line} />
              <Line w="32px" className={t.line} />
              <Line w="32px" className={t.line} />
            </span>
          </motion.div>

          <div className="mt-8 grid grid-cols-[1.2fr_1fr] items-center gap-6 md:mt-10">
            <div className="space-y-3">
              <motion.div {...rise(1)} className="space-y-2.5">
                <span className={`block h-4 w-[92%] rounded-full ${t.lineStrong}`} />
                <span className={`block h-4 w-[70%] rounded-full ${t.lineStrong}`} />
              </motion.div>
              <motion.div {...rise(2)} className="space-y-2 pt-2">
                <Line w="100%" className={t.line} />
                <Line w="84%" className={t.line} />
                <Line w="60%" className={t.line} />
              </motion.div>
              <motion.div {...rise(3)} className="flex gap-2 pt-3">
                <span className="h-7 w-24 rounded-full bg-orange" />
                <span className={`h-7 w-20 rounded-full border ${t.hair}`} />
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={play ? { opacity: 1, scale: 1 } : undefined}
              transition={tr(0.3, 0.9)}
              className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${t.surface}`}
            >
              <span className="absolute -right-6 -bottom-6 size-3/4 rounded-full border-[10px] border-orange" />
              <span className={`absolute top-5 left-5 size-6 rounded-full ${theme === "dark" ? "bg-cream" : "bg-ink"}`} />
            </motion.div>
          </div>

          <motion.div {...rise(4)} className={`mt-8 grid grid-cols-3 gap-3 border-t pt-5 ${t.hair}`}>
            {[0, 1, 2].map((i) => (
              <span key={i} className="space-y-2">
                <span className={`block size-5 rounded-md ${i === 0 ? "bg-orange" : t.surface}`} />
                <Line w="80%" className={t.line} />
              </span>
            ))}
          </motion.div>
        </div>
      </BrowserFrame>
    </div>
  );
}
