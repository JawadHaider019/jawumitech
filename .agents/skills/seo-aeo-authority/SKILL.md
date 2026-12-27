---
name: seo-aeo-authority
description: >-
  Use this skill when updating metadata, OpenGraph tags, JSON-LD structured data,
  sitemaps, or AI-search (GEO/AEO) signals across Jawumitech's App Router pages.
---

# SEO & AEO (AI Engine Optimization) Authority

Use this runbook when editing `app/layout.jsx`, page-level `metadata` exports, `robots.txt`, or `sitemap.js` in Jawumitech.

## 1. High-Intent Metadata Standards

- **Title Formula**: `[Outcome / Category] for [ICP] | Jawumitech` (under 60 characters).
  - Example: `Enterprise Software, AI & SaaS Engineering Partner | Jawumitech`
- **Description Formula**: Clear value proposition + proof/differentiator + action (140–155 characters). Avoid low-ticket keywords like "reasonable pricing".
- **Canonical & OpenGraph**: Every public route (`/`, `/about`, `/services`, `/services/[slug]`, `/case-studies`, `/case-studies/[slug]`, `/contact`) must export route-specific `metadata` with `alternates.canonical` and `openGraph`.

## 2. Structured Data (JSON-LD)

Inject clean JSON-LD in `app/layout.jsx` and key pages so both Google and AI assistants (ChatGPT, Claude, Perplexity) accurately cite Jawumitech:
- **Root (`app/layout.jsx`)**: `Organization` + `ProfessionalService` schema (name, url, logo, founder, description, serviceType, areaServed).
- **Services (`/services/[slug]`)**: `Service` schema with `provider` and `serviceType`.
- **FAQ (`components/FAQ.jsx` or parent page)**: `FAQPage` schema matching visible Q&A content.

## 3. Sitemap & Crawler Hygiene

- Ensure `public/robots.txt` or `app/robots.js` allows indexing of all public pages and AI search crawlers.
- Ensure all dynamic routes (`/services/[slug]`, `/case-studies/[slug]`) are included in the sitemap.

## Verification

1. Confirm every `app/**/page.jsx` (or its `layout.jsx`) exports valid Next.js `metadata`.
2. Confirm JSON-LD scripts parse cleanly as valid JSON with no undefined fields.
