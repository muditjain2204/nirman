# Nirman Studio — Keyword-to-Page Mapping & Proposed Metadata (Phase 1 Plan)

- **Prepared Date:** 2026-12-07
- **Branch:** `seo/phase-0-1`
- **Status:** **Proposed — awaiting owner review & approval before any code changes**
- **Canonical Base:** `https://nirmanstudio.app` (`metadataBase`)
- **Open Graph Locale Target:** `en_IN`

---

## 1. Anti-Cannibalization Architecture

| Topic Cluster | Canonical Owner Page | Distinct Role vs. Other Pages |
| --- | --- | --- |
| Brand + Digital Creative & Web Development Agency (India) | `/` (Homepage) | Agency identity, full capability overview, portfolio highlight, process, FAQ |
| Full Service Directory (Web + Social Overview) | `/services` | Hub comparing all 6 services side by side |
| Multi-Page Business Websites & E-Commerce Integrations | `/services/business-website-development` | Payment gateway, shipping/delivery, multi-page business & e-commerce execution |
| Landing Pages & Shop/Showroom Digital Identity | `/services/landing-page-development` | Single-page / showroom showcases, product highlights, fast campaign launches |
| Website Redesign & Modernization | `/services/website-redesign` | Auditing, UX overhaul, speed polish, safe URL migration for outdated sites |
| Instagram Account Setup & Reel Production | `/services/instagram-management` | On-site reel shoots, 5–6 edited reels/month, IG business setup |
| Facebook Business Page & Consistent Posting | `/services/facebook-management` | Monthly FB schedules, business details/offers, community reach |
| Social Media Graphic Design & Content Systems | `/services/social-media-creative-design` | Carousels, campaign banners, visual branding kits |
| Portfolio Showcase Hub | `/work` | Filterable gallery of all 9 live shipped websites & AI apps |
| Individual Case Studies (9 routes) | `/work/[slug]` | Industry/vertical-specific proof (`saree ecommerce`, `jewellery landing page`, etc.) |
| Transparent Pricing & Cost Breakdowns (4 routes) | `/pricing/[slug]` | Commercial-cost & package-tier intent (`₹10,000 Starter`, `₹25,000+ Business`, `Custom`, `3-Month Offer`) |
| Agency Story, Team Accountability & Location | `/about` | Agency positioning, workflow transparency, industries served, Indian market focus |
| Project Quote, Enquiry Form & Tracker | `/contact` | Conversion hub (`WhatsApp`, email, scoped brief form, status tracker) |
| Private / Transactional Routes | `/checkout`, `/sign-in`, `/sign-up`, `/portal` | **`noindex, nofollow`**; removed from `sitemap.xml`; `/checkout`, `/sign-in`, `/sign-up` remain crawlable in `robots.txt` until de-indexed |

---

## 2. Proposed Metadata & On-Page Plan for Every Indexable Page

> Note: Where **Kota** is shown in `{Kota note}` brackets below, it will only be included if the owner confirms Nirman Studio explicitly targets Kota / Rajasthan in public copy.

### 2.1 Static Public Pages (7 Routes)

| Route & Canonical | Primary Keyword / Secondary Keywords | Search & Geo Intent | Proposed `<title>` *(Next.js template or `title.absolute`)* | Proposed Meta Description *(target 135–158 chars)* | Proposed `<h1>` | Proposed Content & Internal Linking Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `/` (`https://nirmanstudio.app/`) | **Primary:** `website development agency India`<br>**Secondary:** `business website development`, `landing page design`, `social media creative studio` *(+ `Kota, Rajasthan` if confirmed)* | Commercial + Branded / Pan-India *(+ Kota if confirmed)* | **Absolute:** `Nirman Studio \| Business Website Development & Creative Agency` *(64 chars)* | `Nirman Studio builds high-converting business websites, bespoke landing pages, e-commerce stores & social brand systems for growing brands in India.` *(147 chars)* | Keep visual structure intact; refine subheadline/H1 naturally: `Your Business Deserves a High-Converting Digital Presence.` (preserve electric-blue highlight + visual sizing) | Keep existing hero design & animations untouched; naturally mention website development, landing pages, and transparent INR packages in hero subtitle; ensure all 9 FAQ answers render in SSR HTML (**no `FAQPage` JSON-LD**); add `WebSite` JSON-LD. |
| `/services` (`https://nirmanstudio.app/services`) | **Primary:** `website development and digital services`<br>**Secondary:** `business web design India`, `social media management services` | Commercial Investigation / Pan-India | `Website Development & Social Media Services \| Nirman Studio` | `Explore Nirman Studio services: business websites with payment & shipping, showroom landing pages, website redesigns, Instagram reels & Facebook management.` *(154 chars)* | `Website development & social services built to convert.` | Add `BreadcrumbList` (`Home -> Services`); strengthen internal links to `/pricing/starter-website` & `/pricing/business-website`. |
| `/work` (`https://nirmanstudio.app/work`) | **Primary:** `website design and development portfolio`<br>**Secondary:** `ecommerce website examples India`, `landing page portfolio` | Commercial Proof / Pan-India | `Website & Landing Page Portfolio \| Nirman Studio` | `Browse live websites, payment-ready e-commerce stores, bespoke landing pages, and software builds crafted by Nirman Studio for growing brands.` *(144 chars)* | `Shipped websites, landing pages & live digital products.` | Add `BreadcrumbList` (`Home -> Our Work`); keep category filter tabs; ensure descriptive `alt` text on every card image. |
| `/about` (`https://nirmanstudio.app/about`) | **Primary:** `about Nirman Studio digital agency`<br>**Secondary:** `custom web development studio India` *(+ Kota service focus if confirmed)* | Navigational & Trust / India *(+ Kota if confirmed)* | `About Nirman Studio \| Digital Creative & Web Agency` | `Meet Nirman Studio—an independent web development and social design studio helping Indian businesses build clear, fast, enquiry-driven websites.` *(147 chars)* | Keep headline + clarity: `An independent digital agency built on craft: We Build. You Grow.` | Add an authentic concise paragraph describing who we serve across India *(and Kota/Rajasthan only if owner-confirmed)*, transparent pricing, and real capabilities; add `BreadcrumbList`; address placeholder testimonials per owner decision. |
| `/contact` (`https://nirmanstudio.app/contact`) | **Primary:** `contact website development agency quote`<br>**Secondary:** `hire web developer India`, `request website quote` | Transactional / India *(+ Kota if confirmed)* | `Contact & Request a Website Quote \| Nirman Studio` | `Start a business website, landing page, redesign, or Instagram reel retainer with Nirman Studio. Get a clear scope, timeline & quote via WhatsApp or form.` *(156 chars)* | `Let's scope and plan your next digital milestone.` | Update location label cleanly once owner confirms (`Kota, Rajasthan` vs `India · Serving Global Clients`); add `BreadcrumbList`. |
| `/privacy-policy` (`https://nirmanstudio.app/privacy-policy`) | **Primary:** `Nirman Studio privacy policy` | Legal / Informational | `Privacy Policy \| Nirman Studio` | `Read how Nirman Studio collects, secures, and uses enquiry, client portal, and Razorpay checkout details responsibly on nirmanstudio.app.` *(139 chars)* | `Privacy Policy` *(keep)* | Add canonical `/privacy-policy`, unique OG metadata, and `BreadcrumbList`; note Razorpay & portal confidentiality accurately if helpful. |
| `/terms` (`https://nirmanstudio.app/terms`) | **Primary:** `Nirman Studio terms and conditions` | Legal / Informational | `Terms & Conditions \| Nirman Studio` | `Review Nirman Studio project scope guidelines, milestone ownership terms, portfolio showcase disclosures, and client engagement policies.` *(139 chars)* | `Terms & Conditions` *(keep)* | Add canonical `/terms`, unique OG metadata, and `BreadcrumbList`. |

---

### 2.2 Dynamic Service Pages (`/services/[slug]` — 6 Routes)

All 6 routes receive `canonical: "/services/${slug}"`, unique `openGraph` (`en_IN`) + `twitter`, `BreadcrumbList` (`Home -> Services -> Service`), and `Service` JSON-LD using owner-confirmed `areaServed`.

| URL | Primary Keyword / Secondary Keywords | Proposed `<title>` | Proposed Meta Description *(~140–156 chars)* | Proposed `<h1>` & Content Enhancements |
| --- | --- | --- | --- | --- |
| `/services/business-website-development` | **Primary:** `business website development services India`<br>**Secondary:** `ecommerce website development`, `website with payment gateway` | `Business & E-Commerce Website Development \| Nirman Studio` | `Custom multi-page business & e-commerce websites in India with Razorpay/payment gateway, shipping integration, WhatsApp lead flows & on-page SEO.` *(146 chars)* | Keep `Business Website Development`; add internal link to `/work/maa-laxmi-store` (live e-commerce + payment proof) & `/pricing/business-website`. |
| `/services/landing-page-development` | **Primary:** `landing page design services India`<br>**Secondary:** `showroom landing page website`, `product showcase page` | `Landing Page Design & Development Services \| Nirman Studio` | `Mobile-first business & showroom landing pages built to drive WhatsApp leads and enquiries—complete with visuals, product highlights & fast load speed.` *(152 chars)* | Keep `Landing Page Design & Development`; link to `/work/kanak-fine-jewels` / `/work/lakkadhaara-furniture` & `/pricing/starter-website`. |
| `/services/website-redesign` | **Primary:** `website redesign services India`<br>**Secondary:** `modernize business website`, `website UX speed revamp` | `Website Redesign Services \| Nirman Studio` | `Upgrade outdated or slow websites into sharp, mobile-first digital experiences with clean UI redesign, faster Core Web Vitals & safe URL redirects.` *(146 chars)* | Keep `Website Redesign`; highlight URL preservation (`301/308` migration) & enquiry conversion focus. |
| `/services/instagram-management` | **Primary:** `Instagram management for businesses`<br>**Secondary:** `Instagram reel shoot service`, `Instagram marketing agency` | `Instagram Management & Reel Shoots for Businesses \| Nirman Studio` | `Complete Instagram Business account setup, on-site showroom reel shoots, editing & 5–6 scheduled monthly reels to grow customer trust and enquiries.` *(149 chars)* | Keep `Instagram Management`; link to `/pricing/growth-3-month-extension` (3-Month Growth Offer). |
| `/services/facebook-management` | **Primary:** `Facebook marketing and page management`<br>**Secondary:** `Facebook business page management India` | `Facebook Marketing & Page Management Services \| Nirman Studio` | `Keep your Facebook business page active with planned posts, consistent visuals, offer announcements & cross-platform calendar alignment.` *(139 chars)* | Keep `Facebook Management`; cross-link to `/services/instagram-management` & `/services/social-media-creative-design`. |
| `/services/social-media-creative-design` | **Primary:** `social media creative design services`<br>**Secondary:** `social media post and carousel design agency` | `Social Media Content & Creative Design \| Nirman Studio` | `Scroll-stopping Instagram posts, informative carousels, promotional campaign banners & cohesive brand creative kits tailored for Indian businesses.` *(146 chars)* | Keep `Social Media Content & Creative Design`; cross-link to `/pricing/growth-3-month-extension`. |

---

### 2.3 Dynamic Pricing Pages (`/pricing/[slug]` — 4 Routes)

All 4 routes receive `canonical: "/pricing/${slug}"`, unique `openGraph` (`en_IN`) + `twitter`, and `BreadcrumbList` (`Home -> Packages -> Package`). Pricing pages target cost/package-intent queries cleanly without duplicating `/services/*` service keywords.

| URL | Primary Keyword / Secondary Keywords | Proposed `<title>` | Proposed Meta Description *(~135–156 chars)* | Proposed `<h1>` & Content Enhancements |
| --- | --- | --- | --- | --- |
| `/pricing/starter-website` | **Primary:** `starter website package ₹10000 India`<br>**Secondary:** `affordable landing page website cost` | `Starter Website Package (₹10,000) \| Nirman Studio` | `Launch a custom mobile-responsive shop or showroom landing page starting at ₹10,000—with location showcase, gallery, product highlights & WhatsApp CTA.` *(152 chars)* | Keep `Starter Website`; surface timeline (1–2 weeks) & clear link to `/services/landing-page-development`. |
| `/pricing/business-website` | **Primary:** `website development cost in India`<br>**Secondary:** `business website package ₹25000`, `ecommerce website pricing India` | `Business Website Package & Cost (₹25,000+) \| Nirman Studio` | `Complete multi-page business & e-commerce website package starting at ₹25,000+—including online payments, shipping workflow, WhatsApp & on-page SEO.` *(150 chars)* | Keep `Business Website`; clarify transparent milestone breakdown & link to `/services/business-website-development`. |
| `/pricing/custom-digital-experience` | **Primary:** `custom website development quote`<br>**Secondary:** `bespoke web app development agency` | `Custom Website & Software Build Quote \| Nirman Studio` | `Scope a custom multi-page website, interactive digital product, or tailored web platform with transparent milestones, dedicated UI & direct founder support.` *(153 chars)* | Keep `Custom Build`; cross-link to `/work/smartroad-ai` & `/contact`. |
| `/pricing/growth-3-month-extension` | **Primary:** `3 month social media and website package`<br>**Secondary:** `Instagram reels and website maintenance bundle` | `3-Month Growth Offer — Marketing & Web Care \| Nirman Studio` | `Get 3 months of Instagram & Facebook growth (with reel shoots) at the 2-month price plus 3 months of free website updates when bundled with a site build.` *(153 chars)* | Keep `3-Month Growth Offer`; cross-link to `/services/instagram-management` & `/services/facebook-management`. |

---

### 2.4 Dynamic Portfolio Case Studies (`/work/[slug]` — 9 Routes)

All 9 routes receive `canonical: "/work/${slug}"`, unique `openGraph` (`en_IN`) preserving each project's `heroImage` (instead of defaulting to homepage `work-website-showcase.jpg`!), matching `twitter` card, descriptive image `alt` attributes, and `BreadcrumbList` (`Home -> Our Work -> Project Title`).

| URL | Primary Niche Keyword Focus | Proposed `<title>` | Proposed Meta Description *(trimmed/enriched to 135–156 chars)* |
| --- | --- | --- | --- |
| `/work/maa-laxmi-store` | `Indian saree ecommerce website case study` | `MAA LAXMI — Saree E-Commerce & Payment Build \| Nirman Studio` | `Custom Next.js e-commerce store built for MAA LAXMI featuring Banarasi, Silk & Kanjivaram catalogs, shopping cart & online checkout integration.` *(146 chars)* |
| `/work/kanak-fine-jewels` | `luxury jewellery landing page design` | `KANAK Fine Jewels — Jewellery Landing Page \| Nirman Studio` | `Editorial luxury jewellery landing page crafted for KANAK Fine Jewels to showcase certified solitaires, bridal heirlooms & private appointment leads.` *(150 chars)* |
| `/work/sugandh-parfumerie` | `fragrance brand landing page design` | `SUGANDH — Luxury Perfume Landing Page \| Nirman Studio` | `Sensory luxury perfume landing page for SUGANDH highlighting Indian botanicals, saffron & fragrance notes with editorial dark-gold art direction.` *(146 chars)* |
| `/work/vastraa-couture` | `fashion clothing brand landing page` | `VASTRAA — Fashion & Clothing Landing Page \| Nirman Studio` | `Interactive fashion lookbook landing page built for VASTRAA to present ready-made collections, silhouette craft & showroom enquiries smoothly.` *(143 chars)* |
| `/work/nirman-architectural-residences` | `luxury real estate architecture website` | `Nirman Architectural Residences — Real Estate Website \| Nirman Studio` | `Editorial architectural real estate website showcasing floor plans, spatial imagery & qualified buyer consultation pathways for luxury residences.` *(147 chars)* |
| `/work/smartroad-ai` | `civic tech software web application` | `SmartRoad AI — Civic Tech Software Platform \| Nirman Studio` | `Full-stack civic infrastructure web platform designed and built for SmartRoad AI with real-time operational clarity and responsive interface craft.` *(146 chars)* |
| `/work/lakkadhaara-furniture` | `handcrafted wood furniture landing page` | `Lakkadhaara — Handcrafted Furniture Showcase \| Nirman Studio` | `Bespoke landing page built for Lakkadhaara Furniture highlighting solid wood craftsmanship, product storytelling & direct showroom enquiries.` *(142 chars)* |
| `/work/omegleplus` | `real-time video communication web app` | `OmeglePlus — Real-Time Video Discovery App \| Nirman Studio` | `Instant live video and text discovery software web app engineered for OmeglePlus with clean onboarding, responsive layout & fast interaction flow.` *(148 chars)* |
| `/work/voice-interview-ai` | `AI voice interview web application` | `VoiceInterview AI — EdTech AI Voice Platform \| Nirman Studio` | `Conversational AI voice interview web application built for EdTech practice workflows with structured feedback UI and fast browser interaction.` *(145 chars)* |

---

### 2.5 Non-Indexable Transactional & Auth Routes (4 Routes)

| URL | Proposed `robots` Directive | Proposed `<title>` (UX only) | `sitemap.xml` Inclusion | `robots.txt` Rule |
| --- | --- | --- | --- | --- |
| `/checkout` | `index: false, follow: false` | `Book & Pay Online \| Nirman Studio` | **Remove** | Keep **crawlable** (do not `Disallow`) so crawlers process `noindex` |
| `/sign-in` | `index: false, follow: false` | `Client Sign In \| Nirman Studio` | Excluded | Keep **crawlable** so crawlers process `noindex` |
| `/sign-up` | `index: false, follow: false` | `Create Client Account \| Nirman Studio` | Excluded | Keep **crawlable** so crawlers process `noindex` |
| `/portal` | `index: false, follow: false` | `Client Portal \| Nirman Studio` | Excluded | Disallow `/portal/` once auth protection & `noindex` confirmed |
