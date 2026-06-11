import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, Sparkles } from "lucide-react";

import { ComplianceSection, FinalCTA, LegalNote, PageHero } from "@/components/marketing/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Learn about Promptzeno by LOUBINETTE LLC, an AI-powered platform for image-to-prompt and creative content workflows.",
  path: "/about"
});

const values = [
  {
    title: "Creative clarity",
    description:
      "Promptzeno helps teams describe what they see, what they want and how a visual direction should be executed.",
    icon: Sparkles
  },
  {
    title: "Review-ready operations",
    description:
      "The company presents clear pricing, support, policies, legal ownership and business activity before checkout.",
    icon: ShieldCheck
  },
  {
    title: "Practical SaaS UX",
    description:
      "The product is designed around workspace organization, exports and repeatable creative production workflows.",
    icon: Building2
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Promptzeno"
        title="A premium AI creative workflow company operated by LOUBINETTE LLC."
        description="Promptzeno exists to help creators, designers and marketing teams transform visual ideas into structured prompts, captions, concepts and digital content."
        cta={{ label: "Contact Promptzeno", href: "/contact" }}
      />
      <section className="py-14 sm:py-20" aria-labelledby="company-title">
        <div className="container">
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <Card className="rounded-lg p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Company profile</p>
              <h2 id="company-title" className="mt-5 text-3xl font-semibold text-white">
                Clear business identity for customers and payment review.
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-[#B5C0D0]">
                <p>
                  Promptzeno is the product brand of {siteConfig.legalName}. The business activity is {siteConfig.activity}
                </p>
                <p>
                  The platform is positioned for creative, design and marketing workflows. It does not present income
                  guarantees, investment advice, medical claims, gambling products or adult services.
                </p>
              </div>
              <Button asChild className="mt-8" variant="primary">
                <Link href="/pricing">
                  Review Pricing
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </Card>
            <div className="grid gap-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <Card key={value.title} className="rounded-lg p-6">
                    <div className="flex gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-200/10 text-cyan-200">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{value.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[#B5C0D0]">{value.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <ComplianceSection />
      <LegalNote />
      <FinalCTA />
    </>
  );
}
