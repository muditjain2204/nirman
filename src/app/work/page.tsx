import type { Metadata } from "next";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { SectionPill } from "@/components/SectionPill";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: `Explore sample digital concepts and project architectures crafted by ${siteConfig.name} across business websites, landing pages, and social creative systems.`,
};

export default function WorkPage() {
  return (
    <>
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] pt-16 pb-10 text-[#f7f5f0] lg:pt-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="Portfolio & Case Concepts" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:col-span-7 lg:text-[4rem]">
              Selected concept builds &amp;{" "}
              <span className="text-[#ff633e]">editorial showcases.</span>
            </h1>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              Each entry below is clearly marked as a sample concept showcase illustrating
              how Nirman Studio structures industry clarity, visual identity, and mobile
              conversion pathways.
            </p>
          </div>
        </div>
      </section>

      <PortfolioSection />

      <FinalCtaSection />
    </>
  );
}
