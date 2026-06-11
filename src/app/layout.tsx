import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Footer } from "@/components/site/footer";
import { MouseGlow } from "@/components/site/mouse-glow";
import { Navbar } from "@/components/site/navbar";
import { siteConfig } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.metaTitle,
  description: siteConfig.metaDescription,
  applicationName: siteConfig.name,
  generator: "Next.js",
  keywords: [
    "AI image to prompt",
    "prompt generator",
    "creative content generator",
    "AI prompts",
    "image prompt SaaS",
    "marketing copy assistant"
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/logo.svg"
  },
  alternates: {
    canonical: siteConfig.url
  },
  openGraph: {
    title: siteConfig.metaTitle,
    description: siteConfig.metaDescription,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/logo.svg",
        width: 192,
        height: 192,
        alt: "Promptzeno logo"
      }
    ]
  },
  twitter: {
    card: "summary",
    title: siteConfig.metaTitle,
    description: siteConfig.metaDescription,
    images: ["/logo.svg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.svg`,
      email: siteConfig.supportEmail,
      telephone: siteConfig.supportPhone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "127 N HIGGINS AVE, STE 307D #2822",
        addressLocality: "MISSOULA",
        addressRegion: "MT",
        postalCode: "59802",
        addressCountry: "US"
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteConfig.url}/#software`,
      name: siteConfig.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: siteConfig.metaDescription,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "9",
        highPrice: "49",
        priceCurrency: "USD"
      },
      provider: {
        "@id": `${siteConfig.url}/#organization`
      }
    }
  ]
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="site-shell">
          <div className="aurora-field" aria-hidden="true" />
          <div className="grid-overlay" aria-hidden="true" />
          <MouseGlow />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
