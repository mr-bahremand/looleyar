import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";
import { cities } from "@/content/cities";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { Section, SectionHeading } from "@/components/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTABanner } from "@/components/sections/cta-banner";
import { MotionReveal } from "@/components/motion/motion-reveal";

export const metadata: Metadata = buildMetadata({
  title: "شهرهای تحت پوشش لوله بازکنی گیلان",
  description:
    "لوله بازکنی و تخلیه چاه در رشت، لاهیجان، لنگرود، بندر انزلی، سیاهکل، آستانه اشرفیه، رودسر و فومن. اعزام شبانه‌روزی به تمام مناطق گیلان.",
  path: "/cities",
});

export default function CitiesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "شهرهای تحت پوشش", path: "/cities" },
        ])}
      />
      <Breadcrumbs items={[{ name: "شهرهای تحت پوشش" }]} />
      <Section className="pt-6">
        <SectionHeading
          eyebrow="پوشش سراسری"
          title="در کدام شهرهای گیلان خدمت می‌کنید؟"
          subtitle="برای هر شهر، لوله بازکنی محلی و آشنا به منطقه در خدمت شماست."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((c, i) => (
            <MotionReveal key={c.slug} delay={i * 0.04}>
              <Link
                href={`/${c.slug}/`}
                className="flex h-full flex-col gap-3 rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <MapPin className="size-6" aria-hidden />
                </span>
                <h3 className="text-lg font-bold">لوله بازکنی {c.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-accent">
                  مشاهده خدمات <ArrowLeft className="size-4" aria-hidden />
                </span>
              </Link>
            </MotionReveal>
          ))}
        </div>
      </Section>
      <CTABanner />
    </>
  );
}