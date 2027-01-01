import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { ScrollDriftBlock, ScrollReveal } from "@/components/ScrollMotion";
import { ACTIVE_DIVISIONS } from "@/config/divisions";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { ACTIVE_SERVICES } from "@/data/services";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] text-[#f7f5f0]">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-6 lg:px-10">
        {/* Giant Condensed Brand Mark */}
        <ScrollDriftBlock lift={24}>
          <div className="border-b border-white/10 pb-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="font-mono text-xs tracking-[0.18em] text-[#ff633e] uppercase">
                  {siteConfig.tagline}
                </span>
                <p className="mt-3 font-display text-6xl leading-[0.88] tracking-tight text-[#f7f5f0] uppercase sm:text-8xl lg:text-[116px]">
                  {siteConfig.name}
                </p>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#a69f96]">
                An independent digital creative studio helping small businesses, startups, and
                established brands look credible, communicate clearly, and turn visits into
                real enquiries.
              </p>
            </div>
          </div>
        </ScrollDriftBlock>

        {/* Navigation Grid */}
        <ScrollReveal yOffset={24}>
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Divisions */}
          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#a69f96] uppercase">
              Divisions
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/divisions"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  All Divisions
                </Link>
              </li>
              {ACTIVE_DIVISIONS.map((division) => (
                <li key={division.id}>
                  <Link
                    href={`/divisions/${division.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-[#f7f5f0]/85 transition-opacity hover:opacity-100"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: division.theme.primary }}
                    />
                    <span>
                      {division.name} ({division.shortName})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#a69f96] uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {ACTIVE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#a69f96] uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-build"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  Custom Build Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  About Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-[#f7f5f0]/80 transition-colors hover:text-[#ff633e]"
                >
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h2 className="font-mono text-xs tracking-[0.16em] text-[#a69f96] uppercase">
              Contact
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 text-sm text-[#f7f5f0]/85 transition-colors hover:text-[#ff633e]"
                >
                  <Mail className="h-4 w-4 text-[#ff633e]" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#f7f5f0]/85 transition-colors hover:text-[#ff633e]"
                >
                  <MessageCircle className="h-4 w-4 text-[#ff633e]" aria-hidden="true" />
                  <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li className="pt-1 font-mono text-xs text-[#a69f96]">
                {siteConfig.contact.location}
              </li>
            </ul>
          </div>
        </div>
        </ScrollReveal>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#a69f96] sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name} ({siteConfig.domain}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#f7f5f0]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#f7f5f0]">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
