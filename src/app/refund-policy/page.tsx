import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { createMetadata } from "@/lib/metadata";
import { legalPages } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Refund Policy",
  description:
    "Promptzeno Refund Policy with a 7-day first purchase refund window, request process, exclusions and processing time.",
  path: "/refund-policy"
});

export default function RefundPolicyPage() {
  return <LegalPage page={legalPages.refund} />;
}
