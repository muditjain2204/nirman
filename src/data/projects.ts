export type ProjectCategory = "Full Websites" | "Landing Pages" | "AI Apps";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  industry: string;
  servicesDelivered: string[];
  badgeLabel: string;
  liveUrl: string;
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
  "Full Websites",
  "Landing Pages",
  "AI Apps",
];

/**
 * Shipped portfolio showcase across full-stack websites with payments,
 * bespoke industry landing pages, software web apps, and AI applications.
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "maa-laxmi-store",
    title: "MAA LAXMI",
    category: "Full Websites",
    industry: "Ethnic Apparel & Sarees",
    servicesDelivered: [
      "Business Website Development",
      "E-Commerce Storefront",
      "Payment Gateway Integration",
    ],
    badgeLabel: "Full Website · Payment Integration",
    liveUrl: "https://maalaxmistore.vercel.app/",
    year: "2026",
    tagline:
      "Full-fledged handcrafted Indian saree e-commerce website with online checkout and payment integration.",
    shortDescription:
      "Premium Indian saree storefront spanning Banarasi, Silk, Cotton, and Kanjivaram weaves with full cart, catalog filtering, and payment integration.",
    overview:
      "MAA LAXMI is a complete e-commerce web application built to showcase authentic handcrafted Indian sarees online—combining rich editorial textile presentation with a smooth end-to-end shopping and payment checkout experience.",
    problemStatement:
      "Traditional ethnic wear retailers often rely on scattered WhatsApp catalogs or clunky template stores that fail to convey weave quality or handle seamless online payments.",
    ourApproach:
      "Designed a warm luxury storefront with curated fabric collections, fast mobile browsing, structured product pages, cart management, and integrated online payment processing.",
    outcome:
      "Delivered a production e-commerce experience supporting pan-India online orders with clear category discovery and streamlined checkout.",
    deliverables: [
      "Full-stack Next.js e-commerce storefront",
      "Category & fabric collection architecture",
      "Shopping cart & checkout flow",
      "Online payment gateway integration",
    ],
    heroImage: "/images/projects/maa-laxmi-store.webp",
    galleryImages: [
      {
        src: "/images/projects/maa-laxmi-store.webp",
        caption: "Handcrafted saree hero showcase and flagship collection presentation.",
      },
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Responsive storefront browsing and mobile checkout layout.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "MAA LAXMI",
      domain: "maalaxmistore.vercel.app",
      headline: "Timeless Elegance, Woven with Tradition.",
      subline:
        "Banarasi, Silk, Cotton, and Kanjivaram sarees crafted with integrated online checkout.",
      ctaLabel: "Explore Storefront",
      tags: ["E-Commerce", "Payment Integration", "Next.js"],
    },
  },
  {
    slug: "kanak-fine-jewels",
    title: "KANAK | Fine Jewels",
    category: "Landing Pages",
    industry: "Fine Jewellery & Bridal",
    servicesDelivered: ["Landing Page Design & Development", "Editorial Visual Direction"],
    badgeLabel: "Jewellery Landing Page",
    liveUrl: "https://kanak-lime.vercel.app/",
    year: "2026",
    tagline:
      "Luxury jewellery landing page showcasing certified solitaires, natural gemstones, and bespoke bridal heirlooms.",
    shortDescription:
      "High-craft jewellery showcase pairing luminous solitaire imagery, refined serif hierarchy, and private bridal consultation pathways.",
    overview:
      "KANAK Fine Jewels is a luxury jewellery landing page created to spotlight certified solitaires, natural gemstones, and heirloom bridal pieces with timeless visual poise.",
    problemStatement:
      "Fine jewellery buyers expect quiet prestige and clarity around craftsmanship—overcrowded discount banners undermine trust in high-ticket pieces.",
    ourApproach:
      "Built an editorial showcase rhythm with generous negative space, crisp typographic contrast, curated piece highlights, and smooth scroll choreography.",
    outcome:
      "Presents high-value bridal and solitaire collections in a trustworthy digital showroom tailored for high-intent customer enquiries.",
    deliverables: [
      "Bespoke luxury jewellery landing page",
      "Curated collection & craftsmanship sections",
      "Responsive mobile-first visual layout",
      "Enquiry & private appointment calls-to-action",
    ],
    heroImage: "/images/projects/kanak-fine-jewels.jpg",
    galleryImages: [
      {
        src: "/images/projects/kanak-fine-jewels.jpg",
        caption: "Fine solitaire and gemstone showcase photography treatment.",
      },
      {
        src: "/images/showcase-amber-portrait.jpg",
        caption: "Warm editorial luxury tone and visual pacing.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "KANAK FINE JEWELS",
      domain: "kanak-lime.vercel.app",
      headline: "Timeless Brilliance.",
      subline:
        "Certified solitaires, natural gemstones, and bespoke bridal heirlooms.",
      ctaLabel: "View Collection",
      tags: ["Jewellery", "Landing Page", "Luxury UI"],
    },
  },
  {
    slug: "sugandh-parfumerie",
    title: "SUGANDH",
    category: "Landing Pages",
    industry: "Haute Parfumerie & Fragrances",
    servicesDelivered: ["Landing Page Design & Development", "Brand Storytelling UI"],
    badgeLabel: "Perfume Landing Page",
    liveUrl: "https://sugandh-henna.vercel.app/",
    year: "2026",
    tagline:
      "Haute parfumerie landing page blending sacred Indian botanicals, Kashmiri saffron, and Grasse extraction artistry.",
    shortDescription:
      "Sensory fragrance showcase highlighting signature scent profiles, botanical notes, and luxury bottle storytelling.",
    overview:
      "SUGANDH is a niche luxury fragrance landing page designed to translate aroma, heritage ingredients, and artisanal perfumery into an atmospheric web narrative.",
    problemStatement:
      "Selling fragrances online requires evocative sensory storytelling—plain product cards cannot communicate top, heart, and base note character.",
    ourApproach:
      "Crafted a rich editorial layout pairing dramatic dark-and-gold bottle imagery with structured fragrance note breakdowns across fresh, floral, and woody accords.",
    outcome:
      "Elevates brand perception into haute parfumerie territory while guiding visitors effortlessly through signature scents.",
    deliverables: [
      "Atmospheric fragrance hero & scroll narrative",
      "Botanical & olfactory note breakdown UI",
      "Mobile-responsive editorial visual system",
      "Brand launch showcase deployment",
    ],
    heroImage: "/images/projects/sugandh-parfumerie.jpg",
    galleryImages: [
      {
        src: "/images/projects/sugandh-parfumerie.jpg",
        caption: "Signature gold-accented fragrance hero visual.",
      },
      {
        src: "/images/showcase-gradient-identity.jpg",
        caption: "Rich atmospheric color contrast and editorial framing.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "SUGANDH PARFUMERIE",
      domain: "sugandh-henna.vercel.app",
      headline: "The Art of Unforgettable.",
      subline:
        "Luxury Indian haute parfumerie blending sacred botanicals and Grasse extraction.",
      ctaLabel: "Discover Scents",
      tags: ["Fragrance", "Landing Page", "Art Direction"],
    },
  },
  {
    slug: "vastraa-couture",
    title: "VASTRAA",
    category: "Landing Pages",
    industry: "Fashion & Ready-Made Clothing",
    servicesDelivered: ["Landing Page Design & Development", "Interactive Lookbook UI"],
    badgeLabel: "Clothing Landing Page",
    liveUrl: "https://vastraa-flame.vercel.app/",
    year: "2026",
    tagline:
      "Immersive fashion showroom landing page featuring contemporary menswear, artisanal womenswear, and royal couture.",
    shortDescription:
      "Editorial apparel showcase built around new arrivals, menswear & womenswear lookbooks, and modern fashion storytelling.",
    overview:
      "VASTRAA is a luxury ready-made clothing landing page engineered as an immersive digital showroom across contemporary menswear, artisanal womenswear, and couture lines.",
    problemStatement:
      "Fashion labels need dynamic visual pacing that lets silhouettes breathe while keeping collection navigation intuitive on mobile devices.",
    ourApproach:
      "Structured bold campaign lookbook frames alongside clean category splits for menswear, womenswear, and seasonal arrivals.",
    outcome:
      "Creates a standout fashion-house presence with smooth motion and crisp lookbook presentation.",
    deliverables: [
      "Immersive apparel showroom landing page",
      "Menswear & womenswear collection showcase",
      "Editorial campaign imagery choreography",
      "Responsive performance-tuned build",
    ],
    heroImage: "/images/projects/vastraa-couture.jpg",
    galleryImages: [
      {
        src: "/images/projects/vastraa-couture.jpg",
        caption: "Editorial womenswear lookbook specimen from the live showroom.",
      },
      {
        src: "/images/work-social-showcase.jpg",
        caption: "Coordinated lookbook grid and fashion framing.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "VASTRAA COUTURE",
      domain: "vastraa-flame.vercel.app",
      headline: "Wear Your Story.",
      subline:
        "Contemporary menswear, artisanal womenswear, new arrivals, and royal couture.",
      ctaLabel: "Enter Showroom",
      tags: ["Fashion", "Landing Page", "Lookbook"],
    },
  },
  {
    slug: "smartroad-ai",
    title: "SmartRoad AI",
    category: "Full Websites",
    industry: "Civic Tech & Infrastructure",
    servicesDelivered: ["Business Website Development", "Full-Stack Web Platform"],
    badgeLabel: "Personal Project Platform",
    liveUrl: "https://startup-self-six.vercel.app/",
    year: "2026",
    tagline:
      "AI road damage detection and public infrastructure repair contract platform with competitive contractor bidding.",
    shortDescription:
      "Full-stack web platform enabling AI road inspection reporting, verified contractor onboarding, competitive bidding, and PostGIS allocation.",
    overview:
      "SmartRoad AI is a full-stack web platform built for civic infrastructure workflows—connecting AI-detected road damage reports with verified repair contractors through transparent competitive bidding and geospatial allocation.",
    problemStatement:
      "Municipal road repairs suffer from fragmented damage reporting, opaque contractor selection, and limited progress visibility.",
    ourApproach:
      "Architected a structured multi-role web application bringing together damage detection flows, geospatial mapping concepts, and contractor bidding dashboards.",
    outcome:
      "Demonstrates full-stack product execution from public landing narrative to structured data-backed platform workflows.",
    deliverables: [
      "Full-stack Next.js web application",
      "AI damage detection & reporting workflow",
      "Contractor bidding & PostGIS allocation views",
      "Responsive product landing & dashboard UI",
    ],
    heroImage: "/images/projects/smartroad-ai.jpg",
    galleryImages: [
      {
        src: "/images/projects/smartroad-ai.jpg",
        caption: "Civic road damage visual narrative and hero framing.",
      },
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Structured web platform layout and multi-step interface.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "SMARTROAD AI",
      domain: "startup-self-six.vercel.app",
      headline: "Building Smarter Roads Through AI.",
      subline:
        "Detect road damage with AI, connect verified contractors, and manage repairs.",
      ctaLabel: "Explore Platform",
      tags: ["Full-Stack", "Civic Tech", "Geospatial"],
    },
  },
  {
    slug: "lakkadhaara-furniture",
    title: "Lakkadhaara",
    category: "Landing Pages",
    industry: "Handcrafted Solid Wood Furniture",
    servicesDelivered: ["Landing Page Design & Development", "Product Catalog Showcase"],
    badgeLabel: "Furniture Landing Page",
    liveUrl: "https://furniture-nu-kohl.vercel.app/",
    year: "2026",
    tagline:
      "Luxury handcrafted solid wood furniture landing page featuring Sheesham & Mango wood artistry.",
    shortDescription:
      "Warm architectural furniture showcase highlighting heirloom wooden silhouettes, custom finishes, and nationwide white-glove delivery.",
    overview:
      "Lakkadhaara is a bespoke furniture landing page crafted to present solid Sheesham and Mango wood pieces with architectural warmth and clear buyer confidence.",
    problemStatement:
      "Artisanal furniture brands struggle when generic catalog templates hide wood grain craftsmanship, customization options, and delivery assurances.",
    ourApproach:
      "Paired full-bleed interior photography with clean product showcase cards, material highlights, and custom-order enquiry pathways.",
    outcome:
      "Communicates heirloom woodcraft quality immediately and guides interior buyers toward custom furniture enquiries.",
    deliverables: [
      "Luxury furniture showcase landing page",
      "Product highlight cards & material storytelling",
      "White-glove delivery & trust indicators",
      "Responsive desktop and mobile polish",
    ],
    heroImage: "/images/projects/lakkadhaara-furniture.jpg",
    galleryImages: [
      {
        src: "/images/projects/lakkadhaara-furniture.jpg",
        caption: "Handcrafted solid wood interior hero banner.",
      },
      {
        src: "/images/showcase-amber-portrait.jpg",
        caption: "Warm timber & studio palette direction.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "LAKKADHAARA",
      domain: "furniture-nu-kohl.vercel.app",
      headline: "Luxury Handcrafted Wooden Furniture.",
      subline:
        "Custom designs, heirloom Sheesham & Mango wood artistry, and white-glove delivery.",
      ctaLabel: "Browse Furniture",
      tags: ["Furniture", "Landing Page", "Craftsmanship"],
    },
  },
  {
    slug: "omegleplus",
    title: "OmeglePlus",
    category: "Full Websites",
    industry: "Real-Time Communication Software",
    servicesDelivered: ["Business Website Development", "Software Product UI"],
    badgeLabel: "Software Website",
    liveUrl: "https://omegleplus.vercel.app/",
    year: "2026",
    tagline:
      "Instant live video and text discovery software web application engineered for zero-confusion onboarding.",
    shortDescription:
      "Clean, responsive real-time video and text chat software website designed for instant matching and frictionless browser sessions.",
    overview:
      "OmeglePlus is a software web product built around instant live video and text discovery—stripping away cluttered controls in favor of fast, clear browser-based sessions.",
    problemStatement:
      "Browser-based chat tools often suffer from dated interfaces, confusing popups, and poor mobile ergonomics that drive users away before connecting.",
    ourApproach:
      "Built a crisp modern software interface focused on immediate clarity, instant session controls, and responsive desktop/mobile video layout.",
    outcome:
      "Provides a fast, zero-confusion real-time web experience accessible straight from the browser.",
    deliverables: [
      "Software product website & web interface",
      "Instant live video & text session UI",
      "Responsive layout across desktop and mobile",
      "Fast Next.js production deployment",
    ],
    heroImage: "/images/projects/omegleplus.jpg",
    galleryImages: [
      {
        src: "/images/projects/omegleplus.jpg",
        caption: "Real-time dual-stream video and text interface showcase.",
      },
      {
        src: "/images/showcase-gradient-identity.jpg",
        caption: "High-contrast product UI accent system.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "OMEGLEPLUS",
      domain: "omegleplus.vercel.app",
      headline: "Instant Live Video & Text Discovery.",
      subline: "Zero-confusion browser-based real-time video and text matching.",
      ctaLabel: "Launch App",
      tags: ["Software", "Real-Time Web", "Video UI"],
    },
  },
  {
    slug: "voice-interview-ai",
    title: "VoiceInterview AI",
    category: "AI Apps",
    industry: "EdTech & Conversational AI",
    servicesDelivered: ["AI Web App Development", "Voice Interface & UX Design"],
    badgeLabel: "AI App Website",
    liveUrl: "https://voice-interview-practice.vercel.app/",
    year: "2026",
    tagline:
      "AI-powered voice conversation application for realistic spoken interview practice and feedback.",
    shortDescription:
      "Interactive AI voice application enabling candidates to practice real-time spoken mock interviews with natural conversational flow.",
    overview:
      "VoiceInterview AI is an interactive AI web application designed to help job seekers practice realistic interviews through natural voice conversations rather than static text forms.",
    problemStatement:
      "Traditional interview prep relies on reading static question lists, leaving candidates unprepared for the pacing and pressure of live spoken interviews.",
    ourApproach:
      "Created a focused, distraction-free voice interaction interface with clear acoustic state feedback, intuitive session controls, and low-latency web UX.",
    outcome:
      "Delivers an engaging AI voice practice workflow directly in the browser without heavy setup.",
    deliverables: [
      "Interactive AI voice web application",
      "Conversational audio session UI & controls",
      "Responsive dark-mode product experience",
      "Production Vercel deployment",
    ],
    heroImage: "/images/projects/voice-interview-ai.jpg",
    galleryImages: [
      {
        src: "/images/projects/voice-interview-ai.jpg",
        caption: "VoiceInterview AI acoustic waveform and dark studio interface.",
      },
      {
        src: "/images/work-website-showcase.jpg",
        caption: "Clean session layout and responsive web controls.",
      },
    ],
    accentColor: "#FF5B22",
    mockupPreview: {
      brandMark: "VOICEINTERVIEW AI",
      domain: "voice-interview-practice.vercel.app",
      headline: "Practice Interviews with AI Voice.",
      subline:
        "Realistic spoken interview simulations powered by conversational AI.",
      ctaLabel: "Start Practice",
      tags: ["AI App", "Voice UX", "Conversational AI"],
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
