import Link from "next/link";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { serviceHref, services } from "@/content/services";

/**
 * Phase 1 shell. Enough real content to check the header, scroll, cursor and
 * page transitions on both grounds. Replaced by the full homepage in phase 3.
 */
export default function Home() {
  return (
    <>
      <section data-theme="light" className="bg-cream text-ink">
        <div className="site-container flex min-h-[calc(100svh-90px)] flex-col justify-center py-20 xl:max-w-[1360px]">
          <p className="font-mono text-[12px] tracking-[0.2em] text-ink-label uppercase">
            Mission 01 / 51.50° N, 0.12° W / London
          </p>
          <h1 className="display mt-7 max-w-[760px] text-h1">
            Technology that moves your business <span className="text-orange-text">forward.</span>
          </h1>
          <p className="mt-7 max-w-[470px] text-[18px] leading-[1.65] font-light text-ink-body">
            Everything your business runs on, in one orbit. We build digital experiences, streamline operations and
            connect the tools that help ambitious businesses grow.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-full bg-orange px-7 py-4 text-[16px] font-semibold text-ink transition-transform duration-300 ease-out hover:-translate-y-0.5"
            >
              Explore Our Services
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-ink/28 px-7 py-4 text-[16px] font-semibold transition-transform duration-300 ease-out hover:-translate-y-0.5"
            >
              Let&apos;s Talk
            </Link>
          </div>
          <p className="mt-16 font-mono text-[11px] tracking-[0.2em] text-ink-label uppercase">
            [PHASE 1 SHELL] Orbit and full homepage arrive in phases 2 and 3
          </p>
        </div>
      </section>

      <section data-theme="dark" className="section-pad bg-charcoal text-cream">
        <div className="site-container">
          <p className="eyebrow text-orange">Services / 05</p>
          <h2 className="display mt-5 max-w-[760px] text-h2">Everything your business needs to work smarter.</h2>
          <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link
                  href={serviceHref(s.slug)}
                  className="block h-full rounded-[24px] border border-cream/8 bg-charcoal-2 p-9 transition-transform duration-500 ease-out hover:-translate-y-1.5"
                >
                  <span className="flex items-center justify-between">
                    <ServiceIcon name={s.icon} size={30} className="text-orange" />
                    <span className="font-mono text-[12px] text-cream/50">/0{i + 1}</span>
                  </span>
                  <span className="display mt-10 block text-[17px] leading-[1.35]">{s.title}</span>
                  <span className="mt-3 block text-[16px] text-cream/68">{s.line}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-theme="light" className="section-pad bg-cream text-ink">
        <div className="site-container">
          <p className="eyebrow text-orange-text">The bigger picture</p>
          <h2 className="display mt-5 max-w-[900px] text-h2">
            More than technology. A better way to run your business.
          </h2>
          <p className="mt-8 max-w-[560px] text-ink-body">
            [PLACEHOLDER] The flow line, approach teaser, selected work and CTA block arrive in phase 3.
          </p>
        </div>
      </section>
    </>
  );
}
