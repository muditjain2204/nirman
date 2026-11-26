export type ServiceStatus = "active" | "planned";
export type ServiceCategory = "web" | "social";
export type ServiceCardTone = "ivory" | "orange";

export interface ServiceItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  status: ServiceStatus;
  tone: ServiceCardTone;
  tagline: string;
  shortDescription: string;
  overview: string;
  deliverables: string[];
  idealFor: string[];
  timeline: string;
  processFocus: string;
}

/**
 * Core service registry.
 * Architecture supports future service modules (`status: "planned"`), such as SEO,
 * GEO, E-commerce, Shopify, Digital Marketing, and Business Automation, without
 * exposing unavailable services prematurely in public UI.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "business-website-development",
    slug: "business-website-development",
    index: "01",
    title: "Business Website Development",
    shortTitle: "Business Websites",
    category: "web",
    status: "active",
    tone: "ivory",
    tagline: "Credible, mobile-first digital homes engineered to turn visitors into enquiries.",
    shortDescription:
      "Custom multi-page websites structured around your brand positioning, customer clarity, and enquiry conversion.",
    overview:
      "Your website is often the first serious impression a customer forms of your business. We architect, design, and build responsive business websites from scratch—combining editorial visual clarity, intuitive navigation, fast load performance, and frictionless enquiry pathways.",
    deliverables: [
      "Custom UI/UX architecture & visual design",
      "Responsive desktop, tablet & mobile build",
      "Enquiry forms & WhatsApp integration",
      "Technical on-page SEO foundation & metadata",
    ],
    idealFor: [
      "Growing SMBs establishing credibility",
      "Service firms & clinics needing direct enquiries",
      "B2B & manufacturing companies modernizing presence",
    ],
    timeline: "2 – 4 weeks depending on scope",
    processFocus: "Discovery → Wireframe & Art Direction → Clean Build → QA & Launch",
  },
  {
    id: "landing-page-development",
    slug: "landing-page-development",
    index: "02",
    title: "Landing Page Design & Development",
    shortTitle: "Landing Pages",
    category: "web",
    status: "active",
    tone: "orange",
    tagline: "High-focus campaign and launch pages designed for clear storytelling and decisive action.",
    shortDescription:
      "Conversion-focused single pages crafted for product launches, paid campaigns, and high-intent offers.",
    overview:
      "When traffic arrives from ads, referrals, or a launch campaign, generic homepages leak attention. We build tightly sequenced landing pages with clear hierarchy, persuasive copy structure, mobile ergonomics, and direct lead capture.",
    deliverables: [
      "Narrative & conversion section flow",
      "Custom hero mockups & brand graphics",
      "Speed-optimized, low-CLS implementation",
      "Lead form, tracking hooks & WhatsApp CTA",
    ],
    idealFor: [
      "Product launches & seasonal promotions",
      "Paid search or social ad campaigns",
      "Founders validating a flagship service offer",
    ],
    timeline: "1 – 2 weeks",
    processFocus: "Offer Framing → Persuasive Layout → Responsive Build → Launch",
  },
  {
    id: "website-redesign",
    slug: "website-redesign",
    index: "03",
    title: "Website Redesign",
    shortTitle: "Website Redesign",
    category: "web",
    status: "active",
    tone: "ivory",
    tagline: "Transform outdated, slow, or generic websites into sharp contemporary brand experiences.",
    shortDescription:
      "Complete visual, structural, and mobile overhaul for existing sites that no longer reflect your quality.",
    overview:
      "Many established businesses outgrow their early websites. We audit where your current site loses visitor trust—cluttered layouts, dated visuals, slow pages, or weak mobile journeys—and rebuild it into a modern, cohesive experience without losing your brand equity.",
    deliverables: [
      "UX & content hierarchy audit",
      "Modern visual system & typography upgrade",
      "Clean responsive codebase & speed polish",
      "URL redirect mapping & clean migration",
    ],
    idealFor: [
      "Established brands with dated 3–5 year old sites",
      "Businesses shifting toward higher-value clients",
      "Sites struggling on mobile screens",
    ],
    timeline: "2 – 4 weeks",
    processFocus: "Audit → Repositioning & Design → Rebuild → Safe Cutover",
  },
  {
    id: "instagram-management",
    slug: "instagram-management",
    index: "04",
    title: "Instagram Management",
    shortTitle: "Instagram Management",
    category: "social",
    status: "active",
    tone: "ivory",
    tagline: "Consistent visual presence, intentional grid curation, and editorial storytelling for Instagram.",
    shortDescription:
      "End-to-end content planning, cohesive feed design, caption copywriting, and profile optimization.",
    overview:
      "An active, well-directed Instagram profile reinforces trust alongside your website. We manage your monthly calendar, craft cohesive visual posts, carousels, and story assets aligned with your brand language, and keep publishing steady and intentional.",
    deliverables: [
      "Monthly content calendar & visual themes",
      "Cohesive feed posts, carousels & story kits",
      "Brand-aligned captions & bio optimization",
      "Consistent publishing workflow & review cycle",
    ],
    idealFor: [
      "Cafes, restaurants & hospitality brands",
      "Fashion, lifestyle & boutique retail",
      "Studios, clinics & founder-led businesses",
    ],
    timeline: "Monthly retainer",
    processFocus: "Brand Audit → Monthly Calendar → Creative Production → Publish",
  },
  {
    id: "facebook-management",
    slug: "facebook-management",
    index: "05",
    title: "Facebook Management",
    shortTitle: "Facebook Management",
    category: "social",
    status: "active",
    tone: "orange",
    tagline: "Dependable community presence and brand-consistent business page management on Facebook.",
    shortDescription:
      "Structured page branding, regular visual updates, and clear business messaging for local & regional trust.",
    overview:
      "For many local, service, and B2C audiences, your Facebook Page serves as an active storefront and credibility check. We maintain clean visual consistency, informative posts, and aligned call-to-actions linking directly to your website or WhatsApp.",
    deliverables: [
      "Page layout, cover & brand positioning polish",
      "Scheduled brand & informational posts",
      "Cross-platform creative adaptation",
      "Clear website & enquiry CTA alignment",
    ],
    idealFor: [
      "Clinics, coaching centers & local services",
      "Real estate & hospitality businesses",
      "Businesses building steady community trust",
    ],
    timeline: "Monthly retainer",
    processFocus: "Page Setup → Editorial Planning → Asset Adaptation → Cadence",
  },
  {
    id: "social-media-creative-design",
    slug: "social-media-creative-design",
    index: "06",
    title: "Social Media Content & Creative Design",
    shortTitle: "Social Creative Design",
    category: "social",
    status: "active",
    tone: "ivory",
    tagline: "Distinctive graphic systems, campaign templates, and art-directed social visuals.",
    shortDescription:
      "Bespoke carousels, launch visuals, and reusable template systems built for teams who post in-house.",
    overview:
      "Need sharp, art-directed creative assets without full monthly management? We design tailored social media creative kits—typography systems, promotional graphics, multi-slide carousels, and reusable layout frameworks—so every post feels unmistakably yours.",
    deliverables: [
      "Bespoke social visual identity & layout rules",
      "Campaign launch graphics & carousel packs",
      "Editable template suites for internal teams",
      "Typography & brand color usage guidelines",
    ],
    idealFor: [
      "Brands running internal marketing teams",
      "Product launches & festive/seasonal campaigns",
      "Agencies needing creative design support",
    ],
    timeline: "1 – 2 weeks per kit / ongoing sprint",
    processFocus: "Visual Direction → Grid & Typography → Asset Pack → Handoff",
  },
];

export const ACTIVE_SERVICES = SERVICES.filter((service) => service.status === "active");

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ACTIVE_SERVICES.find((service) => service.slug === slug);
}
