# Nirman Studio — SEO Implementation Log

## Phase 0 — Foundation & Audit (Completed 2026-12-07)
- Audited entire Next.js repository (`src/`, `public/`, `next.config.ts`, `package.json`) and live production site `https://nirmanstudio.app`.
- Created audit branch `seo/phase-0-1` off `main` (`b04a32a`).
- Produced & corrected Phase 0 deliverables (`2fb9a78`, `68c8dc8`):
  - `docs/seo/PHASE-0-AUDIT.md`
  - `docs/seo/URL-INVENTORY.md`
  - `docs/seo/TECHNICAL-ISSUES.md`
  - `docs/seo/PERFORMANCE-BASELINE.md`

## Phase 1 — Keyword Research & On-Page SEO (Commit `e527907a79eba9413ff03c11fe48647017cce69c`)
- Conducted keyword & Kota/India competitor research and authored mapping docs:
  - `docs/seo/KEYWORD-RESEARCH.md`
  - `docs/seo/KEYWORD-TO-PAGE-MAPPING.md`
  - `docs/seo/PHASE-1-KEYWORD-STRATEGY.md`
- Implemented on-page & technical metadata improvements across application files:
  - **Created** `src/lib/seo.ts`, `src/lib/seo-pages.ts`, `src/app/icon.svg`.
  - **Modified** `src/app/layout.tsx`, `src/config/site.ts`, `src/app/robots.ts`, `src/app/sitemap.ts`.
  - **Modified** `src/app/checkout/page.tsx`, `src/app/sign-in/page.tsx`, `src/app/sign-up/page.tsx`, `src/app/portal/page.tsx` (`robots: { index: false, follow: false }`).
  - **Modified** `src/app/page.tsx`, `src/components/HeroSection.tsx`, `src/components/TestimonialsAndFaqSection.tsx` (SSR FAQ visibility via CSS grid-rows without `FAQPage` JSON-LD).
  - **Modified** `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`.
- Authored `docs/seo/ON-PAGE-SEO-REPORT.md`.

## Phase 2 — Verification & Remediation (Commit `060615a22c13c59f569664e958dc566124eca69d` + Final Factual Cleanup)
- **Stage 1 (Initial Verification on `e527907a79eba9413ff03c11fe48647017cce69c`):** Identified `P2-H1` through `P2-L2` in `docs/seo/PHASE-2-VERIFICATION.md`.
- **Stage 2 (Fixes Committed in `060615a22c13c59f569664e958dc566124eca69d`):**
  - Created `src/app/favicon.ico` (32x32 ICO) & `public/images/nirman-logo.png` (256x256 PNG).
  - Unified root URL `https://nirmanstudio.app` across `src/lib/seo.ts` and `src/app/sitemap.ts`; switched root JSON-LD `@type` to `Organization` with `ContactPoint` and raster `ImageObject` logo.
  - Removed `/#pricing` fragment from `/pricing/[slug]` `BreadcrumbList`.
  - Shortened `/work/nirman-architectural-residences` `<title>` to 55 chars in `src/lib/seo-pages.ts`.
  - Replaced generic service sidebar anchor labels with descriptive anchors across `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/app/work/[slug]/page.tsx`, and linked `/` `<main>` to `/about` in `src/components/AgencyAndWhySection.tsx`.
  - Added `X-Robots-Tag: noindex, nofollow` HTTP headers in `src/proxy.ts` and `next.config.ts`.
- **Stage 3 (Final Factual Cleanup in Working Tree on Top of `060615a22c13c59f569664e958dc566124eca69d`):**
  - Removed unconfirmed `Kota` and `Rajasthan` claims from `src/lib/seo.ts` (`Organization` + `Service` `areaServed` -> `India`), `src/config/site.ts` (`"India · Serving Global Clients"`), `src/components/HeroSection.tsx`, `src/app/about/page.tsx`, and `src/app/services/[slug]/page.tsx`.
  - Omitted `sameAs` completely from `Organization` JSON-LD in `src/lib/seo.ts` after owner confirmed fallback Instagram, Facebook, and LinkedIn URLs are not official profiles (preserving `Footer.tsx` UI links unchanged).
  - Updated `docs/seo/PHASE-2-VERIFICATION.md` with full chronological history, status matrix, and production checklist.
- **Final Post-Edit Validation Results:**
  - `npm run lint`: `0` errors
  - `npm run typecheck`: `0` errors
  - `npm run build`: exited `0` (`38/38` static/app routes)
  - Live `next start -p 3211` inspection across all `30` routes: `kotaOccurrencesInAllRoutes=0`, `sameAsCount=0`, `faqSchemaCount=0`, `canonMismatches=[]`, `ogMismatches=[]`, `twMissing=[]`, `totalSkips=0`, `totalMissingAlt=0`, `/favicon.ico=200`, `/icon.svg=200`, `/images/nirman-logo.png=200`, `sitemapCount=26` (`HAS_CHECKOUT=false`), and `X-Robots-Tag: noindex, nofollow` verified on `/checkout`, `/sign-in`, `/sign-up`, and `/portal`.
