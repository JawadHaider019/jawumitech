---
name: luxury-tech-ui-system
description: >-
  Use this skill when designing or building UI components, layouts, typography,
  animations, or visual assets for Jawumitech in Next.js, Tailwind CSS v4, and
  Framer Motion to achieve an institutional-grade, high-trust agency aesthetic.
---

# Luxury-Tech UI & Design System

Use this runbook when styling or refactoring components in `components/` and `app/globals.css`.

## 1. Visual Identity & Palette

Elevate Jawumitech's signature dark/lime identity into a disciplined, editorial luxury-tech aesthetic:
- **Primary Canvas**: `#050505` (obsidian) and `#0A0A0A` (elevated surface) with subtle `1px` borders (`border-white/10`).
- **Light Contrast Sections**: `#FFFFFF` or `#F7F7F5` with `#0A0A0A` text—use intentionally for high-readability editorial contrast, not random alternation.
- **Signature Accent**: `#bff747` (electric lime) reserved strictly for primary CTAs, active status indicators, and key metric highlights. Never overuse it on large backgrounds.
- **Typography**: `Plus Jakarta Sans` with tight display tracking (`tracking-tight`), crisp hierarchy (`text-4xl` to `text-7xl` for hero, `16px-18px` body with `leading-relaxed`), and `tabular-nums` for all KPIs and pricing figures.

## 2. Anti-Cliché Visual Rules

- **No generic stock office photos**: Replace generic Unsplash "people pointing at laptops" photos with bespoke UI mockups, architectural diagrams, bento metric cards, or real product screenshots from `public/Projects/`.
- **Restrained Motion**: Use Framer Motion for purposeful entrance reveals, layout transitions, and interactive hover states (`duration: 0.3-0.6s`, smooth cubic-bezier easing). Avoid distracting continuous bouncing or heavy overlapping blur orbs that hurt readability and GPU performance.
- **Bento & Architectural Cards**: Present capabilities, metrics, and tech stack in clean, grid-aligned bento cards with subtle hover border illumination (`hover:border-[#bff747]/40`).

## 3. Component & Responsive Standards

- Mobile-first breakpoints (`sm:`, `md:`, `lg:`), ensuring zero horizontal overflow (`overflow-x-hidden` only where needed, never hiding clipped content).
- Interactive elements must have clear focus rings, `aria-label`s on icon buttons, and `cursor-pointer`.
- Use `next/image` with explicit `sizes` and `priority` only on above-the-fold hero media.

## Verification

1. Inspect modified components at mobile (`375px`) and desktop (`1440px`) viewports conceptually or via browser preview.
2. Confirm `#bff747` is used only for primary actions/accents and contrast meets WCAG AA.
