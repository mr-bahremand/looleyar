import { Star } from "lucide-react";
import { getCities, getReviews } from "@/lib/cms/content";
import { Section, SectionHeading } from "@/components/section";
import { MotionReveal } from "@/components/motion/motion-reveal";
import { toPersianDigits } from "@/lib/number";
import { formatFaDate } from "@/lib/datetime";

export async function ReviewsSection({ limit = 6 }: { limit?: number }) {
  const [reviews, cities] = await Promise.all([getReviews(), getCities()]);
  const excludedSlugs: string[] = [];
  const items = reviews
    .filter((r) => !excludedSlugs.includes(r.citySlug))
    .slice(0, limit);
  return (
    <Section className="bg-secondary/40">
      <SectionHeading
        eyebrow="نظرات مشتریان"
        title="مشتریان ما چه می‌گویند؟"
        subtitle="رضایت هم‌وطنان در استان گیلان، سرمایه اصلی ماست."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((r, i) => {
          const city = cities.find((c) => c.slug === r.citySlug);
          return (
            <MotionReveal key={i} delay={i * 0.04}>
              <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft">
                <div
                  className="mb-3 flex gap-0.5 text-amber-400"
                  aria-label={`امتیاز ${r.rating} از ۵`}
                >
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={j < Math.round(r.rating) ? "fill-amber-400" : "fill-muted text-muted"}
                      size={16}
                      aria-hidden
                    />
                  ))}
                  <span className="ms-2 text-xs text-muted-foreground">
                    {toPersianDigits(r.rating)}
                  </span>
                </div>
                <blockquote className="flex-1 text-base leading-relaxed text-foreground/85">
                  «{r.text}»
                </blockquote>
                <figcaption className="mt-4 flex items-center justify-between border-t border-dashed pt-3 text-xs text-muted-foreground">
                  <span className="font-bold text-foreground">{r.name}</span>
                  <span>
                    {city?.name ?? ""} — {formatFaDate(r.date)}
                  </span>
                </figcaption>
              </figure>
            </MotionReveal>
          );
        })}
      </div>
    </Section>
  );
}