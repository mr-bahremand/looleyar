import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowLeft } from "lucide-react";
import { getCities, getServiceBySlug, getServices } from "@/lib/cms/content";
import { toPersianDigits } from "@/lib/number";
import { buildMetadata, breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Section, SectionHeading } from "@/components/section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABanner } from "@/components/sections/cta-banner";
import { ServiceIcon } from "@/components/ui/service-icon";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { CallButton } from "@/components/ui/call-button";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
    keywords: service.seo.keywords,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const crumbItems = { href: "/services/" };
  const items = [{ name: "خدمات", ...crumbItems }, { name: service.name }];

  const displayCities = await getCities();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "خدمات", path: "/services" }, { name: service.name, path: `/services/${service.slug}` }])} />
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: service.description,
          serviceType: service.name,
          path: `/services/${service.slug}`,
          areaServed: displayCities.map((c) => c.name),
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />

      <Breadcrumbs items={items} />

      <Section className="pt-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <span className="mb-4 inline-grid size-16 place-items-center rounded-2xl bg-primary/10 text-primary">
              <ServiceIcon name={service.icon} className="size-9" />
            </span>
            <h1 className="text-3xl font-black sm:text-4xl">{service.name}</h1>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground sm:text-lg">
              {service.description}
            </p>
          </div>

          <aside className="h-fit rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-bold">اطلاعات سریع</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">اعزام</dt>
                <dd className="font-bold">زیر ۳۰ دقیقه</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">پاسخگویی</dt>
                <dd className="font-bold">شبانه‌روزی</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">ضمانت</dt>
                <dd className="font-bold text-emerald-600">دارد</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">پوشش شهرها</dt>
                <dd className="font-bold">{toPersianDigits(displayCities.length)} شهر</dd>
              </div>
            </dl>
            <CallButton className="mt-5 w-full" />
            </aside>
        </div>
      </Section>

      <Section className="bg-secondary/40 pt-8">
        <SectionHeading title={`مزایای استفاده از ${service.name}`} />
        <div className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2">
          {service.benefits.map((b, i) => (
            <MotionReveal key={b} delay={i * 0.04}>
              <div className="flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                <Check className="size-5 shrink-0 text-accent" aria-hidden />
                <span className="text-base font-medium leading-relaxed">{b}</span>
              </div>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section className="pt-8">
        <SectionHeading
          title={`${service.name} در شهرهای گیلان`}
          subtitle="برای دیدن جزئیات و قیمت‌گذاری محلی، شهر خود را انتخاب کنید."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {displayCities.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/${service.slug}/`}
              className="flex items-center justify-between gap-2 rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-accent"
            >
              <span className="text-sm font-bold">{service.name} {c.name}</span>
              <ArrowLeft className="size-4 text-accent" aria-hidden />
            </Link>
          ))}
        </div>
      </Section>

      <FAQSection faqs={service.faqs} title={`پرسش‌های متداول ${service.name}`} />
      <CTABanner
        title={`برای ${service.name} فوری با ما تماس بگیرید.`}
        subtitle="اعزام شبانه‌روزی با ضمانت کیفیت و قیمت منصفانه."
      />
    </>
  );
}