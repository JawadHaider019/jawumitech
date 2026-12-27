---
name: release-qa-gate
description: >-
  Use this skill before finishing any redesign, refactor, or feature batch in
  Jawumitech to verify zero broken links, clean lint, and a passing production
  Next.js build.
---

# Release QA Gate for Jawumitech

Run this checklist before declaring any redesign or restructuring task complete.

## 1. Internal Link & Route Audit

1. Scan `components/` and `app/` for all internal `<Link href="...">` targets.
2. Verify every target path resolves to an existing `page.jsx` (including dynamic `[slug]` routes and valid slugs in data files).

## 2. Static & Build Verification

Run in `d:\Projects\Jawumitech` (PowerShell):

```powershell
npm run lint
npm run build
```

- Fix all ESLint errors and Next.js build/prerender errors before finishing.
- Do not ignore warnings about missing `alt` attributes, unescaped entities, or broken `next/image` props.

## 3. Runtime & Visual Smoke Check

If a dev or preview server is running:
- Check `/`, `/services`, `/services/<slug>`, `/case-studies`, `/about`, and `/contact` for console errors, 404s, and layout shifts.
- Verify the `/contact` qualification form validates required fields and submits cleanly.

## Reporting Rule

Only report `npm run lint` and `npm run build` as passing after running them on the final edited state and observing exit code `0`.
