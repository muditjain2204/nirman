import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionPill } from "@/components/SectionPill";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a website, redesign, or social media project with ${siteConfig.name}. Submit an enquiry or chat directly on WhatsApp.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; package?: string; ref?: string }>;
}) {
  const { service, package: pkg, ref } = await searchParams;

  return (
    <>
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Contact Nirman Studio" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[4rem]">
                Let&apos;s plan your next{" "}
                <span className="text-[#ff633e]">digital milestone.</span>
              </h1>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/12 bg-[#1a110c] p-4 transition-colors hover:border-[#ff633e]"
              >
                <MessageCircle className="h-4 w-4 text-[#ff633e]" />
                <p className="mt-2 text-xs font-semibold text-[#f7f5f0]">WhatsApp</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#a69f96]">
                  {siteConfig.contact.whatsappDisplay}
                </p>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="rounded-xl border border-white/12 bg-[#1a110c] p-4 transition-colors hover:border-[#ff633e]"
              >
                <Mail className="h-4 w-4 text-[#ff633e]" />
                <p className="mt-2 text-xs font-semibold text-[#f7f5f0]">Email</p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-[#a69f96]">
                  {siteConfig.contact.email}
                </p>
              </a>
              <div className="rounded-xl border border-white/12 bg-[#1a110c] p-4">
                <MapPin className="h-4 w-4 text-[#ff633e]" />
                <p className="mt-2 text-xs font-semibold text-[#f7f5f0]">Availability</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#a69f96]">
                  {siteConfig.contact.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryForm initialService={service} initialPackage={pkg} initialRef={ref} />
    </>
  );
}
