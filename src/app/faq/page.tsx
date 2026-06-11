import type { Metadata } from "next";

import { FAQSection, FinalCTA, LegalNote, PageHero } from "@/components/marketing/sections";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  description:
    "Answers to common Promptzeno questions about image-to-prompt AI, billing, refunds, privacy, teams and commercial use.",
  path: "/faq"
});

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers about Promptzeno, billing, privacy and commercial use."
        description="Review the practical details before creating an account or choosing a paid plan."
      />
      <FAQSection />
      <LegalNote />
      <FinalCTA />
    </>
  );
}
