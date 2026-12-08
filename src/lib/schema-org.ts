import { cities } from "../content/cities";
import { site } from "./site";
import { absoluteUrl, pageUrl } from "./url";

const SITE_URL = pageUrl("/");
const ORGANIZATION_ID = `${SITE_URL}#organization`;
const BUSINESS_ID = `${SITE_URL}#business`;

export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl("/logo.png"),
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
    "@id": BUSINESS_ID,
    name: site.name,
    image: absoluteUrl("/og/og-default.jpg"),
    url: SITE_URL,
    telephone: site.phoneTel,
    priceRange: "$$",
    parentOrganization: { "@id": ORGANIZATION_ID },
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
    areaServed: cities.map((city) => city.name),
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
    url: pageUrl(path),
    provider: {
      "@type": "LocalBusiness",
      "@id": BUSINESS_ID,
      name: provider ?? site.name,
      url: SITE_URL,
      telephone: site.phoneTel,
      priceRange: "$$",
    },
    areaServed: areaServed ?? ["گیلان", "ایران"],
    availableChannel: [
      {
        "@type": "ServiceChannel",
        serviceUrl: pageUrl(path),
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
      item: pageUrl(item.path),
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
    url: pageUrl(path),
    mainEntityOfPage: pageUrl(path),
    image: image ? absoluteUrl(image) : absoluteUrl("/og/og-default.jpg"),
    datePublished,
    dateModified,
    author: { "@type": "Person", name: author },
    publisher: {
      "@type": "Organization",
      name: site.name,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
    inLanguage: "fa",
    keywords: keywords?.join(", ") ?? site.keywords.join(", "),
  };
}
