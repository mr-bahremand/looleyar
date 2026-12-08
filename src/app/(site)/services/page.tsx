import type { Metadata } from "next";
import Link from "next/link";
import { getServices } from "@/lib/cms/content";
import { buildMetadata } from "@/lib/seo";
import { Section, SectionHeading } from "@/components/section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CTABanner } from "@/components/sections/cta-banner";
import { ServiceIcon } from "@/components/ui/service-icon";
import { MotionReveal } from "@/components/motion/motion-reveal";

export const metadata: Metadata = buildMetadata({
  title: "خدمات لوله بازکنی و تخلیه چاه گیلان",
  description:
    "فهرست کامل خدمات لوله یار: لوله بازکنی، تخلیه چاه، بازکردن توالت، رفع بوی بد، درآوردن اشیاء و تعمیرات. شفاف، شبانه‌روزی و تضمینی.",
  path: "/services",
});

export const revalidate = 3600;

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <Breadcrumbs items={[{ name: "خدمات" }]} />
      <Section className="pt-6">
        <SectionHeading
          eyebrow="خدمات تخصصی"
          title="همه خدمات شما در یک مجموعه"
          subtitle="هر مشکل فنی لوله و فاضلاب، با یک تماس حل می‌شود."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <MotionReveal key={s.slug} delay={i * 0.04}>
              <Link
                href={`/services/${s.slug}/`}
                className="flex h-full flex-col gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                  <ServiceIcon name={s.icon} className="size-7" />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{s.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-bold text-accent">
                  مشاهده جزئیات <span aria-hidden>⟵</span>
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