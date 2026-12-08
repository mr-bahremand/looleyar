import type { Metadata } from "next";
import { site } from "./site";
import { absoluteUrl, pageUrl } from "./url";

export { absoluteUrl, pageUrl, normalizePagePath } from "./url";
export {
  orgJsonLd,
  localBusinessJsonLd,
  serviceJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  articleJsonLd,
} from "./schema-org";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  canonicalPath?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
  keywords?: string[];
  ogImage?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
};

export function buildMetadata(input: SeoInput): Metadata {
  const url = pageUrl(input.path ?? "/");
  const canonical = pageUrl(input.canonicalPath ?? input.path ?? "/");
  const image = input.ogImage
    ? absoluteUrl(input.ogImage)
    : absoluteUrl("/og/og-default.jpg");

  const base: Metadata = {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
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
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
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
