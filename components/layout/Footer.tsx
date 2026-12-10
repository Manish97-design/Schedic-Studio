"use client";

import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { scrollToTop, useLenis } from "@/components/providers/SmoothScroll";
import { Logo } from "@/components/ui/Logo";
import { footerColumns, legalNav, site, social } from "@/content/site";

function ColumnTitle({ children }: { children: string }) {
  return <h2 className="eyebrow text-cream/50">{children}</h2>;
}

/** Ink footer used on every page. */
export function Footer() {
  const lenis = useLenis();
  const year = new Date().getFullYear();

  return (
    <footer data-theme="dark" className="bg-ink text-cream">
      <div className="site-container pt-20 pb-10 md:pt-28">
        <Link href="/" aria-label="Schedic Studio home" className="inline-block p-4 -m-4">
          <Logo ground="dark" width={560} alt="" className="h-auto w-[min(560px,100%)]" />
        </Link>

        <div className="mt-16 grid gap-12 border-t border-cream/12 pt-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8">
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <ColumnTitle>{col.title}</ColumnTitle>
              <ul className="mt-5 space-y-2.5 text-[15px]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-cream/68 hover:text-orange">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="mt-5 space-y-2.5 text-[15px] text-cream/68">
              <li>
                {site.emailHref ? (
                  <a href={site.emailHref} className="hover:text-orange">
                    {site.email}
                  </a>
                ) : (
                  <span>{site.email}</span>
                )}
              </li>
              <li>{site.location}</li>
            </ul>
          </div>

          <div>
            <ColumnTitle>Social</ColumnTitle>
            <ul className="mt-5 space-y-2.5 text-[15px] text-cream/68">
              {social.map((s) =>
                s.href ? (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-orange">
                      {s.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ) : (
                  <li key={s.label}>
                    {s.label} <span className="font-mono text-[11px] text-cream/50">[LINK]</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-cream/12 pt-8 text-[13px] text-cream/50 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.name}. {site.location}.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <ul className="flex gap-6">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-orange">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                scrollToTop(lenis);
                document.getElementById("main")?.focus({ preventScroll: true });
              }}
              className="group inline-flex items-center gap-3 text-cream"
            >
              Back to top
              <span className="inline-flex size-10 items-center justify-center rounded-full border border-cream/25 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <ArrowUp size={16} strokeWidth={1.6} aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
