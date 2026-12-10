"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { useMagnetic } from "@/lib/motion/useMagnetic";

/**
 * Button styles by ground:
 * - primary: orange, ink text (any ground except orange)
 * - secondary: outline on cream
 * - secondary-dark: outline on charcoal / ink
 * - ink: solid ink, for the orange band
 * - secondary-ink: outline for the orange band
 */
export type ButtonVariant = "primary" | "secondary" | "secondary-dark" | "ink" | "secondary-ink";

const variants: Record<ButtonVariant, { base: string; circle: string }> = {
  primary: { base: "bg-orange text-ink", circle: "bg-ink text-orange" },
  secondary: { base: "border border-ink/28 text-ink", circle: "bg-ink text-cream" },
  "secondary-dark": { base: "border border-cream/28 text-cream", circle: "bg-cream text-ink" },
  ink: { base: "bg-ink text-cream", circle: "bg-orange text-ink" },
  "secondary-ink": { base: "border border-ink/40 text-ink", circle: "bg-ink text-orange" },
};

type CommonProps = {
  variant?: ButtonVariant;
  /** Show the arrow circle. */
  arrow?: boolean;
  /** Magnetic hover. Defaults to on for solid buttons. */
  magnetic?: boolean;
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
};

type LinkButtonProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">;

function ArrowCircle({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative -my-2 -mr-3 ml-1 inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full ${className}`}
    >
      <ArrowRight
        size={16}
        strokeWidth={1.6}
        className="absolute transition-transform duration-500 ease-out group-hover:translate-x-[180%]"
      />
      <ArrowRight
        size={16}
        strokeWidth={1.6}
        className="absolute -translate-x-[180%] transition-transform duration-500 ease-out group-hover:translate-x-0"
      />
    </span>
  );
}

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = "primary", arrow = false, magnetic, size = "md", className = "", children, ...rest } = props;
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const isSolid = variant === "primary" || variant === "ink";
  useMagnetic(ref, magnetic ?? isSolid);

  const v = variants[variant];
  const sizing = size === "lg" ? "px-8 py-[18px] text-[17px]" : "px-7 py-4 text-[16px]";
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-semibold leading-none whitespace-nowrap ${sizing} ${v.base} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowCircle className={v.circle} />}
    </>
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...anchorRest } = rest as LinkButtonProps;
    return (
      <Link ref={ref} href={href} className={classes} {...anchorRest}>
        {inner}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<NativeButtonProps, keyof CommonProps>;
  return (
    <button ref={ref} type={type} className={classes} {...buttonRest}>
      {inner}
    </button>
  );
}
