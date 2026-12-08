# Nirman Studio — Phase 3 Prioritized Performance & Mobile Optimization Plan

- **Prepared Date:** 2026-12-08
- **Historical Context:** Prior `seo.md` Lighthouse run recorded Mobile Performance `83`, `6.2s` main-thread work, `~57 KiB` unused JS, `20` long tasks, forced reflow, network dependency tree, and render-blocking requests (exact current Lighthouse scores require fresh browser testing).
- **Guardrails:** Zero redesigns, zero changes to SEO metadata, URLs, schema, or sitemap, zero unrequested dependency additions, and visual identity/animations preserved throughout.
- **Current Workflow Status:** **Documentation Revised — No Application Changes Implemented Yet (Waiting on Owner Review)**

---

## 1. Optimization Backlog & Approval Status

| ID | Task | Status | Scope & Guardrails | Expected Benefit | Risk |
| --- | --- | --- | --- | --- | --- |
| **P1** | **`/contact` Static Rendering (`PERF-H1`)** | **Approved for Implementation** *(waiting on go-ahead)* | Remove server `searchParams` read from `src/app/contact/page.tsx` and read `?service=`, `?package=`, `?ref=` inside a client wrapper using `useSearchParams()` inside `<Suspense>`. **Must preserve and test `?service=`, `?package=`, and `?ref=` query prefilling.** | Converts `/contact` from dynamic serverless SSR to statically prerenderable edge HTML. | Low |
| **P2** | **`ElectricHeroWaves` Optimization (`PERF-H4`)** | **Approved for Implementation** *(waiting on go-ahead)* | In `src/components/ElectricHeroWaves.tsx`: pause `rAF` when scrolled offscreen via `IntersectionObserver`, read dimensions from `ResizeObserver` `entries[0].contentRect` instead of synchronous `.clientWidth`/`.clientHeight` reads, and avoid forced synchronous layout. **Preserve exact visual wave appearance and existing animation while visible.** | Stops unnecessary offscreen canvas CPU work and eliminates forced layout reads from `ElectricHeroWaves`. | Low |
| **P3** | **Mobile Form & Control Improvements (`MOB-H1`, `MOB-M1`, `MOB-M2`)** | **Approved for Implementation** *(waiting on go-ahead)* | Use `16px` mobile form text (`text-base sm:text-sm`) across relevant `<input>`, `<select>`, and `<textarea>` controls (`EnquiryForm.tsx`, `RazorpayCheckoutCard.tsx`, `AuthFormCard.tsx`, `PortalWorkspace.tsx`), expand important mobile navigation hit areas (`Navbar.tsx` WhatsApp & Menu buttons) to `>= 44x44 px` **while preserving `36x36 px` visual icon dimensions**, and add touch padding only to cramped interactive cross-links (never decorative micro-labels). Check `/contact` email card widths (`640px`, `768px`, `1023px`) during visual QA before changing breakpoints. | Eliminates iOS Safari auto-zoom on form fields and brings key mobile interactive controls up to `>= 44x44 px` touch comfort without altering visual design. | Low |
| **P4** | **Image Compression & Cache TTL (`PERF-M1`)** | **Investigation Only** | `TaperedProjectTrack.tsx` duplication is intentional for its seamless marquee (`13.2 KB` sampled AVIF vs. `2.0 MB` source PNG). Before modifying raw PNGs (`public/images/projects/*`) or adding `minimumCacheTTL` in `next.config.ts` (which does not automatically fix Vercel edge cache `MISS` behavior), verify visual image quality, actual transferred delivery sizes across all images, and live response headers across repeated requests. | Evidence-backed decision on whether asset re-encoding or header changes yield measurable delivery gains. | Low |
| **P5** | **Hero Initial Visibility (`PERF-H2`)** | **Requires Separate Owner Approval** *(Do Not Implement Yet)* | Keep `initial={{ opacity: 0 }}` untouched for now. Separately decide on the **first-load animation trade-off**: removing `opacity: 0` guarantees hero copy & `<h1>` are visible in initial SSR paint before JS hydrates (which code inspection hypothesizes could unblock LCP if a browser trace confirms delay), at the cost of replacing the initial fade-from-invisible entrance on first load (while retaining scroll parallax `logoY`/`copyY`/`heroOpacity` and button hover effects). | Potential LCP paint decoupling from JS hydration (hypothesis pending browser trace). | Low *(visual trade-off)* |
| **P6** | **`LazyMotion` Migration (`PERF-H3`)** | **Investigation Only** | Verify installed `framer-motion` version (`^14.14.0` in `package.json`), exact feature usage across components (`layout`, `AnimatePresence`, `useScroll`, `useSpring`, `useTransform`), `strict` mode compatibility, and measured production chunk savings before recommending migration. | Confirms real bundle impact and feature parity without risking broken motion. | Medium |
| **P7** | **Server/Client Separation (`PERF-H3`)** | **Investigation Only** | Break work into small component-level audits to confirm which sections can safely move to Server Components: `Footer.tsx` is already a Server Component; `TrustSection.tsx` & `ProcessAndIndustriesSection.tsx` use no React state or click handlers; `ServicesBentoSection.tsx`, `AgencyAndWhySection.tsx`, `PricingSection.tsx`, & `FinalCtaSection.tsx` hold only analytics click handlers + motion reveals; `PortfolioSection.tsx`, `TestimonialsAndFaqSection.tsx`, `HeroSection.tsx`, `StudioPreviewSection.tsx`, & `ElectricHeroWaves.tsx` require client state/scroll/canvas hooks. | Minimizes hydration overhead incrementally without large risky refactors. | Medium |
| **P8** | **`Navbar` Session Lookup (`PERF-M2`)** | **Investigation Only** | Investigate the impact of `authClient.useSession()` on public routes (`src/components/Navbar.tsx`). **Constraint: Do NOT introduce an unreliable client-side session hint**—any future solution must guarantee accurate signed-in (`Portal`) vs. signed-out (`Login`) UI parity. | Evaluates removing unnecessary public-page auth roundtrips safely. | Medium |
| **P9** | **`PortfolioSection` `layout` Prop (`PERF-L1`)** | **Deferred** | Leave Framer `layout` on portfolio cards untouched unless browser profiling proves meaningful performance overhead during initial render or scrolling. | Avoids premature optimization that could affect filter transitions without proven gain. | Low |
| **P10** | **Batch & Post-Implementation Verification** | **Required After Each Batch** | Re-run `npm run lint`, `npm run typecheck`, `npm run build`, functional checks (query prefill, visual wave parity, viewport layouts), and before/after response/performance measurements under consistent test conditions after each implementation batch. | Objective comparison without fabricated metrics or unverified claims. | None |

---

## 2. Recommended Implementation Sequence

1. **`P1` — `/contact` static rendering** (preserve and verify `?service=`, `?package=`, and `?ref=` query prefill behavior).
2. **`P2` — `ElectricHeroWaves` optimization** (pause `rAF` when offscreen, use `ResizeObserver` `contentRect`, eliminate synchronous layout reads, preserve wave animation while visible).
3. **`P3` — Mobile form and touch-target improvements** (`16px` mobile form controls across all 4 form components, `>= 44x44 px` hit areas on important mobile header controls preserving `36x36 px` icon visuals, touch spacing strictly on interactive links).
4. **Verify all three changes (`P10` Batch 1 Verification)** — run lint, typecheck, production build, functional verification (`?service=`/`?package=`/`?ref=` prefill, wave animation, mobile input sizing, tap areas, and `/contact` email layout check at `640px`, `768px`, `1023px`), and consistent before/after HTTP/cache comparison.
5. **Investigate `P4`, `P6`, `P7`, and `P8` independently** — gather empirical evidence on image delivery/headers (`P4`), `framer-motion` `^14.14.0` `LazyMotion` compatibility & chunk diff (`P6`), per-component Server/Client feasibility (`P7`), and reliable auth-state handling in `Navbar` (`P8`).
6. **Request separate owner approval for `P5`** — review browser trace LCP evidence (if available) alongside the first-load hero fade-in trade-off before deciding on `opacity: 0`.
7. **Defer `P9`** — keep `PortfolioSection` `layout` animation as-is unless browser profiling later demonstrates meaningful overhead.

---

## 3. Owner Approval Gate & Classification Summary

Zero application source files have been changed. All three Phase 3 documents align on the following status buckets:

- **Approved for Implementation *(ready once owner confirms start of Batch 1)*:**
  - `P1` — `/contact` static rendering (with verified `?service=`, `?package=`, `?ref=` prefill parity)
  - `P2` — `ElectricHeroWaves` offscreen pause & `ResizeObserver` `contentRect` optimization (visuals preserved)
  - `P3` — Mobile `16px` form text across all forms + `>= 44x44 px` important navigation hit areas preserving visual icon dimensions + interactive link padding only
- **Investigation Only *(evidence gathering before any code changes)*:**
  - `P4` — Image compression & `/_next/image` header/cache behavior
  - `P6` — `LazyMotion` migration compatibility (`framer-motion` `^14.14.0`) & measured bundle delta
  - `P7` — Small component-level Server/Client splits
  - `P8` — Safe `Navbar` session lookup strategy (without unreliable client hints)
- **Requires Separate Owner Approval *(blocked from implementation until explicitly approved)*:**
  - `P5` — Hero initial visibility (`opacity: 0` removal trade-off)
- **Deferred:**
  - `P9` — `PortfolioSection` `layout` prop removal unless profiling justifies it
- **Mandatory After Every Batch:**
  - `P10` — Before/after verification under consistent test conditions (`lint`, `typecheck`, `build`, functional & response checks).
