export type ProjectCategory = "Business Websites" | "Landing Pages" | "Social Media";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  industry: string;
  servicesDelivered: string[];
  isSample: boolean;
  sampleLabel: string;
  year: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  ourApproach: string;
  outcome: string;
  deliverables: string[];
  heroImage: string;
  galleryImages: { src: string; caption: string }[];
  accentColor: string;
  mockupPreview: {
    brandMark: string;
    domain: string;
    headline: string;
    subline: string;
    ctaLabel: string;
    tags: string[];
  };
}

export const PORTFOLIO_CATEGORIES: ("All Projects" | ProjectCategory)[] = [
  "All Projects",
  "Business Websites",
  "Landing Pages",
  "Social Media",
];

/**
 * Sample concept portfolio entries.
 * Clearly labeled as sample concept showcases until client case studies are published.
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "kanso-artisan-roasters",
    title: "Kanso Artisan Roasters",
    category: "Business Websites",
    industry: "Restaurants & Cafes",
    servicesDelivered: ["Business Website Development", "Landing Page Design & Development"],
    isSample: true,
    sampleLabel: "Sample Concept Showcase",
    year: "2026",
    tagline: "Editorial brand home & tasting room booking concept for a specialty coffee roastery.",
    shortDescription:
      "A warm ivory and charcoal web experience structured around origin stories, cafe locations, and wholesale enquiries.",
    overview:
      "Kanso Artisan Roasters is a studio concept demonstrating how an independent hospitality & roastery brand can present menus, tasting sessions, and wholesale partnerships in one streamlined editorial website.",
    problemStatement:
      "Independent cafes and roasteries often rely solely on social links or cluttered PDF menus, making it difficult for diners to find locations or for B2B buyers to send wholesale enquiries.",
    ourApproach:
      "We structured an editorial grid that balances sensory storytelling with immediate utility—location hours, seasonal roast highlights, and a clean two-step wholesale enquiry form.",
    outcome:
      "Designed to give visitors effortless mobile menu access, clear tasting room direction, and a dedicated B2B contact pathway.",
    deliverables: [
      "Multi-page information architecture",
      "Responsive menu & location showcase",
      "Wholesale & event enquiry workflow",
      "WhatsApp reservation quick-link",
    ],
    heroImage: "/images/work-website-showcase.jpg",
    galleryImages: [
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Editorial desktop homepage composition and typographic hierarchy.",
      },
      {
        src: "/images/showcase-gradient-identity.jpg",
        caption: "Warm roasted amber & espresso brand atmosphere treatment.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "KANSO ROASTERY",
      domain: "kansoroasters.example",
      headline: "Single-Origin Craft, Poured Daily.",
      subline: "Small-batch roasting, neighborhood tasting rooms, and hospitality supply.",
      ctaLabel: "Reserve a Tasting",
      tags: ["Hospitality", "Editorial UI", "Mobile-First"],
    },
  },
  {
    slug: "aurelia-atelier-launch",
    title: "Aurelia Bespoke Studio",
    category: "Landing Pages",
    industry: "Fashion & Clothing",
    servicesDelivered: ["Landing Page Design & Development", "Social Media Content & Creative Design"],
    isSample: true,
    sampleLabel: "Sample Concept Showcase",
    year: "2026",
    tagline: "Capsule collection launch page with private studio appointment booking.",
    shortDescription:
      "High-contrast editorial lookbook layout built for a bespoke clothing atelier launching a seasonal capsule.",
    overview:
      "Aurelia Bespoke Studio showcases how fashion labels and boutique studios can turn seasonal collection drops into high-intent private consultation bookings.",
    problemStatement:
      "Static image galleries fail to convey garment craftsmanship or guide interested shoppers toward booking an in-studio or virtual fitting.",
    ourApproach:
      "Built an asymmetric editorial scroll rhythm combining full-bleed campaign imagery, fabric specification callouts, and an unobtrusive sticky appointment drawer.",
    outcome:
      "Creates a memorable digital lookbook experience engineered to drive private fitting requests and WhatsApp consultations.",
    deliverables: [
      "Campaign launch landing page",
      "Lookbook visual grid & motion choreography",
      "Private fitting booking form",
      "Matching Instagram launch carousel templates",
    ],
    heroImage: "/images/showcase-amber-portrait.jpg",
    galleryImages: [
      {
        src: "/images/showcase-amber-portrait.jpg",
        caption: "Editorial campaign mood and warm studio lighting direction.",
      },
      {
        src: "/images/work-social-showcase.jpg",
        caption: "Coordinated social launch print & carousel assets.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "AURELIA ATELIER",
      domain: "aureliaatelier.example",
      headline: "Tailored Silhouettes. Quiet Precision.",
      subline: "Autumn capsule lookbook & private studio fitting appointments.",
      ctaLabel: "Book Private Fitting",
      tags: ["Fashion", "Launch Page", "Art Direction"],
    },
  },
  {
    slug: "prana-care-clinics",
    title: "Prana Care Clinics",
    category: "Business Websites",
    industry: "Healthcare & Clinics",
    servicesDelivered: ["Website Redesign", "Business Website Development"],
    isSample: true,
    sampleLabel: "Sample Concept Showcase",
    year: "2026",
    tagline: "Calm, trustworthy clinic website redesign focused on doctor clarity and patient bookings.",
    shortDescription:
      "Restructured healthcare website concept replacing dense legacy pages with clear specialties and appointment steps.",
    overview:
      "Prana Care Clinics illustrates how a multi-specialty medical practice can modernize its digital trust through clear hierarchy, accessible typography, and straightforward appointment scheduling.",
    problemStatement:
      "Patients searching on mobile frequently encounter cluttered clinic sites with buried contact numbers, confusing department lists, and outdated visuals.",
    ourApproach:
      "Prioritized calm readability, accessible contrast, structured doctor & specialty cards, and immediate click-to-call / WhatsApp booking options.",
    outcome:
      "Delivers an accessible, reassuring patient experience where finding a specialist takes seconds on any mobile device.",
    deliverables: [
      "Legacy site UX & accessibility audit",
      "Specialty & practitioner directory structure",
      "Mobile-first appointment enquiry flow",
      "Performance-tuned responsive pages",
    ],
    heroImage: "/images/showcase-gradient-identity.jpg",
    galleryImages: [
      {
        src: "/images/showcase-gradient-identity.jpg",
        caption: "Warm visual system and calm structural tone.",
      },
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Desktop and responsive patient journey layout.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "PRANA CARE",
      domain: "pranacare.example",
      headline: "Thoughtful Care, Clearly Organized.",
      subline: "Find your specialist, review clinic hours, and request appointments in seconds.",
      ctaLabel: "Book Consultation",
      tags: ["Healthcare", "Redesign", "Accessibility"],
    },
  },
  {
    slug: "monolith-residences",
    title: "Monolith Living Residences",
    category: "Landing Pages",
    industry: "Real Estate",
    servicesDelivered: ["Landing Page Design & Development", "Facebook Management"],
    isSample: true,
    sampleLabel: "Sample Concept Showcase",
    year: "2026",
    tagline: "Architectural property launch landing page built for qualified site-visit enquiries.",
    shortDescription:
      "High-intent property showcase pairing floor-plan clarity, neighborhood highlights, and instant brochure requests.",
    overview:
      "Monolith Living Residences demonstrates an architectural real estate landing page built to capture serious homebuyer enquiries from paid campaigns.",
    problemStatement:
      "Generic real estate microsites overwhelm buyers with popups before answering core questions about configuration, location, and connectivity.",
    ourApproach:
      "Designed a crisp, structured narrative presenting spatial highlights, interactive configuration tabs, location advantages, and a clean site-visit request form.",
    outcome:
      "Gives prospective buyers complete clarity before submitting an enquiry, improving lead quality for sales teams.",
    deliverables: [
      "Architectural landing page design & build",
      "Interactive floor configuration showcase",
      "Site-visit & brochure enquiry integration",
      "Facebook lead-generation creative pack",
    ],
    heroImage: "/images/work-website-showcase.jpg",
    galleryImages: [
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Primary hero frame and spatial highlights grid.",
      },
      {
        src: "/images/showcase-amber-portrait.jpg",
        caption: "Warm architectural dusk mood visual.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "MONOLITH LIVING",
      domain: "monolithliving.example",
      headline: "Spaces Shaped Around Light & Calm.",
      subline: "3 & 4 BHK architectural residences with open courtyard terraces.",
      ctaLabel: "Schedule Site Visit",
      tags: ["Real Estate", "Lead Capture", "Responsive"],
    },
  },
  {
    slug: "sutra-botanicals-social",
    title: "Sutra Botanicals Creative System",
    category: "Social Media",
    industry: "Retail & D2C Brands",
    servicesDelivered: [
      "Instagram Management",
      "Social Media Content & Creative Design",
      "Facebook Management",
    ],
    isSample: true,
    sampleLabel: "Sample Concept Showcase",
    year: "2026",
    tagline: "Cohesive Instagram & Facebook editorial content system for a D2C skincare brand.",
    shortDescription:
      "Modular carousel templates, product storytelling frames, and monthly content grid architecture.",
    overview:
      "Sutra Botanicals showcases how Nirman Studio builds repeatable, unmistakable social visual systems that elevate D2C brands beyond disconnected promotional graphics.",
    problemStatement:
      "Many consumer brands publish inconsistent fonts, colors, and layouts across reels, carousels, and Facebook updates—weakening brand recall.",
    ourApproach:
      "Created a disciplined typographic and color grid spanning educational carousels, ingredient breakdowns, launch announcements, and story formats.",
    outcome:
      "Establishes instant visual recognition across Instagram and Facebook feeds with reusable monthly templates.",
    deliverables: [
      "Instagram grid visual language",
      "12+ modular carousel & post layouts",
      "Facebook campaign banner adaptations",
      "Monthly content calendar blueprint",
    ],
    heroImage: "/images/work-social-showcase.jpg",
    galleryImages: [
      {
        src: "/images/work-social-showcase.jpg",
        caption: "Curated print & mobile social grid specimens.",
      },
      {
        src: "/images/showcase-gradient-identity.jpg",
        caption: "Campaign color accent & backdrop templates.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "SUTRA BOTANICALS",
      domain: "@sutrabotanicals.example",
      headline: "Pure Rituals. Editorial Storytelling.",
      subline: "Coordinated Instagram carousels, story kits & Facebook seasonal drops.",
      ctaLabel: "View Creative Pack",
      tags: ["Instagram", "Social Design", "D2C"],
    },
  },
  {
    slug: "kinetics-precision-b2b",
    title: "Kinetics Precision Systems",
    category: "Business Websites",
    industry: "Manufacturing & B2B",
    servicesDelivered: ["Website Redesign", "Business Website Development"],
    isSample: true,
    sampleLabel: "Sample Concept Showcase",
    year: "2026",
    tagline: "Modern industrial B2B website architecture built for spec clarity and RFQ conversion.",
    shortDescription:
      "Structured capability showcase replacing dated PDF catalogs with clean scannable product specifications.",
    overview:
      "Kinetics Precision Systems demonstrates how B2B manufacturers can project engineering precision online to win domestic and international procurement enquiries.",
    problemStatement:
      "Outdated industrial websites hide manufacturing tolerances, quality certifications, and contact pathways behind clunky navigation.",
    ourApproach:
      "Applied strict Swiss grid clarity—monospace technical specs, clean capability matrices, downloadable spec sheet hooks, and a direct RFQ enquiry module.",
    outcome:
      "Presents engineering capability with immediate credibility for procurement leads and international partners.",
    deliverables: [
      "B2B capability & specification architecture",
      "Technical matrix responsive tables",
      "RFQ / quote enquiry form",
      "Clean SEO page hierarchy",
    ],
    heroImage: "/images/showcase-gradient-identity.jpg",
    galleryImages: [
      {
        src: "/images/showcase-gradient-identity.jpg",
        caption: "Industrial color system and crisp visual contrast.",
      },
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Desktop specification layout and structured navigation.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "KINETICS SYSTEMS",
      domain: "kineticssystems.example",
      headline: "Precision Engineering Built to Spec.",
      subline: "CNC fabrication, industrial tolerances, and global B2B fulfillment.",
      ctaLabel: "Request Capabilities",
      tags: ["Manufacturing", "B2B", "Website Redesign"],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 2): ProjectItem[] {
  const current = getProjectBySlug(currentSlug);
  const others = PROJECTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.category === current.category);
  const remaining = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...remaining].slice(0, limit);
}
