import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import {
  getAllLocalServices,
  getArticleCategories,
  getArticles,
  getCities,
  getServices,
} from "@/lib/cms/content";

/** Revalidated hourly so new CMS content reaches the sitemap without a redeploy. */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cities, services, articles, categories, localServices] = await Promise.all([
    getCities(),
    getServices(),
    getArticles(),
    getArticleCategories(),
    getAllLocalServices(),
  ]);

  const staticPaths = [
    "",
    "/services",
    "/cities",
    "/reviews",
    "/about",
    "/faq",
    "/blog",
    "/contact",
  ];

  // No synthetic `lastModified`: an always-"now" timestamp is untrustworthy for
  // crawlers. Only article dates are real content dates.
  const staticEntries = staticPaths.map((p) => ({
    url: `${site.url}${p === "" ? "" : p}/`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const serviceEntries = services.map((s) => ({
    url: `${site.url}/services/${s.slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const cityEntries = cities.map((c) => ({
    url: `${site.url}/${c.slug}/`,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const localEntries = localServices.map((ls) => ({
    url: `${site.url}${ls.path}/`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const articleEntries = articles.map((a) => ({
    url: `${site.url}/blog/${a.slug}/`,
    ...(a.date ? { lastModified: a.date } : {}),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Only categories that actually contain an article are indexable.
  const usedCategories = new Set(articles.map((a) => a.categorySlug));
  const categoryEntries = categories
    .filter((c) => usedCategories.has(c.slug))
    .map((c) => ({
      url: `${site.url}/blog/category/${c.slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));

  const allEntries = [
    ...staticEntries,
    ...serviceEntries,
    ...cityEntries,
    ...localEntries,
    ...articleEntries,
    ...categoryEntries,
  ];

  // Remove duplicates based on URL
  const uniqueEntries = Array.from(
    new Map(allEntries.map((entry) => [entry.url, entry])).values()
  );

  return uniqueEntries;
}
