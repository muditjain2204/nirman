# Nirman Studio — Performance & Core Web Vitals Baseline (Phase 0)

- **Audit Date:** 2026-12-07
- **Live Target:** `https://nirmanstudio.app` (Vercel edge network, Next.js 16.4.6)

---

## 1. Recorded Baseline Metrics

### Mobile Lighthouse Baseline (from `seo.md`)
- **Performance:** `83`
- **Accessibility:** `96`
- **Best Practices:** `100`
- **SEO:** `100` *(technical baseline passes basic checks, though lacks canonicals/favicon/keyword targeting audited in `PHASE-0-AUDIT.md`)*

### Core Web Vitals Status
- **LCP / INP / CLS (Field CrUX & Live Lab Values):** *Unavailable in this workspace* — GA4, CrUX telemetry, and headless Lighthouse browser runs were not executed in Phase 0. Will be measured directly in Phase 1/Performance sprint via PageSpeed Insights / Chrome DevTools once GA4/CrUX data collects.
- **Observed HTTP Transfer Baseline (Live `https://nirmanstudio.app/`):**
  - Initial HTML document payload: **226,343 bytes (~221 KB)** (`x-vercel-cache: HIT`)
  - Client JS chunks directory (`.next/static/chunks/`): **1,240 KB total across 17 JS/CSS chunk files** (single largest chunk: `228 KB`, plus `169 KB`, `159 KB`, `113 KB`; stylesheet: `90.8 KB`)

---

## 2. Previously Observed Diagnostics -> Codebase Root Causes

| Reported Diagnostic (`seo.md`) | Verified Codebase Evidence | Impacted Files | Severity |
| --- | --- | --- | --- |
| **Main-thread work: 6.2s** | 15 landing & layout components use `"use client"`. `ElectricHeroWaves.tsx` runs an infinite `requestAnimationFrame` HTML5 `<canvas>` loop computing 36 multi-strand sine/cosine curves + Canvas gradients + `shadowBlur` every frame. Simultaneously, `HeroSection`, `StudioPreviewSection`, `PortfolioSection`, and `Footer` attach continuous `useScroll` + `useSpring` scroll listeners. | `src/components/ElectricHeroWaves.tsx`, `src/components/StudioPreviewSection.tsx`, `src/components/ScrollMotion.tsx`, `src/components/HeroSection.tsx` | High |
| **Unused JavaScript (~57 KiB)** | `MotionProvider.tsx` wraps the entire app in `<MotionConfig>` importing full `framer-motion` features synchronously across all pages instead of `<LazyMotion features={domAnimation} strict>` with `m.*`. Even legal pages (`/privacy-policy`, `/terms`) and `/contact` bundle heavy Framer Motion layout/drag/gesture internals. | `src/components/MotionProvider.tsx`, `src/components/ScrollMotion.tsx`, all animated components | High |
| **20 long tasks** | Hydration of 13+ Framer Motion `"use client"` sections on `/` at initial page load, plus continuous `ElectricHeroWaves` rAF painting during initial font/image decoding, plus `Navbar.tsx` invoking `authClient.useSession()` (`better-auth`) fetch immediately on mount across every route. | `src/app/page.tsx`, `src/components/Navbar.tsx`, `src/components/ElectricHeroWaves.tsx` | High |
| **Forced reflow** | `ElectricHeroWaves.tsx` (lines 237–281) queries `parent.clientWidth`, `parent.clientHeight`, and `heroEl.clientHeight` synchronously inside `useEffect` on mount and inside `ResizeObserver` immediately after React/Framer Motion commits layout changes. Framer Motion `layout` prop on `PortfolioSection.tsx:123` and height animations also trigger layout reads/writes. | `src/components/ElectricHeroWaves.tsx:237-281`, `src/components/PortfolioSection.tsx:123` | Medium-High |
| **Network dependency tree** | Initial HTML (`221 KB`) preloads 3 Google Font families (`DM_Sans`, `Anton`, `JetBrains_Mono` -> 3 `.woff2` files), links `globals.css` (`~91 KB`), hydrates full React + Framer Motion tree, and triggers `Navbar.tsx` client session check (`/api/auth/get-session`) plus image downloads on homepage. | `src/app/layout.tsx`, `src/components/Navbar.tsx`, `src/app/globals.css` | Medium |
| **Render-blocking requests** | Single combined Tailwind + custom animations stylesheet (`~91 KB`) in `<head>` blocks first paint while waiting for font/CSS download. Additionally, 3 separate font weights/families add font-swap/preload contention above the fold. | `src/app/layout.tsx`, `src/app/globals.css` | Medium |

---

## 3. Image Payload Findings Affecting LCP & Bandwidth

Even though `next/image` generates AVIF/WebP variants via Vercel Image Optimization:
1. **`public/images/projects/` contains 4 raw multi-megabyte PNGs:**
   - `maa-laxmi-store.png` (**2.0 MB**)
   - `lakkadhaara-furniture.png` (**1.5 MB**)
   - `kanak-fine-jewels.png` (**1.1 MB**)
   - `vastraa-couture.png` (**865 KB**)
   - Plus 4 gallery JPGs in `public/images/` ranging **587 KB – 776 KB**.
2. **Homepage renders 27 `<Image>` instances:**
   - `TaperedProjectTrack.tsx` duplicates `[...PROJECTS, ...PROJECTS]` (**18 `<Image>` nodes**, all eager by default in horizontal marquee).
   - `PortfolioSection.tsx` renders all **9 `<Image>` nodes** below it.
   - None use explicit `loading="lazy"` or throttled viewport priority, so mobile browsers compete to optimize/fetch dozens of offscreen thumbnails during initial load.

---

## 4. Prioritized Performance Plan (Separate Future Phase — Deferred & Requires Approval)

> **Scope Separation Notice:** Performance optimization is kept strictly separate from **Phase 1 (Keyword Research & On-Page SEO)**. Do **not** modify, remove, or redesign existing animations (`ElectricHeroWaves`, `ScrollMotion`, `MotionProvider`, `TaperedProjectTrack`) during Phase 1 without explicit owner approval.

1. **Swap `MotionConfig` to `<LazyMotion features={domAnimation}>`** + move static marketing sections (`TrustSection`, `ServicesBentoSection`, `AgencyAndWhySection`, `ProcessAndIndustriesSection`, `PricingSection`, `Footer`) back to Server Components wrapping lightweight reveal wrappers without changing visual animation timing.
2. **Optimize `ElectricHeroWaves.tsx`:** Defer `rAF` startup until after first paint / `requestIdleCallback`, pause automatically when scrolled below the fold (`IntersectionObserver`), cap mobile DPR, and read cached `ResizeObserver` `contentRect` entries to eliminate forced reflow — preserving identical visual wave choreography.
3. **Compress raw PNGs in `public/images/projects/`** (convert screenshots to optimized WebP/JPG sources under 250 KB) and ensure below-the-fold project cards / duplicated marquee cards use appropriate lazy loading & responsive `sizes`.
4. **Keep `Navbar` session lookup non-blocking** on public marketing routes.
5. **Re-run PageSpeed Insights (Mobile & Desktop) in the dedicated Performance Phase** to record post-fix `LCP`, `INP`, `CLS`, and Lighthouse scores.
