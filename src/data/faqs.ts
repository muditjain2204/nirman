export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "cost",
    question: "How much does a website cost?",
    answer:
      "Projects at Nirman Studio generally start around ₹10,000 for focused Starter Websites and landing pages. Multi-page Business Websites and custom redesigns are scoped based on page count, bespoke visuals, and required integrations—with a transparent fixed quote shared upfront before we begin.",
  },
  {
    id: "timeline",
    question: "How long does website development take?",
    answer:
      "A focused landing page or Starter Website typically takes 1 to 2 weeks from kickoff to launch, while a full multi-page Business Website takes around 2 to 4 weeks depending on content readiness and feedback turnaround.",
  },
  {
    id: "custom-design",
    question: "Do you provide custom designs?",
    answer:
      "Yes. Every website we deliver is art-directed and designed specifically around your business positioning, brand voice, and customer journey. We do not resell generic pre-made templates.",
  },
  {
    id: "redesign",
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We audit your existing website for visual clarity, mobile usability, speed, and conversion bottlenecks, then rebuild it with modern aesthetics and a stronger enquiry structure while preserving important URLs.",
  },
  {
    id: "social-management",
    question: "Do you manage Instagram and Facebook?",
    answer:
      "Yes. Alongside web development, we offer Instagram Management, Facebook Management, and Social Media Content & Creative Design—covering content calendars, cohesive visual posts, carousels, captions, and regular publishing.",
  },
  {
    id: "mobile",
    question: "Will my website work on mobile devices?",
    answer:
      "Every Nirman Studio website is built mobile-first and tested across smartphone, tablet, and desktop breakpoints so typography, menus, enquiry forms, and WhatsApp buttons feel effortless everywhere.",
  },
  {
    id: "self-update",
    question: "Can I update my website myself?",
    answer:
      "Yes. Depending on your project needs, we structure clean data-driven content or integrate a straightforward editing workflow along with a walkthrough guide so your team can update copy, portfolio entries, or offers smoothly.",
  },
  {
    id: "maintenance",
    question: "Do you provide maintenance and support?",
    answer:
      "Every website launch includes a post-launch stabilization period, and we also offer ongoing monthly care options for content updates, visual additions, and technical upkeep.",
  },
  {
    id: "international",
    question: "Do you work with international clients?",
    answer:
      "Yes. We collaborate seamlessly with small businesses, startups, and marketing agencies across India and internationally—offering clear async milestones, structured video calls, and white-label partnership workflows.",
  },
];
