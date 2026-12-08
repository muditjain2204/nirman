# Nirman Studio — Phase 3 Mobile Usability Audit

- **Audit Date:** 2026-12-08
- **Target Website:** `https://nirmanstudio.app`
- **Representative Routes Inspected:** `/`, `/services`, `/services/business-website-development`, `/services/landing-page-development`, `/pricing/starter-website`, `/work`, `/contact` *(plus form components used on `/checkout`, `/sign-in`, `/sign-up`, and `/portal`)*
- **Method & Testing Limitation (IMPORTANT):** **This audit is a source-code and markup inspection, NOT a completed visual browser test.** Live mobile viewport screenshots, rendered bounding-box measurements, and automated tap/overflow checks in a real browser were **unavailable** in this environment (see [PHASE-3-PERFORMANCE-AUDIT.md](file:///home/mudit/nirman/docs/seo/PHASE-3-PERFORMANCE-AUDIT.md) Section 1). Consequently, **all mobile overflow, spacing, and responsiveness conclusions below are provisional until verified at real mobile and tablet viewports** (`360px`, `375px`, `390px`, `640px`, `768px`, `1023px`).

---

## 1. Accessibility Requirements vs. Usability Recommendations

To distinguish compliance obligations from practical UX ergonomics:
- **Accessibility Requirements (WCAG 2.2 Level A / AA):**
  - Proper semantic roles, accessible labels (`aria-label`, `aria-expanded`), error alerts (`role="alert"`), readable color contrast, non-clipped pinch/zoom, and **WCAG 2.2 SC 2.5.8 Target Size (Minimum): `24x24 CSS px`** (or adequate spacing so targets do not overlap).
  - By inspection, the site already meets several baseline accessibility structures (`aria-expanded` on mobile menu/services toggle, `role="alert"` on form errors, `36x36 px` mobile header controls with `gap-2` spacing exceeding `24x24 px`). Live automated contrast and focus-ring verification in a rendered browser remains **Pending Browser Verification**.
- **General Usability & Platform Ergonomics Recommendations:**
  - **`>= 16px` Computed Font Size on Form Controls (`text-base sm:text-sm`):** Usability/platform fix to stop iOS Safari from auto-zooming the viewport when tapping inputs `< 16px`.
  - **`>= 44x44 px` Touch Hit Areas on Important Navigation Controls:** Mobile thumb-comfort target (WCAG 2.2 AAA SC 2.5.5) while keeping `36x36 px` visual icon circles unchanged.
  - **Comfortable Vertical Padding on Interactive Inline Cross-Links:** Prevents accidental mis-taps on tightly stacked interactive text links. (Decorative micro-labels do not require touch sizing.)

---

## 2. Mobile Usability Checklist Across Core Areas (Source Inspection)

| Area | Status | Evidence & Provisional Observations |
| --- | --- | --- |
| **1. Horizontal Overflow** | **Provisional Pass (Needs Viewport Test)** | Source CSS in `src/app/globals.css:38` sets `overflow-x: clip` on `body`, and grids default to `grid-cols-1`. Watchpoints: `StudioPreviewSection.tsx:208` uses `w-[104%] -translate-x-[2%]` inside `src/app/page.tsx:16` (`overflow-hidden`), and `TaperedProjectTrack.tsx` uses a wide `max-content` marquee inside `overflow-x-clip`. **Provisional until verified in real mobile viewports.** |
| **2. Navigation & Menu Usability** | **Good Structure; Hit-Area Improvement Recommended** | `Navbar.tsx:269-398` adapts cleanly below `lg` (`1024px`) with brand link, direct WhatsApp shortcut, mobile menu drawer (`aria-expanded`, `aria-label`, services accordion, full-width CTAs). Both header icon buttons (`WhatsApp`, `Menu`) measure `h-9 w-9` (`36x36 px`), meeting `24px` AA minimum but falling short of `44x44 px` thumb-comfort guidelines. |
| **3. Text Readability & Micro-Labels** | **Provisional Pass on Body Copy** | Body text uses `14px`–`18px` (`text-sm` / `text-base`). Decorative mono badges, category pills, index labels, and the stylized phone mockup in `StudioPreviewSection.tsx` use `9px`–`11px` intentionally as visual accents. **Policy:** No size changes are recommended for decorative micro-labels—only interactive links and form controls are flagged below. |
| **4. Button & Interactive Target Sizes** | **Needs Targeted Ergonomic Improvement** | Primary pill CTAs (`py-3` / `py-3.5 px-6`) exceed `44px` height by inspection. However: (a) mobile header WhatsApp & Menu buttons (`Navbar.tsx:276, 286`) are `36x36 px`; (b) several interactive text cross-links (`services/[slug]/page.tsx:100-112` `text-[11px]`, `PortfolioSection.tsx:196` `text-[11px]`, `work/[slug]/page.tsx:146` `text-[11px]`) lack vertical touch padding (`py-1.5`). |
| **5. Image & Section Responsiveness** | **Provisional Pass (Needs Viewport Test)** | Images use `next/image` `fill` inside `aspect-[16/10]` / `aspect-[16/9]` containers with responsive `sizes`; Pricing comparison and Industry cards collapse cleanly to single columns in Tailwind source. **Provisional until verified in rendered mobile & tablet viewports.** |
| **6. Forms & Input Types (All Forms Inspected)** | **High Usability Attention (iOS Safari Zoom Risk)** | Inspected **all 4 form components** (`EnquiryForm.tsx`, `RazorpayCheckoutCard.tsx`, `AuthFormCard.tsx`, `PortalWorkspace.tsx`). **Every `<input>`, `<select>`, and `<textarea>` currently uses `text-sm` (`14px`), `text-xs` (`12px`), or `text-[11px]` (`11px`)** — all below iOS Safari's `16px` no-zoom threshold. |
| **7. Hero Section Height & Visibility** | **Provisional Structural Pass / Hydration Question** | `HeroSection.tsx:30` sets `min-h-[calc(100svh-72px)]` (`svh` helps prevent mobile URL-bar CTA clipping—**provisional until verified visually**). Initial copy starts at `opacity: 0` pending JS (`PERF-H2`, separate owner approval required). |
| **8. Mobile Loading Experience** | **Pending Fresh Verification (Historical Perf `83`)** | Historical `seo.md` Lighthouse data noted Mobile `83` (`6.2s` main-thread work, `20` long tasks); `ElectricHeroWaves.tsx` runs an unpaused canvas loop and `/contact` opts out of static edge caching (`P1`, `P2`). |

---

## 3. All Forms & Input Controls Inspected (`src/components/`)

Complete grep across `src/` verified four components rendering `<input>`, `<select>`, or `<textarea>`:

1. **`src/components/EnquiryForm.tsx` (`/contact` & reusable enquiry block):**
   - `inputBase` (`line 297`): Applies **`text-sm` (`14px`)** to `<input>` (`text`, `tel`, `email`, `url`, `date` across lines `483, 530, 555, 582, 607, 742`), `<select>` (`lines 634, 667, 704`), and `<textarea>` (`line 772`).
   - Reference ID lookup `<input type="text">` (`line 378`): Applies **`text-xs` (`12px`)**.
2. **`src/components/RazorpayCheckoutCard.tsx` (`/checkout`):**
   - Package `<select id="rzp-package">` (`line 313`): **`text-sm` (`14px`)**.
   - `<input id="rzp-name">` (`text`, `line 413`), `<input id="rzp-email">` (`email`, `line 431`), `<input id="rzp-whatsapp">` (`tel`, `line 449`): **`text-sm` (`14px`)**.
3. **`src/components/AuthFormCard.tsx` (`/sign-in`, `/sign-up`):**
   - `<input id="auth-name">` (`text`, `line 300`), `<input id="auth-company">` (`text`, `line 318`), `<input id="auth-email">` (`email`, `line 339`), `<input id="auth-password">` (`password`/`text`, `line 360`): **`text-sm` (`14px`)**.
4. **`src/components/PortalWorkspace.tsx` (`/portal` authenticated admin controls):**
   - Admin reply `<textarea>` (`line 338`): **`text-xs` (`12px`)**.
   - Admin status `<select>` (`line 412`): **`text-[11px]` (`11px`)**.

---

## 4. Classified Mobile Findings

### Critical Issues
*None identified from source inspection; final clearance requires live mobile browser viewport verification.*

---

### High Severity Issues

#### `MOB-H1`: Form Inputs Across All 4 Form Components Use `< 16px` Font Size (Usability / iOS Auto-Zoom)
- **Affected Route/Component:** `/contact` (`EnquiryForm.tsx`), `/checkout` (`RazorpayCheckoutCard.tsx`), `/sign-in` & `/sign-up` (`AuthFormCard.tsx`), `/portal` (`PortalWorkspace.tsx`)
- **Classification:** General Mobile Usability / Platform Ergonomics (not a WCAG failure, assuming pinch-zoom remains enabled).
- **Evidence:** All inspected `<input>`, `<select>`, and `<textarea>` controls currently specify `text-sm` (`14px`), `text-xs` (`12px`), or `text-[11px]` (`11px`).
- **Root Cause:** iOS Safari automatically zooms the viewport on focus whenever a form control's computed `font-size` is `< 16px`.
- **Recommended Fix (`Approved` — `P3`):** Update mobile control font size to `text-base sm:text-sm` (`16px` below `640px`, keeping compact `14px` on larger viewports) across `EnquiryForm.tsx` (both `inputBase` and Reference ID lookup), `RazorpayCheckoutCard.tsx`, `AuthFormCard.tsx`, and mobile-accessible inputs in `PortalWorkspace.tsx`.
- **Expected Benefit:** Prevents disorienting iOS viewport auto-zoom across all public and authenticated user flows.
- **Implementation Risk:** Very low (requires checking single-line button alignment next to the Reference ID input in `EnquiryForm.tsx`).
- **Animation / Visual Design Impact:** Minimal on mobile (`14px -> 16px` inside inputs only); unchanged on desktop (`>= 640px`).

#### `MOB-H2`: Mobile Main-Thread Contention from Continuous Canvas Rendering (`Historical Baseline Perf 83`)
- **Affected Route/Component:** `/` (`ElectricHeroWaves.tsx`), plus route-level SSR behavior on `/contact`
- **Classification:** Mobile Loading Performance / Responsiveness (covered cleanly in [PHASE-3-OPTIMIZATION-PLAN.md](file:///home/mudit/nirman/docs/seo/PHASE-3-OPTIMIZATION-PLAN.md) `P1` & `P2`; `P5`–`P7` remain investigation or separate-approval items).
- **Evidence:** Historical `seo.md` baseline reported Mobile Performance `83` and `6.2s` main-thread work; `ElectricHeroWaves.tsx` currently runs an unpaused `rAF` canvas loop when scrolled offscreen.

---

### Medium Severity Issues

#### `MOB-M1`: Mobile Header Navigation Hit Targets Measure `36x36 px` (Ergonomic Enhancement Preserving Icon Size)
- **Affected Route/Component:** Global mobile header (`src/components/Navbar.tsx:270-289`)
- **Classification:** Mobile Touch Ergonomics (`WCAG 2.2 AA 24px` minimum already satisfied via `36x36 px` + `8px` gap; `44x44 px` recommended comfort zone).
- **Evidence:** Mobile WhatsApp `<a>` (`line 276`) and Menu toggle `<button>` (`line 286`) use `h-9 w-9` (`36x36 px`).
- **Recommended Fix (`Approved` — `P3`):** Expand the interactive clickable/tappable hit area of both navigation controls to `>= 44x44 px` (for example via an expanded hit-target pseudo-element or invisible outer hit box/padding) **while keeping the visible circular icon button styling at `36x36 px` (`h-9 w-9`)**.
- **Expected Benefit:** Reduces mis-taps between WhatsApp and Menu on narrow mobile screens without altering header visuals.
- **Implementation Risk:** Very low.
- **Animation / Visual Design Impact:** **None** (visual icon circle dimensions stay `36x36 px`).

#### `MOB-M2`: Interactive Cross-Links Without Vertical Touch Padding (Interactive Controls Only)
- **Affected Route/Component:** Interactive navigation links only — `src/app/services/[slug]/page.tsx:100-112` (`text-[11px]`), `src/components/PortfolioSection.tsx:196` (`Visit Live Site` `text-[11px]`), `src/app/work/[slug]/page.tsx:146` (`domain` link `text-[11px]`), plus `pricing/[slug]/page.tsx:100-116` & `work/[slug]/page.tsx:288-295` (`text-xs` inline links).
- **Classification:** Mobile Touch Ergonomics (specifically excludes decorative mono badges, category tags, and device-mockup labels, which remain unchanged).
- **Recommended Fix (`Approved` — `P3`, scoped strictly to interactive links):** Ensure interactive cross-links have comfortable mobile touch padding (e.g., `inline-flex min-h-[44px] items-center` or `py-1.5` + `text-xs` on interactive links where cramped) without touching decorative micro-labels.
- **Expected Benefit:** Easier touch tapping on secondary case-study/service cross-links.
- **Implementation Risk:** Very low.
- **Animation / Visual Design Impact:** **None**.

---

### Low Severity Issues

#### `MOB-L1`: `StudioPreviewSection` Keyboard Wrapper `w-[104%]` (`Provisional`)
- **Affected Route/Component:** `/` (`src/components/StudioPreviewSection.tsx:208`)
- **Evidence:** Keyboard deck extends `w-[104%] -translate-x-[2%]`, masked by `overflow-hidden` in `src/app/page.tsx:26` and `overflow-x: clip` in `globals.css:38`.
- **Classification:** Defensive CSS Containment (**Provisional** until visually checked across mobile/tablet widths).
- **Recommended Fix:** Keep existing containment (`overflow-hidden` / `overflow-x: clip`) and visually verify on live viewports; optionally scope `overflow-x-clip` on `StudioPreviewSection` only if testing reveals overflow.

#### `MOB-L2`: `/contact` Header Email Card Breakpoints at `640px`, `768px`, and `1023px` (`Verify Before Changing`)
- **Affected Route/Component:** `/contact` (`src/app/contact/page.tsx:34-78`)
- **Source Analysis Across Required Viewports:**
  - `src/app/contact/page.tsx:34` uses `grid-cols-1 gap-5 lg:grid-cols-12`, and `line 41` wraps the 3 cards (`WhatsApp`, `Email`, `Availability`) in `grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5`.
  - Email address (`agency@nirmanstudio.app`, 23 chars) renders with `truncate font-mono text-[11px]` (`line 64`).
  - **By layout math (Provisional until browser-verified):**
    - **`640px` (`sm:` active, `< lg`):** Container horizontal padding `px-6` (`48px` total), 3 equal columns with `12px` gaps -> roughly `189px` outer card width (~`161px` inner text width after `px-3.5`). Tightest width where truncation is plausible.
    - **`768px` (`md:` active, `< lg`):** Full-width 3 equal columns -> roughly `232px` outer card width (~`204px` inner text width).
    - **`1023px` (`< lg`):** Full-width 3 equal columns -> roughly `317px` outer card width (~`289px` inner text width).
    - **Desktop watchpoint (`1024px` `lg:`):** At `lg:grid-cols-12`, `lg:col-span-5` compresses the 3-card grid into 5/12 of `944px` (`~380px` total -> **~`118px` per card**), which is tighter than `640px`!
- **Recommendation:** **Do NOT change `sm:grid-cols-3` to `md:grid-cols-3` blindly.** Verify the rendered card widths and truncation behavior visually at `640px`, `768px`, `1023px`, and `1024px` during browser QA before proposing any grid breakpoint adjustment.
