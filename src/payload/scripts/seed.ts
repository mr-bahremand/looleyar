import { getPayload } from "payload";
import type { Payload, TypedCollection } from "payload";
import config from "@payload-config";

import { articleCategories, articles } from "@/content/articles";
import { cities } from "@/content/cities";
import { siteFaqs } from "@/content/faqs";
import { reviews } from "@/content/reviews";
import { services } from "@/content/services";
import {
  toArticleDoc,
  toAuthorDoc,
  toCategoryDoc,
  toCityDoc,
  toMenusGlobal,
  toReviewDoc,
  toServiceDoc,
  toSettingsGlobal,
  toSiteFaqDoc,
} from "./mappers";

type Id = number | string;
type Seeded = "cities" | "services" | "categories" | "authors" | "articles";

const payload: Payload = await getPayload({ config });

function isId(value: unknown): value is Id {
  return typeof value === "number" || typeof value === "string";
}

function requireId(value: unknown, label: string): Id {
  if (!isId(value)) {
    throw new Error(`Expected an id for ${label}, received ${typeof value}`);
  }
  return value;
}

function numericId(value: Id, label: string): number {
  if (typeof value !== "number") {
    throw new Error(`${label} must resolve to a numeric id, received "${value}"`);
  }
  return value;
}

async function upsertBySlug<T extends Seeded>(
  collection: T,
  slug: string,
  data: Record<string, unknown>,
): Promise<Id> {
  const existing = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
  });
  const found = existing.docs[0] as TypedCollection[T] | undefined;
  if (found) {
    const updated = await payload.update({
      collection,
      id: found.id,
      data: data as never,
    });
    return requireId(updated.id, `${collection}/${slug}`);
  }
  const created = await payload.create({ collection, data: data as never });
  return requireId(created.id, `${collection}/${slug}`);
}

/** `faqs` has no slug, so its stable natural key is the question text. */
async function upsertFaq(data: ReturnType<typeof toSiteFaqDoc>): Promise<void> {
  const question = data.question;
  const existing = await payload.find({
    collection: "faqs",
    where: { question: { equals: question } },
    limit: 1,
  });
  const found = existing.docs[0];
  if (found) {
    await payload.update({ collection: "faqs", id: found.id, data: data as never });
    return;
  }
  await payload.create({ collection: "faqs", data: data as never });
}

const cityIds = new Map<string, Id>();
for (const city of cities) {
  const id = await upsertBySlug("cities", city.slug, toCityDoc(city));
  cityIds.set(city.slug, id);
}
payload.logger.info(`seeded ${cityIds.size} cities`);

const serviceIds = new Map<string, Id>();
for (const service of services) {
  const id = await upsertBySlug("services", service.slug, toServiceDoc(service));
  serviceIds.set(service.slug, id);
}
payload.logger.info(`seeded ${serviceIds.size} services`);

const categoryIds = new Map<string, Id>();
for (const category of articleCategories) {
  const id = await upsertBySlug("categories", category.slug, toCategoryDoc(category));
  categoryIds.set(category.slug, id);
}
payload.logger.info(`seeded ${categoryIds.size} categories`);

const authorIds = new Map<string, Id>();
for (const author of [...new Set(articles.map((a) => a.author))]) {
  const id = await upsertBySlug("authors", toAuthorDoc(author).slug, toAuthorDoc(author));
  authorIds.set(author, id);
}
payload.logger.info(`seeded ${authorIds.size} authors`);

for (const article of articles) {
  const categoryId = categoryIds.get(article.categorySlug);
  const authorId = authorIds.get(article.author);
  if (!categoryId || !authorId) {
    throw new Error(`Unresolved refs for article ${article.slug}`);
  }
  await upsertBySlug("articles", article.slug, toArticleDoc(payload, article, {
    categoryId: numericId(categoryId, `category ${article.categorySlug}`),
    authorId: numericId(authorId, `author ${article.author}`),
  }));
}
payload.logger.info(`seeded ${articles.length} articles`);

let seededReviews = 0;
for (const review of reviews) {
  const cityId = cityIds.get(review.citySlug);
  const serviceId = review.serviceSlug ? serviceIds.get(review.serviceSlug) : undefined;
  if (!cityId) {
    throw new Error(`Unresolved city for review by ${review.name}`);
  }
  const data = toReviewDoc(review, {
    cityId: numericId(cityId, `city ${review.citySlug}`),
    serviceId: serviceId === undefined ? undefined : numericId(serviceId, `service ${review.serviceSlug}`),
  });
  // The `date` field is a Payload date, so it round-trips as a full ISO
  // timestamp (`2025-07-05T00:00:00.000Z`) while the content source holds a
  // bare `2025-07-05`. Equality queries never match, which silently duplicated
  // every review on each run, so match on the calendar day instead.
  const day = review.date.slice(0, 10);
  const existing = await payload.find({
    collection: "reviews",
    where: { name: { equals: review.name } },
    limit: 50,
  });
  const found = existing.docs.find((doc) => (doc.date ?? "").slice(0, 10) === day);
  if (found) {
    await payload.update({ collection: "reviews", id: found.id, data: data as never });
    continue;
  }
  await payload.create({ collection: "reviews", data: data as never });
  seededReviews += 1;
}
payload.logger.info(`seeded ${reviews.length} reviews (${seededReviews} new)`);

for (const faq of siteFaqs) {
  await upsertFaq(toSiteFaqDoc(faq));
}
payload.logger.info(`seeded ${siteFaqs.length} faqs`);

// Globals are single documents, so seeding overwrites. Only safe because this
// script is the owner of their initial values; editors take over afterwards.
await payload.updateGlobal({
  slug: "settings",
  data: toSettingsGlobal() as never,
});
payload.logger.info("seeded global settings");

await payload.updateGlobal({
  slug: "menus",
  data: toMenusGlobal(services) as never,
});
payload.logger.info("seeded global menus");

payload.logger.info("seed complete");
process.exit(0);
