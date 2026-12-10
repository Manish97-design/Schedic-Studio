import type { ReactNode } from "react";

export type MockTheme = "light" | "dark";

/** Token classes for mockup surfaces, so every mockup themes the same way. */
export const mock = {
  light: {
    frame: "bg-white border-ink/10 text-ink",
    bar: "border-ink/8",
    dot: "bg-ink/15",
    url: "bg-cream text-ink-label",
    surface: "bg-cream",
    surface2: "bg-white",
    line: "bg-ink/12",
    lineStrong: "bg-ink/80",
    label: "text-ink-label",
    hair: "border-ink/10",
    stroke: "stroke-ink/15",
  },
  dark: {
    frame: "bg-ink border-cream/10 text-cream",
    bar: "border-cream/8",
    dot: "bg-cream/20",
    url: "bg-charcoal text-cream/50",
    surface: "bg-charcoal",
    surface2: "bg-charcoal-2",
    line: "bg-cream/14",
    lineStrong: "bg-cream/85",
    label: "text-cream/50",
    hair: "border-cream/10",
    stroke: "stroke-cream/15",
  },
} as const;

/** Browser window chrome shared by every mockup. */
export function BrowserFrame({
  theme = "light",
  url,
  children,
  className = "",
  label,
}: {
  theme?: MockTheme;
  url: string;
  children: ReactNode;
  className?: string;
  /** Short description for screen readers; the contents are decorative. */
  label: string;
}) {
  const t = mock[theme];
  return (
    <div
      role="img"
      aria-label={label}
      className={`overflow-hidden rounded-[20px] border shadow-none ${t.frame} ${className}`}
    >
      <div aria-hidden="true" className={`flex items-center gap-4 border-b px-4 py-3 ${t.bar}`}>
        <span className="flex gap-1.5">
          <span className={`size-2.5 rounded-full ${t.dot}`} />
          <span className={`size-2.5 rounded-full ${t.dot}`} />
          <span className={`size-2.5 rounded-full ${t.dot}`} />
        </span>
        <span className={`flex-1 truncate rounded-full px-3 py-1 text-center font-mono text-[10px] tracking-[0.08em] ${t.url}`}>
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

/** A plain bar standing in for a line of text. */
export function Line({ className = "", w }: { className?: string; w: string }) {
  return <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />;
}
