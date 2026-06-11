import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

const routes = [
  "",
  "/features",
  "/pricing",
  "/image-to-prompt",
  "/use-cases",
  "/about",
  "/faq",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/refund-policy",
  "/cookie-policy",
  "/login",
  "/register",
  "/dashboard-preview"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date("2026-06-09"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.includes("pricing") || route.includes("image-to-prompt") ? 0.9 : 0.7
  }));
}
