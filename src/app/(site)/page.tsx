import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid, CitiesGrid } from "@/components/sections/services-grid";
import { ProcessSection } from "@/components/sections/process";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABanner } from "@/components/sections/cta-banner";
import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "لوله بازکنی گیلان، تخلیه چاه و رفع گرفتگی فاضلاب",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <CitiesGrid />
      <ProcessSection />
      <ReviewsSection />
      <FAQSection
        title="سوالات پرتکرار درباره لوله بازکنی و تخلیه چاه"
        faqs={[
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
              "به رشت، لاهیجان، لنگرود، بندر انزلی، سیاهکل، آستانه اشرفیه، رودسر، فومن و حومه این شهرها به‌صورت شبانه‌روزی خدمت رسانی می‌کنیم.",
          },
        ]}
      />
      <CTABanner />
    </>
  );
}