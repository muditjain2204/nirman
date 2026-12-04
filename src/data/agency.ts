export interface TrustPoint {
  index: string;
  title: string;
  description: string;
}

export interface WhyChoosePoint {
  number: string;
  title: string;
  summary: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverableNote: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  code: string;
  description: string;
  focus: string;
}

export interface PackageFeatureGroup {
  heading: string;
  items: string[];
}

export interface ThreeMonthPhase {
  month: string;
  modLimit: string;
  marketing: string;
  note: string;
}

export interface PackageTier {
  id: string;
  slug: string;
  name: string;
  packTitle: string;
  badge: string;
  shortAmount: string;
  startingPrice: string;
  priceNote: string;
  pagesScope: string;
  timeline: string;
  support: string;
  description: string;
  extendsFrom?: string;
  deliverables: string[];
  featureGroups: PackageFeatureGroup[];
  offerCallout?: {
    badge: string;
    text: string;
  };
  highlighted?: boolean;
  ctaLabel: string;
}

export interface PackComparisonRow {
  feature: string;
  starter: string;
  business: string;
  custom: string;
  extension: string;
}

export const TRUST_POINTS: TrustPoint[] = [
  {
    index: "01",
    title: "Designed around your business goals",
    description:
      "Every page layout, headline, and button is structured to clarify your offer and encourage customer enquiries.",
  },
  {
    index: "02",
    title: "Mobile-first experiences",
    description:
      "Designed first for the small screens where most of your customers browse, tap WhatsApp, and submit enquiries.",
  },
  {
    index: "03",
    title: "Direct communication",
    description:
      "Work directly with the people designing and building your project—no bloated layers or slow handoffs.",
  },
  {
    index: "04",
    title: "Transparent project pricing",
    description:
      "Clear scope breakdowns, written deliverables, and honest timelines before any work begins.",
  },
  {
    index: "05",
    title: "Performance-focused development",
    description:
      "Lightweight semantic code, crisp image optimization, and thoughtful motion without sluggish bloat.",
  },
  {
    index: "06",
    title: "Reliable post-launch support",
    description:
      "Guided handover, launch verification, and dependable ongoing support when your business evolves.",
  },
];

export const WHITE_LABEL_POINTS = [
  {
    title: "White-label development",
    description:
      "Clean, well-structured websites and landing pages delivered seamlessly under your agency's banner.",
  },
  {
    title: "Flexible project collaboration",
    description:
      "Plug Nirman Studio into your workflow per project, campaign sprint, or overflow capacity.",
  },
  {
    title: "Reliable delivery",
    description:
      "Predictable milestone check-ins, responsive QA across devices, and clean production handoff.",
  },
  {
    title: "Confidential client handling",
    description:
      "Strict NDA-ready discretion—your client relationships stay 100% yours at every stage.",
  },
];

export const WHY_CHOOSE_POINTS: WhyChoosePoint[] = [
  {
    number: "01",
    title: "Business-first approach",
    summary:
      "We start with who your buyers are and what makes them enquire—not arbitrary visual trends.",
  },
  {
    number: "02",
    title: "Original design, never generic templates",
    summary:
      "Your business deserves an identity composed from scratch rather than a recycled theme everyone recognizes.",
  },
  {
    number: "03",
    title: "Responsive across every screen",
    summary:
      "Carefully calibrated typography, spacing, and interactive states from 360px smartphones to wide studio displays.",
  },
  {
    number: "04",
    title: "Clear communication at every step",
    summary:
      "Structured feedback checkpoints and plain-language updates so you always know where your project stands.",
  },
  {
    number: "05",
    title: "Transparent scope and pricing",
    summary:
      "Defined deliverables, realistic milestones, and fixed quotes agreed upfront with zero surprise add-ons.",
  },
  {
    number: "06",
    title: "Full ownership of delivered assets",
    summary:
      "You retain complete ownership of your domain, codebase, creative assets, and accounts upon completion.",
  },
  {
    number: "07",
    title: "Built for enquiries and conversions",
    summary:
      "Strategic CTA placement, WhatsApp shortcuts, and frictionless enquiry forms engineered for real leads.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Understand your business model, target audience, service priorities, requirements, and growth objectives.",
    deliverableNote: "Project brief & scope alignment",
  },
  {
    step: "02",
    title: "Strategy & Design",
    description:
      "Prepare the visual direction, information hierarchy, page structure, and bespoke UI design.",
    deliverableNote: "Visual concept & layout approval",
  },
  {
    step: "03",
    title: "Development",
    description:
      "Build the website cleanly, integrate enquiry forms and WhatsApp touchpoints, and test across devices.",
    deliverableNote: "Responsive staging build & QA",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "Deploy to production, verify SEO metadata and speed checks, and provide dependable post-launch assistance.",
    deliverableNote: "Go-live & ongoing care",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "fashion-clothing",
    name: "Fashion & Clothing",
    code: "IND—01",
    description:
      "Lookbook-grade landing pages and cohesive Instagram visual systems that showcase craft and silhouette.",
    focus: "Visual storytelling & studio booking",
  },
  {
    id: "restaurants-cafes",
    name: "Restaurants & Cafes",
    code: "IND—02",
    description:
      "Mobile-first digital menus, location discovery, table enquiries, and appetite-driven social feeds.",
    focus: "Instant mobile clarity & bookings",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    code: "IND—03",
    description:
      "High-intent property landing pages built around floor plans, neighborhood context, and site-visit leads.",
    focus: "Qualified buyer enquiries",
  },
  {
    id: "healthcare-clinics",
    name: "Healthcare & Clinics",
    code: "IND—04",
    description:
      "Calm, reassuring websites making doctor credentials, treatments, and appointment requests effortless.",
    focus: "Patient trust & accessibility",
  },
  {
    id: "education-coaching",
    name: "Education & Coaching",
    code: "IND—05",
    description:
      "Clear program breakdowns, batch schedules, and structured admission enquiry pages for institutes and mentors.",
    focus: "Course clarity & student signups",
  },
  {
    id: "retail-d2c",
    name: "Retail & D2C Brands",
    code: "IND—06",
    description:
      "Campaign landing pages and consistent Instagram & Facebook creative suites that strengthen brand recall.",
    focus: "Brand consistency & campaign launch",
  },
  {
    id: "manufacturing-b2b",
    name: "Manufacturing & B2B",
    code: "IND—07",
    description:
      "Credible digital company profiles presenting capabilities, specifications, and streamlined RFQ forms.",
    focus: "Procurement trust & RFQ leads",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    code: "IND—08",
    description:
      "Refined digital presence for consultants, architects, legal advisors, and independent service firms.",
    focus: "Authority & consultation bookings",
  },
];

export const PREMIUM_THREE_MONTH_PHASES: ThreeMonthPhase[] = [
  {
    month: "Month 01",
    modLimit: "Unlimited Website Modifications",
    marketing: "On-site showroom shoots & ~7 pro reels published across IG, FB & X",
    note: "Full launch refinements + zero extra maintenance fees",
  },
  {
    month: "Month 02",
    modLimit: "Up to 5 Website Modifications",
    marketing: "New arrival & featured product reels (~6–7 reels published)",
    note: "Content updates & agreed edits included free",
  },
  {
    month: "Month 03",
    modLimit: "Up to 5 Website Modifications",
    marketing: "Sustained promotional reels (~6–7 reels · ~20 total across 3 months)",
    note: "Completes 3 full months of free updates & marketing",
  },
];

export const PRICING_PACKAGES: PackageTier[] = [
  {
    id: "starter-website",
    slug: "starter-website",
    name: "Starter Website",
    packTitle: "Starter Pack – Build Your Digital Presence",
    badge: "01 · Starter Pack",
    shortAmount: "₹10,000",
    startingPrice: "From ₹10,000",
    priceNote: "Final pricing determined by exact scope & content volume.",
    pagesScope: "1 – 3 custom pages or high-focus landing page",
    timeline: "Approx. 1 – 2 weeks",
    support: "Post-launch handover + 2 weeks stabilization support",
    description:
      "Helps local shops, retailers, and showrooms establish their digital presence and attract customers online with Instagram, Facebook, and a Business Landing Page.",
    deliverables: [
      "Original custom UI design (zero generic templates)",
      "Responsive mobile, tablet & desktop layout",
      "Enquiry form & direct WhatsApp integration",
      "On-page SEO essentials & fast asset loading",
      "2 structured revision rounds included",
    ],
    featureGroups: [
      {
        heading: "1. Instagram Management",
        items: [
          "Instagram business account setup (if not already active)",
          "On-site shop/showroom video shooting & reel editing",
          "~5–6 reels/month (Week 1: 2 reels; following weeks: 1/week)",
        ],
      },
      {
        heading: "2. Facebook Management",
        items: [
          "Facebook business page creation (if required)",
          "On-site shop/showroom video shooting & promotional editing",
          "Regular social media publishing & page management",
        ],
      },
      {
        heading: "3. Business Landing Page",
        items: [
          "Shop/showroom address, photos, videos & contact info",
          "Product or upcoming product listings (if requested)",
          "Optional payment integration (extra charge) & monthly care plans",
        ],
      },
    ],
    offerCallout: {
      badge: "3-Month Upgrade Option",
      text: "Extend with our 3-Month Growth Offer to get 3 months of marketing (~20 reels) for the price of 2 months plus 3 months of free website updates.",
    },
    ctaLabel: "Request Starter Quote",
  },
  {
    id: "business-website",
    slug: "business-website",
    name: "Business Website",
    packTitle: "Business Pack – Complete Digital Business Presence",
    badge: "02 · Most Popular",
    shortAmount: "₹25,000+",
    startingPrice: "Custom Scope · ₹25,000+",
    priceNote: "Tailored to page count, custom mockups, and integrations.",
    pagesScope: "5 – 8 custom pages (Home, Services, Work, About, Contact)",
    timeline: "Approx. 2 – 4 weeks",
    support: "Guided team walkthrough + 30 days post-launch support",
    description:
      "An extension of the Starter Pack—built for growing businesses ready for complete website development, online payments, shipping, and SEO visibility.",
    extendsFrom: "Includes Everything in Starter Pack +",
    deliverables: [
      "Complete custom brand & layout direction",
      "Interactive portfolio or service showcase architecture",
      "Validated project enquiry form & WhatsApp routing",
      "Open Graph, sitemap, robots & schema metadata",
      "3 structured revision rounds & cross-browser QA",
    ],
    featureGroups: [
      {
        heading: "Additional Business Website Functionalities",
        items: [
          "All Starter Pack services (Instagram, Facebook & Landing Page)",
          "Complete multi-page business website development",
          "Payment gateway integration for direct online payments",
          "Shipping & delivery service integration for order dispatch",
          "One dedicated type of SEO optimization for search visibility",
        ],
      },
    ],
    highlighted: true,
    ctaLabel: "Get Business Quote",
  },
  {
    id: "custom-digital-experience",
    slug: "custom-digital-experience",
    name: "Custom Build",
    packTitle: "Custom Pack – Bespoke Web & Architecture",
    badge: "03 · Tailored Scope",
    shortAmount: "Custom",
    startingPrice: "Scoped by Proposal",
    priceNote: "For bespoke multi-page builds, agency partnerships, or full brand redesigns.",
    pagesScope: "Custom multi-route architecture & portals",
    timeline: "Defined in milestone plan",
    support: "Dedicated technical lead & milestone check-ins",
    description:
      "Tailored architecture for brands, funded startups, and white-label agency partners needing custom web apps, authentication/databases, or complete redesigns.",
    extendsFrom: "Built to Exact Technical & Brand Specifications",
    deliverables: [
      "Bespoke website or full brand website redesign",
      "Custom interactive components & scroll choreography",
      "Authentication, databases, portals & custom API integrations",
      "Scalable content architecture ready for growth",
      "Dedicated project communication & asset handoff",
    ],
    featureGroups: [
      {
        heading: "Bespoke Engineering & Design Scope",
        items: [
          "Full custom architecture scoped around your workflow",
          "White-label friendly delivery for partner agencies",
          "Performance optimization, SEO metadata & Vercel deployment",
        ],
      },
    ],
    ctaLabel: "Discuss Custom Scope",
  },
  {
    id: "growth-3-month-extension",
    slug: "growth-3-month-extension",
    name: "3-Month Growth Offer",
    packTitle: "Extension Pack – Complete Website + 3-Month Campaign",
    badge: "04 · 3-Month Offer",
    shortAmount: "3-Month Offer",
    startingPrice: "3 Months for 2-Month Price",
    priceNote: "Extend any website pack with 3 months of shoots, reels & free website updates.",
    pagesScope: "Complete Business Website + 3-month social & update plan",
    timeline: "3-month active growth campaign",
    support: "3 months free website updates (M1 unlimited, M2–M3 up to 5/mo)",
    description:
      "Extend your website package with our 3-for-2 marketing offer: ~20 promotional reels across Instagram, Facebook & Twitter/X plus 3 full months of free website modifications.",
    extendsFrom: "Includes Complete Website + 3-Month Offer +",
    deliverables: [
      "Everything in Business Pack & Starter Pack included",
      "~20 pro promotional reels shot on-site across 3 months",
      "Cross-publishing on Instagram, Facebook & Twitter/X",
      "Month 1: Unlimited website updates & refinements included",
      "Months 2 & 3: Up to 5 website updates/month with zero care fee",
    ],
    featureGroups: [
      {
        heading: "1. Complete Custom Business Website",
        items: [
          "Everything in Business Pack & Starter Pack included",
          "Payment gateway, shipping, and SEO optimization ready",
        ],
      },
      {
        heading: "2. Extended 3-Month Social Campaign",
        items: [
          "~20 pro promotional reels created & shot on-site at your shop",
          "Published across Instagram, Facebook & Twitter/X over 3 months",
        ],
      },
      {
        heading: "3. Free Updates & Modification Limits (3 Months)",
        items: [
          "Month 1: Unlimited website modifications & changes",
          "Month 2: Up to 5 website modifications included",
          "Month 3: Up to 5 website modifications (no extra maintenance fee)",
        ],
      },
    ],
    offerCallout: {
      badge: "3-for-2 Marketing Offer",
      text: "3 months of marketing across Instagram, Facebook & Twitter/X for the price of 2 months (~20 reels + 3 months free site updates).",
    },
    ctaLabel: "Claim 3-Month Offer",
  },
];

export function getPackageBySlug(slug: string): PackageTier | undefined {
  return PRICING_PACKAGES.find((pkg) => pkg.slug === slug);
}

export const PACK_COMPARISON_ROWS: PackComparisonRow[] = [
  {
    feature: "Instagram Account Setup & Reels",
    starter: "Account setup + on-site shoots (~5–6 reels/mo: Wk 1: 2, Wk 2–4: 1/wk)",
    business: "Included (All Starter Pack Instagram features)",
    custom: "Optional custom social creative kit",
    extension: "3-Month Campaign (~20 reels across 3 months for 2-month price)",
  },
  {
    feature: "Facebook Business Page & Videos",
    starter: "Page setup + on-site promotional shoots & scheduled posts",
    business: "Included (All Starter Pack Facebook features)",
    custom: "Optional page & campaign branding",
    extension: "Included + Cross-distributed across 3-month campaign",
  },
  {
    feature: "Twitter / X Campaign Distribution",
    starter: "—",
    business: "—",
    custom: "Optional",
    extension: "Included (~20 reels distributed on Instagram, Facebook & Twitter/X)",
  },
  {
    feature: "Website Scope",
    starter: "Mobile-responsive Business Landing Page (address, media, products, contact)",
    business: "Complete Business Website Development (5–8 custom pages)",
    custom: "Any bespoke website, redesign, portal or white-label system",
    extension: "Complete Business Website + 3-month active marketing & updates",
  },
  {
    feature: "Payment Gateway Integration",
    starter: "Optional add-on (additional charge)",
    business: "Included on website",
    custom: "Included per architecture scope",
    extension: "Included on website",
  },
  {
    feature: "Shipping & Delivery Integration",
    starter: "—",
    business: "Included for dispatch & deliveries",
    custom: "Included per architecture scope",
    extension: "Included for dispatch & deliveries",
  },
  {
    feature: "SEO Optimization",
    starter: "On-page SEO essentials",
    business: "1 type of dedicated SEO optimization included",
    custom: "Full technical & schema SEO setup",
    extension: "Included + ongoing optimization support",
  },
  {
    feature: "Website Maintenance & Updates",
    starter: "Monthly maintenance & bug fixes (optional monthly care)",
    business: "30 days post-launch support + optional monthly care",
    custom: "Dedicated milestone handover & support plan",
    extension: "3 Months Free Updates (M1: Unlimited, M2: up to 5, M3: up to 5)",
  },
];
