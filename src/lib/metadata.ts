import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";

type MetadataOptions = {
  title?: string;
  description?: string;
  path?: string;
};

export function createMetadata({ title, description, path = "/" }: MetadataOptions = {}): Metadata {
  const resolvedTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.metaTitle;
  const resolvedDescription = description ?? siteConfig.metaDescription;
  const url = new URL(path, siteConfig.url).toString();

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      siteName: siteConfig.name,
      type: "website",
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
      title: resolvedTitle,
      description: resolvedDescription,
      images: ["/logo.svg"]
    }
  };
}
