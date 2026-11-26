import type { Metadata } from "next";
import { AgencyAndWhySection } from "@/components/AgencyAndWhySection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { ProcessAndIndustriesSection } from "@/components/ProcessAndIndustriesSection";
import { SectionPill } from "@/components/SectionPill";
import { TrustSection } from "@/components/TrustSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn how ${siteConfig.name} combines business clarity, editorial design, and reliable engineering to help growing brands succeed online.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="editorial-grid-lines border-b border-white/10 bg-[#130c08] py-16 text-[#f7f5f0] lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <SectionPill label="About Nirman Studio" tone="dark" />
          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-4xl leading-[0.98] font-semibold tracking-[-0.04em] sm:text-5xl lg:text-[4rem]">
                An independent studio guided by one principle:{" "}
                <span className="text-[#ff633e]">We Build. You Grow.</span>
              </h1>
            </div>
            <p className="text-base leading-relaxed text-[#a69f96] lg:col-span-5">
              Nirman Studio partners with small businesses, startups, founders, and
              marketing agencies to craft clear, conversion-focused websites and cohesive
              social media visuals—built without template shortcuts or unnecessary
              complexity.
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
