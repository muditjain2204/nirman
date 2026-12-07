export interface DynamicSeoEntry {
  title: string;
  description: string;
  relatedWorkSlug?: string;
  relatedPricingSlug?: string;
  relatedServiceSlug?: string;
}

export const SERVICE_SEO_MAP: Record<string, DynamicSeoEntry> = {
  "business-website-development": {
    title: "Business & E-Commerce Website Development",
    description:
      "Custom multi-page business & e-commerce websites in India with Razorpay/payment gateway, shipping integration, WhatsApp lead flows & on-page SEO.",
    relatedWorkSlug: "maa-laxmi-store",
    relatedPricingSlug: "business-website",
  },
  "landing-page-development": {
    title: "Landing Page Design & Development Services",
    description:
      "Mobile-first business & showroom landing pages built to drive WhatsApp leads and enquiries—complete with visuals, product highlights & fast load speed.",
    relatedWorkSlug: "kanak-fine-jewels",
    relatedPricingSlug: "starter-website",
  },
  "website-redesign": {
    title: "Website Redesign Services",
    description:
      "Upgrade outdated or slow websites into sharp, mobile-first digital experiences with clean UI redesign, faster Core Web Vitals & safe URL redirects.",
    relatedWorkSlug: "lakkadhaara-furniture",
    relatedPricingSlug: "business-website",
  },
  "instagram-management": {
    title: "Instagram Management & Reel Shoots for Businesses",
    description:
      "Complete Instagram Business account setup, on-site showroom reel shoots, editing & 5–6 scheduled monthly reels to grow customer trust and enquiries.",
    relatedPricingSlug: "growth-3-month-extension",
  },
  "facebook-management": {
    title: "Facebook Marketing & Page Management Services",
    description:
      "Keep your Facebook business page active with planned posts, consistent visuals, offer announcements & cross-platform calendar alignment.",
    relatedPricingSlug: "growth-3-month-extension",
  },
  "social-media-creative-design": {
    title: "Social Media Content & Creative Design",
    description:
      "Scroll-stopping Instagram posts, informative carousels, promotional campaign banners & cohesive brand creative kits tailored for Indian businesses.",
    relatedPricingSlug: "growth-3-month-extension",
  },
};

export const PRICING_SEO_MAP: Record<string, DynamicSeoEntry> = {
  "starter-website": {
    title: "Starter Website Package (₹10,000)",
    description:
      "Launch a custom mobile-responsive shop or showroom landing page starting at ₹10,000—with location showcase, gallery, product highlights & WhatsApp CTA.",
    relatedServiceSlug: "landing-page-development",
  },
  "business-website": {
    title: "Business Website Package & Cost (₹25,000+)",
    description:
      "Complete multi-page business & e-commerce website package starting at ₹25,000+—including online payments, shipping workflow, WhatsApp & on-page SEO.",
    relatedServiceSlug: "business-website-development",
  },
  "custom-digital-experience": {
    title: "Custom Website & Software Build Quote",
    description:
      "Scope a custom multi-page website, interactive digital product, or tailored web platform with transparent milestones, dedicated UI & direct founder support.",
    relatedServiceSlug: "business-website-development",
  },
  "growth-3-month-extension": {
    title: "3-Month Growth Offer — Marketing & Web Care",
    description:
      "Get 3 months of Instagram & Facebook growth (with reel shoots) at the 2-month price plus 3 months of free website updates when bundled with a site build.",
    relatedServiceSlug: "instagram-management",
  },
};

export const WORK_SEO_MAP: Record<string, DynamicSeoEntry> = {
  "maa-laxmi-store": {
    title: "MAA LAXMI — Saree E-Commerce & Payment Build",
    description:
      "Custom Next.js e-commerce store built for MAA LAXMI featuring Banarasi, Silk & Kanjivaram catalogs, shopping cart & online checkout integration.",
    relatedServiceSlug: "business-website-development",
  },
  "kanak-fine-jewels": {
    title: "KANAK Fine Jewels — Jewellery Landing Page",
    description:
      "Editorial luxury jewellery landing page crafted for KANAK Fine Jewels to showcase certified solitaires, bridal heirlooms & private appointment leads.",
    relatedServiceSlug: "landing-page-development",
  },
  "sugandh-parfumerie": {
    title: "SUGANDH — Luxury Perfume Landing Page",
    description:
      "Sensory luxury perfume landing page for SUGANDH highlighting Indian botanicals, saffron & fragrance notes with editorial dark-gold art direction.",
    relatedServiceSlug: "landing-page-development",
  },
  "vastraa-couture": {
    title: "VASTRAA — Fashion & Clothing Landing Page",
    description:
      "Interactive fashion lookbook landing page built for VASTRAA to present ready-made collections, silhouette craft & showroom enquiries smoothly.",
    relatedServiceSlug: "landing-page-development",
  },
  "nirman-architectural-residences": {
    title: "Nirman Architectural Residences — Real Estate Website",
    description:
      "Editorial architectural real estate website showcasing floor plans, spatial imagery & qualified buyer consultation pathways for luxury residences.",
    relatedServiceSlug: "business-website-development",
  },
  "smartroad-ai": {
    title: "SmartRoad AI — Civic Tech Software Platform",
    description:
      "Full-stack civic infrastructure web platform designed and built for SmartRoad AI with real-time operational clarity and responsive interface craft.",
    relatedServiceSlug: "business-website-development",
  },
  "lakkadhaara-furniture": {
    title: "Lakkadhaara — Handcrafted Furniture Showcase",
    description:
      "Bespoke landing page built for Lakkadhaara Furniture highlighting solid wood craftsmanship, product storytelling & direct showroom enquiries.",
    relatedServiceSlug: "landing-page-development",
  },
  omegleplus: {
    title: "OmeglePlus — Real-Time Video Discovery App",
    description:
      "Instant live video and text discovery software web app engineered for OmeglePlus with clean onboarding, responsive layout & fast interaction flow.",
    relatedServiceSlug: "business-website-development",
  },
  "voice-interview-ai": {
    title: "VoiceInterview AI — EdTech AI Voice Platform",
    description:
      "Conversational AI voice interview web application built for EdTech practice workflows with structured feedback UI and fast browser interaction.",
    relatedServiceSlug: "business-website-development",
  },
};
