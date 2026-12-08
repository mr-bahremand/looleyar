import { cache } from "react";

import { getArticles, getCities, getServices } from "./content";
import { composeAllLocal } from "@/content/composer";

export type SearchIndexEntry = {
  kind: "service" | "city" | "local" | "article";
  title: string;
  href: string;
  desc: string;
  searchable: string;
};

/** What the client actually renders: the same entry minus the search haystack. */
export type SearchResult = Omit<SearchIndexEntry, "searchable">;

/**
 * Built on the server and shipped to the client search box as plain data, since
 * a client component cannot reach the CMS directly. `searchable` is a
 * pre-joined haystack so the client only does one lowercase match per entry.
 */
export const getSearchIndex = cache(async (): Promise<SearchIndexEntry[]> => {
  const [services, cities, articles] = await Promise.all([
    getServices(),
    getCities(),
    getArticles(),
  ]);

  const entries: SearchIndexEntry[] = [
    ...services.map((s) => ({
      kind: "service" as const,
      title: s.name,
      href: `/services/${s.slug}/`,
      desc: s.description,
      searchable: `${s.name} ${s.shortName}`,
    })),
    ...cities.map((c) => ({
      kind: "city" as const,
      title: `لوله بازکنی ${c.name}`,
      href: `/${c.slug}/`,
      desc: c.description,
      searchable: `لوله بازکنی ${c.name}`,
    })),
    ...composeAllLocal(cities, services).map((ls) => ({
      kind: "local" as const,
      title: `${ls.service.name} ${ls.city.name}`,
      href: `${ls.path}/`,
      desc: ls.metaDescription,
      searchable: `${ls.service.name} ${ls.city.name}`,
    })),
    ...articles.map((a) => ({
      kind: "article" as const,
      title: a.title,
      href: `/blog/${a.slug}/`,
      desc: a.excerpt,
      searchable: `${a.title} ${a.excerpt}`,
    })),
  ];

  return entries;
});
