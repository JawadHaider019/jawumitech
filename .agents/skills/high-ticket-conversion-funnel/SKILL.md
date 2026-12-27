---
name: high-ticket-conversion-funnel
description: >-
  Use this skill when restructuring pages, navigation, case studies, service
  routes, or contact/booking flows in Jawumitech to maximize high-ticket ($25K+)
  lead qualification and eliminate dead links.
---

# High-Ticket Conversion Funnel & Site Architecture

Use this runbook when modifying `app/page.jsx`, navigation (`components/navbar.jsx`), service routes (`app/services/`), case studies (`app/data/project.jsx`, `components/casestudies.jsx`), or lead capture (`app/contact/`).

## 1. Executive Homepage Funnel (`app/page.jsx`)

Keep the homepage focused and high-intent (6-7 purposeful sections, no redundant filler):
1. **Authority Hero**: Clear ICP + outcome promise + single primary CTA ("Book Strategy Audit") + secondary proof link ("View Case Studies").
2. **Trust & Metric Bar**: Client logos / hard delivery metrics.
3. **The Offer Ladder**: 3-tier engagement model (Wedge Audit → Core Build → Monthly Engineering Pod).
4. **ROI Case Studies**: Interactive showcase linking to `/case-studies/[slug]` with Problem → Architecture → Quantified Result.
5. **Risk-Reversal Process**: 3-4 crisp execution phases showing how Jawumitech de-risks delivery.
6. **FAQ + Final Qualification CTA**: Objection handling (timelines, IP ownership, retainers, tech stack) leading to `/contact`.

## 2. Dynamic Service & Solution Routes

- Every service card on the homepage or `/services` MUST resolve to a real route (e.g., `app/services/[slug]/page.jsx`). Never link to unimplemented paths.
- Each service page must include: Who it's for (ICP), Problems solved, Deliverables & timeline, Tech stack, Relevant case study, and a pre-filled CTA to `/contact`.

## 3. ROI Case Study Data Schema (`app/data/project.jsx`)

Every project entry must support high-ticket buyer scrutiny:
- `impactMetrics`: Array of 2-3 headline KPIs (e.g., `{ label: "Manual Order Time", value: "-85%" }`).
- `challenge`: Specific business bottleneck, not just UI complaints.
- `solution`: Architectural & product decisions made.
- `results`: Business outcomes tied to revenue, efficiency, or scale.

## 4. Lead Qualification Gate (`app/contact/`)

Never use a bare "Name / Email / Message" form for $25K+ leads. Structure `/contact` as a fast, executive scope qualifier:
- **Engagement Type**: Strategy Audit / New Platform Build / AI & Automation / Dedicated Engineering Pod.
- **Budget Tier**: `< $10K`, `$10K – $25K`, `$25K – $75K`, `$75K+` (or monthly retainer tier).
- **Target Timeline**: Immediate (2 weeks), This Quarter, Exploring.
- **Project Brief**: Concise context + direct calendar/WhatsApp fallback for qualified tiers.

## Verification

1. Verify every `<Link href="...">` in `navbar.jsx`, `footer.jsx`, `servicessection.jsx`, and `casestudies.jsx` maps to an existing `app/` route.
2. Verify `/contact` collects engagement type, budget tier, and timeline before submission.
