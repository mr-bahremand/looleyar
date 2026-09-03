import type { Metadata } from "next";
import { SearchSection } from "@/components/sections/search-section";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "جستجو در سایت لوله بازکنی گیلان",
  description:
    "جستجوی خدمات، شهرها و مقالات لوله بازکنی گیلان؛ لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب در استان گیلان.",
  path: "/search",
  noindex: true,
});

export default function SearchPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "جستجو", path: "/search" }])}
      />
      <Breadcrumbs items={[{ name: "جستجو" }]} />
      <SearchSection />
    </>
  );
}