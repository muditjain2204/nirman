export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  businessName: string;
  initials: string;
  quote: string;
  projectCategory: string;
  isPlaceholder: boolean;
}

/**
 * Placeholder testimonial slots.
 * Real client quotes will replace these entries after active client launches are completed.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "placeholder-1",
    clientName: "Verified Client Slot 01",
    role: "Placeholder Entry",
    businessName: "Hospitality / Retail Partner",
    initials: "01",
    quote:
      "Client testimonial slot reserved for an upcoming Business Website launch. Verified client feedback will be published here directly after project handover.",
    projectCategory: "Business Website Development",
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    clientName: "Verified Client Slot 02",
    role: "Placeholder Entry",
    businessName: "Service / Clinic Partner",
    initials: "02",
    quote:
      "Client testimonial slot reserved for a Website Redesign & Conversion engagement. We only publish genuine feedback collected from real client partnerships.",
    projectCategory: "Website Redesign",
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    clientName: "Verified Client Slot 03",
    role: "Placeholder Entry",
    businessName: "Agency / Creative Partner",
    initials: "03",
    quote:
      "Client testimonial slot reserved for White-Label Agency & Social Media collaborations. Reach out to become one of our featured launch stories.",
    projectCategory: "Landing Page & Social Creative",
    isPlaceholder: true,
  },
];
