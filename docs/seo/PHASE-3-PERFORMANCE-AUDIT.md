# Nirman Studio — Phase 3 Performance & Core Web Vitals Audit

- **Audit Date:** 2026-12-08
- **Target Domain:** `https://nirmanstudio.app` (verified alongside local `next build` on branch `seo/phase-0-1`)
- **Audit Scope:** Audit-only inspection — zero application source code, dependencies, SEO metadata, or animations were modified.

---

## 1. Measurement Methodology, Available Data & Testing Limitations

To avoid fabricating unavailable metrics, this report separates three distinct sources:

1. **Previously Recorded Mobile Lighthouse Baseline (from `seo.md`):**
   - **Performance:** `83`
   - **Accessibility:** `96`
   - **Best Practices:** `100`
   - **SEO:** `100`
   - **Previously Observed Diagnostics:** Main-thread work `6.2s`, Unused JavaScript `~57 KiB`, `20` long tasks, Forced reflow, Network dependency tree, Render-blocking requests.
2. **Direct Empirical Measurements Executed in This Audit:**
   - **Live HTTPS fetch measurements** across all 7 representative routes on `https://nirmanstudio.app` (status, TTFB, HTML bytes, CDN `cache-control`, `x-vercel-cache`, script/stylesheet/image tag counts, `loading`/`fetchpriority` attributes).
   - **Local `next build` bundle & asset analysis** (`.next/static/chunks/` byte sizes across 23 chunks totaling `1.3 MB` raw; `public/images/` raw weights totaling `8.6 MB`).
   - **Live `/_next/image` delivery inspection** (AVIF output sizing vs raw PNGs and CDN cache headers).
   - **Full React/Framer Motion source inspection** across all homepage and subpage components.
3. **Unavailable Measurements & Testing Limitations:**
   - **Fresh Per-Route Lighthouse Scores (Mobile & Desktop `Performance`, `LCP`, `FCP`, `Speed Index`, `TBT`, `CLS`):** **Unavailable in this session.** Reasons: Google PageSpeed Insights public API returned `HTTP 429` (`rateLimitExceeded` on unauthenticated quota), `lighthouse` CLI is not pre-installed (`seo.md` forbids installing new dependencies), local Linux Chromium lacks `libnspr4.so`, `mcp_chrome_devtools` lacked a local running Chrome remote-debugging instance (`DevToolsActivePort` missing), and cross-WSL PowerShell-to-Windows Chrome CDP bridge timed out cleanly and was cancelled.
   - **Real-User Field CrUX Data (`INP`, Field `LCP`, Field `CLS`):** **Unavailable** (`https://nirmanstudio.app` lacks connected GA4 / Search Console telemetry, and insufficient public CrUX origin volume exists here).

---

## 2. Live Route & Payload Measurements (7 Representative Routes)

Measured via direct HTTPS requests to `https://nirmanstudio.app` (`2026-12-08`):

| Route | HTTP | Edge Cache (`x-vercel-cache`) | Cache-Control | HTML Payload | Scripts | CSS | Images (`<img>` / Lazy / Priority) | Observed Fetch Time (`TTFB` / Total) |
| --- | --- | --- | --- | ---: | ---: | ---: | --- | ---: |
| `/` | `200` | `HIT` | `public, max-age=0, must-revalidate` | **229,479 B** (~224 KB) | `13` | `1` (`90 KB` raw CSS) | `27` (`27` lazy, `0` priority) | `4146 ms` / `4219 ms` *(initial socket/cold connection outlier)* |
| `/services` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | **108,127 B** (~106 KB) | `11` | `1` | `0` | `885 ms` / `888 ms` |
| `/services/business-website-development` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | **83,110 B** (~81 KB) | `11` | `1` | `0` | `525 ms` / `538 ms` |
| `/services/landing-page-development` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | **90,409 B** (~88 KB) | `11` | `1` | `0` | `501 ms` / `502 ms` |
| `/pricing/starter-website` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | **97,475 B** (~95 KB) | `11` | `1` | `0` | `514 ms` / `523 ms` |
| `/work` | `200` | `PRERENDER` | `public, max-age=0, must-revalidate` | **146,932 B** (~143 KB) | `11` | `1` | `27` (`27` lazy, `0` priority) | `476 ms` / `480 ms` |
| `/contact` | `200` | **`MISS`** | **`private, no-cache, no-store, max-age=0, must-revalidate`** | **56,400 B** (~55 KB) | `11` | `1` | `0` | **`1105 ms` / `1316 ms`** *(uncached dynamic SSR)* |

*Note: Fresh mobile & desktop Lighthouse lab metrics (`Performance`, `LCP`, `FCP`, `Speed Index`, `TBT`, `CLS`) and field `INP` remain **Unavailable** per Section 1.*

---

## 3. Core Web Vitals Investigation (Code & Delivery Root Causes)

### 3.1 Largest Contentful Paint (LCP)
- **Hero LCP Element (`/`):** There are `0` `<img>` tags inside `HeroSection.tsx`; the visual above-the-fold candidates are the condensed `NIRMAN STUDIO` display title (`font-display`, `Anton`) and the primary `<h1>` text (`DM Sans`).
- **Critical LCP Blocker Verified in Code:** `HeroSection.tsx` (`lines 36-38, 53-55, 69-71`) initializes above-the-fold text at **`initial={{ opacity: 0, y: 20 }}` / `initial={{ opacity: 0, y: 22 }}`** (`delay: 0.05` & `0.1`, `duration: 0.7s`). Chrome's LCP specification does **not** record elements painted at `opacity: 0` until JS downloads, React + Framer Motion hydrate, and the fade-in transition starts (`opacity > 0`). Thus, mobile **LCP is coupled directly to full JS hydration + ~6.2s main-thread baseline work**.
- **Secondary LCP Bottlenecks:**
  1. Single `90 KB` render-blocking stylesheet (`22x9hd7-a-y29.css`) + 3 webfont families (`DM_Sans`, `Anton`, `JetBrains_Mono`).
  2. Large homepage HTML document (`229.5 KB`) inflating HTML parse & hydration cost before first paint.

### 3.2 Interaction to Next Paint (INP) & Total Blocking Time / Long Tasks (`20` long tasks baseline)
- **Root Causes of Main-Thread Work (`6.2s` baseline):**
  1. **Continuous `requestAnimationFrame` Canvas Painting (`src/components/ElectricHeroWaves.tsx:254-307`):** Computes `18` sine/cosine strands x `68` segments across `2` ribbons + canvas gradients + `shadowBlur = 16/18` (`dpr` up to `2`) on **every animation frame continuously**, even after the user scrolls past the hero to lower sections.
  2. **Over-Hydration of Static Marketing Sections:** On `/`, `15` layout/marketing components carry `"use client"`, wrapping nearly every card in Framer Motion (`whileInView`, `whileHover`, `viewport={{ once: false, amount: "some" }}`, plus `layout` in `PortfolioSection.tsx:123`). Every scroll tick fires `useScroll` + `useSpring` + `useTransform` listeners (`HeroSection`, `StudioPreviewSection`, `PortfolioSection`, `Footer`).
  3. **Heavy Unchunked Motion Runtime (`src/components/MotionProvider.tsx`):** Uses `<MotionConfig reducedMotion="user">` with full `motion` components across the whole app instead of `<LazyMotion features={domAnimation}>`, directly explaining the baseline **`~57 KiB` Unused JavaScript**.
  4. **Forced Reflow (`src/components/ElectricHeroWaves.tsx:237-281`):** Calls `parent.clientWidth`, `parent.clientHeight`, and `parent.parentElement?.querySelector('[aria-label="Hero"]').clientHeight` synchronously inside `useEffect` and `ResizeObserver` callbacks immediately after React DOM commits.

### 3.3 Cumulative Layout Shift (CLS)
- **Good Layout Disciplines Found:** Image containers enforce `aspect-[16/10]` / `aspect-[16/9]` with `next/image` `fill`; `next/font/google` configures `display: "swap"` cleanly for all 3 fonts (`layout.tsx:14, 21, 28`).
- **Low-Risk Shift Sources Observed:**
  - `Navbar` mounts a sticky bar whose top CTA label switches dynamically (`Login` / `Get Started` -> `Portal` / `Open Portal`) after `authClient.useSession()` resolves on authenticated browsers, slightly shifting desktop button width.
  - Interactive transitions (`TestimonialsAndFaqSection` CSS `grid-rows` and `StudioPreviewSection` `<AnimatePresence mode="wait">`) occur strictly on explicit user click (`hadRecentInput = true`), so they do not penalize CLS during normal reading.

---

## 4. Technical Performance Audit Findings (Classified)

### Critical Issues
*None* — Core HTTP compression, HTTPS redirects (`308`), immutable chunk caching (`max-age=31536000, immutable`), and AVIF/WebP image format conversion are active.

---

### High Severity Issues

#### `PERF-H1`: Dynamic SSR Opt-Out on `/contact` Causing Uncached Latency (`MISS`)
- **Affected Route/Component:** `/contact` (`src/app/contact/page.tsx:12-17`, `src/components/EnquiryForm.tsx`)
- **Evidence / Measurement:** Live header check showed `cache-control: private, no-cache, no-store...`, `x-vercel-cache: MISS`, `ttfbMs: 1105ms` (2x slower than `/work` at `476ms` / `PRERENDER`).
- **Root Cause:** `ContactPage` reads async `searchParams` (`service`, `package`, `ref`) in the Server Component, forcing Next.js 16 to execute dynamic serverless rendering on every single visit instead of caching static HTML at Vercel Edge.
- **Recommended Fix:** Make `ContactPage` static by reading `?service=`, `?package=`, `?ref=` inside a client wrapper/child using `useSearchParams()` inside a `<Suspense>` boundary.
- **Expected Benefit:** Converts `/contact` to static CDN `PRERENDER`/`HIT`, cutting TTFB to edge baseline (~50–450ms).
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None** (100% identical visual form & prefill UX).

#### `PERF-H2`: Hero Above-the-Fold Text Hidden at `opacity: 0` Until Full JS Hydration
- **Affected Route/Component:** `/` (`src/components/HeroSection.tsx:36-71`)
- **Evidence / Measurement:** `HeroSection.tsx` initializes metadata strip (`line 36`), `NIRMAN STUDIO` mark (`line 53`), and `<h1>` + CTA block (`line 69`) with Framer Motion `initial={{ opacity: 0, y: ... }}`.
- **Root Cause:** Because all above-the-fold elements render at `opacity: 0` in SSR HTML until client JS (`1.3 MB` total chunks dir) parses and Framer Motion hydrates, browser LCP painting stalls behind JS download, parse, and animation delay.
- **Recommended Fix:** Render `HeroSection`'s primary LCP headline (`<h1>`) and `NIRMAN STUDIO` display mark visible from initial SSR paint (`opacity: 1` initial state, optionally keeping a subtle CSS transform entrance or pure immediate paint while preserving scroll parallax).
- **Expected Benefit:** Decouples LCP & Speed Index from JS hydration (`~500ms–1500ms` mobile LCP gain).
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **Minimal** — only replaces the 0.7s first-paint fade-from-invisible entrance on hero text while keeping all scroll fades, waves, and button hover glow effects intact (requires approval).

#### `PERF-H3`: Heavy Framer Motion Bundle (`~57 KiB` Unused JS) & Excess `"use client"` Hydration
- **Affected Route/Component:** `src/components/MotionProvider.tsx`, `src/components/ScrollMotion.tsx`, plus 12 client marketing components across `/`, `/about`, `/work`, `/services`, `/pricing` (`223 KB` + `166 KB` + `156 KB` + `110 KB` chunks in `.next/static/chunks/`).
- **Evidence / Measurement:** Baseline notes `57 KiB` unused JavaScript and `20` long tasks; `MotionConfig` loads full synchronous `framer-motion` features on every route including text-only legal pages (`/privacy-policy`, `/terms`).
- **Root Cause:** Full `motion.*` imports defeat tree-shaking of drag/layout/SVG features; static sections (`TrustSection`, `ServicesBentoSection`, `AgencyAndWhySection`, `ProcessAndIndustriesSection`, `PricingSection`, `Footer`) are marked `"use client"` solely for card reveals.
- **Recommended Fix:** Migrate `MotionProvider.tsx` to `<LazyMotion features={domAnimation} strict>` with `m.*` primitives, and move static section markup back to Server Components wrapping small client reveal boundaries.
- **Expected Benefit:** Eliminates `~30–55 KiB` unused JS per route and significantly lowers hydration blocking / long tasks.
- **Implementation Risk:** Medium (careful refactor across animated components).
- **Animation / Visual Design Impact:** **None** — exact easing, springs, hover lifts, and scroll choreography are preserved identically.

#### `PERF-H4`: Continuous Canvas `requestAnimationFrame` Loop & Forced Reflow in `ElectricHeroWaves`
- **Affected Route/Component:** `/` (`src/components/ElectricHeroWaves.tsx:75-308`)
- **Evidence / Measurement:** `ElectricHeroWaves.tsx` runs an unrestricted `requestAnimationFrame` loop (`line 289`) stroking `18` multi-pass sine/cosine curves x `2` ribbons + `shadowBlur`, AND reads `clientWidth`/`clientHeight` synchronously inside `useEffect` and `ResizeObserver` (`lines 237-281`).
- **Root Cause:** Unthrottled offscreen canvas painting + synchronous DOM layout reads compete with main-thread hydration and scroll events on mobile (`6.2s` main-thread baseline).
- **Recommended Fix:** Pause `rAF` automatically via `IntersectionObserver` when scrolled offscreen below the hero, cap mobile canvas DPR to `1` (or frame interval on mobile), defer startup with `requestAnimationFrame`/`requestIdleCallback`, and read dimensions from `ResizeObserver` `contentRect` instead of querying `.clientHeight` synchronously.
- **Expected Benefit:** Cuts mobile main-thread CPU contention drastically and eliminates forced reflow from `ElectricHeroWaves`.
- **Implementation Risk:** Low–Medium.
- **Animation / Visual Design Impact:** **None** — preserves the exact visual electric blue waves when the hero is in view.

---

### Medium Severity Issues

#### `PERF-M1`: Oversized Raw Source PNGs & 27 Duplicated Images on `/` / `/work` + Image Cache TTL
- **Affected Route/Component:** `public/images/projects/*`, `src/components/TaperedProjectTrack.tsx`, `src/components/PortfolioSection.tsx`, `next.config.ts`
- **Evidence / Measurement:** Live HTML renders `27` `<Image>` nodes on `/` and `/work` (`18` duplicated inside `TaperedProjectTrack` `[...PROJECTS, ...PROJECTS]` + `9` in `PortfolioSection`). `public/images/projects/` contains `4` unoptimized PNGs (`maa-laxmi-store.png` `2.0 MB`, `lakkadhaara-furniture.png` `1.5 MB`, `kanak-fine-jewels.png` `1.1 MB`, `vastraa-couture.png` `865 KB`). Live `/_next/image?...` compresses well (`13,487` B AVIF), **but** returns `cache-control: public, max-age=0, must-revalidate` and `x-vercel-cache: MISS` on initial request.
- **Root Cause:** Large raw PNGs slow serverless `/_next/image` cold transcoding; `27` rendered `<Image>` instances bloat `/` HTML to `229 KB`; `next.config.ts` omits `images.minimumCacheTTL`.
- **Recommended Fix:** Re-encode the 4 multi-MB PNGs into crisp WebP/JPG source assets (`~100–250 KB`), and configure `minimumCacheTTL: 2678400` (31 days) in `next.config.ts`. Keep the 15-degree seamless track visual identical.
- **Expected Benefit:** Faster first-hit `/_next/image` edge delivery, cleaner repository weight, and better browser/CDN reuse.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None**.

#### `PERF-M2`: Unnecessary Client Session Request in `Navbar` Across Static Marketing Pages
- **Affected Route/Component:** Global (`src/components/Navbar.tsx:22`)
- **Evidence / Measurement:** `Navbar.tsx` invokes `authClient.useSession()` (`better-auth/react`) unconditionally on every page mount—including anonymous public visits to `/`, `/services`, `/work`, and `/pricing/*`.
- **Root Cause:** Triggers `/api/auth/get-session` network request and pulls `better-auth` client logic into every route's client bundle (`network dependency tree` diagnostic).
- **Recommended Fix:** Check a lightweight non-sensitive client hint or defer session hydration cleanly unless a Better Auth session cookie is plausible / portal route is visited, or isolate the auth CTA button inside a tiny dynamic island (`NavbarAuthButton`) while keeping the main nav clean.
- **Expected Benefit:** Eliminates unnecessary `/api/auth/get-session` waterfall request on cold public loads.
- **Implementation Risk:** Low–Medium (must verify login CTA state stays accurate after sign-in/sign-out).
- **Animation / Visual Design Impact:** **None**.

#### `PERF-M3`: Three Web Font Families Preloaded + Combined `90 KB` CSS Bundle
- **Affected Route/Component:** Global (`src/app/layout.tsx:10-29`, `src/app/globals.css`)
- **Evidence / Measurement:** Loads `DM_Sans` (`4` weights: `400, 500, 600, 700`), `Anton` (`400`), and `JetBrains_Mono` (`400, 500`) alongside a `90 KB` CSS chunk (`22x9hd7-a-y29.css`) in `<head>`. All three correctly set `display: "swap"`.
- **Root Cause:** Multiple font families and CSS rules increase initial `<head>` blocking weight (`render-blocking requests` diagnostic).
- **Recommended Fix:** Enable Next/Tailwind CSS optimization best practices and confirm unused weights (`DM_Sans` weights actually used) aren't duplicated.
- **Expected Benefit:** Modest FCP improvement (`~50–150ms`).
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None**.

---

### Low Severity Issues

#### `PERF-L1`: Eager `PortfolioSection` Image Grid Mounted Immediately Below `TaperedProjectTrack`
- **Affected Route/Component:** `/`, `/work` (`src/components/PortfolioSection.tsx:119-145`)
- **Evidence / Measurement:** `PortfolioSection` renders all `9` project cards (`motion.article` with `layout` prop + `<Image>`) immediately even though they sit deep below the fold on mobile (below Hero, 3D Preview, Trust, Services, and Tapered Track).
- **Root Cause:** Removing `layout` prop when static grid suffices (only needed if smooth card reflow is wanted during category tab switching) avoids unnecessary layout measurements during initial mount (`forced reflow` contributor).
- **Recommended Fix:** Keep `loading="lazy"` (already active via `next/image`) and evaluate whether Framer `layout` on all 9 cards needs to run on initial page load before category tab clicks.
- **Expected Benefit:** Minor reduction in mount layout recalculations.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** Minimal (affects only tab-filter transition if changed).
