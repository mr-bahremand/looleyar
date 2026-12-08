import type { Metadata } from "next";
import { Clock3, ShieldCheck, MapPin, Award, CheckCircle } from "lucide-react";
import { site } from "@/lib/site";
import { getCities, getServices } from "@/lib/cms/content";
import { formatNumber, toPersianDigits } from "@/lib/number";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/section";
import { CTABanner } from "@/components/sections/cta-banner";
import { MotionReveal } from "@/components/motion/motion-reveal";

export const metadata: Metadata = buildMetadata({
  title: "درباره لوله یار",
  description:
    "آشنایی با لوله یار؛ تیمی با بیش از ۲۰ سال تجربه در ارائه خدمات لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب در شهرهای استان گیلان.",
  path: "/about",
});

const highlights = [
  {
    icon: Award,
    title: `${site.experienceYears} سال تجربه`,
    body: "خدمت‌رسانی پیوسته از سال ۱۳۸۴ به مشتریان استان گیلان.",
  },
  {
    icon: Clock3,
    title: "پاسخگویی شبانه‌روزی",
    body: "اعزام سریع و ۲۴ ساعته حتی در ایام تعطیل.",
  },
  {
    icon: ShieldCheck,
    title: "کار تضمینی",
    body: "تمام خدمات با ضمانت کیفیت و پیگیری پس از تحویل.",
  },
];

export const revalidate = 3600;

export default async function AboutPage() {
  const [cities, services] = await Promise.all([getCities(), getServices()]);
  const years = site.experienceYears;
  const coverage = {
    icon: MapPin,
    title: `پوشش ${formatNumber(cities.length)} شهر`,
    body: "خدمت‌رسانی به تمام مناطق اصلی استان گیلان.",
  };
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "درباره ما", path: "/about" }])} />
      <Breadcrumbs items={[{ name: "درباره ما" }]} />
      <Section className="pt-6">
        <SectionHeading
          eyebrow="درباره ما"
          title="تیمی قاب‌اعتماد برای آرامش شما"
        />
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-muted-foreground">
          <p>
            {site.name} با بیش از {toPersianDigits(years)} سال تجربه، از مجموعه‌های
            فعال در حوزه لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب در استان
            گیلان است. ما با بهره‌گیری از دستگاه‌های پیشرفته و نیروی آموزش‌دیده،
            مشکلات فاضلاب شما را سریع، تمیز و با ضمانت رفع می‌کنیم.
          </p>
          <p>
            تعهد ما شفافیت است؛ پیش از شروع کار، قیمت و روش انجام به‌صورت کامل
            اعلام می‌شود و در تمام مراحل، کیفیت و بهداشت رعایت می‌گردد. رضایت
            شما مهم‌ترین ارزش ماست.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...highlights, coverage].map((h, i) => (
            <MotionReveal key={h.title} delay={i * 0.06}>
              <div className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <h.icon className="size-6" aria-hidden />
                </span>
                <h3 className="font-bold">{h.title}</h3>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {h.body}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section className="bg-secondary/40 pt-8">
        <SectionHeading
          title={`چرا ${site.name} را انتخاب می‌کنید؟`}
        />
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {services.slice(0, 6).map((s) => (
            <div
              key={s.slug}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft"
            >
              <CheckCircle
                className="mt-0.5 size-5 shrink-0 text-accent"
                aria-hidden
              />
              <div>
                <p className="text-base font-bold">{s.name}</p>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CTABanner
        title="آماده‌ایم به شما کمک کنیم."
        subtitle="با یک تماس، مشکل فاضلاب شما حل می‌شود."
      />
    </>
  );
}