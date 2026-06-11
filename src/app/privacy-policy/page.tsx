import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { createMetadata } from "@/lib/metadata";
import { legalPages } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Promptzeno Privacy Policy covering data collection, uploaded images, AI processing, cookies, payment providers and contact information.",
  path: "/privacy-policy"
});

export default function PrivacyPolicyPage() {
  return <LegalPage page={legalPages.privacy} />;
}
