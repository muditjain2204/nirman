# Nirman Studio — Phase 1 Keyword Strategy & Implementation Plan

- **Prepared Date:** 2026-12-07
- **Branch:** `seo/phase-0-1`
- **Status:** **Ready for Owner Review — Code Modification Blocked Until Explicit Approval**

---

## 1. Phase 1 Objectives & Guardrails

Phase 1 addresses all approved technical-metadata and on-page SEO gaps identified in Phase 0 without altering existing visual design, layout aesthetics, or animations:

1. **Zero UI/Animation Redesign:** Preserve all Framer Motion animations (`ElectricHeroWaves`, `ScrollMotion`, `TaperedProjectTrack`), color palette, typography, and component structure. Performance/animation optimizations remain deferred to a separate Performance Phase.
2. **Accurate Indexation Hygiene:**
   - Remove `/checkout` from `src/app/sitemap.ts` and replace uniform `new Date()` timestamps with accurate static/release ISO dates.
   - Add `robots: { index: false, follow: false }` on `/checkout`, `/sign-in`, `/sign-up`, and `/portal`.
   - Keep `/checkout`, `/sign-in`, and `/sign-up` **crawlable in `robots.ts`** so Googlebot and Bingbot can fetch and honor their `noindex` directives instead of keeping URL-only entries indexed. Keep `Disallow: /api/` and `Disallow: /portal/` (or keep `/portal` returning `noindex`).
3. **Complete Metadata Coverage (All 26 Indexable URLs):**
   - Implement a centralized Next.js Metadata helper (`buildPageMetadata`) guaranteeing every page emits:
     - Intent-targeted `<title>` (`50–65` chars with brand)
     - Natural meta description (`135–158` chars)
     - Self-referencing `alternates.canonical`
     - Unique page-level `openGraph` (`title`, `description`, `url`, `images`, `locale: "en_IN"`) and matching `twitter` card
4. **Structured Data (Google May 2026 Compliant):**
   - Root `@graph` with `Organization` / `ProfessionalService` (using **only verified & owner-confirmed** details) and `WebSite` on `/`.
   - Dynamic `BreadcrumbList` across indexable subpages (`/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/pricing/[slug]`, `/about`, `/contact`).
   - `Service` JSON-LD on all 6 `/services/[slug]` pages.
   - **No `FAQPage` JSON-LD** (removed per May 2026 Google discontinuation). However, ensure all 9 FAQ answers on `/` render cleanly in SSR HTML so visitors and search crawlers can read the complete Q&A content.
   - **No unverified `LocalBusiness` address:** Do not assume a Kota physical office address.
5. **Missing Brand Asset Fix:**
   - Add `src/app/icon.svg` + `src/app/apple-icon.png` (or `public/favicon.ico`) matching the existing `"N"` orange-on-obsidian navbar monogram so `/favicon.ico` / icon requests no longer return `404`.
6. **Subtle Internal Linking & Copy Improvements:**
   - Strengthen contextual internal links between `/services/*`, `/pricing/*`, and live `/work/*` case studies (e.g., linking `/services/business-website-development` -> `/work/maa-laxmi-store` and `/pricing/business-website`).
   - Add natural, honest geographic & service-clarity copy **strictly matching owner confirmations**.

---

## 2. Owner-Dependent Information Required Before Code Implementation

Before modifying `src/` files for Phase 1, please confirm or provide the following items:

### A. Business Geography & Physical Location *(Critical Truthfulness Gate)*
1. **Service-Area vs. Physical Office:** Does Nirman Studio operate purely as a **remote/service-area agency targeting Kota, Rajasthan & pan-India** (meaning we state *"Serving businesses in Kota, Rajasthan and across India"* in copy/`areaServed` without listing a physical street address), OR is there an actual verified office address in Kota? *(We will NOT assume or invent an address.)*
2. **Footer & Contact Location Label:** Currently `src/config/site.ts` shows `"India · Serving Global Clients"`. Would you like this updated (e.g., `"Kota, Rajasthan · Serving India & Global Clients"` or `"Serving Kota, India & Global Clients"`)?

### B. Brand Handles & Trust Elements
3. **Social Profile URLs (`sameAs`):** Are these fallback handles in `src/config/site.ts` real active URLs or placeholders that need your actual profile links?
   - `https://instagram.com/nirmanstudio`
   - `https://facebook.com/nirmanstudio`
   - `https://linkedin.com/company/nirmanstudio`
4. **Placeholder Testimonials (`TestimonialsAndFaqSection.tsx`):** The `"Development Placeholders · Live Reviews Added Post-Launch"` block currently renders on `/` and `/about`. Should we:
   - Keep it as-is for now, OR
   - Hide the placeholder cards on public pages until real client reviews are ready? *(Note: Section 4 Principle #5 asks for explicit approval before removing existing components.)*

### C. Search Infrastructure & Owner Keys *(Optional Now / Needed for Full Launch)*
5. **Google Analytics 4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`):** Share your `G-XXXXXXXXXX` ID if you want it added to Vercel (`Production`) so `trackEvent()` telemetry goes live.
6. **Google Search Console Verification:** Either verify `nirmanstudio.app` directly via DNS TXT record on your domain registrar (recommended) or share the HTML meta tag verification token to place in `src/app/layout.tsx`.
7. **Google Business Profile (GBP):** Confirm if/when you want step-by-step instructions tailored to a service-area listing in Rajasthan vs. an office listing.

---

## 3. Files Planned for Phase 1 Implementation *(Pending Approval)*

- `src/lib/seo.ts` *(new helper for per-page canonical, OG, Twitter, and JSON-LD builders)*
- `src/config/site.ts` *(verified location/social strings once confirmed)*
- `src/app/icon.svg` *(favicon using Nirman Studio monogram)*
- `src/app/layout.tsx` *(upgraded root `@graph` schema, `en_IN` locale, optional GSC verification env hook)*
- `src/app/robots.ts` & `src/app/sitemap.ts` *(exclude `/checkout`, accurate `lastmod`, keep `noindex` routes crawlable)*
- `src/app/page.tsx` & `src/components/HeroSection.tsx` *(homepage metadata + keyword-natural subcopy without redesign)*
- `src/components/TestimonialsAndFaqSection.tsx` *(keep all 9 FAQ answers accessible in SSR HTML without visual layout redesign; testimonial visibility per owner choice)*
- `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`
- `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`
- `src/app/pricing/[slug]/page.tsx`
- `src/app/about/page.tsx`, `src/app/contact/page.tsx`
- `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`
- `src/app/checkout/page.tsx`, `src/app/sign-in/page.tsx`, `src/app/sign-up/page.tsx`, `src/app/portal/page.tsx` *(`noindex, nofollow`)*
- `docs/seo/ON-PAGE-SEO-REPORT.md` & `docs/seo/IMPLEMENTATION-LOG.md` *(created upon completion of Phase 1 implementation + `lint`/`typecheck`/`build` QA)*
