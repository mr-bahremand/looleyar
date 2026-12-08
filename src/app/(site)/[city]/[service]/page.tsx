import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Star,
} from "lucide-react";
import {
  findLocalService,
  getAllLocalServices,
  getCities,
  getLocalServicePaths,
  getReviews,
} from "@/lib/cms/content";
import { toPersianDigits } from "@/lib/number";
import { formatFaDate } from "@/lib/datetime";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABanner } from "@/components/sections/cta-banner";
import { ServiceIcon } from "@/components/ui/service-icon";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { CallButton } from "@/components/ui/call-button";

type Props = { params: Promise<{ city: string; service: string }> };

export async function generateStaticParams() {
  return getLocalServicePaths();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, service } = await params;
  const ls = await findLocalService(city, service);
  if (!ls) return {};
  return buildMetadata({
    title: ls.metaTitle,
    description: ls.metaDescription,
    path: ls.path,
    keywords: ls.keywords,
  });
}

export default async function LocalServicePage({ params }: Props) {
  const { city, service } = await params;
  const ls = await findLocalService(city, service);
  if (!ls) notFound();

  const [allCities, reviews] = await Promise.all([getCities(), getReviews()]);
  const c = ls.city;
  const s = ls.service;
  const cityReviews = reviews.filter((r) => r.citySlug === c.slug).slice(0, 3);
  const otherServices = (await getAllLocalServices()).filter(
    (o) => o.city.slug === c.slug && o.service.slug !== s.slug
  );
  const cityBySlug = new Map(allCities.map((entry) => [entry.slug, entry]));
  const nearbyCities = c.nearbySlugs
    .map((slug) => cityBySlug.get(slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "خدمات", path: "/services" },
          { name: `لوله بازکنی ${c.name}`, path: `/${c.slug}` },
          { name: ls.h1, path: ls.path },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: ls.h1,
          description: ls.metaDescription,
          serviceType: s.name,
          path: ls.path,
          areaServed: [c.name],
        })}
      />
      <JsonLd data={faqJsonLd(ls.faqs)} />

      <Breadcrumbs
        items={[
          { name: "خدمات", href: "/services/" },
          { name: `لوله بازکنی ${c.name}`, href: `/${c.slug}/` },
          { name: `${s.name} ${c.name}` },
        ]}
      />

      <Section className="pt-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <span className="mb-4 inline-grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
              <ServiceIcon name={s.icon} className="size-9" aria-hidden />
            </span>
            <h1 className="text-3xl font-black sm:text-4xl">{ls.h1}</h1>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">
              {ls.intro}
            </p>
            {ls.introParagraphs.map((p, i) => (
              <p
                key={i}
                className="mt-3 max-w-3xl leading-relaxed text-muted-foreground"
              >
                {p}
              </p>
            ))}
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-bold">درخواست فوری</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">اعزام</dt>
                <dd className="font-bold">{ls.responseTime}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">پاسخگویی</dt>
                <dd className="font-bold">شبانه‌روزی</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">ضمانت</dt>
                <dd className="font-bold text-emerald-600">دارد</dd>
              </div>
            </dl>
            <CallButton className="mt-5 w-full" />
            </aside>
        </div>
      </Section>

      <Section className="bg-secondary/40 pt-8">
        <SectionHeading
          title={`چرا ${ls.h1} با خیال راحت؟`}
        />
        <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
          {ls.benefits.map((b, i) => (
            <MotionReveal key={b.title} delay={i * 0.04}>
              <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <Check className="size-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="text-base font-bold">{b.title}</p>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    {b.body}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Section>

      {cityReviews.length > 0 && (
        <Section className="pt-8">
          <SectionHeading
            eyebrow="نظر مشتریان"
            title={`نظرات مشتریان در ${c.name}`}
          />
          <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cityReviews.map((r) => (
              <div
                key={r.name}
                className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-5 shadow-soft"
              >
                <div className="flex items-center gap-2">
                  <Star className="size-4 text-amber-500" aria-hidden />
                  <span className="font-bold">{toPersianDigits(r.rating)}</span>
                  <span className="ms-auto text-xs text-muted-foreground">
                    {formatFaDate(r.date)}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {r.text}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section className="pt-8">
        <SectionHeading
          title={`سایر خدمات در ${c.name}`}
          subtitle="همه خدمات فاضلاب و فاضلاب در یک مجموعه."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {otherServices.map((o) => (
            <Link
              key={o.service.slug}
              href={`/${c.slug}/${o.service.slug}/`}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-soft transition hover:-translate-y-0.5 hover:border-accent"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <ServiceIcon name={o.service.icon} className="size-5" aria-hidden />
              </span>
              <span className="text-sm font-bold">{o.service.shortName}</span>
              <ArrowLeft className="ms-auto size-4 text-accent" aria-hidden />
            </Link>
          ))}
        </div>
      </Section>

      <FAQSection faqs={ls.faqs} title={`پرسش‌های متداول ${ls.h1}`} />

      <Section className="pt-8">
        <SectionHeading
          eyebrow={`شهرهای همجوار برای ${s.name}`}
          title={`${s.name} در شهرهای همجوار ${c.name}`}
          subtitle={`ما همین خدمات را در شهرهای مجاور ${c.name} نیز ارائه می‌دهیم.`}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nearbyCities.map((nc) => (
            <Link
              key={nc.slug}
              href={`/${nc.slug}/${s.slug}/`}
              className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                <ServiceIcon name={s.icon} className="size-6" aria-hidden />
              </span>
              <h3 className="font-bold">{s.name} در {nc.name}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-accent">
                جزئیات و تماس <ArrowLeft className="size-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <CTABanner
        title={`${ls.h1} — اعزام شبانه‌روزی به ${c.name}`}
        subtitle={ls.guarantee}
      />
    </>
  );
}