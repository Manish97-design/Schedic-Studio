"use client";

import { motion, type Variants } from "motion/react";
import {
  Children,
  isValidElement,
  useLayoutEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import { dur, ease, stagger as staggerTokens } from "@/lib/motion/tokens";
import { useReducedMotion } from "@/lib/motion/useReducedMotion";

/** Reveal once, when the element's top passes 10% above the bottom of the viewport. */
const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

const reducedVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: dur.reduced } },
};

/* ------------------------------------------------------------------ */
/* FadeUp                                                              */
/* ------------------------------------------------------------------ */

const fadeTags = { div: motion.div, section: motion.section, li: motion.li, p: motion.p, span: motion.span };

/** Fades up 24px when scrolled into view. */
export function FadeUp({
  children,
  delay = 0,
  as = "div",
  className,
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  as?: keyof typeof fadeTags;
  className?: string;
  /** Animate on mount instead of on scroll (above-the-fold content). */
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const Tag = fadeTags[as];
  const variants: Variants = reduced
    ? reducedVariants
    : {
        hidden: { opacity: 0, y: 24 },
        shown: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out, delay } },
      };
  return (
    <Tag
      className={className}
      variants={variants}
      initial="hidden"
      {...(immediate ? { animate: "shown" } : { whileInView: "shown", viewport: VIEWPORT })}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Stagger                                                             */
/* ------------------------------------------------------------------ */

const staggerTags = { div: motion.div, ul: motion.ul, ol: motion.ol };
const itemTags = { div: motion.div, li: motion.li, article: motion.article };

/** Container whose <StaggerItem> children fade up one after another. */
export function Stagger({
  children,
  as = "div",
  className,
  gap = staggerTokens.base,
  delay = 0,
}: {
  children: ReactNode;
  as?: keyof typeof staggerTags;
  className?: string;
  gap?: number;
  delay?: number;
}) {
  const Tag = staggerTags[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  as = "div",
  className,
}: {
  children: ReactNode;
  as?: keyof typeof itemTags;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const Tag = itemTags[as];
  const variants: Variants = reduced
    ? reducedVariants
    : {
        hidden: { opacity: 0, y: 24 },
        shown: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.out } },
      };
  return (
    <Tag className={className} variants={variants}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* LineReveal / WordReveal                                             */
/* ------------------------------------------------------------------ */

type Token = { word: string; className?: string };

/** Flattens text and simple styled spans into words, keeping each span's className. */
function tokenize(node: ReactNode, className?: string): Token[] {
  const out: Token[] = [];
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      for (const word of String(child).split(/\s+/)) if (word) out.push({ word, className });
    } else if (isValidElement(child)) {
      const el = child as ReactElement<{ children?: ReactNode; className?: string }>;
      const merged = [className, el.props.className].filter(Boolean).join(" ") || undefined;
      out.push(...tokenize(el.props.children, merged));
    }
  });
  return out;
}

const splitTags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p, div: motion.div };

/**
 * Splits text into masked words. mode="line": words on the same line rise
 * together, line by line. mode="word": every word rises in turn.
 * Screen readers get the plain text once.
 */
function SplitReveal({
  children,
  as = "h2",
  className,
  mode,
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  as?: keyof typeof splitTags;
  className?: string;
  mode: "line" | "word";
  delay?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const Tag = splitTags[as];
  const tokens = tokenize(children);
  const plain = tokens.map((t) => t.word).join(" ");
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [lines, setLines] = useState<number[] | null>(null);

  // Group words into lines by their rendered top offset.
  useLayoutEffect(() => {
    if (mode !== "line") return;
    let line = -1;
    let lastTop = Number.NEGATIVE_INFINITY;
    const next = wordRefs.current.map((el) => {
      const top = el?.offsetTop ?? 0;
      if (top > lastTop + 2) {
        line += 1;
        lastTop = top;
      }
      return line;
    });
    setLines(next);
  }, [mode, plain]);

  const gap = mode === "line" ? 0.1 : staggerTokens.base;
  const wordVariants: Variants = reduced
    ? { hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: dur.reduced } } }
    : {
        hidden: { y: "105%" },
        shown: (i: number) => ({
          y: "0%",
          transition: { duration: dur.slow, ease: ease.out, delay: delay + i * gap },
        }),
      };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(immediate ? { animate: "shown" } : { whileInView: "shown", viewport: VIEWPORT })}
    >
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {tokens.map((t, i) => (
          <span key={i}>
            <span
              ref={(el) => {
                wordRefs.current[i] = el;
              }}
              className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top"
            >
              <motion.span
                className={`inline-block ${t.className ?? ""}`}
                custom={mode === "line" ? (lines?.[i] ?? 0) : i}
                variants={wordVariants}
              >
                {t.word}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function LineReveal(props: Omit<Parameters<typeof SplitReveal>[0], "mode">) {
  return <SplitReveal {...props} mode="line" />;
}

export function WordReveal(props: Omit<Parameters<typeof SplitReveal>[0], "mode">) {
  return <SplitReveal {...props} mode="word" />;
}
