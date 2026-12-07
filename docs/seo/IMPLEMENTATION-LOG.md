# Nirman Studio — SEO Implementation Log

## Phase 0 — Foundation & Audit (Completed 2026-12-07)
- Audited entire Next.js repository (`src/`, `public/`, `next.config.ts`, `package.json`) and live production site `https://nirmanstudio.app`.
- Created audit branch `seo/phase-0-1` off `main` (`b04a32a`).
- Produced & corrected Phase 0 deliverables:
  - `docs/seo/PHASE-0-AUDIT.md`
  - `docs/seo/URL-INVENTORY.md`
  - `docs/seo/TECHNICAL-ISSUES.md`
  - `docs/seo/PERFORMANCE-BASELINE.md`

## Phase 1 — Keyword Research & On-Page SEO (Completed 2026-12-07)
- Conducted keyword & Kota/India competitor research and authored mapping docs:
  - `docs/seo/KEYWORD-RESEARCH.md`
  - `docs/seo/KEYWORD-TO-PAGE-MAPPING.md`
  - `docs/seo/PHASE-1-KEYWORD-STRATEGY.md`
- Implemented on-page & technical metadata improvements across application files:
  - **Created** `src/lib/seo.ts` — shared metadata (`alternates.canonical`, `openGraph` `en_IN`, `twitter`, `robots`) and JSON-LD builders (`ProfessionalService` + `WebSite`, `BreadcrumbList`, `Service`).
  - **Created** `src/lib/seo-pages.ts` — curated SEO titles, meta descriptions, and internal cross-link mappings for all 6 `/services/[slug]`, 4 `/pricing/[slug]`, and 9 `/work/[slug]` routes.
  - **Created** `src/app/icon.svg` — SVG vector brand icon so site icons serve `200 OK`.
  - **Modified** `src/app/layout.tsx` — upgraded root JSON-LD `@graph` (`ProfessionalService` + `WebSite`), set `en_IN` locale, default canonical `/`, and optional `NEXT_PUBLIC_GSC_VERIFICATION`.
  - **Modified** `src/config/site.ts` — refined `siteConfig.description` (under 155 chars).
  - **Modified** `src/app/robots.ts` — disallowed `/api/` and `/portal/` while keeping `/checkout`, `/sign-in`, `/sign-up` crawlable for `noindex` processing.
  - **Modified** `src/app/sitemap.ts` — removed `/checkout`, stabilized `lastmod` ISO timestamps (`26` indexable URLs total).
  - **Modified** `src/app/checkout/page.tsx`, `src/app/sign-in/page.tsx`, `src/app/sign-up/page.tsx`, `src/app/portal/page.tsx` — added `robots: { index: false, follow: false }`.
  - **Modified** `src/app/page.tsx`, `src/components/HeroSection.tsx`, `src/components/TestimonialsAndFaqSection.tsx` — added homepage-specific metadata, clear service/geography hero copy without redesigning layout/animations, and CSS-collapsed SSR rendering for all 9 FAQ answers (without `FAQPage` schema).
  - **Modified** `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` — applied unique metadata, canonicals, OG/Twitter tags, breadcrumbs/service/collection schemas, and internal cross-links.
- **Validation Runs:**
  - `npm run typecheck` -> `0` errors
  - `npm run lint` -> `0` errors
  - `npm run build` -> exited `0` (`37/37` static routes built)
  - Local `next start` HTML/JSON-LD verification -> all 16 sampled route checks passed (`canonical`, `og:url`, `og:locale=en_IN`, `noindex`, `sitemap.xml`, `robots.txt`, `icon.svg`, `faqPanels=9`, `hasFaqSchema=false`).
- Authored completion docs:
  - `docs/seo/ON-PAGE-SEO-REPORT.md`
  - `docs/seo/IMPLEMENTATION-LOG.md`

## Phase 2 — Verification & Remediation (Completed 2026-12-07)
- Ran full 32-route HTML, heading, metadata, JSON-LD, internal-link, SSR, and indexing verification in `docs/seo/PHASE-2-VERIFICATION.md`.
- Implemented all approved fixes without redesigning UI or altering animations:
  - **Created** `src/app/favicon.ico` (32x32 ICO) & `public/images/nirman-logo.png` (256x256 PNG).
  - **Modified** `src/lib/seo.ts` & `src/app/sitemap.ts` — unified root canonical/sitemap/breadcrumb URLs to `https://nirmanstudio.app`, switched root entity schema to `Organization` with `ContactPoint` and raster `ImageObject` logo.
  - **Modified** `src/config/site.ts`, `src/lib/seo-pages.ts`, `src/app/pricing/[slug]/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/AgencyAndWhySection.tsx` — removed `/#pricing` fragment from `BreadcrumbList`, aligned remote Kota/Rajasthan/India service-area copy (zero fake office), fixed 69-char residences title to 55 chars, upgraded anchor text & contextual cross-links.
  - **Modified** `src/proxy.ts` & `next.config.ts` — added `X-Robots-Tag: noindex, nofollow` HTTP headers on `/checkout`, `/sign-in`, `/sign-up`, `/portal`.
- **Re-Verification Results:**
  - `npm run typecheck && npm run lint && npm run build`: exited `0` (`38/38` static routes).
  - Live `next start` checks passed for `/favicon.ico` (`200`), `/images/nirman-logo.png` (`200`), `Organization` schema, 2-level pricing breadcrumbs, 55-char residences title, `/about` body link, descriptive anchors, and `X-Robots-Tag: noindex, nofollow`.
