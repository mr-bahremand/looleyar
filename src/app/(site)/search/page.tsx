import type { Metadata } from "next";
import { SearchSection } from "@/components/sections/search-section";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { getSearchIndex } from "@/lib/cms/search-index";

export const metadata: Metadata = buildMetadata({
  title: "جستجو در سایت لوله یار",
  description:
    "جستجوی خدمات، شهرها و مقالات لوله یار؛ لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب در استان گیلان.",
  path: "/search",
  noindex: true,
});

export default async function SearchPage() {
  const entries = await getSearchIndex();
  return (
    <>
      <Breadcrumbs items={[{ name: "جستجو" }]} />
      <SearchSection entries={entries} />
    </>
  );
}