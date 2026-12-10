# How to start this in Claude Code

1. Unzip this folder somewhere on your computer, for example `~/Projects/schedic-studio-site`.
2. Open a terminal in that folder and run `claude`.
3. Paste this as your first message:

```
Read CLAUDE.md and docs/BUILD_SPEC.md, then look at reference/homepage-v1-design.html for the approved look.
This is a multi-page Next.js site. Start with phase 1 (setup) from section 9 of the spec.
Scaffold the Next.js app in this folder without deleting the existing files, set up the Tailwind tokens, fonts,
Lenis + GSAP, the Header, mobile menu, Footer, page transition and custom cursor.
When phase 1 runs cleanly, show me what you built and wait for my go-ahead before phase 2.
```

4. After each phase, check it in the browser (`npm run dev`, then http://localhost:3000) and tell Claude Code "next phase" or what to change.

## What's in here

- `CLAUDE.md`: rules Claude Code follows automatically in this folder.
- `docs/BUILD_SPEC.md`: the full plan: pages, sections, colours, fonts, animations, phases and checklist.
- `docs/schedic-studio-logo-guide.pdf`: your logo guide.
- `public/brand/`: logo and symbol files for dark, light and orange backgrounds, taken from the guide.
- `reference/homepage-v1-design.html`: the approved V1 homepage design.

## Things to send Claude Code later

- Real portfolio projects (screenshots, short descriptions).
- Your contact email and social links.
- Budget ranges for the contact form.
- A form service key (Resend or Formspree) for the contact form to send emails.
