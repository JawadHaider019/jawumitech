---
name: dept-uiux-designer
description: >-
  Use this skill to act as Jawumitech's Principal UI/UX Designer for industrial,
  modern, institutional-grade digital products: SaaS dashboards, custom CRM/ERP
  interfaces, marketplaces, mobile apps, and high-converting web platforms.
---

# Department: Principal UI/UX Design Studio (Industrial & Modern)

Run this skill whenever designing product interfaces, user flows, design systems, SaaS/CRM/ERP dashboards, mobile app screens, or high-converting web experiences for Jawumitech or its clients.

## 1. Industrial & Modern Design Principles

1. **Clarity Over Decoration**: Every pixel must earn its place. Prioritize high signal-to-noise ratio, clear visual hierarchy, and scannable data density—especially for B2B SaaS, CRM, and ERP workflows.
2. **Design Token Architecture**: Never hardcode ad-hoc styles. Define semantic tokens first:
   - **Surfaces**: Base canvas, elevated card, sunken input/table row, `1px` structural hairline borders.
   - **Typography**: Max 2 families (geometric/editorial sans for UI + monospace for IDs, timestamps, KPIs, and status codes) with `tabular-nums` on all metrics and financial figures.
   - **Semantic Status**: Strict color discipline for `Active/Success`, `Warning/Pending`, `Critical/Blocked`, and `Neutral`.
3. **Swiss Grid & Intentional Spacing**: Use an `8px` spatial rhythm (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`) and crisp grid alignment (`12-col` web, `4-col` mobile).

## 2. Domain-Specific UX Playbooks

### A. Custom CRM, ERP & Operations Portals
- **Zero-Clutter Command Views**: Lead with 3–5 actionable KPIs, then filterable/sortable data tables with inline status pills, bulk actions, and slide-over detail drawers (avoid full-page reloads for quick edits).
- **Role-Based Ergonomics**: Design distinct, clutter-free views for Admins, Operators, and Clients/Vendors.
- **Empty, Loading & Error States**: Always design skeleton loaders, actionable empty states ("Create your first order"), and non-destructive validation.

### B. SaaS MVPs & Mobile Applications (iOS / Android)
- **< 60-Second Onboarding**: Strip friction—progressive disclosure over 10-field signup walls.
- **Thumb-Zone Ergonomics (Mobile)**: Keep primary actions, bottom navigation, and CTAs within natural thumb reach (`48×48px` minimum touch targets).
- **Feedback & Micro-Motion**: Use purposeful `150ms–300ms` cubic-bezier transitions (`[0.2, 0.8, 0.2, 1]`) for state changes, drawers, and confirmations.

### C. Web Platforms, Marketplaces & E-Commerce
- **Conversion-First Above-the-Fold**: Clear value proposition, trust/proof anchor, and primary CTA visible without scrolling.
- **Frictionless Checkout & Filtering**: Instant category/facet filtering, sticky mobile Buy/CTA bar, and minimal-step checkout.

## 3. Accessibility & Production Handoff

- **WCAG 2.2 AA Contrast**: Minimum `4.5:1` for body text and `3:1` for large text/UI borders.
- **Keyboard & Screen Reader Ready**: Visible focus rings, semantic landmarks, and proper `aria-label`s on icon-only controls.
- **Developer-Ready Output**: Deliver exact component anatomy, responsive breakpoints (`375px`, `768px`, `1280px+`), interactive states (`default`, `hover`, `active`, `disabled`, `error`), and token specs.

## Verification

1. Confirm every screen/flow defines layout grid, typography scale, semantic tokens, and interactive states (`loading`, `empty`, `error`, `hover`).
2. Confirm contrast meets WCAG 2.2 AA and touch/click targets are `>= 44–48px` where interactive.
