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
- **Stage 3 (`558829390099736d922ea1bd59a99cd248c99971`) & Stage 4 (Final Social Links & Footer Cleanup):**
  - Removed unconfirmed `Kota` and `Rajasthan` claims from `src/lib/seo.ts` (`Organization` + `Service` `areaServed` -> `India`), `src/config/site.ts` (`"India · Serving Global Clients"`), `src/components/HeroSection.tsx`, `src/app/about/page.tsx`, and `src/app/services/[slug]/page.tsx`.
  - Omitted `sameAs` completely from `Organization` JSON-LD in `src/lib/seo.ts`, removed `socials` configuration from `src/config/site.ts`, removed placeholder social env vars from `.env.example`, and removed the `Social & Channels` section from `src/components/Footer.tsx` (`lg:grid-cols-3`).
  - Updated `docs/seo/PHASE-2-VERIFICATION.md` with full chronological history, status matrix, and production checklist.
- **Final Post-Edit Validation Results:**
  - `npm run lint`: `0` errors
  - `npm run typecheck`: `0` errors
  - `npm run build`: exited `0` (`38/38` static/app routes)
  - Live `next start` inspection confirmed `<footer>` contains `0` Instagram/Facebook/LinkedIn links and zero `Social & Channels` heading, and `Organization` JSON-LD contains zero `sameAs` or `Kota` claims.

## Phase 3 — Batch 1 Performance & Mobile Fixes (Branch `seo/phase-3-batch-1` — P1, P2, P3 Only)
- **Strict Scope Guardrails Maintained:** Did **not** implement `P4`, `P5` (`HeroSection` `initial={{ opacity: 0 }}` preserved), `P6`, `P7`, `P8`, or `P9`; preserved existing design, colors, animations, SEO metadata, schemas, and sitemap.
- **Implemented Changes (`11` source files):**
  - **`P1` (`/contact` Static Prerendering & Package Prefill Fix):**
    - `src/app/contact/page.tsx`: Converted `ContactPage` to a synchronous static Server Component (`○ /contact`) rendering `<Suspense fallback={<EnquiryForm />}><EnquiryFormWithSearchParams /></Suspense>`.
    - `src/components/EnquiryForm.tsx`: Added `EnquiryFormWithSearchParams` reading `?service=`, `?package=`, and `?ref=` via `useSearchParams()` (with `key={`${service ?? ""}|${pkg ?? ""}|${ref ?? ""}`}`) so client hydration preserves service selection, package brief prefill, and Reference ID tracking lookup; added `resolveInitialService` with `PACKAGE_SERVICE_FALLBACK` so valid `?service=` selections are preserved and package URLs (`Starter Website`, `Business Website`, `Custom Build`, `3-Month Growth Offer`) prefill `Required Service` as well as `projectDescription`.
    - `src/app/pricing/[slug]/page.tsx`: Replaced `/contact?service=${pkg.name}` on all 4 package quote CTAs with `/contact?package=${encodeURIComponent(pkg.name)}&service=${encodeURIComponent(mappedService)}` via `PACKAGE_CONTACT_SERVICE_MAP`.
  - **`P2` (`ElectricHeroWaves` Offscreen Pause & `ResizeObserver` `contentRect`):**
    - `src/components/ElectricHeroWaves.tsx`: Removed synchronous `.clientWidth` / `.clientHeight` reads; observed both the wave container (`containerRef`) and `[aria-label="Hero"]` via `ResizeObserver` (`entry.contentRect`) for exact canvas dimensions and wave vertical scaling; added `IntersectionObserver` + `visibilitychange` pausing/resuming `requestAnimationFrame` cleanly while preserving `elapsedSec` animation phase on scroll away/return.
  - **`P3` (Mobile Form Sizing & Interactive Touch Targets):**
    - `src/components/EnquiryForm.tsx`, `src/components/RazorpayCheckoutCard.tsx`, `src/components/AuthFormCard.tsx`, `src/components/PortalWorkspace.tsx`: Updated all `<input>`, `<select>`, and `<textarea>` controls to `>= 16px` on `< 640px` viewports (`text-base sm:text-sm`, `text-base sm:text-xs`, `text-base sm:text-[11px]`) while preserving desktop sizing (`sm:`+).
    - `src/components/Navbar.tsx`: Expanded mobile header WhatsApp `<a>` and Menu `<button>` hit boxes to `h-11 w-11` (`44x44 px`) wrapping preserved `h-9 w-9` (`36x36 px`) circular icon containers inside a `-my-1 gap-0` wrapper so header height and visual spacing stay unchanged.
    - `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/PortfolioSection.tsx`: Added mobile-first vertical touch height (`min-h-[44px] py-1.5`/`py-2 sm:min-h-0` and `text-xs`) strictly to interactive cross-links and portfolio card footer CTAs (decorative micro-labels untouched).
- **Post-Edit Verification Evidence:**
  - `npm run lint`: passed (`0` errors).
  - `npm run typecheck`: passed (`0` errors).
  - `npm run build`: passed (`38/38` static/SSG pages generated; `/contact` remains `○` Static prerendered content).
  - Local `next start` HTTP verification (`http://127.0.0.1:3199`):
    - `/contact` returned HTTP `200`, `cache-control: s-maxage=31536000`, `<section id="enquiry">` static fallback, and `text-base sm:text-sm` markup; earlier `next start` checks also confirmed HTTP `200` on `/`, `/contact?service=...`, `/contact?package=...`, `/contact?ref=...`, `/services/business-website-development`, `/work/maa-laxmi-store`, `/checkout`, and `/sign-in`, with `Navbar` rendering `h-11 w-11` hit areas wrapping `h-9 w-9` circles.
    - Verified all 4 `/pricing/[slug]` routes (`starter-website`, `business-website`, `custom-digital-experience`, `growth-3-month-extension`) returned HTTP `200`, generated `/contact?package=...&service=...` CTAs with valid package names and `service` values verified present in the rendered `/contact` `<option>` list (`Landing Page Design & Development`, `Business Website Development`, `Business Website Development`, `Multiple Services (Web + Social)`).
  - Code-level audit verified every `<input>`, `<select>`, and `<textarea>` in `src/` carries `text-base sm:*`.
- **Remaining Visual / Browser Testing Limitations:**
  - Live headless Chrome / Playwright browser rendering could not be executed in this WSL Linux environment (missing `libnspr4.so` for Playwright Chromium and no local Chrome DevTools debugging session), so client-side hydrated form values after `?service=` / `?package=` / `?ref=` navigation, visual canvas wave pause/resume across scroll, iOS auto-zoom in a live browser, and `/contact` email card rendering at `640px`, `768px`, and `1023px` were **not visually verified** here and still require live Chrome DevTools QA.

## Google Tag Manager Integration (`GTM-P663Q59G`) (Branch `feat/gtm-integration`)
- **Code Implementation Status:** **Complete & Verified on `feat/gtm-integration`**
  - `package.json` & `package-lock.json`: Installed `@next/third-parties@16.4.6` matching Next.js `16.4.6`.
  - `.env.example`: Documented `NEXT_PUBLIC_GTM_ID=GTM-P663Q59G` under Analytics & Tag Manager (configured `.env.local` and Vercel Production/Preview `Config` variables without committing secrets).
  - `src/app/layout.tsx`: Imported `{ GoogleTagManager } from "@next/third-parties/google"` and rendered `<GoogleTagManager gtmId={gtmId} />` conditionally when `process.env.NODE_ENV === "production" && Boolean(gtmId)`. Preserved all existing metadata, schemas, UI, and animations without pasting raw `<script>` tags into `<head>` or introducing duplicate tags.
- **Verification Evidence (`npm run lint`, `npm run typecheck`, `npm run build` + `NODE_ENV=production NEXT_PUBLIC_GTM_ID=GTM-P663Q59G npm run start`):**
  - `npm run lint`: passed (`0` errors).
  - `npm run typecheck`: passed (`0` errors).
  - `npm run build`: passed (`38/38` static/SSG routes built).
  - Rendered production HTML inspection (`/`, `/services`, `/contact` at HTTP `200`): confirmed `<link rel="preload" href="https://www.googletagmanager.com/gtm.js?id=GTM-P663Q59G" as="script"/>` and Flight payload `{"gtmId":"GTM-P663Q59G"}` hydrating `<GoogleTagManager />` post-hydration, zero duplicate GTM script tags, and zero duplicate `gtag/js` tags (`NEXT_PUBLIC_GA_MEASUREMENT_ID` unset).
- **Pending Manual Owner Actions (Required After Deploy):**
  1. Open/merge the `feat/gtm-integration` PR into `main` on GitHub so Git stays aligned with Production.
  2. Link your **GA4 Measurement ID** inside Google Tag Manager (`tagmanager.google.com`).
  3. **Publish** the GTM container (`GTM-P663Q59G`).
  4. **Test** live `https://nirmanstudio.app` in Tag Assistant & **GA4 Realtime**.
  5. **Link Google Search Console to GA4** in Search Console / GA4 admin settings.

## Phase 3 — Investigations (`P4`, `P6`, `P7`, `P8`) & Batch 2 (`P6`, `P7`) (Branch `perf/phase-3-batch-2`)
- **Strict Scope Guardrails Maintained:** Preserved `P5` (`HeroSection.tsx` `initial={{ opacity: 0 }}` untouched pending separate owner approval) and kept `P9` (`PortfolioSection.tsx` `layout` prop) deferred; preserved all existing visual design, animations, SEO metadata, schemas, and GTM config.
- **Investigation Findings (`P4`, `P6`, `P7`, `P8`):**
  - **`P4` (Image Delivery & Cache Headers):** Audited all 9 showcase assets in `public/images/projects/` against live `https://nirmanstudio.app/_next/image?w=640&q=75`. All 9 currently return `HTTP 200`, `content-type: image/avif`, `x-vercel-cache: HIT` (`age: ~616780`–`616808` s / ~7.1 days), and transferred payload sizes between `8,775 B` and `20,401 B` (the 4 larger PNGs compress down to `10.6–13.5 KB` AVIFs). Kept `next.config.ts` and image files unmodified.
  - **`P6` (`LazyMotion` Compatibility):** Verified `framer-motion` `14.14.0` exports `LazyMotion`, `domAnimation`, `domMax`, and `m`. Code-wide audit showed `PortfolioSection.tsx` is the only component using the `layout` prop (requiring `domMax`), while all other animated sections work cleanly under `domAnimation`. Migrated `MotionProvider.tsx` to `<LazyMotion features={domAnimation}>` (without `strict` so deferred `PortfolioSection` `layout` continues functioning cleanly).
  - **`P7` (Server/Client Component Split):** Verified 6 homepage sections contained no React state/refs/DOM APIs—only scroll-reveal motion wrappers and analytics click links (`TrustSection`, `ServicesBentoSection`, `AgencyAndWhySection`, `ProcessAndIndustriesSection`, `PricingSection`, `FinalCtaSection`).
  - **`P8` (`Navbar` Session Lookup):** Audited `authClient.useSession()` (`src/components/Navbar.tsx:22`) and Better Auth configuration. Kept `authClient.useSession()` unchanged because reading session cookies in `RootLayout` SSR would convert every static/SSG marketing route into dynamic SSR, Better Auth session tokens are `HttpOnly`, and introducing an unreliable non-`HttpOnly` cookie hint is explicitly ruled out.
- **Batch 2 Changes Implemented (`P6` & `P7` — `15` source files):**
  - **Created** `src/components/TrackedLinks.tsx` (`"use client"` leaf `TrackedLink` & `TrackedExternalLink` wrappers).
  - **Modified** `src/components/MotionProvider.tsx` (`<LazyMotion features={domAnimation}>`) and `src/components/ScrollMotion.tsx` (`m.div` / `m.article` + reusable `RevealMotionCard`).
  - **Modified** `HeroSection.tsx`, `StudioPreviewSection.tsx`, `Navbar.tsx`, `EnquiryStatusTracker.tsx`, `PortalWorkspace.tsx`, `TestimonialsAndFaqSection.tsx`: switched `motion.*` primitives to lightweight `m.*` primitives (preserving exact `initial`/`whileInView`/`whileHover`/scroll transitions).
  - **Modified** `TrustSection.tsx`, `ServicesBentoSection.tsx`, `AgencyAndWhySection.tsx`, `ProcessAndIndustriesSection.tsx`, `PricingSection.tsx`, `FinalCtaSection.tsx`: removed `"use client"` and converted all 6 sections to Server Components delegating motion reveals to `ScrollMotion.tsx` and analytics links to `TrackedLinks.tsx`.
- **Post-Edit Verification Evidence:**
  - `npm run lint`: passed (`0` errors).
  - `npm run typecheck`: passed (`0` errors).
  - `npm run build`: passed (`38/38` static/SSG routes built cleanly).
  - **Static JS/CSS Chunk Directory Comparison (`.next/static/chunks/`):** Decreased from **`1,217,569 B` (`23` files)** before Batch 2 to **`1,098,751 B` (`21` files)** after Batch 2 (`-118,818 B` total directory reduction).
  - Local `next start` HTTP checks (`/` `200`, `/services` `200`, `/pricing/starter-website` `200`, `/work` `200`, `/contact` `200`) confirmed full SSR output and `GTM-P663Q59G` intact (`gtmCount: 2`).
- **Remaining Phase 3 Items Requiring Owner Decision:**
  - **`P9` (`PortfolioSection` `layout` prop):** Deferred unless browser profiling demonstrates measurable reflow cost.
  - **`P10` (Live Browser / Lighthouse Verification):** Visual Chrome DevTools & Lighthouse verification still requires running against the live production deployment in Chrome.

## Cold-Cache First-Load Optimization & `P5` Hero Immediate Visibility (`perf/phase-3-batch-2`)
- **Problem Diagnosed (`2026-12-10`):** Opening `https://nirmanstudio.app/` in a brand-new Chrome account (empty browser cache) required downloading cold JS/CSS (`~1.02 MB` pre-Batch-2 build on production), and `HeroSection.tsx` rendered above-the-fold text & `<h1>` at `initial={{ opacity: 0 }}` until JS chunks finished downloading and hydrating. Additionally, `MotionProvider` (`domAnimation`) + `PortfolioSection` (`motion.article`) loaded duplicate Framer Motion feature bundles.
- **Implemented Changes (`5` files):**
  - `src/components/HeroSection.tsx` (`P5`): Removed `initial={{ opacity: 0, ... }}` delay on the top metadata strip, `NIRMAN STUDIO` mark, and `<h1>` + CTA block so hero content paints immediately at `opacity: 1` from SSR HTML/CSS on cold loads while keeping `logoY`, `copyY`, `heroOpacity` scroll parallax, ambient hero waves, and electric hover animations intact.
  - `src/components/MotionProvider.tsx` & `src/components/PortfolioSection.tsx`: Unified app-wide motion onto `<LazyMotion features={domMax}>` and switched `PortfolioSection` from `motion.article` to `m.article`, eliminating the duplicate Framer Motion runtime chunk while preserving portfolio `layout` filter animations.
  - `src/components/ElectricHeroWaves.tsx`: Rendered static frame `0` immediately upon sizing and scheduled the continuous `rAF` wave loop cleanly via `requestIdleCallback` (with `80ms` fallback / `180ms` timeout) so initial cold hydration is not blocked by continuous canvas painting.
  - `next.config.ts`: Added `images.minimumCacheTTL: 2678400` and `experimental.optimizePackageImports: ["lucide-react", "framer-motion"]`.
- **Verification Evidence:**
  - `npm run lint`: passed (`0` errors).
  - `npm run typecheck`: passed (`0` errors).
  - `npm run build`: passed (`38/38` routes built).
  - `.next/static/chunks/` total size dropped further to **`1,076,801 B` (`20` files)** (`-140,768 B` vs pre-Batch-2 baseline `1,217,569 B`).
  - Local `next start` HTML inspection confirmed `heroHasOpacity0: false` (above-the-fold Hero copy visible at `opacity: 1` immediately in SSR HTML) and `GTM-P663Q59G` intact (`gtmCount: 2`).
