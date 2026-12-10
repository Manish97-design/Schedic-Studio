"use client";

import { Menu } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ctaNav, darkHeaderRoutes, isActivePath, mainNav } from "@/content/site";
import { dur, ease, HEADER_SCROLL_THRESHOLD } from "@/lib/motion/tokens";
import { MobileMenu } from "./MobileMenu";
import { ServicesDropdown } from "./ServicesDropdown";

function ActiveDot() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-2.5 flex justify-center">
      <motion.span
        layoutId="nav-active-dot"
        className="block size-1.5 rounded-full bg-orange"
        transition={{ duration: dur.base, ease: ease.out }}
      />
    </span>
  );
}

/**
 * Sticky site header. Cream by default, charcoal on pages that open dark.
 * After 24px of scroll a frosted layer fades in (opacity only) with a hairline.
 */
export function Header() {
  const pathname = usePathname();
  const dark = darkHeaderRoutes.includes(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > HEADER_SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigation (the page transition stops click propagation).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  return (
    <>
      <header
        data-theme={dark ? "dark" : "light"}
        className={`sticky top-0 z-50 ${dark ? "bg-charcoal text-cream" : "bg-cream text-ink"}`}
      >
        {/* Frosted layer: header only, flat colour at 85% with backdrop blur. */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b backdrop-blur-md transition-opacity duration-300 ease-out ${
            dark ? "border-cream/12 bg-charcoal/85" : "border-ink/10 bg-cream/85"
          } ${scrolled ? "opacity-100" : "opacity-0"}`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-px transition-opacity duration-300 ${
            dark ? "bg-cream/10" : "bg-ink/10"
          } ${scrolled ? "opacity-0" : "opacity-100"}`}
        />

        <div className="site-container relative flex items-center justify-between gap-6 py-4 xl:max-w-[1360px]">
          {/* Logo, with two dot widths of clear space (padding) */}
          <Link href="/" aria-label="Schedic Studio home" className="-m-3 block shrink-0 rounded-sm p-3">
            <Logo ground={dark ? "dark" : "light"} width={180} priority alt="" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[14px] font-medium xl:gap-10">
              {mainNav.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <li key={item.href} className="relative">
                    {item.dropdown ? (
                      <ServicesDropdown label={item.label} active={active} dark={dark} />
                    ) : (
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`relative py-2 transition-opacity duration-200 hover:opacity-70`}
                      >
                        {item.label}
                      </Link>
                    )}
                    {active && <ActiveDot />}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={ctaNav.href}
              className="hidden rounded-full bg-orange px-5 py-3 text-[14px] font-semibold text-ink transition-transform duration-300 ease-out hover:-translate-y-0.5 md:inline-flex"
            >
              {ctaNav.label}
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className={`inline-flex size-12 items-center justify-center rounded-full border lg:hidden ${
                dark ? "border-cream/25" : "border-ink/25"
              }`}
            >
              <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
