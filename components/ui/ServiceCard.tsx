"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { serviceHref, type Service } from "@/content/services";
import { cardAccent, cardMuted, cardTone, type CardTone } from "./Card";
import { ServiceIcon } from "./ServiceIcon";

/**
 * Service card linking to its detail page.
 * Hover / focus: lifts 6px, the icon draws itself, and a 1px orange border
 * traces around the card. All via transform and stroke-dashoffset.
 */
export function ServiceCard({
  service,
  index,
  tone = "dark",
  size = "lg",
  className = "",
}: {
  service: Service;
  index: number;
  tone?: CardTone;
  size?: "lg" | "md";
  className?: string;
}) {
  const iconRef = useRef<SVGSVGElement>(null);

  // Normalise every icon stroke to length 1 so CSS can draw it.
  useEffect(() => {
    const svg = iconRef.current;
    if (!svg) return;
    svg.querySelectorAll("path, circle, rect, line, polyline, polygon, ellipse").forEach((el) => {
      el.setAttribute("pathLength", "1");
    });
    svg.setAttribute("data-drawable", "");
  }, []);

  const lg = size === "lg";

  return (
    <Link
      href={serviceHref(service.slug)}
      data-theme={tone === "dark" ? "dark" : "light"}
      className={`group relative flex h-full flex-col rounded-[24px] transition-transform duration-500 ease-out hover:-translate-y-1.5 focus-visible:-translate-y-1.5 ${
        lg ? "p-8 md:p-9" : "p-7 md:p-8"
      } ${cardTone[tone]} ${className}`}
    >
      {/* Border trace */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <rect
          x="0.5"
          y="0.5"
          width="100%"
          height="100%"
          rx="24"
          pathLength={1}
          fill="none"
          className="stroke-orange [stroke-dasharray:1] [stroke-dashoffset:1] [stroke-width:1] transition-[stroke-dashoffset] duration-[900ms] ease-out group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
          style={{ width: "calc(100% - 1px)", height: "calc(100% - 1px)" }}
        />
      </svg>

      <span className="flex items-center justify-between">
        <ServiceIcon ref={iconRef} name={service.icon} size={lg ? 30 : 28} className={`icon-draw ${cardAccent[tone]}`} />
        <span className={`font-mono text-[12px] ${tone === "dark" ? "text-cream/50" : "text-ink-label"}`}>
          /{String(index + 1).padStart(2, "0")}
        </span>
      </span>
      <span className={`display block ${lg ? "mt-10 text-[17px] md:text-[18px]" : "mt-9 text-[16px]"} leading-[1.35]`}>
        {service.title}
      </span>
      <span className={`mt-3 block ${lg ? "text-[16px]" : "text-[15px]"} leading-[1.6] ${cardMuted[tone]}`}>
        {service.line}
      </span>
    </Link>
  );
}
