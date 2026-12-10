"use client";

import { ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useInViewPlay } from "@/lib/motion/useInViewPlay";
import { BrowserFrame, Line, mock, type MockTheme } from "./Frame";

const PRODUCTS = [
  { shape: "rounded-full", accent: true },
  { shape: "rounded-2xl", accent: false },
  { shape: "rounded-t-full", accent: false },
];

/** An online store: products stagger in, then the cart badge pops. */
export function ShopifyMockup({ theme = "light", className = "" }: { theme?: MockTheme; className?: string }) {
  const t = mock[theme];
  const { ref, play, t: tr } = useInViewPlay();
  const solid = theme === "dark" ? "bg-cream" : "bg-ink";

  return (
    <div ref={ref} className={className}>
      <BrowserFrame theme={theme} url="store.yourbusiness.co.uk" label="Illustration of an online store with products and a cart">
        <div className="p-5 md:p-7">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold tracking-[0.2em]">STORE</span>
            <span className="hidden gap-4 sm:flex">
              <Line w="36px" className={t.line} />
              <Line w="36px" className={t.line} />
            </span>
            <span className="relative">
              <ShoppingBag size={20} strokeWidth={1.6} />
              <motion.span
                initial={{ scale: 0, opacity: 0 }}
                animate={play ? { scale: 1, opacity: 1 } : undefined}
                transition={{ ...tr(1.1, 0.4), ease: [0.34, 1.56, 0.64, 1] }}
                className="absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-orange font-mono text-[9px] font-bold text-ink"
              >
                1
              </motion.span>
            </span>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <div className="space-y-2">
              <span className={`block h-3.5 w-36 rounded-full ${t.lineStrong}`} />
              <Line w="96px" className={t.line} />
            </div>
            <span className={`h-6 w-16 rounded-full border ${t.hair}`} />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={play ? { opacity: 1, y: 0 } : undefined}
                transition={tr(0.15 + i * 0.1)}
              >
                <div className={`flex aspect-square items-center justify-center rounded-xl ${t.surface}`}>
                  <span className={`size-1/2 ${p.shape} ${p.accent ? "bg-orange" : solid}`} />
                </div>
                <div className="mt-3 space-y-1.5">
                  <Line w="85%" className={t.lineStrong} />
                  <Line w="40%" className={t.line} />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={tr(0.6)}
            className="mt-6 flex h-10 items-center justify-center rounded-full bg-orange font-mono text-[10px] font-bold tracking-[0.2em] text-ink"
          >
            ADD TO CART
          </motion.div>
        </div>
      </BrowserFrame>
    </div>
  );
}
