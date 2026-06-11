import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

const productLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Image to Prompt", href: "/image-to-prompt" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Dashboard Preview", href: "/dashboard-preview" }
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Login", href: "/login" },
  { label: "Register", href: "/register" }
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" }
];

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/promptzeno" },
  { label: "X", href: "https://x.com/promptzeno" },
  { label: "YouTube", href: "https://www.youtube.com/@promptzeno" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070B14]/92">
      <div className="container py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_2fr]">
          <div className="max-w-md">
            <Logo />
            <p className="mt-5 text-sm leading-7 text-[#B5C0D0]">
              Promptzeno helps creators, designers and marketing teams transform images into high-quality AI prompts,
              captions, concepts and digital content.
            </p>
            <div className="mt-7 space-y-3 text-sm text-white/70">
              <p className="font-medium text-white">{siteConfig.legalName}</p>
              <p className="flex gap-3 leading-6">
                <MapPin className="mt-0.5 size-4 shrink-0 text-cyan-200" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-cyan-200" aria-hidden="true" />
                <a className="hover:text-white" href={`mailto:${siteConfig.supportEmail}`}>
                  {siteConfig.supportEmail}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-cyan-200" aria-hidden="true" />
                <a className="hover:text-white" href={`tel:${siteConfig.supportPhoneHref}`}>
                  {siteConfig.supportPhone}
                </a>
              </p>
            </div>
            <Button asChild className="mt-7" variant="secondary">
              <Link href="/contact">
                Contact Support
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <FooterColumn title="Product" links={productLinks} />
            <FooterColumn title="Company" links={companyLinks} />
            <FooterColumn title="Legal" links={legalLinks} />
            <div>
              <h2 className="text-sm font-semibold text-white">Social</h2>
              <ul className="mt-4 space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-white/64 transition hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.08] pt-6 text-xs leading-6 text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Promptzeno. All rights reserved.</p>
          <p>No income claims, no fake guarantees, no hidden fees. Payment details are handled by payment providers.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-white/64 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
