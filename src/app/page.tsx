import { AgencyAndWhySection } from "@/components/AgencyAndWhySection";
import { ElectricHeroWaves } from "@/components/ElectricHeroWaves";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { HeroSection } from "@/components/HeroSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { PricingSection } from "@/components/PricingSection";
import { ProcessAndIndustriesSection } from "@/components/ProcessAndIndustriesSection";
import { ServicesBentoSection } from "@/components/ServicesBentoSection";
import { StudioPreviewSection } from "@/components/StudioPreviewSection";
import { TestimonialsAndFaqSection } from "@/components/TestimonialsAndFaqSection";
import { TrustSection } from "@/components/TrustSection";

import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Nirman Studio | Business Website Development & Creative Agency",
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <div className="relative overflow-hidden border-b border-white/10 bg-[#11100F]">
        {/* Continuous 12-column Swiss editorial lines across Hero + Studio Preview */}
        <div
          aria-hidden="true"
          className="editorial-grid-lines pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
        />
        {/* Continuous Electric Blue Waves flowing seamlessly from Hero into Studio Preview */}
        <ElectricHeroWaves />
        <HeroSection />
        <StudioPreviewSection />
      </div>
      <TrustSection />
      <ServicesBentoSection />
      <PortfolioSection />
      <AgencyAndWhySection />
      <ProcessAndIndustriesSection />
      <PricingSection />
      <TestimonialsAndFaqSection />
      <FinalCtaSection />
    </>
  );
}
