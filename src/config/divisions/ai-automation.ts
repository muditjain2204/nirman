import type { Division } from "@/types/division";

export const AI_AUTOMATION_DIVISION: Division = {
  id: "ai-automation",
  number: "02",
  slug: "ai-automation",
  name: "NIRMAN AI",
  shortName: "AI Automation",
  pillarLabel: "AUTOMATE",
  subtitle: "AI Agents & Business Automation",
  tagline: "Automate everyday work. Scale your business.",
  headline: "Intelligent systems that simplify operations and support your team.",
  description:
    "We build intelligent systems that handle repetitive work, respond to customers, and support your sales team.",
  aboutSummary:
    "Nirman AI is our upcoming automation division focused on practical, business-friendly workflows—helping teams cut manual repetition across enquiries, WhatsApp replies, support routing, and document handling. Offerings below are Phase 1 preview listings available for early discovery enquiries.",
  problemsSolved: [
    "Slow lead follow-ups when enquiries arrive outside working hours.",
    "Teams spending hours copying data across forms, chats, and spreadsheets.",
    "Repetitive customer questions pulling focus away from higher-value tasks.",
  ],
  idealFor: [
    "Sales-driven businesses handling steady WhatsApp and web enquiries.",
    "Operations teams looking to streamline repetitive manual workflows.",
    "Organizations exploring practical AI assistants without technical bloat.",
  ],
  icon: "bot",
  // Dedicated GREEN theme requested by owner
  theme: {
    darkBg: "#06130d",
    darkSurface: "#0c2117",
    lightBg: "#f2fbf6",
    lightSoft: "#dff3e8",
    primary: "#10b981",
    secondary: "#34d399",
    accentOnLight: "#047857",
    onPrimary: "#04160e",
    hoverAccent: "#6ee7b7",
    glowRgba: "rgba(16, 185, 129, 0.28)",
    darkBorderRgba: "rgba(52, 211, 153, 0.35)",
    gridLineRgba: "rgba(110, 231, 183, 0.06)",
  },
  heroVisual: "ai",
  categories: [
    {
      id: "ai-agents",
      name: "Conversational AI Agents",
      slug: "conversational-ai-agents",
      description: "Preview concepts for sales, support, and voice interactions.",
      order: 1,
    },
    {
      id: "ai-workflows",
      name: "Workflow & Data Automation",
      slug: "workflow-data-automation",
      description: "Preview concepts for messaging flows and document tasks.",
      order: 2,
    },
  ],
  services: [
    {
      id: "ai-sales-agents",
      divisionId: "ai-automation",
      categoryId: "ai-agents",
      name: "AI Sales Agents",
      slug: "ai-sales-agents",
      shortDescription:
        "Preview service for automated lead qualification and guided enquiry conversations.",
      icon: "sparkles",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 1,
    },
    {
      id: "ai-whatsapp-automation",
      divisionId: "ai-automation",
      categoryId: "ai-workflows",
      name: "WhatsApp Automation",
      slug: "whatsapp-automation",
      shortDescription:
        "Preview service for structured WhatsApp workflows, routing, and timely business replies.",
      icon: "message-square",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 2,
    },
    {
      id: "ai-voice-agents",
      divisionId: "ai-automation",
      categoryId: "ai-agents",
      name: "Voice Agents",
      slug: "voice-agents",
      shortDescription:
        "Preview service for voice-based assistant experiments covering calls, FAQs, and intake.",
      icon: "mic",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 3,
    },
    {
      id: "ai-customer-support",
      divisionId: "ai-automation",
      categoryId: "ai-agents",
      name: "Customer Support Automation",
      slug: "customer-support-automation",
      shortDescription:
        "Preview service for assisted FAQ resolution, ticket sorting, and smooth human handoffs.",
      icon: "headphones",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: false,
      status: "preview",
      order: 4,
    },
    {
      id: "ai-workflow-automation",
      divisionId: "ai-automation",
      categoryId: "ai-workflows",
      name: "Business Workflow Automation",
      slug: "business-workflow-automation",
      shortDescription:
        "Preview service for connecting forms, notifications, CRMs, and routine operational steps.",
      icon: "workflow",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: true,
      status: "preview",
      order: 5,
    },
    {
      id: "ai-document-processing",
      divisionId: "ai-automation",
      categoryId: "ai-workflows",
      name: "Document Processing",
      slug: "document-processing",
      shortDescription:
        "Preview service for structured data extraction and organization from business documents.",
      icon: "file-text",
      pricing: { mode: "custom_quote", label: "Request a Quote" },
      featured: false,
      status: "draft",
      order: 6,
    },
  ],
  featuredServices: [
    "ai-sales-agents",
    "ai-whatsapp-automation",
    "ai-voice-agents",
    "ai-workflow-automation",
  ],
  useCases: [
    {
      id: "uc-ai-1",
      title: "Faster First Response for Enquiries",
      scenario:
        "Illustrative example: Incoming web or chat enquiries are acknowledged, categorized, and routed to the right contact automatically.",
      outcomeNote: "Explored during discovery based on your existing tools and volume.",
    },
    {
      id: "uc-ai-2",
      title: "Reducing Repetitive Admin Work",
      scenario:
        "Illustrative example: Routine form submissions trigger structured notifications and internal task updates without manual copy-paste.",
      outcomeNote: "Scoped around approved business rules and human review checkpoints.",
    },
    {
      id: "uc-ai-3",
      title: "Assisted Voice & FAQ Handling",
      scenario:
        "Illustrative example: Common informational queries are answered consistently while complex requests escalate straight to your team.",
      outcomeNote: "Custom-scoped prototype aligned to your comfort level and compliance needs.",
    },
  ],
  portfolioSlugs: ["smartroad-ai", "voice-interview-ai"],
  process: [
    {
      step: "01",
      title: "Workflow Discovery",
      description: "Map repetitive tasks, bottlenecks, and current tools.",
    },
    {
      step: "02",
      title: "Feasibility & Proposal",
      description: "Define clear boundaries, review points, and custom quote.",
    },
    {
      step: "03",
      title: "Build & Integration",
      description: "Configure automation flows with safe testing data.",
    },
    {
      step: "04",
      title: "Review & Handoff",
      description: "Validate real scenarios alongside your team before rollout.",
    },
  ],
  faqs: [
    {
      id: "ai-faq-1",
      question: "Are Nirman AI services available as fixed-price packages?",
      answer:
        "No. All listings in Phase 1 are preview concepts scoped via custom quotation after reviewing your exact workflow, channels, and tools.",
    },
    {
      id: "ai-faq-2",
      question: "Do AI agents replace human staff completely?",
      answer:
        "No. Our focus is practical assistance—automating routine intake and repetitive steps with clean handoffs to your team whenever human judgment is needed.",
    },
    {
      id: "ai-faq-3",
      question: "Can I request early discovery for an automation idea?",
      answer:
        "Yes. Submit an enquiry from this page and share which repetitive workflow you want to explore first.",
    },
  ],
  seo: {
    title: "Nirman AI — AI Agents & Business Automation Division",
    description:
      "Explore Nirman AI by Nirman Studio: early-access previews for AI sales agents, WhatsApp automation, voice agents, and practical business workflow automation.",
    keywords: [
      "Nirman AI",
      "AI automation division",
      "business workflow automation",
      "WhatsApp automation",
      "AI agents India",
    ],
  },
  enquiryDefaults: {
    divisionLabel: "AI Automation",
    serviceFallback: "Multiple Services (Web + Social)",
  },
  isActive: true,
  order: 2,
};
