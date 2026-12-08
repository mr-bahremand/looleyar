import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid, CitiesGrid } from "@/components/sections/services-grid";
import { ProcessSection } from "@/components/sections/process";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABanner } from "@/components/sections/cta-banner";
import { site } from "@/lib/site";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "لوله یار | لوله بازکنی و تخلیه چاه در گیلان ۲۴ ساعته",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const homeFaqs = [
  {
    question: "چقدر طول می‌کشد تا تیم به محل برسد؟",
    answer:
      "در بیشتر مناطق شهری در کمتر از ۳۰ دقیقه نزدیک‌ترین تیم به محل شما اعزام می‌شود؛ در موارد اضطراری شبانه نیز اعزام سریع انجام می‌شود.",
  },
  {
    question: "هزینه خدمات چگونه محاسبه می‌شود؟",
    answer:
      "قیمت بر اساس نوع و شدت مشکل، مدت زمان و تجهیزات موردنیاز تعیین می‌شود و قبل از شروع کار به صورت شفاف اعلام می‌گردد؛ هیچ هزینه پنهانی وجود ندارد.",
  },
  {
    question: "آیا کارهای شما تضمینی است؟",
    answer:
      "بله؛ تمام خدمات لوله بازکنی و تخلیه چاه با ضمانت کیفیت انجام می‌شود و اگر مشکل دوباره بازگشت، بدون هزینه پیگیری می‌شود.",
  },
  {
    question: "در کدام شهرها خدمت می‌دهید؟",
    answer:
      "به لاهیجان، لنگرود، سیاهکل، آستانه اشرفیه، رودسر و کلیه نقاط شرق گیلان به‌صورت شبانه‌روزی خدمت رسانی می‌کنیم.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <Hero />
      <ServicesGrid />
      <CitiesGrid />
      <ProcessSection />
      <ReviewsSection />
      <FAQSection
        title="سوالات پرتکرار درباره لوله بازکنی و تخلیه چاه"
        faqs={homeFaqs}
      />
      <CTABanner />
    </>
  );
}