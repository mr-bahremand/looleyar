import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Clock3 } from "lucide-react";
import { getArticleCategories, getArticles } from "@/lib/cms/content";
import { readingTime, formatFaDate } from "@/lib/datetime";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTABanner } from "@/components/sections/cta-banner";
import { MotionReveal } from "@/components/motion/motion-reveal";

export const metadata: Metadata = buildMetadata({
  title: "مقالات آموزشی لوله بازکنی و نگهداری فاضلاب",
  description:
    "مقالات تخصصی لوله بازکنی، تخلیه چاه، پیشگیری از گرفتگی فاضلاب و نکات کاربردی نگهداری تأسیسات خانه را در بلاگ لوله یار بخوانید.",
  path: "/blog",
});

export const revalidate = 3600;

export default async function BlogPage() {
  const [articles, articleCategories] = await Promise.all([
    getArticles(),
    getArticleCategories(),
  ]);
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "وبلاگ", path: "/blog" }])}
      />
      <Breadcrumbs items={[{ name: "وبلاگ" }]} />
      <Section className="pt-6">
        <SectionHeading
          eyebrow="وبلاگ آموزشی"
          title="دانش فنی لوله بازکنی را بخوانید"
          subtitle="مطالب کاربردی برای پیشگیری از گرفتگی لوله و مدیریت صحیح فاضلاب و چاه."
        />
        <div className="mb-8 flex flex-wrap gap-2">
          <Link
            href="/blog/"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-bold text-primary-foreground"
          >
            همه مطالب
          </Link>
          {articleCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/blog/category/${cat.slug}/`}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium transition hover:border-accent"
            >
              {cat.name}
            </Link>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a, i) => {
            const cat = articleCategories.find((c) => c.slug === a.categorySlug);
            return (
              <MotionReveal key={a.slug} delay={i * 0.05}>
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">
                      {cat?.name ?? "مقالات"}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays className="size-3.5" aria-hidden />
                      {formatFaDate(a.date)}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold leading-snug">
                    <Link href={`/blog/${a.slug}/`} className="transition hover:text-primary">
                      {a.title}
                    </Link>
                  </h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {a.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="size-3.5" aria-hidden />
                      {readingTime(a.body.join(" "))} مطالعه
                    </span>
                    <Link
                      href={`/blog/${a.slug}/`}
                      className="font-bold text-accent transition hover:text-primary"
                    >
                      ادامه مطلب
                    </Link>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </Section>
      <CTABanner />
    </>
  );
}