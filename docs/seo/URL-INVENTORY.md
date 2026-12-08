# Nirman Studio — Complete URL & Repository Inventory (Phase 0)

- **Audit Date:** 2026-12-07
- **Repository:** `https://github.com/muditjain2204/nirman` (branch `seo/phase-0-1`, branched from `main` at `b04a32a`)
- **Production Canonical Domain:** `https://nirmanstudio.app`
- **Framework / Hosting:** Next.js 16.4.6 (App Router), React 19.3.1, TypeScript, Tailwind CSS 4, Framer Motion 14, Vercel

---

## 1. Route Classification Summary

| Category | Count | Indexable Target | Currently in `sitemap.xml` |
| --- | ---: | --- | --- |
| Static Public Marketing & Legal Pages | 7 (`/`, `/services`, `/work`, `/about`, `/contact`, `/privacy-policy`, `/terms` — 5 core marketing + 2 legal) | Yes | Yes (7) |
| Dynamic Service Detail Pages (`/services/[slug]`) | 6 | Yes | Yes (6) |
| Dynamic Pricing Package Pages (`/pricing/[slug]`) | 4 | Yes | Yes (4) |
| Dynamic Portfolio Case Pages (`/work/[slug]`) | 9 | Yes | Yes (9) |
| Transactional Checkout Page (`/checkout`) | 1 | **No (should be `noindex`)** | **Yes (1 — issue)** |
| Auth & Private Client Portal (`/sign-in`, `/sign-up`, `/portal`) | 3 | **No (`noindex` — keep `/sign-in`, `/sign-up` crawlable so crawlers process `noindex`)** | No |
| API Route Handlers (`/api/*`) | 7 | No (`Disallow: /api/`) | No |
| System / Metadata Routes (`/robots.txt`, `/sitemap.xml`, 404) | 3 | System | N/A |

**Total App Router Public + Dynamic URLs:** 27 URLs currently listed in `https://nirmanstudio.app/sitemap.xml` (26 legitimate indexable public pages + 1 transactional `/checkout` page that should be excluded).

---

## 2. Complete URL Inventory

### 2.1 Static Public Marketing & Legal Pages

| URL | Source File | Rendering Mode | HTTP Live Status | In Sitemap | Should Be Indexed |
| --- | --- | --- | --- | --- | --- |
| `https://nirmanstudio.app/` | `src/app/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`1.0`) | Yes |
| `https://nirmanstudio.app/services` | `src/app/services/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`0.9`) | Yes |
| `https://nirmanstudio.app/work` | `src/app/work/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`0.9`) | Yes |
| `https://nirmanstudio.app/about` | `src/app/about/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`0.8`) | Yes |
| `https://nirmanstudio.app/contact` | `src/app/contact/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`0.8`) | Yes |
| `https://nirmanstudio.app/privacy-policy` | `src/app/privacy-policy/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`0.3`) | Yes (low priority) |
| `https://nirmanstudio.app/terms` | `src/app/terms/page.tsx` | Static SSG (`○`) | `200 OK` | Yes (`0.3`) | Yes (low priority) |

---

### 2.2 Dynamic Service Pages (`src/app/services/[slug]/page.tsx`)

Populated via `generateStaticParams()` from `ACTIVE_SERVICES` (`src/data/services.ts`, 6 active services):

| URL | Service Title | Category | Rendering Mode | In Sitemap |
| --- | --- | --- | --- | --- |
| `https://nirmanstudio.app/services/business-website-development` | Business Website Development | Web | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/services/landing-page-development` | Landing Page Design & Development | Web | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/services/website-redesign` | Website Redesign | Web | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/services/instagram-management` | Instagram Management | Social | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/services/facebook-management` | Facebook Management | Social | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/services/social-media-creative-design` | Social Media Content & Creative Design | Social | SSG (`●`) | Yes (`0.8`) |

*(Note: `src/data/services.ts` documents future `"planned"` status support for additional services; none currently appear in `ACTIVE_SERVICES`.)*

---

### 2.3 Dynamic Pricing Package Pages (`src/app/pricing/[slug]/page.tsx`)

Populated via `generateStaticParams()` from `PRICING_PACKAGES` (`src/data/agency.ts`):

| URL | Package Name | Starting Amount | Rendering Mode | In Sitemap |
| --- | --- | --- | --- | --- |
| `https://nirmanstudio.app/pricing/starter-website` | Starter Website | ₹10,000 | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/pricing/business-website` | Business Website | ₹25,000+ | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/pricing/custom-digital-experience` | Custom Build | Custom | SSG (`●`) | Yes (`0.8`) |
| `https://nirmanstudio.app/pricing/growth-3-month-extension` | 3-Month Growth Offer | 3-Month Offer | SSG (`●`) | Yes (`0.8`) |

---

### 2.4 Dynamic Portfolio Case Pages (`src/app/work/[slug]/page.tsx`)

Populated via `generateStaticParams()` from `PROJECTS` (`src/data/projects.ts`):

| URL | Project Title | Category | Rendering Mode | In Sitemap |
| --- | --- | --- | --- | --- |
| `https://nirmanstudio.app/work/maa-laxmi-store` | MAA LAXMI | Full Websites | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/kanak-fine-jewels` | KANAK \| Fine Jewels | Landing Pages | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/sugandh-parfumerie` | SUGANDH | Landing Pages | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/vastraa-couture` | VASTRAA | Landing Pages | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/nirman-architectural-residences` | Nirman Architectural Residences | Full Websites | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/smartroad-ai` | SmartRoad AI | Full Websites | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/lakkadhaara-furniture` | Lakkadhaara | Landing Pages | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/omegleplus` | OmeglePlus | Full Websites | SSG (`●`) | Yes (`0.75`) |
| `https://nirmanstudio.app/work/voice-interview-ai` | VoiceInterview AI | AI Apps | SSG (`●`) | Yes (`0.75`) |

---

### 2.5 Transactional, Authentication & Private Routes

| URL | Source File | Purpose | Live Response | Current Indexability | Recommended Action |
| --- | --- | --- | --- | --- | --- |
| `https://nirmanstudio.app/checkout` | `src/app/checkout/page.tsx` | Razorpay payment initiation | `200 OK` (`ƒ` Dynamic) | `index, follow` + in `sitemap.xml` | Remove from `sitemap.xml`; add `robots: { index: false, follow: false }`; keep crawlable in `robots.txt` so crawlers process `noindex` |
| `https://nirmanstudio.app/sign-in` | `src/app/sign-in/page.tsx` | Client/Admin login | `200 OK` (`ƒ` Dynamic) | `index, follow` | Add `robots: { index: false, follow: false }`; keep crawlable in `robots.txt` so crawlers process `noindex` |
| `https://nirmanstudio.app/sign-up` | `src/app/sign-up/page.tsx` | Client registration | `200 OK` (`ƒ` Dynamic) | `index, follow` | Add `robots: { index: false, follow: false }`; keep crawlable in `robots.txt` so crawlers process `noindex` |
| `https://nirmanstudio.app/portal` | `src/app/portal/page.tsx` + `src/proxy.ts` | Authenticated client/admin workspace | `307` -> `/sign-in?redirect=%2Fportal` | Redirects to `/sign-in`; not in `robots.txt` | Add `robots: { index: false, follow: false }`; disallow `/portal/` in `robots.ts` |

---

### 2.6 API & System Endpoints

| Route | Source File | Purpose | Protected in `robots.ts` |
| --- | --- | --- | --- |
| `/api/auth/[...all]` | `src/app/api/auth/[...all]/route.ts` | Better Auth endpoints | Yes (`Disallow: /api/`) |
| `/api/enquiry` | `src/app/api/enquiry/route.ts` | Lead form submission (`POST`) | Yes (`Disallow: /api/`) |
| `/api/enquiry/status` | `src/app/api/enquiry/status/route.ts` | Public ref-ID tracker lookup | Yes (`Disallow: /api/`) |
| `/api/portal/enquiries/[id]` | `src/app/api/portal/enquiries/[id]/route.ts` | Authenticated portal status updates | Yes (`Disallow: /api/`) |
| `/api/razorpay/order` | `src/app/api/razorpay/order/route.ts` | Create Razorpay order (`POST`) | Yes (`Disallow: /api/`) |
| `/api/razorpay/verify` | `src/app/api/razorpay/verify/route.ts` | Verify Razorpay payment signature | Yes (`Disallow: /api/`) |
| `/api/razorpay/webhook` | `src/app/api/razorpay/webhook/route.ts` | Razorpay webhook receiver | Yes (`Disallow: /api/`) |
| `/robots.txt` | `src/app/robots.ts` | Crawler directives | Returns `200 OK` |
| `/sitemap.xml` | `src/app/sitemap.ts` | XML URL index | Returns `200 OK` |
| `/favicon.ico` | *(Missing)* | Browser/crawler favicon | **Returns `404 Not Found`** |

---

### 2.7 Redirects Verified Live

| Requested URL | Observed Status | Destination |
| --- | --- | --- |
| `https://www.nirmanstudio.app/` | `308 Permanent Redirect` | `https://nirmanstudio.app/` |
| `http://nirmanstudio.app/` | `308 Permanent Redirect` | `https://nirmanstudio.app/` |
| `https://nirmanstudio.app/services/` | `308 Permanent Redirect` | `/services` |
| `https://nirmanstudio.app/does-not-exist-test-404` | `404 Not Found` | Custom `src/app/not-found.tsx` |

---

## 3. Server vs. Client Component Architecture

- **Server Components (Page Shells & Layout):** `RootLayout`, `HomePage`, `ServicesPage`, `ServiceDetailPage`, `WorkPage`, `ProjectDetailPage`, `AboutPage`, `ContactPage`, `PricingDetailPage`, `CheckoutPage`, `PortalPage`, `SignInPage`, `SignUpPage`, `PrivacyPolicyPage`, `TermsPage`, `Footer`, `SectionPill`, `ServiceShowcaseModules`, `NotFound`.
- **Client Components (`"use client"`, 21 files total):**
  - Core UI/Layout: `Navbar.tsx` (imports `authClient.useSession()`), `MotionProvider.tsx` (`MotionConfig`), `ScrollMotion.tsx` (`ScrollReveal`, `ScrollDriftBlock`, `ScrollProgressBar`).
  - All Homepage Sections: `HeroSection.tsx`, `ElectricHeroWaves.tsx` (`requestAnimationFrame` canvas), `StudioPreviewSection.tsx`, `TrustSection.tsx`, `ServicesBentoSection.tsx`, `PortfolioSection.tsx`, `TaperedProjectTrack.tsx`, `AgencyAndWhySection.tsx`, `ProcessAndIndustriesSection.tsx`, `PricingSection.tsx`, `TestimonialsAndFaqSection.tsx`, `FinalCtaSection.tsx`.
  - Interactive App Features: `EnquiryForm.tsx`, `EnquiryStatusTracker.tsx`, `AuthFormCard.tsx`, `PortalWorkspace.tsx`, `RazorpayCheckoutCard.tsx`.

---

## 4. Navigation, Internal Links & Data Modules

- **Primary Header Navigation (`Navbar.tsx` / `siteConfig.navItems`):** `Home` (`/`), `Services` (`/services` + dropdown linking all 6 `/services/[slug]` pages), `Our Work` (`/work`), `About` (`/about`), `Contact` (`/contact`), plus CTA links to `/portal`, WhatsApp (`wa.me/919461168417`), and `/sign-up` (or `/portal` if authenticated).
- **Footer Links (`Footer.tsx`):** Lists all 6 `/services/[slug]` routes, Company (`/`, `/services`, `/work`, `/about`, `/contact`), Contact (`mailto:agency@nirmanstudio.app`, WhatsApp), Socials (`instagram.com/nirmanstudio`, `facebook.com/nirmanstudio`, `linkedin.com/company/nirmanstudio`), and Legal (`/privacy-policy`, `/terms`).
- **Secondary Cross-Links:**
  - `PricingSection` & `PricingDetailPage` cross-link `/pricing/[slug]` <-> `/checkout?package=...` <-> `/contact?service=...`.
  - `PortfolioSection` & `ProjectDetailPage` cross-link `/work` <-> `/work/[slug]`, related projects (`2` per project), and live Vercel URLs (`target="_blank"`).
  - `ServiceDetailPage` cross-links `3` related services.
  - **Unused Data Module:** `src/data/insights.ts` defines `INSIGHTS_ARTICLES = []` with no `/insights` or `/blog` route built yet.

---

## 5. Image & Asset Inventory (`public/images/`)

| File Path | Format | Disk Size | Used In |
| --- | --- | ---: | --- |
| `public/images/projects/maa-laxmi-store.png` | PNG | **2.0 MB** | `PROJECTS[0]` (`heroImage`, `galleryImages[0]`, `TaperedProjectTrack`, `PortfolioSection`, `/work/maa-laxmi-store`) |
| `public/images/projects/lakkadhaara-furniture.png` | PNG | **1.5 MB** | `PROJECTS[6]` (`heroImage`, `galleryImages[0]`) |
| `public/images/projects/kanak-fine-jewels.png` | PNG | **1.1 MB** | `PROJECTS[1]` (`heroImage`, `galleryImages[0]`) |
| `public/images/projects/vastraa-couture.png` | PNG | **865 KB** | `PROJECTS[3]` (`heroImage`, `galleryImages[0]`) |
| `public/images/work-social-showcase.jpg` | JPG | **776 KB** | Gallery secondary images |
| `public/images/showcase-amber-portrait.jpg` | JPG | **625 KB** | Gallery secondary images |
| `public/images/work-website-showcase.jpg` | JPG | **595 KB** | Default `openGraph` & `twitter` image (`src/app/layout.tsx`) + gallery |
| `public/images/showcase-gradient-identity.jpg` | JPG | **587 KB** | Gallery secondary images |
| `public/images/projects/sugandh-parfumerie.jpg` | JPG | **324 KB** | `PROJECTS[2]` (`heroImage`, `galleryImages[0]`) |
| `public/images/projects/omegleplus-showcase.jpg` | JPG | **96 KB** | `PROJECTS[7]` (`heroImage`, `galleryImages[0]`) |
| `public/images/projects/smartroad-ai-showcase.jpg` | JPG | **90 KB** | `PROJECTS[5]` (`heroImage`, `galleryImages[0]`) |
| `public/images/projects/nirman-residences-showcase.jpg` | JPG | **72 KB** | `PROJECTS[4]` (`heroImage`, `galleryImages[0]`) |
| `public/images/projects/voice-interview-ai-showcase.jpg` | JPG | **60 KB** | `PROJECTS[8]` (`heroImage`, `galleryImages[0]`) |

Total raw assets in `public/images/`: **8.6 MB** (4 unoptimized PNG screenshots account for **5.47 MB** alone). All rendered `<img>` components use `next/image` (`<Image>`), and `next.config.ts` enables `formats: ["image/avif", "image/webp"]`.

---

## 6. Analytics & Environment Variable References (Names Only)

| Variable Name | Referenced File(s) | Present in `.env.local` | Present in Vercel Project | SEO / Infra Impact |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `src/config/site.ts`, `src/lib/auth.ts` | Yes | Yes | Controls `metadataBase`, `sitemap.ts`, `robots.ts` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `src/app/layout.tsx` | **No** | **No** | GA4 script does not load; `trackEvent()` no-ops |
| `NEXT_PUBLIC_STUDIO_LOCATION` | `src/config/site.ts` | **No** | **No** | Falls back to `"India · Serving Global Clients"` (Kota absent) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `src/config/site.ts` | Yes | Yes | Populates `mailto:` and JSON-LD `email` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` / `DISPLAY` | `src/config/site.ts` | Yes | Yes | Populates WhatsApp CTAs (missing from JSON-LD `telephone`) |
| `NEXT_PUBLIC_INSTAGRAM_URL` / `FACEBOOK_URL` / `LINKEDIN_URL` | `src/config/site.ts` | **No** | **No** | Uses fallback placeholder handles (`@nirmanstudio`) |
| `RAZORPAY_*`, `DATABASE_URL`, `POSTGRES_*`, `SMTP_*`, `GOOGLE_CLIENT_*`, `BETTER_AUTH_*`, `ADMIN_EMAILS`, `ENQUIRY_*` | Server routes / libs | Server-only | Server-only | Backend auth, DB, mail, payments (properly server-isolated) |
