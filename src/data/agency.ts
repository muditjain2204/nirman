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

export interface PackageTier {
  id: string;
  name: string;
  badge: string;
  startingPrice: string;
  priceNote: string;
  pagesScope: string;
  timeline: string;
  support: string;
  description: string;
  deliverables: string[];
  highlighted?: boolean;
  ctaLabel: string;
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

export const PRICING_PACKAGES: PackageTier[] = [
  {
    id: "starter-website",
    name: "Starter Website",
    badge: "Essential Launch",
    startingPrice: "From ₹20,000",
    priceNote: "Final pricing determined by exact scope & content volume.",
    pagesScope: "1 – 3 custom pages or high-focus landing page",
    timeline: "Approx. 1 – 2 weeks",
    support: "Post-launch handover + 2 weeks stabilization support",
    description:
      "Ideal for startups, solo founders, or campaigns needing a sharp, custom-designed online presence quickly.",
    deliverables: [
      "Original custom UI design (zero generic templates)",
      "Responsive mobile, tablet & desktop layout",
      "Enquiry form & direct WhatsApp integration",
      "On-page SEO essentials & fast asset loading",
      "2 structured revision rounds included",
    ],
    ctaLabel: "Request Starter Quote",
  },
  {
    id: "business-website",
    name: "Business Website",
    badge: "Most Versatile",
    startingPrice: "Custom Scope · ₹35,000+",
    priceNote: "Tailored to page count, custom mockups, and integrations.",
    pagesScope: "5 – 8 custom pages (Home, Services, Work, About, Contact)",
    timeline: "Approx. 2 – 4 weeks",
    support: "Guided team walkthrough + 30 days post-launch support",
    description:
      "Built for growing businesses ready to replace an outdated site or establish an authoritative digital presence.",
    deliverables: [
      "Complete custom brand & layout direction",
      "Interactive portfolio or service showcase architecture",
      "Validated project enquiry form & WhatsApp routing",
      "Open Graph, sitemap, robots & schema metadata",
      "3 structured revision rounds & cross-browser QA",
    ],
    highlighted: true,
    ctaLabel: "Get Business Quote",
  },
  {
    id: "custom-digital-experience",
    name: "Custom Digital Experience",
    badge: "Web + Social / Tailored",
    startingPrice: "Scoped by Proposal",
    priceNote: "For bespoke multi-page builds, agency partnerships, or combined social launches.",
    pagesScope: "Flexible multi-route architecture + creative kits",
    timeline: "Defined in milestone plan",
    support: "Dedicated milestone check-ins & optional care retainer",
    description:
      "Designed for established brands or agencies seeking custom digital builds paired with ongoing social creative.",
    deliverables: [
      "Bespoke website or full brand website redesign",
      "Coordinated Instagram & Facebook creative system",
      "Custom interactive components & editorial motion",
      "Scalable content architecture ready for future blog/services",
      "Dedicated project communication & asset handoff",
    ],
    ctaLabel: "Discuss Custom Scope",
  },
];
