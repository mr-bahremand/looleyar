import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CalendarDays, Clock3, User2 } from "lucide-react";
import { getArticleBySlug, getArticleCategories, getArticles } from "@/lib/cms/content";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTABanner } from "@/components/sections/cta-banner";
import { formatFaDate, readingTime, toRFC3339 } from "@/lib/datetime";

type Props = { params: Promise<{ slug: string }> };

/**
 * Prerendered at build for SEO, then revalidated in the background so an editor
 * publishing in the admin updates the post without a redeploy.
 */
export const revalidate = 3600;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [post, categories] = await Promise.all([
    getArticleBySlug(slug),
    getArticleCategories(),
  ]);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    type: "article",
    publishedTime: toRFC3339(post.date),
    modifiedTime: toRFC3339(post.date),
    authors: [post.author],
    section: categories.find((c) => c.slug === post.categorySlug)?.name,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [post, categories] = await Promise.all([
    getArticleBySlug(slug),
    getArticleCategories(),
  ]);
  if (!post) notFound();

  const cat = categories.find((c) => c.slug === post.categorySlug);

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          datePublished: toRFC3339(post.date),
          dateModified: toRFC3339(post.date),
          author: post.author,
          keywords: post.tags,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "وبلاگ", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article>
        <header className="border-b border-border bg-secondary/40">
          <div className="container-page py-10 sm:py-14">
            <Breadcrumbs
              items={[
                { name: "وبلاگ", href: "/blog/" },
                { name: post.title },
              ]}
            />
            <div className="mt-2 max-w-3xl">
              <Link
                href={`/blog/category/${post.categorySlug}/`}
                className="inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-bold text-accent"
              >
                {cat?.name ?? "مقالات"}
              </Link>
              <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                {post.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <User2 className="size-4" aria-hidden />
                  {post.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4" aria-hidden />
                  {formatFaDate(post.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-4" aria-hidden />
                  {readingTime(post.body.join(" "))} مطالعه
                </span>
              </div>
            </div>
          </div>
        </header>
      </article>

      <article className="container-page max-w-3xl py-12">
        <div className="space-y-5">
          {post.body.map((p, i) => (
            <p key={i} className="leading-loose text-foreground/90">
              {p}
            </p>
          ))}
        </div>
        {post.tags.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-foreground"
              >
                #{t}
              </span>
            ))}
          </div>
        )}
        <div className="mt-10 flex justify-between border-t border-border pt-6 text-sm">
          <Link href="/blog/" className="font-bold text-accent transition hover:text-primary">
            بازگشت به بلاگ
          </Link>
          <Link
            href={`/blog/category/${post.categorySlug}/`}
            className="font-bold text-accent transition hover:text-primary"
          >
            مطالب {cat?.name}
          </Link>
        </div>
      </article>

      <CTABanner />
    </>
  );
}