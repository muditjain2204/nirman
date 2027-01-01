import type { Division } from "@/types/division";

export const WEB_DEVELOPMENT_DIVISION: Division = {
  id: "web-development",
  number: "01",
  slug: "web-development",
  name: "NIRMAN WEB",
  shortName: "Web Dev",
  pillarLabel: "BUILD",
  subtitle: "Web Development & Digital Products",
  tagline: "We build digital experiences that drive business.",
  headline: "Websites, online stores & digital products engineered to convert.",
  description:
    "We build websites, online stores, and custom digital products designed around your business.",
  aboutSummary:
    "Nirman Web houses our core engineering and storefront capabilities—preserving the signature Nirman Studio visual identity, transparent INR pricing, and custom calculator architecture while scaling into bespoke web applications and dashboards.",
  problemsSolved: [
    "Slow, outdated, or template-heavy websites that lose buyer trust on mobile.",
    "Manual order taking over chat without organized catalogues or checkout.",
    "Disconnected backend tools requiring manual spreadsheet tracking.",
  ],
  idealFor: [
    "Growing businesses launching their primary website or storefront.",
    "Retail brands expanding online with Shopify, WooCommerce, or custom builds.",
    "Founders and teams needing tailored web apps or admin dashboards.",
  ],
  icon: "globe",
  // Preserves exact existing Nirman Studio color grading
  theme: {
    darkBg: "#130c08",
    darkSurface: "#1a110c",
    lightBg: "#f7f5f0",
    lightSoft: "#e8e6e1",
    primary: "#f24e1e",
    secondary: "#ff633e",
    accentOnLight: "#c23810",
    onPrimary: "#f7f5f0",
    hoverAccent: "#32AFFF",
    glowRgba: "rgba(242, 78, 30, 0.24)",
    darkBorderRgba: "rgba(255, 99, 62, 0.35)",
    gridLineRgba: "rgba(247, 245, 240, 0.055)",
  },
  heroVisual: "web",
  categories: [
    {
      id: "web-storefronts",
      name: "Websites & Landing Pages",
      slug: "websites-landing-pages",
      description: "Fast, mobile-first web experiences built for enquiries.",
      order: 1,
    },
    {
      id: "web-commerce",
      name: "E-Commerce & Stores",
      slug: "ecommerce-stores",
      description: "Online storefronts on Shopify, WooCommerce, and custom stacks.",
      order: 2,
    },
    {
      id: "web-products",
      name: "Custom Systems",
      slug: "custom-systems",
      description: "Bespoke dashboards, portals, and scalable digital tools.",
      order: 3,
    },
  ],
  services: [
    {
      id: "web-landing-pages",
      divisionId: "web-development",
      categoryId: "web-storefronts",
      name: "Landing Pages",
      slug: "landing-pages",
      shortDescription:
        "Focused mobile-responsive pages built to showcase offers, locations, and drive enquiries.",
      icon: "layout",
      existingUrl: "/services/landing-page-development",
      pricing: {
        mode: "existing_page",
        label: "View Starter Package",
        href: "/pricing/starter-website",
      },
      featured: true,
      status: "published",
      order: 1,
    },
    {
      id: "web-business-websites",
      divisionId: "web-development",
      categoryId: "web-storefronts",
      name: "Business Websites",
      slug: "business-websites",
      shortDescription:
        "Multi-page business websites with payment gateway, shipping workflows, and SEO foundations.",
      icon: "globe",
      existingUrl: "/services/business-website-development",
      pricing: {
        mode: "existing_page",
        label: "View Business Package",
        href: "/pricing/business-website",
      },
      featured: true,
      status: "published",
      order: 2,
    },
    {
      id: "web-shopify",
      divisionId: "web-development",
      categoryId: "web-commerce",
      name: "Shopify Stores",
      slug: "shopify",
      shortDescription:
        "Hosted Shopify Basic store setup with storefront design, payments, COD, and 3-month coverage option.",
      icon: "shopping-bag",
      existingUrl: "/services/shopify-store-development",
      pricing: {
        mode: "existing_page",
        label: "Explore Shopify Basic",
        href: "/services/shopify-store-development",
      },
      featured: true,
      status: "published",
      order: 3,
    },
    {
      id: "web-custom-ecommerce",
      divisionId: "web-development",
      categoryId: "web-commerce",
      name: "Custom E-commerce",
      slug: "custom-ecommerce",
      shortDescription:
        "Custom storefronts and WordPress + WooCommerce builds configured for your catalogue and workflow.",
      icon: "store",
      existingUrl: "/services/ecommerce-website-development",
      pricing: {
        mode: "existing_page",
        label: "Estimate in Calculator",
        href: "/custom-build",
      },
      featured: true,
      status: "published",
      order: 4,
    },
    {
      id: "web-admin-dashboards",
      divisionId: "web-development",
      categoryId: "web-products",
      name: "Admin Dashboards",
      slug: "admin-dashboards",
      shortDescription:
        "Placeholder preview for custom operational dashboards, inventory panels, and reporting interfaces.",
      icon: "layout-dashboard",
      existingUrl: "/custom-build",
      pricing: {
        mode: "existing_page",
        label: "Scope in Custom Build",
        href: "/custom-build",
      },
      featured: false,
      status: "preview",
      order: 5,
    },
  ],
  featuredServices: [
    "web-landing-pages",
    "web-business-websites",
    "web-shopify",
    "web-custom-ecommerce",
  ],
  useCases: [
    {
      id: "uc-web-1",
      title: "Launching a Direct Online Store",
      scenario:
        "Illustrative example: A growing retail business transitions from manual chat orders to a mobile-ready online catalogue with checkout and shipping rules.",
      outcomeNote: "Streamlined browsing, clearer pricing, and structured order tracking.",
    },
    {
      id: "uc-web-2",
      title: "Upgrading an Outdated Business Site",
      scenario:
        "Illustrative example: An established service firm replaces a slow legacy website with a responsive modern layout and clearer enquiry pathways.",
      outcomeNote: "Stronger credibility across mobile and desktop visits.",
    },
    {
      id: "uc-web-3",
      title: "Custom Internal Portal or Dashboard",
      scenario:
        "Illustrative example: An operations team scopes a browser-based admin workspace to review enquiries, catalogues, and customer activity.",
      outcomeNote: "Consolidated visibility without juggling scattered spreadsheets.",
    },
  ],
  portfolioSlugs: [
    "maa-laxmi-store",
    "kamal-sweets",
    "kanak-fine-jewels",
    "lakkadhaara-furniture",
  ],
  process: [
    {
      step: "01",
      title: "Scope & Architecture",
      description: "Align on business goals, platform choice, and feature priorities.",
    },
    {
      step: "02",
      title: "Design & Wireframing",
      description: "Craft responsive layouts matched to Nirman Studio visual quality.",
    },
    {
      step: "03",
      title: "Engineering & Integrations",
      description: "Build clean code with checkout, forms, and required workflows.",
    },
    {
      step: "04",
      title: "QA, Launch & Handover",
      description: "Verify responsiveness, train your team, and support go-live.",
    },
  ],
  faqs: [
    {
      id: "web-faq-1",
      question: "Does this replace existing Nirman Studio pricing and services?",
      answer:
        "No. All existing services, INR packages, Shopify Basic launch page, and the Custom Build Calculator remain active and are now organized under the Nirman Web division.",
    },
    {
      id: "web-faq-2",
      question: "How do I choose between Shopify, WooCommerce, and a Custom Build?",
      answer:
        "Explore Shopify Basic for hosted simplicity, WooCommerce for WordPress flexibility, or open the Custom Build Calculator to scope bespoke features transparently.",
    },
    {
      id: "web-faq-3",
      question: "Are Admin Dashboards available as a fixed package yet?",
      answer:
        "Not yet. Admin Dashboards are listed in preview under this division; you can scope custom dashboard modules via the Custom Build Calculator or request a quote.",
    },
  ],
  seo: {
    title: "Nirman Web — Web Development & Digital Products Division",
    description:
      "Explore Nirman Web by Nirman Studio: landing pages, business websites, Shopify stores, custom e-commerce, and scalable digital products built in India.",
    keywords: [
      "Nirman Web",
      "web development division",
      "business website development",
      "Shopify store development",
      "custom ecommerce",
    ],
  },
  enquiryDefaults: {
    divisionLabel: "Web Development",
    serviceFallback: "Business Website Development",
  },
  isActive: true,
  order: 1,
};
