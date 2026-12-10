"use client";

import { AnimatePresence, motion } from "motion/react";
import { BrandSymbol } from "@/components/ui/Logo";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { dur, ease } from "@/lib/motion/tokens";
import { prefersReducedMotion } from "@/lib/motion/useReducedMotion";
import { scrollToTop, useLenis } from "./SmoothScroll";

/** If the route has not changed by now, uncover anyway. */
const SAFETY_TIMEOUT_MS = 5000;
/** How long the symbol stays on screen once the new page is ready. */
const HOLD_MS = 120;

/**
 * Route-change transition: a cream panel wipes up from the bottom, the S symbol
 * scales in at its centre, the route changes behind it, then the panel exits
 * upward to reveal the new page.
 *
 * Internal link clicks are intercepted at the document level so every link
 * (next/link or plain <a>) gets the transition without extra wiring.
 * Reduced motion: links navigate normally with no panel.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();

  const [covering, setCovering] = useState(false);
  const targetRef = useRef<string | null>(null);
  const pushedRef = useRef(false);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const start = useCallback(
    (href: string) => {
      if (targetRef.current) return; // a transition is already running
      targetRef.current = href;
      router.prefetch(href);
      setCovering(true);
      safetyRef.current = setTimeout(() => {
        targetRef.current = null;
        pushedRef.current = false;
        setCovering(false);
      }, SAFETY_TIMEOUT_MS);
    },
    [router],
  );

  // Intercept internal link clicks.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as Element | null)?.closest?.("a");
      if (!anchor || !anchor.href) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download") || anchor.dataset.noTransition !== undefined) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page or hash link
      if (prefersReducedMotion()) return;

      e.preventDefault();
      e.stopPropagation();
      start(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [start]);

  // Once the new route has rendered behind the panel, jump to the top and uncover.
  useEffect(() => {
    if (!pushedRef.current) return;
    pushedRef.current = false;
    scrollToTop(lenis, true);
    const t = setTimeout(() => {
      targetRef.current = null;
      if (safetyRef.current) clearTimeout(safetyRef.current);
      setCovering(false);
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [pathname, lenis]);

  const onCovered = (definition: unknown) => {
    if (definition !== "shown" || !targetRef.current) return;
    pushedRef.current = true;
    router.push(targetRef.current, { scroll: false });
  };

  return (
    <>
      {children}
      <AnimatePresence>
        {covering && (
          <motion.div
            key="page-transition"
            aria-hidden="true"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-cream"
            variants={{
              hidden: { y: "100%" },
              shown: { y: "0%" },
              exit: { y: "-100%" },
            }}
            initial="hidden"
            animate="shown"
            exit="exit"
            transition={{ duration: dur.page, ease: ease.inOut }}
            onAnimationComplete={onCovered}
          >
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.1, opacity: 0 }}
              transition={{ duration: dur.base, ease: ease.out, delay: dur.page * 0.5 }}
            >
              <BrandSymbol ground="light" height={80} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
