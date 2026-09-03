import { JsonLd } from "@/components/seo/json-ld";
import { orgJsonLd, localBusinessJsonLd } from "@/lib/seo";

export function SiteJsonLd() {
  return (
    <>
      <JsonLd data={orgJsonLd()} />
      <JsonLd data={localBusinessJsonLd()} />
    </>
  );
}