export type DivisionServiceStatus = "draft" | "preview" | "published";

export type DivisionId =
  | "web-development"
  | "ai-automation"
  | "creative-marketing"
  | (string & {});

export interface DivisionTheme {
  /** Dark canvas background */
  darkBg: string;
  /** Elevated dark card surface */
  darkSurface: string;
  /** Light editorial canvas background */
  lightBg: string;
  /** Soft muted container background on light surfaces */
  lightSoft: string;
  /** Primary brand accent */
  primary: string;
  /** Secondary brighter accent */
  secondary: string;
  /** Deep high-contrast accent for text/pills on light surfaces */
  accentOnLight: string;
  /** Button foreground text when placed on primary */
  onPrimary: string;
  /** Hover highlight color */
  hoverAccent: string;
  /** Subtle RGBA glow token */
  glowRgba: string;
  /** Subtle RGBA border highlight on dark canvas */
  darkBorderRgba: string;
  /** Subtle RGBA grid line color */
  gridLineRgba: string;
}

export interface DivisionSEOConfig {
  title: string;
  description: string;
  keywords: string[];
}

export interface DivisionPricingPlaceholder {
  mode: "custom_quote" | "existing_page";
  label: string;
  href?: string;
}

export interface DivisionServiceCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  order: number;
}

export interface DivisionService {
  id: string;
  divisionId: DivisionId;
  categoryId?: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription?: string;
  icon: string;
  image?: string;
  features?: string[];
  pricing?: DivisionPricingPlaceholder;
  /** Link to an existing published Nirman Studio route to avoid duplicates */
  existingUrl?: string;
  featured: boolean;
  status: DivisionServiceStatus;
  order: number;
}

export interface DivisionUseCase {
  id: string;
  title: string;
  scenario: string;
  outcomeNote: string;
}

export interface DivisionProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface DivisionFAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Division {
  id: DivisionId;
  number: string;
  slug: string;
  name: string;
  shortName: string;
  pillarLabel: "BUILD" | "AUTOMATE" | "GROW" | string;
  subtitle: string;
  tagline: string;
  headline: string;
  description: string;
  aboutSummary: string;
  problemsSolved: string[];
  idealFor: string[];
  icon: string;
  theme: DivisionTheme;
  heroVisual: "web" | "ai" | "creative";
  categories: DivisionServiceCategory[];
  services: DivisionService[];
  featuredServices: string[];
  useCases: DivisionUseCase[];
  portfolioSlugs: string[];
  process: DivisionProcessStep[];
  faqs: DivisionFAQ[];
  seo: DivisionSEOConfig;
  enquiryDefaults: {
    divisionLabel: string;
    serviceFallback: string;
  };
  isActive: boolean;
  order: number;
}
