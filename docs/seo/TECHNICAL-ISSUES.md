# Nirman Studio — Technical & On-Page SEO Issues Register (Phase 0)

- **Audit Date:** 2026-12-07
- **Scope:** Full repository (`src/`) + live `https://nirmanstudio.app` verification

---

### Issue SEO-01: Missing `<link rel="canonical">` Across All Pages
- **Severity:** High
- **Description:** Neither root layout (`src/app/layout.tsx`) nor any static or dynamic route sets `alternates.canonical` via Next.js Metadata API. Consequently, zero HTML pages emit a `<link rel="canonical">` tag.
- **Evidence:** Live fetch across `/`, `/services`, `/services/business-website-development`, `/services/landing-page-development`, `/work`, `/work/maa-laxmi-store`, `/work/omegleplus`, `/about`, `/contact`, `/pricing/business-website`, `/privacy-policy`, `/terms` confirmed zero `rel="canonical"` elements in rendered HTML `<head>`. `src/app/layout.tsx` configures `metadataBase` only.
- **Affected Pages:** All 27+ routes.
- **Recommended Fix:** Set default relative `alternates: { canonical: "./" }` or explicit per-route `alternates: { canonical: "/path" }` using Next.js Metadata API (`metadata` / `generateMetadata`) on every indexable route, combined with `metadataBase: new URL("https://nirmanstudio.app")`.

---

### Issue SEO-02: Transactional & Authentication Routes Exposed as Indexable / Listed in Sitemap
- **Severity:** High
- **Description:** Non-public/transactional routes (`/checkout`, `/sign-in`, `/sign-up`) output `<meta name="robots" content="index, follow">`, `/checkout` is included in `sitemap.xml` with priority `0.8`, and `robots.txt` does not disallow `/portal/`, `/checkout`, `/sign-in`, or `/sign-up`.
- **Evidence:**
  - `src/app/sitemap.ts` lines 38–42 explicitly emit `https://nirmanstudio.app/checkout`.
  - Live HTML checks on `/checkout`, `/sign-in`, and `/sign-up` returned `<meta name="robots" content="index, follow"/>`.
  - `https://nirmanstudio.app/robots.txt` currently contains only `Disallow: /api/`.
- **Affected Pages:** `/checkout`, `/sign-in`, `/sign-up`, `/portal`.
- **Recommended Fix:**
  1. Remove `/checkout` from `src/app/sitemap.ts`.
  2. Add `robots: { index: false, follow: false }` to `metadata` in `/checkout`, `/sign-in`, `/sign-up`, and `/portal`.
  3. **Do NOT block `/checkout`, `/sign-in`, or `/sign-up` in `src/app/robots.ts`** before search engines crawl and process their `noindex` directives; if `robots.txt` blocks crawling prematurely, search engines cannot read `<meta name="robots" content="noindex, follow">` and may retain URLs in the index. Only `/api/` (and authenticated `/portal/`) belong in `robots.ts` `disallow`.

---

### Issue SEO-03: Global Open Graph & Twitter Metadata Duplicated on All Subpages
- **Severity:** High
- **Description:** In Next.js App Router, nested route `metadata` exports shallow-merge only top-level keys that they declare. Because subpages define `title` and `description` without overriding `openGraph` or `twitter`, every route emits the homepage `og:title` (`"NIRMAN STUDIO — We Build. You Grow."`), homepage `og:description`, and homepage `og:url` (`"https://nirmanstudio.app"`). Furthermore, `openGraph.locale` is set to `"en_US"` instead of `"en_IN"`.
- **Evidence:**
  - `src/app/layout.tsx` lines 57–78 hardcode `openGraph.url: siteConfig.siteUrl`, `openGraph.locale: "en_US"`, and global OG/Twitter strings.
  - Live fetch of `https://nirmanstudio.app/services` showed `<meta property="og:title" content="NIRMAN STUDIO — We Build. You Grow."/>` and `<meta property="og:url" content="https://nirmanstudio.app"/>`.
- **Affected Pages:** `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/pricing/[slug]`, `/privacy-policy`, `/terms`.
- **Recommended Fix:** Create a shared metadata helper in Phase 1 so every indexable page and dynamic `generateMetadata()` sets unique `openGraph.title`, `openGraph.description`, `openGraph.url` (page-specific URL), page-relevant `openGraph.images` (e.g., `project.heroImage` on `/work/[slug]`), `openGraph.locale: "en_IN"`, and matching `twitter` metadata.

---

### Issue SEO-04: Missing Target Market & Service Keywords in Primary Headings, Titles, and Copy
- **Severity:** High
- **Description:** Critical commercial and geographic keywords (`website development company`, `business website development`, `landing page design`, `Kota`, `Rajasthan`, `India`) are missing from `<title>`, H1 tags, and homepage copy.
- **Evidence:**
  - Homepage (`/`): `<title>` is generic `"NIRMAN STUDIO — We Build. You Grow. | Digital Creative Agency"`, and H1 (`HeroSection.tsx:77`) is `"Your Business Deserves a Better Digital Presence."` (no primary service keyword or geography).
  - Page titles on `/services` (`Services | NIRMAN STUDIO`), `/work` (`Our Work | NIRMAN STUDIO`), `/about` (`About | NIRMAN STUDIO`), and `/contact` (`Contact | NIRMAN STUDIO`) are generic single-word labels without search modifiers.
  - `siteConfig.contact.location` defaults to `"India · Serving Global Clients"` because `NEXT_PUBLIC_STUDIO_LOCATION` is unset; `"Kota"` does not appear anywhere in the rendered website.
- **Affected Pages:** `/`, `/services`, `/work`, `/about`, `/contact`, `/services/[slug]`, `/pricing/[slug]`.
- **Recommended Fix:** Implement Phase 1 keyword-to-page mapping with natural, intent-matched titles, meta descriptions (140–158 chars), and H1s. Only reference geographic markets (e.g., Kota, Rajasthan, India) truthfully after owner confirms whether Nirman Studio serves Kota as a target market/service area or has an official business presence — never invent an office address.

---

### Issue SEO-05: Missing Favicon, App Icon, and Apple Touch Icon (`404` on `/favicon.ico`)
- **Severity:** Medium
- **Description:** No favicon or app icon exists in `src/app/` or `public/`. Requests to `https://nirmanstudio.app/favicon.ico` return `HTTP/2 404`, hurting Google SERP site-icon display, browser tabs, and mobile home-screen bookmarks.
- **Evidence:**
  - `ls` check confirmed zero `favicon*`, `icon*`, or `apple*` files in `src/app/` or `public/`.
  - Live `curl -sI https://nirmanstudio.app/favicon.ico` returned `HTTP/2 404`.
- **Affected Pages:** Sitewide.
- **Recommended Fix:** Add `src/app/icon.svg` (or `.png`) + `src/app/apple-icon.png` / `public/favicon.ico` using existing brand identity (`N` monogram / `#f24e1e` on `#130c08`).

---

### Issue SEO-06: Collapsed FAQ Answers Unmounted from Initial SSR HTML
- **Severity:** Medium-High
- **Description:** On the homepage FAQ accordion (`src/components/TestimonialsAndFaqSection.tsx` lines 153–170), Framer Motion `<AnimatePresence>` conditionally renders `{isOpen ? <motion.div>...</motion.div> : null}`. Because only `FAQS[0]` starts open, FAQ answers #2 through #9 do not exist in the server-rendered HTML sent to search crawlers.
- **Evidence:**
  - Inspected `src/components/TestimonialsAndFaqSection.tsx:154`.
  - Inspected live rendered HTML of `https://nirmanstudio.app/`: FAQ #1 answer text is present, while answers for `"How long does website development take?"` through `"Do you work with international clients?"` are absent from HTML.
- **Affected Pages:** `/` (Homepage `#faq`).
- **Recommended Fix:** Keep all FAQ answers accessible and present in the SSR-rendered DOM (e.g., CSS visibility/grid collapse or accessible disclosure without unmounting text) so crawlers and users without JS can read all Q&A content. **Do NOT add `FAQPage` JSON-LD** — Google discontinued FAQ rich results in May 2026.

---

### Issue SEO-07: Live Placeholder Testimonials Indexed on Homepage & About Page
- **Severity:** Medium
- **Description:** `TestimonialsAndFaqSection.tsx` and `src/data/testimonials.ts` render three placeholder boxes labeled `"Development Placeholders · Live Reviews Added Post-Launch"` and `"Placeholder Slot"` (`Client testimonial slot reserved...`) on production `https://nirmanstudio.app/` and `/about`. While honest rather than fake, publishing "Development Placeholders" to Googlebot and live leads weakens E-E-A-T trust signals and adds non-substantive boilerplate text.
- **Evidence:** Observed live in `curl -s https://nirmanstudio.app/` and rendered in `TestimonialsAndFaqSection.tsx:21-89` (used on `/` and `/about`).
- **Affected Pages:** `/`, `/about`.
- **Recommended Fix:** Recommend owner replaces placeholders with real verified client feedback when available, or clearly hides the development placeholder section from production/crawlers until genuine testimonials exist (requires owner approval before removing UI blocks per principle #5).

---

### Issue SEO-08: Incomplete Structured Data (JSON-LD)
- **Severity:** Medium
- **Description:** Only a minimal `ProfessionalService` schema block exists in `src/app/layout.tsx` (lines 91–104). It lacks `@id`, `image`, `telephone`, and verified `areaServed`. Additionally, `WebSite`, `Service`, and `BreadcrumbList` schemas are missing across the site.
- **Evidence:** Live JSON-LD extracted from `https://nirmanstudio.app/` contains only `name`, `url`, `description`, `slogan`, `email`, `sameAs`. No `@graph` or route-level JSON-LD exists on `/services/[slug]`, `/work/[slug]`, `/pricing/[slug]`, `/about`, or `/contact`.
- **Affected Pages:** Sitewide.
- **Recommended Fix:** In a clean schema pass, upgrade root `Organization` + `ProfessionalService` JSON-LD (using only owner-confirmed contact details, `image`, `telephone`, and confirmed `areaServed`), plus `WebSite`, `BreadcrumbList` on subpages, and `Service` on `/services/[slug]`. **Do not add `FAQPage` JSON-LD** (FAQ rich results were discontinued in May 2026), and **never assume a physical office address in Kota** or emit `LocalBusiness` address properties unless explicitly confirmed by the owner.

---

### Issue SEO-09: Dynamic `new Date()` `<lastmod>` in `sitemap.ts`
- **Severity:** Low-Medium
- **Description:** `src/app/sitemap.ts` line 9 sets `const now = new Date()`, regenerating identical build-time timestamps for every URL across deploys rather than reflecting real content change dates.
- **Evidence:** Live `https://nirmanstudio.app/sitemap.xml` shows `<lastmod>2026-12-05T10:38:22.277Z</lastmod>` identically on all 27 `<url>` entries including static legal pages (`/privacy-policy`, `/terms`).
- **Affected Pages:** `/sitemap.xml`.
- **Recommended Fix:** Use realistic per-section/file last-updated ISO dates in `sitemap.ts` (and omit `/checkout`).

---

### Issue SEO-10: Overuse of `"use client"` on Static Content Sections & Search Infra Disconnected
- **Severity:** Medium
- **Description:**
  1. All homepage marketing sections (`TrustSection`, `ServicesBentoSection`, `AgencyAndWhySection`, `ProcessAndIndustriesSection`, `PricingSection`, `FinalCtaSection`) are marked `"use client"` solely for Framer Motion wrappers, inflating the JS bundle even though their HTML is SSR-rendered.
  2. Meta descriptions on `/` (181 chars) and `/pricing/business-website` (219 chars) exceed ~155–160 chars (truncated in SERPs), while `/privacy-policy` (67 chars) and `/terms` (68 chars) are very short.
  3. `NEXT_PUBLIC_GA_MEASUREMENT_ID` is unset in Vercel and `.env.local`; no Search Console / Bing verification exists yet.
- **Evidence:** Verified via `grep '"use client"' src/`, live metadata length checks, `.env.local` key check, and `vercel env ls`.
- **Affected Pages:** Sitewide.
- **Recommended Fix:** Address meta description lengths during Phase 1 on-page SEO, and complete GSC/GA4/Bing/GBP owner setup. Keep JavaScript/animation performance refactoring (`LazyMotion`, `ElectricHeroWaves`, Server/Client splits) strictly separate in a dedicated later Performance Phase so visual animations are never altered without explicit owner approval.
