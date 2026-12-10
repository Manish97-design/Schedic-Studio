import type { ReactNode } from "react";
import { FadeUp, LineReveal } from "@/components/motion/Reveal";
import { LinkArrow } from "./LinkArrow";

/** Eyebrow + H2 (line reveal) + optional intro and link. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  link,
  theme = "light",
  as = "h2",
  className = "",
  titleClassName = "max-w-[820px]",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { label: string; href: string };
  theme?: "light" | "dark" | "orange";
  as?: "h1" | "h2";
  className?: string;
  titleClassName?: string;
}) {
  const eyebrowColour = theme === "dark" ? "text-orange" : theme === "orange" ? "text-ink" : "text-orange-text";
  const introColour = theme === "dark" ? "text-cream/68" : theme === "orange" ? "text-ink/75" : "text-ink-body";
  const size = as === "h1" ? "text-h1" : "text-h2";

  return (
    <div className={`flex flex-wrap items-end justify-between gap-8 ${className}`}>
      <div>
        <FadeUp>
          <p className={`eyebrow ${eyebrowColour}`}>{eyebrow}</p>
        </FadeUp>
        <LineReveal as={as} className={`display mt-5 ${size} ${titleClassName}`}>
          {title}
        </LineReveal>
        {intro && (
          <FadeUp delay={0.15}>
            <p className={`mt-6 max-w-[560px] text-[17px] leading-[1.65] md:text-[18px] ${introColour}`}>{intro}</p>
          </FadeUp>
        )}
      </div>
      {link && (
        <FadeUp delay={0.1}>
          <LinkArrow href={link.href} theme={theme === "dark" ? "dark" : "light"}>
            {link.label}
          </LinkArrow>
        </FadeUp>
      )}
    </div>
  );
}
