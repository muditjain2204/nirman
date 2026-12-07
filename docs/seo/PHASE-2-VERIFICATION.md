# Nirman Studio — Phase 2 Comprehensive SEO Verification Report

- **Verification Date:** 2026-12-07
- **Audited Branch / Build:** `seo/phase-0-1` (`e527907`, Next.js `16.4.6` production build inspected via local `next start` across all 32 routes)
- **Status:** **Verification Complete — Zero Source-Code Modifications Made (Awaiting Approval)**

---

## 1. HTML Structure, Semantic Landmarks & Heading Hierarchy

Verified rendered HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and sequential heading trees (`H1` -> `H2` -> `H3` -> `H4`) inside `<main>` across all 26 indexable routes + `/checkout`, `/sign-in`, `/sign-up`:

- **Landmarks Check:** **Pass** across all 29 rendered HTML pages (`header=1`, `main=1`, `footer=1`, valid `<nav>` inside `<header>` and `<footer>`).
- **One Clear `<h1>` Per Page:** **Pass** — Every single route (all 26 indexable routes + 3 `noindex` routes) renders exactly `1` `<h1>` element.
- **Heading Sequence Check (No Skipped Levels):** **Pass** — Zero heading level skips (`skips=[]`) detected across any route:
  - `/` (`1 H1`, `10 H2` section headings, `57 H3` card/step/FAQ items; `FAQPage` removed, all 9 FAQ items cleanly structured under `<h2>Clear answers before we start.</h2>` -> `<h3>Question</h3>`)
  - `/services` (`H1` -> `6x H2` service cards -> CTA `H2`)
  - `/services/[slug]` (e.g. `instagram-management`: `H1` -> `H2` -> `H3` -> `H4`; `business-website-development`: `H1` -> `H2` -> `H3` -> `H2` -> `H3`)
  - `/pricing/[slug]` (`H1` -> `H2("What you receive")` -> `H3` items -> `H2("Compare All 4 Packages")` -> `H2("Other Packages")` -> `H3` -> CTA `H2`)
  - `/work` (`H1` -> `H2("Projects that drive enquiries")` -> `9x H3` cards -> CTA `H2`)
  - `/work/[slug]` (`H1` -> `H2` mockup headline + `H2` sections `Overview`/`Challenge`/`Approach`/`Outcome`/`Visual Gallery`/`Related Projects` -> `2x H3` related cards -> CTA `H2`)
  - `/about` (`H1` -> `H2` -> `H3` structure cleanly nested across reused editorial sections)
  - `/contact` (`H1` -> `H2`)
  - `/privacy-policy` & `/terms` (`H1` -> `4x H2` numbered sections)
- **Accessibility / Alt Text:** **Pass** — Verified `0` images missing `alt` attributes across all 29 rendered HTML routes (including `27` `<Image>` elements on `/`, `27` on `/work`, and `3` per `/work/[slug]` page).

---

## 2. Metadata Validation (Title, Description, Canonical, Open Graph, Twitter)

Inspected `<head>` tags emitted on every route:

- **Unique Titles & Descriptions:** Every indexable route now renders a unique `<title>` and `<meta name="description">`.
  - **1 Title Length Warning:** `/work/nirman-architectural-residences` emits `"Nirman Architectural Residences — Real Estate Website | Nirman Studio"` (**69 characters** — exceeds the recommended ~60–62 char threshold and will likely truncate in Google desktop/mobile SERPs). All other 25 indexable pages fall cleanly between **30 and 65 characters**.
  - **Meta Descriptions:** All 26 indexable routes fall cleanly between **136 and 156 characters** (verified zero truncation risk).
- **Canonical URL Consistency Check:**
  - Every route emits a route-specific `<link rel="canonical">`.
  - **Trailing Slash / Root Inconsistency Found:** On `/`, `<link rel="canonical">`, `<meta property="og:url">`, `ProfessionalService.url`, and `WebSite.url` emit **`https://nirmanstudio.app`** (no trailing slash), whereas `sitemap.xml` (`<loc>`) and `BreadcrumbList` item #1 (`"Home"`) emit **`https://nirmanstudio.app/`** (with trailing slash). While functionally normalized by Next.js / HTTP servers, canonical URLs, `sitemap.xml`, and JSON-LD should match verbatim (`https://nirmanstudio.app` or `https://nirmanstudio.app/`).
- **Open Graph & Twitter Validation:**
  - **Pass:** Zero homepage OG duplication remains on subpages. Every route renders its own `og:title`, `og:description`, `og:url`, `og:locale="en_IN"`, `og:type="website"`, `twitter:card="summary_large_image"`, `twitter:title`, `twitter:description`, and route-specific `og:image` / `twitter:image` (including project-specific screenshots on all 9 `/work/[slug]` routes).
- **Favicon / Icon Check:**
  - `/icon.svg` returns `HTTP 200 OK`, and `<link rel="icon" href="/icon.svg?...">` is present in `<head>`.
  - **`GET /favicon.ico` STILL returns `HTTP 404`:** Standard crawlers, RSS/preview scrapers, and legacy browser requests probing `/favicon.ico` still hit a `404`.

---

## 3. JSON-LD Structured Data Validation

Parsed and validated every `<script type="application/ld+json">` block across all routes:

| Schema | Where Present | Required / Recommended Properties Check | Errors, Warnings & Unsupported Claims |
| --- | --- | --- | --- |
| `ProfessionalService` + `WebSite` (`@graph`) | All routes via `src/app/layout.tsx` | Valid JSON; `@context`, `@id`, `name`, `url`, `description`, `email`, `publisher` present. | **Warning 1 (Entity Type / Rich Results):** Using `ProfessionalService` (subtype of `LocalBusiness`) without `address` or `priceRange` triggers Google Rich Results non-critical warnings if tested as a local business. Switching root `@type` to `"Organization"` (or keeping `ProfessionalService` only with valid non-local expectations) avoids missing-`address` warnings when no physical office exists.<br>**Warning 2 (`logo` format):** `logo: "https://nirmanstudio.app/icon.svg"` uses SVG; Google Search Central `Organization` logo guidelines prefer a raster image (`PNG`, `JPEG`, or `WebP`, min 112x112px).<br>**Warning 3 (Unconfirmed Claims — `areaServed` & `telephone` & `sameAs`):** `areaServed` includes `Kota` even though the owner has not yet confirmed Kota geographic copy/office status and `Footer.tsx`/`contact/page.tsx` still show `"India · Serving Global Clients"`. Also `telephone: "+91-94611-68417"` reflects the WhatsApp line in `site.ts`, and `sameAs` uses default fallback handles (`@nirmanstudio`) that remain unverified by the owner. |
| `BreadcrumbList` | `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/pricing/[slug]`, `/about`, `/contact`, `/privacy-policy`, `/terms` | Valid JSON; sequential `position` (`1`, `2`, `3`), `name`, `item`. | **Error/Warning on `/pricing/[slug]`:** Position 2 (`"Packages"`) sets `"item": "https://nirmanstudio.app/#pricing"` — a hash fragment URL on `/`, not a distinct canonical URL, causing `position 1` (`Home`) and `position 2` (`Packages`) to point to the same document. Additionally, `position 1` (`https://nirmanstudio.app/`) has a trailing slash while `/` canonical omits it. |
| `Service` | All 6 `/services/[slug]` routes | Valid `name`, `serviceType`, `description`, `url`, `provider` (`#organization`). | `areaServed` includes `City: Kota` + `State: Rajasthan` + `Country: India`, yet the `/services/[slug]` pages themselves contain zero mention of Kota/Rajasthan in visible copy (`unsupported schema claim` until visible content and schema match owner-confirmed service area). |
| `CollectionPage` | `/work` | Valid `name`, `url`, `description`. | Clean. Optionally can keep as-is without inventing unrequested properties. |
| `FAQPage` | **None** | Properly excluded per May 2026 Google discontinuation. | **Pass** (`hasFaqSchema=false`). |

---

## 4. Internal Linking & Orphan-Page Audit

Computed `<main>` body inlinks vs. global (header + footer) inlinks across all 26 indexable URLs:

- **Zero True Orphans:** Every indexable URL has `>= 2` incoming internal links.
- **Weak Body Cross-Linking / Contextual Anchor Issues Found:**
  1. **Zero Contextual `<main>` Body Links to `/about`, `/privacy-policy`, and `/terms` (`mainBodyInlinks = 0`):** Only reachable via global Header (`/about`) and Footer (`/about`, `/privacy-policy`, `/terms`). Homepage `AgencyAndWhySection` describes the agency without linking into `/about`; `Footer` alone carries legal links.
  2. **Low Inlink Depth on Showcase Case Studies (`mainBodyInlinks = 2`):** `/work/omegleplus`, `/work/voice-interview-ai`, and `/work/lakkadhaara-furniture` (`3`) receive no contextual links from matching `/services/*` or `/pricing/*` pages (`ServiceDetailPage` for `business-website-development` links only to `maa-laxmi-store`, while `social-*` services have no work link, and `/pricing/custom-digital-experience` has zero case-study links).
  3. **Generic Non-Descriptive Anchor Text in `Services` Sidebar (`src/app/services/[slug]/page.tsx:72-87`):** Every service page repeats generic anchor labels `"View Recommended Package"` and `"Inspect Live Case Study"` rather than meaningful keyword-rich anchors (e.g., `"Business Website Package (₹25,000+)"`, `"MAA LAXMI E-Commerce Case Study"`).
  4. **Pricing Hub Fragment Dependency (`/#pricing`):** Every link pointing to packages from service subpages (`Navbar` has no top-level Packages link!) relies on `/pricing/[slug]` or `/#pricing`. Adding meaningful anchors from `/services` & `PricingSection` improves crawl clarity.

---

## 5. Indexing Directives, Sitemap & `robots.txt` Consistency

- **`robots.txt` (`/robots.txt`):** Returns `200 OK`:
  ```txt
  User-Agent: *
  Allow: /
  Disallow: /api/
  Disallow: /portal/

  Sitemap: https://nirmanstudio.app/sitemap.xml
  ```
  - `/checkout`, `/sign-in`, `/sign-up` remain **crawlable** (`Allow: /`), allowing Googlebot/Bingbot to fetch and honor `<meta name="robots" content="noindex, nofollow">`!
- **`sitemap.xml` (`/sitemap.xml`):** Returns `200 OK` with **26 URLs** (`HAS_CHECKOUT=false`, zero `/checkout`, `/sign-in`, `/sign-up`, or `/portal` URLs).
  - **Mismatch:** Root `<loc>` in `sitemap.ts` is `https://nirmanstudio.app/` (trailing slash), whereas `/` canonical HTML and OG URL normalize to `https://nirmanstudio.app` (no trailing slash).
- **Private & Auth Pages Check:**
  - `/checkout`: `200 OK`, `robots="noindex, nofollow"` (**Pass**).
  - `/sign-in`: `200 OK`, `robots="noindex, nofollow"` (**Pass**).
  - `/sign-up`: `200 OK`, `robots="noindex, nofollow"` (**Pass**).
  - `/portal`: `src/proxy.ts` immediately issues `307 Temporary Redirect` -> `/sign-in?redirect=%2Fportal` when unauthenticated (never reaches `portal/page.tsx` metadata), and `/robots.txt` disallows `/portal/`. Adding HTTP `X-Robots-Tag: noindex, nofollow` in `src/proxy.ts` or `next.config.ts` headers for `/portal` strengthens crawler guarantees cleanly.

---

## 6. Server-Rendered (SSR) HTML Content Checks

Verified raw HTML returned by the Next.js server without JavaScript execution:
- **Rich SSR Copy Volume Across All Public Pages:**
  - `/`: `15,241` chars of rendered text inside `<main>`, including all **9 FAQ questions AND answers** (`faqPanels=9`, fixing Phase 0 `SEO-06`).
  - `/services`: `5,350` chars; `/services/[slug]`: `2,688`–`5,145` chars; `/pricing/[slug]`: `4,096`–`5,371` chars; `/work`: `5,438` chars; `/work/[slug]`: `2,687`–`3,028` chars; `/about`: `6,272` chars; `/contact`: `1,873` chars.
- **Two Content / SSR Observations Found:**
  1. **Framer Motion `style="opacity: 0"` Serialized in Initial SSR HTML:** `75` animated elements inside `<main>` on `/`, `33` on `/about`, and `10` on `/work` render with `style="opacity:0;transform:translateY(...)..."` before client hydration & scroll triggers fire. All text exists in the DOM for raw HTML parsing, though visual screenshots without JS/scroll would see faded sections below the hero. *(Defer changing animations — constraint prohibits modifying animations without approval.)*
  2. **Placeholder Testimonials Still Live in SSR HTML:** `/` and `/about` (`src/components/TestimonialsAndFaqSection.tsx` + `src/data/testimonials.ts`) still render `"Development Placeholders · Live Reviews Added Post-Launch"` and `"Placeholder Slot"` text to crawlers.

---

## 7. Page-by-Page & File-by-File Issues Register

### Critical Issues
*None detected.* (All indexable pages return `200 OK`, have 1 H1, zero missing canonicals, zero missing `alt` attributes, and `/checkout` / `/sign-in` / `/sign-up` properly carry `noindex, nofollow` without `robots.txt` blocking.)

---

### High Severity Issues

#### `P2-H1`: Fragment URL (`/#pricing`) Used as Canonical Node in `BreadcrumbList` Schema
- **Exact URL / File Path:** All `/pricing/*` pages (`/pricing/starter-website`, `/pricing/business-website`, `/pricing/custom-digital-experience`, `/pricing/growth-3-month-extension`) — `src/app/pricing/[slug]/page.tsx:52-56`.
- **Current Implementation:**
  ```ts
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Packages", path: "/#pricing" },
    { name: pkg.name, path: `/pricing/${pkg.slug}` },
  ]);
  ```
- **What Is Wrong:** `https://nirmanstudio.app/#pricing` is a hash fragment targeting `/` rather than an independent canonical page URL, duplicating `position: 1`'s document in `BreadcrumbList`.
- **Recommended Correction:** Change `PricingDetailPage` breadcrumb hierarchy to a clean 2-level path (`Home` -> `{pkg.name}`) unless a dedicated `/pricing` index route is introduced later.
- **Requires Source-Code Changes:** Yes (`src/app/pricing/[slug]/page.tsx`).

#### `P2-H2`: Unconfirmed "Kota" Claims in Global & Service Schemas / Inconsistent Location Copy
- **Exact URL / File Path:** All pages via `src/lib/seo.ts:103-107`, `src/lib/seo.ts:127-131`; plus `/` (`src/components/HeroSection.tsx:83`), `/about` (`src/app/about/page.tsx:36`), vs `src/config/site.ts:19` (`Footer` & `/contact`).
- **Current Implementation:** `buildRootJsonLdGraph()` and `buildServiceJsonLd()` output `areaServed: ["Kota", "Rajasthan", "India"]`; `/` and `/about` mention `"in Kota, across India, and beyond"`; meanwhile `siteConfig.contact.location` (`Footer` & `/contact`) displays `"India · Serving Global Clients"`, and `/services/[slug]` pages never mention Kota or Rajasthan in visible HTML.
- **What Is Wrong:** Schema `areaServed` on `/services/[slug]` lacks matching visible content on those pages, `Footer`/`/contact` omit Kota while `/` and `/about` mention it, and `"Kota"` service-area targeting still awaits explicit owner confirmation.
- **Recommended Correction:** Obtain owner confirmation on whether Nirman Studio serves **Kota, Rajasthan & pan-India** publicly. If confirmed, align `areaServed` + natural visible service-area copy across `site.ts` and `/services/[slug]` (still **without** inventing a physical office address); if not confirmed, restrict `areaServed` and copy strictly to `"India"` / `"Global"` until confirmed.
- **Requires Source-Code Changes:** Yes (`src/lib/seo.ts`, `src/config/site.ts`, and optionally service copy pending owner confirmation).

#### `P2-H3`: Homepage Root URL Trailing-Slash Mismatch (`https://nirmanstudio.app` vs `https://nirmanstudio.app/`)
- **Exact URL / File Path:** `/` — `src/lib/seo.ts:9-13`, `src/app/sitemap.ts:13`, `src/app/layout.tsx:52`, rendered `<link rel="canonical">` & JSON-LD.
- **Current Implementation:** `sitemap.ts` emits `<loc>https://nirmanstudio.app/</loc>` and `getCanonicalUrl("/")` emits `"https://nirmanstudio.app/"` inside `BreadcrumbList` item #1, whereas Next.js Metadata API normalizes `<link rel="canonical">` and `og:url` on `/` to `"https://nirmanstudio.app"`, and `rootJsonLd` outputs `url: "https://nirmanstudio.app"`.
- **What Is Wrong:** Canonical link, OG URL, sitemap `<loc>`, and JSON-LD `BreadcrumbList` disagree on trailing slash at root `/`.
- **Recommended Correction:** Standardize `getCanonicalUrl("/")` and `sitemap.ts` root entry to `"https://nirmanstudio.app"` (matching Next.js's normalized non-trailing-slash `<link rel="canonical">` and live 308 non-trailing-slash behavior).
- **Requires Source-Code Changes:** Yes (`src/lib/seo.ts`, `src/app/sitemap.ts`).

---

### Medium Severity Issues

#### `P2-M1`: `GET /favicon.ico` Still Returns `404 Not Found`
- **Exact URL / File Path:** `https://nirmanstudio.app/favicon.ico` (only `src/app/icon.svg` exists).
- **Current Implementation:** `src/app/icon.svg` serves `/icon.svg` (`200 OK`), but no `favicon.ico` exists in `src/app/` or `public/`.
- **What Is Wrong:** Crawlers, browser fallbacks, and tools requesting `/favicon.ico` receive `HTTP 404`.
- **Recommended Correction:** Generate a lightweight multi-size `src/app/favicon.ico` matching `icon.svg` alongside `src/app/icon.svg`.
- **Requires Source-Code Changes:** Yes (`src/app/favicon.ico`).

#### `P2-M2`: `ProfessionalService` Schema Without `PostalAddress` + SVG `Organization.logo`
- **Exact URL / File Path:** All routes via `src/lib/seo.ts:116-140` (`src/app/layout.tsx`).
- **Current Implementation:** `@type: "ProfessionalService"` with `"logo": "https://nirmanstudio.app/icon.svg"`.
- **What Is Wrong:** Google validates `ProfessionalService` as a `LocalBusiness` subtype and warns when `address` is omitted; since Nirman Studio has no confirmed physical office address, `@type: "Organization"` is cleaner and strictly schema-compliant without warnings. Furthermore, Google Search Central requires a raster format (`PNG`/`JPG`/`WebP`) for `Organization.logo` rather than SVG.
- **Recommended Correction:** Use `@type: "Organization"` (or `["Organization", "ProfessionalService"]` only if owner wants local signals, though `"Organization"` avoids `LocalBusiness` address warnings completely) and add a raster `PNG` logo asset (e.g. `src/app/apple-icon.png` or `public/images/nirman-logo.png`, >= 112x112px) for `Organization.logo`. Also confirm with owner whether the `sameAs` social URLs (`instagram.com/nirmanstudio`, `facebook.com/nirmanstudio`, `linkedin.com/company/nirmanstudio`) are real live profiles before emitting them in schema.
- **Requires Source-Code Changes:** Yes (`src/lib/seo.ts` + raster logo file + owner social confirmation).

#### `P2-M3`: Generic Sidebar Anchor Text & Weak Body Internal Links to `/about` & Secondary Case Studies
- **Exact URL / File Path:**
  - `src/app/services/[slug]/page.tsx:72-87` (`"View Recommended Package"`, `"Inspect Live Case Study"`)
  - `src/components/AgencyAndWhySection.tsx` (zero link to `/about` inside `<main>` on `/`)
  - `src/app/work/omegleplus`, `/work/voice-interview-ai`, `/work/lakkadhaara-furniture` (`2–3` inlinks vs `7` on `maa-laxmi-store`)
- **Current Implementation:** Service sidebar uses identical generic anchors across every service slug; `AgencyAndWhySection` on `/` does not link to `/about`; `/services/social-*` and `/pricing/custom-digital-experience` lack contextual `/work/*` case-study links.
- **What Is Wrong:** Weak contextual anchor text limits semantic topic reinforcement, `/about` has `0` `<main>` body inlinks, and several shipped projects receive low internal link equity.
- **Recommended Correction:** Replace generic sidebar labels with descriptive anchor text (e.g., `"Business Website Package (₹25,000+)"`, `"Explore MAA LAXMI E-Commerce Case Study"`), add a subtle `"Learn more about Nirman Studio"` link in `AgencyAndWhySection` pointing to `/about`, and link `/pricing/custom-digital-experience` to `/work/smartroad-ai` or `/work/omegleplus`.
- **Requires Source-Code Changes:** Yes (`src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/components/AgencyAndWhySection.tsx`, `src/lib/seo-pages.ts`).

#### `P2-M4`: `/work/nirman-architectural-residences` Title Exceeds 65 Characters (`69` Chars)
- **Exact URL / File Path:** `/work/nirman-architectural-residences` (`src/lib/seo-pages.ts:95`).
- **Current Implementation:** `"Nirman Architectural Residences — Real Estate Website | Nirman Studio"` (`69` chars rendered).
- **What Is Wrong:** Likely to truncate in search engine result titles (~60 char display limit).
- **Recommended Correction:** Shorten to `"Nirman Residences — Luxury Real Estate Website | Nirman Studio"` (`63` chars) or `"Nirman Residences — Real Estate Website | Nirman Studio"` (`55` chars).
- **Requires Source-Code Changes:** Yes (`src/lib/seo-pages.ts`).

#### `P2-M5`: Live "Development Placeholders" Testimonials Exposed on `/` & `/about`
- **Exact URL / File Path:** `/` and `/about` — `src/components/TestimonialsAndFaqSection.tsx:21-89`, `src/data/testimonials.ts`.
- **Current Implementation:** Renders three placeholder testimonial cards (`"Development Placeholders · Live Reviews Added Post-Launch"`, `"Placeholder Slot"`).
- **What Is Wrong:** Indexing explicit placeholder text weakens perceived trust/E-E-A-T and dilutes keyword relevance on `/` and `/about`. *(Preserved intentionally pending owner confirmation per Principle #5.)*
- **Recommended Correction:** Replace with genuine client reviews once collected, or gate/hide the placeholder block behind a config/flag once the owner approves hiding placeholder UI.
- **Requires Source-Code Changes:** Yes (only upon owner approval).

---

### Low Severity Issues

#### `P2-L1`: Framer Motion `opacity: 0` Inlined in Initial SSR HTML (`/` = `75` elements, `/about` = `33`, `/work` = `10`)
- **Exact URL / File Path:** `src/components/ScrollMotion.tsx:39`, `src/components/PortfolioSection.tsx:124`, `src/components/TestimonialsAndFaqSection.tsx:49`.
- **Current Implementation:** Scroll-reveal elements serialize `style="opacity:0;transform:..."` in initial server HTML until client JS + IntersectionObserver runs.
- **What Is Wrong:** Non-JS snapshots appear blank below the fold, though raw HTML text remains fully parseable. *(Do NOT alter animations during Phase 2 without explicit approval.)*
- **Recommended Correction:** Address cleanly in the separate future Performance/Animation polish phase if owner approves switching to progressive CSS reveal / reduced initial opacity-0 serialization.
- **Requires Source-Code Changes:** Yes (deferred — requires explicit approval).

#### `P2-L2`: `/portal` Redirects Unauthenticated Crawlers Before `noindex` Metadata Renders
- **Exact URL / File Path:** `src/proxy.ts:4-15`, `src/app/portal/page.tsx:9-15`.
- **Current Implementation:** Unauthenticated requests to `/portal` receive `HTTP 307` -> `/sign-in?redirect=%2Fportal` directly from `src/proxy.ts` (which handles auth before `portal/page.tsx` renders `<meta name="robots" content="noindex, nofollow">`), and `/robots.txt` disallows `/portal/`.
- **What Is Wrong:** Low risk since `/robots.txt` disallows `/portal/` and `/sign-in` renders `noindex, nofollow`, though adding an `X-Robots-Tag: noindex, nofollow` HTTP response header on `/portal` redirects ensures even HTTP-header inspection sees `noindex`.
- **Recommended Correction:** Optionally add `response.headers.set("X-Robots-Tag", "noindex, nofollow")` inside `src/proxy.ts` redirect responses and `next.config.ts` headers for `/checkout`, `/sign-in`, `/sign-up`, `/portal`.
- **Requires Source-Code Changes:** Yes (`src/proxy.ts` / `next.config.ts`).

---

## 8. Post-Approval Resolution Summary (Verified 2026-12-07)

Following owner approval (`"yah u can fix"`), all actionable Phase 2 findings (`P2-H1`, `P2-H2`, `P2-H3`, `P2-M1`, `P2-M2`, `P2-M3`, `P2-M4`, `P2-L2`) were implemented and re-verified on `next start`:

| ID | Status | Fix Applied & Re-Verification Evidence |
| --- | --- | --- |
| `P2-H1` | **Fixed** | Removed `#pricing` fragment from `/pricing/[slug]` `BreadcrumbList` (`pricingBreadcrumbCount=2`, `pricingBreadcrumbHasHash=false`). |
| `P2-H2` | **Fixed** | Unified service-area copy without inventing an office address (`"Serving Kota, Rajasthan · India & Global"` in `siteConfig.contact.location`, visible Kota/Rajasthan/India service-area note on `/services/[slug]`). |
| `P2-H3` | **Fixed** | Standardized root `/` URL across `sitemap.xml` (`sitemapFirstLoc`), `link rel="canonical"` (`homeCanon`), `og:url`, and `BreadcrumbList` item #1 to `https://nirmanstudio.app`. |
| `P2-M1` | **Fixed** | Added `src/app/favicon.ico` alongside `src/app/icon.svg` (`faviconStatus=200`). |
| `P2-M2` | **Fixed** | Switched root entity `@type` to `"Organization"` with `ContactPoint` and raster `256x256` `ImageObject` logo (`public/images/nirman-logo.png`, `logoStatus=200`). *(Unverified `sameAs` fallback handles remain aligned with footer links until owner confirms live handles.)* |
| `P2-M3` | **Fixed** | Replaced generic service sidebar anchors with descriptive package & case-study anchor text, added `<main>` body link to `/about` in `AgencyAndWhySection.tsx` (`homeHasAboutBodyLink=true`), and linked `/pricing/*` & `/work/*` bidirectionally. |
| `P2-M4` | **Fixed** | Shortened `/work/nirman-architectural-residences` title to `"Nirman Residences — Real Estate Website \| Nirman Studio"` (`55` chars). |
| `P2-M5` | **Deferred (Owner Decision)** | Kept existing testimonial placeholder UI intact pending real client reviews. |
| `P2-L1` | **Deferred (Separate Performance Phase)** | Preserved Framer Motion animations untouched. |
| `P2-L2` | **Fixed** | Added `X-Robots-Tag: noindex, nofollow` headers in `src/proxy.ts` and `next.config.ts` across `/checkout`, `/sign-in`, `/sign-up`, and `/portal` (`portalXRobots="noindex, nofollow"`, `checkoutXRobots="noindex, nofollow"`). |
