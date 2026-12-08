# Nirman Studio — Phase 3 Performance & Core Web Vitals Audit

- **Audit Date:** 2026-12-08
- **Target Domain:** `https://nirmanstudio.app` (verified alongside local `next build` on branch `seo/phase-0-1`)
- **Audit Scope:** Documentation & audit inspection only — zero application source code, CSS, dependencies, SEO metadata, schemas, URLs, sitemap, or animations were modified.

---

## 1. Measurement Evidence Classification & Testing Limitations

To avoid mixing incompatible measurements or fabricating unavailable numbers, every data point in this report is grouped by source:

### A. Historical Mobile Lighthouse Data (from prior `seo.md` run — Historical Baseline)
The metrics below come from the **historical baseline** recorded prior to this audit in `seo.md`, not from a fresh browser run in this session:
- **Historical Mobile Scores:** Performance `83`, Accessibility `96`, Best Practices `100`, SEO `100`
- **Historical Diagnostics:** Main-thread work `6.2s`, Unused JavaScript `~57 KiB`, `20` long tasks, Forced reflow, Network dependency tree, Render-blocking requests.

### B. Direct Measurements Collected During This Audit
- **Live HTTPS Requests Across 7 Representative Routes (`https://nirmanstudio.app`, `2026-12-08`):** Observed HTTP status codes, `x-vercel-cache`, `cache-control`, raw HTML byte sizes, `<script>` / `<link rel="stylesheet">` / `<img>` counts, `loading` / `fetchpriority` attributes, and single-request timings.
- **Live Optimized Image Request Check (`/_next/image`):** Inspected transferred byte size and HTTP headers for a sample optimized project image request.
- **Local Production Build Inspection (`next build`):** Inspected `.next/static/chunks/` raw file counts and sizes (`23` files totaling `1.3 MB`) and `public/images/` source weights (`8.6 MB` total).

### C. Source-Code Inspection Findings
- Component-level analysis of rendering modes (`"use client"` vs Server Components), `framer-motion` imports and hooks, `HeroSection` initial animation props, `ElectricHeroWaves` `<canvas>` animation and layout reads, `TaperedProjectTrack` marquee structure, `Navbar` session hook, `ContactPage` server props, and `next.config.ts` image configuration.

### D. Unavailable Measurements & Testing Limitations
- **Fresh Per-Route Lighthouse Scores (Mobile & Desktop `Performance`, `LCP`, `FCP`, `Speed Index`, `TBT`, `CLS`) and Browser Performance Traces:** **Unavailable in this session.** Reasons:
  1. Google PageSpeed Insights public API returned `HTTP 429` (`rateLimitExceeded` on unauthenticated quota).
  2. `lighthouse` CLI is not pre-installed (`seo.md` prohibits installing dependencies).
  3. Local Playwright Linux Chromium failed to launch due to missing `libnspr4.so`.
  4. `mcp_chrome_devtools` lacked a running local Chrome remote-debugging instance (`DevToolsActivePort` missing).
  5. Cross-WSL PowerShell-to-Windows Chrome CDP bridge timed out and was cleanly cancelled.
- **Real-User Field CrUX Data (`INP`, Field `LCP`, Field `CLS`):** **Unavailable** (no Search Console / GA4 / CrUX origin dataset available here).

---

## 2. Direct Live Route & Asset Measurements (7 Representative Routes)

Measured via direct single-request HTTPS fetches against `https://nirmanstudio.app` (`2026-12-08`):

| Route | HTTP | Edge Cache (`x-vercel-cache`) | Cache-Control | HTML Payload | Scripts | CSS | Images (`<img>` / Lazy / Priority) | Observed Single-Request Fetch (`TTFB` / Total) |
| --- | --- | --- | --- | ---: | ---: | ---: | --- | ---: |
| `/` | `200` | `HIT` | `public, max-age=0, must-revalidate` | `229,479 B` (~224 KB) | `13` | `1` (`90 KB` chunk) | `27` (`27` lazy, `0` priority) | `4146 ms` / `4219 ms` *(single cold socket observation)* |
| `/services` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | `108,127 B` (~106 KB) | `11` | `1` | `0` | `885 ms` / `888 ms` |
| `/services/business-website-development` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | `83,110 B` (~81 KB) | `11` | `1` | `0` | `525 ms` / `538 ms` |
| `/services/landing-page-development` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | `90,409 B` (~88 KB) | `11` | `1` | `0` | `501 ms` / `502 ms` |
| `/pricing/starter-website` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | `97,475 B` (~95 KB) | `11` | `1` | `0` | `514 ms` / `523 ms` |
| `/work` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | `146,932 B` (~143 KB) | `11` | `1` | `27` (`27` lazy, `0` priority) | `476 ms` / `480 ms` |
| `/contact` | `200` | **`MISS`** | **`private, no-cache, no-store, max-age=0, must-revalidate`** | `56,400 B` (~55 KB) | `11` | `1` | `0` | `1105 ms` / `1316 ms` *(single uncached observation)* |

### Additional Direct Build & Asset Measurements
- **Static Chunks (`.next/static/chunks/`):** `1.3 MB` total raw across `23` files; largest raw files are `223 KB` (`3lbm-r_1xmrrq.js`), `166 KB` (`2mq68-a1lxd5v.js`), `156 KB` (`2xtsc_4pewtbs.js`), `110 KB` (`0cz1d0mv5g_q7.js`), and `90 KB` (`22x9hd7-a-y29.css`). Live static JS chunks returned `cache-control: public,max-age=31536000,immutable` (`6,559` B sampled).
- **Source Images vs. Transferred `/_next/image` Delivery:**
  - `public/images/` contains `8.6 MB` of raw source files, including 4 large PNG screenshots in `public/images/projects/`: `maa-laxmi-store.png` (`2.0 MB`), `lakkadhaara-furniture.png` (`1.5 MB`), `kanak-fine-jewels.png` (`1.1 MB`), and `vastraa-couture.png` (`865 KB`).
  - However, **raw source size is not what visitors transfer**: a live optimized request to `/_next/image?url=%2Fimages%2Fprojects%2Fmaa-laxmi-store.png&w=640&q=75` returned `HTTP/2 200`, `content-type: image/avif`, **`content-length: 13487` (~13.2 KB)**, `x-vercel-cache: MISS`, and `cache-control: public, max-age=0, must-revalidate`.
  - Complete transferred byte totals across all project thumbnails under real viewport scroll remain unverified without browser network profiling.

---

## 3. Core Web Vitals Investigation (Measured Evidence vs. Source-Code Hypotheses)

### 3.1 Largest Contentful Paint (LCP)
- **What Is Directly Known:** Above the fold on `/`, `HeroSection.tsx` contains `0` `<img>` tags; the largest visual elements are the condensed `NIRMAN STUDIO` display text (`font-display`, `Anton`) and the primary `<h1>` headline (`DM Sans`), served alongside a single `90 KB` stylesheet and three `next/font/google` families (`DM_Sans`, `Anton`, `JetBrains_Mono` with `display: "swap"`).
- **Source-Code Hypothesis (`HeroSection.tsx:36-38, 53-55, 69-71`):** All three above-the-fold motion blocks initialize with `initial={{ opacity: 0, y: 12|20|22 }}` and staggered animation delays (`0s`, `0.05s`, `0.1s`) powered by client-side `framer-motion`. Under the standard browser LCP specification, elements painted at `opacity: 0` cannot record LCP until client JS hydrates and begins transitioning opacity above zero. **This `opacity: 0` -> delayed LCP link is currently a code-inspection hypothesis** until confirmed by a live browser trace (e.g., Chrome DevTools Performance trace or Lighthouse LCP breakdown).

### 3.2 Main-Thread Blocking, Long Tasks & INP Indicators
- **Historical Context:** Prior `seo.md` Lighthouse data reported `6.2s` main-thread work, `~57 KiB` unused JavaScript, `20` long tasks, and forced reflow. Live field `INP` is **unavailable**.
- **Source-Code Contributors Identified:**
  1. **Unpaused Offscreen `<canvas>` `requestAnimationFrame` Loop (`src/components/ElectricHeroWaves.tsx:254-308`):** Renders `18` sine/cosine strands x `68` segments across `2` ribbons with `shadowBlur` (`dpr` up to `2`) continuously on every animation frame, without pausing when scrolled out of the hero viewport.
  2. **Synchronous Layout Reads (`src/components/ElectricHeroWaves.tsx:237-281`):** Calls `.clientWidth` and `.clientHeight` (plus `.querySelector('[aria-label="Hero"]').clientHeight`) inside `useEffect` and `ResizeObserver`, creating forced synchronous layout risks around React renders.
  3. **Full Synchronous `framer-motion` Configuration (`src/components/MotionProvider.tsx`):** Installed `framer-motion` version in `package.json` is `^14.14.0`, and `MotionProvider` wraps the entire app in `<MotionConfig reducedMotion="user">` while `14` components import `motion`, `useScroll`, `useSpring`, `useTransform`, or `AnimatePresence`. Whether migrating to `LazyMotion` saves bundle weight safely given existing feature usage (`layout` in `PortfolioSection.tsx:123`, `AnimatePresence` in `Navbar.tsx` & `StudioPreviewSection.tsx`) requires **focused investigation**, not assumed savings.
  4. **Client Component Footprint:** `20` components in `src/components/` carry `"use client"`, including `11` homepage section components imported in [src/app/page.tsx](file:///home/mudit/nirman/src/app/page.tsx) (note: `Footer.tsx` is already a Server Component).

### 3.3 Cumulative Layout Shift (CLS)
- **Source-Code Observations:** All showcase images use explicit `aspect-[16/10]` or `aspect-[16/9]` containers with `next/image` `fill`; `layout.tsx` configures `display: "swap"` for all fonts. In `Navbar.tsx`, `authClient.useSession()` updates CTA labels on signed-in browsers after mount, which could alter desktop header button width if authenticated. Actual mobile/desktop `CLS` scores remain **unavailable** without a browser trace.

---

## 4. Technical Performance Audit Findings (Classified & Evidence-Separated)

> Findings below intentionally avoid unverified numeric promises (such as exact millisecond LCP/TTFB drops or KB bundle savings) until verified in browser/build profiling.

### Critical Issues
*None confirmed.* Core HTTPS redirects (`308`), Brotli/gzip compression, immutable hashing on `.next/static/chunks/*` (`max-age=31536000,immutable`), and `next/image` AVIF/WebP formatting are active.

---

### High Severity Issues

#### `PERF-H1`: Dynamic SSR Opt-Out on `/contact` (Measured Finding + Source Inspection)
- **Affected Route/Component:** `/contact` (`src/app/contact/page.tsx:14-19`, `src/components/EnquiryForm.tsx`)
- **Measured Evidence vs. Source Cause:**
  - *Measured:* Single HTTPS observation returned `x-vercel-cache: MISS`, `cache-control: private, no-cache, no-store, max-age=0, must-revalidate`, and `1105 ms` TTFB (`1316 ms` total). Note: a single request timing is only an observed data point—cold serverless execution or network variance can also influence TTFB—so it is **not** conclusive proof that dynamic SSR accounts for the entire `1105 ms`.
  - *Source Inspection:* Waiting on `searchParams` (`service`, `package`, `ref`) inside the Server Component forces per-request dynamic rendering instead of static edge prerendering (`PRERENDER`) seen on `/services` and `/work`.
- **Recommended Fix:** Move `?service=`, `?package=`, and `?ref=` query prefilling into a client child/wrapper using `useSearchParams()` inside a `<Suspense>` boundary, allowing `ContactPage` to prerender statically while **preserving and testing query-prefill behavior**.
- **Expected Benefit:** Enables static edge caching (`PRERENDER`/`HIT`) on `/contact` instead of per-request serverless SSR.
- **Implementation Risk:** Low (requires regression testing of `?service=`, `?package=`, and `?ref=` links).
- **Animation / Visual Design Impact:** **None**.

#### `PERF-H2`: Hero Above-the-Fold Text Initialized at `opacity: 0` (Source Inspection Hypothesis)
- **Affected Route/Component:** `/` (`src/components/HeroSection.tsx:36-71`)
- **Evidence / Measurement:** Code inspection shows hero copy blocks initialize with `initial={{ opacity: 0, y: ... }}`. Because fresh Chrome trace / Lighthouse `LCP` data was unavailable, the impact on real LCP timing remains a **hypothesis** awaiting trace verification.
- **Root Cause:** If the primary `<h1>` and `NIRMAN STUDIO` mark remain at `opacity: 0` until `framer-motion` hydrates on the client, browser LCP timing may wait behind JavaScript download, parse, and hydration.
- **Recommended Fix (`Requires Separate Owner Approval`):** Consider rendering primary hero copy visible in initial SSR HTML (`opacity: 1` initial state) while keeping scroll-linked parallax (`logoY`, `copyY`, `heroOpacity`) and hover glow effects intact. **Do not implement without separate explicit owner approval** due to the first-load animation trade-off.
- **Expected Benefit:** Decouples above-the-fold visibility from JS hydration timing (directionally improves LCP reliability if confirmed by trace).
- **Implementation Risk:** Low technically, but alters initial page-load entrance choreography.
- **Animation / Visual Design Impact:** **Changes initial load animation** (removes initial fade-from-invisible entrance on hero text; scroll/hover animations remain).

#### `PERF-H3`: Heavy Framer Motion Usage & Broad `"use client"` Section Boundaries (Source Inspection + Historical Baseline)
- **Affected Route/Component:** `src/components/MotionProvider.tsx` (`framer-motion` `^14.14.0`), `src/components/ScrollMotion.tsx`, and homepage client sections (`TrustSection`, `ServicesBentoSection`, `AgencyAndWhySection`, `ProcessAndIndustriesSection`, `PricingSection`, `FinalCtaSection`, `TestimonialsAndFaqSection`, `PortfolioSection`, etc.).
- **Evidence / Measurement:** Historical Lighthouse diagnostics noted `6.2s` main-thread work, `~57 KiB` unused JS, and `20` long tasks; build outputs `1.3 MB` raw static chunks across `23` files.
- **Root Cause & Investigation Need:** Static copy/card grids currently hydrate as client sections largely for Framer scroll reveals and click-analytics handlers. However, both `LazyMotion` migration (`^14.14.0` feature compatibility with `layout`, `AnimatePresence`, and scroll hooks) and per-component Server/Client splits require **investigation only** before committing refactors or claiming specific KiB savings.
- **Recommended Fix:** Run scoped investigations (`P6` for `LazyMotion` compatibility & measured chunk delta; `P7` for per-component Server/Client boundaries starting with pure static sections `TrustSection` and `ProcessAndIndustriesSection`).
- **Expected Benefit:** Reduced client JS execution and hydration scope once confirmed by build/bundle diffs.
- **Implementation Risk:** Medium.
- **Animation / Visual Design Impact:** **None** intended (existing easing, scroll choreography, and hover states must remain intact).

#### `PERF-H4`: Continuous Canvas `requestAnimationFrame` Loop & Synchronous Layout Reads in `ElectricHeroWaves` (Source Inspection)
- **Affected Route/Component:** `/` (`src/components/ElectricHeroWaves.tsx:237-308`)
- **Evidence / Measurement:** Source inspection confirms `requestAnimationFrame` paints `18` curves x `2` ribbons with canvas shadow blurs continuously regardless of scroll position, and calls `.clientWidth`/`.clientHeight` synchronously inside `useEffect` and `ResizeObserver`. Historical Lighthouse flagged `Forced reflow` and `6.2s` main-thread work.
- **Root Cause:** Offscreen animation ticks consume CPU below the fold, and synchronous layout property reads trigger layout recalculation risk.
- **Recommended Fix:** Pause the `rAF` loop automatically via `IntersectionObserver` when scrolled offscreen, read dimensions from `ResizeObserver` `entries[0].contentRect` (avoiding synchronous DOM layout queries), and keep visual wave rendering identical while visible.
- **Expected Benefit:** Eliminates offscreen canvas main-thread overhead and synchronous layout reads from `ElectricHeroWaves`.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None while visible** (waves continue rendering identically when the hero/preview canvas area is in view).

---

### Medium Severity Issues

#### `PERF-M1`: Large Raw Source PNGs, Intentional Marquee Duplication & Unverified `/_next/image` Cache Behavior (`Investigation Only`)
- **Affected Route/Component:** `public/images/projects/*`, `src/components/TaperedProjectTrack.tsx:12`, `src/components/PortfolioSection.tsx`, `next.config.ts`
- **Source & Measured Findings:**
  - `TaperedProjectTrack.tsx:12` sets `const loopProjects = [...PROJECTS, ...PROJECTS];` inside `taper-track-lane`. **Inspection confirms this duplication is intentional** to create the seamless continuous 36-second marquee loop (`18` marquee links + `9` grid cards = `27` `<img>` tags on `/` and `/work`, all `loading="lazy"`).
  - Source PNGs weigh `865 KB`–`2.0 MB` on disk, whereas the sampled live `/_next/image` AVIF output weighed **`13,487` B** (showing Next/Vercel compression IS active), though that single response returned `x-vercel-cache: MISS` and `cache-control: public, max-age=0, must-revalidate`.
  - Setting `images.minimumCacheTTL` in `next.config.ts` controls Next.js Image Optimizer caching behavior/upstream TTLs, **but will not automatically guarantee eliminating CDN cache MISSes** across cold Vercel edge POPs; live response-header verification is required.
- **Recommended Fix (`Investigation Only` — `P4`):** First audit image quality, actual transferred AVIF/WebP bytes across all project images in a browser, and live Vercel cache headers (`x-vercel-cache`, `cache-control`, `age`) across repeat requests before re-encoding source assets or modifying `next.config.ts`.
- **Expected Benefit:** Better clarity on whether upstream source re-encoding or header/config changes materially improve first-hit optimization without degrading visual crispness.
- **Implementation Risk:** Low (if assets are verified visually first).
- **Animation / Visual Design Impact:** **None**.

#### `PERF-M2`: Unconditional Client Session Check in `Navbar` (`Investigation Only`)
- **Affected Route/Component:** Global (`src/components/Navbar.tsx:22`)
- **Evidence / Measurement:** Source inspection confirms `Navbar` calls `authClient.useSession()` on every public route mount (`better-auth/react`). Live network waterfall impact was not traced in a browser during this session.
- **Root Cause & Guardrail:** Calls `/api/auth/get-session` and includes auth client code on static marketing pages. However, avoiding it on public pages requires care: **do not introduce an unreliable client-side session hint** that could display stale logged-in/logged-out navigation states.
- **Recommended Fix (`Investigation Only` — `P8`):** Investigate safe patterns (such as auth-route-scoped hydration or reliable cookie/server boundary design) that keep signed-in/signed-out UI 100% accurate.
- **Expected Benefit:** Cleaner request tree on anonymous marketing page loads once verified.
- **Implementation Risk:** Medium.
- **Animation / Visual Design Impact:** **None**.

#### `PERF-M3`: Web Font Families & Combined `90 KB` CSS Bundle (Direct Build Observation)
- **Affected Route/Component:** Global (`src/app/layout.tsx:10-29`, `src/app/globals.css`)
- **Evidence / Measurement:** Production build outputs one `90 KB` stylesheet (`22x9hd7-a-y29.css`), and `layout.tsx` configures `DM_Sans` (`400, 500, 600, 700`), `Anton` (`400`), and `JetBrains_Mono` (`400, 500`) with `display: "swap"`.
- **Root Cause:** Historical Lighthouse noted render-blocking CSS/font requests; unverified individually in fresh browser traces here.
- **Recommended Fix:** Retain `display: "swap"`; review actual used font weights only if profiling indicates meaningful impact.
- **Expected Benefit:** Modest head-blocking discipline without typography changes.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None**.

---

### Low Severity Issues

#### `PERF-L1`: `layout` Prop on `PortfolioSection` Cards (`Deferred`)
- **Affected Route/Component:** `/`, `/work` (`src/components/PortfolioSection.tsx:121-133`)
- **Evidence / Measurement:** Source inspection shows `motion.article` uses the Framer `layout` prop across all `9` project cards in `PortfolioSection`. No browser profiling data was captured showing actual reflow cost during initial mount.
- **Recommended Fix (`Deferred` — `P9`):** **Defer** any change unless live profiling demonstrates meaningful layout overhead on `/` or `/work`.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** Could alter smooth card-reordering animations during category filtering if removed without replacement.
