import type { Division } from "@/types/division";

export const CREATIVE_MARKETING_DIVISION: Division = {
  id: "creative-marketing",
  number: "03",
  slug: "creative-marketing",
  name: "NIRMAN CREATIVE",
  shortName: "Creative & Mktg",
  pillarLabel: "GROW",
  subtitle: "Creative Production & Digital Marketing",
  tagline: "Create attention. Build recognition. Grow your brand.",
  headline: "Visual storytelling and growth campaigns built to earn attention.",
  description:
    "We help businesses build their visual identity, reach new audiences, and showcase their products through creative content.",
  aboutSummary:
    "Nirman Creative brings together editorial visual direction, social brand growth, and emerging AI-assisted creative production. Several offerings below are Phase 1 preview listings—reach out via Request a Quote to align scope around your brand.",
  problemsSolved: [
    "Inconsistent visual identity across websites, feeds, and campaigns.",
    "Difficulty producing fresh product visuals and showcase concepts quickly.",
    "Disconnected content creation without clear brand or campaign focus.",
  ],
  idealFor: [
    "Consumer brands looking to elevate their visual identity and presentation.",
    "Businesses seeking cohesive social media content and digital visibility.",
    "Teams exploring product visuals, architectural previews, and creative campaigns.",
  ],
  icon: "palette",
  // Dedicated PINK theme requested by owner
  theme: {
    darkBg: "#160811",
    darkSurface: "#250f1d",
    lightBg: "#fdf3f8",
    lightSoft: "#f9dfec",
    primary: "#ec4899",
    secondary: "#f472b6",
    accentOnLight: "#be185d",
    onPrimary: "#fdf3f8",
    hoverAccent: "#f9a8d4",
    glowRgba: "rgba(236, 72, 153, 0.28)",
    darkBorderRgba: "rgba(244, 114, 182, 0.35)",
    gridLineRgba: "rgba(249, 168, 212, 0.06)",
  },
  heroVisual: "creative",
  categories: [
    {
      id: "creative-growth",
      name: "Digital Marketing & Visibility",
      slug: "digital-marketing-visibility",
      description: "Preview listings for ads, SEO, and ongoing social management.",
      order: 1,
    },
    {
      id: "creative-production",
      name: "Creative & Visual Production",
      slug: "creative-visual-production",
      description: "Preview listings for product visuals and architectural concepts.",
      order: 2,
    },
  ],
  services: [
    {
      id: "creative-meta-ads",
      divisionId: "creative-marketing",
      categoryId: "creative-growth",
      name: "Meta Ads",
      slug: "meta-ads",
      shortDescription:
        "Preview service for campaign framing, creative concepts, and audience-focused ad support.",
      icon: "megaphone",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 1,
    },
    {
      id: "creative-seo",
      divisionId: "creative-marketing",
      categoryId: "creative-growth",
      name: "Search Engine Optimization",
      slug: "seo",
      shortDescription:
        "Preview service for structured visibility foundations, content direction, and site clarity.",
      icon: "search",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: false,
      status: "preview",
      order: 2,
    },
    {
      id: "creative-ai-product-photo",
      divisionId: "creative-marketing",
      categoryId: "creative-production",
      name: "AI Product Photography",
      slug: "product-photography",
      shortDescription:
        "Preview service for art-directed product staging and campaign-ready visual concepts.",
      icon: "camera",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 3,
    },
    {
      id: "creative-arch-viz",
      divisionId: "creative-marketing",
      categoryId: "creative-production",
      name: "Architectural Visualization",
      slug: "architectural-visualization",
      shortDescription:
        "Preview service for spatial presentation imagery and moody architectural showcase renders.",
      icon: "building-2",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 4,
    },
    {
      id: "creative-social-media",
      divisionId: "creative-marketing",
      categoryId: "creative-growth",
      name: "Social Media Management",
      slug: "social-media-management",
      shortDescription:
        "Cohesive Instagram, Facebook, and creative systems built to keep your brand active and recognizable.",
      icon: "share-2",
      existingUrl: "/services/instagram-management",
      pricing: {
        mode: "existing_page",
        label: "View Social Services",
        href: "/services/instagram-management",
      },
      featured: true,
      status: "published",
      order: 5,
    },
  ],
  featuredServices: [
    "creative-meta-ads",
    "creative-ai-product-photo",
    "creative-arch-viz",
    "creative-social-media",
  ],
  useCases: [
    {
      id: "uc-creative-1",
      title: "Consistent Campaign Visual Identity",
      scenario:
        "Illustrative example: A growing brand aligns product showcase visuals, social posts, and landing pages around one cohesive art direction.",
      outcomeNote: "Stronger brand recall across every customer touchpoint.",
    },
    {
      id: "uc-creative-2",
      title: "Concept Staging for Launches",
      scenario:
        "Illustrative example: Product visuals and architectural frames are prepared early to preview campaigns before full production shoots.",
      outcomeNote: "Exploratory preview scope tailored to brand standards.",
    },
    {
      id: "uc-creative-3",
      title: "Structured Social Brand Presence",
      scenario:
        "Illustrative example: Businesses pair scheduled reels and static design kits with clear website enquiry pathways.",
      outcomeNote: "Connects social discovery smoothly with business contact channels.",
    },
  ],
  portfolioSlugs: [
    "sugandh-parfumerie",
    "vastraa-couture",
    "kanak-fine-jewels",
  ],
  process: [
    {
      step: "01",
      title: "Brand & Audience Brief",
      description: "Clarify visual tone, goals, and key communication themes.",
    },
    {
      step: "02",
      title: "Creative Direction",
      description: "Align mood references, composition style, and asset plan.",
    },
    {
      step: "03",
      title: "Production & Review",
      description: "Craft visuals, campaign creatives, or scheduled content sets.",
    },
    {
      step: "04",
      title: "Delivery & Iteration",
      description: "Publish-ready assets prepared cleanly for web and social.",
    },
  ],
  faqs: [
    {
      id: "creative-faq-1",
      question: "Are fixed pricing plans published for all Creative services?",
      answer:
        "No. Meta Ads, SEO, AI Product Photography, and Architectural Visualization are Phase 1 preview services quoted individually. Existing Instagram/Facebook services remain available under Services.",
    },
    {
      id: "creative-faq-2",
      question: "Does Nirman Creative guarantee ad performance or search rankings?",
      answer:
        "No. Creative and visibility work improves presentation and structure, but outcomes depend on market demand, product fit, budgets, and platform algorithms.",
    },
    {
      id: "creative-faq-3",
      question: "Can we bundle Creative with a new website?",
      answer:
        "Yes. Choose 'Multiple Divisions' when submitting an enquiry so we can coordinate Nirman Web and Nirman Creative seamlessly.",
    },
  ],
  seo: {
    title: "Nirman Creative — Creative Production & Digital Marketing Division",
    description:
      "Explore Nirman Creative by Nirman Studio: visual direction, social media management, Meta Ads, SEO, AI product photography, and architectural visualization.",
    keywords: [
      "Nirman Creative",
      "creative production division",
      "digital marketing",
      "AI product photography",
      "architectural visualization",
    ],
  },
  enquiryDefaults: {
    divisionLabel: "Creative & Marketing",
    serviceFallback: "Social Media Content & Creative Design",
  },
  isActive: true,
  order: 3,
};
