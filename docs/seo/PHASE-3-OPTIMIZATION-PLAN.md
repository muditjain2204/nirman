# Nirman Studio — Phase 3 Prioritized Performance & Mobile Optimization Plan

- **Prepared Date:** 2026-12-08
- **Baseline Target:** Improve Mobile Performance (`83` baseline -> target `90+`), lower Main-Thread Work (`6.2s` baseline), cut Unused JS (`57 KiB` baseline), remove Forced Reflows, make `/contact` edge-cacheable, and resolve mobile tap/iOS-zoom usability issues—**while preserving 100% of existing visual design, animations, SEO metadata, schemas, URLs, and sitemap.**
- **Implementation Status:** **Plan Only — Awaiting Owner Approval Before Modifying Application Code**

---

## Track 1 — Quick Wins (Zero Visual / Animation Risk, High Return)

| Priority | Task | Target File(s) | Exact Optimization | Expected Benefit | Risk |
| --- | --- | --- | --- | --- | --- |
| **P1** | **Convert `/contact` to Static Edge-Cached Page (`PERF-H1`)** | `src/app/contact/page.tsx`, `src/components/EnquiryForm.tsx` | Remove server `searchParams` read from `ContactPage`; read `?service=`, `?package=`, `?ref=` inside a client wrapper via `useSearchParams()` in `<Suspense>`. | Moves `/contact` from dynamic `MISS` (`1105ms` TTFB) to `PRERENDER` static CDN caching. | Very Low |
| **P2** | **Optimize `ElectricHeroWaves` Main-Thread & Forced Reflow (`PERF-H4`)** | `src/components/ElectricHeroWaves.tsx` | Use `ResizeObserver` `entries[0].contentRect` instead of querying `.clientWidth`/`.clientHeight` synchronously; pause `rAF` automatically via `IntersectionObserver` when scrolled below the hero; cap mobile DPR at `1` (`<= 30fps` on low-power/mobile). | Eliminates forced reflow + stops offscreen canvas CPU drain on mobile while keeping identical hero wave visuals. | Low |
| **P3** | **Fix Mobile Form iOS Auto-Zoom & Header Tap Targets (`MOB-H1`, `MOB-M1`, `MOB-M2`)** | `src/components/EnquiryForm.tsx`, `src/components/Navbar.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/pricing/[slug]/page.tsx`, `src/app/work/[slug]/page.tsx` | Bump mobile `<input>`/`<select>`/`<textarea>` font size to `text-base sm:text-sm` (`16px` mobile), increase mobile WhatsApp & Menu icon buttons to `h-11 w-11` (`44px`), and add `py-1.5 text-xs` spacing on sidebar cross-links. | Eliminates iOS Safari auto-zoom on inputs and brings mobile touch targets up to `>= 44px`. | Very Low |
| **P4** | **Compress Multi-MB PNG Assets & Set Image Cache TTL (`PERF-M1`)** | `public/images/projects/*.png`, `src/data/projects.ts`, `next.config.ts` | Re-encode the 4 raw PNG screenshots (`maa-laxmi-store.png` `2.0 MB`, `lakkadhaara-furniture.png` `1.5 MB`, `kanak-fine-jewels.png` `1.1 MB`, `vastraa-couture.png` `865 KB`) to optimized WebP/JPG (`~120–250 KB`), set `images.minimumCacheTTL: 2678400`, and add `experimental.optimizePackageImports: ["lucide-react", "framer-motion"]` if supported cleanly in Next 16.4. | Faster `/_next/image` first-hit cold transcodes, cleaner CDN caching, and smaller tree-shaken imports. | Low |

---

## Track 2 — Targeted Architecture Improvements (Preserve All Visual Animations)

| Priority | Task | Target File(s) | Exact Optimization | Expected Benefit | Risk |
| --- | --- | --- | --- | --- | --- |
| **P5** | **Immediate Above-the-Fold Hero Visibility (`PERF-H2`)** | `src/components/HeroSection.tsx` | Remove initial `opacity: 0` concealment on `<h1>` and `NIRMAN STUDIO` display text (start visible at `opacity: 1` from SSR HTML; keep all scroll parallax `logoY`/`copyY` and button electric hover effects intact). *(Needs explicit owner approval per animation-preservation rule.)* | Breaks LCP dependency on JS bundle download & hydration, improving Mobile LCP and Speed Index significantly. | Low |
| **P6** | **Switch Framer Motion to `<LazyMotion features={domAnimation}>` (`PERF-H3`)** | `src/components/MotionProvider.tsx`, `src/components/ScrollMotion.tsx`, animated client sections | Replace app-wide `MotionConfig` + `motion.*` imports with `LazyMotion` + `domAnimation` + `m.*` across all sections (`HeroSection`, `StudioPreviewSection`, `AgencyAndWhySection`, `ProcessAndIndustriesSection`, `PricingSection`, `TestimonialsAndFaqSection`, `PortfolioSection`, `Navbar`, `AuthFormCard`). | Cuts ~30–55 KiB of unused Framer Motion JS (`57 KiB` baseline finding) and shrinks client chunks across all 38 routes without changing visual motion. | Medium |
| **P7** | **Separate Static Marketing Content Into Server Components (`PERF-H3`)** | `TrustSection.tsx`, `ServicesBentoSection.tsx`, `AgencyAndWhySection.tsx`, `ProcessAndIndustriesSection.tsx`, `PricingSection.tsx`, `Footer.tsx` | Keep grid copy/cards as pure Server Components wrapping lightweight `<ScrollReveal>` / `<InteractiveCard>` client leaf islands instead of hydrating whole marketing blocks on client. | Reduces client hydration payload, React Fiber tree size, and mobile long tasks (`20` long tasks baseline). | Medium |

---

## Track 3 — Deeper / Post-Deployment Verification Improvements

| Priority | Task | Target File(s) | Exact Optimization | Expected Benefit | Risk |
| --- | --- | --- | --- | --- | --- |
| **P8** | **Defer Non-Critical `Navbar` Session Lookup (`PERF-M2`)** | `src/components/Navbar.tsx` | Isolate Better Auth session awareness cleanly so anonymous visits to static marketing routes (`/`, `/services`, `/work`) don't block or fire redundant client hydration waterfalls on mount. | Reduces network dependency tree depth and client auth bundle impact on public marketing routes. | Medium |
| **P9** | **Remove Initial `layout` Prop Overhead on Static Card Grids (`PERF-L1`)** | `src/components/PortfolioSection.tsx` | Replace always-on Framer `layout` measurements on all 9 portfolio cards with targeted filter state transition only when user clicks a category tab. | Avoids redundant layout reads during initial page load (`forced reflow` contributor). | Low |
| **P10** | **Post-Optimization Real Lighthouse & PSI/CrUX Verification** | `https://nirmanstudio.app` (after merging `seo/phase-0-1` + approved Phase 3 fixes to `main`) | Run fresh Mobile & Desktop PageSpeed Insights / Lighthouse audits on all 7 representative routes (`/` through `/contact`) + compare against `83` baseline (`LCP`, `TBT`, `CLS`, `INP` once Search Console / GA4 / CrUX data accumulates). | Empirically validates real-user Core Web Vitals & Lighthouse gains. | None |

---

## Owner Approval Gate

No code, CSS, dependency, animation, or SEO metadata has been modified in Phase 3.

Please confirm:
1. Approve **Track 1 Quick Wins (`P1`–`P4`)** (`static /contact`, `ElectricHeroWaves` offscreen pause + `ResizeObserver` `contentRect` fix, mobile `16px` input font & `44px` tap targets, image compression + `minimumCacheTTL`)?
2. Approve **Track 2 (`P5`–`P7`)**: specifically whether Hero text can render visible at initial SSR paint (`P5`, keeping scroll parallax & hover animations) + migrating `MotionConfig` -> `LazyMotion` (`P6`) + Server/Client split (`P7`)?

Once approved, I will implement the approved fixes carefully without altering visual design or existing SEO metadata, verify with `npm run lint && npm run typecheck && npm run build`, and report exact results.
