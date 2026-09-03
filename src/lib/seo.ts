import type { Metadata } from "next";
import { site } from "@/lib/site";

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${normalized}`;
}

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  canonicalPath?: string;
  noindex?: boolean;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
};

export function buildMetadata(input: SeoInput): Metadata {
  const url = absoluteUrl(input.path ?? "/");
  const canonical = absoluteUrl(input.canonicalPath ?? input.path ?? "/");
  const image = input.ogImage
    ? absoluteUrl(input.ogImage)
    : absoluteUrl("/og/og-default.png");

  const base: Metadata = {
    title: input.title,
    description: input.description,
    alternates: { canonical, languages: { "fa-IR": canonical } },
    keywords: input.keywords ?? site.keywords,
    openGraph: {
      type: input.type ?? "website",
      locale: site.locale,
      url,
      siteName: site.name,
      title: input.title,
      description: input.description,
      images: [{ url: image, width: 1200, height: 630, alt: input.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [image],
    },
    robots: input.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };

  if (input.type === "article") {
    base.openGraph = {
      ...base.openGraph,
      type: "article",
      publishedTime: input.publishedTime,
      modifiedTime: input.modifiedTime,
      authors: input.authors,
      section: input.section,
    };
  }

  return base;
}

/* ----------------------------- JSON-LD ----------------------------- */

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/logo.svg"),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phoneTel,
        contactType: "customer service",
        areaServed: "IR",
        availableLanguage: ["fa"],
      },
    ],
    sameAs: [site.socials.instagram, site.socials.telegram],
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: site.name,
    image: absoluteUrl("/og/og-default.png"),
    url: site.url,
    telephone: site.phoneTel,
    email: site.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: "رشت",
      addressRegion: "گیلان",
      addressCountry: "IR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    areaServed: [
      "رشت",
      "لاهیجان",
      "لنگرود",
      "بندر انزلی",
      "سیاهکل",
      "آستانه اشرفیه",
      "رودسر",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: site.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [site.socials.instagram, site.socials.telegram],
  };
}

export function serviceJsonLd({
  name,
  description,
  provider,
  serviceType,
  path,
  areaServed,
}: {
  name: string;
  description: string;
  provider?: string;
  serviceType?: string;
  path: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: serviceType ?? name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "LocalBusiness",
      name: provider ?? site.name,
      url: site.url,
      telephone: site.phoneTel,
      priceRange: "$$",
    },
    areaServed: areaServed ?? ["گیلان", "ایران"],
    availableChannel: [
      {
        "@type": "ServiceChannel",
        serviceUrl: absoluteUrl(path),
        availableLanguage: "fa",
        servicePhone: { "@type": "ContactPoint", telephone: site.phoneTel },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function reviewJsonLd(reviews: {
  name: string;
  rating: number;
  reviewBody: string;
  city?: string;
  datePublished?: string;
}[]) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: site.url,
    telephone: site.phoneTel,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating,
      reviewCount: site.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      reviewBody: r.reviewBody,
      ...(r.datePublished ? { datePublished: r.datePublished } : {}),
    })),
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  author,
  image,
  keywords,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  author: string;
  image?: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: image ? absoluteUrl(image) : absoluteUrl("/og/og-default.png"),
    datePublished,
    dateModified,
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.svg") },
    },
    inLanguage: "fa",
    keywords: keywords?.join(", ") ?? site.keywords.join(", "),
  };
}