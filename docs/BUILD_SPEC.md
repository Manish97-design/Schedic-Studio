# Schedic Studio website: build spec

Version 1.0, December 2026. Approved direction: "V1 Cream hero, charcoal body" with the orbital hero. Reference design: `reference/homepage-v1-design.html`.

This is a **multi-page site**. The homepage is a short, high-impact overview. Every topic has its own page with full content. Do not build a single long scrolling page.

---

## 1. Positioning

Schedic Studio is a premium technology partner that helps businesses build better digital infrastructure, streamline operations, automate workflows and scale.

Every page should make three things clear:
1. We build exceptional digital experiences.
2. We connect and improve business technology.
3. We create systems and processes that help businesses operate and scale.

Tone: confident, plain, warm. Short sentences. No jargon, no hype words.

---

## 2. Site map and routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Short overview, one strong section per area, links out |
| `/services` | Services overview | All five services, how they connect |
| `/services/websites` | Website Design & Development | Detail page |
| `/services/shopify` | Shopify Development & Management | Detail page |
| `/services/dashboards` | Custom Business Dashboards | Detail page |
| `/services/integrations` | Software Integration & Automation | Detail page |
| `/services/sops` | SOPs & Business Process Optimisation | Detail page |
| `/approach` | Our Approach | The bigger picture story + the four-step process |
| `/work` | Work | Portfolio grid with filters |
| `/work/[slug]` | Case study | Template, filled from content files |
| `/about` | About | Who we are, why choose us, values |
| `/contact` | Contact | Enquiry form, contact details |
| `/privacy`, `/terms` | Legal | Plain text pages |
| `not-found` | 404 | Branded, with the orbit and a link home |

Navigation (all pages): Home, Services (dropdown with the five services), Our Approach, Work, About, Contact, plus a "Let's Talk" button linking to `/contact`.

---

## 3. Design tokens

### Colour

| Token | Hex | Use |
|---|---|---|
| `cream` | `#F3EDE1` | Light section ground |
| `charcoal` | `#2A2A2A` | Dark section ground |
| `charcoal-2` | `#333333` | Cards on charcoal |
| `ink` | `#121212` | Text on cream, footer ground |
| `orange` | `#FF6B1A` | Buttons, highlights, the orange band, accents on dark |
| `orange-text` | `#B4470A` | Orange text/icons on cream (contrast) |
| `white` | `#FFFFFF` | Cards on cream |

Text on dark: cream at 100% for headings, 68% for body, 50% for labels. Text on cream: ink at 100%, `#4A4642` for body, `#6B655E` for labels. Hairlines: 10 to 14% of the text colour.

**Hard rule: flat backgrounds only. No glows, blurred blobs or gradients.**

### Type

| Role | Font | Notes |
|---|---|---|
| Display (H1, H2, card titles, step numbers) | Michroma 400 | Uppercase. H1 clamp(34px, 4.2vw, 56px), line-height 1.18. H2 clamp(26px, 3vw, 40px), line-height 1.2. Card titles 16 to 18px |
| Body | Space Grotesk 300 to 600 | 16 to 19px, line-height 1.6 to 1.65 |
| Labels / eyebrows | Space Mono 400/700 | 11 to 13px, uppercase, letter-spacing 0.2em |

The logo wordmark is part of the logo file. Never set it in a font.

### Layout

- Container max-width 1280px, side padding 40px (24px under 768px).
- 8px spacing scale. Section padding 128px top and bottom desktop, 80px mobile.
- Radius: cards 24px, buttons and chips fully round, panels 36px.
- Breakpoints: 390, 768, 1024, 1440.

### Section colour rhythm

Pages alternate cream and charcoal sections. Orange appears as at most ONE full band per page, plus buttons and small accents. Footer is ink on every page.

---

## 4. Shared components

- **Header**: cream by default (charcoal variant for pages that open dark). Logo left, links centre, "Let's Talk" orange pill right. Sticky. Becomes frosted (cream at 85% opacity with backdrop blur on the header only) with a bottom hairline after 24px scroll. Active link has a 6px orange dot that slides between links. Services opens a dropdown panel listing the five services with icons.
- **Mobile menu**: full-screen cream panel. Links stagger in (60ms apart). Large Michroma links. Close button top right. Focus trapped while open.
- **Footer** (ink): large wordmark logo, four columns (Services, Company, Contact, Social), email `[hello@schedicstudio.com]`, small print, back-to-top button.
- **Button**: primary (orange, ink text), secondary (outline), on-dark variants. Optional arrow circle. Magnetic hover on desktop.
- **Chip**, **Card** (light, dark, white), **SectionHeader** (eyebrow + H2 + optional link), **Icon** (lucide, 1.6 stroke).
- **Orbit**: the hero visual. Three rings, five service chips, centre symbol, two satellites, travelling highlight. Props: size, theme (light/dark), interactive.
- **Mockups**: Browser, Shopify store, Dashboard, Integration flow, SOP checklist. Built in code (divs and SVG), themed with tokens. Used in many pages.
- **CTA block**: charcoal, symbol builds itself, headline, two buttons. Ends every page except Contact.
- **Reveal** wrappers: `<FadeUp>`, `<LineReveal>`, `<WordReveal>`, `<Stagger>`.

---

## 5. Pages

### 5.1 Home `/` (short: 6 sections)

1. **Hero** (cream). Left: eyebrow "MISSION 01 / LONDON", H1 "Technology that moves your business forward." with "forward." in orange-text, supporting text from the brief, buttons "Explore Our Services" (to `/services`) and "Let's Talk" (to `/contact`). Right: Orbit (light theme).
2. **We connect** strip (cream, hairline above). Label "WE CONNECT" + ticker of platform names: Shopify, Xero, HubSpot, QuickBooks, Stripe, Google Workspace.
3. **Services teaser** (charcoal). H2 "Everything your business needs to work smarter." Five compact cards (icon, title, one line) each linking to its service page. Link "All services" to `/services`.
4. **Approach teaser** (cream). H2 "More than technology. A better way to run your business." The five-step flow line (Website → Shopify → Integrations → Dashboards → SOPs) with the travelling highlight. Button "See our approach" to `/approach`.
5. **Selected work teaser** (charcoal). Three large project previews in device mockups, horizontal on desktop. Button "View all work" to `/work`. Placeholders until real projects exist.
6. **CTA block** (charcoal is fine after a charcoal section only if separated by a hairline; otherwise use the orange band variant): "Your business has potential. Let's build the systems to unlock it."

### 5.2 Services overview `/services`

1. Page hero (cream): eyebrow "SERVICES", H1 "Everything your business needs to work smarter.", short intro.
2. Five large alternating rows (charcoal / cream): left text (title, description from brief, list of what's included, link to detail), right a mockup for that service. Rows alternate image side.
3. "How they connect" (cream): the flow line.
4. CTA block.

### 5.3 Service detail template `/services/[service]`

Content comes from `content/services.ts`. Sections:
1. Hero (cream): breadcrumb, eyebrow, H1 = service name, one-line promise, primary CTA, large mockup.
2. **What's included** (charcoal): grid of the bullet items from the brief, each with an icon.
3. **How it works** (cream): 3 or 4 steps specific to the service.
4. **Why it matters** (orange band): 2 to 3 short outcome statements, no numbers.
5. **Related services** (cream): two cards linking to neighbouring services.
6. CTA block.

Service content (from the brief):
- Websites: custom development, responsive design, landing pages, e-commerce, optimisation, maintenance.
- Shopify: store setup, custom design, theme customisation, app integrations, product and collection management, store optimisation, ongoing management.
- Dashboards: custom analytics dashboards, sales and revenue reporting, performance tracking, KPI monitoring, data visualisation, automated reporting. Mockups use cream, charcoal, ink and orange only.
- Integrations: CRM, accounting, e-commerce and API integrations, workflow automation, data sync, connecting platforms. Message: less manual work, no disconnected systems, better efficiency. Animated connection lines.
- SOPs: SOP development, process mapping, workflow documentation, internal process improvement, onboarding docs, operational systems, implementation and ongoing improvement. Message: from disorganised to consistent, scalable operations.

### 5.4 Our Approach `/approach`

1. Hero (cream): H1 "More than technology. A better way to run your business."
2. **The bigger picture** (charcoal, pinned scroll story): section pins for about 4 screen heights. Left: the five steps in a vertical list. As you scroll, each step activates in turn (orange), its description appears, the connecting line draws, and the mockup on the right swaps to that service.
3. **Our process** (cream): horizontal timeline 01 Discover, 02 Strategise, 03 Build & Integrate, 04 Optimise & Support. Line fills with scroll, numbers roll in.
4. **Principles** (orange band): One Technology Partner, Solutions That Connect, Built to Scale, Practical Not Complicated.
5. CTA block.

### 5.5 Work `/work`

1. Hero (charcoal): H1 "Selected work."
2. Filter chips: All, Websites, Shopify, Dashboards, Integrations, SOPs. Filtering animates layout (FLIP).
3. Grid of project cards (large preview in a device mockup, title, category, one line). Content from `content/work.ts`. Ship with 5 placeholder projects, one per category, clearly marked `[PROJECT NAME]`.
4. CTA block.

### 5.6 Case study `/work/[slug]`

Hero with big mockup, overview (client type, services, timeline), challenge, approach, what we built (gallery), outcome (text only, no invented metrics), next project link, CTA block.

### 5.7 About `/about`

1. Hero (cream): H1 "Built around your business. Designed for what comes next."
2. Who we are (charcoal): short story, placeholder for founder photo (`[PHOTO]`).
3. Why choose us (cream): the four selling points as large cards.
4. How we work together (charcoal): what clients can expect.
5. CTA block.

### 5.8 Contact `/contact`

1. Split layout (cream): left H1 "Let's talk.", email, location London, response time line; right the form.
2. Form fields: name, email, company, project type (chips, multi-select: Website, Shopify, Dashboards, Integrations, SOPs, Not sure), budget (chips: [ranges to confirm]), timeline, message. Client-side validation with clear inline errors. Submit via a Next.js route handler to Resend or Formspree (env var configurable). Success state: the S symbol builds and a thank-you message appears.
3. No CTA block on this page.

---

## 6. Motion system

Put all timings in `lib/motion/tokens.ts`:

| Token | Value |
|---|---|
| `ease.out` | cubic-bezier(0.2, 0.8, 0.2, 1) |
| `ease.inOut` | cubic-bezier(0.65, 0, 0.35, 1) |
| `dur.fast` | 0.25s |
| `dur.base` | 0.6s |
| `dur.slow` | 0.9s |
| `stagger` | 0.06s to 0.08s |

### Global
- **Smooth scroll**: Lenis (lerp 0.1), synced to GSAP ScrollTrigger. Disabled for reduced motion.
- **Page transitions**: on route change, a cream panel wipes up from the bottom (0.5s), the S symbol scales in at its centre, then the panel exits upward revealing the new page. Use `motion` AnimatePresence in the root layout template.
- **Custom cursor** (desktop, pointer: fine only): 8px ink or cream dot following the pointer with slight lag. Grows to 40px ring over links and buttons. Over work cards becomes an 88px orange circle with "VIEW". Hidden on touch devices.
- **Scroll reveals**: headings reveal line by line (mask + translateY 100% to 0). Body and cards fade up 24px. Grids stagger.

### Signature animations
1. **Orbit** (home hero, 404): rings rotate at 60s, 44s and 30s; chips counter-rotate to stay upright; highlight travels Website → Shopify → Integrations → Dashboards → SOPs, 2s each, 10s loop; satellites orbit; on load, rings draw in with stroke-dashoffset over 1.2s; mouse parallax tilt up to 6 degrees.
2. **Flow line**: line draws left to right on scroll; orange pulse travels along it; nodes light up in sync with the orbit highlight.
3. **Pinned scroll story** (Approach): ScrollTrigger pin with scrub; step activation, line drawing, mockup cross-fade and slight scale.
4. **Service cards**: on hover, icon path draws itself (stroke-dashoffset), an orange 1px border traces around the card (SVG rect), card lifts 6px.
5. **Magnetic buttons**: primary buttons move up to 8px towards the cursor.
6. **Symbol build** (CTA block, contact success): hook path draws (0.6s), then four dots drop in one by one (80ms apart) with a small overshoot.
7. **Number roll**: step numbers 01 to 04 roll up digit by digit as they enter.
8. **Ticker**: platform names scroll at a constant slow speed, pause on hover.
9. **Work filter**: FLIP layout animation when filtering.
10. **Mockup life**: dashboard bars grow, chart lines draw, integration pulses travel, checklist items tick in sequence, all triggered when in view.

### Reduced motion
`prefers-reduced-motion: reduce` turns off smooth scroll, pinning, parallax, orbit rotation, tickers and the cursor. Reveals become 0.2s opacity fades. Pinned story becomes a normal stacked list.

---

## 7. Content files

- `content/site.ts`: nav, footer links, contact details, social links (placeholders).
- `content/services.ts`: five services with slug, title, promise, description, included items, steps, related.
- `content/work.ts`: projects with slug, title, category, summary, images, sections. Ship with placeholders.
- `content/approach.ts`: steps and principles.
All copy from the original brief. Keep it editable without touching components.

---

## 8. SEO, accessibility, performance

- Per-page metadata (title, description, Open Graph image) via the Metadata API. OG image generated with `next/og` in brand colours.
- JSON-LD: Organization and ProfessionalService on Home, Service on each service page, BreadcrumbList on inner pages.
- `sitemap.ts` and `robots.ts`.
- Semantic landmarks, skip link, visible focus states, alt text, form labels and error messages linked with `aria-describedby`.
- Images via `next/image`, AVIF/WebP. Fonts via `next/font` with `display: swap`.
- Heavy animation code loaded only on the client and only when the section is near the viewport.

---

## 9. Build phases

1. **Setup**: Next.js, Tailwind tokens, fonts, Lenis + GSAP, layout, Header, mobile menu, Footer, page transition, cursor.
2. **Components**: buttons, chips, cards, section header, reveal wrappers, Orbit, all mockups, CTA block, symbol build.
3. **Home** (all 6 sections).
4. **Services overview + service detail template** with all five services.
5. **Our Approach** including the pinned scroll story.
6. **Work + case study template.**
7. **About.**
8. **Contact** with working form and success state.
9. **404, legal pages, SEO, sitemap, OG images.**
10. **QA**: 390 / 768 / 1024 / 1440 widths, keyboard pass, reduced motion pass, Lighthouse 90+ mobile, Safari, Chrome, Firefox, Edge.

---

## 10. Acceptance checklist

- [ ] Multi-page, every route in section 2 exists and is linked from the nav or footer.
- [ ] Only the brand colours are used; no glows, blobs or gradients anywhere.
- [ ] Logo used only from `public/brand/`, correct version per ground, never altered.
- [ ] Every signature animation in section 6 works and has a reduced-motion fallback.
- [ ] No invented testimonials, logos or statistics; placeholders clearly marked.
- [ ] UK spelling, no em dashes in copy.
- [ ] Lighthouse mobile 90+ in all four categories on Home, a service page and Contact.
- [ ] Contact form validates, submits and shows the success state.
