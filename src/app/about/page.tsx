import { AgencyAndWhySection } from "@/components/AgencyAndWhySection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { ProcessAndIndustriesSection } from "@/components/ProcessAndIndustriesSection";
import { SectionPill } from "@/components/SectionPill";
import { TrustSection } from "@/components/TrustSection";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Nirman Studio | Digital Creative & Web Agency",
  absoluteTitle: true,
  description:
    "Meet Nirman Studio—an independent web development and social design studio helping Indian businesses build clear, fast, enquiry-driven websites.",
  path: "/about",
});

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="About Nirman Studio" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[4rem]">
                An independent digital agency built on craft:{" "}
                <span className="text-[#ff633e]">We Build. You Grow.</span>
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              Nirman Studio partners with small businesses, startups, founders, and
              marketing agencies in Kota, across India, and globally to craft clear,
              conversion-focused websites and cohesive social media visuals—built
              without template shortcuts or unnecessary complexity.
            </p>
          </div>
        </div>
      </section>

      <TrustSection />
      <AgencyAndWhySection />
      <ProcessAndIndustriesSection />
      <FinalCtaSection />
    </>
  );
}
