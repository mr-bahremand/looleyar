import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, ArrowLeft, Phone } from "lucide-react";
import { cities, getCity } from "@/content/cities";
import { allLocalServices } from "@/content/composer";
import { site } from "@/lib/site";
import { breadcrumbJsonLd, localBusinessJsonLd, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/section";
import { CTABanner } from "@/components/sections/cta-banner";
import { ServiceIcon } from "@/components/ui/service-icon";
import { MotionReveal } from "@/components/motion/motion-reveal";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const c = getCity(city);
  if (!c) return {};
  return {
    title: c.seo.title,
    description: c.seo.description,
    alternates: { canonical: `/${c.slug}/`, languages: { "fa-IR": `/${c.slug}/` } },
    keywords: c.seo.keywords,
  };
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const c = getCity(city);
  if (!c) notFound();

  const cityServices = allLocalServices().filter((s) => s.city.slug === c.slug);

  const breadcrumbsItems = [
    { name: "شهرهای تحت پوشش", href: "/cities/" },
    { name: `لوله بازکنی ${c.name}` },
  ];

  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "شهرهای تحت پوشش", path: "/cities" },
          { name: `لوله بازکنی ${c.name}`, path: `/${c.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: `لوله بازکنی ${c.name}`,
          description: c.description,
          serviceType: "لوله بازکنی",
          path: `/${c.slug}`,
          areaServed: [c.name],
        })}
      />

      <Breadcrumbs items={breadcrumbsItems} />

      <Section className="pt-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <span className="mb-4 inline-grid size-14 place-items-center rounded-2xl bg-accent/10 text-accent">
              <MapPin className="size-7" aria-hidden />
            </span>
            <h1 className="text-3xl font-black sm:text-4xl">
              لوله بازکنی {c.name}
            </h1>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">
              {c.intro}
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              {c.description}
            </p>
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-bold">نمای کلی {c.name}</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">استان</dt>
                <dd className="font-bold">{c.province}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">جمعیت</dt>
                <dd className="font-bold">{c.populationLabel}</dd>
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
            <a
              href={`tel:${site.phoneTel}`}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-cta text-white shadow-soft transition hover:bg-cta/90"
            >
              <Phone aria-hidden /> تماس فوری — {site.phoneDisplay}
            </a>
          </aside>
        </div>
      </Section>

      <Section className="bg-secondary/40 pt-8">
        <SectionHeading
          eyebrow="خدمات در این شهر"
          title={`خدمات لوله بازکنی ${c.name}`}
          subtitle={`محله‌های ${c.name}: ${c.neighborhoods.join("، ")}`}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cityServices.map((ls, i) => (
            <MotionReveal key={ls.service.slug} delay={i * 0.04}>
              <Link
                href={`/${c.slug}/${ls.service.slug}/`}
                className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <ServiceIcon name={ls.service.icon} className="size-6" aria-hidden />
                </span>
                <h3 className="font-bold">{ls.service.name} در {c.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {ls.service.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-accent">
                  جزئیات و تماس <ArrowLeft className="size-4" aria-hidden />
                </span>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <CTABanner
        title={`گرفتگی در ${c.name} دارید؟ همین حالا تماس بگیرید.`}
        subtitle={`اعزام شبانه‌روزی به ${c.name} و محله‌های اطراف با ضمانت کیفیت.`}
      />
    </>
  );
}