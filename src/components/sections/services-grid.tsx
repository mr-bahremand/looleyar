import Link from "next/link";
import { getCities, getServices } from "@/lib/cms/content";
import { Section, SectionHeading } from "@/components/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { ServiceIcon } from "@/components/ui/service-icon";

export async function ServicesGrid() {
  const services = await getServices();
  return (
    <Section className="bg-secondary/40">
      <SectionHeading
        eyebrow="خدمات ما"
        title="تمام خدمات لوله بازکنی در یک مجموعه"
        subtitle="از گرفتگی ساده سینک تا تخلیه چاه و رفع نشتی، هر مشکل فاضلاب را با دستگاه‌های پیشرفته حل می‌کنیم."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <MotionReveal key={s.slug} delay={i * 0.04}>
            <Link
              href={`/services/${s.slug}/`}
              className="group flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <ServiceIcon name={s.icon} className="size-6" />
              </span>
              <h3 className="mb-2 text-lg font-bold">{s.name}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </Link>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}

export async function CitiesGrid() {
  const cities = await getCities();
  const excludedSlugs: string[] = [];
  const displayCities = cities.filter((c) => !excludedSlugs.includes(c.slug));
  return (
    <Section>
      <SectionHeading
        eyebrow="پوشش شرق گیلان"
        title="خدمات در شهرهای مختلف استان گیلان"
        subtitle="با انتخاب شهر خود، از لوله بازکنی محلی و آشنا به منطقه بهره‌مند شوید."
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {displayCities.map((c, i) => (
          <MotionReveal key={c.slug} delay={i * 0.04}>
            <Link
              href={`/${c.slug}/`}
              className="flex h-full items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-accent"
            >
              <span className="font-bold">لوله بازکنی {c.name}</span>
              <span aria-hidden className="text-accent">←</span>
            </Link>
          </MotionReveal>
        ))}
      </div>
    </Section>
  );
}