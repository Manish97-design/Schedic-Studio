import Image from "next/image";

/**
 * Brand logo, always from /public/brand. Never redrawn or recoloured.
 * Ground decides the file: light = on cream, dark = on charcoal/ink, white = on orange.
 * Minimums from the logo guide: full logo 180px wide, symbol 16px tall.
 */

type Ground = "light" | "dark" | "orange";

const FULL_RATIO = 90 / 296; // height / width, from the SVG viewBox
const SYMBOL_RATIO = 70 / 90; // width / height

const FULL_MIN_WIDTH = 180;
const SYMBOL_MIN_HEIGHT = 16;

const file = (kind: "logo" | "symbol", ground: Ground) =>
  ground === "orange"
    ? `/brand/${kind}-one-colour-white.svg`
    : `/brand/${kind}-on-${ground}.svg`;

export function Logo({
  ground = "light",
  width = FULL_MIN_WIDTH,
  className,
  priority,
  alt = "Schedic Studio",
}: {
  ground?: Ground;
  width?: number;
  className?: string;
  priority?: boolean;
  alt?: string;
}) {
  const w = Math.max(width, FULL_MIN_WIDTH);
  return (
    <Image
      src={file("logo", ground)}
      alt={alt}
      width={w}
      height={Math.round(w * FULL_RATIO)}
      className={className}
      priority={priority}
      unoptimized
    />
  );
}

export function BrandSymbol({
  ground = "light",
  height = 64,
  className,
  alt = "",
}: {
  ground?: Ground;
  height?: number;
  className?: string;
  alt?: string;
}) {
  const h = Math.max(height, SYMBOL_MIN_HEIGHT);
  return (
    <Image
      src={file("symbol", ground)}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      width={Math.round(h * SYMBOL_RATIO)}
      height={h}
      className={className}
      unoptimized
    />
  );
}
