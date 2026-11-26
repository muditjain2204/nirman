import { AgencyAndWhySection } from "@/components/AgencyAndWhySection";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { HeroSection } from "@/components/HeroSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { PricingSection } from "@/components/PricingSection";
import { ProcessAndIndustriesSection } from "@/components/ProcessAndIndustriesSection";
import { ServicesBentoSection } from "@/components/ServicesBentoSection";
import { StudioPreviewSection } from "@/components/StudioPreviewSection";
import { TestimonialsAndFaqSection } from "@/components/TestimonialsAndFaqSection";
import { TrustSection } from "@/components/TrustSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StudioPreviewSection />
      <TrustSection />
      <ServicesBentoSection />
      <PortfolioSection />
      <AgencyAndWhySection />
      <ProcessAndIndustriesSection />
      <PricingSection />
      <EnquiryForm />
      <TestimonialsAndFaqSection />
      <FinalCtaSection />
    </>
  );
}
