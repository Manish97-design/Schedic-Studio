"use client";

import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceHref, services } from "@/content/services";
import { dur, ease } from "@/lib/motion/tokens";

const CLOSE_DELAY_MS = 140;
const HOVER_CLICK_GRACE_MS = 700;

/**
 * Services dropdown. Opens on hover (fine pointers), on click, and with
 * ArrowDown from the trigger. Escape closes and returns focus to the trigger.
 * Arrow keys move between items; Tab out of the panel closes it.
 */
export function ServicesDropdown({ label, active, dark }: { label: string; active: boolean; dark: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Hover opens it; a click straight after that hover should keep it open, not toggle it shut. */
  const hoverOpenedAt = useRef(0);

  const items = () => Array.from(wrapRef.current?.querySelectorAll<HTMLAnchorElement>("[data-menu-item]") ?? []);

  // Close on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), CLOSE_DELAY_MS);
  };

  const onTriggerKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => items()[0]?.focus());
    }
  };

  const onPanelKey = (e: KeyboardEvent) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      list[(i + 1) % list.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (i <= 0) triggerRef.current?.focus();
      else list[i - 1]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      list[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      list[list.length - 1]?.focus();
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          cancelClose();
          if (!open) hoverOpenedAt.current = performance.now();
          setOpen(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") scheduleClose();
      }}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          const justHovered = performance.now() - hoverOpenedAt.current < HOVER_CLICK_GRACE_MS;
          hoverOpenedAt.current = 0;
          setOpen((v) => (justHovered ? true : !v));
        }}
        onKeyDown={onTriggerKey}
        className="inline-flex items-center gap-1 py-2 transition-opacity duration-200 hover:opacity-70"
      >
        {label}
        {active && <span className="sr-only">(current section)</span>}
        <ChevronDown
          size={16}
          strokeWidth={1.6}
          aria-hidden="true"
          className={`transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            data-theme="light"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: dur.fast, ease: ease.out }}
            onKeyDown={onPanelKey}
            className="absolute left-1/2 top-full z-10 w-[560px] -translate-x-1/2 pt-5"
          >
            <div
              className={`rounded-[24px] border bg-cream p-3 text-ink ${dark ? "border-cream/20" : "border-ink/10"}`}
            >
              <ul className="grid grid-cols-2 gap-1">
                {services.map((s) => {
                  const href = serviceHref(s.slug);
                  const current = pathname === href;
                  return (
                    <li key={s.slug}>
                      <Link
                        href={href}
                        data-menu-item
                        aria-current={current ? "page" : undefined}
                        className="group flex gap-3 rounded-2xl p-4 hover:bg-white focus-visible:bg-white aria-[current=page]:bg-white"
                      >
                        <ServiceIcon name={s.icon} size={22} className="mt-0.5 shrink-0 text-orange-text" />
                        <span>
                          <span className="block text-[14px] font-semibold leading-snug">{s.title}</span>
                          <span className="mt-1 block text-[13px] leading-snug text-ink-body">{s.line}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/services"
                    data-menu-item
                    className="flex h-full items-center justify-between gap-3 rounded-2xl bg-ink p-4 text-[14px] font-semibold text-cream transition-transform duration-300 ease-out hover:-translate-y-0.5"
                  >
                    All services
                    <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" className="text-orange" />
                  </Link>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
