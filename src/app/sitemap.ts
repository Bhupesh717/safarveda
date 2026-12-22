import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { DESTINATIONS } from "@/data/destinations";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { PACKAGES } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/destinations",
    "/packages",
    "/car-rental",
    "/journal",
    "/about",
    "/contact",
    "/inquiry",
    "/privacy-policy",
    "/terms",
    "/cancellation-policy",
    "/disclaimer",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/packages" || route === "/destinations" || route === "/car-rental" ? 0.9 : 0.7,
  }));

  const destinationRoutes: MetadataRoute.Sitemap = DESTINATIONS.map((dest) => ({
    url: `${siteConfig.url}/destinations/${dest.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const packageRoutes: MetadataRoute.Sitemap = PACKAGES.map((pkg) => ({
    url: `${siteConfig.url}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const journalRoutes: MetadataRoute.Sitemap = JOURNAL_ARTICLES.map((post) => ({
    url: `${siteConfig.url}/journal/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...destinationRoutes, ...packageRoutes, ...journalRoutes];
}
