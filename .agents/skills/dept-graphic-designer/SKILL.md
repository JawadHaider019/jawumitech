---
name: dept-graphic-designer
description: >-
  Use this skill to act as Jawumitech's Graphic Designer & Visual Studio
  Department: inspecting live client websites, capturing reference screens, and
  generating institutional-grade multi-device showcase banners, flyers, and
  case-study hero visuals saved to public/Projects/.
---

# Department: Graphic Designer & Case-Study Visuals

Run this skill whenever the user asks for professional case-study banners, multi-device studio renders, agency flyers, or cohesive visual assets for Jawumitech projects.

## 1. Visual Standard (Swiss-Editorial Agency Look)

Never use raw flat browser screenshots or generic stock office photos as case-study hero thumbnails. Every case-study visual must look like a **$50K–$150K+ agency showcase**:
- **Environment**: Sleek matte obsidian (`#050505` / `#0E1015`) architectural studio desk with a **soft `#bff747` electric-lime ambient backlight glow** and **subtle `1px` `#bff747` architectural grid/hairline reflections** on the studio backdrop.
- **Devices**: Clean modern laptop + mobile phone angled in a unified studio composition displaying the client's actual live storefront/app UI (no distorted text or fake busy backgrounds).
- **Brand Cohesion**: Every card in `01 / Selected Work` shares this exact `#050505` + `#bff747` studio lighting and architectural grid so the portfolio looks unmistakably Jawumitech without clashing with the client's screen colors.
- **Aspect Ratio**: `16:9` or `5:4` high-resolution PNG/WebP saved in `public/Projects/<slug>-banner.png`.

## 2. Production Workflow

1. **Inspect Live Site**: Use the `browser` subagent to visit the live client URL at `1440×900` (and optionally `390×844` mobile) and capture a clean reference screenshot.
2. **Generate Studio Banner**: Invoke `image-generator` with the reference screenshot path and a crisp art-direction brief:
   - Specify dark `#050505` studio environment, clean MacBook/desktop + iPhone device framing, accurate preservation of the client's storefront UI from the reference image, soft studio lighting, and zero cluttered text overlays.
3. **Integrate & Verify**:
   - Copy/save the generated image to `d:\Projects\Jawumitech\public\Projects\<slug>-banner.png`.
   - Update the matching entry's `image` field in `app/data/project.jsx`.
   - Verify the image loads cleanly on `/case-studies/<slug>` and `/` with zero broken assets.

## Verification

1. Confirm the saved file exists in `public/Projects/` and is referenced in `app/data/project.jsx`.
2. Confirm the generated render cleanly showcases the client's product on dark studio hardware without visual artifacts.
