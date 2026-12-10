import type { ReactNode } from "react";
import { FadeUp, LineReveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SymbolBuild } from "./SymbolBuild";

/**
 * Closing call to action. Ends every page except Contact.
 * - charcoal (default). Use `divider` when it follows another charcoal section.
 * - orange: the page's single orange band, when charcoal would sit next to charcoal.
 */
export function CtaBlock({
  variant = "charcoal",
  divider = false,
  title = (
    <>
      Your business has potential. Let&apos;s build the systems to <span className="text-orange">unlock it.</span>
    </>
  ),
  body = "Whether you need a new website, a better Shopify experience, connected software, powerful dashboards, or more structured operations, let's make it happen.",
  primary = { label: "Start a Project", href: "/contact" },
  secondary = { label: "Get in Touch", href: "/contact" },
}: {
  variant?: "charcoal" | "orange";
  divider?: boolean;
  title?: ReactNode;
  body?: ReactNode;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  const orange = variant === "orange";

  return (
    <section
      data-theme={orange ? "orange" : "dark"}
      className={`${orange ? "bg-orange text-ink" : "bg-charcoal text-cream"} ${
        divider && !orange ? "border-t border-cream/10" : ""
      }`}
    >
      <div className="site-container py-20 text-center md:py-[140px]">
        <SymbolBuild ground={orange ? "orange" : "dark"} height={64} className="mx-auto" />
        <LineReveal
          as="h2"
          className={`display mx-auto mt-8 max-w-[980px] text-h2 leading-[1.25] ${orange ? "[&_.text-orange]:text-ink" : ""}`}
        >
          {title}
        </LineReveal>
        <FadeUp delay={0.15}>
          <p
            className={`mx-auto mt-6 max-w-[620px] text-[17px] leading-[1.65] ${orange ? "text-ink/75" : "text-cream/68"}`}
          >
            {body}
          </p>
        </FadeUp>
        <FadeUp delay={0.25} className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={primary.href} variant={orange ? "ink" : "primary"} arrow>
            {primary.label}
          </Button>
          <Button href={secondary.href} variant={orange ? "secondary-ink" : "secondary-dark"}>
            {secondary.label}
          </Button>
        </FadeUp>
      </div>
    </section>
  );
}
