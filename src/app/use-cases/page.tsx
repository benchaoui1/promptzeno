import type { Metadata } from "next";

import { FeatureGrid, FinalCTA, PageHero, UseCasesSection, WorkflowSection } from "@/components/marketing/sections";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Use Cases",
  description:
    "Promptzeno use cases for content creators, designers, agencies, e-commerce brands, AI artists, freelancers and small businesses.",
  path: "/use-cases"
});

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Use cases"
        title="One visual prompt workflow for every creative team turning images into output."
        description="Promptzeno adapts to creators, designers, marketing teams, agencies, commerce brands and operators who need clearer creative direction."
        cta={{ label: "Explore Pricing", href: "/pricing" }}
      />
      <UseCasesSection />
      <WorkflowSection />
      <FeatureGrid />
      <FinalCTA />
    </>
  );
}
