# Nirman Studio — Phase 0 Comprehensive SEO Audit Report

- **Project:** Nirman Studio (`https://nirmanstudio.app`)
- **Audit Date:** 2026-12-07
- **Audited Branch:** `main` -> created working audit branch `seo/phase-0-1` (preserved untracked `seo.md`; zero application source code modified in Phase 0)
- **Target Geography (per `seo.md`, physical office status unconfirmed):** Kota, Rajasthan, India & relevant Indian markets *(do not claim a physical office address in Kota without owner confirmation)*

---

## 1. Executive Summary

### What Already Works Well
1. **Clean HTTPS & Non-WWW Enforcement:** `http://nirmanstudio.app` and `https://www.nirmanstudio.app` both issue clean `308 Permanent Redirect` responses to `https://nirmanstudio.app/`. Trailing-slash variants (`/services/`) redirect cleanly (`308` -> `/services`).
2. **Valid Dynamic Sitemap & Robots Baseline:** Both `https://nirmanstudio.app/sitemap.xml` and `https://nirmanstudio.app/robots.txt` return `200 OK` without build errors. Custom `404` page returns proper `HTTP 404`.
3. **Rich Service & Portfolio Architecture:** 6 core service pages (`/services/[slug]`), 4 pricing package pages (`/pricing/[slug]`), and 9 portfolio project pages (`/work/[slug]`) are pre-rendered with Next.js App Router (`generateStaticParams()`) and use `next/image` with AVIF/WebP formats.
4. **Zero Broken Internal Navigation Found in Source Audit:** Navbar, footer, service, pricing, and portfolio links match valid existing route slugs.

### Critical Gaps Found (Must Fix Before/During Phase 1)
1. **Canonical URLs Missing Sitewide:** Every route lacks `<link rel="canonical">`.
2. **Transactional & Auth Routes Exposed to Indexing:** `/checkout` is inside `sitemap.xml` (`priority: 0.8`) and outputs `index, follow`, alongside `/sign-in` and `/sign-up`. (`/checkout`, `/sign-in`, and `/sign-up` must stay crawlable in `robots.txt` while carrying `<meta name="robots" content="noindex, nofollow">` so search engines can process the `noindex` directive.)
3. **Open Graph & Twitter Duplication:** All subpages inherit homepage `og:title`, `og:description`, and `og:url` (`https://nirmanstudio.app`), plus `en_US` locale instead of `en_IN`.
4. **Weak Organic Keyword Alignment & Unconfirmed Local Signals:** Homepage `<title>`, H1, and copy omit core search terms (`website development`, `business website development`, `landing page design`, Indian market context). `NEXT_PUBLIC_STUDIO_LOCATION` defaults to `"India · Serving Global Clients"`; Kota presence must only be added as confirmed by the owner without assuming a physical office.
5. **Missing Favicon (`404` on `/favicon.ico`) & Unmounted FAQ Answers:** 8 of 9 FAQ answers are omitted from initial SSR HTML until clicked. (Note: keep FAQ content useful in rendered HTML without `FAQPage` JSON-LD, as Google discontinued FAQ rich results in May 2026.)
6. **Search Infrastructure Unconnected:** GA4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`), Google Search Console, Bing Webmaster Tools, and Google Business Profile are not configured/verified.

---

## 2. Task 0.2 — Live Technical Verification

| Check | Live URL Tested | Observed Result | Status |
| --- | --- | --- | --- |
| Primary Domain | `https://nirmanstudio.app` | `HTTP/2 200`, `226,343` bytes HTML, Vercel `HIT`, HSTS active | Pass |
| `www` Redirect | `https://www.nirmanstudio.app` | `HTTP/2 308` -> `https://nirmanstudio.app/` | Pass |
| `http` Redirect | `http://nirmanstudio.app` | `HTTP/1.0 308` -> `https://nirmanstudio.app/` | Pass |
| Trailing Slash | `https://nirmanstudio.app/services/` | `HTTP/2 308` -> `/services` | Pass |
| `robots.txt` | `https://nirmanstudio.app/robots.txt` | `200 OK`; allows `/`, disallows `/api/`, references sitemap | Keep `/checkout`, `/sign-in`, `/sign-up` crawlable for `noindex`; optionally disallow `/portal/` |
| `sitemap.xml` | `https://nirmanstudio.app/sitemap.xml` | `200 OK`; 27 URLs including `/checkout`; uniform build `lastmod` | Needs `/checkout` removed |
| `favicon.ico` | `https://nirmanstudio.app/favicon.ico` | **`HTTP/2 404`** | **Fail** |
| Not Found Handling | `https://nirmanstudio.app/does-not-exist-test-404` | `HTTP/2 404` | Pass |

---

## 3. Task 0.3 — Complete Route-by-Route Metadata Audit Table

> Note: **Canonical URL** was observed as `MISSING` on all live routes. All 6 service routes, 4 pricing routes, and 9 project routes follow the exact same respective dynamic metadata template verified below.

| URL | Existing `<title>` | Existing Meta Description (Length) | Existing `<h1>` | Canonical URL | Indexability (Live -> Target) | Main Issue | Recommended Improvement |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | `NIRMAN STUDIO — We Build. You Grow. \| Digital Creative Agency` | `Nirman Studio is an independent digital creative agency designing and developing high-converting business websites, landing pages, website redesigns, and social media brand systems.` (181 chars) | `Your Business Deserves a Better Digital Presence.` | Missing | `index, follow` -> `index, follow` | Missing canonical; description >160 chars; H1/title lack service & Indian market intent; 8/9 FAQs unmounted in HTML; placeholder testimonials live | Add canonical `/`; homepage-specific keyword title & 150-char description; sharpen H1/subcopy naturally; SSR-render all FAQ answers (without `FAQPage` JSON-LD); add `WebSite` JSON-LD |
| `/services` | `Services \| NIRMAN STUDIO` | `Explore NIRMAN STUDIO capabilities across business website development, landing pages, website redesigns, and Instagram & Facebook brand systems.` (149 chars) | `Focused digital services built to earn trust and convert.` | Missing | `index, follow` -> `index, follow` | Generic `<title>` ("Services"); missing canonical; duplicated homepage OG/Twitter URL & title | Title e.g. `Website Development & Digital Marketing Services \| Nirman Studio`; unique OG/Twitter tags; canonical `/services`; `BreadcrumbList` |
| `/services/business-website-development` | `Business Website Development \| NIRMAN STUDIO` | `Complete business website solutions engineered with payment gateway, shipping integration, and SEO optimization. Delivered by NIRMAN STUDIO.` (140 chars) | `Business Website Development` | Missing | `index, follow` -> `index, follow` | Missing canonical; duplicated homepage OG tags; no `Service` or `BreadcrumbList` schema; short `service.tagline + brand` description template | Add canonical; unique OG tags; enrich meta description with commercial/India context; add `Service` + `BreadcrumbList` JSON-LD |
| `/services/landing-page-development` | `Landing Page Design & Development \| NIRMAN STUDIO` | `Modern, mobile-responsive digital identity for your shop or showroom with visuals, product showcase, and direct contact. Delivered by NIRMAN STUDIO.` (148 chars) | `Landing Page Design & Development` | Missing | `index, follow` -> `index, follow` | Missing canonical; duplicated homepage OG tags; lacks local shop/Kota/India search framing in title/meta | Add canonical; unique OG tags; target `Landing Page Design Services` cleanly; add `Service` + `BreadcrumbList` schema |
| `/services/website-redesign` | `Website Redesign \| NIRMAN STUDIO` | `${service.tagline} Delivered by NIRMAN STUDIO.` (~118 chars) | `Website Redesign` | Missing | `index, follow` -> `index, follow` | Generic title; missing canonical; duplicated homepage OG tags | Target `Website Redesign Services`; unique OG/canonical; `Service` schema |
| `/services/instagram-management` | `Instagram Management \| NIRMAN STUDIO` | `${service.tagline} Delivered by NIRMAN STUDIO.` (~130 chars) | `Instagram Management` | Missing | `index, follow` -> `index, follow` | Generic title; missing canonical; duplicated homepage OG tags | Target `Instagram Management for Businesses`; unique OG/canonical; `Service` schema |
| `/services/facebook-management` | `Facebook Management \| NIRMAN STUDIO` | `${service.tagline} Delivered by NIRMAN STUDIO.` | `Facebook Management` | Missing | `index, follow` -> `index, follow` | Generic title; missing canonical; duplicated homepage OG tags | Target `Facebook Marketing & Page Management Services`; unique OG/canonical; `Service` schema |
| `/services/social-media-creative-design` | `Social Media Content & Creative Design \| NIRMAN STUDIO` | `${service.tagline} Delivered by NIRMAN STUDIO.` | `Social Media Content & Creative Design` | Missing | `index, follow` -> `index, follow` | Missing canonical; duplicated homepage OG tags | Target `Social Media Content & Creative Design`; unique OG/canonical; `Service` schema |
| `/work` | `Our Work \| NIRMAN STUDIO` | `Explore shipped websites, payment-enabled storefronts, bespoke landing pages, software platforms, and AI apps crafted by NIRMAN STUDIO.` (135 chars) | `Selected past builds & live digital products.` | Missing | `index, follow` -> `index, follow` | Generic title ("Our Work"); missing canonical; duplicated homepage OG tags | Title `Website & Landing Page Portfolio \| Nirman Studio`; unique OG/canonical; `CollectionPage` + `BreadcrumbList` |
| `/work/[slug]` *(all 9 project pages, verified `/work/maa-laxmi-store`, `/work/omegleplus`)* | `${title} — ${badgeLabel} \| NIRMAN STUDIO` | `${project.tagline}` (e.g. 102–104 chars) | `${project.title}` (e.g. `MAA LAXMI`, `OmeglePlus`) | Missing | `index, follow` -> `index, follow` | Missing canonical; `openGraph.images` on subpage duplicates layout fallback OR passes `project.heroImage` without setting `og:title`/`og:url`/`twitter`; short descriptions (~102 chars) | Preserve project `heroImage` in `openGraph.images` while adding unique `og:title`, `og:description`, `og:url`, canonical `/work/[slug]`, and `BreadcrumbList` |
| `/pricing/[slug]` *(all 4 package pages, verified `/pricing/business-website`)* | `${pkg.name} (${pkg.shortAmount}) \| NIRMAN STUDIO` | `${pkg.packTitle} — ${pkg.description} By NIRMAN STUDIO.` (219 chars on Business Website) | `${pkg.name}` | Missing | `index, follow` -> `index, follow` | Description **219 chars** (truncates in SERPs); potential overlap/cannibalization risk vs `/services/*` if targeting generic terms; missing canonical/OG | Trim meta description to ~145–155 chars focused on transparent pricing intent (`Website Packages & Pricing`); canonical `/pricing/[slug]`; unique OG tags |
| `/about` | `About \| NIRMAN STUDIO` | `Learn how NIRMAN STUDIO combines business clarity, editorial design, and reliable engineering to help growing brands succeed online.` (132 chars) | `An independent studio guided by one principle: We Build. You Grow.` | Missing | `index, follow` -> `index, follow` | Generic title ("About"); mentions zero geographic origin (`Kota, Rajasthan, India`); placeholder testimonials section included; missing canonical/OG | Title `About Nirman Studio \| Digital Agency in Kota, India`; add authentic agency & Kota/India positioning copy; canonical & unique OG |
| `/contact` | `Contact \| NIRMAN STUDIO` | `Start a website, redesign, or social media project with NIRMAN STUDIO. Submit an enquiry or chat directly on WhatsApp.` (118 chars) | `Let's plan your next digital milestone.` | Missing | `index, follow` -> `index, follow` | Generic title ("Contact"); missing canonical/OG; displays `"India · Serving Global Clients"` instead of verified Kota/India service focus | Title `Contact Nirman Studio \| Request a Website Quote`; canonical `/contact`; unique OG |
| `/privacy-policy` | `Privacy Policy \| NIRMAN STUDIO` | `How NIRMAN STUDIO collects, uses, and protects enquiry information.` (67 chars) | `Privacy Policy` | Missing | `index, follow` -> `index, follow` | Short meta description (67 chars); missing canonical | Add canonical `/privacy-policy`; refine meta description (120–145 chars) |
| `/terms` | `Terms & Conditions \| NIRMAN STUDIO` | `Project scope, deliverables, and engagement terms for NIRMAN STUDIO.` (68 chars) | `Terms & Conditions` | Missing | `index, follow` -> `index, follow` | Short meta description (68 chars); missing canonical | Add canonical `/terms`; refine meta description (120–145 chars) |
| `/checkout` | `Pay Online via Razorpay \| NIRMAN STUDIO` | `Book your website or social campaign package securely online with Razorpay for NIRMAN STUDIO.` (93 chars) | `Lock in your project slot online.` | Missing | **`index, follow` (BUG)** -> **`noindex, nofollow`** | Transactional payment page is indexed AND included in `sitemap.xml` (`0.8`) | Remove from `sitemap.xml`; set `robots: { index: false, follow: false }`; do **not** block in `robots.txt` so crawlers can read `noindex` |
| `/sign-in` | `Client Sign In \| NIRMAN STUDIO` | `Sign in to the Nirman Studio Client Portal...` (101 chars) | `Sign in to your Nirman Portal.` | Missing | **`index, follow` (BUG)** -> **`noindex, nofollow`** | Authentication route should not be indexed | Set `robots: { index: false, follow: false }`; do **not** block in `robots.txt` so crawlers can read `noindex` |
| `/sign-up` | `Get Started — Create Account \| NIRMAN STUDIO` | `Get started with Nirman Studio...` (93 chars) | `Get started with Nirman Studio.` | Missing | **`index, follow` (BUG)** -> **`noindex, nofollow`** | Registration route should not be indexed | Set `robots: { index: false, follow: false }`; do **not** block in `robots.txt` so crawlers can read `noindex` |
| `/portal` | `Client Portal \| NIRMAN STUDIO` | `View and track your Nirman Studio website briefs...` | Protected (`307` -> `/sign-in`) | N/A | `307 redirect` -> **`noindex, nofollow` + `disallow /portal/`** | Private workspace not excluded in `robots.ts` | Set `robots: { index: false, follow: false }`; disallow `/portal/` in `robots.ts` |

---

## 4. Task 0.4 — Structured Data (JSON-LD) Audit

### Current State (`src/app/layout.tsx:91-104`)
Currently emits a single `<script type="application/ld+json">` on every route:
- `@type: "ProfessionalService"`
- Properties present: `name`, `url`, `description`, `slogan`, `email`, `sameAs`.
- Missing recommended Google Search Central properties: `@id`, `image`, `telephone`, `areaServed` (Kota, Rajasthan, India).

### Eligibility & Recommendations (Strict Honesty — Zero Fabricated Claims)
| Schema Type | Eligible? | Target Route(s) | Audit Decision & Truthfulness Constraint |
| --- | --- | --- | --- |
| `Organization` / `ProfessionalService` | **Yes** | Global (`layout.tsx` via `@graph`) | Upgrade with `@id`, `image` (`/images/work-website-showcase.jpg`), `telephone` (`+91 94611 68417`), verified `email`, `sameAs` (after owner confirms social handles), and **owner-confirmed** `areaServed` (e.g., `India` or `Kota, Rajasthan, India` only if confirmed). **Never assume a physical office in Kota** or invent `address`, `aggregateRating`, `employee` count, or `priceRange`. |
| `LocalBusiness` | **Not Eligible Unless Physical Address Exists** | Global / Contact | Google Search Central requires a verified physical `streetAddress` for `LocalBusiness` rich-result eligibility. **Do not assume Nirman Studio has a physical office in Kota.** Use `Organization` / `ProfessionalService` truthfully unless the owner confirms a real office address. |
| `WebSite` | **Yes** | Homepage (`/`) | Add `WebSite` schema linking `@id` (`https://nirmanstudio.app/#website`) to `Organization` (`#organization`) without adding fake `SearchAction` (no internal site search exists). |
| `Service` | **Yes** | `/services/[slug]` (all 6 routes) | Emit `Service` JSON-LD describing exact service `name`, `description`, `provider` (`#organization`), owner-confirmed `areaServed`, and `url`. |
| `BreadcrumbList` | **Yes** | All indexable subpages (`/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/pricing/[slug]`, `/about`, `/contact`) | Dynamically generate 2- to 3-level `BreadcrumbList` matching visible navigation hierarchy. |
| `FAQPage` | **Not Recommended (Removed)** | None | **Discontinued by Google in May 2026.** Remove `FAQPage` JSON-LD from implementation plan; keep the FAQ section helpful, honest, and accessible in rendered SSR HTML. |
| `Article` | **Not Yet** | Future `/insights` | `src/data/insights.ts` is currently empty (`[]`). Defer until real articles exist. |
| `VideoObject` | **No** | None | No hosted video content (`<video>` / embeds) currently exists on the website. |

---

## 5. Task 0.5 — Performance Summary

See [`docs/seo/PERFORMANCE-BASELINE.md`](./PERFORMANCE-BASELINE.md) for the complete diagnostics breakdown. Key takeaways:
- Mobile Lighthouse baseline from `seo.md`: **Performance 83 / Accessibility 96 / Best Practices 100 / SEO 100**.
- Primary root causes verified in source:
  1. Continuous `requestAnimationFrame` canvas + forced layout reads (`clientWidth`/`clientHeight`) in `ElectricHeroWaves.tsx`.
  2. App-wide synchronous `framer-motion` `<MotionConfig>` instead of `<LazyMotion features={domAnimation}>`, plus 15 `"use client"` marketing components hydrating on `/`.
  3. 27 `<Image>` instances on homepage backed by unoptimized 1–2 MB PNG screenshots (`maa-laxmi-store.png`, `lakkadhaara-furniture.png`, `kanak-fine-jewels.png`, `vastraa-couture.png`).
  4. `Navbar.tsx` invoking client session check on every public page load.

---

## 6. Task 0.6 — Search Infrastructure Audit & Owner Setup Guide

| Service | Configured? | Verified Evidence | Owner Action Needed |
| --- | --- | --- | --- |
| **Google Search Console (GSC)** | **Unverified / Not Connected** | No `google-site-verification` meta tag in `layout.tsx`; no `google*.html` file in `public/`; live HTML `<head>` checked. | Verify domain property (`nirmanstudio.app`) via DNS TXT record (recommended) or provide verification meta token for Phase 1 `metadata.verification.google`, then submit `https://nirmanstudio.app/sitemap.xml`. |
| **Google Analytics 4 (GA4)** | **Not Configured** | `NEXT_PUBLIC_GA_MEASUREMENT_ID` is absent from `.env.local` and Vercel env vars; `layout.tsx:137` evaluates `gaId` as `undefined`; zero `gtag.js` script in live HTML. | Create GA4 property for `https://nirmanstudio.app`, copy `G-XXXXXXXXXX` Measurement ID, and add `NEXT_PUBLIC_GA_MEASUREMENT_ID` to Vercel (`Production`) + redeploy. (`trackEvent()` hooks are already wired in `src/lib/analytics.ts`!) |
| **Bing Webmaster Tools** | **Not Connected** | No `msvalidate.01` meta tag or `BingSiteAuth.xml` found. | Import verified GSC property into Bing Webmaster Tools (1-click sync once GSC is verified) and submit `sitemap.xml`. |
| **Google Business Profile (GBP)** | **Unavailable / Unverified** | No GBP link, Map embed, verified street address, or `hasMap` URL exists in repo/site. | Claim/verify Nirman Studio GBP listing for **Kota, Rajasthan** (service-area business if home/studio-based without walk-in storefront), link `https://nirmanstudio.app` and `+91 94611 68417`, and share verified GBP URL & service area details for Phase 1/2 Local SEO. |

---

## 7. Fact vs. Estimate vs. Unavailable Ledger

- **Verified Facts:** Live HTTP responses (`200`, `308`, `307`, `404`), missing canonicals, `sitemap.xml` inclusion of `/checkout`, duplicated OG tags, 8/9 unmounted FAQ answers, missing favicon `404`, placeholder testimonials in live HTML, unset `NEXT_PUBLIC_GA_MEASUREMENT_ID` & `NEXT_PUBLIC_STUDIO_LOCATION`, raw image file sizes, and client component inventory were all directly observed via file reads and live curl/node inspection.
- **Estimates:** Performance improvement magnitudes (e.g., JS bundle / long-task savings from switching to `LazyMotion` and optimizing `ElectricHeroWaves.tsx`) are engineering estimates until measured post-change.
- **Unavailable Information:** Real-world CrUX LCP/INP/CLS scores, keyword search volumes/KD, GSC impression history, verified Kota street address (if applicable), and confirmation of whether `@nirmanstudio` social URLs in `site.ts` are active handles.

---

## 8. Phase 0 Completion Checklist & Pre-Phase-1 Approval Gate

- [x] **Task 0.1:** Repository discovery & full URL inventory (`docs/seo/URL-INVENTORY.md`)
- [x] **Task 0.2:** Live technical SEO audit (`docs/seo/TECHNICAL-ISSUES.md`)
- [x] **Task 0.3:** Complete metadata audit table across every route (Section 3 above)
- [x] **Task 0.4:** Structured data audit & schema eligibility (Section 4 above)
- [x] **Task 0.5:** Performance baseline & diagnostics root-cause mapping (`docs/seo/PERFORMANCE-BASELINE.md`)
- [x] **Task 0.6:** Search infrastructure audit & owner setup checklist (Section 6 above)
- [x] Zero application source files modified (`src/`, `public/`, `next.config.ts` untouched)

### Questions for Owner Confirmation Before Phase 1 Implementation
1. **Local Address & Handles:** Should Nirman Studio list **Kota, Rajasthan, India** as a service-area studio (no street address shown publicly), or do you have a verified physical office address for `LocalBusiness` JSON-LD and the site footer? Also please confirm if the social URLs (`instagram.com/nirmanstudio`, `facebook.com/nirmanstudio`, `linkedin.com/company/nirmanstudio`) are live or need updating.
2. **Placeholder Testimonials:** For SEO/trust hygiene on `/` and `/about`, do you want to keep the `"Development Placeholders"` cards hidden from public/Googlebot until real client quotes are ready, or leave them visible?
3. **Approval to Proceed:** Reply **"Proceed to Phase 1"** (along with answers above, plus GSC verification token / GA4 ID if ready) to begin keyword research, keyword-to-page mapping, and Phase 1 on-page SEO implementation on branch `seo/phase-0-1`.
