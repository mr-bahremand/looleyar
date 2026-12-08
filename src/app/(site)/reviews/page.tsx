import type { Metadata } from "next";
import { Star, MessageSquareQuote } from "lucide-react";
import { getCities, getReviews, getReviewStats } from "@/lib/cms/content";
import { formatFaDate } from "@/lib/datetime";
import { toPersianDigits } from "@/lib/number";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTABanner } from "@/components/sections/cta-banner";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { CallButton } from "@/components/ui/call-button";

export const metadata: Metadata = buildMetadata({
  title: "نظرات مشتریان لوله یار",
  description:
    "نظرات واقعی مشتریان درباره خدمات لوله بازکنی، تخلیه چاه و رفع گرفتگی فاضلاب در شهرهای گیلان را بخوانید. رضایت شما معیار کار ماست.",
  path: "/reviews",
});

export const revalidate = 3600;

export default async function ReviewsPage() {
  const [reviews, cities, stats] = await Promise.all([
    getReviews(),
    getCities(),
    getReviewStats(),
  ]);
  const averageLabel = Number.isInteger(stats.average)
    ? String(stats.average)
    : stats.average.toFixed(1);
  return (
    <>
      {/*
        No Review/AggregateRating structured data: Google treats reviews of a
        business published on that business's own site as self-serving, and an
        aggregate that does not match verified reviews risks a manual action.
        The testimonials stay visible as plain content; re-add markup only with
        verified, third-party review data.
      */}
      <JsonLd
        data={breadcrumbJsonLd([{ name: "نظرات مشتریان", path: "/reviews" }])}
      />
      <Breadcrumbs items={[{ name: "نظرات مشتریان" }]} />

      <Section className="pt-6">
        <SectionHeading
          eyebrow="رضایت مشتریان"
          title="مشتریان درباره ما چه می‌گویند؟"
          subtitle="تجربه واقعی ساکنان گیلان از خدمات لوله بازکنی ما."
        />
        <div className="mx-auto mb-10 flex max-w-md flex-col items-center gap-3 rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
          <div className="flex items-center gap-1" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={
                  i < Math.round(stats.average)
                    ? "size-6 fill-amber-400 text-amber-400"
                    : "size-6 text-muted"
                }
              />
            ))}
          </div>
          <p className="text-4xl font-black">
            {toPersianDigits(averageLabel)} از ۵
          </p>
          <p className="text-base text-muted-foreground">
            بر اساس {toPersianDigits(stats.count)} نظر منتشرشده
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => {
            const cityName = cities.find((c) => c.slug === r.citySlug)?.name;
            return (
              <MotionReveal key={r.name} delay={i * 0.05}>
                <figure className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft">
                  <div className="flex items-center gap-1" aria-label={`امتیاز ${toPersianDigits(r.rating)} از ۵`}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={
                          j < Math.round(r.rating)
                            ? "size-4 fill-amber-400 text-amber-400"
                            : "size-4 text-muted"
                        }
                        aria-hidden
                      />
                    ))}
                  </div>
                  <blockquote className="text-base leading-relaxed text-muted-foreground">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-auto flex items-center justify-between border-t border-border pt-3 text-sm">
                    <span className="font-bold">{r.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {cityName ? `${cityName} · ` : ""}
                      {formatFaDate(r.date)}
                    </span>
                  </figcaption>
                </figure>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-10 rounded-3xl border border-border bg-secondary/40 p-6 text-center">
          <MessageSquareQuote className="mx-auto mb-3 size-8 text-accent" aria-hidden />
          <h2 className="text-lg font-bold">تجربه خود را با ما در میان بگذارید</h2>
          <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-muted-foreground">
            نظر شما به انتخاب بهتر دیگر مشتریان کمک می‌کند. برای ثبت تجربه یا
            درخواست خدمات همین حالا با ما تماس بگیرید.
          </p>
          <CallButton className="mt-4" />
        </div>
      </Section>
      <CTABanner />
    </>
  );
}