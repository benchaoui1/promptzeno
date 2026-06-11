import type { Metadata } from "next";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

import { PageHero } from "@/components/marketing/sections";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Promptzeno support for billing, refund, privacy, product and enterprise questions.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to Promptzeno support."
        description="Reach out for product questions, billing support, refund requests, privacy requests or enterprise discussions."
      />
      <section className="pb-18 sm:pb-24" aria-labelledby="contact-form-title">
        <div className="container">
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <Card className="rounded-lg p-6">
              <h2 id="contact-form-title" className="text-2xl font-semibold text-white">
                Send a message
              </h2>
              <form
                className="mt-6 grid gap-4"
                action={`mailto:${siteConfig.supportEmail}`}
                method="post"
                encType="text/plain"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium text-white/78">
                    Name
                    <Input name="name" autoComplete="name" required placeholder="Your name" />
                  </label>
                  <label className="grid gap-2 text-sm font-medium text-white/78">
                    Email
                    <Input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
                  </label>
                </div>
                <label className="grid gap-2 text-sm font-medium text-white/78">
                  Topic
                  <Input name="topic" required placeholder="Billing, privacy, support or sales" />
                </label>
                <label className="grid gap-2 text-sm font-medium text-white/78">
                  Message
                  <Textarea name="message" required placeholder="How can we help?" />
                </label>
                <Button type="submit" variant="primary" className="w-full sm:w-fit">
                  Email Support
                </Button>
              </form>
            </Card>
            <div className="grid gap-4">
              <Card className="rounded-lg p-6">
                <Mail className="size-6 text-cyan-200" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-white">Support email</h3>
                <a className="mt-2 block text-sm text-[#B5C0D0] hover:text-white" href={`mailto:${siteConfig.supportEmail}`}>
                  {siteConfig.supportEmail}
                </a>
              </Card>
              <Card className="rounded-lg p-6">
                <Phone className="size-6 text-cyan-200" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-white">Company phone</h3>
                <a className="mt-2 block text-sm text-[#B5C0D0] hover:text-white" href={`tel:${siteConfig.supportPhoneHref}`}>
                  {siteConfig.supportPhone}
                </a>
              </Card>
              <Card className="rounded-lg p-6">
                <MapPin className="size-6 text-cyan-200" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-white">Business address</h3>
                <p className="mt-2 text-sm leading-7 text-[#B5C0D0]">{siteConfig.address}</p>
              </Card>
              <Card className="rounded-lg p-6">
                <ShieldCheck className="size-6 text-emerald-300" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold text-white">Billing and refund requests</h3>
                <p className="mt-2 text-sm leading-7 text-[#B5C0D0]">
                  Include your account email, payment date and request reason so support can review it efficiently.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
