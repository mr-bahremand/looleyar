import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarDays, Clock3 } from "lucide-react";
import { getArticleCategories, getArticles } from "@/lib/cms/content";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/section";
import { CTABanner } from "@/components/sections/cta-banner";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { formatFaDate, readingTime } from "@/lib/datetime";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

export async function generateStaticParams() {
  const articleCategories = await getArticleCategories();
  return articleCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [articleCategories, articles] = await Promise.all([
    getArticleCategories(),
    getArticles(),
  ]);
  const cat = articleCategories.find((c) => c.slug === slug);
  if (!cat) return {};
  const hasPosts = articles.some((a) => a.categorySlug === cat.slug);
  return buildMetadata({
    title: `مقالات دسته ${cat.name}`,
    description: cat.description,
    path: `/blog/category/${cat.slug}`,
    // An empty category is a thin page: keep it reachable but out of the index.
    noindex: !hasPosts,
  });
}

export default async function BlogCategoryPage({ params }: Props) {
  const { slug } = await params;
  const [articles, articleCategories] = await Promise.all([
    getArticles(),
    getArticleCategories(),
  ]);
  const cat = articleCategories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const posts = articles.filter((a) => a.categorySlug === slug);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "وبلاگ", path: "/blog" },
          { name: cat.name, path: `/blog/category/${cat.slug}` },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "وبلاگ", href: "/blog/" },
          { name: cat.name },
        ]}
      />
      <Section className="pt-6">
        <SectionHeading
          eyebrow="دسته‌بندی"
          title={`مقالات ${cat.name}`}
          subtitle={cat.description}
        />
        {posts.length === 0 ? (
          <p className="text-center text-muted-foreground">
            هنوز مطلبی در این دسته منتشر نشده است.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((a, i) => (
              <MotionReveal key={a.slug} delay={i * 0.05}>
                <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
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
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {a.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="size-3.5" aria-hidden />
                      {readingTime(a.body.join(" "))} مطالعه
                    </span>
                    <Link
                      href={`/blog/${a.slug}/`}
                      className="font-bold text-accent"
                    >
                      ادامه مطلب
                    </Link>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        )}
      </Section>
      <CTABanner />
    </>
  );
}