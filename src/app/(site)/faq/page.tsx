import type { Metadata } from "next";
import { faqJsonLd, buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = buildMetadata({
  title: "سوالات متداول لوله بازکنی و تخلیه چاه",
  description:
    "پاسخ سوالات پرتکرار درباره لوله بازکنی، تخلیه چاه، زمان اعزام، قیمت و مناطق خدمات رسانی گیلان.",
  path: "/faq",
});

const faqs = [
  {
    question: "چقدر طول می‌کشد تا تیم به محل برسد؟",
    answer:
      "در بیشتر مناطق شهری گیلان در کمتر از ۳۰ دقیقه نزدیک‌ترین تیم به محل شما اعزام می‌شود؛ در موارد اضطراری شبانه نیز اعزام سریع انجام می‌شود.",
  },
  {
    question: "هزینه خدمات چگونه محاسبه می‌شود؟",
    answer:
      "قیمت بر اساس نوع و شدت مشکل، مدت زمان کار و تجهیزات موردنیاز تعیین می‌شود و قبل از شروع کار به‌صورت شفاف اعلام می‌گردد؛ هیچ هزینه پنهانی وجود ندارد.",
  },
  {
    question: "آیا خدمات شما ضمانت دارد؟",
    answer:
      "بله؛ تمام خدمات لوله بازکنی و تخلیه چاه با ضمانت کیفیت انجام می‌شود. اگر مشکل به‌درستی رفع نشود یا دوباره بازگشت، بدون هزینه پیگیری می‌شود.",
  },
  {
    question: "در کدام شهرها و مناطق خدمات می‌دهید؟",
    answer:
      "به رشت، لاهیجان، لنگرود، بندر انزلی، سیاهکل، آستانه اشرفیه، رودسر، فومن و حومه این شهرها به‌صورت شبانه‌روزی خدمت‌رسانی می‌کنیم.",
  },
  {
    question: "آیا خدمات شبانه‌روزی ارائه می‌شود؟",
    answer:
      "بله، تیم پاسخگویی ما به‌صورت ۲۴ ساعته و در تمام طول هفته فعال است و در موارد اضطراری شبانه، اعزام سریع انجام می‌شود.",
  },
  {
    question: "برای رفع گرفتگی لوله از چه دستگاه‌هایی استفاده می‌شود؟",
    answer:
      "بسته به نوع گرفتگی از دستگاه‌های فنر برقی، کابل‌رو، هیدروفلاش و تلمبه خلأ استفاده می‌کنیم تا مشکل بدون تخریب و به‌صورت بهداشتی رفع شود.",
  },
];

export default function FaqPage() {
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