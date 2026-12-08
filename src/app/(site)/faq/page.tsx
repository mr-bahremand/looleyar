import type { Metadata } from "next";
import { faqJsonLd, buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { getFaqs } from "@/lib/cms/content";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABanner } from "@/components/sections/cta-banner";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "سوالات متداول لوله بازکنی و تخلیه چاه",
  description:
    "پاسخ سوالات پرتکرار درباره لوله بازکنی، تخلیه چاه، زمان اعزام، قیمت و مناطق خدمات رسانی گیلان.",
  path: "/faq",
});

export default async function FaqPage() {
  const faqs = await getFaqs();
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([{ name: "سوالات متداول", path: "/faq" }])}
      />
      <Breadcrumbs items={[{ name: "سوالات متداول" }]} />
      <FAQSection
        title="سوالات پرتکرار درباره لوله بازکنی و تخلیه چاه"
        subtitle="پاسخ پرسش‌های متداول درباره خدمات ما را اینجا ببینید."
        faqs={faqs}
      />
      <CTABanner />
    </>
  );
}