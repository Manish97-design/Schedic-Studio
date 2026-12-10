import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Theme = "light" | "dark";

const base = "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-semibold leading-none";

const tone = (theme: Theme, active: boolean) => {
  if (active) return "border-orange bg-orange text-ink";
  return theme === "dark" ? "border-cream/25 text-cream" : "border-ink/25 text-ink";
};

/** Static label chip. */
export function Chip({
  children,
  theme = "light",
  active = false,
  className = "",
}: {
  children: ReactNode;
  theme?: Theme;
  active?: boolean;
  className?: string;
}) {
  return <span className={`${base} ${tone(theme, active)} ${className}`}>{children}</span>;
}

/**
 * Toggle chip for filters and multi-select form fields.
 * Uses aria-pressed, so it reads as a toggle button.
 */
export function ChipButton({
  children,
  theme = "light",
  pressed,
  className = "",
  ...rest
}: {
  children: ReactNode;
  theme?: Theme;
  pressed: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "aria-pressed">) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={`${base} ${tone(theme, pressed)} transition-transform duration-300 ease-out hover:-translate-y-0.5 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
