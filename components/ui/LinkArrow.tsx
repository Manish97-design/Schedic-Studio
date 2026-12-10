import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** Text link with an underline and a small arrow, e.g. "All services". */
export function LinkArrow({
  href,
  children,
  theme = "light",
  className = "",
}: {
  href: string;
  children: string;
  theme?: "light" | "dark";
  className?: string;
}) {
  const line = theme === "dark" ? "border-orange" : "border-orange-text";
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 border-b-2 pb-1 text-[15px] font-semibold ${line} ${className}`}
    >
      {children}
      <ArrowRight
        size={16}
        strokeWidth={1.6}
        aria-hidden="true"
        className="transition-transform duration-300 ease-out group-hover:translate-x-1"
      />
    </Link>
  );
}
