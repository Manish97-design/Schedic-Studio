"use client";

import { ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { Logo } from "@/components/ui/Logo";
import { serviceHref, services } from "@/content/services";
import { ctaNav, isActivePath, mainNav, site } from "@/content/site";
import { dur, ease, stagger } from "@/lib/motion/tokens";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

const FOCUSABLE = "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * Full-screen cream menu for small screens. Links stagger in 60ms apart.
 * Focus is trapped while open; Escape closes; page scroll is locked.
 */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Scroll lock, initial focus, Escape and focus trap.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, lenis, onClose]);

  const item = {
    hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 32 },
    shown: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: reduced
        ? { duration: dur.reduced }
        : { duration: dur.base, ease: ease.out, delay: 0.12 + i * stagger.tight },
    }),
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-theme="light"
          data-lenis-prevent
          className="fixed inset-0 z-[60] overflow-y-auto bg-cream text-ink lg:hidden"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: "-4%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: dur.fast } }}
          transition={{ duration: reduced ? dur.reduced : dur.fast * 1.6, ease: ease.out }}
        >
          <div className="site-container flex min-h-full flex-col pb-10">
            <div className="flex items-center justify-between gap-6 py-4">
              <Link href="/" aria-label="Schedic Studio home" className="-m-3 block p-3" onClick={onClose}>
                <Logo ground="light" width={180} alt="" />
              </Link>
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="inline-flex size-12 items-center justify-center rounded-full border border-ink/25"
              >
                <X size={22} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-10 md:mt-16">
              <ul className="flex flex-col">
                {mainNav.map((nav, i) => {
                  const active = isActivePath(pathname, nav.href);
                  return (
                    <motion.li
                      key={nav.href}
                      custom={i}
                      variants={item}
                      initial="hidden"
                      animate="shown"
                      className="border-b border-ink/10"
                    >
                      <Link
                        href={nav.href}
                        aria-current={active ? "page" : undefined}
                        onClick={onClose}
                        className="display flex items-center justify-between gap-4 py-4 text-[clamp(22px,6.4vw,40px)] leading-tight"
                      >
                        {nav.label}
                        {active && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-orange" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              custom={mainNav.length}
              variants={item}
              initial="hidden"
              animate="shown"
              className="mt-10"
            >
              <p className="eyebrow text-ink-label">Services</p>
              <ul className="mt-4 grid gap-x-6 gap-y-2 text-[15px] md:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} onClick={onClose} className="inline-block py-1 text-ink-body hover:text-ink">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              custom={mainNav.length + 1}
              variants={item}
              initial="hidden"
              animate="shown"
              className="mt-auto flex flex-wrap items-center justify-between gap-6 pt-12"
            >
              <Link
                href={ctaNav.href}
                onClick={onClose}
                className="inline-flex items-center gap-3 rounded-full bg-orange px-7 py-4 text-[16px] font-semibold text-ink"
              >
                {ctaNav.label}
                <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </Link>
              <p className="font-mono text-[12px] tracking-[0.2em] text-ink-label uppercase">
                {site.email} / {site.location}
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
