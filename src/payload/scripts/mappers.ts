import type { Payload } from "payload";
import { convertMarkdownToLexical } from "@payloadcms/richtext-lexical";

import type {
  Article as ArticleDoc,
  ArticleCategory,
  City as CityDoc,
  Review as ReviewDoc,
  Service as ServiceDoc,
} from "@/content/types";
import type { SiteFaq } from "@/content/faqs";
import { site } from "@/lib/site";

type SeoSource = CityDoc["seo"] | ServiceDoc["seo"];

/**
 * Sanitized configs expose the resolved editor config on the adapter at runtime,
 * but the public `RichTextAdapter` type does not declare it.
 */
type EditorWithConfig = { editorConfig?: Parameters<typeof convertMarkdownToLexical>[0]["editorConfig"] };

/**
 * Article bodies are stored as `string[]` on the site side. Seed them as real
 * Lexical nodes so the admin editor round-trips them without re-typing.
 */
export function toLexicalBody(payload: Payload, paragraphs: string[]) {
  const editorConfig = (payload.config.editor as EditorWithConfig | undefined)?.editorConfig;
  if (!editorConfig) {
    throw new Error("Rich text editor is not configured");
  }
  const markdown = paragraphs.map((p) => `${p}\n\n`).join("");
  return convertMarkdownToLexical({ editorConfig, markdown });
}

export function toSeoGroup(seo: SeoSource) {
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords.map((keyword) => ({ keyword })),
  };
}

export function toFaqRows(faqs: { question: string; answer: string }[]) {
  return faqs.map((faq) => ({ question: faq.question, answer: faq.answer }));
}

export function toCityDoc(city: CityDoc) {
  return {
    name: city.name,
    slug: city.slug,
    province: city.province,
    latitude: city.latitude,
    longitude: city.longitude,
    neighborhoods: city.streets.map((neighborhood) => ({ neighborhood })),
    nearbySlugs: city.nearbySlugs.map((slug) => ({ slug })),
    populationLabel: city.populationLabel,
    intro: city.intro,
    description: city.description,
    seo: toSeoGroup(city.seo),
  };
}

export function toServiceDoc(service: ServiceDoc) {
  return {
    name: service.name,
    slug: service.slug,
    shortName: service.shortName,
    icon: service.icon,
    description: service.description,
    benefits: service.benefits.map((benefit) => ({ benefit })),
    faqs: toFaqRows(service.faqs),
    seo: toSeoGroup(service.seo),
  };
}

export function toCategoryDoc(category: ArticleCategory) {
  return {
    title: category.name,
    slug: category.slug,
    description: category.description,
  };
}

/**
 * Authors have no public URL, so a name-derived Persian slug is fine and stays
 * consistent with the `slugField` hook used by every other collection.
 */
export function toAuthorDoc(name: string) {
  return {
    name,
    slug: name.trim().split(/\s+/).join("-"),
    title: name.includes(" ") ? "نویسنده" : "تیم تحریریه",
  };
}

export function toArticleDoc(
  payload: Payload,
  article: ArticleDoc,
  refs: { categoryId: number; authorId: number },
) {
  return {
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    category: refs.categoryId,
    author: refs.authorId,
    body: toLexicalBody(payload, article.body),
    date: article.date,
    tags: article.tags.map((tag) => ({ tag })),
    featured: article.featured ?? false,
    seo: {
      title: article.title,
      description: article.excerpt,
      keywords: article.tags.map((keyword) => ({ keyword })),
    },
  };
}

export function toReviewDoc(
  review: ReviewDoc,
  refs: { cityId?: number; serviceId?: number },
) {
  return {
    name: review.name,
    rating: review.rating,
    text: review.text,
    date: review.date,
    status: "published" as const,
    city: refs.cityId,
    service: refs.serviceId,
  };
}

export function toSiteFaqDoc(faq: SiteFaq) {
  return {
    question: faq.question,
    answer: faq.answer,
    categoryLabel: faq.categoryLabel,
    order: faq.order,
  };
}

/**
 * `rating` and `reviewCount` are intentionally left unset. The hardcoded
 * `4.9 / 180` in `src/lib/site.ts` is not backed by real review volume yet, so
 * seeding it would launder an unverified trust claim into the database. An
 * editor has to publish a defensible number first.
 */
export function toSettingsGlobal() {
  return {
    siteName: site.name,
    tagline: site.tagline,
    description: site.description,
    url: site.url,
    contact: {
      phone: site.phone,
      phoneDisplay: site.phoneDisplay,
      phoneTel: site.phoneTel,
      telegram: site.telegram,
    },
    business: {
      address: site.address,
      hours: site.hours,
      founded: site.founded,
      experienceYears: site.experienceYears,
      geo: { lat: site.geo.lat, lng: site.geo.lng },
    },
    keywords: site.keywords.map((keyword) => ({ keyword })),
    socials: {
      instagram: site.socials.instagram,
      telegram: site.socials.telegram,
    },
  };
}

/**
 * Mirrors the link sets currently hardcoded in `navbar.tsx` and `footer.tsx`,
 * so an editor can reshape navigation without a deploy once the global is
 * wired into those components.
 */
export function toMenusGlobal(serviceList: { slug: string; name: string }[]) {
  return {
    primary: [
      { label: "خانه", href: "/" },
      { label: "خدمات", href: "/services/" },
      { label: "شهرهای تحت پوشش", href: "/cities/" },
      { label: "وبلاگ", href: "/blog/" },
      { label: "نظرات مشتریان", href: "/reviews/" },
      { label: "تماس با ما", href: "/contact/" },
    ],
    services: serviceList.map((service) => ({
      label: service.name,
      slug: service.slug,
      href: `/services/${service.slug}/`,
    })),
    footer: [
      { label: "شرح خدمات", href: "/services/" },
      { label: "وبلاگ و مقالات", href: "/blog/" },
      { label: "نظرات مشتریان", href: "/reviews/" },
      { label: "درباره ما", href: "/about/" },
      { label: "تماس با ما", href: "/contact/" },
    ],
  };
}
