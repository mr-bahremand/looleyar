import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { cities } from "@/content/cities";
import { services } from "@/content/services";
import { allLocalServices } from "@/content/composer";
import { articles } from "@/content/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const today = now.toISOString();

  const staticPaths = [
    "",
    "/services",
    "/cities",
    "/reviews",
    "/about",
    "/faq",
    "/blog",
    "/contact",
    "/search",
  ];

  const staticEntries = staticPaths.map((p) => ({
    url: `${site.url}${p === "" ? "" : p}/`,
    lastModified: today,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const serviceEntries = services.map((s) => ({
    url: `${site.url}/services/${s.slug}/`,
    lastModified: today,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const cityEntries = cities.map((c) => ({
    url: `${site.url}/${c.slug}/`,
    lastModified: today,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const localEntries = allLocalServices().map((ls) => ({
    url: `${site.url}${ls.path}/`,
    lastModified: today,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const articleEntries = articles.map((a) => ({
    url: `${site.url}/blog/${a.slug}/`,
    lastModified: a.date,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const categoryEntries = [
    "drain-cleaning",
    "plumbing",
    "sewage",
    "bathroom",
    "kitchen",
    "tips",
    "prices",
    "equipment",
  ].map((slug) => ({
    url: `${site.url}/blog/category/${slug}/`,
    lastModified: today,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...cityEntries,
    ...localEntries,
    ...articleEntries,
    ...categoryEntries,
  ];
}