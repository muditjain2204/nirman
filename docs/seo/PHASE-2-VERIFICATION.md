# Nirman Studio — Phase 2 SEO Verification Report

- **Branch:** `seo/phase-0-1` *(branched from `main` at `b04a32a`; production `https://nirmanstudio.app` has not yet been updated because `seo/phase-0-1` has not been merged into `main`)*
- **Report Status:** **Updated Post-Remediation & Re-Verified Locally** *(includes Stage 1 Initial Audit before fixes, Stage 2 Approved Source-Code Fixes, Stage 3 Factual Cleanup & Post-Fix Production-Build Verification, Deferred Issues, and Remaining Owner Decisions)*
- **Last Verified:** 2026-12-07

---

## 1. Chronological Audit & Implementation Timeline

| Stage | Git Reference | What Happened |
| --- | --- | --- |
| **Stage 1 — Initial Phase 2 Audit (Before Fixes)** | Branch `seo/phase-0-1`, Commit `e527907a79eba9413ff03c11fe48647017cce69c` | Audited the Phase 1 build across 30 rendered routes, `sitemap.xml`, `robots.txt`, `/favicon.ico`, and `/icon.svg`. Zero Phase 2 remediation fixes were applied during this audit; identified `0` Critical, `3` High, `5` Medium, and `2` Low findings. |
| **Stage 2 — Approved Fixes Implemented** | Branch `seo/phase-0-1`, Commit `060615a22c13c59f569664e958dc566124eca69d` | After owner approval (`"yah u can fix"`), implemented fixes for breadcrumbs, root canonical/sitemap alignment, `favicon.ico`, `Organization` entity + raster PNG logo, descriptive internal link anchors, title length fix, and `X-Robots-Tag` headers. |
| **Stage 3 — Factual Cleanup (Schema & Copy)** | Branch `seo/phase-0-1`, Commit `558829390099736d922ea1bd59a99cd248c99971` | Removed unconfirmed Kota/Rajasthan location & service-area claims and permanently omitted `sameAs` from `Organization` JSON-LD (`src/lib/seo.ts`, `src/config/site.ts`, `src/app/about/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/components/HeroSection.tsx`). |
| **Stage 4 — Complete Fake Social Link Removal** | Latest commit on `seo/phase-0-1` (following `558829390099736d922ea1bd59a99cd248c99971`) | Removed `socials` fallback URLs from `src/config/site.ts` and `.env.example`, removed the entire `Social & Channels` block from `src/components/Footer.tsx`, kept `sameAs` omitted from `Organization` JSON-LD, re-ran `lint`/`typecheck`/`build`, and verified rendered `<footer>` HTML. |

---

## 2. Initial Verification Findings (Before Phase 2 Fixes at `e527907a79eba9413ff03c11fe48647017cce69c`)

At `e527907a79eba9413ff03c11fe48647017cce69c`, the site already passed landmark structure (`header=1`, `main=1`, `footer=1`), single `<h1>` per page, sequential heading levels (`0` skips), `0` missing image `alt` attributes, and SSR-rendered FAQ panels (`9/9`). However, the initial audit surfaced these issues:

- **`P2-H1` (High):** `/pricing/[slug]` `BreadcrumbList` emitted hash fragment `https://nirmanstudio.app/#pricing` at `position: 2`.
- **`P2-H2` (High):** Unconfirmed `Kota`/`Rajasthan` claims appeared in JSON-LD `areaServed` and Hero/About copy without owner confirmation or matching `/services/[slug]` / Footer copy.
- **`P2-H3` (High):** Root `/` trailing-slash mismatch between `<link rel="canonical">` (`https://nirmanstudio.app`) and `sitemap.xml` / `BreadcrumbList` item #1 (`https://nirmanstudio.app/`).
- **`P2-M1` (Medium):** `GET /favicon.ico` returned `404 Not Found` (only `/icon.svg` existed).
- **`P2-M2` (Medium):** Root schema used `ProfessionalService` without a `PostalAddress`, used an SVG `logo`, and emitted unverified `sameAs` fallback handles.
- **`P2-M3` (Medium):** Service sidebar used generic anchor labels (`"View Recommended Package"`, `"Inspect Live Case Study"`), `/about` had `0` `<main>` body inlinks, and secondary builds (`/work/omegleplus`, `/work/voice-interview-ai`) had only `2` internal links.
- **`P2-M4` (Medium):** `/work/nirman-architectural-residences` `<title>` was `69` characters (`> 65`).
- **`P2-M5` (Medium):** Placeholder testimonials (`"Development Placeholders · Live Reviews Added Post-Launch"`) remained live on `/` and `/about`.
- **`P2-L1` (Low):** Framer Motion serialized initial `style="opacity: 0"` on `75` `<main>` elements on `/`.
- **`P2-L2` (Low):** Unauthenticated `/portal` requests triggered `307` redirect before `portal/page.tsx` metadata rendered, without HTTP `X-Robots-Tag: noindex, nofollow`.

---

## 3. Source-Code Changes Implemented After Approval

### In Commit `060615a22c13c59f569664e958dc566124eca69d`
1. `src/app/pricing/[slug]/page.tsx`: Simplified `BreadcrumbList` to 2 canonical levels (`Home` -> `{pkg.name}`), removing `/#pricing`.
2. `src/lib/seo.ts` & `src/app/sitemap.ts`: Standardized `getCanonicalUrl("/")` and `sitemap.ts` root URL to `https://nirmanstudio.app`.
3. `src/app/favicon.ico` & `public/images/nirman-logo.png`: Created 32x32 ICO favicon and 256x256 PNG brand logo.
4. `src/lib/seo.ts`: Switched root schema `@type` from `ProfessionalService` to `Organization` with `ContactPoint` and raster `ImageObject` logo.
5. `src/lib/seo-pages.ts`, `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/AgencyAndWhySection.tsx`: Shortened residences title to 55 chars, upgraded anchor labels to descriptive text, linked `/` `<main>` to `/about`, and cross-linked secondary projects cleanly.
6. `src/proxy.ts` & `next.config.ts`: Added `X-Robots-Tag: noindex, nofollow` HTTP headers on `/checkout`, `/sign-in`, `/sign-up`, and `/portal` (including `/portal` unauthenticated `307` redirects).

### In Stage 3 & Stage 4 Factual Cleanup (`558829390099736d922ea1bd59a99cd248c99971` + Latest Commit)
7. `src/lib/seo.ts`:
   - Removed unconfirmed `Kota` and `Rajasthan` from `areaServed` in both `buildRootJsonLdGraph()` and `buildServiceJsonLd()`, keeping confirmed India-wide service area (`{ "@type": "Country", name: "India" }`).
   - Omitted the `sameAs` property completely from `Organization` JSON-LD (zero guessed or placeholder URLs).
8. `src/config/site.ts`, `.env.example`, `src/components/Footer.tsx`:
   - Restored `siteConfig.contact.location` default to `"India · Serving Global Clients"` and removed the entire `socials` configuration (`instagram.com/nirmanstudio`, `facebook.com/nirmanstudio`, `linkedin.com/company/nirmanstudio` and `NEXT_PUBLIC_INSTAGRAM_URL` / `FACEBOOK_URL` / `LINKEDIN_URL`).
   - Removed the entire `Social & Channels` block (and unused `ArrowUpRight` import) from `src/components/Footer.tsx`, cleanly adjusting the grid container from `lg:grid-cols-4` to `lg:grid-cols-3` without redesigning the footer.
9. `src/components/HeroSection.tsx`, `src/app/about/page.tsx`, `src/app/services/[slug]/page.tsx`:
   - Removed unconfirmed `"in Kota"` / `"Kota, Rajasthan"` copy across hero subtitle, About intro, and service detail pages, keeping truthful `"India & globally"` delivery copy without inventing any office address.

---

## 4. Post-Fix Verification Results (Executed Against Final Working Tree)

### Build & Static Checks
- `npm run lint` (`eslint .`): **Passed (`0` errors)**
- `npm run typecheck` (`tsc --noEmit`): **Passed (`0` errors)**
- `npm run build` (`next build`): **Passed (`38/38` static/app routes compiled)**
- Repository search across app code & `.env.example`: **`0` occurrences of fake `nirmanstudio` social URLs or `NEXT_PUBLIC_INSTAGRAM_URL` / `FACEBOOK_URL` / `LINKEDIN_URL`**
- `<footer>` rendered HTML check via `next start`: confirmed `Social & Channels`, `instagram.com`, `facebook.com`, and `linkedin.com` are completely absent from rendered HTML.

### Live Production Server Inspection (`npx next start -p 3211` Across All 30 Routes)

| Category | Verified Actual Result |
| --- | --- |
| **Headings & Landmarks** | All 29 HTML pages: `1` `<h1>` each, `0` skipped heading levels (`totalSkips=0`), `0` missing image `alt` attributes (`totalMissingAlt=0`). |
| **Metadata & Titles** | Indexable titles range **30–65 chars** (`/work/nirman-architectural-residences` = `55` chars). Indexable meta descriptions range **136–156 chars**. Zero OG/Twitter misses (`ogMismatches=[]`, `twMissing=[]`, all `og:locale="en_IN"`). |
| **Canonicals & Root URL** | **0 canonical mismatches (`canonMismatches=[]`)**. Root canonical, `og:url`, `sitemap.xml` root `<loc>`, `Organization.url`, `WebSite.url`, and `BreadcrumbList` item #1 all emit `https://nirmanstudio.app`. |
| **Sitemap & `robots.txt`** | `/sitemap.xml` serves `26` indexable URLs (zero `/checkout`). `/robots.txt` allows `/`, disallows `/api/` and `/portal/`, and leaves `/checkout`, `/sign-in`, `/sign-up` crawlable for `noindex` processing. |
| **`noindex` & Headers** | `/checkout`, `/sign-in`, `/sign-up` return `200`, `<meta name="robots" content="noindex, nofollow"/>`, and `X-Robots-Tag: noindex, nofollow`. `/portal` returns `307` -> `/sign-in?redirect=%2Fportal` with `X-Robots-Tag: noindex, nofollow`. |
| **Favicon & Logos** | `/favicon.ico` = `200 OK`, `/icon.svg` = `200 OK`, `/images/nirman-logo.png` = `200 OK`. |
| **JSON-LD Factual Accuracy** | Root emits `@type: "Organization"` + `WebSite` with `areaServed: Country("India")`, `ContactPoint`, raster `256x256` PNG logo, and **`sameAs` omitted completely (`sameAsCount=0`)**; **`kotaOccurrencesInAllRoutes=0`**, **`faqSchemaCount=0`**. `/pricing/*` breadcrumbs have `2` canonical items (`#pricing` absent). `/services/[slug]` emits `Service` (`areaServed: India`) + 3-level `BreadcrumbList`. `/work` emits `CollectionPage` + `BreadcrumbList`. |
| **Internal Links & SSR HTML** | Minimum total internal links across all 26 indexable pages = **`3`** (`0` orphans); `/about` receives `1` `<main>` body link + `28` nav/footer links; secondary builds have `>= 3` body links. `/` renders all **9 FAQ Q&A panels** (`homeFaqPanels=9`) in initial SSR HTML. |

---

## 5. Issue Status Matrix

### A. Verified and Fixed
- **`P2-H1`:** `/pricing/[slug]` 2-level non-fragment `BreadcrumbList` (`src/app/pricing/[slug]/page.tsx`).
- **`P2-H2`:** Unconfirmed `Kota`/`Rajasthan` copy and schema `areaServed` claims completely removed (`kotaOccurrencesInAllRoutes=0`).
- **`P2-H3`:** Root URL `https://nirmanstudio.app` unified across canonical, OG URL, `sitemap.xml`, and JSON-LD.
- **`P2-M1`:** `src/app/favicon.ico` added (`HTTP 200`).
- **`P2-M2`:** Root `@type: "Organization"` + raster PNG logo + removal of unverified `sameAs` fallback handles (`sameAsCount=0`).
- **`P2-M3`:** Descriptive service/pricing/work anchor text + `<main>` body link to `/about` + `>= 3` internal links per case study.
- **`P2-M4`:** `/work/nirman-architectural-residences` `<title>` reduced from `69` to `55` chars.
- **`P2-L2`:** HTTP `X-Robots-Tag: noindex, nofollow` added on `/checkout`, `/sign-in`, `/sign-up`, and `/portal`.

### B. Deferred Issues (Out of Scope / Pending Real Assets)
- **`P2-M5` (Placeholder Testimonials):** `"Development Placeholders · Live Reviews Added Post-Launch"` in `src/components/TestimonialsAndFaqSection.tsx` remains deferred until genuine client reviews are available or owner approves removing/hiding the placeholder section.
- **`P2-L1` (Framer Motion Animations):** Initial `style="opacity: 0"` SSR serialization (`75` elements on `/`) remains intentionally untouched to preserve existing animations outside this SEO phase.

### C. Remaining Owner-Dependent Decisions
1. **Commit & Merge to Production:** Review the current working-tree diff on `seo/phase-0-1`, approve committing + pushing it, and merge `seo/phase-0-1` -> `main` when ready to deploy to `https://nirmanstudio.app`.
2. **Optional Kota / Local SEO Confirmation:** If Nirman Studio later wants to target **Kota, Rajasthan** publicly (and clarify whether there is a Kota physical office or remote Kota service area), confirm exact wording & office details before re-adding any geographic claims.
3. **Official Social Profiles (Optional Future Addition):** All unverified Instagram, Facebook, and LinkedIn URLs (`socials` in `src/config/site.ts`, `Social & Channels` in `src/components/Footer.tsx`, `.env.example`, and `sameAs` in `src/lib/seo.ts`) have been completely removed. Only add official URLs in the future if verified profiles are created.
4. **Search Infrastructure (Vercel / External Accounts):** Configure `NEXT_PUBLIC_GA_MEASUREMENT_ID` (GA4) and verify **Google Search Console** + **Bing Webmaster Tools** for `https://nirmanstudio.app`.

---

## 6. Production Verification Checklist (Run After Merging to `main` & Deploying)

- [ ] Confirm `https://nirmanstudio.app/` returns `HTTP 200` with `<link rel="canonical" href="https://nirmanstudio.app"/>` and `og:locale="en_IN"`.
- [ ] Confirm `https://www.nirmanstudio.app` and `http://nirmanstudio.app` `308` redirect to `https://nirmanstudio.app/`.
- [ ] Confirm `https://nirmanstudio.app/sitemap.xml` serves `26` URLs, root `<loc>https://nirmanstudio.app</loc>`, and excludes `/checkout`, `/sign-in`, `/sign-up`, `/portal`.
- [ ] Confirm `https://nirmanstudio.app/robots.txt` allows `/` (and leaves `/checkout`, `/sign-in`, `/sign-up` crawlable), disallows `/api/` and `/portal/`.
- [ ] Confirm `/checkout`, `/sign-in`, `/sign-up` return `<meta name="robots" content="noindex, nofollow"/>` + `X-Robots-Tag: noindex, nofollow`, and `/portal` returns `307` + `X-Robots-Tag: noindex, nofollow`.
- [ ] Confirm `/favicon.ico`, `/icon.svg`, and `/images/nirman-logo.png` return `HTTP 200`.
- [ ] Validate live JSON-LD via Google Rich Results Test / Schema.org Validator (`Organization`, `WebSite`, `Service`, `BreadcrumbList`, `CollectionPage`; `0` `FAQPage` schemas; `0` unverified `sameAs` or Kota claims).
- [ ] Confirm all 9 FAQ answers are visible in `curl -s https://nirmanstudio.app/` and submit `https://nirmanstudio.app/sitemap.xml` in Google Search Console.
