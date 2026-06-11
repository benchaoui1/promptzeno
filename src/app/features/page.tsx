import type { Metadata } from "next";

import {
  ComplianceSection,
  FAQSection,
  FeatureGrid,
  FinalCTA,
  PageHero,
  ShowcaseSection,
  WorkflowSection
} from "@/components/marketing/sections";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Features",
  description:
    "Explore Promptzeno features for AI image-to-prompt generation, creative content workflows, prompt libraries, team workspaces and exports.",
  path: "/features"
});

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="Promptzeno is designed as a full creative AI workflow, not a single prompt box."
        description="Convert images into prompts, transform prompts into content, organize outputs and keep creative direction consistent across projects."
        cta={{ label: "Start Free - 7 Credits", href: "/register" }}
      />
      <FeatureGrid />
      <WorkflowSection />
      <ShowcaseSection />
      <ComplianceSection />
      <FAQSection limit={4} />
      <FinalCTA />
    </>
  );
}
