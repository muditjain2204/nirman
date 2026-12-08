# Nirman Studio — Phase 1 On-Page & Technical Metadata Report

- **Completed Date:** 2026-12-07
- **Branch:** `seo/phase-0-1`
- **Build & QA Verified:** `npm run typecheck`, `npm run lint`, `npm run build` (`37/37` static routes built cleanly), plus live `next start` HTML/JSON-LD verification script

---

## 1. Summary of Completed Phase 1 Changes

1. **Centralized Metadata & Schema Builder (`src/lib/seo.ts`, `src/lib/seo-pages.ts`):**
   - Guarantees self-referencing `alternates.canonical` across every page (`metadataBase: new URL("https://nirmanstudio.app")`).
   - Emits unique, route-specific `openGraph` (`locale: "en_IN"`, `url`, `title`, `description`, `images`) and matching `twitter` summary cards on every route—eliminating global homepage OG duplication.
   - Emits dynamic JSON-LD structured data:
     - Root `@graph` (`ProfessionalService` + `WebSite`) in `src/app/layout.tsx` using only verified contact details and truthful service area (`Kota`, `Rajasthan`, `India` — **no fabricated Kota physical office address**).
     - `BreadcrumbList` across indexable subpages (`/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/pricing/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms`).
     - `Service` on all 6 `/services/[slug]` pages.
     - `CollectionPage` on `/work`.
     - **No `FAQPage` JSON-LD** anywhere on the site (discontinued by Google in May 2026).
2. **Search Engine Indexability & Sitemap Hygiene (`src/app/sitemap.ts`, `src/app/robots.ts`, transactional/auth pages):**
   - Removed `/checkout` from `sitemap.xml` (verified `SITEMAP_COUNT=26`, `HAS_CHECKOUT=false`).
   - Replaced dynamic `new Date()` sitemap timestamps with stable ISO release dates (`coreUpdated`, `legalUpdated`).
   - Added `robots: { index: false, follow: false }` to `/checkout`, `/sign-in`, `/sign-up`, and `/portal`.
   - Kept `/checkout`, `/sign-in`, and `/sign-up` **crawlable in `robots.txt`** (`disallow: ["/api/", "/portal/"]`) so Googlebot and Bingbot can fetch and process their `noindex` directives instead of indexing URL-only stubs.
3. **Favicon & Brand Icon (`src/app/icon.svg`):**
   - Created vector Nirman Studio monogram favicon (`HTTP 200` on `/icon.svg`).
4. **On-Page Copy, SSR Accessibility & Internal Linking:**
   - Updated homepage hero copy (`src/components/HeroSection.tsx`) naturally with business websites, landing pages, e-commerce stores, and social brand systems serving Kota, India, and beyond—preserving exact visual design, layout, and animations.
   - Refactored homepage FAQ accordion (`src/components/TestimonialsAndFaqSection.tsx`) from conditional unmounting (`AnimatePresence`) to CSS `grid-rows` collapse so all **9 FAQ answers render in initial SSR HTML** (`faqPanels=9` verified live) while keeping identical smooth expand/collapse UX.
   - Added cross-links between `/services` <-> `/pricing/[slug]` <-> `/work/[slug]` (`src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`) and descriptive `alt` text on project preview images (`src/app/work/[slug]/page.tsx`).
   - Added optional `NEXT_PUBLIC_GSC_VERIFICATION` env support in `src/app/layout.tsx` (`verification.google`).

---

## 2. Verified HTML Output Check (Built Production Server)

| Route | Status | Canonical Verified | OG URL Verified | Robots Directive | JSON-LD Types Verified | Title Output |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | `200` | `https://nirmanstudio.app` | Matches canonical (`en_IN`) | `index, follow` | `ProfessionalService+WebSite` (`hasFaqSchema=false`, `faqPanels=9`) | `Nirman Studio \| Business Website Development & Creative Agency` |
| `/services` | `200` | `https://nirmanstudio.app/services` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `Website Development & Social Media Services \| Nirman Studio` |
| `/services/business-website-development` | `200` | `https://nirmanstudio.app/services/business-website-development` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `Service`, `ProfessionalService+WebSite` | `Business & E-Commerce Website Development \| Nirman Studio` |
| `/services/instagram-management` | `200` | `https://nirmanstudio.app/services/instagram-management` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `Service`, `ProfessionalService+WebSite` | `Instagram Management & Reel Shoots for Businesses \| Nirman Studio` |
| `/pricing/starter-website` | `200` | `https://nirmanstudio.app/pricing/starter-website` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `Starter Website Package (₹10,000) \| Nirman Studio` |
| `/pricing/business-website` | `200` | `https://nirmanstudio.app/pricing/business-website` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `Business Website Package & Cost (₹25,000+) \| Nirman Studio` |
| `/work` | `200` | `https://nirmanstudio.app/work` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `CollectionPage`, `ProfessionalService+WebSite` | `Website & Landing Page Portfolio \| Nirman Studio` |
| `/work/maa-laxmi-store` | `200` | `https://nirmanstudio.app/work/maa-laxmi-store` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `MAA LAXMI — Saree E-Commerce & Payment Build \| Nirman Studio` |
| `/work/omegleplus` | `200` | `https://nirmanstudio.app/work/omegleplus` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `OmeglePlus — Real-Time Video Discovery App \| Nirman Studio` |
| `/about` | `200` | `https://nirmanstudio.app/about` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `About Nirman Studio \| Digital Creative & Web Agency` |
| `/contact` | `200` | `https://nirmanstudio.app/contact` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `Contact & Request a Website Quote \| Nirman Studio` |
| `/privacy-policy` | `200` | `https://nirmanstudio.app/privacy-policy` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `Privacy Policy \| Nirman Studio` |
| `/terms` | `200` | `https://nirmanstudio.app/terms` | Matches canonical (`en_IN`) | `index, follow` | `BreadcrumbList`, `ProfessionalService+WebSite` | `Terms & Conditions \| Nirman Studio` |
| `/checkout` | `200` | `https://nirmanstudio.app/checkout` | Matches canonical | **`noindex, nofollow`** | `ProfessionalService+WebSite` | `Book & Pay Online \| Nirman Studio` |
| `/sign-in` | `200` | `https://nirmanstudio.app/sign-in` | Matches canonical | **`noindex, nofollow`** | `ProfessionalService+WebSite` | `Client Sign In \| Nirman Studio` |
| `/sign-up` | `200` | `https://nirmanstudio.app/sign-up` | Matches canonical | **`noindex, nofollow`** | `ProfessionalService+WebSite` | `Create Client Account \| Nirman Studio` |

---

## 3. Remaining Owner Actions & Deferred Phases

1. **Merge & Deploy to Production:** Merge `seo/phase-0-1` into `main` (via Pull Request on GitHub) when ready so `https://nirmanstudio.app` goes live with Phase 1 SEO changes.
2. **Search Infrastructure Connection (Owner Accounts Needed):**
   - Verify `nirmanstudio.app` in **Google Search Console** (DNS TXT record or set `NEXT_PUBLIC_GSC_VERIFICATION` env var on Vercel) and submit `https://nirmanstudio.app/sitemap.xml`.
   - Create **GA4** property and add `NEXT_PUBLIC_GA_MEASUREMENT_ID` to Vercel env vars.
   - Sync verified GSC site into **Bing Webmaster Tools**.
   - Optionally confirm real social handles in `src/config/site.ts`, Kota location label (`NEXT_PUBLIC_STUDIO_LOCATION`), and whether placeholder testimonials in `TestimonialsAndFaqSection.tsx` should stay visible or be hidden until real client reviews arrive.
3. **Separate Future Phases:**
   - **Performance Phase:** `LazyMotion`, `ElectricHeroWaves` rAF throttling/forced-reflow cleanup, PNG compression in `public/images/projects/`.
   - **Content / Local SEO Expansion:** Editorial insights under `/insights` (`src/data/insights.ts`) once articles are authored.
