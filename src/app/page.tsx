import {
  ComplianceSection,
  FAQSection,
  FeatureGrid,
  FinalCTA,
  HeroSection,
  PricingSection,
  ShowcaseSection,
  TestimonialsSection,
  TrustedSection,
  UseCasesSection,
  WorkflowSection
} from "@/components/marketing/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedSection />
      <FeatureGrid />
      <WorkflowSection />
      <ShowcaseSection />
      <UseCasesSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <ComplianceSection />
      <FinalCTA />
    </>
  );
}
