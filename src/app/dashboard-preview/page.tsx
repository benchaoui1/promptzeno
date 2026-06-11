import type { Metadata } from "next";

import { DashboardPreviewSection, FAQSection, FinalCTA, PageHero, ToolDemoSection } from "@/components/marketing/sections";
import { AccountStatus } from "@/components/site/account-status";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Dashboard Preview",
  description:
    "Preview Promptzeno's AI creative workspace for image upload, prompt generation, content tabs, saved projects and exports.",
  path: "/dashboard-preview"
});

export default function DashboardPreviewPage() {
  return (
    <>
      <PageHero
        eyebrow="Dashboard preview"
        title="A focused AI workspace for prompt generation and creative content."
        description="See how Promptzeno structures upload, analysis, prompt output, style selection, content tabs and recent projects."
        cta={{ label: "Start Free - 7 Credits", href: "/register" }}
      />
      <AccountStatus />
      <DashboardPreviewSection compact />
      <ToolDemoSection />
      <FAQSection limit={5} />
      <FinalCTA />
    </>
  );
}
