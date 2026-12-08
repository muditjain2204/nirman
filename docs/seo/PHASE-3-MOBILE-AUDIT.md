# Nirman Studio — Phase 3 Mobile Usability Audit

- **Audit Date:** 2026-12-08
- **Target Website:** `https://nirmanstudio.app`
- **Representative Routes Inspected:** `/`, `/services`, `/services/business-website-development`, `/services/landing-page-development`, `/pricing/starter-website`, `/work`, `/contact`
- **Method & Testing Limitation:** Audited directly via responsive Tailwind/CSS source inspection across all page & shared components (`Navbar`, `HeroSection`, `StudioPreviewSection`, `TaperedProjectTrack`, `PortfolioSection`, `ServicesBentoSection`, `ProcessAndIndustriesSection`, `PricingSection`, `TestimonialsAndFaqSection`, `EnquiryForm`, `Footer`, `globals.css`) + HTML attribute checks. Live visual Chrome viewport screenshots / automated Lighthouse mobile tap audits were **unavailable** in this environment (see `PHASE-3-PERFORMANCE-AUDIT.md` Section 1).

---

## 1. Mobile Usability Checklist Across Core Areas

| Area | Status | Observed Implementation Details |
| --- | --- | --- |
| **1. Horizontal Overflow** | **Pass (with minor CSS watchpoint)** | `globals.css:38` applies `overflow-x: clip;` on `body`, preventing horizontal page scrolling across all routes. All grids collapse cleanly to `grid-cols-1` below `sm:`/`md:`. **Watchpoint:** `StudioPreviewSection.tsx:208` uses `w-[104%] -translate-x-[2%]` for the 3D laptop keyboard deck, and `TaperedProjectTrack.tsx` uses a wide `width: max-content` horizontal marquee — both are safely clipped (`overflow-x: clip` / `overflow-hidden`). |
| **2. Navigation & Menu Usability** | **Good (1 tap-target improvement needed)** | `Navbar.tsx:269-398` switches cleanly below `lg` (`1024px`) to a mobile header containing brand link, direct WhatsApp shortcut, and hamburger toggle (`aria-expanded`, `aria-label`, Escape close, expandable Services accordion, full-width CTAs). However, both mobile icon buttons (`WhatsApp` & `Menu`) are `h-9 w-9` (`36x36 px`), below `44x44 px` recommended tap targets. |
| **3. Text Readability** | **Pass (minor small-label watchpoint)** | Base copy uses `14px`–`18px` (`text-sm` / `text-base`) with high dark/ivory contrast. Several mono badges, section indices, table headers, and form labels use `10px`–`11px` (`text-[10px]`, `text-[11px]`), and decorative phone UI in `StudioPreviewSection.tsx` uses `9px`. Interactive micro-labels/links using `10px–11px` (e.g., `PortfolioSection` `Visit Live Site` `11px`, `ServiceDetail` sidebar `11px`) are smaller than standard `12px–14px` mobile body links. |
| **4. Button & Tap Target Sizes** | **Needs Minor Improvement** | Primary pill CTAs (`py-3` / `py-3.5 px-6`) exceed `44px` height comfortably. However, multiple secondary controls fall under `40–44px` height on touch screens: `Navbar` mobile icons (`36x36px`), `FAQ` toggle circle (`h-8 w-8` = `32px`, though wrapped in full-width `py-5` `<button>`!), `TaperedProjectTrack` `285px` card links (large box), and inline sidebar text links (`font-mono text-[11px]` with no vertical padding on `/services/[slug]`, `/pricing/[slug]`, `/work/[slug]`). |
| **5. Image & Section Responsiveness** | **Pass** | All `next/image` components use `fill` inside responsive `aspect-[16/10]` / `aspect-[16/9]` containers with accurate `sizes` breakpoints (`(max-width: 768px) 100vw, ...`). Service showcase grids, 4-step process cards, 8 industry cards, and pricing comparison rows (`PricingDetailPage` stacks labels neatly with `lg:hidden` prefixes!) adapt cleanly to `grid-cols-1`. |
| **6. Forms & Enquiry Flow (`/contact`, `EnquiryForm`)** | **High Attention (iOS Zoom Risk + Dynamic TTFB)** | `EnquiryForm` stacks cleanly on mobile (`grid-cols-1`), supports live WhatsApp fallback and Reference ID tracking without login, and sets clear labels & `role="alert"` errors. **Two mobile issues:** (a) All `<input>`, `<select>`, and `<textarea>` elements use `text-sm` (`14px`) or `text-xs` (`12px` on Reference ID lookup) — **causing automatic page zoom on iOS Safari when tapped** (`16px` `text-base` prevents this); (b) `/contact` has dynamic SSR (`1105ms` TTFB `MISS`). |
| **7. Hero Section Height & Content Visibility** | **Pass Structurally / Hydration Paint Delay** | `HeroSection.tsx:30` sets `min-h-[calc(100svh-72px)]`, using `svh` properly so mobile browser URL bars do not clip the hero CTA above the fold. **However**, initial `opacity: 0` Framer Motion wrapper hides H1 + CTAs until JS hydrates. |
| **8. Mobile Loading Experience** | **Needs Optimization (Baseline Score `83`)** | On `/` (`229 KB` HTML + `13` scripts + `90 KB` CSS + `ElectricHeroWaves` `rAF` canvas + `15` client components), low/mid-tier mobile CPUs experience heavy hydration work (`6.2s` main-thread baseline, `20` long tasks). `/work` also embeds `27` lazy image DOM nodes and `TaperedProjectTrack` continuously animates a `3D rotateX(15deg)` marquee even on mobile viewports. |

---

## 2. Classified Mobile Usability Findings

### Critical Issues
*None detected.* (No horizontal page overflow on `body`, no desktop-only blocked navigation, and mobile `100svh` hero sizing works without clipping CTAs.)

---

### High Severity Issues

#### `MOB-H1`: Form Inputs Use `< 16px` Font Size (`14px` / `12px`), Triggering iOS Safari Auto-Zoom
- **Affected Route/Component:** `/contact` & `/` enquiry/tracker (`src/components/EnquiryForm.tsx:297, 378`; also applies to `/checkout` `RazorpayCheckoutCard.tsx` and `/sign-in` / `/sign-up` `AuthFormCard.tsx`)
- **Evidence / Measurement:** `EnquiryForm.tsx:297` defines `inputBase` with `text-sm` (`14px`), and line `378` (Reference ID lookup input) uses `text-xs` (`12px`).
- **Root Cause:** iOS WebKit zooms the viewport whenever a user taps any text `<input>`, `<select>`, or `<textarea>` whose computed `font-size` is `< 16px`, leaving the mobile layout zoomed-in horizontally until manually pinched out.
- **Recommended Fix:** Use `text-base sm:text-sm` (`16px` on mobile viewports, `14px` on `sm:` desktop if desired) on `<input>`, `<select>`, and `<textarea>` controls in `EnquiryForm.tsx` (and later `RazorpayCheckoutCard.tsx` / `AuthFormCard.tsx`).
- **Expected Benefit:** Eliminates janky iOS auto-zoom during lead submission and tracking.
- **Implementation Risk:** Very low (slight `2px` input text bump on `< 640px` screens).
- **Animation / Visual Design Impact:** **None**.

#### `MOB-H2`: Heavy Client JS & Continuous Canvas Painting on Mobile (`Baseline Perf 83` / `6.2s` Main Thread)
- **Affected Route/Component:** `/` (`HeroSection.tsx`, `ElectricHeroWaves.tsx`, `MotionProvider.tsx`, `TaperedProjectTrack.tsx`) and `/work`
- **Evidence / Measurement:** `15` `"use client"` components hydrate synchronously on `/`; `ElectricHeroWaves.tsx` runs continuous `rAF` multi-strand rendering; `TaperedProjectTrack.tsx` renders `18` marquee cards inside a `rotateX(15deg)` 3D CSS plane.
- **Root Cause:** Mid-tier Android / mobile CPUs are `~4x` slower than desktop, magnifying `6.2s` main-thread work and `HeroSection` `opacity: 0` hydration delay.
- **Recommended Fix:** Covered cleanly in `PHASE-3-OPTIMIZATION-PLAN.md` (`HeroSection` immediate paint + `ElectricHeroWaves` offscreen pause/mobile DPR cap + `LazyMotion` + Server/Client split) without removing animations.
- **Expected Benefit:** Faster mobile load, smoother scrolling, and higher Mobile Performance score.
- **Implementation Risk:** Low–Medium.
- **Animation / Visual Design Impact:** Preserves all animations cleanly when visible.

---

### Medium Severity Issues

#### `MOB-M1`: Mobile Header Icon Tap Targets Measure `36x36 px` (Below `44x44 px` Guideline)
- **Affected Route/Component:** Global mobile header (`src/components/Navbar.tsx:276, 286`)
- **Evidence / Measurement:** Both the mobile WhatsApp quick link and mobile hamburger menu `<button>` specify `h-9 w-9` (`36px x 36px`), separated by `gap-2` (`8px`).
- **Root Cause:** Styled compactly (`h-9 w-9`) without a `min-h-[44px] min-w-[44px]` touch area.
- **Recommended Fix:** Increase mobile button box to `h-11 w-11` (`44px x 44px`, or keep `h-9 w-9` visual ring with `44px` hit padding) while preserving the single-row top bar height.
- **Expected Benefit:** Prevents mis-taps between the WhatsApp icon and menu hamburger on small `360px–390px` screens.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None**.

#### `MOB-M2`: Inline Cross-Links (`11px` Height, Zero Vertical Padding) Fall Below Touch Target Minimums
- **Affected Route/Component:** `/services/[slug]`, `/pricing/[slug]`, `/work/[slug]` (`src/app/services/[slug]/page.tsx:96-112`, `src/app/pricing/[slug]/page.tsx:98-115`, `src/app/work/[slug]/page.tsx:288-296`, `src/components/PortfolioSection.tsx:196`)
- **Evidence / Measurement:** Sidebar and hero cross-links use `font-mono text-[11px]` (`11px` text size, tight line height ~`16px`) stacked with `gap-1.5` (`6px`).
- **Root Cause:** Text-only links lack `py-1.5` / `min-h-[40px]` touch spacing and use `11px` font size on mobile.
- **Recommended Fix:** Bump interactive cross-links to `text-xs` (`12px`) with comfortable vertical spacing (`py-1.5` / `gap-2`) so neighboring links don't collide on touch screens.
- **Expected Benefit:** Cleaner readability and safer touch tapping without crowding cards.
- **Implementation Risk:** Low.
- **Animation / Visual Design Impact:** **None**.

---

### Low Severity Issues

#### `MOB-L1`: `StudioPreviewSection` 3D Keyboard Wrapper Uses `w-[104%]` (`-translate-x-[2%]`)
- **Affected Route/Component:** `/` (`src/components/StudioPreviewSection.tsx:208`)
- **Evidence / Measurement:** Keyboard deck uses explicit `w-[104%] -translate-x-[2%]` extending slightly wider than its parent column, currently masked safely by `overflow-hidden` in `src/app/page.tsx:16` and `overflow-x: clip` in `src/app/globals.css:38`.
- **Root Cause:** Visual 3D bezel overhang beyond the screen width.
- **Recommended Fix:** Keep `overflow-hidden` / `overflow-x: clip` intact (already working cleanly), or add `overflow-x-clip` directly on `StudioPreviewSection` `<section>` as defensive self-containment.
- **Expected Benefit:** Prevents accidental horizontal scrollbar if `StudioPreviewSection` is ever reused outside `page.tsx`.
- **Implementation Risk:** Minimal.
- **Animation / Visual Design Impact:** **None**.

#### `MOB-L2`: `/contact` Mobile Header Card Email Truncation on Narrow Screens
- **Affected Route/Component:** `/contact` (`src/app/contact/page.tsx:48-63`)
- **Evidence / Measurement:** The 3 compact contact cards (`WhatsApp`, `Email`, `Availability`) stack vertically below `sm:` (`< 640px`), then switch to a cramped `sm:grid-cols-3` between `640px–1023px` where `agency@nirmanstudio.app` uses `truncate font-mono text-[11px]`.
- **Root Cause:** 3 equal columns at `sm:` (`640px`) squeeze a 23-character email address into `~180px` width.
- **Recommended Fix:** Minor responsive tweak (`md:grid-cols-3` instead of `sm:grid-cols-3`, or `break-all`/`text-xs`) if needed later without redesigning the compact header.
- **Expected Benefit:** Full visibility of `agency@nirmanstudio.app` on small tablets cleanly.
- **Implementation Risk:** Minimal.
- **Animation / Visual Design Impact:** **None**.
