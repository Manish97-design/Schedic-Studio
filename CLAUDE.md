# Schedic Studio website

Multi-page marketing website (not a single long page) for Schedic Studio, a London digital systems studio: websites, Shopify, software integrations and automation, custom dashboards, and SOPs / process optimisation.

Read `docs/BUILD_SPEC.md` before doing anything. It is the source of truth for structure, design tokens, sections, motion and acceptance criteria. `reference/homepage-v1-design.html` is the approved homepage design (an HTML design file; read it for layout, copy, spacing and colours, do not copy its markup format).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Animation: GSAP with ScrollTrigger for scroll-driven work, `motion` (motion/react) for component-level and page transitions
- Smooth scroll: Lenis, wired to GSAP's ticker
- Icons: lucide-react (stroke 1.6)
- Fonts via `next/font/google`: Michroma (display), Space Grotesk (body), Space Mono (labels)
- Deploy target: Vercel

## Non-negotiable rules

1. Brand colours only: Cream `#F3EDE1`, Charcoal `#2A2A2A`, Ink `#121212`, Orange `#FF6B1A`, Orange-text `#B4470A` (orange text on cream only). Use Tailwind tokens, never raw hex in components.
2. NO glows, NO blurred colour blobs, NO radial or decorative gradients, NO `filter: blur()` backgrounds. Backgrounds are flat. This is a hard rule from the client.
3. Logo files live in `public/brand/`. Never redraw, recolour, stretch, rotate or add shadows or outlines to the logo. Use `logo-on-light.svg` on cream, `logo-on-dark.svg` on charcoal/ink, `logo-one-colour-white.svg` on orange. Clear space = two dot widths on every side. Minimum: full logo 180px wide, symbol 16px tall.
4. Animate only `transform` and `opacity` (plus SVG stroke-dashoffset). Respect `prefers-reduced-motion`: every animation must fall back to a simple fade or no motion.
5. Do not invent client names, logos, testimonials or performance statistics. Use clearly marked placeholders like `[PROJECT NAME]`.
6. UK English spelling throughout (optimise, colour, organisation). No em dashes in copy.
7. Accessibility: WCAG 2.2 AA contrast, real `<button>`/`<a>`, visible focus rings (2px orange outline, 3px offset), keyboard-operable menus and carousels, alt text, one `<h1>` per page.
8. Performance: Lighthouse 90+ on mobile for Performance, Accessibility, Best Practices and SEO. LCP under 2.5s. Lazy-load below-the-fold motion.

## Working style

- Build in the phases listed in `docs/BUILD_SPEC.md` section 9. Finish and check each phase before the next.
- Build reusable components first (Button, Chip, Card, SectionHeader, Orbit, Reveal wrappers), then sections, then pages.
- After each section, run the dev server and check it at 1440px, 1024px, 768px and 390px widths.
- Keep animation logic in `lib/motion/` hooks so timings stay consistent.
