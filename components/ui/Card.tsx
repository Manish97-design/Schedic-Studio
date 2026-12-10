import type { ReactNode } from "react";

/**
 * Card grounds:
 * - dark: charcoal-2, for use on charcoal sections
 * - light: cream, for use on charcoal sections as a contrast card
 * - white: white, for use on cream sections
 */
export type CardTone = "dark" | "light" | "white";

export const cardTone: Record<CardTone, string> = {
  dark: "bg-charcoal-2 text-cream border border-cream/8",
  light: "bg-cream text-ink",
  white: "bg-white text-ink border border-ink/8",
};

/** Muted body text colour per card tone. */
export const cardMuted: Record<CardTone, string> = {
  dark: "text-cream/68",
  light: "text-ink/68",
  white: "text-ink-body",
};

/** Accent colour (icons, numbers) per card tone. */
export const cardAccent: Record<CardTone, string> = {
  dark: "text-orange",
  light: "text-orange-text",
  white: "text-orange-text",
};

export function Card({
  tone = "white",
  as: Tag = "div",
  className = "",
  children,
}: {
  tone?: CardTone;
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag data-theme={tone === "dark" ? "dark" : "light"} className={`rounded-[24px] p-8 md:p-9 ${cardTone[tone]} ${className}`}>
      {children}
    </Tag>
  );
}
