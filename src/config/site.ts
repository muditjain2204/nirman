export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const siteConfig = {
  name: "NIRMAN STUDIO",
  shortName: "NIRMAN",
  domain: "nirmanstudio.app",
  tagline: "We Build. You Grow.",
  description:
    "Nirman Studio is an independent digital creative agency designing and developing high-converting business websites, landing pages, website redesigns, and social media brand systems.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://nirmanstudio.app",
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "agency@nirmanstudio.app",
    whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919461168417").replace(/\D/g, ""),
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+91 94611 68417",
    location: process.env.NEXT_PUBLIC_STUDIO_LOCATION || "India · Serving Global Clients",
  },
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/nirmanstudio",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com/nirmanstudio",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com/company/nirmanstudio",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services", hasDropdown: true },
    { label: "Our Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
} as const;

export function getWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hi Nirman Studio, I'd like to discuss a digital project for my business.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
