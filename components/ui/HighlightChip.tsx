import { highlightDelay } from "@/lib/motion/useSyncedHighlight";

/**
 * Service chip that lights up orange in its turn of the shared 10s loop
 * (Website, Shopify, Integrations, Dashboards, SOPs). The orange layer carries
 * its own ink label, so only opacity and transform change.
 */
export function HighlightChip({
  label,
  order,
  theme = "light",
  size = "sm",
  className = "",
}: {
  label: string;
  /** Position in the highlight sequence, 0 = Website. */
  order: number;
  theme?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}) {
  const delay = highlightDelay(order);
  const tone = theme === "dark" ? "border-cream/25 bg-charcoal-2 text-cream" : "border-ink/30 bg-cream text-ink";
  const pad = size === "md" ? "px-[22px] py-4 text-[15px]" : "px-3.5 py-2 text-[clamp(11px,2cqw,13px)]";

  return (
    <span
      className={`hl-chip relative inline-block rounded-full border font-semibold leading-none whitespace-nowrap ${tone} ${pad} ${className}`}
      style={{ animationDelay: delay }}
    >
      {label}
      <span
        aria-hidden="true"
        className={`hl-fill absolute -inset-px flex items-center justify-center rounded-full bg-orange text-ink opacity-0`}
        style={{ animationDelay: delay }}
      >
        {label}
      </span>
    </span>
  );
}
