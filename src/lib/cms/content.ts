import "server-only";

import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";

import { articles as fallbackArticles, articleCategories as fallbackCategories } from "@/content/articles";
import { cities as fallbackCities } from "@/content/cities";
import { siteFaqs as fallbackFaqs } from "@/content/faqs";
import { reviews as fallbackReviews } from "@/content/reviews";
import { services as fallbackServices } from "@/content/services";
import type {
  Article,
  ArticleCategory,
  City,
  FAQ,
  LocalService,
  MenuLink,
  Menus,
  Review,
  Service,
} from "@/content/types";
import { composeAllLocal, composeLocalService } from "@/content/composer";
import { isPublishableService } from "@/lib/content-guards";
import { lexicalToParagraphs } from "./lexical";

type Nested = { id: string | number } | null | undefined;

/**
 * `getPayload` memoizes internally per key, so resolving once at module scope is
 * enough and every reader shares the same init promise.
 */
const payloadReady = getPayload({ config });

async function payloadClient() {
  return payloadReady;
}

function flatKeywords(
  keywords: { keyword?: string | null }[] | null | undefined,
): string[] {
  return (keywords ?? []).flatMap((k) => (k.keyword ? [k.keyword] : []));
}

function nameOf(value: Nested, fallback: string): string {
  if (value && typeof value === "object" && "name" in value && typeof value.name === "string") {
    return value.name;
  }
  return fallback;
}

function slugOf(value: Nested): string | undefined {
  if (value && typeof value === "object" && "slug" in value && typeof value.slug === "string") {
    return value.slug;
  }
  return undefined;
}

/**
 * Every reader falls back to the committed TypeScript content when the database
 * is unreachable (fresh clone, first build before `pnpm seed`, CI without a DB).
 * That keeps `next build` deterministic instead of failing on a missing SQLite file.
 */
async function withFallback<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await read();
  } catch (error) {
    console.warn("[cms] falling back to static content:", error);
    return fallback;
  }
}

export const getCities = cache(async (): Promise<City[]> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.find({ collection: "cities", limit: 200, depth: 0 });
    if (result.docs.length === 0) return fallbackCities;
    return result.docs.map((doc) => ({
      slug: doc.slug,
      name: doc.name,
      province: doc.province ?? "گیلان",
      latitude: doc.latitude ?? 0,
      longitude: doc.longitude ?? 0,
      streets: (doc.neighborhoods ?? []).flatMap((n) => (n.neighborhood ? [n.neighborhood] : [])),
      nearbySlugs: (doc.nearbySlugs ?? []).flatMap((n) => (n.slug ? [n.slug] : [])),
      populationLabel: doc.populationLabel ?? "",
      intro: doc.intro ?? "",
      description: doc.description ?? "",
      seo: {
        title: doc.seo?.title ?? doc.name,
        description: doc.seo?.description ?? doc.description ?? "",
        keywords: flatKeywords(doc.seo?.keywords),
      },
    }));
  }, fallbackCities),
);

export const getServices = cache(async (): Promise<Service[]> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.find({ collection: "services", limit: 100, depth: 0 });
    if (result.docs.length === 0) return fallbackServices;
    const mapped = result.docs.map((doc) => ({
      slug: doc.slug,
      name: doc.name,
      shortName: doc.shortName ?? doc.name,
      icon: doc.icon ?? "showerhead",
      description: doc.description ?? "",
      benefits: (doc.benefits ?? []).flatMap((b) => (b.benefit ? [b.benefit] : [])),
      seo: {
        title: doc.seo?.title ?? doc.name,
        description: doc.seo?.description ?? doc.description ?? "",
        keywords: flatKeywords(doc.seo?.keywords),
      },
      faqs: (doc.faqs ?? []).map((f) => ({ question: f.question, answer: f.answer })),
    }));
    const valid = mapped.filter((service) => {
      if (isPublishableService(service)) return true;
      console.warn(
        `[cms] skipping invalid service record: slug="${service.slug}" name="${service.name}"`,
      );
      return false;
    });
    return valid.length > 0 ? valid : fallbackServices;
  }, fallbackServices),
);

export const getArticleCategories = cache(async (): Promise<ArticleCategory[]> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.find({ collection: "categories", limit: 100, depth: 0 });
    if (result.docs.length === 0) return fallbackCategories;
    return result.docs.map((doc) => ({
      slug: doc.slug,
      name: doc.title,
      description: doc.description ?? "",
    }));
  }, fallbackCategories),
);

export const getArticles = cache(async (): Promise<Article[]> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.find({
      collection: "articles",
      limit: 200,
      depth: 1,
    });
    if (result.docs.length === 0) return fallbackArticles;
    return result.docs.map((doc) => ({
      slug: doc.slug,
      title: doc.title,
      excerpt: doc.excerpt ?? "",
      body: lexicalToParagraphs(doc.body),
      categorySlug: slugOf(doc.category as Nested) ?? "",
      author: nameOf(doc.author as Nested, ""),
      date: doc.date ?? "",
      tags: (doc.tags ?? []).flatMap((t) => (t.tag ? [t.tag] : [])),
      featured: doc.featured ?? false,
    }));
  }, fallbackArticles),
);

export const getReviews = cache(async (): Promise<Review[]> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.find({
      collection: "reviews",
      limit: 200,
      depth: 1,
      where: { status: { equals: "published" } },
    });
    if (result.docs.length === 0) return fallbackReviews;
    return result.docs.map((doc) => ({
      name: doc.name,
      citySlug: slugOf(doc.city as Nested) ?? "",
      rating: doc.rating ?? 5,
      text: doc.text,
      date: doc.date ?? "",
      serviceSlug: slugOf(doc.service as Nested),
    }));
  }, fallbackReviews),
);

/**
 * Real rating statistics for the visible review set. Never hardcode a rating
 * or a review count anywhere; derive them from the reviews that are actually
 * rendered.
 */
export const getReviewStats = cache(async (): Promise<{ count: number; average: number }> => {
  const reviews = await getReviews();
  const count = reviews.length;
  if (count === 0) return { count: 0, average: 0 };
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return { count, average: Math.round((total / count) * 10) / 10 };
});

/** Site-wide FAQ page content, ordered by the editor-controlled `order` field. */
export const getFaqs = cache(async (): Promise<FAQ[]> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.find({
      collection: "faqs",
      limit: 200,
      depth: 0,
      sort: "order",
    });
    if (result.docs.length === 0) return fallbackFaqs;
    return result.docs.map((doc) => ({ question: doc.question, answer: doc.answer }));
  }, fallbackFaqs),
);

/**
 * The 154 city x service landings. Composed from CMS data, so an editor adding
 * a city or service in the admin immediately produces new pages and sitemap
 * entries without a code change.
 */
export const getAllLocalServices = cache(async (): Promise<LocalService[]> => {
  const [cities, services] = await Promise.all([getCities(), getServices()]);
  return composeAllLocal(cities, services);
});

export const getLocalServicePaths = cache(async (): Promise<{ city: string; service: string }[]> => {
  const [cities, services] = await Promise.all([getCities(), getServices()]);
  return cities.flatMap((city) =>
    services.map((service) => ({ city: city.slug, service: service.slug }))
  );
});

/**
 * Resolves one city x service pair using the same city-name lookup the composer
 * uses, so nearby-city labels stay consistent between pages and the sitemap.
 */
export const findLocalService = cache(
  async (citySlug: string, serviceSlug: string): Promise<LocalService | null> => {
    const [cities, services] = await Promise.all([getCities(), getServices()]);
    const city = cities.find((c) => c.slug === citySlug);
    const service = services.find((s) => s.slug === serviceSlug);
    if (!city || !service) return null;
    const names = new Map(cities.map((c) => [c.slug, c.name]));
    return composeLocalService(city, service, (slug) => names.get(slug) ?? slug);
  },
);

export const getCityBySlug = cache(async (slug: string): Promise<City | null> => {
  const cities = await getCities();
  return cities.find((c) => c.slug === slug) ?? null;
});

export const getServiceBySlug = cache(async (slug: string): Promise<Service | null> => {
  const services = await getServices();
  return services.find((s) => s.slug === slug) ?? null;
});

export const getArticleBySlug = cache(async (slug: string): Promise<Article | null> => {
  const articles = await getArticles();
  return articles.find((a) => a.slug === slug) ?? null;
});

const fallbackMenus: Menus = {
  primary: [
    { label: "خانه", href: "/" },
    { label: "خدمات", href: "/services/" },
    { label: "شهرهای تحت پوشش", href: "/cities/" },
    { label: "وبلاگ", href: "/blog/" },
    { label: "نظرات مشتریان", href: "/reviews/" },
    { label: "تماس با ما", href: "/contact/" },
  ] satisfies MenuLink[],
  services: [],
  footer: [
    { label: "شرح خدمات", href: "/services/" },
    { label: "وبلاگ و مقالات", href: "/blog/" },
    { label: "نظرات مشتریان", href: "/reviews/" },
    { label: "درباره ما", href: "/about/" },
    { label: "تماس با ما", href: "/contact/" },
  ],
};

export const getMenus = cache(async (): Promise<Menus> =>
  withFallback(async () => {
    const payload = await payloadClient();
    const result = await payload.findGlobal({ slug: "menus", depth: 0 });
    return {
      primary: (result.primary ?? []).map((item) => ({
        label: item.label,
        href: item.href,
      })),
      services: (result.services ?? []).map((item) => ({
        label: item.label,
        href: item.href ?? "",
      })),
      footer: (result.footer ?? []).map((item) => ({
        label: item.label,
        href: item.href,
      })),
    };
  }, fallbackMenus),
);
