import { Mail, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionPill } from "@/components/SectionPill";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact & Request a Website Quote",
  description:
    "Start a business website, landing page, redesign, or Instagram reel retainer with Nirman Studio. Get a clear scope, timeline & quote via WhatsApp or form.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; package?: string; ref?: string }>;
}) {
  const { service, package: pkg, ref } = await searchParams;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-7 text-[#f7f5f0] lg:py-9">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Contact Nirman Studio" tone="dark" />
          <div className="mt-3 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="text-2xl leading-[1.04] font-semibold tracking-[-0.035em] sm:text-3xl lg:text-[2.6rem]">
                Let&apos;s scope and plan your next{" "}
                <span className="text-[#ff633e]">digital milestone.</span>
              </h1>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/12 bg-[#1a110c] px-3.5 py-3 transition-colors hover:border-[#ff633e]"
              >
                <div className="flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5 text-[#ff633e]" />
                  <p className="text-xs font-semibold text-[#f7f5f0]">WhatsApp</p>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#a69f96]">
                  {siteConfig.contact.whatsappDisplay}
                </p>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="rounded-xl border border-white/12 bg-[#1a110c] px-3.5 py-3 transition-colors hover:border-[#ff633e]"
              >
                <div className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#ff633e]" />
                  <p className="text-xs font-semibold text-[#f7f5f0]">Email</p>
                </div>
                <p className="mt-1 truncate font-mono text-[11px] text-[#a69f96]">
                  {siteConfig.contact.email}
                </p>
              </a>
              <div className="rounded-xl border border-white/12 bg-[#1a110c] px-3.5 py-3">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#ff633e]" />
                  <p className="text-xs font-semibold text-[#f7f5f0]">Availability</p>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#a69f96]">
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
