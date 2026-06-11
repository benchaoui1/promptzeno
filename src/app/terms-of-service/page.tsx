import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { createMetadata } from "@/lib/metadata";
import { legalPages } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description:
    "Promptzeno Terms of Service covering acceptable use, subscriptions, cancellation, intellectual property and account rules.",
  path: "/terms-of-service"
});

export default function TermsOfServicePage() {
  return <LegalPage page={legalPages.terms} />;
}
