import type { Metadata } from "next";

import {
  FAQSection,
  FinalCTA,
  ShowcaseSection,
  ToolDemoSection,
  WorkflowSection
} from "@/components/marketing/sections";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "AI Image to Prompt Tool",
  description:
    "Use Promptzeno to convert images into structured AI prompts, captions, concepts and creative content directions.",
  path: "/image-to-prompt"
});

export default function ImageToPromptPage() {
  return (
    <>
      <ToolDemoSection />
      <WorkflowSection />
      <ShowcaseSection />
      <FAQSection limit={6} />
      <FinalCTA />
    </>
  );
}
