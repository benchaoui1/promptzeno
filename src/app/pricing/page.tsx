import type { Metadata } from "next";

import { ComplianceSection, FAQSection, FinalCTA, PageHero, PricingSection } from "@/components/marketing/sections";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Pricing",
  description:
    "Promptzeno pricing plans for creators, freelancers, agencies and teams with clear monthly and yearly billing options.",
  path: "/pricing"
});

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Transparent AI SaaS pricing for creators, freelancers and teams."
        description="Pick a plan based on generation volume and workflow needs. Cancel anytime and review refund terms before purchase."
      />
      <PricingSection />
      <ComplianceSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
