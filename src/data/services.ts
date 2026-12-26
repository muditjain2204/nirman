export type ServiceStatus = "active" | "planned";
export type ServiceCategory = "web" | "social" | "ecommerce";
export type ServiceCardTone = "ivory" | "orange";

export interface ServiceFeatureHighlight {
  number?: string;
  title: string;
  description: string;
  badge?: string;
}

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
  featureHighlights?: ServiceFeatureHighlight[];
  scheduleNotes?: { week: string; output: string; detail: string }[];
  premiumOfferNote?: {
    badge: string;
    headline: string;
    description: string;
    metrics: string[];
  };
  maintenanceNote?: string;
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
    tagline:
      "Complete business website solutions engineered with payment gateway, shipping integration, and SEO optimization.",
    shortDescription:
      "Custom multi-page business websites extending Starter Pack foundations with payment gateway, shipping & delivery integration, and SEO optimization.",
    overview:
      "Your website is often the first serious impression a customer forms of your business. Building on everything included in our Starter Pack, we architect complete business websites equipped with online payment gateway integration, shipping and delivery workflows, and search engine optimization to turn visitors into paying customers and direct enquiries.",
    deliverables: [
      "Custom UI/UX architecture & visual design",
      "Responsive desktop, tablet & mobile build",
      "Enquiry forms & WhatsApp integration",
      "Technical on-page SEO foundation & metadata",
      "Online payment gateway integration for direct checkout",
      "Shipping & delivery service integration for order dispatch",
      "Dedicated SEO optimization (one focused optimization type included)",
    ],
    idealFor: [
      "Growing SMBs establishing credibility & online orders",
      "Retailers & showrooms upgrading from a Starter Pack landing page",
      "Service firms, clinics & B2B companies modernizing presence",
    ],
    timeline: "2 – 4 weeks depending on scope",
    processFocus: "Discovery → Wireframe & Art Direction → Integrations & Build → QA & Launch",
    featureHighlights: [
      {
        number: "01",
        title: "Payment Gateway Integration",
        badge: "Direct Checkout",
        description:
          "Integrate a secure online payment gateway directly into your website so customers can pay seamlessly for products or bookings.",
      },
      {
        number: "02",
        title: "Shipping & Delivery Integration",
        badge: "Order Dispatch",
        description:
          "Connect shipping and delivery services to streamline product dispatch, tracking workflows, and customer fulfillment.",
      },
      {
        number: "03",
        title: "SEO Optimization (1 Type Included)",
        badge: "Search Visibility",
        description:
          "Includes one dedicated type of SEO optimization—structured metadata, semantic hierarchy, and search readiness—to improve search engine visibility.",
      },
    ],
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
    tagline:
      "Modern, mobile-responsive digital identity for your shop or showroom with visuals, product showcase, and direct contact.",
    shortDescription:
      "Mobile-responsive shop & showroom landing pages featuring address details, photos/videos, product showcases, contact channels, and optional payments.",
    overview:
      "We create a simple, modern, mobile-responsive landing page that acts as the complete digital identity for your shop or showroom. Visitors immediately see your location, real shop photos and videos, featured or upcoming products, and direct phone/WhatsApp contact details—with optional online payment integration and ongoing monthly maintenance plans available.",
    deliverables: [
      "Narrative & conversion section flow",
      "Custom hero mockups & brand graphics",
      "Speed-optimized, low-CLS implementation",
      "Lead form, tracking hooks & WhatsApp CTA",
      "Complete shop/showroom address & location display",
      "Professional shop images, videos & product showcase sections",
      "Optional online payment integration (at additional charge)",
    ],
    idealFor: [
      "Local shops, boutiques & showrooms going online",
      "Product launches & seasonal promotions",
      "Founders validating a flagship service offer",
    ],
    timeline: "1 – 2 weeks",
    processFocus: "Offer Framing → Persuasive Layout → Responsive Build → Launch",
    featureHighlights: [
      {
        number: "01",
        title: "Shop / Showroom Address",
        description:
          "Display your business's complete address, landmarks, and location information clearly so local buyers can visit with confidence.",
      },
      {
        number: "02",
        title: "Shop Images & Videos",
        description:
          "Showcase high-quality photographs and videos of your shop or showroom tailored to your brand preferences.",
      },
      {
        number: "03",
        title: "Product Showcase",
        description:
          "Highlight upcoming products, available inventory, new arrivals, or selected product details whenever requested.",
      },
      {
        number: "04",
        title: "Contact Information",
        description:
          "Feature phone numbers, direct WhatsApp buttons, email, and other communication channels for instant customer reach.",
      },
      {
        number: "05",
        title: "Optional Payment Integration",
        badge: "Optional Add-On",
        description:
          "Online payment functionality can be added to your landing page as an optional service at an additional charge.",
      },
      {
        number: "06",
        title: "Business Updates",
        description:
          "Keep your landing page fresh and accurate with the latest offers, timings, and business announcements.",
      },
    ],
    maintenanceNote:
      "Monthly updates, ongoing maintenance, and bug resolution are available as a separate monthly maintenance plan.",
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
    tagline:
      "Transform outdated, slow, or generic websites into sharp contemporary brand experiences.",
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
    tagline:
      "Account setup, on-site showroom reel shoots, professional editing, and scheduled monthly reel publishing.",
    shortDescription:
      "Instagram business account setup, personal on-site shop reel shooting, editing, and ~5–6 scheduled reels every month.",
    overview:
      "If you do not already have an Instagram business account, we create and configure one for your shop or showroom from scratch. Our professional reel creator personally visits your location to shoot high-quality videos of your interiors, products, collections, and shopping experience—editing and publishing ~5–6 engaging reels every month on a structured schedule.",
    deliverables: [
      "Monthly content calendar & visual themes",
      "Cohesive feed posts, carousels & story kits",
      "Brand-aligned captions & bio optimization",
      "Consistent publishing workflow & review cycle",
      "Instagram Business account creation & setup (if needed)",
      "On-site shop/showroom video shoot by professional reel creator",
      "5–6 professionally edited & scheduled reels per month",
    ],
    idealFor: [
      "Local shops, boutiques & showrooms",
      "Cafes, restaurants & hospitality brands",
      "Fashion, jewellery, lifestyle & retail brands",
    ],
    timeline: "Monthly retainer",
    processFocus: "Account Setup → On-Site Shoot → Reel Editing → Scheduled Publishing",
    featureHighlights: [
      {
        number: "01",
        title: "Instagram Account Setup & Management",
        description:
          "If your business does not already have an Instagram business account, we create and configure it cleanly for your shop or showroom.",
      },
      {
        number: "02",
        title: "On-Site Professional Reel Shooting",
        description:
          "Our reel creator personally visits your shop or showroom to capture crisp footage of interiors, products, collections, and customer atmosphere.",
      },
      {
        number: "03",
        title: "Editing & Planned Publishing",
        description:
          "Raw footage is edited into engaging, scroll-stopping Instagram Reels and published consistently on a planned monthly calendar.",
      },
    ],
    scheduleNotes: [
      {
        week: "Week 01",
        output: "2 Reels",
        detail: "Kickoff launch momentum featuring showroom tour & hero collection.",
      },
      {
        week: "Week 02",
        output: "1 Reel",
        detail: "Product highlight or craftsmanship spotlight reel.",
      },
      {
        week: "Week 03",
        output: "1 Reel",
        detail: "New arrivals, featured stock, or customer experience clip.",
      },
      {
        week: "Week 04",
        output: "1–2 Reels",
        detail: "Monthly wrap-up, offers, or seasonal showcase (~5–6 total/month).",
      },
    ],
    premiumOfferNote: {
      badge: "Special Premium Offer",
      headline: "3 Months of Instagram Marketing for the Price of 2 Months",
      description:
        "Customers purchasing our Premium Subscription receive 3 full months of Instagram marketing for the price of just 2 months—including approximately 20 professionally shot, edited, and published reels across the 3-month campaign.",
      metrics: ["3 Months for 2-Month Price", "~20 Pro Reels Included", "On-Site Shop Shoots"],
    },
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
    tagline:
      "Facebook business page setup, on-site showroom video production, and scheduled promotional reel distribution.",
    shortDescription:
      "Facebook business page setup, on-site showroom shoots, promotional reel editing, and consistent product & new-arrival publishing.",
    overview:
      "If you do not already have a Facebook business page, we create and configure one tailored for your shop or showroom. Our reel creator visits your location to capture authentic videos of your products, collections, and store atmosphere—editing them into engaging promotional reels and publishing regular updates to maintain steady local and regional visibility.",
    deliverables: [
      "Page layout, cover & brand positioning polish",
      "Scheduled brand & informational posts",
      "Cross-platform creative adaptation",
      "Clear website & enquiry CTA alignment",
      "Facebook Business Page creation & setup (if needed)",
      "On-site shop/showroom video shooting & promotional editing",
      "Regular distribution of new arrivals & featured product videos",
    ],
    idealFor: [
      "Retail shops, showrooms & local businesses",
      "Clinics, coaching centers & local services",
      "Real estate & hospitality businesses",
    ],
    timeline: "Monthly retainer",
    processFocus: "Page Setup → On-Site Video Capture → Editing → Scheduled Distribution",
    featureHighlights: [
      {
        number: "01",
        title: "Facebook Business Page Setup & Management",
        description:
          "We create and configure a complete Facebook business page for your shop or showroom if one does not exist yet.",
      },
      {
        number: "02",
        title: "Professional On-Site Content Creation",
        description:
          "Our reel creator visits your shop or showroom, captures footage of products and collections, and edits engaging promotional reels and videos.",
      },
      {
        number: "03",
        title: "Consistent Content Distribution",
        description:
          "Regular scheduled publishing showcasing new arrivals, featured products, and shop updates to maintain an active presence.",
      },
    ],
    premiumOfferNote: {
      badge: "Premium Subscription Offer",
      headline: "3 Months of Social Marketing for the Price of 2 Months",
      description:
        "With our Premium Subscription, receive 3 months of combined social media marketing for the price of 2 months—with approximately 20 promotional reels created and distributed across the 3-month campaign.",
      metrics: ["3 Months for 2-Month Price", "~20 Promotional Reels", "Combined Social Package"],
    },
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
  {
    id: "ecommerce-website-development",
    slug: "ecommerce-website-development",
    index: "07",
    title: "Ecommerce Website Development",
    shortTitle: "Ecommerce Websites",
    category: "ecommerce",
    status: "active",
    tone: "ivory",
    tagline:
      "Launch, manage and scale your online business with custom storefronts, secure checkout, and fulfillment workflows.",
    shortDescription:
      "Custom end-to-end ecommerce websites engineered with product catalogues, cart & checkout, payment gateways, and shipping integrations.",
    overview:
      "We build conversion-focused ecommerce websites tailored to how Indian and global brands sell online. Whether you need a bespoke Next.js storefront, a rapid Shopify store launch, or a customizable WordPress + WooCommerce setup, we handle UI/UX, product architecture, payments, shipping, and mobile responsiveness end-to-end.",
    deliverables: [
      "Custom ecommerce storefront UI/UX design",
      "Product catalogue, categories & variant setup",
      "Shopping cart, checkout & customer accounts",
      "UPI, card & Razorpay payment gateway integration",
      "Shipping, tax & order management configuration",
      "Mobile-responsive optimization & technical SEO",
      "Admin training for products, stock & order fulfillment",
    ],
    idealFor: [
      "D2C brands launching their first online store",
      "Retail showrooms expanding into pan-India ecommerce",
      "Existing stores migrating for better speed & conversions",
    ],
    timeline: "2 – 5 weeks depending on catalogue & platform",
    processFocus: "Platform Fit → Storefront Design → Payments & Catalog → QA & Launch",
    featureHighlights: [
      {
        number: "01",
        title: "Platform Flexibility",
        badge: "Custom · Shopify · Woo",
        description:
          "We recommend and build on the right ecommerce stack for your SKU count, budget, and team workflow—not a one-size-fits-all template.",
      },
      {
        number: "02",
        title: "Checkout & Payment Ready",
        badge: "Direct Revenue",
        description:
          "Seamless Razorpay, UPI, card, NetBanking, and COD checkout flows configured with verified order confirmation.",
      },
      {
        number: "03",
        title: "Inventory & Shipping Flow",
        badge: "Operations",
        description:
          "Structured stock management, shipping zone rules, and courier workflow readiness so order dispatch runs smoothly.",
      },
    ],
  },
  {
    id: "shopify-store-development",
    slug: "shopify-store-development",
    index: "08",
    title: "Shopify Store Development",
    shortTitle: "Shopify Stores",
    category: "ecommerce",
    status: "active",
    tone: "orange",
    tagline:
      "Basic Shopify store setup starting at ₹30,000+. Manage products, inventory, payments, orders and customers through a powerful ecommerce dashboard.",
    shortDescription:
      "Professional Shopify stores with custom storefront design, product catalogues, payment gateways, shipping rules, and mobile-first UX.",
    overview:
      "Build a professional online store using Shopify. Manage products, inventory, payments, orders and customers through a powerful ecommerce dashboard—without wrestling with server maintenance. We handle complete store setup, custom theme polish, payment & shipping configuration, and product onboarding so you can launch confidently.",
    deliverables: [
      "Shopify store setup and configuration",
      "Custom storefront design",
      "Product catalogue setup",
      "Payment gateway integration",
      "Shipping configuration",
      "Inventory and order management",
      "Mobile-responsive design",
    ],
    idealFor: [
      "Fashion, jewellery, beauty & D2C retail brands",
      "Merchants seeking reliable hosted ecommerce operations",
      "Founders wanting fast launch with easy daily management",
    ],
    timeline: "1.5 – 3 weeks",
    processFocus: "Store Setup → Theme & UX → Catalog & Payments → Launch QA",
    featureHighlights: [
      {
        number: "01",
        title: "Custom Storefront Experience",
        badge: "Shopify",
        description:
          "Clean, brand-matched Shopify storefront layouts designed for strong product storytelling and high mobile conversion rates.",
      },
      {
        number: "02",
        title: "Unified Dashboard Control",
        badge: "Operations",
        description:
          "Manage products, variants, inventory, customer orders, discounts, and fulfillment inside Shopify's intuitive admin panel.",
      },
      {
        number: "03",
        title: "Payments & Shipping Ready",
        badge: "Go Live",
        description:
          "End-to-end configuration of Indian payment gateways, UPI, COD rules, shipping zones, and tax settings.",
      },
    ],
  },
  {
    id: "woocommerce-development",
    slug: "woocommerce-development",
    index: "09",
    title: "WooCommerce Development",
    shortTitle: "WooCommerce",
    category: "ecommerce",
    status: "active",
    tone: "ivory",
    tagline:
      "Basic WordPress + WooCommerce store setup starting at ₹30,000+. Get a flexible and customizable ecommerce website powered by WordPress and WooCommerce.",
    shortDescription:
      "Flexible WordPress + WooCommerce online stores with custom design, category management, cart & checkout, payments, and full ownership.",
    overview:
      "Get a flexible and customizable ecommerce website powered by WordPress and WooCommerce. Ideal for businesses that want full ownership of their storefront, rich content & SEO capabilities alongside ecommerce, and extensible plugin support tailored to unique selling workflows.",
    deliverables: [
      "WordPress installation and configuration",
      "WooCommerce store setup",
      "Custom ecommerce design",
      "Product and category management",
      "Payment gateway integration",
      "Cart and checkout setup",
      "Inventory and order management",
    ],
    idealFor: [
      "Businesses wanting full store ownership & zero platform lock-in",
      "Brands combining content/SEO blogs with online product sales",
      "Retailers needing flexible WordPress plugins & custom workflows",
    ],
    timeline: "2 – 4 weeks",
    processFocus: "WordPress Setup → WooCommerce Config → Design & Checkout → Testing",
    featureHighlights: [
      {
        number: "01",
        title: "Full Ownership & Flexibility",
        badge: "WordPress + Woo",
        description:
          "Complete control over your store code, hosting, plugins, URLs, and checkout customizations with no rigid SaaS limits.",
      },
      {
        number: "02",
        title: "Seamless Product & Category Control",
        badge: "Catalog",
        description:
          "Structured category trees, product variations, stock status controls, and easy editing right inside WordPress.",
      },
      {
        number: "03",
        title: "Conversion-Ready Cart & Payments",
        badge: "Checkout",
        description:
          "Optimized cart, checkout flow, Razorpay/UPI/card payment gateways, shipping options, and order tracking setup.",
      },
    ],
  },
];

export const ACTIVE_SERVICES = SERVICES.filter((service) => service.status === "active");
export const CORE_SERVICES = ACTIVE_SERVICES.filter(
  (service) => service.category !== "ecommerce"
);
export const ECOMMERCE_SERVICES = ACTIVE_SERVICES.filter(
  (service) => service.category === "ecommerce"
);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ACTIVE_SERVICES.find((service) => service.slug === slug);
}
