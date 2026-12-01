# Portfolio - Project Context

## Overview
Vinh's portfolio website that showcases his work and experience.

## Commands

```bash
npm run dev        # dev server (Turbopack)
npm run build      # fails on lint or type errors
npx tsc --noEmit   # quick typecheck
npm run lint
```

No test suite.

## Architecture

Single-site Next.js 15 App Router portfolio (React 19, Tailwind 3), deployed on Vercel (`@vercel/analytics` in the root layout). Path alias `@/*` → `src/*`.

- Routes: `/` composes `HeroSection`, `AboutSection`, `ExperienceSection`, `ProjectsSection` (a drag/swipe carousel, `ProjectCarousel`) inside `src/app/page.tsx`; `/projects` is the grid of every project; `/projects/[id]` is statically generated from the `projects` array, renders `ProjectContent` with a "next project" link that wraps around, and calls `notFound()` for unknown ids (styled page in `src/app/not-found.tsx`).
- Content is plain TypeScript, not a CMS or database:
  - `src/lib/experienceData.ts`: grouped by year.
  - `src/lib/projectsData.ts`: typed `Project` interface, string ids `"1"`, `"2"`, .... Screenshots live in `public/projects/<slug>/NN.jpg` and are listed in `images`; the first one is the card and hero image. `ProjectShot` draws a placeholder frame when there's none. `ProjectContent` hides tech-stack entries that are empty or `"N/A"`, and shows "Live site" / "GitHub" only when `overviewLink` / `githubLink` are set.
  - `src/lib/siteConfig.ts`: name, GitHub, LinkedIn, resume path. `elsewhereLinks` feeds the footer and drops any link left empty. There is deliberately no email address on the site; LinkedIn is the contact CTA.
- Layout: `Navbar` hides on scroll down and shows on scroll up (`data-hidden` on the header; reduced motion fades instead of sliding). In-page links smooth-scroll to section ids. `Footer` (`id="contact"`) is the "Let's work together." block plus the `elsewhereLinks` list.
- `src/components/features/ScrollAnimations.tsx` renders nothing; it observes `id="experience-section"` and toggles `theme-espresso` on `<body>` while that section crosses the middle of the screen. Text below the hero inherits `color` and uses the `soft` / `rule` Tailwind colors (CSS vars that flip with the theme) so it stays readable on both backgrounds; don't hardcode `text-cocoa` there. Renaming that id silently breaks the effect (the navbar also links to it).
- Scroll reveals: groups carry `data-reveal`; children use `reveal-up`, `reveal-wipe`, `reveal-line` or `SectionHeading`'s mask, staggered with an inline `--i`. `RevealOnScroll` (mounted per page) adds `data-revealed` once in view. An inline script in `layout.tsx` sets `data-motion` on `<html>` before paint; without JS nothing is hidden. CSS lives in `globals.css`.
- `src/components/ui/` holds shadcn-style primitives (`components.json`, style `new-york`) plus `SectionHeading`. `cn()` lives in `src/lib/utils.ts`.
- Fonts are self-hosted with `next/font/google` in `src/app/layout.tsx`: Instrument Serif (`font-serif`, regular weight only, so don't pair it with `font-bold`) and Bricolage Grotesque (`font-sans`, also the body font). They're exposed as `--font-serif` / `--font-sans` on `<html>`.
- Palette lives in `tailwind.config.ts`: `cocoa`, `cream`, `cherry` (accents only, too low-contrast for small text), `espresso`, `crema`, `line`, plus theme-aware `soft` / `rule`. Easings: `ease-out-strong`, `ease-in-out-strong`.
- The nav and hero are an exact port of the approved mockup frame: 375×780 on phones, 1280×800 from `lg` (1024px) up, scaled to fit the screen. `.mock-host` / `.mock-frame` in `globals.css` define `--u` (1 mockup pixel). Size anything in the nav or `HeroSection.module.css` as `calc(N * var(--u))`, not fixed px, or it drifts from the mockup.
- The hero cup (`src/components/features/LineCup.tsx`) draws on every refresh. After it plays, `data-cup-played` on `<html>` keeps it drawn on client-side navigation back to `/`.

## Gotchas

- Styling: Tailwind by default. Use a co-located `*.module.css` only for bespoke, animation-heavy or mockup-port code where utilities would be harder to read (currently `HeroSection.module.css` and `ProjectCard.module.css`). Shared tokens stay in `tailwind.config.ts` / CSS variables.
- Hover styles are wrapped in `[@media(hover:hover)]:` so they don't stick on touch screens; follow that pattern.
- Motion is plain CSS and small effects, no animation library (`motion` and `framer-motion` were removed). Add one only if a new interaction needs it.
- Component files are PascalCase (`HeroSection.tsx`). The dev machine is Windows (case-insensitive), so after renaming a file by case, check `git ls-files` shows the new casing, or Vercel's Linux build will fail.
- When replacing a file in `public/` (e.g. the resume), update the path in `siteConfig.ts` / `projectsData.ts` to match; nothing checks these links at build time.
- Stay on Next 15 / Tailwind 3 / TypeScript 5 unless asked to upgrade. `npm audit` reports a PostCSS advisory bundled in Next 15 that only the Next 16 upgrade fixes.
- `.env*` is gitignored; no environment variables are currently required.
- Don't rewrite source files with PowerShell `Get-Content`/`Set-Content`: Windows PowerShell 5.1 reads UTF-8 as ANSI and mangles `→ ← ↗ – ·`. Use the Edit tool or Node.

## UI workflow (required rule)

This applies to bigger UI work only: new sections, pages or components, layout changes, redesigns, new interactions or motion. It does NOT apply to small tweaks (changing a font, padding/spacing, a color, copy, an icon, a bug fix); just make those directly. If it's unclear which one a task is, ask.

For bigger UI work, follow these steps in order. Do not write production code until the mockup is approved.
1. **Research on Mobbin first** (Mobbin MCP). Search for relevant screens and flows, and save picks to a collection for that section or page.
2. **Mockups in a claude.ai Artifact.** Make 3-5 distinct options (different layouts or concepts, not minor variations), each as its own board on the same canvas. Get the user's pick and approval before moving on.
3. **`impeccable`** audit/critique of the mockup.
4. **`emil-design-eng`** polish pass.
5. **`break-ui`** worst-case data check (long text, missing fields, zero items).
6. **`prototype`** to compare options for motion or gestures where that applies.
7. **`review-animations`** on any motion before it ships.

Skip a step only if the user says so for that task, and say which step was skipped.
