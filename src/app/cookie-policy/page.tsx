import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";
import { createMetadata } from "@/lib/metadata";
import { legalPages } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy",
  description:
    "Promptzeno Cookie Policy covering essential cookies, analytics cookies, preference cookies and user controls.",
  path: "/cookie-policy"
});

export default function CookiePolicyPage() {
  return <LegalPage page={legalPages.cookies} />;
}
